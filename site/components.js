import { SITE_CONFIG } from '../js/config.js';

export const destinationPaths = {
  Watamu: 'watamu', Malindi: 'malindi', Diani: 'diani', 'Maasai Mara': 'masai-mara',
  Amboseli: 'amboseli', Tsavo: 'tsavo', Samburu: 'samburu', Mombasa: 'mombasa',
};

export const nav = [
  ['Home', '/'], ['Safaris', '/safaris/'], ['Beach Holidays', '/beach-holidays/'],
  ['Experiences', '/experiences/'], ['Safari & Beach', '/safari-and-beach/'],
  ['Destinations', '/destinations/'], ['Rent', '/rent/'], ['About Us', '/about/'], ['Contact', '/contact/'],
];

const paths = {
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  down: '<path d="M12 4v15m-5-5 5 5 5-5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  wave: '<path d="M2 9c3.4 0 4.7-4 8-4s4.7 4 8 4c1.5 0 2.5-.8 4-2m-20 8c3.4 0 4.7-4 8-4s4.7 4 8 4c1.5 0 2.5-.8 4-2m-20 8c3.4 0 4.7-4 8-4s4.7 4 8 4c1.5 0 2.5-.8 4-2"/>',
  pin: '<path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/>',
  plane: '<path d="m21 3-7 18-3-8-8-3 18-7ZM11 13l10-10"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  facebook: '<path d="M14 21v-8h3l.5-4H14V7c0-1.2.7-2 2-2h2V2h-3c-3 0-5 1.8-5 5v2H7v4h3v8"/>',
  tiktok: '<path d="M14 3v12.5a4 4 0 1 1-4-4M14 3a5 5 0 0 0 5 5"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
};

export const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
export const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
export const contactLink = () => `<a href="mailto:${escape(SITE_CONFIG.email)}">${escape(SITE_CONFIG.email)}</a>`;
export const destinationURL = (name) => `/destinations/${destinationPaths[name]}/`;
export const enquiryURL = (type, destination) => `/contact/?${new URLSearchParams({ ...(type && { holiday: type }), ...(destination && { destination }) })}#enquiry`;
export const button = (label, href, style = 'gold') => `<a class="button button--${style}" href="${escape(href)}">${escape(label)} ${icon('arrow', 17)}</a>`;
export const textLink = (label, href) => `<a class="text-link" href="${escape(href)}">${escape(label)} ${icon('arrow', 17)}</a>`;
export const eyebrow = (label) => `<p class="eyebrow">${escape(label)}</p>`;

const images = {
  'amboseli': 'Wildlife on the Amboseli plains beneath snow-capped Kilimanjaro',
  'beach-resort': 'Palm-lined white beach beside turquoise water and sailing boats',
  'culture': 'People in white robes gathered outside a thatched building',
  'diani-beach': 'A camel and handler on Diani Beach with a sailing dhow offshore',
  'kenya-safari': 'A lion beside a safari vehicle in golden savannah grass',
  'maasai-mara': 'A herd of wildebeest crossing a muddy river in the Maasai Mara',
  'marine-park': 'Dolphins surfacing beside a wooden boat in coastal Kenya',
  'mombasa': 'Aerial view of Mombasa’s waterfront and harbour',
  'ocean-experiences': 'A snorkeller photographing a sea turtle above a coral reef',
  'samburu': 'People in colourful Samburu clothing in a dry, rocky landscape',
  'taxi': 'A white taxi crossing a bridge over water',
  'tsavo': 'A herd of elephants beside a red-earth waterhole in Tsavo',
  'watamu-hero': 'Watamu Kings: Safari, Beach, Experiences. A lion looks towards the coast beneath a golden sun.',
};

export function photo(name, { priority = false, sizes = '(max-width: 700px) 100vw, 50vw', className = '' } = {}) {
  const source = `/assets/images/${name}`;
  const [width, height] = name === 'taxi' ? [1310, 736] : [1344, 756];
  const responsive = name !== 'watamu-hero' ? ` srcset="${source}-480.webp 480w, ${source}-800.webp 800w, ${source}.webp ${width}w" sizes="${sizes}"` : '';
  return `<img class="${className}" src="${source}.webp"${responsive} width="${width}" height="${height}" alt="${escape(images[name])}" ${priority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

function brand() {
  return `<a class="brand" href="/" aria-label="${escape(SITE_CONFIG.name)} home"><img src="${escape(SITE_CONFIG.logo)}" alt="" width="228" height="164"><span><strong>${escape(SITE_CONFIG.name)}</strong><small>Safari • Beach • Experiences</small></span></a>`;
}

const navLink = (label, href, current) => `<a href="${href}"${href === current ? ' aria-current="page"' : ''}>${escape(label)}</a>`;

export function header(current) {
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="header-inner">
    ${brand()}
    <button type="button" class="menu-toggle" hidden aria-expanded="false" aria-controls="navigation"><span class="menu-lines" aria-hidden="true"></span><span>Menu</span></button>
    <nav id="navigation" aria-label="Main navigation"><ul class="nav-list">${nav.map(([label, href]) => href === '/destinations/' ? `<li class="nav-destinations${current.startsWith(href) ? ' is-current' : ''}"><span>${navLink(label, href, current)}<button class="destination-toggle" type="button" aria-label="More destinations" aria-expanded="false" aria-controls="destination-links" hidden>${icon('chevron', 14)}</button></span><ul id="destination-links" class="destination-links" hidden>${Object.entries(destinationPaths).map(([name, slug]) => `<li>${navLink(name, `/destinations/${slug}/`, current)}</li>`).join('')}</ul></li>` : `<li>${navLink(label, href, current)}</li>`).join('')}</ul></nav>
    ${button('Plan your trip', '/contact/#enquiry', 'nav')}
  </div></header>`;
}

export function footer(current) {
  const socials = Object.entries(SITE_CONFIG.social).flatMap(([name, href]) => /^https:\/\//i.test(href) ? [`<a href="${escape(href)}" aria-label="${escape(name)}">${icon(name)}</a>`] : []).join('');
  return `<footer class="site-footer"><div class="wrap"><div class="footer-grid">
    <div class="footer-brand">${brand()}<p>Discover Kenya's extraordinary beaches, wildlife and unforgettable experiences with Watamu Kings.</p></div>
    <nav aria-label="Footer quick links"><h2>Explore</h2><ul>${nav.map(([label, href]) => `<li>${navLink(label, href, current)}</li>`).join('')}</ul></nav>
    <nav aria-label="Footer destinations"><h2>Destinations</h2><ul>${Object.keys(destinationPaths).slice(0, 6).map((name) => `<li>${navLink(name, destinationURL(name), current)}</li>`).join('')}</ul></nav>
    <div><h2>Get in touch</h2><p>${contactLink()}</p>${textLink('Plan your holiday', '/contact/#enquiry')}${socials ? `<div class="socials">${socials}</div>` : ''}</div>
    </div><div class="footer-base"><small>© <span data-year>${new Date().getUTCFullYear()}</span> Watamu Kings. All rights reserved.</small><div><a href="/privacy-policy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a></div></div></div></footer>`;
}

export function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${items.map(([label, url]) => `<li>${url ? `<a href="${escape(url)}">${escape(label)}</a>` : `<span aria-current="page">${escape(label)}</span>`}</li>`).join('')}</ol></nav>`;
}

export function masthead({ label, title, intro, image, bread, action }) {
  return `<section class="masthead${image ? ' masthead--photo' : ''}">${image ? photo(image, { priority: true, sizes: '100vw' }) : ''}<div class="wrap masthead-inner">${breadcrumbs(bread || [[label]])}${eyebrow(label)}<h1>${title}</h1><p class="masthead-intro">${intro}</p>${action || ''}</div></section>`;
}

export function cta(title = 'Your Kenyan adventure starts here.', intro = 'Tell us what you have in mind and let us help you plan your journey.', href = '/contact/#enquiry', label = 'Plan your holiday') {
  return `<section class="journey-cta"><div class="wrap"><div>${eyebrow('Made for you')}<h2>${title}</h2><p>${intro}</p></div>${button(label, href)}</div></section>`;
}

export function listingCard({ title, copy, image, label, href, link, motif = 'compass' }) {
  return `<article class="listing-card"><div class="listing-image">${image ? photo(image, { sizes: '(max-width: 620px) 100vw, (max-width: 950px) 50vw, 34vw' }) : `<div class="illustration">${icon(motif, 47)}</div>`}</div><div class="listing-body">${label ? eyebrow(label) : ''}<h3>${title}</h3>${copy ? `<p>${copy}</p>` : ''}${textLink(link, href)}</div></article>`;
}
