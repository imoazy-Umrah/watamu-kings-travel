import { SITE_CONFIG } from '../js/config.js';
import { button, contactLink, cta, destinationURL, enquiryURL, escape, eyebrow, icon, listingCard, masthead, photo, textLink } from './components.js';
import { guidePage, guides } from './destinations.js';
import { rentalPages } from './rentals.js';

const holidays = [
  { title: 'African Safaris', label: '01 / The wild', copy: 'Discover the wild beauty of Africa through unforgettable safari experiences.', image: 'kenya-safari', href: '/safaris/', link: 'Explore safaris' },
  { title: 'Beach Escapes', label: '02 / The coast', copy: 'Escape to the turquoise waters and beautiful beaches of Kenya’s Indian Ocean coastline.', image: 'beach-resort', href: '/beach-holidays/', link: 'Explore beach holidays' },
  { title: 'Safari & Beach', label: '03 / The best of both', copy: 'Experience two extraordinary sides of Kenya in one unforgettable journey.', image: 'diani-beach', second: 'maasai-mara', href: '/safari-and-beach/', link: 'Explore combined holidays' },
];

const experiences = [
  { title: 'Traditional dhow sailing', label: '01 / Under sail', image: 'diani-beach', type: 'marine', copy: 'See the shoreline from a traditional sailing vessel. Ask how the trip is timed around weather and tides, and whether it’s a short sail, a longer coastal outing or part of a creek visit.' },
  { title: 'Snorkelling & marine life', label: '02 / Below the surface', image: 'ocean-experiences', type: 'marine', copy: 'Explore the coast’s reef habitats with guidance matched to your swimming experience. Ask about visibility, buoyancy aids, gentle entry points and glass-bottom options for non-swimmers.' },
  { title: 'Deep-sea fishing', label: '03 / Beyond the reef', image: 'marine-park', type: 'marine', copy: 'Ask about seasonal fishing options, sea conditions and the time you’ll spend offshore. Discuss boat safety, any licensing needs and catch-and-release practices before making plans.' },
  { title: 'Culture & coastal heritage', label: '04 / Local perspectives', image: 'culture', copy: 'Make time for coastal history, Swahili cooking or a community-led visit. Tell us what interests you so the day has space for conversation and context rather than just quick stops.' },
  { title: 'Wildlife safaris', label: '05 / Into the wild', image: 'kenya-safari', copy: 'A good game drive leaves time to stop, watch and listen. Ask about habitats, likely drive lengths and the difference between a single park stay and a multi-park itinerary.' },
  { title: 'Luxury accommodation', label: '06 / Places to unwind', image: 'beach-resort', copy: 'Consider a tented camp, a quiet oceanfront stay or a villa for your group. Share what matters most: a good location, privacy, easy access to the water or time together between outings.' },
  { title: 'Taxi & transfers', label: '07 / Onward travel', image: 'taxi', type: 'transfer', copy: 'Share your pickup and drop-off points, flight times if relevant, luggage and any mobility or child-seat requirements. We can discuss transfer options and how much time to leave between connections.' },
];

const safariStops = [
  ['Maasai Mara', 'Grasslands and river valleys', 'The Mara is a good starting point if you want wide-open wildlife country. Compare a reserve stay with a conservancy base and give yourself time for more than one drive. Migration routes and river crossings are never guaranteed.', 'maasai-mara'],
  ['Amboseli', 'Wetlands in the shadow of Kilimanjaro', 'Come for elephant habitat and a striking shift from open flats to wetlands. Clear mountain views depend on the weather, so build in time for different light and conditions. An Amboseli stay can pair with time on the north coast.', guides.Amboseli.image],
  ['Tsavo', 'Tsavo East: open country', 'Red-earth tracks, the Galana River and wide-open vistas give Tsavo East its distinct character. Consider an overnight or longer if coming from the coast, and choose your lodge around the gate you’ll actually use.', guides.Tsavo.image],
  ['Tsavo', 'Tsavo West: springs and lava fields',
'Rocky hills, volcanic terrain and Mzima Springs make Tsavo West more than a game-drive destination. Thicker vegetation can make viewing different from the open east. Stay close to the areas you’re most looking forward to exploring.',
'tsavo-west'],
  ['Samburu', 'Northern Kenya’s dry-country wildlife', 'Follow the Ewaso Nyiro through a markedly drier landscape. Samburu is a strong choice for travellers interested in northern species and a quieter-paced itinerary focused on a distinct habitat.', guides.Samburu.image],
];

const beachStops = [
  ['Watamu', 'Bays, reef and mangroves', 'Spend an easy morning by Watamu’s bays, take a marine outing when conditions suit, or spend an afternoon around Mida Creek. Smaller stays and villas work well if you want to settle into a slower routine.', 'ocean-experiences'],
  ['Malindi', 'Indian Ocean history and food', 'Choose Malindi for a coast with a town at its heart. Split your time between the old town, places to eat and an outing on the water, rather than fitting it all into one day.', 'marine-park'],
  ['Diani', 'White sand and a long, leisurely shore', 'Diani is an easy place to make beach time the centre of your itinerary. Ask about the character of each part of the coast, nearby restaurants, reef trips and which properties offer the kind of privacy you want.', 'diani-beach'],
  ['Mombasa', 'A port city with a coastal escape nearby', 'Mombasa is as much about Old Town and Swahili food as the shore. Base yourself near the coast north of the city or plan a shorter city stay before continuing south to Diani.', guides.Mombasa.image],
];

const combinations = [
  { title: 'Amboseli + Watamu', label: '01 / Wetlands to reef', copy: 'Spend the first part of the trip on game drives in elephant country, then slow down beside Watamu’s bays. Allow for the transfer and leave a flexible day for the reef.', image: guides.Amboseli.image, destination: 'Amboseli' },
  { title: 'Maasai Mara + Diani', label: '02 / Grasslands to white sand', copy: 'Pair a camp in the Mara with a stay on the south coast. A useful choice for travellers who want a strong change in scenery and an unhurried finish.', image: 'maasai-mara', destination: 'Maasai Mara' },
  { title: 'Tsavo + Watamu', label: '03 / Red earth to turquoise water', copy: 'Start with Tsavo East’s open country or the springs and volcanic terrain of Tsavo West, then continue to Watamu. The right park gate and lodge can make the route more comfortable.', image: 'marine-park', destination: 'Tsavo' },
  { title: 'A multi-stop Kenya journey', label: '04 / A wider view of Kenya', copy: 'Choose two contrasting wildlife areas, then finish on the ocean. With extra nights, you can limit one-night stops and leave meaningful time for each place.', image: 'diani-beach' },
];

const featured = ['Watamu', 'Maasai Mara', 'Diani', 'Malindi', 'Amboseli', 'Tsavo'];

function sectionHeading(label, title, description, link) {
  return `<div class="section-heading"><div>${eyebrow(label)}<h2>${title}</h2>${description ? `<p>${description}</p>` : ''}</div>${link || ''}</div>`;
}

function holidayCards() {
  return `<div class="holiday-grid">${holidays.map(({ title, label, copy, image, second, href, link }) => `<article class="holiday-card"><a class="holiday-art${second ? ' holiday-art--pair' : ''}" href="${href}" aria-label="${link}">${second ? photo(second, { sizes: '(max-width: 700px) 45vw, 16vw' }) : ''}${photo(image, { sizes: '(max-width: 700px) 100vw, 34vw' })}</a><div>${eyebrow(label)}<h3>${title}</h3><p>${copy}</p>${textLink(link, href)}</div></article>`).join('')}</div>`;
}

function destinationTiles(names) {
  return `<div class="destination-grid">${names.map((name) => {
    const guide = guides[name];
    return `<a class="destination-tile${guide.image ? '' : ' destination-tile--illustrated'}" href="${destinationURL(name)}">${guide.image ? photo(guide.image, { sizes: '(max-width: 580px) 50vw, (max-width: 950px) 34vw, 32vw' }) : `<span class="tile-mark">${icon(guide.type === 'safari' ? 'compass' : 'wave', 60)}</span>`}<span class="tile-label"><span><small>${guide.category}</small><strong>${name}</strong></span><span class="tile-arrow">${icon('arrow', 18)}</span></span></a>`;
  }).join('')}</div>`;
}

function home() {
  return `<section class="home-hero" aria-labelledby="home-heading">
    ${photo('beach-resort', { priority: true, sizes: '100vw', className: 'hero-photo' })}
    <div class="wrap hero-inner"><div class="hero-copy">
    ${eyebrow('Bespoke journeys • East Africa')}
    <h1 id="home-heading">Discover the<br> <em>magic of Kenya</em></h1>
    <p class="hero-intro">From the golden savannahs of Africa to the turquoise waters of the Indian Ocean.</p>
    <div class="hero-buttons">${button('Explore holidays', '#holidays')}${button('Plan your journey', '/contact/#enquiry', 'outline')}</div>
    </div><div class="hero-foot"><a href="#welcome" class="scroll-cue"><span>${icon('down', 16)}</span> Scroll to explore</a><span class="hero-location">${icon('pin', 16)} Kenya · Indian Ocean Coast</span></div></div>
    </section>
    <section id="welcome" class="opening"><div class="wrap opening-inner"><div>${eyebrow('Welcome to Watamu Kings')}<h2>Kenya, from <em>savannah to sea.</em></h2></div><div><p>Wake to the sounds of the wild, spend an afternoon on the Indian Ocean, and discover the culture and hospitality that make Kenya worth slowing down for.</p>${textLink('Get to know Watamu Kings', '/about/')}</div></div></section>
    <section id="holidays" class="wrap section-pad holiday-section">${sectionHeading('The holiday collection', 'Find your kind of Kenya', 'Follow the wildlife, settle into the coast, or take the time to do both.')}${holidayCards()}</section>
    <section class="destinations-band section-pad"><div class="wrap">${sectionHeading('Places to discover', 'The Kenya destination edit', 'From quiet coastal bays to the country’s great wildlife landscapes.', button('All destinations', '/destinations/', 'outline'))}${destinationTiles(featured)}</div></section>
    <section class="section-pad wrap experiences-home"><div class="experience-image">${photo('ocean-experiences')}<span>Above the reef · Indian Ocean</span></div><div>${eyebrow('Beyond the itinerary')}<h2>Make it <em>your adventure.</em></h2><p>Under sail on a dhow or out at first light on safari, some of the best moments are the ones you leave time for.</p><ul class="experience-list"><li>${icon('wave')} Ocean adventures</li><li>${icon('compass')} Wildlife safaris</li><li>${icon('sun')} Luxury accommodation</li><li>${icon('pin')} Cultural experiences</li></ul>${textLink('Explore experiences', '/experiences/')}</div></section>
    ${cta()}`;
}

function stopList(stops, type) {
  return `<div class="wrap section-pad stop-list">${stops.map(([name, title, copy, image], index) => `<article class="stop-card${image ? '' : ' stop-card--text'}"><div class="stop-art">${image ? photo(image) : `<div class="illustration">${icon(type === 'safari' ? 'compass' : 'wave', 60)}<span>${String(index + 1).padStart(2, '0')} / ${type === 'safari' ? 'The wild' : 'The coast'}</span></div>`}</div><div>${eyebrow(name)}<h2>${title}</h2><p>${copy}</p><div class="stop-actions">${button(`Enquire about ${name}`, enquiryURL(type, name), 'dark')}${textLink(`${name} guide`, destinationURL(name))}</div></div></article>`).join('')}</div>`;
}

function contact() {
  const destinationOptions = Object.keys(guides).map((name) => `<option value="${escape(name)}">${escape(name)}</option>`).join('');
  const enquiryOptions = [
    ['safari', 'Safari'], ['beach', 'Beach holiday'], ['combined', 'Safari and beach'],
    ['transfer', 'Taxi & transfers'], ['marine', 'Marine tours'], ['experiences', 'Other'],
  ].map(([type, label]) => `<option data-holiday="${type}" value="${escape(label)}">${escape(label)}</option>`).join('');
  return `${masthead({ label: 'The first step', title: 'Plan your Kenyan journey', intro: 'Tell us what you have in mind, from a single outing or transfer to a full holiday. You don’t need to have every detail worked out.', bread: [['Contact']] })}
    <div class="wrap contact-layout section-pad"><aside class="contact-aside">${eyebrow('Travel, at your pace')}<h2>Let’s start with an idea.</h2><p>Share where you dream of going, how long you have and what matters most. We’ll use your enquiry to discuss what might suit your trip.</p><div class="contact-direct">${icon('mail', 24)}<div><strong>Prefer to write to us?</strong>${contactLink()}</div></div><p class="contact-note">An enquiry isn’t a booking. Dates and arrangements are subject to confirmation.</p></aside>
    <section id="enquiry" class="enquiry-panel" aria-labelledby="enquiry-title">${eyebrow('Travel enquiries')}<h2 id="enquiry-title">Tell us about your trip</h2><p>Fields marked with an asterisk are required.</p>
    <form id="holiday-enquiry" action="https://api.web3forms.com/submit" method="POST" aria-describedby="enquiry-privacy">
      <input type="hidden" name="access_key" value="${escape(SITE_CONFIG.web3formsKey)}">
      <input type="hidden" name="subject" value="New Holiday Enquiry – Watamu Kings">
      <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" hidden>
      <div class="form-grid">
        <label>Full name <span>*</span><input name="name" autocomplete="name" required maxlength="150"></label>
        <label>Email address <span>*</span><input type="email" name="email" autocomplete="email" required maxlength="254"></label>
        <label>Country of residence<input name="country" autocomplete="country-name" maxlength="100"></label>
        <label>Preferred destination<select name="destination"><option value="">Select a destination</option>${destinationOptions}<option value="Not sure yet">Not sure yet</option></select></label>
        <label>Enquiry type<select name="holiday_type"><option value="">Select an enquiry type</option>${enquiryOptions}</select></label>
        <label>Number of travellers<input name="travellers" type="number" min="1" step="1" inputmode="numeric"></label>
        <label>Preferred arrival date<input name="arrival" type="date"></label>
        <label>Preferred departure date<input name="departure" type="date"></label>
        <label class="field-wide">Additional information <span>*</span><textarea name="message" rows="5" maxlength="4000" required placeholder="Tell us what you’d love to do or any arrangements you’d like to discuss."></textarea></label>
      </div>
      <p id="enquiry-privacy" class="form-privacy">We use the information you share to respond to your enquiry. Read our <a href="/privacy-policy/">Privacy Policy</a>.</p>
      <button class="button button--gold submit-button" type="submit"><span data-submit-label>Send enquiry</span><span class="spinner" hidden aria-hidden="true"></span><span data-submit-arrow>${icon('arrow', 17)}</span></button>
      <p class="form-status" data-form-status role="status" aria-live="polite" aria-atomic="true"></p>
    </form></section></div>`;
}

const legal = (label, title, intro, sections) => `${masthead({ label, title, intro })}<article class="wrap section-pad legal-copy">${sections.map(([heading, copy]) => `<section><h2>${heading}</h2><p>${copy}</p></section>`).join('')}</article>`;

export const pages = [
  { url: '/', title: 'Luxury Kenya Safari & Beach Holidays | Watamu Kings', description: 'Discover Kenya with Watamu Kings: African safaris, Indian Ocean beach escapes and tailor-made safari and beach holidays. Enquire about your own itinerary.', body: home },
  { url: '/safaris/', title: 'Kenya Safari Holidays | Watamu Kings', description: 'Compare safari holidays in the Maasai Mara, Amboseli, Tsavo East, Tsavo West and Samburu. Enquire about a tailor-made Kenyan wildlife itinerary.', body: () => `${masthead({ label: 'The safari collection', title: 'Safari holidays in Kenya', intro: 'From the open grasslands of the Mara to Samburu’s river country, discover where Kenya’s wildlife landscapes could take you.', image: 'kenya-safari', bread: [['Safaris']], action: button('Enquire about safaris', enquiryURL('safari')) })}${stopList(safariStops, 'safari')}${cta('Take the time to go wild.', 'Tell us where you’d like to go, or ask us about choosing the right parks for your dates.', enquiryURL('safari'), 'Enquire about safaris')}` },
  { url: '/beach-holidays/', title: 'Kenya Beach Holidays: Watamu, Malindi & Diani | Watamu Kings', description: 'Explore Kenya beach holidays in Watamu, Malindi, Diani and Mombasa, from boutique beachfront stays to Indian Ocean reef and marine experiences.', body: () => `${masthead({ label: 'The beach collection', title: 'Escape to the Kenyan coast', intro: 'Tidal bays, long white beaches and Swahili hospitality. Find the part of the Indian Ocean coast that feels right for you.', image: 'beach-resort', bread: [['Beach Holidays']], action: button('Plan a beach holiday', enquiryURL('beach')) })}${stopList(beachStops, 'beach')}${cta('Find your stretch of coast.', 'A quiet villa, a reef adventure or time in a historic coastal town: let’s start with what you enjoy.', enquiryURL('beach'))}` },
  { url: '/experiences/', title: 'Private Travel Experiences in Kenya | Watamu Kings', description: 'Explore dhow sailing, snorkelling, coastal culture, safari drives and more. Ask about customised experiences and transfers for your Kenya holiday.', body: () => `${masthead({ label: 'The experience collection', title: 'See Kenya a little differently', intro: 'A sail on the Indian Ocean, a morning watching wildlife or a conversation over coastal food: choose the moments you want to make time for.', image: 'ocean-experiences', bread: [['Experiences']], action: button('Discuss your plans', enquiryURL('experiences')) })}<section class="wrap section-pad">${sectionHeading('In the wild and on the water', 'Experiences to build around', 'These are ideas for customised arrangements, not scheduled departures or activities we claim to operate.')}<div class="listing-grid">${experiences.map((item) => listingCard({ ...item, href: enquiryURL(item.type || 'experiences'), link: `Enquire about ${item.title.toLowerCase()}` })).join('')}</div></section>${cta('What would you most like to do?', 'Tell us which experiences caught your eye and how you like to travel.', enquiryURL('experiences'))}` },
  { url: '/safari-and-beach/', title: 'Kenya Safari & Beach Holidays | Watamu Kings', description: 'Pair a Kenya safari with Watamu or Diani. Compare Amboseli, Maasai Mara and Tsavo combinations, and request a custom safari and beach itinerary.', body: () => `${masthead({ label: 'Our signature journeys', title: 'Safari first. The ocean next.', intro: 'Spend your mornings in the wild, then trade the early starts for warm water and afternoons on the shore.', image: 'diani-beach', bread: [['Safari & Beach']], action: button('Request a custom itinerary', enquiryURL('combined')) })}<section class="wrap section-pad">${sectionHeading('The best of both', 'Ways to combine bush and beach', 'These are itinerary concepts, not confirmed packages. Park gates, flight schedules and the location of your beach stay shape how each trip comes together.')}<div class="listing-grid listing-grid--pairs">${combinations.map((item) => listingCard({ ...item, href: enquiryURL('combined', item.destination), link: 'Discuss this itinerary' })).join('')}</div></section><section class="planning-note"><div class="wrap">${eyebrow('A good journey leaves room to breathe')}<h2>Make the transfers work for you.</h2><p>Give yourself enough nights for early and late game drives, protect a day for the change of scene, and leave the coast flexible for tides and weather. We can discuss route options when you enquire.</p></div></section>${cta('Two sides of Kenya, one journey.', 'Tell us the places you have in mind and we can discuss how they fit together.', enquiryURL('combined'), 'Request a custom itinerary')}` },
  { url: '/destinations/', title: 'Kenya Destinations: Safari Parks & Coastal Guides | Watamu Kings', description: 'Explore independent destination guides to Watamu, Malindi, Diani, Mombasa, Maasai Mara, Amboseli, Tsavo and Samburu.', body: () => `${masthead({ label: 'The destination directory', title: 'Discover the places of Kenya', intro: 'Explore the places behind the itineraries, from Swahili coastal towns to the country’s great wildlife landscapes.', image: 'maasai-mara', bread: [['Destinations']] })}<section class="wrap section-pad">${sectionHeading('Indian Ocean', 'Along the coast', 'Choose your base for beach mornings, marine adventures or time in a coastal town.')}${destinationTiles(['Watamu', 'Malindi', 'Diani', 'Mombasa'])}</section><section class="destinations-band section-pad"><div class="wrap">${sectionHeading('Wildlife country', 'Into the wild', 'Compare landscapes, wildlife and the practicalities of getting there.')}${destinationTiles(['Maasai Mara', 'Amboseli', 'Tsavo', 'Samburu'])}</div></section>${cta()}` },
  ...Object.entries(guides).map(([name, guide]) => ({ url: destinationURL(name), title: `${guide.title} | Watamu Kings`, description: guide.description, body: () => guidePage(name, guide) })),
  ...rentalPages,
  { url: '/about/', title: 'About Watamu Kings | Kenya Safari & Beach Travel', description: 'Discover the travel vision behind Watamu Kings: thoughtful Kenyan wildlife, coast and culture itineraries shaped around how you like to travel.', body: () => `${masthead({ label: 'About Watamu Kings', title: 'We believe Kenya is worth slowing down for', intro: 'Watamu Kings is a gateway to Kenya’s wildlife, coastline, culture and hospitality. Our starting point is simple: no two travellers need the same journey.', bread: [['About Us']] })}<section class="wrap about-layout section-pad"><div>${eyebrow('Our travel philosophy')}<h2>Good journeys begin with good questions.</h2><p>Are you happiest watching wildlife at first light or waking late by the ocean? Do you want to explore a coastal town, or have a few days with nothing planned? Your answers help decide which places fit together and where it’s worth staying longer.</p><p>We bring the coast and the bush into the same conversation, with attention to the places in between. We’re here to help you consider the possibilities before you commit to a route.</p>${textLink('Explore the holiday collection', '/#holidays')}</div><figure>${photo('watamu-hero')}<figcaption>Watamu Kings · Safari, beach and experiences</figcaption></figure></section>${cta()}` },
  { url: '/contact/', title: 'Plan Your Kenya Holiday | Watamu Kings Enquiries', description: 'Enquire about a tailored Kenya safari, beach escape or combined holiday. Tell Watamu Kings the dates, destinations and experiences you have in mind.', body: contact },
  { url: '/privacy-policy/', title: 'Privacy Policy | Watamu Kings', description: 'How Watamu Kings handles travel enquiry information, third-party form delivery and privacy requests.', body: () => legal('Privacy Policy', 'Privacy policy', 'How we use the information you share when you get in touch.', [
    ['Information you provide', 'When you send an enquiry, you provide your name, email address and message. You can also share your country of residence, preferred destinations, travel dates and group size. Please do not include payment details, passport numbers or other sensitive information in the enquiry form.'],
    ['How enquiries are used', 'We use enquiry information to respond, discuss travel options and follow up on your request. Submitting an enquiry does not sign you up for marketing communications. If options involve a third party, discuss what needs to be shared before sending booking details.'],
    ['Form delivery and hosting', 'Web3Forms processes the details submitted through the enquiry form to deliver the message. The website is hosted on Netlify. The site code does not set advertising or analytics cookies; hosting and form providers may process technical information to deliver and protect their services.'],
    ['Retention and your choices', `You can ${contactLink()} to ask about access, correction or deletion of your enquiry details, or to stop follow-up. Any retention depends on the purpose of the correspondence and applicable obligations.`],
  ]) },
  { url: '/terms/', title: 'Terms & Conditions | Watamu Kings', description: 'Read the terms for using the Watamu Kings travel website and learn what an enquiry does and does not confirm.', body: () => legal('Terms & Conditions', 'Terms & conditions', 'What to know when using this site or sending a travel enquiry.', [
    ['Travel ideas, not offers', 'Destination information and itinerary ideas are provided for initial planning. They are not offers of a specific package, departure, rate, service or availability. Photographs are illustrative unless identified otherwise.'],
    ['Enquiries and confirmations', 'Submitting the enquiry form does not create a booking or require payment. Confirm the itinerary, inclusions, price, applicable terms and the identity of any travel providers in writing before paying or making non-refundable arrangements.'],
    ['Changing conditions', 'Weather, park access and travel schedules can affect a journey. Wildlife sightings cannot be guaranteed. Check entry requirements, health advice and insurance needs with qualified or official sources before travel.'],
    ['Questions about these terms', `For questions about the website or your enquiry, contact ${contactLink()}.`],
  ]) },
  { url: '/404.html', title: 'Page Not Found | Watamu Kings', description: 'Find your way back to the Watamu Kings travel collection or contact us about planning a trip.', notFound: true, body: () => `${masthead({ label: '404 / Off the trail', title: 'This page has wandered off', intro: 'The place you’re looking for may have moved. Let’s get you back on the right track.', bread: [['Page not found']], action: button('Return to the homepage', '/') })}<div class="wrap error-links">${textLink('Browse destinations', '/destinations/')}${textLink('Plan your holiday', '/contact/#enquiry')}</div>` },
];
