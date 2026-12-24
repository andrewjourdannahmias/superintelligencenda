// Exercise the standalone template and, when present, the full Worker package.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import * as worker from './worker.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const browser = {window:{}};
vm.runInNewContext(read('mode-c.js'), browser);
const api = browser.window.SNDAModeC;
const providers = JSON.parse(read('app.js').match(/const intelligenceEntities = (\[[\s\S]*?\]);/)[1])
    .map(({parent,models})=>({parent,models}));
assert.equal(providers.length,74);
const us = {name:'Müller Example',email:'test@example.org',org:'',domicile:'Florida',
    receiver:'',purpose:'',effective:''};
const base = {version:api.version,mode:'omnibus',us,providers,international:{}};
const packaged = typeof worker.assemblePackage === 'function';
assert.equal(packaged,typeof api.documentsFor === 'function');
const hash = value => createHash('sha256').update(value).digest('hex');
const domestic = packaged ? api.documentsFor(base).slice(1) : [];
if (packaged) {
    assert.equal(domestic.length,51);
    for (const [,body] of domestic) {
        assert.doesNotMatch(body,/Mode C revision|mainland China|EXHIBIT C —|WIPO Arbitration Rules/);
    }
}
let count = 0, largest = 0;
for (const law of api.laws) for (const seat of api.seats) for (const training of [false,true]) {
    const international = {name:us.name,email:us.email,org:'',address:'1 Example',country:'Japan',
        region:'',receiver:'Example',receiverEmail:'b@example.com',receiverAddress:'2 Example',
        purpose:'Testing',language:'English',effective:'2026-12-24',law,seat,training};
    const text = api.text({...international,providers});
    assert.match(text,/Mode C revision: C-2\.51/);
    assert.doesNotMatch(text,/DTSA notice|EXHIBIT B —|18 U\.S\.C/);
    assert.ok(providers.every(p=>text.includes(p.parent+' — '+p.models)));
    count++;
    if (!packaged) continue;
    const order = {...base,mode:'international',international};
    const {bundle,hashes} = await worker.assemblePackage(order);
    const bytes = Buffer.from(bundle);
    largest = Math.max(largest,bytes.length);
    assert.ok(bytes.length <= 1500000);
    const [,,label,manifest] = bundle.split('\n',4);
    assert.equal(label,'Manifest SHA-256: '+hash(manifest));
    const {records} = JSON.parse(manifest);
    assert.equal(records.length,52);
    assert.equal(hashes.length,52);
    let offset = bytes.indexOf(Buffer.from(manifest))+Buffer.byteLength(manifest);
    for (const [i,entry] of records.entries()) {
        assert.equal(bytes.subarray(offset,offset+2).toString(),'\n\n');
        offset+=2;
        const value = bytes.subarray(offset,offset+entry.bytes);
        assert.equal(hash(value),entry.sha256);
        assert.equal(hashes[i],entry.sha256);
        assert.ok(value.equals(Buffer.from(i===0 ? text : domestic[i-1][1])),entry.id);
        offset+=entry.bytes;
    }
    assert.equal(offset,bytes.length);
}
assert.equal(count,340);
console.log('PASS: 340 all-provider previews'+(packaged ? ', 52 exact documents per order, max '+largest+' bytes' : ' (standalone)'));
