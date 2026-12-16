# Watamu Kings

Watamu Kings is an editorial travel site for Kenyan safaris, Indian Ocean beach holidays and journeys that combine both. It uses plain HTML, CSS, vanilla JavaScript and a small, dependency-free Node.js generator. Netlify serves the resulting static files. Enquiries go directly from the browser to Web3Forms, without Netlify Forms or a submission backend.

## Run locally

With Node.js 22 or later, run `npm run build`, then serve `dist` with a static server, for example `python3 -m http.server 8889 --directory dist`. Open `http://localhost:8889/`. Netlify uses the same build command and publish directory. The generator writes a real `index.html` for each route so nested pages can be opened directly without a client-side router.

## Maintain the site

- Edit the site name, canonical origin, public contact email, Web3Forms public form identifier, logo path and social profiles in `js/config.js`. Only non-empty HTTPS social URLs are rendered.
- Edit holiday pages in `site/pages.js` and destination guides in `site/destinations.js`. The navigation, footer, image helpers and enquiry links are shared from `site/components.js`.
- Keep original photography and responsive WebP variants in `assets/images/`. The file called `watamu-kings-hero.webp` in the uploads was a brand graphic rather than a coastal photograph; it was saved as `watamu-hero.webp` and featured on About. The homepage uses the supplied beach photograph. No `safari-lodge.webp` was supplied; other images are not presented as specific lodges.
- Sitemap and robots rules are generated alongside the HTML. The 404 page is generated separately and omitted from the sitemap.

## Launch checks

The configured production origin is `https://watamukings.com`. The domain did not resolve during setup, and the Netlify project was private. The production domain, HTTPS and public project visibility need to be confirmed before promoting the site or expecting it to be indexed. Domain-specific redirects are not configured while the canonical host is unavailable.

The enquiry form uses the supplied public Web3Forms identifier. The provider returned HTTP 403 to test submissions during setup; email delivery has not been verified. After the site is reachable, check the form’s permitted domains and configured recipient in Web3Forms, then submit a labelled enquiry from the live contact page and confirm that it reaches the reservations inbox. Check failure handling separately without treating a submission or confirmation as a booking.
