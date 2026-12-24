# Third-party notices

Third-party components retain their own copyrights and license terms. The repository's proprietary rights notice does not replace or restrict those licenses. Preserve upstream notices and include the applicable license texts when redistributing components or embedding them in distributed artifacts.

## Browser dependencies

| Component | Use | Upstream license / attribution |
| --- | --- | --- |
| Tailwind CSS 3.4.17 | Website styling; compiled at build time into assets/site.css (license banner retained). Build tool only, from npm | MIT; Tailwind Labs, Inc. [License](https://github.com/tailwindlabs/tailwindcss/blob/v3.4.17/LICENSE) |
| Font Awesome Free 6.5.1 | Website CSS and icon fonts; unmodified copy self-hosted at assets/vendor/fontawesome-6.5.1/ (license in its LICENSE.txt) and checked against an integrity hash | Fonticons, Inc. Code: MIT; fonts: SIL OFL 1.1; SVG/JS icons: CC BY 4.0. [Versioned notices](https://github.com/FortAwesome/Font-Awesome/blob/6.5.1/LICENSE.txt) |
| jsPDF 4.2.1 | Client-side PDF generation; unmodified copy self-hosted at assets/vendor/jspdf-4.2.1.umd.min.js (license header retained) and checked against an integrity hash | MIT; James Hall and yWorks GmbH. [License](https://github.com/parallax/jsPDF/blob/v4.2.1/LICENSE) |
| Great Vibes | Website font; self-hosted in assets/fonts/ (license in assets/fonts/licenses/great-vibes.txt) | SIL OFL 1.1. [Font license](https://github.com/google/fonts/blob/main/ofl/greatvibes/OFL.txt) |
| Inter | Website font; self-hosted in assets/fonts/ (license in assets/fonts/licenses/inter.txt) | SIL OFL 1.1. [Font license](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt) |
| JetBrains Mono | Website font; self-hosted in assets/fonts/ (license in assets/fonts/licenses/jetbrains-mono.txt) | SIL OFL 1.1. [Font license](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/OFL.txt) |
| Libre Baskerville | Website font; self-hosted in assets/fonts/ (license in assets/fonts/licenses/libre-baskerville.txt) | SIL OFL 1.1. [Font license](https://github.com/google/fonts/blob/main/ofl/librebaskerville/OFL.txt) |
| Noto Serif | Embedded font in generated PDFs; self-hosted at assets/fonts/noto-serif-v33-regular.ttf (license in assets/fonts/licenses/noto-serif.txt) | SIL OFL 1.1. [Font license](https://github.com/google/fonts/blob/main/ofl/notoserif/OFL.txt) |

The linked upstream notices identify the font authors and any reserved font names. Keep original license comments in vendored libraries; when vendoring, modifying, or redistributing assets, retain required copyright, attribution, license, and reserved-name notices. PDF font embedding remains subject to the font's license.

## Services and referenced models

GitHub Pages, Cloudflare, Stripe and npm are independently operated services subject to their respective terms. Listing them here does not imply endorsement.

The provider matrix references proprietary models, open-weight models, open-source projects, research organizations, and model-hosting platforms. Each model's actual release license and service terms govern access and reuse. This repository does not distribute model weights or grant licenses to third-party models. Future releases have no assumed license or pricing.

Last reviewed: December 24, 2026, against index.html, app.js, package.json, payments/document-pdf.mjs, assets/fonts/ and assets/vendor/. Update this inventory when dependencies change.
