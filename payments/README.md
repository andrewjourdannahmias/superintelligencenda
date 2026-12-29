# Verified Stripe delivery and document API

Production API: https://api.superintelligencenda.com
Website: https://www.superintelligencenda.com

## Purchase flow
1. The browser sends signed consent, a profile public key and a versioned draft to POST /v1/orders. The Worker imports ../mode-c.js and generates C, A and B (AL–WY). It returns 52 ordered hashes alongside the checkout credentials. A client mismatch stops the redirect. Existing orders remain readable. The previous {bundle} order-creation payload is incompatible. Deploy both components together in staging before production.
2. The API stores an order and returns an unpredictable access token. The browser saves it locally before opening the live Stripe Payment Link with client_reference_id.
3. A signed live Stripe webhook verifies payment for the configured bundle link. Unpaid, wrong-link, forged and stale events do not unlock documents.
4. Stripe redirects to the website. The browser polls the order and automatically downloads the saved bundle as a PDF after payment verification. Separate Download PDF and Download TXT buttons remain available. The page also exposes manual download and private API-configuration controls.
5. A private service API key is issued only for a verified paid order. Refunds and disputes revoke access.

Delivery is an in-browser PDF or TXT download, not email. Keep the private API configuration for future access. Checkout should begin on the website so the order is linked to the customer's document snapshot. A direct standalone Payment Link purchase lacks this snapshot and requires manual assistance.

## Customer API
Use Authorization: Bearer YOUR_PRIVATE_SERVICE_KEY. New orders also require a fresh browser signature as described below.
- GET /v1/me — inspect verified document-access scope.
- GET /v1/documents/bundle — download the saved bundle with a payment receipt.

The API key is only for SuperintelligenceNDA document access. It does not authenticate to third-party AI providers, modify their data policies, or prove their assent to an NDA. Payment is recorded separately from legal execution.

## Owner configuration
- Cloudflare Worker: superintelligencenda-delivery
- Cloudflare D1 database: superintelligencenda-orders
- Bindings: DB, TOKEN_SECRET, STRIPE_WEBHOOK_SECRET
- Webhook path: /webhooks/stripe
- Payment link: plink_1UdUHCPLxF0ESp8cJlU9fYN5
- Live Stripe endpoint: we_1UdUSbPLxF0ESp8chdTPJQ0c
- Events: checkout.session.completed, checkout.session.async_payment_succeeded, checkout.session.async_payment_failed, checkout.session.expired, charge.refunded, charge.dispute.created.
- Hourly cleanup deletes pending/failed orders older than 30 days and old rate-limit buckets. Paid order snapshots remain stored for repeat downloads.
- Secrets live in Cloudflare secret bindings and are not in this repository. Keep TOKEN_SECRET stable: changing it invalidates existing derived API keys.
- Worker logs omit document content, access tokens, API keys and webhook secrets. Query strings are redacted.

## Tax setup remains separate
Stripe Tax is enabled on the checkout link. No tax registrations were recorded at setup. Add only confirmed registrations obtained from tax authorities, and review the account's existing Legal Services product tax classification. International payment acceptance does not register the business for tax.

## Validation
Node's built-in sqlite is used for the backend integration tests:
    node payments/worker.test.mjs
    node payments/frontend.test.mjs
    node payments/export-lock.test.mjs
    node payments/document-format.test.mjs

Tests cover payment signatures, stale events, pending access denial, paid fulfillment, duplicate delivery, credential scope, refunds and out-of-order success events. The live health endpoint and unpaid-access denial were checked without charging a card. A real paid transaction was not performed.

## Print and export controls

Ordinary visits no longer automatically unlock from a previously saved paid order. Automatic restoration is limited to a fresh checkout return carrying the locally recorded in-progress checkout marker, which is consumed after server verification. A return URL by itself is insufficient. Customers can explicitly use Check payment to restore an existing purchase. Changes to identity, international particulars, provider selections or signature input immediately relock exports; revision checks prevent late verification responses from undoing that relock. Saved paid documents remain available through the authenticated API and explicit restoration.

Run `node payments/payment-resume.test.mjs` to check saved-order startup, fresh returns, explicit restoration, relocking after edits and in-flight response races.

All navigation, contract TXT, paid PDF/TXT, Mode C, copy and private-configuration controls now share one default-locked state with padlocks, explicit Locked labels and neutral disabled styling. Verified paid credentials unlock them; failed verification relocks every control and clears the cached service credential. Saving the API configuration also rechecks paid access immediately before downloading. Restored-state pages recheck access instead of trusting a return URL.

The public homepage has a narrowly scoped Super Bot Fight Mode exception for GET `/` and `/index.html` on the apex and www hosts to prevent repeated browser challenges. WAF managed rules, rate limits, the separate API exception, application authentication and signed-webhook verification remain in place. Other paths and methods are not included in the homepage exception.
All nine print/text-download controls are disabled by default. Verified paid orders unlock them. Each button action rechecks paid access with the delivery API; a verification failure relocks them. Unpaid browser printing renders a payment-required notice. The export-lock tests exercise pending, paid and revoked access against the actual frontend code.

This is an export-control gate, not a private-content paywall. The current HTML preview, generators and repository history still contain document text. A visitor can copy publicly delivered text or inspect source. Protecting the template content itself requires serving the complete documents only after server-side payment verification and showing a limited public preview.

## PDF and TXT downloads
The paid-order controls offer Download PDF and Download TXT. The default automatic download is PDF; the existing Print / Save PDF option remains available. Both formats read the same verified server-stored bundle. PDF generation runs in the customer's browser using jsPDF 4.2.1 (MIT), loaded with a pinned URL and SHA-384 integrity check, plus the Noto Serif font (SIL Open Font License), self-hosted at assets/fonts/noto-serif-v33-regular.ttf. Customer document text is not sent to a PDF conversion service. If a browser blocks the dependency or an automatic download, the customer can retry Download PDF or choose TXT or Print / Save PDF. The PDF includes pagination and embedded font support for legal symbols.

A generated 51-document sample was checked as a valid multi-page PDF, with readable extracted text and section symbols. No live purchase was made for this test.

## Verifying new TXT packages

Use the saved TXT as UTF-8 with LF endings. Line 3 identifies the SHA-256 of line 4, excluding its newline. Line 4 is JSON containing the model index, generation time, version, unsigned status and an ordered record per document. Starting immediately after the last byte of that line, skip two LF bytes and hash exactly the record's byte count. Repeat for all 52 records. Exclude the appended payment receipt. The PDF is a presentation copy. Use the TXT to verify bytes. A digest cannot demonstrate identity, assent or authority. Retain any later executed file with its own separate digest and signing evidence.

Run node payments/package.test.mjs to compare the browser and server outputs including multi-byte text, all selected providers, the 1,500,000-byte ceiling and the manifest. No signing service or live transaction is involved.

## Registry seal

The preview shows a locked message until the order credentials endpoint verifies paid access. The seal then shows only the last four characters of the order key. The private key remains in the non-printing service panel and API configuration. The active preview digest is calculated locally for document generation and displayed after verification. It is not an access token or proof of payment. Editing the draft or losing verified access relocks the displays.

## Device licensing rollout

The website and Worker are a matched release. First test in a separate staging database with synthetic orders and an isolated Stripe test setup. Apply device-migration.sql to existing D1 databases; schema.sql already includes these tables for fresh installs. Verify the migration, preserve all bindings and secrets, and deploy both components together with checkout paused until both sides match. Refresh the HTML and app.js together. Never restore a bearer-only Worker over registered orders. If problems occur pause new checkout and keep the signature checks on existing device orders. No customer data or live keys belong in tests.

The device is one registered browser profile per purchase. A non-exportable P-256 Web Crypto key is stored in IndexedDB. This does not establish physical hardware identity or prevent copying a downloaded document. Legacy v4 orders retain their previous rights. New version-8 orders require a device and signed consent for the specific draft and terms version. Bump the version whenever the purchase text changes and retain the released text in Git. Store acceptance time, registered key, order ID and terms version, independent of payment status. Stripe's verified paid session links the order to its purchaser. No signup or identity check occurs before payment.

For new API orders call proofFor(path, apiKey) in the registered site's app context via a trusted first-party integration. Use only the pathname (e.g. /v1/me or /v1/documents/bundle). Supply the returned proof as X-SNDA-Proof with the bearer key. The website signs its order requests automatically. Do not paste untrusted scripts into the browser. Standalone bearer-only tools cannot use these new licenses. Proofs bind path, credential digest, timestamp and a single-use nonce. Clock tolerance is three minutes. Ensure preflight permits X-SNDA-Proof on the delivery API. Existing access and refund checks still apply.

## Support-assisted replacement

1. Locate the original paid checkout in Stripe. Match the original order ID to client_reference_id. Verify payment, no refund or dispute, and confirmation through the original purchase email. A receipt number or incoming phone call alone is insufficient. Never request API credentials, payment details or passwords. Stop if the identity or order is uncertain.
2. Use node payments/approve-transfer.mjs in a private console. Only a trusted operator with D1 write access can approve. A new approval supersedes the previous one. Share the single-use code only through the original verified customer channel. Do not paste it into issue trackers or logs.
3. The purchaser opens Purchase terms and support on the replacement profile and selects Activate a verified device transfer. Redeeming the code within 15 minutes rotates the order token and API credential and replaces the registered public key in one database transaction. The previous credential stays active until redemption. The document bundle is unchanged.
4. Confirm the order and revision in license_transfers. Decline any transfer for a revoked order. To cancel an outstanding approval clear approval_hash and expires_at for that specific order. For a lost response issue a new approval after re-verification. Legacy orders remain under their original procedure.
