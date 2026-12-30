// Reels from around the world, used to show what happens when somebody pastes a link.
// They come from the 30 reel test. Details checked on 30 December 2026.
//
// WORLD_TRIPS: reels that show one exact place. Same fields as EXPERIENCES in reels.js, plus
//   found: how we know the place. expect: where the reel and the real trip differ.
// ANSWERS: reels that show a list ("list"), scenes from different places that nobody names ("scenes"), only a region ("region"), or a place we couldn't find ("none").
// WORLD_PLACES: pic is the picture's position in places.jpg.
Object.assign(REELS, {
  DeiJjaENcEY: { by: "travelwith.dna", kind: "Creator", note: "This one opens on Instagram." },
  DWrO5FhjVer: { by: "asyatravels", kind: "Hosted by the tour company", sells: true, note: "The caption says “Hosted”, so the company probably covered the trip." },
  DcbmD2Iq1HJ: { by: "stephlunch", kind: "Traveler", note: "Says it's not an ad and that they paid for the trip." },
  "DUyO--ejYx5": { by: "hikingwithhykes", kind: "Creator" },
  Dg8emxiCITw: { by: "tourvertex", kind: "Travel account" },
  DV_WC32DN76: { by: "enjoythewood_", kind: "Business account", sells: true },
  DV6Vk5ADeR5: { by: "maryammontague", kind: "Creator" },
  DRxsobSEgP9: { by: "ryanresatka", kind: "Creator" },
  Dhf1ovSvQC_: { by: "travelandleisure", kind: "Travel magazine" },
  Dg2wA2DgJ9V: { by: "juliakursten", kind: "Creator" }
});

const WORLD_PLACES = [
  { id: "moorea", name: "Moorea, French Polynesia", lat: -17.535, lon: -149.83, pic: 0 },
  { id: "los-islotes", name: "Los Islotes, Mexico", lat: 24.598, lon: -110.401, pic: 1 },
  { id: "rathlin", name: "Rathlin Island, Northern Ireland", lat: 55.27, lon: -6.2, pic: 2 },
  { id: "mesa-arch", name: "Mesa Arch, Utah, USA", lat: 38.3891, lon: -109.8682, pic: 3 }
];

const WORLD_TRIPS = [
  { id: "moorea-whales", place: "moorea", title: "Swim with humpback whales", about: "Humpbacks come to the warm water around this island every year.",
    found: "The place is named in the caption.", expect: "The creators met whales and dolphins together, and say they never expected it. The whales aren't guaranteed, and the guide decides if you can get in the water.",
    tags: ["Wildlife"], months: [7,8,9,10,11], best: [], when: "July to November, when the whales are there.",
    days: "About 4 hours", level: "You need to swim", price: "From $180 each", start: "Moorea",
    reels: ["DeiJjaENcEY"],
    options: [ { who: "Moorea Tours", close: "same", match: "found", price: "From $180 each", text: "Lists several boats, some with only six guests. Mask, fins and snorkel are included.", link: "https://www.moorea-tours.com/whale-watching/", linkText: "See the whale trips" } ],
    tip: "Pick a boat with few guests if you can." },

  { id: "sea-lion-swim", place: "los-islotes", title: "Swim with sea lions", about: "A small rocky island with a sea lion colony, north of La Paz.",
    found: "The place and the company are named in the caption.", expect: "The reel is from a one-week ship cruise. You can also see the same sea lions on a day trip, for far less.",
    tags: ["Wildlife"], months: [9,10,11,12,1,2,3,4,5], best: [], when: "September to May. Swimming is closed from June to August, when the sea lions have their young. The ship sails from about December to April.",
    days: "A day, or a week by ship", level: "You need to swim", price: "$234 to $345 for a day", start: "La Paz",
    reels: ["DWrO5FhjVer"],
    options: [
      { who: "National Geographic-Lindblad", close: "same", match: "named", months: [12,1,2,3,4], price: "From about $5,200 a week", text: "The ship in the reel. The week also has whale watching, hiking and kayaking.", link: "https://world.expeditions.com/en", linkText: "Lindblad website" },
      { who: "La Paz Whale Shark Tours", close: "similar", match: "found", price: "$234 to $345 each", text: "Shared day boats from La Paz to the same sea lions, combined with other stops.", link: "https://lapazwhaleshark.tours/guides/swim-with-sea-lions-la-paz/", linkText: "See the day trips" } ],
    tip: "Ask whether the park wristband is included. It's reported to cost 225 pesos." },

  { id: "rathlin-boat", place: "rathlin", title: "Take the boat around Rathlin", about: "Sea cliffs, seabirds and seals, from the harbour in Ballycastle.",
    found: "The place and the company are named in the caption.", expect: "The reel shows dolphins racing the boat. The company says dolphins only turn up occasionally, so go for the cliffs, seals and birds.",
    tags: ["Wildlife"], months: [3,4,5,6,7,8], best: [], when: "Roughly Easter to the end of August. It depends on the tour, and next year's dates come out once the season is planned.",
    days: "3.5 to 4.5 hours", level: "Easy", price: "From £42 each", start: "Ballycastle",
    reels: ["DcbmD2Iq1HJ"],
    options: [ { who: "Kintra Boat Tours", close: "same", match: "named", price: "From £42 each", text: "The company in the reel. It has several Rathlin tours, and some include time on the island.", link: "https://kintraboattours.co.uk/", linkText: "Kintra website" } ],
    tip: "It's cold on the water, even in summer. Bring a warm layer." },

  { id: "mesa-arch-sunrise", place: "mesa-arch", title: "Watch the sunrise through Mesa Arch", about: "A rock arch on a cliff edge that glows orange at sunrise.",
    found: "The place is named in the caption.", expect: "It gets very crowded at sunrise. Arrive 45 to 60 minutes early for a good spot.",
    tags: ["Hiking"], months: YEAR, best: [], when: "All year. There can be snow and ice on the path in winter.",
    days: "About 30 minutes' walk", level: "Easy, 1 km", price: "$30 per car", start: "Moab",
    reels: ["DUyO--ejYx5"],
    options: [ { who: "Go on your own", close: "same", match: "none", price: "$30 per car, valid 7 days", text: "You drive to the parking lot and walk about 500 metres.", link: directions(38.3891, -109.8682), linkText: "Open directions" } ],
    tip: "Never climb on the arch. Dogs aren't allowed on the path." }
];

const ANSWERS = {
  Dg8emxiCITw: { kind: "list", title: "Three places that don't look real", found: "The places are named in what they say, not in the caption.", pic: 5,
    items: [
      { at: "0:07", name: "Lençóis Maranhenses", land: "Brazil", lat: -2.53, lon: -43.1, pic: 4, months: [6,7,8,9], says: "White dunes with turquoise lagoons between them.", when: "The lagoons are full from June to September. From December to February many are low or dry, so it won't look like the reel.", link: "https://www.authenticbraziltravel.com/blog/best-time-to-visit-lencois-maranhenses/", linkText: "Month by month guide" },
      { at: "0:31", name: "Socotra", land: "Yemen", lat: 12.5, lon: 53.9, pic: 5, months: [10,11,12,1,2,3,4], says: "An island with umbrella-shaped dragon blood trees.", when: "October to April. In summer the monsoon stops most tours and flights. Few flights go there, so book early, and read your government's travel advice for Yemen first.", link: "https://feelsocotra.com/blog/socotra-travel-guide-2026", linkText: "How to get to Socotra" },
      { at: "0:56", name: "Wadi Rum", land: "Jordan", lat: 29.57, lon: 35.42, pic: 6, months: [3,4,5,10,11], says: "A red desert that has played Mars in films.", when: "Best from March to May, and in October and November. Summer days are very hot. Entry is about 5 dinars, and simple camps start at about 15.", link: "https://www.thejordanianguide.com/city/wadi-rum/", linkText: "Wadi Rum guide" } ] },

  DV_WC32DN76: { kind: "list", title: "Four unusual hotels", found: "The hotels are named in what they say, not in the caption.", pic: 7,
    items: [
      { at: "0:03", name: "Icehotel", land: "Jukkasjärvi, Sweden", lat: 67.851, lon: 20.595, pic: 7, months: [12,1,2,3,4], says: "A hotel made of ice and snow, rebuilt every winter.", when: "The winter hotel opens in December, and its exhibition runs until 10 April 2027. A permanent part with ice rooms is open all year.", link: "https://www.icehotel.com/tickets-opening-hours", linkText: "Icehotel opening hours" },
      { at: "0:12", name: "Manta Resort", land: "Pemba, Tanzania", lat: -4.9, lon: 39.68, pic: 8, off: "Closed in", months: [6,7,8,9,10,11,12,1,2,3], says: "A room with its bedroom under the sea.", when: "Closed in April and May. There's only one underwater room, at about $1,160 to $1,450 each a night.", link: "https://themantaresort.com/", linkText: "Manta Resort website" },
      { at: "0:22", name: "Treehotel", land: "Harads, Sweden", lat: 66.07, lon: 20.97, pic: 9, side: "bottom", months: YEAR, says: "Treehouses shaped like a UFO, a mirror cube and a bird's nest.", when: "All year. Snow in winter and very long days in summer. About 5,900 to 11,500 kronor a night.", link: "https://treehotel.se/", linkText: "Treehotel website" },
      { at: "0:31", name: "Dog Bark Park Inn", land: "Idaho, USA", lat: 46.04, lon: -116.35, pic: 10, months: [], says: "A hotel shaped like a giant beagle.", when: "You can't sleep here any more. It closed as a hotel in 2024, but the reel from March 2026 still recommends it. The big dog is still there, with a small free museum.", link: "https://www.dogbarkpark.com/", linkText: "Dog Bark Park website" } ] },

  // sure: "yes" (can't be anywhere else), "looks" (fits, not confirmed), "no" (nothing to go on)
  Dg2wA2DgJ9V: { kind: "scenes", title: "Horses, a pyramid and a whale", found: "The caption names no place. We went by the pictures.", pic: 17,
    items: [
      { at: "0:00", title: "Riding horses", sure: "looks", name: "Argentina", lat: -40.2, lon: -71.2, pic: 14, months: [9,10,11,12,1,2,3,4,5], why: "Spotted horses, a man in a beret with a guitar, and snowy mountains. It could also be Chile or Uruguay.", when: "September to May in most of the country. You can stay on a ranch, called an estancia, and ride with the gauchos.", link: "https://gauchogetaways.com/best-time-to-visit-an-estancia-in-argentina", linkText: "Ranch stays by region" },
      { at: "0:05", title: "Standing on a rock by the sea", sure: "looks", name: "Kogel Bay, South Africa", lat: -34.235, lon: 18.85, pic: 15, months: [12,1,2,3], why: "The mountain ridge behind the beach looks like the one in photos of Kogel Bay, near Cape Town.", when: "December to March. Stay out of the water, because the currents are dangerous.", link: "https://strandgreengables.co.za/guide/kogel-bay", linkText: "Kogel Bay guide" },
      { at: "0:06", title: "Spinning in the sun", sure: "no", why: "There's only sky behind her, so nothing shows where it is." },
      { at: "0:07", title: "Walking on a mountain edge", sure: "looks", name: "Lofoten, Norway", lat: 67.93, lon: 13.07, pic: 16, off: "Don't hike it in", months: [5,6,7,8,9], why: "Steep peaks rising straight from the sea, like in Lofoten. The view looks like the one from Reinebringen, above the village of Reine.", when: "May to September. The way up is nearly 2,000 stone steps. They're closed in winter because of ice and avalanches.", link: "https://lofotenhandbook.com/things-to-do/reinebringen", linkText: "Reinebringen hike guide" },
      { at: "0:08", title: "Running to a pyramid", sure: "yes", name: "Bent Pyramid, Egypt", lat: 29.7903, lon: 31.2093, pic: 17, months: [10,11,12,1,2,3,4], why: "Its sides change angle halfway up. No other big pyramid looks like this.", when: "Open every day, and cooler from October to April. It's in Dahshur, about 40 km south of Cairo, and has far fewer visitors than Giza.", link: "https://dahshur.com/dahshur-travel-guide", linkText: "How to visit Dahshur" },
      { at: "0:10", title: "Swimming with a whale", sure: "no", why: "It's a humpback whale, but open water looks the same everywhere.", instead: "moorea-whales", insteadText: "See the whale trip", when: "In Moorea, French Polynesia, boats take people out to swim near them. You have to keep your distance there, so it won't be as close as in the reel." } ] },

  DeugwbvRIMO: { kind: "scenes", title: "Skiing and horses in the snow", found: "The company lists the places in the caption.", lat: 42.4084, lon: 78.4662,
    items: [
      { at: "0:08", title: "Skiing", sure: "yes", name: "Karakol ski resort", lat: 42.4084, lon: 78.4662, months: [11,12,1,2,3], why: "The Karakol Ski sign is in the picture.", instead: "karakol-skiing", insteadText: "See the ski trip" },
      { at: "0:09", title: "Horse riding", sure: "looks", name: "Chon-Kemin valley", lat: 42.7213, lon: 76.0856, side: "bottom", months: [12,1,2], why: "The caption says the riding is in Chon-Kemin. The picture only shows snow and spruce trees.", instead: "chon-kemin-ride", insteadText: "See the horse trip" } ] },

  DV6Vk5ADeR5: { kind: "region", title: "A starry night in the Thar desert", place: "Thar desert, India", lat: 26.9, lon: 70.9, wide: 190, pic: 12,
    know: ["It was filmed in the Thar desert, in north-west India.", "It shows a night under the stars."],
    missing: "The caption only names the desert. There's no camp, village or company in the caption or the sound." },

  DRxsobSEgP9: { kind: "region", title: "A sunrise from a mountain top", place: "Cascade Mountains, USA", lat: 47.9, lon: -121.2, wide: 110, pic: 11,
    know: ["It was filmed in the Cascade Mountains, in Washington State.", "The creator calls it a sunrise at the summit, so you hike or climb up."],
    missing: "The caption doesn't say which mountain. This range has hundreds, and some need climbing gear." },

  Dhf1ovSvQC_: { kind: "none", title: "Swimming with orcas", pic: 13, zoom: true,
    know: ["It shows people in the water with wild orcas."],
    missing: "The place isn't in the caption, the tags, the sound or the picture. Someone asked in the comments too.",
    guess: { name: "Northern Norway", lat: 69.95, lon: 23.1, months: [11,12,1], text: "This is one place known for it, around November to January. We don't know if the reel was filmed there. This winter the orcas moved from Skjervøy to the fjord near Alta, and many older guides still say Skjervøy.", link: "https://www.mauitravel.io/blog-posts/skjervoy-norway-everything-you-need-to-know", linkText: "Read about the move" } }
};
