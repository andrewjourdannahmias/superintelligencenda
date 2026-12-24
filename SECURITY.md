# Security Policy

## About This Project

This repository contains the SuperintelligenceNDA website, document generators, Stripe payment verification, and Cloudflare document-delivery API maintained by Andrew Nahmias (Andrew Jourdan).

Security reports concerning this repository, its website, or its deployment configuration are welcome.

## Supported Versions

| Version | Security Support |
| --- | --- |
| Current production version | Supported |
| Previous versions | Evaluated on a case-by-case basis |
| Unmaintained versions | No guaranteed security updates |

Security fixes will generally be applied to the current production version.

## Reporting a Vulnerability

**Please do not publicly disclose an unpatched security vulnerability.**

### Preferred method: GitHub Private Vulnerability Reporting

If private vulnerability reporting is enabled for this repository, submit your report through GitHub's private reporting workflow:

https://github.com/andrewjourdannahmias/superintelligencenda/security/advisories/new

This channel is preferred because it allows vulnerability details to be shared privately with the repository maintainer. If GitHub does not offer a private reporting option, do not post exploit details, credentials, personal information, or other sensitive information in a public issue. Instead, use a verified private contact method published by the repository owner.

- Repository: https://github.com/andrewjourdannahmias/superintelligencenda
- Website: https://www.superintelligencenda.com/

### Information to include

Please include as much of the following information as you can safely provide:

- **Summary:** A concise description of the suspected vulnerability.
- **Affected component:** The relevant file, page, endpoint, configuration, or dependency.
- **Impact:** What an attacker might be able to do.
- **Reproduction steps:** Minimal steps to reproduce the issue.
- **Evidence:** Relevant logs, screenshots, or proof-of-concept details, with secrets and personal information removed.
- **Suggested remediation:** A proposed fix or mitigation, if known.

Do not access another person's account or data to prove a vulnerability.

## Delivery and Response Process

Please deliver reports privately through the reporting channel described above.

After receiving a report, the maintainer will make reasonable efforts to:

1. Review the report and determine whether it describes a reproducible security issue.
2. Assess its potential impact and urgency.
3. Investigate and develop an appropriate fix or mitigation.
4. Verify the fix before deployment, where practical.
5. Communicate relevant progress or resolution when the report includes a usable contact method.
6. Coordinate public disclosure after the issue has been addressed or the risk has otherwise been considered.

Response and remediation times depend on severity, complexity, and the information provided. No specific response or resolution deadline is guaranteed by this policy.

## Responsible Disclosure

Please allow a reasonable opportunity to investigate and address a reported vulnerability before publicly disclosing technical details.

Please do not:

- Access, modify, or disclose data belonging to other people.
- Disrupt website availability or business operations.
- Perform destructive testing or denial-of-service attacks.
- Use phishing, social engineering, or physical attacks.
- Retain, download, or share sensitive information beyond what is reasonably necessary to demonstrate the issue.

Only test systems and resources you are authorized to assess.

## Scope

Reports may concern security weaknesses in:

- This repository's source code and configuration.
- The production website at https://www.superintelligencenda.com/.
- Website deployment and domain configuration related to this project.
- Third-party dependencies or integrations where the issue directly affects this project.

Third-party services are independently operated. When appropriate, report issues in those services through their own security-reporting channels.

## Out of Scope

The following are generally not considered security vulnerabilities on their own:

- Automated scanner output without a reproducible security impact.
- Missing security headers without a demonstrated risk.
- General best-practice recommendations that do not identify a practical vulnerability.
- Social engineering, physical attacks, or denial-of-service testing.
- Issues in unrelated third-party services.

## Policy Updates

This policy may be updated as the project, website, and reporting procedures evolve.

Last reviewed: November 19, 2026.

## Payment and document-access reports

Report bypasses of paid-access checks, invalid webhook acceptance, leaked order tokens, exposure of saved documents, refund/dispute revocation failures, and secret leakage privately. Never include live API keys, webhook secrets, payment details, customer documents, or usable access tokens in a public report. Redact them from evidence. Do not charge cards or access another customer's order to demonstrate an issue. Use authorized local tests or Stripe test-mode resources.

The existence of an advisory URL does not confirm that private vulnerability reporting is enabled. If unavailable, use a verified private contact channel and do not publish exploit details.

## Workflow safeguards

Repository workflows use reviewed action releases pinned to full commit SHAs,
read-only repository permissions for checks, and explicit job timeouts. Checkout
does not persist credentials. Dependabot proposes weekly action updates; review
them before merging. Deployment permissions are granted only where needed.

The Payment and document security check runs the existing local Node.js test suites and DOM-injection regression checks on pull requests and pushes to main, using synthetic data and no live secrets or card charges. It also runs the script-policy test and rebuilds assets/site.css from the pinned Tailwind version, failing if the committed stylesheet is out of date.

GitHub-hosted workflow logs remain subject to retention and deletion permissions.
These workflow safeguards do not create an immutable external log archive or an
automatic anomaly-based token revocation service. Keep credentials narrowly scoped
and revoke exposed credentials promptly. VS Code extension enforcement belongs in
application or managed-device policy, not repository extension recommendations.

CodeQL security analysis scans GitHub Actions and JavaScript/TypeScript (including the payment Worker) on pull requests, pushes to main, and a weekly schedule. The Python job scans revisions containing `.py` files. Otherwise, the job summary reports that Python analysis was skipped. Analysis jobs can upload security results and do not receive live payment secrets.

## Browser script policy

The checkout keeps each buyer's order access token and verified service API key in browser storage. Any script running on the page can read them, so the page runs only its own code.

- index.html sets a Content-Security-Policy meta tag with `script-src 'self'`. Scripts run only from files served by www.superintelligencenda.com: app.js, mode-c.js, payments/document-pdf.mjs and the self-hosted jsPDF copy in assets/vendor/. Inline scripts, inline event handlers, `eval` and scripts from any other host are blocked.
- Tailwind CSS is compiled into assets/site.css. The in-browser Tailwind compiler from cdn.tailwindcss.com is no longer loaded.
- Fonts and icons are self-hosted, so visitors' browsers never contact Google or cdnjs. Inter, Libre Baskerville, JetBrains Mono and Great Vibes are in assets/fonts/ (fonts.css plus the .woff2 files Google Fonts serves). Font Awesome Free 6.5.1 is an unmodified copy in assets/vendor/fontawesome-6.5.1/; its stylesheet keeps the SHA-512 integrity hash, so the browser rejects a changed file.
- jsPDF is served from this site and still checked against its SHA-384 integrity hash before it runs.
- `style-src` and `font-src` allow only this site. `connect-src` allows only this site and the delivery API (api.superintelligencenda.com); the Noto Serif font the PDF generator embeds is served from assets/fonts/. `object-src` is `'none'`, and `base-uri` and `form-action` are limited to this site.
- A meta tag cannot set `frame-ancestors`. Framing protection stays in Cloudflare's `Content-Security-Policy: frame-ancestors 'none'` and `X-Frame-Options: DENY` headers. Browsers enforce both policies together.

Cloudflare JavaScript detections inject an inline script on this zone. The policy blocks it, which logs a console error and skips that bot signal. Visitors are not blocked. To silence the error, turn off JavaScript detections in the zone's bot settings. Do not add `'unsafe-inline'` to `script-src`.

Before adding any outside resource, prefer a self-hosted copy. Never add a third-party script or stylesheet. Do not load fonts from Google Fonts or a CDN, because every page view would send the visitor's IP address to that provider. If the page needs a new host for styles, fonts, images or API calls, update the policy in index.html and the expectations in payments/static-assets.test.mjs. Add every new file the page loads to the copy list in .github/workflows/publish-pages.yml (files on the first `cp` line, whole folders such as assets/fonts on the `cp -r` line).

## Document and header checks

Use Python 3.10+ from the repository root. Keep private files outside the
checkout. These commands print status or field names without document contents.

- `python3 scripts/verify_integrity.py /path/to/bundle.txt` compares the original
  UTF-8 bytes before the final payment receipt with its document_sha256 value.
  Preserve line endings. Someone who changes both the receipt and the text can
  defeat this consistency check. For an independently trusted whole-file hash,
  use `python3 scripts/verify_integrity.py /path/to/file --sha256 HEX_DIGEST`.
  Neither mode verifies payment, identity, or assent.
- `python3 scripts/validate_contracts.py /path/to/bundle.txt` checks state names,
  order, identifiers, headings, numbered clauses, required fields and signature
  blocks. It checks structure only. It does not assess legal accuracy.
- `python3 scripts/audit_security_headers.py` sends one unauthenticated GET to
  the public www homepage. It checks nosniff, HSTS, referrer policy, CSP source
  directives and framing restrictions. It does not follow redirects or change
  configuration. This is a baseline check, not a complete CSP review.

Exit codes are 0 for pass, 1 for findings and 2 for unreadable or inconclusive
input. The payment workflow uses synthetic contracts and offline tests on pull
requests. On main pushes and manual runs the live header report is advisory
and appears in the workflow summary. Run the offline checks locally with
`node payments/per-user.test.mjs` and
`python3 -m unittest discover -s scripts -p 'test_checks.py'`.
