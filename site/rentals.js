import { existsSync } from 'node:fs';
import { SITE_CONFIG } from '../js/config.js';
import { button, contactLink, escape, eyebrow, icon, masthead } from './components.js';

const groups = [
  { url: '/rent-cars-in-watamu/', crumb: 'Cars', name: 'Car hire', title: 'Rent a car in Watamu', description: 'Request a price for a medium car or big car rental in Watamu.', intro: 'For errands, airport runs and days further along the coast. Tell us your dates and ask for a price.', items: [
    ['medium', 'Medium car', 'A practical choice for couples and small groups getting around Watamu and Malindi.'],
    ['jeep', 'Big car', 'More room for families, groups and luggage. Tell us how many seats you need.'],
  ] },
  { url: '/rent-boats-in-watamu/', crumb: 'Boats', name: 'Boat hire', title: 'Rent a boat, kayak or jetski in Watamu', description: 'Request a price for a boat, kayak or jetski in Watamu.', intro: 'Get out on the water. Tides and weather shape each outing, so tell us the dates you have in mind.', items: [
    ['boat', 'Boat', 'For an outing on the water with your group. Ask about a skipper, safety equipment and timing.'],
    ['kayak', 'Kayak', 'Paddle at your own pace. Ask where to launch and which tide suits you.'],
    ['jetski', 'Jetski', 'Ask about where riding is permitted, the safety briefing and age requirements.'],
  ] },
  { url: '/rent-bikes-in-watamu/', crumb: 'Bikes', name: 'Bike hire', title: 'Rent a boda or quad bike in Watamu', description: 'Request a price for a boda bike or quad bike in Watamu.', intro: 'Two wheels or four for exploring around Watamu. Ask about helmets and licence requirements.', items: [
    ['boda', 'Boda bike', 'A motorbike for short trips around town. Ask what licence you need.'],
    ['quad', 'Quad bike', 'Ask about permitted routes, helmets and whether a guide comes with you.'],
  ] },
];

// Shows the photo once assets/images/<file>.webp exists, and a placeholder until then.
function picture(file, alt) {
  if (!existsSync(new URL(`../assets/images/${file}.webp`, import.meta.url))) {
    console.warn(`Missing image: assets/images/${file}.webp`);
    return `<div class="illustration">${icon('wave', 47)}</div>`;
  }
  return `<img src="/assets/images/${file}.webp" alt="${escape(alt)}" loading="lazy" decoding="async">`;
}

const card = ({ image, alt, title, copy, href, label, item }) => `<article class="listing-card"><div class="listing-image">${picture(image, alt)}</div><div class="listing-body"><h3>${title}</h3><p>${copy}</p><a class="button button--dark" href="${href}"${item ? ` data-item="${escape(item)}"` : ''}>${label}</a></div></article>`;

function form(subject, options) {
  return `<section id="request" class="wrap section-pad"><div class="enquiry-panel">${eyebrow('Rentals')}<h2>Request price</h2><p>Fields marked with an asterisk are required.</p>
  <form id="holiday-enquiry" action="https://api.web3forms.com/submit" method="POST">
    <input type="hidden" name="access_key" value="${escape(SITE_CONFIG.web3formsKey)}">
    <input type="hidden" name="subject" value="${escape(subject)} – Watamu Kings">
    <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" hidden>
    <div class="form-grid">
      <label>Full name <span>*</span><input name="name" autocomplete="name" required maxlength="150"></label>
      <label>Email address <span>*</span><input type="email" name="email" autocomplete="email" required maxlength="254"></label>
      <label class="field-wide">What would you like to rent? <span>*</span><select name="rental_item" required><option value="">Select one</option>${options.map((o) => `<option>${escape(o)}</option>`).join('')}</select></label>
      <label>Start date<input name="arrival" type="date"></label>
      <label>End date<input name="departure" type="date"></label>
      <label class="field-wide">Details <span>*</span><textarea name="message" rows="5" maxlength="4000" required placeholder="Number of people, pickup point and anything else we should know."></textarea></label>
    </div>
    <p class="form-privacy">We use this information to respond to your request. Read our <a href="/privacy-policy/">Privacy Policy</a>. A request is not a booking.</p>
    <button class="button button--gold submit-button" type="submit"><span data-submit-label>Request price</span><span class="spinner" hidden aria-hidden="true"></span><span data-submit-arrow>${icon('arrow', 17)}</span></button>
    <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  </form><p>Prefer email? ${contactLink()}</p></div></section>`;
}

const grid = (cards, pair) => `<section class="wrap section-pad"><div class="listing-grid${pair ? ' listing-grid--pairs' : ''}">${cards}</div></section>`;

const hub = {
  url: '/rent/', form: true, title: 'Rentals in Watamu: Cars, Boats & Bikes | Watamu Kings', description: 'Request prices for car, boat and bike rentals in Watamu.',
  body: () => `${masthead({ label: 'Rentals', title: 'Rent in Watamu', intro: 'Cars, boats and bikes for your time on the coast.', bread: [['Rent']], action: button('Request price', '#request') })}${grid(groups.map((g) => card({ image: g.items[0][0], alt: g.items[0][1], title: g.name, copy: g.description.replace('Request a price for', 'Ask about'), href: g.url, label: `View ${g.crumb.toLowerCase()}` })).join(''))}${form('Rental price request', groups.flatMap((g) => g.items.map((i) => i[1])))}`,
};

export const rentalPages = [hub, ...groups.map((g) => ({
  url: g.url, form: true, parent: ['Rent', '/rent/'], crumb: g.crumb, title: `${g.title} | Watamu Kings`, description: g.description,
  body: () => `${masthead({ label: g.name, title: g.title, intro: g.intro, bread: [['Rent', '/rent/'], [g.crumb]], action: button('Request price', '#request') })}${grid(g.items.map(([image, title, copy]) => card({ image, alt: title, title, copy, href: '#request', label: 'Request price', item: title })).join(''), g.items.length === 2)}${form(`${g.name} price request`, g.items.map((i) => i[1]))}`,
}))];
