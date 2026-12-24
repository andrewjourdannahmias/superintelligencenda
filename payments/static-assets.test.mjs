// Checks that the website runs only its own scripts and publishes every file it loads.
// Background: the checkout keeps order access tokens and service keys in browser storage,
// so any script on the page can read them. Run: node payments/static-assets.test.mjs
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const head = html.slice(0, html.indexOf('</head>'));
// Hostnames of every absolute http(s) URL in a text, compared exactly (never by substring).
const hostsIn = text => new Set([...text.matchAll(/https?:\/\/[^\s"'`<>()]+/gi)].map(([url]) => {
    try { return new URL(url).hostname.toLowerCase(); } catch { return ''; }
}).filter(Boolean));

// 1. Every <script> loads a file from this site. No inline code, no third-party hosts.
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*[^>]*>/gi)];
assert.ok(scripts.length >= 2, 'page scripts found');
const scriptFiles = scripts.map(([, attrs, body]) => {
    const src = attrs.match(/\ssrc="([^"]+)"/)?.[1];
    assert.ok(src, 'inline <script> blocks are blocked by the security policy; move the code into app.js');
    assert.equal(body.trim(), '', 'script tags with src must be empty');
    assert.ok(!/^(https?:)?\/\//i.test(src), 'third-party script not allowed: ' + src);
    return src.replace(/^\.?\//, '');
});
assert.ok(!hostsIn(html).has('cdn.tailwindcss.com'), 'Tailwind CDN must not return; rebuild assets/site.css instead');
assert.ok(!/\son[a-z]+\s*=\s*["']/i.test(html), 'inline event handler attributes are blocked by the security policy');
assert.ok(!/javascript:/i.test(html), 'javascript: URLs are blocked by the security policy');

// 2. The Content-Security-Policy meta tag comes before any stylesheet or script and allows scripts only from this site.
const cspMatch = head.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
assert.ok(cspMatch, 'Content-Security-Policy meta tag present');
const firstResource = head.search(/<(link|script|style)\b/i);
assert.ok(cspMatch.index < firstResource, 'policy must come before the first stylesheet or script');
const directives = Object.fromEntries(cspMatch[1].split(';').map(part => part.trim().split(/\s+/)).filter(p => p[0]).map(([name, ...values]) => [name, values]));
assert.deepEqual(directives['script-src'], ["'self'"], "script-src must be exactly 'self'");
assert.deepEqual(directives['default-src'], ["'self'"]);
assert.deepEqual(directives['object-src'], ["'none'"]);
assert.deepEqual(directives['base-uri'], ["'self'"]);
for (const [name, values] of Object.entries(directives)) {
    assert.ok(!values.includes("'unsafe-eval'"), name + ' must not allow unsafe-eval');
    if (name === 'script-src' || name === 'default-src') assert.ok(!values.includes("'unsafe-inline'"), name + ' must not allow inline code');
}
const apiHost = read('app.js').match(/const DELIVERY_API = '([^']+)'/)[1];
assert.ok(directives['connect-src'].includes(apiHost), 'connect-src must allow the delivery API ' + apiHost);

// 3. Stylesheets and fonts load only from this site, so no visitor IP address goes to Google or a CDN.
for (const host of ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com']) {
    assert.ok(!hostsIn(head).has(host), host + ' must not be loaded; self-host the file instead');
}
const stylesheets = [...head.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>|<link\b[^>]*href="[^"]+"[^>]*rel="stylesheet"[^>]*>/gi)].map(m => m[0]);
const localStyles = [];
for (const tag of stylesheets) {
    const href = tag.match(/\shref="([^"]+)"/)[1];
    assert.ok(!/^(https?:)?\/\//i.test(href), 'third-party stylesheet not allowed: ' + href);
    const file = href.replace(/^\.?\//, '');
    localStyles.push(file);
    // A vendored stylesheet that carries an integrity hash must still match it byte for byte.
    const integrity = tag.match(/\sintegrity="(sha(?:256|384|512))-([A-Za-z0-9+/=]+)"/);
    if (integrity) {
        const digest = createHash(integrity[1]).update(readFileSync(new URL('../' + file, import.meta.url))).digest('base64');
        assert.equal(digest, integrity[2], file + ' must match its integrity hash');
    }
}
assert.ok(localStyles.includes('assets/fonts/fonts.css'), 'self-hosted Google Fonts stylesheet linked');
assert.ok(localStyles.some(file => /^assets\/vendor\/fontawesome-[\d.]+\/css\/all\.min\.css$/.test(file)), 'self-hosted Font Awesome stylesheet linked');
assert.ok(localStyles.includes('assets/site.css'), 'compiled Tailwind stylesheet linked');
const tailwindLink = head.indexOf('href="assets/site.css"');
assert.ok(tailwindLink > head.lastIndexOf('</style>'), 'compiled Tailwind CSS must load after the page <style> block (same order the CDN used)');
const css = read('assets/site.css');
assert.ok(css.length > 10000 && css.includes('.bg-obsidian-950') && css.includes('.bg-parchment-50') && css.includes('Libre Baskerville'), 'compiled CSS includes the site theme');

// 4. The PDF module loads the self-hosted jsPDF copy, and the copy matches its integrity hash.
const pdfModule = read('payments/document-pdf.mjs');
assert.ok(html.includes("import('./payments/document-pdf.mjs')") || read('app.js').includes("import('./payments/document-pdf.mjs')"), 'PDF module import found');
const vendorPath = pdfModule.match(/new URL\('\.\.\/(assets\/vendor\/[^']+)', import\.meta\.url\)/)?.[1];
assert.ok(vendorPath, 'PDF module must load jsPDF from this site');
assert.deepEqual([...hostsIn(pdfModule.replace(/^\s*\/\/.*$/gm, ''))], [], 'PDF module must load jsPDF and its font from this site');
const pdfFontPath = pdfModule.match(/FONT_URL = new URL\('\.\.\/(assets\/fonts\/[^']+\.ttf)', import\.meta\.url\)/)?.[1];
assert.ok(pdfFontPath, 'PDF module must load its font from this site');
const expected = pdfModule.match(/SCRIPT_INTEGRITY = '(sha384-[^']+)'/)[1];
const actual = 'sha384-' + createHash('sha384').update(readFileSync(new URL('../' + vendorPath, import.meta.url))).digest('base64');
assert.equal(actual, expected, 'vendored jsPDF must match SCRIPT_INTEGRITY');

// 5. The Pages workflow publishes every local file the page loads (a missing file is a 404 on the live site).
const workflow = read('.github/workflows/publish-pages.yml');
const copyLines = [...workflow.matchAll(/cp( -r)? --parents ([^\n]+) _site\//g)];
assert.ok(copyLines.length, 'publish-pages.yml copy step found');
const publishedFiles = copyLines.filter(m => !m[1]).flatMap(m => m[2].trim().split(/\s+/));
const publishedDirs = copyLines.filter(m => m[1]).flatMap(m => m[2].trim().split(/\s+/).map(dir => dir.replace(/\/$/, '') + '/'));
const isPublished = file => publishedFiles.includes(file) || publishedDirs.some(dir => file.startsWith(dir));
// Font and image files that the local stylesheets point to (fonts.css, Font Awesome webfonts) must ship too.
const cssAssets = localStyles.flatMap(sheet => [...read(sheet).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)]
    .map(([, ref]) => ref.split(/[?#]/)[0])
    .filter(ref => ref && !/^(data:|https?:|\/\/)/i.test(ref))
    .map(ref => new URL(ref, new URL(sheet, 'file:///site/')).pathname.replace(/^\/site\//, '')));
assert.ok(cssAssets.length > 0, 'local stylesheets reference their font files');
for (const file of [...new Set([...scriptFiles, ...localStyles, ...cssAssets, 'payments/document-pdf.mjs', vendorPath, pdfFontPath])]) {
    assert.ok(existsSync(new URL('../' + file, import.meta.url)), file + ' exists');
    assert.ok(isPublished(file), file + ' must be listed in publish-pages.yml');
}
for (const privateFile of ['payments/worker.mjs', 'payments/schema.sql', 'package.json', 'tailwind.config.js']) {
    assert.ok(!isPublished(privateFile), privateFile + ' must not be published');
}

console.log('Passed: scripts load only from this site, the policy blocks inline and third-party scripts, fonts and Font Awesome are self-hosted (Font Awesome still hash-checked), jsPDF and the PDF font are self-hosted and verified, and every loaded file is published.');
