// Pages about one sight in a city: sights/osh-bazaar/ and sights/ala-too-square/ (on a computer without a server: #sight-osh-bazaar).
// make-pages.mjs writes the files from the facts here. The looks are in sights.css, the frame is the one of a place's own page (place.js, place.css).
// Checked on READ_SIGHT. Look again at the date of the move (bazaar) and the winter fair (square) before you change that date.
const READ_SIGHT = "2 January 2027";
const KGUIDES = "https://kyrgyzstanguides.com/", CAG = "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/bazars-of-bishkek/", UKSAFE = "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security";
// A photo from Wikimedia Commons: the folder, the file name as it stands in the address, what it shows, who made it
const sightPic = (at, file, alt, by, lic, on, y = 50) => ({ src: w => commons(at, file, w), page: "https://commons.wikimedia.org/wiki/File:" + file, alt, by, lic, on, y });
const BAZ = "%D0%9A%D1%8B%D1%80%D0%B3%D0%B7%D1%81%D1%82%D0%B0%D0%BD%2C_%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%2C_%D0%9E%D1%88%D1%81%D0%BA%D0%B8%D0%B9_%D0%B1%D0%B0%D0%B7%D0%B0%D1%80%2C_", TAG = "Ala_too_plaza%2C_Bishkek_-_Ala-Too_Square_-_Tagzania_-_";

const SIGHTS = {
  "osh-bazaar": {
    place: "bishkek", name: "Osh Bazaar", kind: "A bazaar in Bishkek", lat: 42.87514, lon: 74.56981, img: "lyjUdYnMTm8",
    title: "Osh Bazaar in Bishkek: opening days, prices and the move in 2027",
    about: "When Osh Bazaar is open, what felt hats, slippers, bread and dried fruit cost, how to get there, and what we know about the move in March or April 2027.",
    lead: "Bishkek's best-known market, with bread, spices, dried fruit and felt hats. In spring 2027 it moves to the edge of the city.",
    card: "Bread, spices and felt hats. What they cost, when it's open, and the move in spring 2027.",
    go: ["buy", "See the prices"],
    pic: sightPic("f/f9", BAZ + "%D1%82%D0%B0%D0%BD%D0%B4%D1%8B%D1%80%D0%BD%D1%8B%D0%B5_%D0%BB%D0%B5%D0%BF%D0%B5%D1%88%D0%BA%D0%B8_%282%29.jpg", "Round loaves of bread at Osh Bazaar, with the prices on cardboard signs", "ElenaLitera", "CC BY-SA 4.0", "April 2025", 40),
    glance: [["Open", "Tuesday to Sunday", "about 9:00 to 17:00, closed on Mondays"], ["Price", "Free", "you only pay for what you buy"], ["Time", "1 to 2 hours", "the morning is best"], ["Bring", "Cash", "small notes, few stalls take a card"]],
    now: bazaarNow,
    parts: [["buy", "What to buy", "What to buy, and what it costs"], ["open", "Opening hours", "When is it open?"], ["move", "The move", "The bazaar moves in spring 2027"], ["go", "Getting there", "How do you get there?"], ["know", "Good to know", "Bargaining, bags and photos"], ["reels", "Reels", "See what it looks like"]],
    buy: [
      { name: "Felt hat", cost: "400 to 1,500 som", text: "The tall white kalpak is the national hat. A simple one is 400 to 700 som, an embroidered one 1,000 or more. We found no price for the round caps in the photo.", by: "Kyrgyzstan Guides, October 2026", link: KGUIDES + "kyrgyzstan-souvenirs-guide",
        pic: sightPic("e/e3", BAZ + "%D1%82%D1%8E%D0%B1%D0%B5%D1%82%D0%B5%D0%B9%D0%BA%D0%B8.jpg", "Stacks of round felt caps with embroidery", "ElenaLitera", "CC BY-SA 4.0", "April 2025") },
      { name: "Felt slippers", cost: "500 to 900 som", text: "Warm and light to carry. Another guide saw them for 800 to 1,500 som, so ask at two or three stalls. Small felt toys start at 150.", by: "Kyrgyzstan Guides, October 2026", link: KGUIDES + "kyrgyzstan-souvenirs-guide",
        pic: sightPic("f/f0", BAZ + "%D0%B2%D0%BE%D0%B9%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B5_%D0%BF%D0%B8%D0%BD%D0%B5%D1%82%D0%BA%D0%B8.jpg", "A small white felt shoe with stitched patterns", "ElenaLitera", "CC BY-SA 4.0", "April 2025") },
      { name: "Felt carpet", cost: "3,500 to 7,000 som", text: "For a small shyrdak, which is cut and stitched by hand. Turn it over: stitches made by hand are a little uneven. The shops hang them outside, next to wall hangings.", by: "Kyrgyzstan Guides, October 2026", link: KGUIDES + "kyrgyzstan-souvenirs-guide",
        pic: sightPic("5/5e", BAZ + "%D1%81%D1%83%D0%B2%D0%B5%D0%BD%D0%B8%D1%80%D1%8B_%281%29.jpg", "A souvenir shop at Osh Bazaar with carpets and wall hangings outside", "ElenaLitera", "CC BY-SA 4.0", "April 2025") },
      { name: "Dried fruit and nuts", cost: "200 to 600 som a kilo", text: "Apricots, raisins, almonds and pistachios, sold by weight. You can taste before you buy.", by: "Kyrgyzstan Guides, October 2026", link: KGUIDES + "kyrgyzstan-souvenirs-guide",
        pic: sightPic("2/2b", "Osh_Bazaar_Bishkek%2C_Kyrgyzstan_%281407198324%29.jpg", "Sacks and boxes full of dried fruit and nuts", "Thomas Depenbusch", "CC BY 2.0", "September 2007", 60) } ],
    food: [ // what, how much, a word about it, where the price comes from
      ["Flat bread from the clay oven", "20 to 35 som", "one loaf", "The signs in the photo above, April 2025", "https://commons.wikimedia.org/wiki/File:" + BAZ + "%D1%82%D0%B0%D0%BD%D0%B4%D1%8B%D1%80%D0%BD%D1%8B%D0%B5_%D0%BB%D0%B5%D0%BF%D0%B5%D1%88%D0%BA%D0%B8_%282%29.jpg"],
      ["Kurut", "10 to 20 som", "one salty ball of dried yoghurt", "Kyrgyzstan Guides, October 2026", KGUIDES + "kyrgyzstan-souvenirs-guide"],
      ["Boorsok", "From 180 som", "a kilo of small fried bread", "Mostly Mountain, price from March 2025", "https://mostlymountain.com/kyrgyz-food"],
      ["Honey", "600 to 900 som", "a kilo of white honey from Toktogul", "Kyrgyzstan Guides, October 2026", KGUIDES + "kyrgyzstan-souvenirs-guide"],
      ["Horse meat", "855 som", "a kilo, the average in November 2026", "Mostly Mountain", "https://mostlymountain.com/kyrgyz-food"],
      ["Chuchuk", "About 1,000 som", "a kilo of horse sausage", "Mostly Mountain, price from March 2025", "https://mostlymountain.com/kyrgyz-food"] ],
    differ: [{ part: "open", about: "The exact hours.", says: [{ text: "9:00 to 17:00, Tuesday to Sunday.", by: "Central Asia Guide", link: CAG }, { text: "8:00 to 18:00, Tuesday to Sunday.", by: "Kyrgyz Seasons, October 2026", link: "https://kyrgyzseasons.com/en/osh-bazaar" }], so: "Come in the morning, after 9:00, and you're right with both. They agree about Monday." }],
    ways: [
      { how: "On foot from Ala-Too Square", text: "About 3 km west, straight on along Chuy Avenue. Flat all the way.", time: "30 to 40 minutes", cost: "Free" },
      { how: "Taxi", text: "Order it with Yandex Go, so you see the price first. There's often a traffic jam around the bazaar.", time: "Short, but longer in a traffic jam", cost: "300 to 600 som", on: "trips up to 10 km, Reporter.kg, October 2026" },
      { how: "City bus or minibus", text: "Several bus routes to the bazaar changed in September and on 22 December 2026, so older guides have the wrong numbers. Look the route up in the 2GIS app on the day.", time: "Depends on the route", cost: "17 som on the bus, 20 som in a minibus", on: "no cash on the bus, only cash in the minibus" } ],
    say: [["Osh Bazaar, in Russian", "Ошский рынок"], ["Kyyal, the part with souvenirs", "Кыял"]],
    spots: [[42.87514, 74.56981, "Osh Bazaar", "bottom", 1], [42.87691, 74.56956, "Kyyal, souvenirs", "top"], [42.87572, 74.56759, "Bereket hall", "left"]],
    later: [42.9195, 74.5047, "New Osh Bazaar", "left"],
    reels: ["lyjUdYnMTm8", "MJeDnrGuygk"], watch: "In the second one the bazaar comes near the end.",
    sources: [
      { by: "Central Asia Guide", link: CAG, for: "Opening hours, what is sold where, and the other bazaars, December 2026" },
      { by: "24.kg", link: "https://24.kg/article/oshskij-rynok-v-bishkeke-planiruyut-perenesti-vesnoj-2027-goda", for: "The move in March or April 2027, 26 October 2026" },
      { by: "Economist.kg", link: "https://economist.kg/biznes/2026/10/30/novyy-oshskiy-rynok", for: "The building work at the new place, 30 October 2026" },
      { by: "Kabar", link: "https://ru.kabar.kg/news/novyj-oshskij-rynok-otkroyut-vesnoj-2027-goda", for: "The new bazaar opens in spring 2027" },
      { by: "Kyrgyzstan Guides", link: KGUIDES + "bargaining-kyrgyzstan", for: "How to bargain, October 2026" },
      { by: "Avtoprokat", link: "https://avtoprokat.kg/guide/en/what-to-buy-kg.html", for: "More souvenir prices, December 2026" },
      { by: "UK travel advice", link: UKSAFE, for: "Pickpockets" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/559393_ogranicheniia_na_plastik_s_1_ianvaria_2027_goda:_kak_bydyt_proveriat_pakety_i_kogo_oshtrafyut.html", for: "The rule about plastic bags" },
      { by: "OpenStreetMap", link: "https://www.openstreetmap.org/copyright", for: "The points on the map" } ],
    unknown: ["The day the bazaar moves. The president said March or April 2027, and earlier dates passed.", "Which city buses will go to the new bazaar. We found no routes yet.", "If every seller moves along, or if some stay near the old place."]
  },

  "ala-too-square": {
    place: "bishkek", name: "Ala-Too Square", kind: "A square in Bishkek", lat: 42.87606, lon: 74.60367, img: "J2fB3L0Tm7A",
    title: "Ala-Too Square in Bishkek: changing of the guard, fountains and museum",
    about: "When the guards change at the big flag on Ala-Too Square, what is new since the square was rebuilt in 2024, what the history museum costs, and the winter fair.",
    lead: "The main square of Bishkek. Guards under a 100-metre flag, a new Manas on his horse, fountains and the history museum.",
    card: "The guards, the fountains, the new Manas statue and the history museum. Free and always open.",
    go: ["guard", "See when the guards change"],
    pic: sightPic("8/8b", TAG + "1787898409141.jpg", "Manas on his horse, on a tall white stone base on Ala-Too Square", "Big beñat buru", "CC BY-SA 4.0", "August 2026", 32),
    glance: [["Open", "Day and night", "it's a public square"], ["Price", "Free", "only the museum has a ticket"], ["Guard change", "Every hour", "on the hour, for about 5 minutes"], ["Best time", "Early evening", "the fountains are lit in the warm months"]],
    now: guardNow,
    parts: [["guard", "The guards", "When do the guards change?"], ["see", "What to see", "What to see on the square"], ["new", "New since 2024", "Older guides are wrong about this"], ["museum", "The museum", "The history museum"], ["winter", "Winter fair", "The fair and the ice rink in winter"], ["go", "Getting there", "How do you get there?"], ["know", "Good to know", "Good to know"], ["reels", "Reels", "See what it looks like"]],
    guard: sightPic("5/54", "Changing_of_the_guard_Ala-Too_Square%2C_Bishkek%2C_Kyrgyzstan.jpg", "Two guards in blue uniforms with white gloves and rifles on Ala-Too Square", "Petar Milošević", "CC BY-SA 4.0", "September 2025", 30),
    see: [
      { name: "The flag", text: "The pole is 100 metres high. Two guards stand below it, each in a glass booth.", pic: sightPic("6/65", TAG + "1787898409358.jpg", "The red flag of Kyrgyzstan on a very tall pole", "Big beñat buru", "CC BY-SA 4.0", "August 2026", 22) },
      { name: "The fountains", text: "New since 2024. There are five waterfalls, and some jets reach 21 metres. In the evening they're lit.", pic: sightPic("5/55", "%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%2C_%D0%B4%D0%B5%D0%BD%D1%8C_%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_02.jpg", "Lit fountains on the square at night, with a concert behind them", "Екатерина Борисова", "CC BY-SA 4.0", "April 2025", 70) },
      { name: "The history museum", text: "The white cube behind Manas. 200 som, closed on Mondays.", pic: sightPic("7/7d", "Bishkek_-_55489251193.jpg", "The National History Museum, a big white cube", "xiquinhosilva", "CC BY 4.0", "April 2025") },
      { name: "Lenin", text: "He stood in the middle of the square until 2003. Now he's behind the museum.", pic: sightPic("c/c8", TAG + "1787898408598.jpg", "The statue of Lenin behind the history museum", "Big beñat buru", "CC BY-SA 4.0", "August 2026", 30) },
      { name: "The White House", text: "West of the square. In March 2005 crowds stormed it, and the first president fled the country.", pic: sightPic("2/24", "Bishkek_-_55488156057.jpg", "The White House in Bishkek with fountains in front", "xiquinhosilva", "CC BY 4.0", "April 2025") },
      { name: "A Soviet police car", text: "A yellow Lada from the old militia, parked beside the square.", pic: sightPic("9/90", "%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%2C_%D0%92%D0%90%D0%97-2101_%D0%BC%D0%B8%D0%BB%D0%B8%D1%86%D0%B8%D0%B8_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%90%D0%BB%D0%B0-%D0%A2%D0%BE%D0%BE.jpg", "An old yellow police car beside the square in the evening", "Nikolai Bulykin", "CC BY-SA 4.0", "April 2025") } ],
    fresh: [ // what an older guide says, and how it is now
      ["The flagpole", "45 metres", "100 metres, since August 2024", "Avtoprokat", "https://avtoprokat.kg/guide/ru/ala-too-square.html"],
      ["The Manas statue", "The one from 2011, 17 metres", "A new one of 33 metres, since July 2025", "For.kg", "https://for.kg/news-929760-ru.html"],
      ["The fountains", "The old ones", "New ones, since September 2024", "Kaktus.media", "https://oper.kaktus.media/doc/509755_v_merii_rasskazali_chto_bylo_obnovleno_na_ploshadi_ala_too_v_hode_rekonstrykcii.html"] ],
    museum: [["Adults", "200 som"], ["Students and pensioners", "190 som"], ["Schoolchildren", "110 som"], ["Adults, with a guide", "550 som"]],
    differ: [
      { part: "guard", about: "How often in winter.", says: [{ text: "Every hour. The soldiers told this to a reporter in July 2026.", by: "Day.kg", link: "https://day.kg/exclusive/75876-u-glavnogo-flaga-kyrgyzstana-odin-den-s-pochetnym-karaulom-nacgvardii.html" }, { text: "Every two hours in winter, from a visit in 2023.", by: "Zoe Goes Places", link: "https://zoegoesplaces.com/ala-too-square-bishkek" }], so: "In winter, go to an even hour like 12:00 or 14:00 and don't worry if nothing happens at 13:00." },
      { part: "museum", about: "The price.", says: [{ text: "200 som for an adult.", by: "The museum's own page", link: "https://historymuseum.kg/" }, { text: "About 400 som.", by: "Kyrgyzstan Guides", link: KGUIDES + "things-to-do-in-bishkek/" }], so: "We go with the museum. Bring 400 som, then you're fine either way." } ],
    ways: [
      { how: "On foot", text: "Erkindik Boulevard, Oak Park and the opera are a short walk to the east.", time: "Depends on where you stay", cost: "Free" },
      { how: "City bus", text: "The stop south of the square has the same name, Ala-Too Square. Look up your route in the 2GIS app.", time: "Depends on the route", cost: "17 som", on: "card or QR, no cash, October 2026" },
      { how: "Taxi", text: "Order it with Yandex Go, so you see the price first. On big holidays the streets around the square can be closed for cars.", time: "Depends on the traffic", cost: "300 to 600 som", on: "trips up to 10 km, Reporter.kg, October 2026" } ],
    say: [["Ala-Too Square, in Russian", "Площадь Ала-Тоо"]],
    spots: [[42.87658, 74.60323, "Flag and guards", "left", 1], [42.87669, 74.60374, "Manas", "right"], [42.87772, 74.60383, "History museum", "right"], [42.87856, 74.60391, "Lenin", "top"], [42.87541, 74.60363, "Fountains", "right"], [42.87729, 74.60015, "White House", "top"], [42.87766, 74.60706, "Oak Park", "bottom"], [42.87459, 74.60355, "Bus stop", "bottom"]],
    reels: ["J2fB3L0Tm7A", "yF3zzuZouT8"], watch: "One shows the New Year tree, the other the flag and the city from above.",
    sources: [
      { by: "Day.kg", link: "https://day.kg/exclusive/75876-u-glavnogo-flaga-kyrgyzstana-odin-den-s-pochetnym-karaulom-nacgvardii.html", for: "A day with the guards, 29 July 2026" },
      { by: "National History Museum", link: "https://historymuseum.kg/", for: "Tickets and opening hours" },
      { by: "Kaktus.media", link: "https://oper.kaktus.media/doc/509755_v_merii_rasskazali_chto_bylo_obnovleno_na_ploshadi_ala_too_v_hode_rekonstrykcii.html", for: "What changed in the rebuild, September 2024" },
      { by: "Sputnik", link: "https://ru.sputnik.kg/20250728/bishkek-pamyatnik-manas-video-1095565820.html", for: "The new Manas statue, July 2025" },
      { by: "City hall of Bishkek", link: "https://bishkek.gov.kg/ru/post/35124", for: "The winter fair, December 2026" },
      { by: "Kggo.kg", link: "https://kggo.kg/novosti/novogodnaa-armarka-severnoe-sianie-i-katok-otkrylis-na-plozadi-ala-too-v-biskeke", for: "The ice rink, December 2026" },
      { by: "Kyrgyzstan Guides", link: KGUIDES + "things-to-do-in-bishkek/", for: "Where to stand for the guard change" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Ala-Too_Square", for: "The history of the square" },
      { by: "UK travel advice", link: UKSAFE, for: "Crowds, photos and your passport" },
      { by: "OpenStreetMap", link: "https://www.openstreetmap.org/copyright", for: "The points on the map" } ],
    unknown: ["The first and the last guard change of the day. Older guides say from 7:00 or 9:00 until 18:00.", "How long the winter fair and the ice rink stay open, and what skating costs.", "On which dates the fountains start and stop."]
  }
};

const sightOn = k => !!k && Object.hasOwn(SIGHTS, k);
const sightLink = k => `${LIVE}sights/${k}/`;
const sightTo = k => `href="${WEB ? `sights/${k}/` : `#sight-${k}`}" data-sight="${k}"`;
const sightImg = (p, w, lazy = true) => `<img src="${p.src(w)}" alt="${esc(p.alt)}" style="object-position:50% ${p.y}%"${lazy ? ' loading="lazy"' : ""}>`;
// The blocks that lead here, on the page of the city and at the end of the other sight
const sightCards = (place, not = "") => { const l = Object.keys(SIGHTS).filter(k => SIGHTS[k].place === place && k !== not); return l.length ? `<div class="sight-cards">${l.map(k => `<a class="ride-card" ${sightTo(k)}><img src="${SIGHTS[k].pic.src(330)}" alt="" loading="lazy" style="object-position:50% ${SIGHTS[k].pic.y}%"><span><strong>${whole(SIGHTS[k].name)}</strong><span>${esc(SIGHTS[k].card)}</span></span></a>`).join("")}</div>` : ""; };

/* The line that knows what time it is in Bishkek. The file itself has no such line, the page adds it when it opens */
const bishkekNow = () => { const d = new Date(Date.now() + 6 * 36e5), day = d.toISOString().slice(0, 10), off = HOLIDAYS.find(([a, b]) => day >= a && day <= b); return { h: d.getUTCHours(), min: d.getUTCMinutes(), week: d.getUTCDay(), month: d.getUTCMonth() + 1, off: off && off[2], text: d.toISOString().slice(11, 16).replace(/^0/, "") }; };
function bazaarNow({ h, week, off, text }) { // [open or not, the big words, the small ones]
  const next = week === 0 ? "on Tuesday" : "tomorrow", day = off ? " It's a holiday period, so some stalls may stay closed." : "";
  if (week === 1) return [false, "Closed today", `It's Monday, ${text} in Bishkek. It normally opens again tomorrow at about 9:00.`];
  if (h < 9) return [false, "Opens at about 9:00", `It's ${text} in Bishkek.${day}`];
  if (h < 17) return [true, "Normally open now", `It's ${text} in Bishkek. Most stalls close at about 17:00.${day}`];
  return [false, "Closed now", `It's ${text} in Bishkek. It normally opens again ${next} at about 9:00.${day}`];
}
function guardNow({ h, min, month: m, text }) {
  if (h < 8 || h >= 18) return [false, h < 8 ? "The guards start in the morning" : "No more changes today", `It's ${text} in Bishkek. Come between about 9:00 and 18:00.`];
  const left = 60 - min, cold = [12, 1, 2].includes(m) && h % 2 === 0; // in winter the odd hours are not sure
  return [true, `Next change at ${h + 1}:00`, `It's ${text} in Bishkek, so that's in ${left === 1 ? "1 minute" : left + " minutes"}. ${cold ? `In winter they may skip it and change at ${h + 2}:00.` : "Be there ten minutes early."}`];
}
const sightClock = { timer: 0 };
function paintSightNow() {
  const el = $("#sight-now"); if (!sightOn(state.sight) || !el) return clearInterval(sightClock.timer);
  const [on, big, small] = SIGHTS[state.sight].now(bishkekNow()), html = `<strong>${esc(big)}</strong><span>${esc(small)}</span>`;
  el.hidden = false; el.classList.toggle("on", on); if (el.was !== html) { el.was = html; el.innerHTML = html; }
}

/* The parts */
const sightList = l => `<ul class="know">${l.map(t => `<li>${money(esc(t))}</li>`).join("")}</ul>`;
const sightGrid = (l, kind) => `<ul class="sight-grid ${kind}">${l.map(x => `<li><div class="pic">${sightImg(x.pic, 500)}</div><div><strong>${esc(x.name)}</strong>${x.cost ? `<b>${money(esc(x.cost))}</b>` : ""}<p>${money(esc(x.text))}</p>${x.link ? `<small>${out(x.link, esc(x.by))}</small>` : ""}</div></li>`).join("")}</ul>`;
const SIGHT_PART = {
  buy: s => `${sightGrid(s.buy, "four")}<h3>To eat, or to take along</h3><ul class="finds sight-food">${s.food.map(([name, cost, note, by, link]) => `<li><div><strong>${esc(name)}</strong><b>${money(esc(cost))}</b></div><p>${esc(note)}</p><small>${out(link, esc(by))}</small></li>`).join("")}</ul>
    <h3>Where to find what</h3><p>Press a part to see it on the map. In between there are also Korean salads, bread, camping gear and hundreds of small stalls.</p>${bazaarPlan("osh")}<p class="ride-after">Which part sells what comes from ${out(SXO_BZR, "Sxodim")}, April 2023. Looking for clothes or phones? <a ${bazaarsTo()}>See all the bazaars of Bishkek, with a map of Dordoi</a></p>`,
  open: s => `<ul class="sight-week" aria-hidden="true">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => `<li class="${i ? "ok" : ""}">${d}</li>`).join("")}</ul><p class="lead">Tuesday to Sunday, about 9:00 to 17:00. On Mondays most rows are closed for cleaning.</p>${spotDiffer(s, "open")}
    <h3>Only in Bishkek on a Monday?</h3><p>Go to Dordoi, which is open every day from about 8:00 to 18:00. It's a huge market of stacked shipping containers, 20 to 30 minutes by taxi, and it has more clothes than food. <small class="by">${out(CAG, "Central Asia Guide")}</small></p>`,
  move: () => `<p class="lead">In October 2026 the president said the bazaar moves in March or April 2027. Until then you find it at the old place.</p><dl class="sight-two"><div><dt>Now</dt><dd>West of the centre</dd><dd>About 3 km from Ala-Too Square. A park comes here later.</dd></div><div><dt>From spring 2027</dt><dd>The north-west edge of the city</dd><dd>On the road to Manas airport, next to the new bus station. About 7 km from the old one in a straight line.</dd></div></dl>
    <p>The main buildings were finished in October, and people were still working on the roads and pipes. The date has moved more than once, so look at the news if you come in March or later.</p><p>The souvenir part, Kyyal, moves too.</p><button class="go second" data-sightmap="new">See both on the map</button>`,
  guard: s => `<div class="sight-guard"><div class="pic">${sightImg(s.guard, 500)}</div><div><p class="lead">Every hour, on the hour. It takes about five minutes and costs nothing.</p>${sightList(["Come ten minutes before the hour and stand on the side of the flagpole. In summer many people come to watch.", "Each soldier stands still for an hour, then the next one takes over.", "Everybody films it, so you can too."])}</div></div>${spotDiffer(s, "guard")}`,
  see: s => sightGrid(s.see, "three"),
  new: s => `<p class="lead">The square was rebuilt in 2024, and the statue was changed in 2025. Many guides still show the old one.</p><div class="ride-table" tabindex="0" role="region" aria-label="What changed on the square"><table class="sight-fresh"><thead><tr><th scope="col"></th><th scope="col">In older guides</th><th scope="col">Now</th></tr></thead><tbody>${s.fresh.map(([what, was, now, by, link]) => `<tr><th scope="row">${esc(what)}</th><td>${esc(was)}</td><td><strong>${esc(now)}</strong><small>${out(link, esc(by))}</small></td></tr>`).join("")}</tbody></table></div>
    <h3>Who stood in the middle</h3><p>The square was made in 1984 as Lenin Square. Lenin stood here until 2003, then the figure of a woman called Erkindik, which means freedom. Manas, the hero of the Kyrgyz epic, came in 2011. The big protests of 2005 and 2010 were on this square too.</p>`,
  museum: s => `<div class="sum"><h3>Tickets</h3><dl>${s.museum.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${money(esc(b))}</dd></div>`).join("")}</dl></div><p class="ride-after">Tuesday to Sunday, 9:00 to 18:00, with tickets until 17:30. Closed on Mondays, and on one cleaning day in the last week of each month.</p><p>Count 60 to 90 minutes. Look up on the top floor: the Soviet ceiling paintings are still there. The ticket desk is on <a class="whole" href="tel:+996312626105">0312 62 61 05</a>.</p>${spotDiffer(s, "museum")}`,
  winter: () => `<p class="lead">In December 2026 a winter fair opened on the square, called Northern Lights. There's an ice rink, food stalls, workshops and a New Year tree of more than 30 metres.</p><p>The rink opened on 18 December. We found no end date, no opening hours and no price for skating, so ask there.</p><p>On 31 December there's a concert. The streets around the square close for cars that day.</p>`,
  go: s => `${spotWays({ ways: s.ways })}<h3>Show this to a driver</h3><dl class="sight-say">${s.say.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd lang="ru">${esc(b)}</dd></div>`).join("")}</dl><h3>On the map</h3>${s.later ? `<div class="ride-pick sight-pick"><div><button data-sightmap="now" aria-pressed="true">The bazaar now</button><button data-sightmap="new" aria-pressed="false">The new one too</button></div></div>` : ""}<div class="spot-map" id="spot-map" role="region" aria-label="Map of ${esc(s.name)}"></div><p class="map-links">${out(directions(s.lat, s.lon), "Open in Google Maps")}</p>`,
  know: (s, k) => k === "osh-bazaar" ? sightList([
      "You can bargain for souvenirs. Offer 60 to 70% of the first price, and expect to pay 75 to 85% of it. Stay friendly, because people here don't like hard haggling.",
      "Food has more or less fixed prices, often on a cardboard sign.",
      "Watch your bag. The UK travel advice names Osh Bazaar as a place where pickpockets look for tourists. Keep your phone and passport in an inside pocket.",
      "Bring your own bag. Since 1 January 2027, shops and stalls may no longer give out normal plastic bags.",
      "Ask before you take a photo of somebody up close.",
      "No time to bargain? The TSUM shopping centre has souvenirs on the 4th floor, 20 to 40% dearer with fixed prices." ])
    : sightList([
      "There's little shade. In summer, come early or in the evening.",
      "On 21 March (Nooruz) and 31 August (Independence Day) there are big celebrations here, and the streets around can be closed.",
      "Protests in Bishkek often happen here too. If you see a crowd that isn't a party, go somewhere else.",
      "The guards and the statues are fine to photograph. Kyrgyzstan doesn't allow photos of military or security sites, so leave those out.",
      "Police may ask for your passport. Carry it, or a copy a notary has signed." ]),
  reels: s => `<p class="lead">Tap one to play it. ${esc(s.watch)}</p><ul class="spot-reels">${s.reels.map(id => WATCH.find(r => r.id === id)).filter(Boolean).map(spotCard).join("")}</ul>`
};
const sightPics = s => [s.pic, ...(s.guard ? [s.guard] : []), ...[...(s.buy || []), ...(s.see || [])].map(x => x.pic)];
function sightView(k) {
  const s = SIGHTS[k], part = (name, title, html) => `<section class="spot-part" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`;
  return `<div class="bar-top"><a class="back" ${spotTo(s.place)}>← All about ${esc(WHERE[s.place].name)}</a></div>
    <section class="band ride-top sight-top" style="--c:${hue(s.place)}"><div class="band-pic"><div class="full">${sightImg(s.pic, 1280, false)}</div></div><div class="band-text"><h1 tabindex="-1">${whole(s.name)}</h1><p>${esc(s.lead)}</p><p class="sight-now" id="sight-now" hidden></p><button class="go" data-spotgo="${s.go[0]}">${esc(s.go[1])}</button></div></section>
    <article class="spot sight">
    <dl class="glance">${s.glance.map(([a, b, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}<small>${esc(c)}</small></dd></div>`).join("")}</dl>
    <nav class="jump" aria-label="Parts of this page">${s.parts.map(([to, text]) => `<button data-spotgo="${to}">${esc(text)}</button>`).join("")}</nav>
    ${s.parts.map(([to, , title]) => part(to, esc(title), SIGHT_PART[to](s, k))).join("")}
    ${part("next", "Keep it for later", `${saveBox()}<button class="go second" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p>${sightCards(s.place, k)}`)}
    ${part("from", "Where this comes from", `<p>We read these pages on ${READ_SIGHT}. Prices change, so take them as a guide.</p><ul class="sources">${s.sources.map(x => `<li>${out(x.link, esc(x.by))}<span>${esc(x.for)}</span></li>`).join("")}</ul>
      <details class="rest"><summary>Who made the photos</summary><ul class="know credit">${sightPics(s).map(p => `<li>${out(p.page, esc(p.alt))}, ${esc(p.on)}, by ${esc(p.by)}, ${out(licencePage(p.lic), p.lic)}, cropped to fit</li>`).join("")}</ul></details><h3>What we don't know</h3>${sightList(s.unknown)}`)}
  </article>`;
}

/* Opening it, and what moves on it */
function openSight(k) {
  if (!sightOn(k)) return;
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: null, ride: null, sight: k });
  setHash("sight-" + k); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function mountSight(k) {
  clearInterval(sightClock.timer); paintSightNow(); sightClock.timer = setInterval(paintSightNow, 20000);
  const s = SIGHTS[k], el = $("#spot-map"); if (!el) return; if (!window.L) return el.remove();
  const m = spot.map = L.map(el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .25, maxZoom: 18, dragging: !phone.matches, touchZoom: !phone.matches, scrollWheelZoom: false, doubleClickZoom: !phone.matches });
  L.control.attribution({ prefix: false }).addTo(m); layer("city").addTo(m); el.classList.add("streets");
  sightFit("now"); const kept = [];
  [...s.spots, ...(s.later ? [s.later] : [])].forEach(([lat, lon, name, side, main]) => {
    const size = main ? 24 : 16, off = size / 2 + 2, pin = L.marker([lat, lon], { alt: name, keyboard: false, zIndexOffset: main ? 1000 : 0, icon: L.divIcon({ className: main ? "pin live-pin" : "pin small-pin", iconSize: [size, size] }) }).addTo(m);
    const say = (stay, to, x, y) => pin.bindTooltip(esc(name), { permanent: stay, direction: to, offset: [x, y], className: main ? "pin-label on" : "pin-label" });
    say(true, side, side === "left" ? -off : side === "right" ? off : 0, side === "top" ? -off : side === "bottom" ? off : 0);
    const b = pin.getTooltip().getElement().getBoundingClientRect(); if (kept.some(k => k.left < b.right && b.left < k.right && k.top < b.bottom && b.top < k.bottom)) { pin.unbindTooltip(); say(false, "top", 0, -off); } else kept.push(b); // names don't cover each other
  });
}
function sightFit(what) { // the sight itself, or the old and the new place together
  const s = SIGHTS[state.sight], far = what === "new" && s.later, small = phone.matches;
  spot.map?.fitBounds((far ? [s.spots[0], s.later] : s.spots).map(p => [p[0], p[1]]), { animate: false, maxZoom: 17, paddingTopLeft: [far ? 156 : small ? 84 : 110, 46], paddingBottomRight: [small ? 84 : 120, 46] });
  document.querySelectorAll(".sight-pick button").forEach(b => b.setAttribute("aria-pressed", b.dataset.sightmap === what));
  const all = s.spots.length; document.querySelectorAll("#spot-map .pin-label:not(.on)").forEach((t, i) => { if (s.later) t.classList.toggle("far", !!far && i < all - 1); }); // from far away the names at the old place would lie on top of each other
}
// Returns true when the click belonged to one of these pages
function sightClick(d) {
  if (!d.sightmap) return false;
  sightFit(d.sightmap); if (!document.activeElement?.closest(".sight-pick")) $("#spot-map").scrollIntoView({ behavior: "instant", block: "center" });
  return true;
}
document.addEventListener("click", e => {
  const a = e.target.closest?.("a[data-sight]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openSight(a.dataset.sight);
});
