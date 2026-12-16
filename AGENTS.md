# Project Guide

Watamu Kings is a static Netlify website. Keep the client stack to semantic HTML, CSS and vanilla JavaScript. The build uses only Node.js built-ins; do not add frameworks or server-side enquiry processing.

- `site/build.js` generates independent route files, canonical and Open Graph metadata, structured data, `404.html`, `robots.txt` and `sitemap.xml` under `dist/`.
- `site/pages.js` and `site/destinations.js` provide each route’s content. Keep destination guides original, practical and specific to the place. Do not invent prices, availability, reviews, partnerships or guaranteed sightings.
- `site/components.js` renders navigation, footer, image helpers and other shared components into the static HTML. Site-wide editable values live in `js/config.js`; avoid copying them into individual pages.
- `css/style.css` contains shared responsive styles. `js/main.js` enhances navigation and updates the footer year. `js/forms.js` enhances the browser’s direct Web3Forms POST with validation and feedback. Do not add Netlify Forms, a contact backend, a public phone number or unverified social links.
- Keep supplied images in WebP. Match images to their documented subjects; use an illustration or leave an image out rather than presenting an unrelated photo as a specific destination, property or service. `dist/` is generated and should not be edited directly.
