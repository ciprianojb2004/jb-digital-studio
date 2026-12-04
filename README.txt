JB DIGITAL STUDIO - PREMIUM EDITION (static HTML/CSS/JS)

Structure
- index.html, style.css, script.js: the agency website
- demos/: four fictional concept sites (Northline Builders, Elm & Co. Property, Atelier Beauty, The Olive Table)
- assets/: lightweight SVG covers for the portfolio and demos
- favicon.svg, 404.html, robots.txt, _headers (Cloudflare Pages)

BEFORE GOING LIVE
1. Contact email: hello@jbdigitalstudio.com is the address from the original package. If it is not an inbox you control, replace it in:
   - index.html (form attribute data-email and the "Prefer to write directly" link)
   - demos/*.html (the mailto link in the enquiry button)
2. The enquiry form opens the visitor's email app (mailto). It stores nothing. For stored leads you would need a backend or a form service.
3. The four portfolio projects are fictional. Keep that disclosure visible unless replaced by real client work.
4. Starter package price ("From $149") comes from the original package. Review all copy, prices and terms before selling.
5. Once the final domain is known, add a sitemap.xml and canonical/og:url tags, and update robots.txt.
6. Fonts (Instrument Serif, Manrope) load from Google Fonts with system fallbacks.

CLOUDFLARE PAGES: Connect the repository, Framework preset: None, Build command: blank, Output directory: / (root).
