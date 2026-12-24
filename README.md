# SuperintelligenceNDA

## Unsigned package v2 • review branch

Modes A and B share the international template's general clauses. They substitute domestic scope, protected disclosures, governing law and dispute procedures. Exhibit A is informational. Exhibit B is a set of research references. No state deadline or forum is promised. Exhibit C stays separate. Optional D–H forms require completion and acceptance. This service does not collect signatures.

Open /?mode=international to review Mode C. Domestic checkout includes an editable blank international instrument with selected references if the international particulars are incomplete. International checkout requires complete particulars. Review unfilled fields in the other templates before use.

The browser previews and Worker import the same template logic from mode-c.js. The Worker creates the order snapshot from typed particulars and selected references. The browser compares every returned text digest before opening checkout. Public preview source remains visible. No source confidentiality is implied.

**Release dependencies** — Coordinate the Worker and Pages rollout. The order request format changes. Pause new checkout during cutover, keep paid downloads and webhook handling available, and test a staging order before reopening. Obtain independent counsel review of the 50 state references, international authorities, selected law and forum, processing arrangements and execution formalities before commercial release.

Run all payments/*.test.mjs suites with Node 24 and Python 3 available. See [delivery details](payments/README.md).

Website and document generator for a master 50-state omnibus NDA and 50 individual state templates, with a selectable AI-provider matrix and verified Stripe document delivery.

- [Website](https://www.superintelligencenda.com/)
- [Payment, delivery, configuration, and test documentation](payments/README.md)

## Repository resources

| Resource | Purpose |
| --- | --- |
| [LICENSE](LICENSE) | Proprietary rights notice for original project materials |
| [LEGAL.md](LEGAL.md) | Legal scope, document execution, purchases, and permissions |
| [INTELLECTUAL_PROPERTY.md](INTELLECTUAL_PROPERTY.md) | Copyright, reuse, and ownership boundaries |
| [TRADEMARKS.md](TRADEMARKS.md) | Project branding and third-party attribution |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Browser libraries, fonts, and upstream licenses |
| [SECURITY.md](SECURITY.md) | Private vulnerability reporting and delivery process |
| [AGENTS.md](AGENTS.md) | Repository instructions for automated coding agents |

## Project layout

- index.html: website markup, page styles, and the Content-Security-Policy.
- app.js: the page's main script: provider matrix, document generators, and checkout.
- mode-c.js: Mode C international agreement.
- assets/site.css: compiled Tailwind CSS, built from styles/tailwind.css and tailwind.config.js.
- assets/vendor/jspdf-4.2.1.umd.min.js: self-hosted jsPDF for paid PDF downloads.
- payments/worker.mjs and payments/schema.sql: payment verification and saved-document API.
- payments/document-pdf.mjs: browser-side PDF generation (published with the website).
- payments/*.test.mjs: payment, export, document-format, copy-control, and script-policy checks.

## Styling and script policy

The page's styles come from Tailwind CSS 3.4.17, compiled once into `assets/site.css`. The page no longer runs Tailwind's in-browser compiler from cdn.tailwindcss.com. After adding or changing Tailwind classes in index.html, app.js or mode-c.js, rebuild the stylesheet and commit it:

    npm ci
    npm run build:css

`tailwind.config.js` holds the site theme (fonts and the parchment and obsidian colors). `styles/tailwind.css` is the build input. Neither file is published. The pull-request check fails if `assets/site.css` is out of date.

index.html carries a Content-Security-Policy that lets scripts run only from this site's own files. Inline `<script>` blocks, inline event handlers such as `onclick=`, and scripts from other hosts are blocked. Put new code in app.js. Read the browser script policy in SECURITY.md before adding any outside resource. `node payments/static-assets.test.mjs` checks the policy, the Font Awesome integrity hash, the self-hosted jsPDF copy, and that every file the page loads is published.

## Access and execution

Original project materials are proprietary; third-party components retain their licenses. Payment grants the document access implemented by the service and does not establish any AI provider's signature or assent. Customer rights remain subject to applicable purchase terms and separate agreements. Public previews contain document text; export controls are not a complete content paywall. See LEGAL.md for details.

## Per-user intake

Public intake starts with blank identity fields. Each user's name, commercial brand, contact email, and primary domicile populate the master contract and all 50 individual state templates. Both parties complete and sign the finished agreement outside this service. No founder details or signature are inserted. Saved snapshots are unchanged.
