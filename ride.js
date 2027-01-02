// Pages about one trip, at trips/<name>/: what it costs for your group, the way day by day, the months, and what to ask before you pay.
// The facts stand in RIDES. rideView() only reads them and returns the page, and make-pages.mjs writes that to a file, so run it again after a change.
// A page is #ride-<name> inside the site (state.ride), with the real address trips/<name>/.
const READ_RIDE = "2 January 2027";
const RIDES = { "song-kul-horse-trek": {
  place: "song-kul", name: "Horse trek to Song-Kul", kind: "A trip on horseback", lat: 41.97588, lon: 74.94701, months: [6,7,8,9], best: [7,8], img: "yF3OU8UeqRs",
  title: "Song-Kul horse trek: prices for 2, 3 and 4 days, best months and who can take you",
  about: "What a horse trek to Song-Kul costs for one to six people, company by company, with the way day by day, the best months and what to ask before you pay.",
  lead: "You ride from the village of Kyzart over a pass of 3,300 m, and sleep in yurts on the way and at the lake. Most people take three days, and many have never been on a horse before.",
  pic: { src: w => commons("a/a0", "Horse_on_the_Tuz-Ashuu_pass.jpg", w), alt: "A brown horse with a saddle, high on the Tuz-Ashuu pass above Kyzart", says: "On the Tuz-Ashuu pass, which you cross on this ride", by: "Kondephy", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Horse_on_the_Tuz-Ashuu_pass.jpg" },
  glance: [["Price each, for two people", "From $288", "$400 and up with the drive from Bishkek"], ["Best months", "July and August", "possible from mid-June to mid-September"], ["How long", "Three days", "two nights in yurts"], ["On the horse", "4 to 6 hours a day", "mostly walking"]],

  // What each company asks for each person, by the number of people (the last number also counts for bigger groups)
  offers: [
    { who: "Kyrgyzstan Tourism", days: 3, from: "Bishkek", each: [680,440,350,340,340,340], helmet: "yes", speaks: "Horseman with basic English", on: "summer price", note: "Travelling alone? They open your date early and look for others to share the cost.", link: "https://kyrgyzstan-tourism.com/tours/song-kol-horse-riding-tour-3-days-from-kyzart/" },
    { who: "Datka Travel", days: 3, from: "Bishkek", each: [670,400,325,325], helmet: "ask", speaks: "English-speaking guide", on: "no year on the page", note: "The first night is in a shepherd's house, the second in a yurt. For five or more they make you a price.", link: "https://datkatravel.com/horse-track-song-kul-lake-3-days" },
    { who: "Central Asia Guide", days: 3, from: "Bishkek", each: [805,690,575,547,506,480], helmet: "ask", speaks: "Horseman with basic English", on: "2027", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/son-kol-lake-3-days-horseback-tour/" },
    { who: "Central Asia Guide, budget trip", days: 3, from: "Kyzart", each: [403,288,253,288,265,253], car: 190, helmet: "yes", speaks: "Ask about English", on: "2027", note: "Three people pay less each than four. That's how it stands on their page.", noteFor: [3,4], link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/3-day-budget-horseback-riding-tour-song-kol-kyzart/" },
    { who: "Azat Tours", days: 3, from: "Kyzart", each: [1300,820,670,590,580,540], helmet: "ask", speaks: "English-speaking guide", on: "2027", note: "Their page also says private transport, so ask if the drive from Bishkek is in the price.", link: "https://azattours.com/tours/song-kul-horse-trek-3-days/" },
    { who: "Kyzart Travel", days: 3, from: "Kochkor", each: [0,350,300,250,220,220], helmet: "ask", speaks: "English-speaking guide", on: "no year on the page", note: "You ride for two days. On the third day a car takes you from the lake back to Kochkor.", link: "https://kyzart-travel.com/?tours=horse-riding-song-kol-lake" },
    { who: "CBT Travel", days: 3, from: "Kochkor", each: [0,0,0,0,0,0], lowest: "$245", helmet: "ask", speaks: "Ask about English", on: "summer 2026", note: "The page doesn't say for how many people this price is, so ask. Your bags go on a horse of their own.", link: "https://www.wetravel.com/trips/jailoo-hopping-to-the-song-kol-lake-for-1-2-people-2026-cbt-travel-5950880173" },
    { who: "Journal of Nomads", days: 3, from: "Kochkor", sign: "€", each: [440,440,440,440,440,440], upTo: 500, helmet: "rent", speaks: "English-speaking guide", on: "2027", note: "You join a small group, and it runs once four people have booked. It takes a quieter way, from the west.", link: "https://www.journalofnomads.com/song-kul-lake-horse-riding-tours/" },
    { who: "Datka Travel", days: 2, from: "Bishkek", each: [560,325,260,260], helmet: "ask", speaks: "English-speaking guide", on: "no year on the page", note: "For five or more they make you a price.", link: "https://datkatravel.com/horse-track-to-song-kul-lake-2day" },
    { who: "Azat Tours", days: 2, from: "Kyzart", each: [910,580,470,420,410,390], helmet: "ask", speaks: "English-speaking guide", on: "2027", note: "Their page also says private transport, so ask if the drive from Bishkek is in the price.", link: "https://azattours.com/tours/song-kul-overnight-horse-trek-2-days/" },
    { who: "Central Asia Guide, budget trip", days: 4, from: "Kyzart", each: [0,403,345,403,368,345], car: 190, helmet: "yes", speaks: "Ask about English", on: "2027", note: "No price for one person on their page.", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/4-day-budget-horse-riding-tour-song-kol-kyzart/" },
    { who: "Azat Tours", days: 4, from: "Kyzart", each: [1690,1070,860,750,750,700], helmet: "ask", speaks: "English-speaking guide", on: "2027", note: "You come back over another pass, Uzbek-Ashuu.", link: "https://azattours.com/tours/song-kul-shoreline-horse-trek-4-days/" },
    { who: "Azat Tours, by car", days: 1, from: "Bishkek", each: [710,470,390,350,330,310], helmet: "ask", speaks: "English-speaking guide", on: "2027, the cheaper of their two versions", note: "Two days by car with a night in a yurt at the lake. You ride for 1 to 2 hours in the morning.", link: "https://azattours.com/tours/song-kul-yurt-night-by-car-horse-2-days/" }
  ],
  says: {
    1: "One day is too short to ride there and back. Go by car, sleep at the lake and get on a horse there. At the lake a horse costs about 800 to 1,200 som an hour, and the horseman about the same again.",
    2: "Two days is for fit riders with little time. You cross the same pass on both days, ride more than 20 km each time, and only have one evening at the lake.",
    3: "Three days is right for most people. The first day is easy, so you can get used to the horse.",
    4: "Four days is the same ride with a slow day at the lake in the middle."
  },
  local: { title: "Or arrange it in Kyzart yourself", text: "Guesthouses and horsemen in the village put trips together, often for the next day. It's usually the cheapest way, above all when you can join others.", list: [
    { text: "Two friends paid 15,000 som each for three days, with the horses, a helmet, a guide, two nights and the food. They say 20,000 som each is normal.", by: "Beyond Wild Places, updated August 2026", link: "https://beyondwildplaces.com/horse-trek-to-song-kul-lake-in-kyrgyzstan/" },
    { text: "One traveler was asked $260 by a company, then joined a couple through a hostel in Bishkek and paid about $150.", by: "The Partying Traveler, September 2025", link: "https://thepartyingtraveler.com/song-kul-horse-trek-kyrgyzstan-travel-guide/" },
    { text: "Local guides ask 16,000 to 25,000 som each for three days.", by: "Visit Kyrgyzstan, December 2026", link: "https://visitkyrgyzstan.org/song-kul-trek/" } ],
    so: "The local tourism office in Kochkor, CBT, also arranges horses. Call +996 776 467 565. Prices differ a lot because some leave out the guide's horse, the food or the yurts, so ask about each one." },

  // The ride. line: along the paths in OpenStreetMap, high: the height in metres at 33 points, evenly spread over the day
  ways: {
    there: { line: [[41.9758,74.947],[41.982,74.9653],[41.9899,74.9992],[41.9931,75.0064],[41.9955,75.0083],[42.0115,75.0764],[42.0001,75.0862],[42.0002,75.091],[41.997,75.0968],[41.9962,75.1033],[41.9974,75.1128],[41.9951,75.1227],[41.9964,75.1444],[41.9863,75.1542]], km: 20, high: [2102,2110,2116,2127,2132,2144,2155,2168,2178,2184,2194,2205,2217,2225,2234,2243,2259,2264,2278,2295,2364,2410,2470,2480,2481,2520,2556,2610,2568,2540,2563,2622,2705] },
    over: { line: [[41.9863,75.1542],[41.987,75.1619],[41.9861,75.1661],[41.9805,75.1677],[41.9748,75.1661],[41.9694,75.1667],[41.971,75.1692],[41.9647,75.1711],[41.9589,75.1769],[41.9552,75.1765],[41.9513,75.1783],[41.9512,75.1726],[41.9432,75.1707],[41.9332,75.1743],[41.9288,75.1706],[41.922,75.1558],[41.9179,75.1509],[41.9164,75.1466],[41.9178,75.1415],[41.923,75.1376],[41.9189,75.1362]], km: 14, high: [2705,2673,2697,2750,2812,2882,2956,3046,3127,3211,3326,3295,3281,3272,3280,3230,3152,3122,3104,3087,3076,3070,3093,3064,3061,3040,3031,3023,3017,3030,3031,3028,3021], top: ["Jalgyz-Karagai pass", "3,326 m", 10] },
    back: { line: [[41.9189,75.1362],[41.9227,75.138],[41.9323,75.1375],[41.9389,75.1319],[41.9505,75.1301],[41.9528,75.1269],[41.9579,75.1258],[41.9588,75.1163],[41.9602,75.1133],[41.9609,75.1145],[41.9673,75.1115],[41.9704,75.1123],[41.9678,75.1082],[41.9704,75.1064],[41.9727,75.1015],[41.9768,75.0984],[41.9825,75.1001],[41.985,75.0977],[41.9981,75.0961],[42.001,75.0845],[42.0115,75.0767],[41.9955,75.0083],[41.9931,75.0064],[41.9899,74.9992],[41.982,74.9653],[41.9758,74.947]], km: 22, high: [3023,3033,3046,3067,3083,3130,3277,3241,3125,2992,2857,2736,2641,2570,2499,2477,2405,2330,2281,2264,2254,2239,2226,2215,2197,2187,2178,2160,2146,2131,2121,2113,2101], top: ["Tuz-Ashuu pass", "3,272 m", 6] },
    lake: { line: null, km: 12, high: [3021,3019,3018,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3017,3018,3018,3019,3021] }
  },
  spots: [{ name: "Kyzart", lat: 41.97588, lon: 74.94701, side: "bottom" }, { name: "Yurts in Kilemche", lat: 41.9863, lon: 75.1542, side: "right", not: 2 }, { name: "Jalgyz-Karagai pass", lat: 41.96481, lon: 75.17115, side: "right", not: 2 }, { name: "Tuz-Ashuu pass", lat: 41.96021, lon: 75.11328, side: "left" }, { name: "Yurts near the lake", lat: 41.9189, lon: 75.1362, side: "left" }],
  plans: {
    2: [
      { way: "up", go: "Kyzart to the lake", ride: "About 22 km, 5 to 6 hours", text: "Up the river from the village, lunch on the grass, then a steady climb over Tuz-Ashuu. You see the lake from the top and sleep in a yurt on the other side." },
      { way: "back", go: "Back to Kyzart", ride: "About 20 km, 4 to 5 hours", text: "Over the same pass again, down to the village and back to Bishkek by car." } ],
    3: [
      { way: "there", go: "Kyzart to Kilemche", ride: "19 to 21 km, 4 to 5 hours", text: "The easy day. You follow a river over open grass, with lunch on the way, and sleep in a yurt camp in the valley of Kilemche, at about 2,700 m." },
      { way: "over", go: "Over the pass to Song-Kul", ride: "14 to 23 km, 4 to 6 hours", text: "The hardest day. It's steep up to the Jalgyz-Karagai pass, and from the top you see the lake for the first time. You sleep at about 3,000 m. Some companies ride on along the shore, so the day gets longer." },
      { way: "back", go: "Back to Kyzart", ride: "20 to 22 km, 4 to 6 hours", text: "Over the Tuz-Ashuu pass and a long way down to the village. On the steep parts you may have to get off and walk. Lunch in Kyzart, then the car to Bishkek." } ],
    4: [
      { way: "there", go: "Kyzart to Kilemche", ride: "About 21 km, 4 to 5 hours", text: "The easy day. You follow a river over open grass and sleep in a yurt camp in the valley of Kilemche, at about 2,700 m." },
      { way: "over", go: "Over the pass to Song-Kul", ride: "14 to 23 km, 4 to 6 hours", text: "The hardest day. It's steep up to the Jalgyz-Karagai pass, and from the top you see the lake for the first time." },
      { way: "lake", go: "A day at the lake", ride: "As long as you like", text: "A ride along the shore, a swim if you don't mind cold water, and another night in a yurt. Each company does this day in its own way, so it isn't on the map." },
      { way: "back", go: "Back to Kyzart", ride: "20 to 22 km, 4 to 6 hours", text: "Over the Tuz-Ashuu pass and down to the village. Azat Tours takes another pass, Uzbek-Ashuu." } ]
  },

  year: [
    { m: [6], text: "From about the middle of the month. Flowers, fewer people, and a pass that can still have snow on it." },
    { m: [7,8], text: "All yurt camps are open and the days are warmest, 15 to 25°C while you ride. August is the busiest month." },
    { m: [9], text: "Until about the middle of the month. Quiet and colder, and then the camps pack up." },
    { m: [10,11], shut: true, text: "The yurts are gone and the first snow falls." },
    { m: [12,1,2,3], shut: true, text: "Only as a winter ride with a company that knows it. It's -5 to -20°C by day and can be -30°C at night." },
    { m: [4,5], shut: true, text: "Snow and mud on the passes, and hardly any yurts." } ],
  cold: "Nights are close to 0°C in every month, also in July. The yurts have a stove.",
  winter: [
    { name: "Kyrgyzstan Tourism", cost: "$880 each for two, $650 each for four", text: "Three days, December to April, with the drive from Bishkek and a helmet. One heated yurt for everybody.", by: "Their page", on: "winter 2026/27", link: "https://kyrgyzstan-tourism.com/tours/winter-horseback-riding-tour-to-song-kol-lake/" },
    { name: "Azat Tours", cost: "$820 each for two, $590 each for four", text: "Three days from Kyzart, November to April. One night in a house and one in a yurt.", by: "Their page", on: "2027", link: "https://azattours.com/tours/winter-horse-trek-to-song-kul-3-days/" } ],

  can: [
    "You don't need to know how to ride. Most people on this trip never did it before, and a horseman stays with you.",
    "You walk most of the way. Don't gallop because the others do: horses like to run together, so tell your guide if you don't want to.",
    "Your knees and back will probably hurt by the second day.",
    "Going down from the pass is the scary part. You can always ask to get off and lead the horse.",
    "Kyrgyzstan Tourism takes riders up to 100 kg with clothes, and children from 10 years old. Tell any company your weight before you book.",
    "Don't ride if you're pregnant, and ask a doctor first if you have a bad back or heart." ],
  ask: [
    "Is the drive from Bishkek in the price, and the drive back?",
    "Is everything else in it: the horses, the guide and the guide's horse, the yurts and all meals?",
    "Is there a helmet for each of us?",
    "Does the guide speak English?",
    "How many riders does one guide look after?",
    "What happens if the pass is closed because of snow or rain? Do we get our money back?" ],
  why: [
    "A cheap offer can leave things out. Ask for the whole price in writing.",
    "Ask about the helmet every time. Kyrgyz riders don't wear one, so not every company brings them. Renting one costs about 300 som a day.",
    "Most companies want 15 to 20% first and the rest in cash when you start. There's no bank machine in Kyzart.",
    "Look at the horse before you get on. If you can count its ribs, or its back is sore under the saddle, ask for another one. In the busy months some horses work too many days in a row.",
    "Buy travel insurance that names horse riding. Many policies leave it out, or only pay if you wore a helmet." ],
  go: [
    { how: "Minibus straight to Kyzart", text: "From the bus station in Bishkek, in the morning. Be there before 7:00 and look for the one to Min-Kush or Chaek. Tell the driver you get off in Kyzart.", time: "3 to 4 hours", cost: "400 som", on: "November 2026" },
    { how: "Minibus to Kochkor, then a shared taxi", text: "More buses go this way. You can sleep in Kochkor and get used to the height, because it's already 1,800 m.", time: "4 to 5 hours", cost: "350 som, then 250 som", on: "November 2026" },
    { how: "A car from the company", text: "Central Asia Guide asks this for one car, there and back. With a company that starts in Bishkek it's already in the price.", time: "4 to 5 hours", cost: "$190 for the car", on: "2027" } ],
  there: "Kyzart has guesthouses and a few small shops, but no restaurant and no bank machine. Get your cash in Bishkek or Kochkor. The village has two parts, so ask for the exact point where you meet.",
  pack: [
    "Long trousers without thick seams. Jeans rub, and they dry slowly.",
    "Closed shoes or boots with a small heel, so your foot can't slip through the stirrup.",
    "A rain jacket and rain trousers. Not a poncho, because it scares the horses.",
    "A warm jacket, a hat and gloves for the evening. Also in August.",
    "Padded cycling shorts under your trousers. One guide tells every group to do this.",
    "Sun cream, and something over your mouth against the dust.",
    "A power bank and a water bottle. There's hardly any electricity, but the camps boil water for you.",
    "One small soft bag. You can leave the rest at the guesthouse in Kyzart." ],
  sources: [
    { by: "Journal of Nomads", link: "https://www.journalofnomads.com/song-kul-horse-trek/", for: "The route, seasons, packing, minibuses and what to ask, November 2026" },
    { by: "Kyrgyzstan Tourism", link: "https://kyrgyzstan-tourism.com/horse-riding-safety-notes/", for: "Weight, age, insurance and safety, December 2026" },
    { by: "Beyond Wild Places", link: "https://beyondwildplaces.com/horse-trek-to-song-kul-lake-in-kyrgyzstan/", for: "Booking in the village, beginners and how the horses are treated" },
    { by: "The Partying Traveler", link: "https://thepartyingtraveler.com/song-kul-horse-trek-kyrgyzstan-travel-guide/", for: "What the three days feel like for a beginner" },
    { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/song-kul-trek/", for: "Distances and local prices, December 2026" },
    { by: "Kyrgyzstan Horse Riding", link: "https://kyrgyzstanhorseriding.com/song-kul/", for: "Two, three or four days, and horses by the hour, December 2026. This site earns money from bookings" },
    { by: "OpenStreetMap", link: "https://www.openstreetmap.org/copyright", for: "The paths on the map. The heights are worked out with BRouter" } ],
  unknown: [ "When the pass is free of snow in 2027. Nobody has named a date yet.", "If the prices without a year are for 2027.", "How each company treats its horses. We haven't travelled with them.", "The exact path. Each horseman has his own, and the weather decides too." ]
} };
RIDES["song-kul-horse-trek"].ways.up = (w => ({ line: [...w.line].reverse(), km: w.km, high: [...w.high].reverse(), top: [w.top[0], w.top[1], 32 - w.top[2]] }))(RIDES["song-kul-horse-trek"].ways.back);

const rideOn = k => !!k && Object.hasOwn(RIDES, k);
const rideAt = place => Object.keys(RIDES).find(k => RIDES[k].place === place);
const rideLink = k => `${LIVE}trips/${k}/`;
const rideTo = k => `href="${WEB ? `trips/${k}/` : `#ride-${k}`}" data-ride="${k}"`;
// The block on the page of the place that leads here
const rideCard = place => { const k = rideAt(place); return k ? `<a class="ride-card" ${rideTo(k)}><img src="${RIDES[k].pic.src(330)}" alt="" loading="lazy"><span><strong>${esc(RIDES[k].name)}</strong><span>Prices for your group, the way day by day, and what to ask before you pay.</span></span></a>` : ""; };

/* What it costs for your group */
const ride = { days: 3, people: 2, day: 0, lines: [] };
const people = n => n === 1 ? "one person" : n === 6 ? "six or more people" : `${["", "", "two", "three", "four", "five"][n]} people`;
const eachOf = (o, n) => o.each[Math.min(n, o.each.length) - 1]; // 0: no price for this number on their page
const asked = (o, n) => n > o.each.length; // they only answer on request
const inDollars = o => (o.sign === "€" ? MONEY.EUR[1] / MONEY.USD[1] : 1);
function rideOffers(r, days, n) { // the cheapest first, those without a price for this number last
  return r.offers.filter(o => o.days === days).map(o => ({ ...o, now: asked(o, n) ? 0 : eachOf(o, n) })).sort((a, b) => !a.now - !b.now || !a.lowest - !b.lowest || a.now * inDollars(a) - b.now * inDollars(b));
}
const HELMET = { yes: ["ok", "Helmet included"], rent: ["", "Helmet: about 300 som a day"], ask: ["", "Ask about a helmet"] };
function offerRow(o, n) {
  const note = !o.noteFor || o.noteFor.includes(n) ? o.note : "", sign = o.sign || "$", price = o.now ? sign + o.now.toLocaleString("en-US") + (o.upTo ? ` to ${sign}${o.upTo}` : "") : "", car = o.car && o.now ? `A car from Bishkek and back is $${o.car} more, so $${Math.round(o.car / n)} each${n === 6 ? " for six" : ""}.` : "";
  return `<li><div class="offer-who"><strong>${esc(o.who)}</strong><ul class="offer-has"><li class="${o.from === "Bishkek" ? "ok" : ""}">${o.from === "Bishkek" ? "Drive from Bishkek included" : `Starts in ${o.from}`}</li><li class="${HELMET[o.helmet][0]}">${money(HELMET[o.helmet][1])}</li><li class="${/^English/.test(o.speaks) ? "ok" : ""}">${esc(o.speaks)}</li></ul>${car || note ? `<p>${[car && money(car), note && esc(note)].filter(Boolean).join(" ")}</p>` : ""}</div>
    <div class="offer-price">${price ? `<b>${money(price)}</b><small>each, ${esc(o.on)}</small>` : o.lowest ? `<b>${money(o.lowest)}</b><small>or more each, ${esc(o.on)}</small>` : `<b>Ask them</b><small>no price for ${people(n)}</small>`}${out(o.link, "Open their page")}</div></li>`;
}
function rideSum(r, days, n) { // the answer in one line, before the list
  const l = rideOffers(r, days, n).filter(o => o.now), cheap = l[0], far = l.find(o => o.from === "Bishkek"); if (!cheap) return `For ${people(n)} none of them shows a price, so ask.`;
  const p = o => `${o.sign || "$"}${o.now.toLocaleString("en-US")}${n === 1 ? "" : " each"}`;
  return days === 1 ? `By car with a short ride, for ${people(n)}: ${p(cheap)}.` : `${days} days for ${people(n)}: from ${p(cheap)}${cheap.from === "Bishkek" ? ", with the drive from Bishkek." : ` if you start in ${cheap.from}.`}${far && far !== cheap ? ` With the drive from Bishkek, from ${p(far)}.` : ""}`;
}
const pickOf = (key, now, all, name) => `<div class="ride-pick" role="group" aria-label="${name}"><span>${name}</span><div>${all.map(([v, t]) => `<button data-${key}="${v}" aria-pressed="${v === now}">${t}</button>`).join("")}</div></div>`;
const ridePicks = () => pickOf("ridedays", ride.days, [1,2,3,4].map(d => [d, String(d)]), "How many days?") + pickOf("ridepeople", ride.people, [1,2,3,4,5,6].map(d => [d, d === 6 ? "6+" : String(d)]), "How many people?");
const ridePrices = r => `<p class="ride-sum" role="status">${money(esc(rideSum(r, ride.days, ride.people)))}</p><p class="lead">${money(esc(r.says[ride.days]))}</p><ul class="offers">${rideOffers(r, ride.days, ride.people).map(o => offerRow(o, ride.people)).join("")}</ul>`;
const rideTable = r => [3,2,4].map(d => `<h3>${d} days</h3><div class="ride-table" tabindex="0" role="region" aria-label="Prices for ${d} days"><table><thead><tr><th scope="col">Price each</th>${[1,2,3,4,5,6].map(n => `<th scope="col">${n === 6 ? "6+" : n}${n === 1 ? " person" : ""}</th>`).join("")}</tr></thead><tbody>${rideOffers(r, d, 2).map(o => `<tr><th scope="row">${esc(o.who)}<small>from ${o.from}</small></th>${[1,2,3,4,5,6].map(n => `<td>${!asked(o, n) && eachOf(o, n) ? (o.sign || "$") + eachOf(o, n).toLocaleString("en-US") + (o.upTo ? "+" : "") : o.lowest ? o.lowest + "+" : "ask"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("");

/* The way, day by day: the heights, the map and the text show the same day */
const LOW = 1950, HIGH = 3450, up = m => 100 - (m - LOW) / (HIGH - LOW) * 100;
function rideHeights(r, plan) {
  const all = plan.reduce((s, d) => s + r.ways[d.way].km, 0); let at = 0;
  const parts = plan.map((d, i) => { const w = r.ways[d.way], x0 = at / all * 100, wide = w.km / all * 100; at += w.km; return { d, w, i, x0, wide, pts: w.high.map((h, k) => `${(x0 + k / (w.high.length - 1) * wide).toFixed(2)},${up(h).toFixed(1)}`) }; });
  const tag = (x, h, name, small, kind) => `<li class="${kind}" style="left:${x.toFixed(1)}%;top:${up(h).toFixed(1)}%"><strong>${name}</strong>${small ? `<span>${small}</span>` : ""}</li>`;
  const first = parts[0], last = parts.at(-1);
  return `<div class="heights"><div class="heights-pic" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${parts.map(p => `<g class="d${p.i + 1}${ride.day && ride.day !== p.i + 1 ? " off" : ""}"><polygon points="${p.x0.toFixed(2)},100 ${p.pts.join(" ")} ${(p.x0 + p.wide).toFixed(2)},100"/><polyline points="${p.pts.join(" ")}"/></g>`).join("")}</svg>
      <ul>${tag(0, first.w.high[0], "Kyzart", "2,100 m", "start")}${parts.filter(p => p.w.top).map(p => tag(p.x0 + p.w.top[2] / 32 * p.wide, Math.max(...p.w.high), p.w.top[0].replace(" pass", ""), p.w.top[1], "peak")).join("")}${parts.slice(0, -1).map(p => tag(p.x0 + p.wide, p.w.high.at(-1), "", "", "night")).join("")}</ul></div>
    <div class="heights-days" style="grid-template-columns:${parts.map(p => p.w.km + "fr").join(" ")}">${parts.map(p => `<button class="d${p.i + 1}" data-rideday="${p.i + 1}" aria-pressed="${ride.day === p.i + 1}">Day ${p.i + 1}</button>`).join("")}</div></div>
    <p class="small-note">How high you are along the way. The white dots are your nights in a yurt.</p>`;
}
const rideDays = (r, days) => { const plan = r.plans[days]; return plan ? `${rideHeights(r, plan)}<div class="spot-map" id="spot-map" role="region" aria-label="Map of the ride from Kyzart to Song-Kul"></div><ol class="ride-days">${plan.map((d, i) => `<li class="d${i + 1}${ride.day === i + 1 ? " on" : ""}"><div><strong>Day ${i + 1}. ${esc(d.go)}</strong><small>${esc(d.ride)}</small></div><p>${esc(d.text)}</p></li>`).join("")}</ol><p class="small-note">The distances are what the companies say. The line follows paths on OpenStreetMap, and your horseman may know a shorter one.</p>` : `<p class="lead">One day isn't enough for this ride. Choose two, three or four days to see the way.</p><div class="ride-pick"><div>${[2,3,4].map(d => `<button data-ridedays="${d}" aria-pressed="false">${d} days</button>`).join("")}</div></div>`; };

/* The message to send them */
function rideAsk(r) {
  const n = ride.people, one = n === 1, what = ride.days === 1 ? "go to Song-Kul by car and ride a horse there" : `ride to Song-Kul in ${ride.days} days`, who = one ? "I'm on my own" : n === 6 ? "We're six or more people" : `We're ${["", "", "two", "three", "four", "five"][n]} people`;
  const mine = q => one ? q.replace("for each of us", "for me").replace("Do we get our", "Do I get my") : q;
  return `Hi, ${one ? "I'd" : "we'd"} like to ${what}${state.month ? ` in ${month()}` : ""}. ${who}.\n\n${r.ask.map((q, i) => `${i + 1}. ${mine(q)}`).join("\n")}\n\nWhat is the full price${one ? "" : " for each of us"}, and which dates are free? Thank you!`;
}

function rideWhen(r) {
  const m = state.month, yes = r.months.includes(m), kind = g => g.shut ? "shut" : g.m.some(x => r.best.includes(x)) ? "best" : "ok";
  return `${m ? `<p class="status ${yes ? "now" : "shut"}">${r.best.includes(m) ? `${month()} is one of the best months` : yes ? `You can ride in ${month()}, for about half of the month` : `The normal ride doesn't run in ${month()}`}</p>` : ""}
    ${bars(r.months, r.best)}<p class="legend"><span class="best">Best</span><span class="ok">Possible</span><span class="shut">Outside the season</span></p>
    <ul class="year">${r.year.map(g => `<li class="${kind(g)}${g.m.includes(m) ? " mine" : ""}"><strong>${monthsName(g.m)}</strong><span>${esc(g.text)}</span></li>`).join("")}</ul><p class="heads">${esc(r.cold)}</p>
    <h3>Riding there in winter</h3>${spotFacts(r.winter)}`;
}
const RIDE_JUMP = [["cost", "Prices"], ["days", "Day by day"], ["when", "Months"], ["can", "For beginners"], ["ask", "What to ask"], ["go", "Getting there"], ["pack", "What to bring"], ["reels", "Reels"]];
function rideView(k) {
  const r = RIDES[k], reels = spotReels(r.place).sort((a, b) => b.tags.includes("Horses") - a.tags.includes("Horses")), list = l => `<ul class="know">${l.map(t => `<li>${money(esc(t))}</li>`).join("")}</ul>`;
  const part = (name, title, html) => `<section class="spot-part" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`;
  return `<div class="bar-top"><a class="back" ${spotTo(r.place)}>← All about ${esc(WHERE[r.place].name)}</a>${whenBox()}</div>
    <section class="band ride-top" style="--c:${hue(r.place)}"><div class="band-pic"><div class="full"><img src="${r.pic.src(1280)}" alt="${esc(r.pic.alt)}"></div></div><div class="band-text"><h1 tabindex="-1">${whole(r.name)}</h1><p>${esc(r.lead)}</p><button class="go" data-spotgo="cost">See the prices</button></div></section>
    <article class="spot ride">${newsBox("spot", r.place)}
    <dl class="glance">${r.glance.map(([a, b, c]) => `<div><dt>${esc(a)}</dt><dd>${money(esc(b))}<small>${money(esc(c))}</small></dd></div>`).join("")}</dl>
    <nav class="jump" aria-label="Parts of this page">${RIDE_JUMP.map(([to, text]) => `<button data-spotgo="${to}">${text}</button>`).join("")}</nav>
    ${part("cost", "What it costs, and who can take you", `<div id="ride-picks">${ridePicks()}</div><div id="ride-prices">${ridePrices(r)}</div><p class="small-note">Nobody pays to be on this list. We read the pages on ${READ_RIDE}, and we haven't travelled with these companies.</p>
      <details class="rest"><summary>All prices next to each other</summary>${rideTable(r)}</details>
      <h3>${esc(r.local.title)}</h3><p>${esc(r.local.text)}</p><ul class="ride-said">${r.local.list.map(l => `<li>${money(esc(l.text))} <small>${out(l.link, esc(l.by))}</small></li>`).join("")}</ul><p>${esc(r.local.so).replace(/\+996[\d ]+\d/, n => `<a class="whole" href="tel:${n.replace(/ /g, "")}">${n}</a>`)}</p>`)}
    ${part("days", "The ride, day by day", `<div id="ride-way">${rideDays(r, ride.days)}</div>`)}
    ${part("when", "When can you go?", rideWhen(r))}
    ${part("can", "Can a beginner do it?", list(r.can))}
    ${part("ask", "Ask this before you pay", `<p class="lead">Send this to two or three of them and compare the answers. It follows the days and people you chose above.</p><textarea id="ask-text" rows="13" aria-label="Your message">${esc(rideAsk(r))}</textarea><button class="go" data-copy="ask">Copy the message</button><p class="small" id="copy-said" role="status"></p><h3>Before you say yes</h3>${list(r.why)}`)}
    ${part("go", "Getting to Kyzart", `${spotWays({ ways: r.go })}<p class="ride-after">${esc(r.there)}</p>`)}
    ${part("pack", "What to bring", list(r.pack))}
    ${part("reels", "See what it looks like", `<p class="lead">Reels from Song-Kul. Tap one to play it.</p><ul class="spot-reels">${reels.map(spotCard).join("")}</ul>`)}
    ${part("next", "Keep it for later", `${saveBox()}<button class="go second" data-copy="page">Copy the link to this page</button>`)}
    ${part("from", "Where this comes from", `<p>Each price links to the company's own page. The rest comes from these, read on ${READ_RIDE}.</p><ul class="sources">${r.sources.map(s => `<li>${out(s.link, esc(s.by))}<span>${esc(s.for)}</span></li>`).join("")}</ul><p class="credit">The big photo, cropped to fit: ${out(r.pic.page, esc(r.pic.says))}, by ${esc(r.pic.by)}, ${out(licencePage(r.pic.lic), r.pic.lic)}</p><h3>What we don't know</h3>${list(r.unknown)}`)}
  </article>`;
}

/* Opening it, and what moves on it */
function openRide(k) {
  if (!rideOn(k)) return;
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: null, ride: k });
  setHash("ride-" + k); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function mountRide(k) { // the map, with one line for each day
  const r = RIDES[k], plan = r.plans[ride.days], el = $("#spot-map"); spot.map?.remove(); spot.map = null; ride.lines = []; if (!el) return; if (!window.L) return el.remove();
  const m = spot.map = L.map(el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .25, maxZoom: 15, dragging: !phone.matches, touchZoom: !phone.matches, scrollWheelZoom: false, doubleClickZoom: !phone.matches });
  L.control.attribution({ prefix: false }).addTo(m).addAttribution('<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Paths © OpenStreetMap</a>'); layer("land").addTo(m);
  const css = getComputedStyle($(".ride")), all = plan.flatMap(d => r.ways[d.way].line || []); m.fitBounds(all, { animate: false, paddingTopLeft: phone.matches ? [34, 30] : [60, 44], paddingBottomRight: phone.matches ? [118, 30] : [120, 44] });
  plan.forEach((d, i) => { const line = r.ways[d.way].line; if (line) L.polyline(line, { color: "#0f1113", weight: 7, opacity: .55, interactive: false }).addTo(m); });
  plan.forEach((d, i) => { const line = r.ways[d.way].line; if (line) ride.lines.push({ day: i + 1, line: L.polyline(line, { color: css.getPropertyValue(`--m${i + 1}`).trim(), weight: 4, dashArray: i && d.way === "back" ? "9 8" : null, interactive: false }).addTo(m) }); }); // the way back lies on the way there for a part, so it has gaps
  r.spots.filter(s => s.not !== ride.days).forEach(s => L.marker(s, { alt: s.name, keyboard: false, icon: L.divIcon({ className: "pin small-pin", iconSize: [14, 14] }) }).addTo(m).bindTooltip(esc(phone.matches ? s.name.replace(" pass", "") : s.name), { permanent: true, direction: s.side, offset: [s.side === "left" ? -8 : s.side === "right" ? 8 : 0, s.side === "bottom" ? 8 : 0], className: "pin-label" }));
  showDay();
}
function showDay() { // one day stands out, or all of them
  ride.lines.forEach(l => { l.line.setStyle({ opacity: !ride.day || ride.day === l.day ? 1 : .25, weight: ride.day === l.day ? 6 : 4 }); if (ride.day === l.day) l.line.bringToFront(); });
  document.querySelectorAll("[data-rideday]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.rideday === ride.day));
  document.querySelectorAll(".heights g").forEach((g, i) => g.classList.toggle("off", !!ride.day && ride.day !== i + 1)); document.querySelectorAll(".ride-days li").forEach((li, i) => li.classList.toggle("on", ride.day === i + 1));
}
// Returns true when the click belonged to one of these pages
function rideClick(d) {
  if (d.rideday) { ride.day = ride.day === +d.rideday ? 0 : +d.rideday; return showDay(), true; }
  if (!d.ridedays && !d.ridepeople) return false;
  const r = RIDES[state.ride], days = +d.ridedays || ride.days, other = days !== ride.days, here = document.activeElement?.closest("#ride-way"); ride.people = +d.ridepeople || ride.people; ride.days = days;
  const text = $("#ask-text"), mine = text.value !== ride.text; // what somebody typed stays
  document.querySelectorAll("#ride-picks button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.ridedays === ride.days || +b.dataset.ridepeople === ride.people));
  $("#ride-prices").innerHTML = ridePrices(r); if (!mine) text.value = ride.text = rideAsk(r);
  if (other) { ride.day = 0; $("#ride-way").innerHTML = rideDays(r, days); mountRide(state.ride); if (here) $("[data-rideday]")?.focus({ preventScroll: true }); }
  return true;
}
document.addEventListener("click", e => {
  const a = e.target.closest?.("a[data-ride]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openRide(a.dataset.ride);
});
