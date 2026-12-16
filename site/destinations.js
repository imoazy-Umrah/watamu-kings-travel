import { button, cta, destinationURL, enquiryURL, eyebrow, masthead, photo, textLink } from './components.js';

export const guides = {
  Watamu: {
    title: 'Watamu beach holidays & the marine park', heading: 'Watamu, at the ocean’s pace', category: 'The North Coast', type: 'beach', image: 'beach-resort',
    description: 'Plan a Watamu beach holiday in Kenya. Explore the beaches, the marine park and Mida Creek, with ideas for coastal stays and safaris from Watamu.',
    intro: 'Quiet bays, coral gardens and mangrove creeks make Watamu a coast with as much to discover as there is time to do nothing.',
    sections: [
      ['Finding your beach', 'Begin around Watamu Bay and the bays near Turtle Bay. The coastline changes character with the tide: sandbars and rock pools appear as the water retreats, while higher tides can be better for swimming in suitable areas. Ask your accommodation where to swim and what the tides are doing that day.'],
      ['Watamu Marine National Park', 'Reef outings are one of the reasons to spend more than a night here. Ask about guided snorkelling or a glass-bottom boat if you prefer staying dry. Conditions and visibility vary; look for operators who brief guests on reef etiquette and keep an appropriate distance from marine wildlife.', 'ocean-experiences'],
      ['Mida Creek, Gede and the coast beyond', 'Set aside a different day for Mida Creek’s mangroves and tidal birdlife. The ruins at Gede offer a contrast to the beach: take time to learn about the history of the Swahili settlement rather than rushing through on a transfer. Both fit well into a longer stay.'],
      ['Where to stay, and what to eat', 'Pick a beachfront stay for easy access to the sand, a smaller guesthouse for village life, or a private villa if your group wants space and flexibility. Try coastal dishes built around seafood, coconut and spices; ask what’s in season rather than planning dinner around a particular catch.'],
      ['Best time to visit Watamu', 'The drier months around January and February can suit a beach-focused visit. For a reef trip, a calm day and favourable tides matter as much as the month. March into May typically brings the long rains; leave room for plans to change in wetter periods.'],
      ['Getting to Watamu and adding a safari', 'Malindi Airport is the closer air gateway; Mombasa is another option, with an onward road transfer. If you’re adding a safari, consider Tsavo as a separate stay rather than squeezing wildlife and a long return drive into a single beach day. The best coast-to-park routing depends on your lodge and park gate.', null, ['Explore Tsavo', '/destinations/tsavo/']],
    ],
    faq: [
      ['How many nights should I spend in Watamu?', 'Allow several nights if you want beach time, a reef outing and a visit to Mida Creek or Gede without filling every day.'],
      ['Is Watamu a good starting point for a safari?', 'It can work well with Tsavo, especially when you overnight near your planned game-drive area. Ask about actual road time between your chosen beach stay and lodge.'],
      ['Do I need to be a strong swimmer to see the marine park?', 'Ask about glass-bottom options, life jackets and conditions on the day. If you’re new to snorkelling, discuss your comfort level with the guide first.'],
    ], related: ['Malindi', 'Tsavo', 'Diani'],
  },
  Malindi: {
    title: 'Malindi holidays, historic town & marine coast', heading: 'Malindi beyond the beach', category: 'The North Coast', type: 'beach', image: 'marine-park',
    description: 'Discover Malindi’s Swahili heritage, coastal food, marine park and nearby Marafa, with practical ideas for your Kenyan beach holiday.',
    intro: 'Malindi pairs Indian Ocean mornings with a lived-in coastal town: a good choice if you want your beach holiday to include history, food and time to explore.',
    sections: [
      ['A town with a seafaring past', 'Start with the old town and the landmark Vasco da Gama Pillar. A walk here is more rewarding when you make space for local perspectives on trade and Swahili life, rather than treating the area as a list of monuments. Ask before photographing people or entering places of worship.'],
      ['Reef time and slow coastal mornings', 'Consider a guided outing in the Malindi marine park and leave your beach mornings flexible. Tide, wind and water clarity can change the kind of outing that makes sense; confirm conditions locally rather than assuming every day is a snorkelling day.'],
      ['Marafa and the two-centre coast', 'The eroded gullies at Marafa make an interesting inland excursion. Pack water, expect exposed paths and ask about a local guide. Closer by, Watamu adds mangroves and smaller bays; if you split your stay, keep enough time in each place to settle in.', null, ['Discover Watamu', '/destinations/watamu/']],
      ['Choosing a base', 'A town base gives you easier access to restaurants and landmarks; a coastal stay is better if you want unhurried mornings by the water. Compare actual walking distance and road access, not just the property’s map pin. Malindi has its own airport, so check whether the domestic schedule suits your onward plans.'],
    ],
    faq: [['Can I visit Watamu from Malindi?', 'Yes. It’s possible to visit by road; choose one or two stops for a relaxed outing rather than trying to cover the entire coast.'], ['Is Malindi right for a first beach holiday?', 'It suits travellers who want a town as well as a beach. For a more resort-led stay, compare Diani or beachfront properties around Watamu.']], related: ['Watamu', 'Mombasa', 'Tsavo'],
  },
  Diani: {
    title: 'Diani Beach holidays on Kenya’s south coast', heading: 'Diani, from reef to white sand', category: 'The South Coast', type: 'beach', image: 'diani-beach',
    description: 'Find out where to stay in Diani, when to plan reef and watersport outings, and how to pair Kenya’s south coast with the Maasai Mara.',
    intro: 'A long stretch of white sand, palms and reef-protected water gives Diani its distinctly south-coast rhythm. Plan for barefoot days, with enough time to see what lies beyond the shore.',
    sections: [
      ['Getting the most from the beach', 'Plan around the tide if you want to swim, walk the shoreline or try a watersport. Sections can feel quite different: look for a livelier stretch if you want easy access to meals and activities, or a quieter base towards Galu if you prefer space.'],
      ['Reefs, wind and excursions', 'Ask local guides about reef excursions and seasonal watersports, especially if you’re new to either. Further south, the Kisite-Mpunguti area is an option for a separate marine day trip; check pick-up points and trip duration before making plans.'],
      ['Where to stay and how to arrive', 'Diani has resorts, boutique stays and villas. Compare beachfront access, meal arrangements and how easy it is to get out for dinner. Ukunda Airstrip serves the area; an arrival through Mombasa instead involves a road transfer, so leave room for traffic and onward connections.'],
      ['A bush-to-beach finish', 'Diani is a lovely contrast after early game drives. For a Maasai Mara pairing, plan the safari first and compare domestic routes before booking long-haul flights. Leave time between separate tickets rather than assuming every connection uses the same airport.', null, ['See safari and beach ideas', '/safari-and-beach/']],
    ],
    faq: [['Could I combine Diani and Watamu?', 'Yes, though they sit on different sides of Mombasa. If time is short, choosing one coast gives you more time by the sea and less time transferring.'], ['Will there be somewhere to eat outside my hotel?', 'Diani has places to eat outside resorts. Check the distance from your chosen property and how you will travel back after dinner.']], related: ['Mombasa', 'Watamu', 'Maasai Mara'],
  },
  'Maasai Mara': {
    title: 'Maasai Mara safari holidays & travel guide', heading: 'Into the Maasai Mara', category: 'Southwestern Kenya', type: 'safari', image: 'maasai-mara',
    description: 'Plan a Maasai Mara safari. Compare reserve and conservancy stays, learn about the migration and consider combining the Mara with the Kenyan coast.',
    intro: 'Big skies, grasslands and river valleys give the Mara its sense of scale. Where you base yourself matters as much as the dates you choose.',
    sections: [
      ['Reserve or conservancy?', 'The national reserve and neighbouring conservancies are not interchangeable. Ask which area your camp uses for most drives, what access is included and what additional fees may apply. Give yourself time in one area before planning to move between gates.'],
      ['A moving landscape', 'The Mara is known for grazing herds and predators, but a rewarding drive can be as much about reading tracks and watching birds as looking for big cats. The migration is seasonal, yet rainfall affects herd movement and river crossings cannot be predicted or promised.'],
      ['Road or air from Nairobi?', 'Driving and flying involve different trade-offs: compare the last stretch from the airstrip or gate to your camp, along with luggage allowances and road conditions. Build your itinerary around the route that leaves enough usable time in the Mara.'],
      ['A natural pairing with Diani', 'After open-country days and early starts, a few nights on the south coast change the pace. Check onward connections before settling on your camp: the most appealing map route may involve a change, an overnight or an airport transfer.', null, ['Explore Diani', '/destinations/diani/']],
    ],
    faq: [['Do I need to travel during the migration?', 'No. The Mara has resident wildlife and is worth considering outside peak migration periods. Choose dates according to what you value: quieter drives, landscape, wildlife or ease of travel.'], ['Can I plan to see a river crossing?', 'You can plan time in a likely area, but crossings are unpredictable. Treat them as a possibility, not the basis for the whole itinerary.']], related: ['Amboseli', 'Samburu', 'Diani'],
  },
  Amboseli: {
    title: 'Amboseli National Park safari holidays', heading: 'Amboseli beneath Kilimanjaro', category: 'Southern Kenya', type: 'safari', image: 'amboseli',
    description: 'Plan an Amboseli safari around elephant habitat, wetlands and Kilimanjaro views. Get practical ideas for lodge location, game drives and coast pairings.',
    intro: 'Wetlands, open flats and the distant slopes of Kilimanjaro give Amboseli a very different atmosphere from the Mara. Its marshes are a good reason to spend time looking closely.',
    sections: [
      ['Elephants and the wetlands', 'Amboseli is known for elephants. Watch how water, birds and grazing animals shape activity around the marshes, and allow your guide room to read conditions instead of treating the drive as a race from sighting to sighting.'],
      ['When the mountain shows itself', 'Kilimanjaro can be obscured by cloud even on a good wildlife day. Early or late light can be especially rewarding, so consider more than one drive and enjoy the park without hanging your expectations on a clear view.'],
      ['Lodge location matters', 'Check the drive between your stay and the relevant gate or viewing area. A property described as near Amboseli may still involve significant time on the road. An overnight or two gives you more flexibility with light than a rushed park visit.'],
      ['Heading on to the Indian Ocean', 'For an Amboseli and Watamu itinerary, compare an overland route with a connection through a domestic air gateway. An intermediate stay can be worth considering when travel times would otherwise absorb most of the day.', null, ['See suggested itineraries', '/safari-and-beach/']],
    ],
    faq: [['Is Kilimanjaro in Kenya?', 'No. Kilimanjaro is in Tanzania, but it can be seen from Amboseli when clouds and visibility allow.'], ['How is Amboseli different from Tsavo?', 'Amboseli is especially associated with open views and wetland habitats. Tsavo covers a much larger area with distinct eastern and western landscapes and different route considerations.']], related: ['Tsavo', 'Maasai Mara', 'Watamu'],
  },
  Tsavo: {
    title: 'Tsavo East & Tsavo West safari holidays', heading: 'Two sides of Tsavo', category: 'Southeastern Kenya', type: 'safari', image: 'tsavo',
    description: 'Compare Tsavo East’s open landscapes and Tsavo West’s springs and volcanic terrain, with advice on planning a safari from Watamu or Malindi.',
    intro: 'Tsavo rewards travellers who think in terms of landscapes and routes, not a single park pin. The east and west offer very different experiences.',
    sections: [
      ['Tsavo East: open country', 'Broad views, red earth and the Galana River set the tone in Tsavo East. The scale of the park makes a well-chosen gate and lodge particularly valuable. Ask how much drive time is spent getting to your main wildlife-viewing areas.'],
      ['Tsavo West: water and volcanic rock', 'West has hillier terrain, thicker vegetation in places and a different pace of wildlife viewing. Mzima Springs and the contrast between water and volcanic terrain give the park interest beyond wildlife sightings.'],
      ['Safari from Watamu or Malindi', 'An overnight safari can be more comfortable than visiting and returning on the same day. Ask which gate your route uses, whether any road conditions affect timing and whether to do the safari before or after the coast.', null, ['Explore Watamu', '/destinations/watamu/']],
      ['East, West or both?', 'Pick one for a shorter wildlife break. Combining both makes more sense if you have time for the transfer and can stay near the drives you want, rather than crossing both parks simply to say you did.'],
    ],
    faq: [['Are the elephants in Tsavo red?', 'They can look reddish after dusting themselves with the area’s red earth; the colour comes from the soil.'], ['Can I add Tsavo to a Diani holiday?', 'It’s possible, but compare a Mombasa-area transfer and park-gate routing with other itinerary options. Distance to the gate alone doesn’t tell you how long it takes to reach your lodge.']], related: ['Watamu', 'Amboseli', 'Malindi'],
  },
  Samburu: {
    title: 'Samburu safari holidays in northern Kenya', heading: 'Samburu and the northern wild', category: 'Northern Kenya', type: 'safari', image: 'samburu',
    description: 'Explore Samburu’s dry-country wildlife, the Ewaso Nyiro River and ideas for a northern Kenya safari itinerary.',
    intro: 'A ribbon of riverine forest cuts through a drier, rockier landscape in Samburu. It’s a rewarding choice for travellers who want to see a different Kenya from the southern grasslands.',
    sections: [
      ['A river through dry country', 'The Ewaso Nyiro River shapes the landscape and many game-drive routes. Compare a riverside stay with a base further from the water, and ask how access changes with seasons and road conditions.'],
      ['Look for northern specialists', 'Wildlife commonly associated with the region includes Grevy’s zebra, reticulated giraffe and gerenuk. A knowledgeable guide can help you notice their habitat and behaviour rather than treating the animals as a checklist. No particular sighting is assured.'],
      ['Cultural encounters with context', 'If you’re interested in local life, ask about community-led visits, how hosts are compensated, and expectations around photography. Treat these as conversations and opportunities to learn, not as performances to fit between game drives.'],
      ['Give the north its own time', 'An onward trip to the coast can involve a connection through Nairobi or a lengthy drive. First decide how many northern nights you want, then compare practical departure times and connections before adding a second safari area.', null, ['Explore safari holidays', '/safaris/']],
    ],
    faq: [['Is Samburu a good choice for repeat visitors to Kenya?', 'Yes, particularly if you want a drier landscape and different wildlife from southern parks. First-time safari travellers can enjoy it for those same reasons.'], ['Should I combine Samburu with the Mara?', 'They make a strong contrast, but allow for the transfer, which may not be direct. If your time is short, a longer stay in one region can be more rewarding.']], related: ['Maasai Mara', 'Amboseli', 'Tsavo'],
  },
  Mombasa: {
    title: 'Mombasa holidays, Old Town & Kenyan coast', heading: 'Mombasa, a city by the sea', category: 'The Kenyan Coast', type: 'beach', image: 'mombasa',
    description: 'Discover Mombasa’s Old Town, Fort Jesus, Swahili food and coastal stays, with ideas for combining the city with Diani or the north coast.',
    intro: 'An Indian Ocean port with a distinct history, Mombasa rewards a visit in its own right, even if your beach stay lies further along the coast.',
    sections: [
      ['Old Town and Fort Jesus', 'Set aside time for Fort Jesus and a walk through Old Town. A local guide can help put the architecture and the port’s history into context. Factor in heat and traffic rather than planning a tight visit on a transfer day.'],
      ['Coastal cooking and market life', 'Try dishes that bring together spices, coconut and fresh seafood, or ask a guide about market etiquette and where to stop. Dress with consideration in residential and religious areas and ask before taking portraits.'],
      ['Picking your stretch of coast', 'Compare a north-coast stay around Nyali or Bamburi with a south-coast base in Diani. The best choice depends on whether access to the city or quieter beach days is more important to you.', null, ['Explore Diani', '/destinations/diani/']],
      ['Arriving and travelling onward', 'Mombasa is an air and rail gateway. Check the location of your terminal or station against your final stay, and build in time for travel across the city before committing to onward flights or activities.'],
    ],
    faq: [['Can I see Old Town on my way to a beach hotel?', 'Possibly, if there is enough time for traffic, luggage arrangements and a proper visit. If you’re arriving late, a separate half-day is a better option.'], ['Does Mombasa work before a safari?', 'Yes, especially if you’re considering Tsavo. Ask which park gate and lodge fit your arrival point and schedule.']], related: ['Diani', 'Malindi', 'Tsavo'],
  },
};

export function guidePage(name, guide) {
  const href = enquiryURL(guide.type, name);
  return `${masthead({ label: guide.category, title: guide.heading, intro: guide.intro, image: guide.image, bread: [['Destinations', '/destinations/'], [name]], action: button(`Plan a ${name} holiday`, href) })}
    <div class="wrap guide-layout section-pad"><div class="guide-copy">${guide.sections.map(([title, copy, image, link], index) => `<section id="chapter-${index + 1}"><h2>${title}</h2><p>${copy}</p>${image ? photo(image) : ''}${link ? textLink(...link) : ''}</section>`).join('')}
    <section class="faq" id="faq"><h2>Frequently asked questions</h2>${guide.faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</section></div>
    <aside class="guide-aside"><nav aria-label="On this page">${eyebrow('In this guide')}<ol>${guide.sections.map(([title], index) => `<li><a href="#chapter-${index + 1}">${title}</a></li>`).join('')}<li><a href="#faq">Frequently asked questions</a></li></ol></nav><div>${eyebrow('Keep exploring')}<ul>${guide.related.map((item) => `<li>${textLink(item, destinationURL(item))}</li>`).join('')}</ul></div></aside></div>
    ${cta(`Make ${name} part of your journey.`, 'Share your interests and dates and let’s shape an itinerary around them.', href, 'Request a custom itinerary')}`;
}
