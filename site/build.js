import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../js/config.js';
import { destinationPaths, escape, footer, header, nav } from './components.js';
import { pages } from './pages.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = join(root, 'dist');
const domain = SITE_CONFIG.domain.replace(/\/$/, '');
const siteName = SITE_CONFIG.name;
const siteDescription = pages[0].description;

async function publish(file, content) {
  const path = join(output, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content, 'utf8');
}

function structuredData(page) {
  const canonical = `${domain}${page.url}`;
  const home = page.url === '/';
  const destination = Object.entries(destinationPaths).find(([, slug]) => page.url === `/destinations/${slug}/`);
  const label = page.crumb || destination?.[0] || nav.find(([, href]) => href === page.url)?.[0] || page.title.split(' | ')[0];
  const crumbs = [['Home', '/'], ...(destination ? [['Destinations', '/destinations/']] : []), ...(page.parent ? [page.parent] : []), [label, page.url]];
  const graph = [
    { '@type': 'Organization', '@id': `${domain}/#organization`, name: siteName, url: `${domain}/`, logo: `${domain}${SITE_CONFIG.logo}`, email: SITE_CONFIG.email },
    { '@type': 'WebSite', '@id': `${domain}/#website`, name: siteName, url: `${domain}/`, description: siteDescription, publisher: { '@id': `${domain}/#organization` }, inLanguage: 'en' },
    { '@type': page.url === '/contact/' ? 'ContactPage' : page.url === '/about/' ? 'AboutPage' : 'WebPage', '@id': `${canonical}#page`, name: page.title, url: canonical, description: page.description, isPartOf: { '@id': `${domain}/#website` }, inLanguage: 'en', ...(!home && { breadcrumb: { '@id': `${canonical}#breadcrumbs` } }) },
  ];
  if (!home) graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: crumbs.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${domain}${path}` })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function render(page) {
  const canonical = `${domain}${page.url}`;
  const description = escape(page.description);
  const title = escape(page.title);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#102A43">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${page.notFound ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${escape(canonical)}">`}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escape(siteName)}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  ${page.notFound ? '' : `<meta property="og:url" content="${escape(canonical)}"><script type="application/ld+json">${structuredData(page)}</script>`}
  <link rel="icon" href="${escape(SITE_CONFIG.logo)}" type="image/webp">
  <link rel="stylesheet" href="/css/style.css">
  <link rel="preload" href="/assets/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
  ${page.url === '/' ? '<link rel="preload" href="/assets/fonts/cormorant-italic.woff2" as="font" type="font/woff2" crossorigin>' : ''}
  <script src="/js/main.js" defer></script>
  ${page.url === '/contact/' || page.form ? '<script src="/js/forms.js" defer></script>' : ''}
</head>
<body>${header(page.url)}<main id="main">${page.body()}</main>${footer(page.url)}</body>
</html>`;
}

await mkdir(output, { recursive: true });
await Promise.all(['assets', 'css'].map((folder) => cp(join(root, folder), join(output, folder), { recursive: true })));
await mkdir(join(output, 'js'), { recursive: true });
await Promise.all(['main.js', 'forms.js'].map((file) => cp(join(root, 'js', file), join(output, 'js', file))));
await Promise.all(pages.map((page) => publish(page.notFound ? '404.html' : `${page.url.slice(1)}index.html`, render(page))));
await publish('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
await publish('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((page) => !page.notFound).map((page) => `  <url><loc>${escape(domain + page.url)}</loc></url>`).join('\n')}\n</urlset>\n`);
