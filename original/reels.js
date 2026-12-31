// Everything the page shows lives here. Details checked on 30 December 2026.
//
// REELS: one line per reel. sells: true = the person or account behind it sells trips or has a business in it.
// PLACES: the pins. EXPERIENCES: one page each.
//   months: when it can be done (1 = January). best: the strongest months.
//   reels: the reels that show it (a reel can be on several pages).
//   options: who can take you.
//     close: "same" = the same trip, "similar" = close but different
//     match: "named" = the reel names them, "self" = they posted it, "found" = found separately, "none" = no guide needed
//     months: only if this option has a different season
//   versions: the same activity in the same area, but a different trip. Told apart by what you see on the way.
//     ride: true = shows the video part by part, with the road next to it (see example.js). views: true = videos from other months.
//     Each has its own reels, times, prices and options. spot: where it is (wide = only roughly, in km).
const REELS = {
  nOzl6JzOUbM: { by: "Through my eyes", kind: "Traveler", youtube: true },
  DVyu5O6iFa2: { by: "tynchtykmr", kind: "Sells tours", sells: true, note: "Shows the canyon, not the horse ride. The ride is in the other reel." },
  Dbe7V0go4JV: { by: "ourtravels_withkids", kind: "Traveler", note: "Shows the horse ride. This one opens on Instagram." },
  DexapP9zT59: { by: "totraveltoo", kind: "Traveler" },
  DXy9CmxJZT0: { by: "thewaytowherever", kind: "Traveler", note: "Shows the canyon next to the camp, and recommends the same camp." },
  DLSOzPRo2rC: { by: "cbt_bokonbaevo", kind: "Local tourism office", sells: true },
  "Db-0rNqCZxh": { by: "kirpitkaurarora", kind: "Traveler", note: "The caption doesn't say where in Kyrgyzstan it was filmed." },
  DeugwbvRIMO: { by: "thenomads.travel", kind: "Tour company", sells: true, note: "Shows a 6-day winter tour in 10 seconds." },
  DYr1UNVTbT0: { by: "nikhleshtyagii", kind: "Traveler" },
  DXUHn2RiEAl: { by: "catchagypsea", kind: "Creator", note: "A list of places to see in Kyrgyzstan." },
  DdOdIV8l86X: { by: "yoloafricans_", kind: "Tour company", sells: true },
  DhGQXjEOE3_: { by: "kyrgyzstan_akil", kind: "Creator", note: "Tagged as Jeti-Oguz in winter." },
  DgsRlRgo2zg: { by: "_alikov", kind: "Sells horse rides", sells: true },
  DdWEtTnDlYy: { by: "_alikov", kind: "Sells horse rides", sells: true },
  "DJ5-0GptoL8": { by: "sonalee18588", kind: "Joint post with the guide", sells: true, note: "This one opens on Instagram." },
  DYHUchPtQUf: { by: "spendless_travelmore", kind: "Joint post with the tour company", sells: true, note: "Compares this ride with one to Song-Kul, a different lake." },
  DaRrErmzDty: { by: "maddieandluke_travels", kind: "Traveler" },
  "C-7buHzsDvu": { by: "tynchtykmr", kind: "Sells this trek", sells: true },
  DSo4TfACN20: { by: "toiguliyev", kind: "Joint post with the ski resort", sells: true },
  DRZ6xasCEOX: { by: "karakolski", kind: "The ski resort", sells: true, note: "The resort announcing the start of a season." },
  DVvcmcyESu6: { by: "jamiebarrow_gb", kind: "Snowboarder" },
  DSmue0CjHmZ: { by: "silkway_trips", kind: "Tour company", sells: true },
  Dg0FnO7h6ul: { by: "hertravelramblings", kind: "Traveler" },
  B4AUi7woo3h: { by: "exploration.brothers", kind: "Creator" }
};

const PLACES = [
  { id: "chon-kemin", name: "Chon-Kemin", lat: 42.7213, lon: 76.0856, label: "right", phoneLabel: "top", far: true },
  { id: "ak-say", name: "Ak-Say canyons", lat: 42.1994, lon: 76.873, label: "top" },
  { id: "bokonbayevo", name: "Bokonbayevo", lat: 42.1141, lon: 76.9962, label: "bottom" },
  { id: "skazka", name: "Fairytale Canyon", lat: 42.1565, lon: 77.3543, label: "right", phoneLabel: "right" },
  { id: "jeti-oguz", name: "Jeti-Oguz", lat: 42.3368, lon: 78.2387, label: "left" },
  { id: "ala-kul", name: "Ala-Kul lake", lat: 42.3165, lon: 78.5363, label: "right", nudge: 9 },
  { id: "karakol-ski", name: "Karakol ski", lat: 42.4084, lon: 78.4662, label: "right", nudge: -9 },
  { id: "jyrgalan", name: "Jyrgalan", lat: 42.6084, lon: 79.0097, label: "left", phoneLabel: "top" },
  { id: "cholpon-ata", name: "Cholpon-Ata", lat: 42.6607, lon: 77.057, label: "top" }
];

const YEAR = [1,2,3,4,5,6,7,8,9,10,11,12];
const directions = (lat, lon) => `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
const NOMADS = { who: "The Nomads Travel", close: "similar", match: "found", months: [1,2], price: "$900 each, 6 days", text: "A 6-day winter tour with a stop here, not a trip to this place alone. Next dates: 23 to 28 January and 20 to 25 February 2027.", link: "https://www.instagram.com/thenomads.travel/", linkText: "The Nomads on Instagram" };
const WINTER_RIDE = { who: "Kyrgyzstan Adventure Tours", close: "similar", match: "found", months: [11,12,1,2,3], price: "21,000 som each for two people", link: "https://kyrgyzstanadventuretours.com/tours/2-day-winter-altyn-arashan-hot-springs", linkText: "See the winter ride" };

const EXPERIENCES = [
  { id: "ala-kul-horse", place: "ala-kul", title: "Ride to Ala-Kul lake in 3 days", about: "A turquoise lake at about 3,500 m, above Karakol.",
    tags: ["Horse riding", "Hot springs"], months: [6,7,8,9,10], best: [7,8], when: "June to mid-October. July and August are the most reliable.",
    days: "3 days", level: "Moderate", price: "€190 to $450 each", start: "Karakol",
    reels: ["DYHUchPtQUf"],
    options: [
      { who: "Kyrgyz Wow Travel", close: "same", match: "named", price: "From $400 each, group of four", text: "The guides in the reel, and part of the post.", link: "https://kyrgyzwowtravel.kg/ala-kul-horseback-riding-tour", linkText: "See this exact ride" },
      { who: "Arista Travel", close: "same", match: "found", months: [6,7,8,9], price: "€190 without food and beds, €350 with", text: "Also three days, with the same lake and hot springs.", link: "https://arista.travel/horseback-kok-jaik-ala-kul-lake", linkText: "See Arista's ride" },
      { ...WINTER_RIDE, text: "A 2-day winter ride to the same hot springs. It doesn't reach the lake." } ],
    tip: "You leave the horses and walk the last part, about 2 hours there and back. No riding experience needed." },

  { id: "ak-say-horse", place: "ak-say", title: "Ride a horse through the canyon", about: "Pale clay canyons that run down to the south shore of the lake.",
    tags: ["Horse riding", "Canyons"], months: [4,5,6,7,8,9,10], best: [], when: "April to October, while the yurt camp that offers rides is open (25 March to 30 October).",
    days: "A few hours", level: "Easy", price: "Ask the camp", start: "Ak-Say village",
    reels: ["DVyu5O6iFa2", "Dbe7V0go4JV"],
    options: [
      { who: "Feel Nomad Yurt Camp", close: "similar", match: "found", text: "The horse reel doesn't name a guide. This camp sits by the canyon and lists horse riding. Ask if the ride goes through the canyon.", link: "https://feelnomad.com/yurt-camp", linkText: "Feel Nomad website" },
      { who: "Nuraiym, on Indy Guide", close: "similar", match: "found", months: [5,6,7,8,9,10], price: "€430 to €800", text: "Three days of riding along the south shore that ends in these canyons. Longer and harder than the ride in the reel.", link: "https://indyguide.com/tours/3-day-horse-riding-from-the-upper-valley-to-ak-say-canyons", linkText: "See the 3-day ride" } ],
    tip: "The family in the horse reel says entry to the canyon is free. You can also drive in." },

  { id: "yurt-stay", place: "ak-say", title: "Sleep in a yurt by the lake", about: "A yurt camp on the shore, next to the Ak-Say canyons.",
    tags: ["Yurt stays"], months: [4,5,6,7,8,9,10], best: [], when: "25 March to 30 October. Prices are highest in July and August.",
    days: "One night or more", level: "Easy", price: "From $28 each", start: "Ak-Say village",
    reels: ["DexapP9zT59", "DXy9CmxJZT0"],
    options: [
      { who: "Feel Nomad Yurt Camp", close: "same", match: "named", price: "From $28 each", text: "The camp in the reel. That's with four in a yurt. Alone you pay 3,500 to 4,000 som.", link: "https://feelnomad.com/yurt-camp", linkText: "Feel Nomad website" },
      { who: "Ak-Tengir", close: "similar", match: "found", months: YEAR, price: "20% off in winter", text: "A yurt resort in Tosor, also on the south shore. Heated and open all year.", link: "https://aktengir.com/en", linkText: "Ak-Tengir website" } ],
    tip: "The last road is rough, and some taxis refuse it. Ask the camp to arrange a ride from Ak-Say village." },

  { id: "eagle-hunt", place: "bokonbayevo", title: "See a golden eagle hunt", about: "Several eagle-hunting families live around this small town.",
    tags: ["Nomad culture"], months: YEAR, best: [8], when: "Demonstrations run all year. The Birds of Prey festival in the first reel is held around August. Real hunting is in winter, roughly November to February.",
    days: "About an hour", level: "Easy", price: "About 4,500 to 5,000 som a show", start: "Bokonbayevo",
    reels: ["DLSOzPRo2rC", "Db-0rNqCZxh"],
    options: [
      { who: "CBT Bokonbaevo", close: "same", match: "self", price: "Ask for the price", text: "The local tourism office. It arranges demonstrations with local hunters. Ask if the price is per person or for the whole show.", link: "tel:+996779455045", linkText: "Call +996 779 455 045" },
      { ...NOMADS, text: "A 6-day winter tour that includes an eagle demonstration here. Next dates: 23 to 28 January and 20 to 25 February 2027." } ],
    tip: "Book one or two days ahead. The next Birds of Prey festival is on 7 August 2027." },

  { id: "fairytale-canyon", place: "skazka", title: "Walk the red canyon at sunset", about: "Red sandstone shaped by wind and rain, also called Skazka.",
    tags: ["Canyons", "Hiking"], months: YEAR, best: [], when: "All year. Late afternoon has the best colour.",
    days: "1 to 2 hours", level: "Easy", price: "About 50 som", start: "Karakol",
    reels: ["DYr1UNVTbT0", "DXUHn2RiEAl"],
    options: [
      { who: "Go on your own", close: "same", match: "none", price: "About 50 som entry", text: "You pay at the canyon.", link: directions(42.1565, 77.3543), linkText: "Open directions" }, NOMADS ],
    tip: "The first creator took minibus 310 or 315 from Karakol, got off at the canyon sign and walked about 2 km." },

  { id: "seven-bulls", place: "jeti-oguz", title: "Stand under the Seven Bulls", about: "A row of red cliffs above a green valley.",
    tags: ["Canyons", "Hiking"], months: YEAR, best: [6,7,8,9], when: "The rocks look good all year. The meadows above them are best from June to September.",
    days: "Half a day", level: "Easy", price: "Taxi from about 1,000 som", start: "Karakol, 30 km",
    reels: ["DhGQXjEOE3_", "DdOdIV8l86X"],
    options: [
      { who: "Go on your own", close: "same", match: "none", price: "Taxi about 1,000 to 1,500 som", text: "The cliffs are next to the road. Agree on waiting time before you leave.", link: directions(42.3368, 78.2387), linkText: "Open directions" },
      { who: "Arashan Transfer", close: "same", match: "found", price: "3,000 som a seat", text: "A shared day tour from Karakol, daily from 09:00 to 15:00. It runs with at least three seats booked.", link: "https://arashantransfer.com/jeti-oguz-tour/", linkText: "See the day tour" },
      { who: "@_alikov", close: "similar", match: "found", text: "Horse rides through the same valley. Ask for dates and price.", link: "https://www.instagram.com/_alikov/", linkText: "@_alikov on Instagram" } ],
    tip: "A short, steep path near the shops leads up to the full view. Wear proper shoes." },

  { id: "jeti-oguz-ride", place: "jeti-oguz", title: "Ride a horse in the Jeti-Oguz valley", about: "Green meadows, a river and high peaks, above the red cliffs.",
    tags: ["Horse riding"], months: [5,6,7,8,9], best: [6,7], start: "Karakol", views: true,
    when: "May to September. The flowers are best from about 20 June to 20 July. The yurt camps are open from June to mid-September.",
    versions: [
      { icon: "meadow", label: "Up to the Kok-Jaiyk meadow", see: "Spruce forest, then a wide meadow", mine: "the ride up to the Kok-Jaiyk meadow",
        reels: ["nOzl6JzOUbM"], ride: true,
        days: "About half a day", level: "Easy", price: "About $35", start: "Jeti-Oguz",
        options: [
          { who: "Families in the valley", close: "same", match: "found", text: "Local families rent out horses and ride up to the meadow with you. Ask for half a day, and agree on the price first.", link: directions(42.33619, 78.23876), linkText: "Open directions" },
          { who: "Zoomy Travel", close: "similar", match: "found", price: "$100 to $132 each", text: "A day trip from Karakol with the red rocks, a waterfall and a guided ride in the same valley. Ask if they ride up to Kok-Jaiyk.", link: "https://zoomy.travel/tours/jeti-oguz-horseback-riding-tour.html", linkText: "See the day trip" },
          { who: "Yurt camp Talant", close: "similar", match: "found", months: [6,7,8,9], text: "A small camp in the same valley with its own horses. Ask if they ride up to the meadow.", link: "https://jetioguz.travel/before-you-go/kyrgyzstan/places-to-stay/yurt/yurt-camp-talant", linkText: "See the camp" } ] },
      { icon: "river", label: "Along the river", see: "Flat meadows next to the water", mine: "the ride along the river",
        reels: ["DdWEtTnDlYy"], spot: { name: "Jeti-Oguz gorge", lat: 42.288, lon: 78.29, wide: 3 },
        days: "Ask the guide", level: "Easy", price: "About 500 to 700 som an hour",
        options: [
          { who: "@_alikov", close: "same", match: "self", text: "Posted the reel and takes people on this ride. Ask for the price.", link: "https://www.instagram.com/_alikov/", linkText: "@_alikov on Instagram" },
          { who: "Yurt camp Talant", close: "similar", match: "found", months: [6,7,8,9], text: "A small camp in the same valley with its own horses. Ask if they ride along the river.", link: "https://jetioguz.travel/before-you-go/kyrgyzstan/places-to-stay/yurt/yurt-camp-talant", linkText: "See the camp" },
          { who: "Chabandes", close: "similar", match: "found", text: "A one-day ride along the Karakol river, in the next valley.", link: "https://horseridingtourchabandes.com", linkText: "Chabandes website" } ] },
      { icon: "peak", label: "Below the snowy peaks", see: "Open valley facing a high peak", mine: "the ride below the snowy peaks",
        reels: ["DgsRlRgo2zg"], spot: { name: "Jeti-Oguz valley", lat: 42.279, lon: 78.315, wide: 4 },
        days: "Ask the guide", level: "Easy", price: "About 2,000 to 2,500 som a day",
        options: [
          { who: "@_alikov", close: "same", match: "self", text: "Posted the reel and takes people on this ride. Ask for the price.", link: "https://www.instagram.com/_alikov/", linkText: "@_alikov on Instagram" },
          { who: "Kyrgyzstan Tourism", close: "similar", match: "found", months: [7,8,9], price: "$690 to $1,040 each", text: "Four days to the foot of the same mountain and over a 3,900 m pass. You need some riding experience.", link: "https://kyrgyzstan-tourism.com/tours/jeti-oguz-oguz-bashy-horseback-tour", linkText: "See the 4-day ride" } ] },
      { icon: "falls", label: "Up to the waterfall", see: "Forest path to a waterfall", mine: "the ride up to the waterfall",
        reels: ["DJ5-0GptoL8"], spot: { name: "Maiden's Braids waterfall", lat: 42.2997, lon: 78.2523 },
        days: "About 1.5 hours", level: "Easy", price: "About 800 som",
        options: [
          { who: "Munir Travel", close: "same", match: "named", text: "The guides in the reel. They booked the horses at the Sunny Yurts camp.", link: "https://www.instagram.com/munirtravel.kg/", linkText: "Munir Travel on Instagram" },
          { who: "Horsemen in the valley", close: "same", match: "found", price: "About 800 som", text: "Local men with horses wait where the path starts. You don't have to book.", link: directions(42.2958, 78.2704), linkText: "Open directions" } ] } ],
    tip: "You don't need riding experience. Agree on the price and the time before you get on the horse." },

  { id: "chon-kemin-ride", place: "chon-kemin", title: "Ride through the snow in Chon-Kemin", about: "A long mountain valley with villages and spruce forest, between Bishkek and the lake.",
    tags: ["Horse riding", "Snow"], months: [12,1,2], best: [], when: "December to February for riding in snow.",
    days: "Part of a 6-day tour", level: "Easy to hard", price: "$900 for the whole tour", start: "Bishkek",
    reels: ["DeugwbvRIMO"],
    options: [
      { ...NOMADS, close: "same", match: "self", text: "They posted the reel. The ride is one stop on a 6-day winter tour. Next dates: 23 to 28 January and 20 to 25 February 2027." },
      { who: "Ashu Travel", close: "similar", match: "found", price: "$1,400 to $2,000 each, 4 days", text: "Rides from a guesthouse in the valley every day. You need to be able to canter.", link: "https://ashu-travel.com/en/tour/chong-kemin-winter", linkText: "See the winter ride" } ],
    tip: "The route can change with the snow and the roads, so ask before you book flights." },

  { id: "ala-kul-hike", place: "ala-kul", title: "Hike over the Ala-Kul pass in 3 days", about: "A turquoise lake at about 3,500 m, then down to hot springs.",
    tags: ["Hiking", "Hot springs", "Yurt stays"], months: [7,8,9], best: [], when: "July to mid-September, when the pass is usually clear of snow.",
    days: "3 days, 40 to 50 km", level: "Hard", price: "About $298 each with a guide", start: "Karakol",
    reels: ["DaRrErmzDty", "C-7buHzsDvu", "DXUHn2RiEAl"],
    options: [
      { who: "Duet Hostel, Karakol", close: "same", match: "named", text: "The first travelers hiked without a guide and booked their first yurt through this hostel.", link: "https://tourismkyrgyzstan.com/hotels/duet-hostel-hotel", linkText: "Duet Hostel details" },
      { who: "Kyrgyz Wow Travel", close: "same", match: "found", price: "From $298 each, group of four", text: "The same three days with a guide, beds and most meals.", link: "https://www.kyrgyzwowtravel.kg/trekkingtourtoalakulfromkarakol", linkText: "See the guided trek" },
      { who: "@tynchtykmr", close: "same", match: "self", text: "The person behind the second reel. Plans this trek with a team. Ask for the price.", link: "https://www.instagram.com/tynchtykmr/", linkText: "@tynchtykmr on Instagram" } ],
    tip: "Yurts fill up in summer. Book the first night before you leave Karakol." },

  { id: "karakol-skiing", place: "karakol-ski", title: "Ski above the lake", about: "Runs through spruce forest, with the lake in view from the top.",
    tags: ["Snow"], months: [11,12,1,2,3], best: [], when: "Mid-November to the end of March. The creator says it can run into April.",
    days: "A day or more", level: "Any level", price: "1,800 to 2,300 som a day", start: "Karakol, 7 km",
    reels: ["DSo4TfACN20", "DRZ6xasCEOX", "DeugwbvRIMO"],
    options: [
      { who: "Karakol Ski Resort", close: "same", match: "named", price: "Day pass 1,800 to 2,300 som", text: "The resort in the reel, and part of the post.", link: "tel:+996772534081", linkText: "Call +996 772 53 40 81" },
      { who: "Ala-Too Resort", close: "similar", match: "found", months: [12,1,2,3], price: "Day pass 2,500 som in December", text: "A new resort in Jyrgalan, opened on 1 December 2026. More runs, but no lake view.", link: "https://alatooresort.kg/en/", linkText: "Ala-Too website" },
      { ...NOMADS, match: "self", text: "The company behind the winter tour reel. Six days, with a full day at this resort. Next dates: 23 to 28 January and 20 to 25 February 2027." } ],
    tip: "Take a taxi from Karakol, or the shuttle that runs when three seats are booked. Call first, because opening depends on the snow." },

  { id: "jyrgalan-snowcat", place: "jyrgalan", title: "Snowboard fresh powder by snowcat", about: "An old mining village with some of the deepest snow in the region.",
    tags: ["Snow"], months: [12,1,2,3], best: [1,2,3], when: "December to March. The best snow is usually mid-January to mid-March.",
    days: "8 days", level: "Hard", price: "€2,095 each", start: "Bishkek",
    reels: ["DVvcmcyESu6"],
    options: [
      { who: "Ryce Travel", close: "same", match: "named", price: "€2,095 each, 8 days", text: "Named in the reel. Five days by snowcat with local guides. Flights not included.", link: "https://rycetravel.com/en/tours/cat-ski-kyrgyzstan", linkText: "See this trip" },
      { who: "Ala-Too Resort", close: "similar", match: "found", price: "Day pass 2,500 som in December", text: "Lifts and marked runs in the same valley, without the snowcat.", link: "https://alatooresort.kg/en/", linkText: "Ala-Too website" } ],
    tip: "Avalanche risk is serious here. Leave the marked runs only with a certified guide." },

  { id: "winter-ride", place: "jyrgalan", title: "Ride through a winter valley", about: "A quiet mountain valley under snow, east of Karakol.",
    tags: ["Horse riding", "Snow"], months: [12,1,2,3], best: [], when: "Snow season, roughly December to March. This is our estimate, so ask for dates.",
    days: "3 to 14 days", level: "Moderate", price: "From $540 each", start: "Karakol",
    reels: ["DSmue0CjHmZ"],
    options: [
      { who: "Silkway Trips", close: "same", match: "self", text: "They posted the reel to sell a 14-day tour. Ask if you can book only this part.", link: "https://www.instagram.com/silkway_trips/", linkText: "Silkway Trips on Instagram" },
      { who: "Zoomy Travel", close: "similar", match: "found", price: "From $540 each, group of four", text: "Three days of riding from the same village. Winter coat and boots included.", link: "https://zoomy.travel/tours/winter-horse-trek-jyrgalan-3day.html", linkText: "See the 3-day ride" },
      { ...WINTER_RIDE, text: "Two days from Karakol to hot springs, in a different valley." } ],
    tip: "It gets far below freezing at night. Ask what clothing is included." },

  { id: "rock-carvings", place: "cholpon-ata", title: "Find ancient rock carvings", about: "A field of carved stones above a resort town on the north shore.",
    tags: ["Nomad culture"], months: YEAR, best: [], when: "All year, outdoors. Low sun makes the carvings easier to see.",
    days: "About an hour", level: "Easy", price: "Small entry fee", start: "Cholpon-Ata",
    reels: ["Dg0FnO7h6ul", "B4AUi7woo3h"],
    options: [ { who: "Go on your own", close: "same", match: "none", text: "You pay at the gate. Opening hours vary, so check before you go.", link: directions(42.6607, 77.057), linkText: "Open directions" } ],
    tip: "Bring water, because there's little shade." }
];
EXPERIENCES.filter(x => x.versions).forEach(x => ["reels", "options"].forEach(k => { x[k] = x.versions.flatMap(v => v[k]); }));

// Answers for reels that don't show one single trip we know. kind:
//   "list": a list of places. "scenes": scenes from different places that nobody names.
//   "region": only the area is known. "none": we couldn't find the place.
// sure: "yes" (can't be anywhere else), "looks" (fits, not confirmed), "no" (nothing to go on)
const ANSWERS = {
  // DeugwbvRIMO is in pieces.js: a whole trip, taken apart
};
// Reels we know are from somewhere else. The page only covers Kyrgyzstan for now. The full answers are in other-countries/
const ELSEWHERE = { DeiJjaENcEY: "French Polynesia", DWrO5FhjVer: "Mexico", DcbmD2Iq1HJ: "Northern Ireland", "DUyO--ejYx5": "the USA", Dg8emxiCITw: "Brazil, Yemen and Jordan", DV_WC32DN76: "Sweden, Tanzania and the USA", DV6Vk5ADeR5: "India", DRxsobSEgP9: "the USA", Dhf1ovSvQC_: "the open sea", Dg2wA2DgJ9V: "several other countries" };
