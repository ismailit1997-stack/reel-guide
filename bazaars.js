// The page "The bazaars of Bishkek". Its address is guide/bishkek-bazaars/ and make-pages.mjs writes it, so run that again after a change.
// The drawings of Osh Bazaar and Dordoi come from bazaar-maps.js. What is sold in which part comes from two guides of Sxodim from 2023, the newest we found.
// Osh Bazaar moves in March or April 2027. Look at BZR_LIST, BZR_NEW and BZR_ZONES.osh again then, and at bazaarNow() in sights.js.
const READ_BZR = "2 January 2027", BZR_PAGE = "bishkek-bazaars";
const BZR_TITLE = "Bazaars in Bishkek: maps of Osh Bazaar and Dordoi, and where to find what";
const BZR_ABOUT = "Seven markets in Bishkek compared, with the days they're closed. Two maps show which part of Osh Bazaar and Dordoi sells what, from felt hats to phones. With everything that moved in 2026.";
const SXO_BZR = "https://sxodim.com/bishkek/article/nastoyashchiy-vostochnyy-kolorit-gid-po-oshskomu-bazaru", SXD_BZR = "https://sxodim.com/bishkek/article/gid-po-rynku-dordoy-vse-proshche-chem-kazhetsya", FLEA_BZR = "https://kaktus.media/doc/535378_ludi_ne_znaut_gde_my._prodavcy_bloshinogo_rynka_o_novom_meste.html";
const MAD_BZR = "https://24.kg/a/1032464", MOVE_BZR = "https://24.kg/en/article/bishkeks-osh-market-planned-to-be-relocated-in-spring-2027", BUS_BZR = "https://economist.kg/transport/2026/12/22/rabotniki-dordoia-i-zhiteli-iuzhnykh-mikroraionov-bishkeka-pozhalovalis-na-razdelenie-marshruta-226/", VISIT_BZR = "https://visitkyrgyzstan.org/bazaars-kyrgyzstan", ORTO_BZR = "https://kaktus.media/doc/539048_kak_vygliadit_orto_sayskiy_rynok_seychas._videoreportaj.html", TAXI_BZR = "https://reporter.kg/ru/transport-bishkeka-na-chem-segodnya-mozhno-ezdit-v-stolitse-kyrgyzstana/";
const inCag = ["Central Asia Guide", CAG], inSxo = ["Sxodim, April 2023", SXO_BZR], inSxd = ["Sxodim, February 2023", SXD_BZR];
const BZR_PIC = sightPic("3/3e", "Market_in_Bishkek.jpg", "A woman sells tomatoes, cucumbers, garlic and pickles at a market in Bishkek", "Neiljs", "CC BY 2.0", "May 2009", 45);
const BZR_PICS = [
  { name: "Inside Dordoi", text: "The blue walls are shipping containers. The sign says aisle 15, container 1504.", pic: sightPic("b/be", "Inside_of_the_dordoy.jpg", "A long covered aisle in Dordoi between blue shipping containers, with big signs hanging from the roof", "Dzum Visken", "CC BY 4.0", "February 2024", 35) },
  { name: "Make way for the carts", text: "Porters push goods through the aisles and shout when they're behind you.", pic: sightPic("a/a7", "E7931-Dordoy-handcartr.jpg", "Porters with loaded hand carts under a roof between stacked containers", "Vmenkov", "CC BY-SA 3.0", "September 2007") },
  { name: "Shoes, shoes, shoes", text: "Rubber shoes that people wear over their boots, next to slippers.", pic: sightPic("6/68", "E7925-Dordoy-Bazaar-galoshes.jpg", "Piles of shiny black rubber shoes and colourful slippers at Dordoi", "Vmenkov", "CC BY-SA 3.0", "September 2007") }
];

// The seven markets: lat, lon, side of the name on the map, [days open 0 = Sunday, from, to] when a source gives the hours
const BZR_LIST = [
  { id: "osh", name: "Osh Bazaar", ru: "Ошский рынок", lat: 42.87514, lon: 74.56981, side: "top", hours: [[2, 3, 4, 5, 6, 0], 9, 17], what: "Go here first", text: "Dried fruit, spices, bread, kurut and felt souvenirs, 3 km west of Ala-Too Square.", open: "Tuesday to Sunday, about 9:00 to 17:00", go: "30 to 40 minutes on foot from the square, or a short taxi ride", by: inCag, more: () => `<a ${sightTo("osh-bazaar")}>Prices and how to get there</a>` },
  { id: "dordoi", name: "Dordoi", ru: "Рынок Дордой", lat: 42.93839, lon: 74.6185, side: "right", hours: [[0, 1, 2, 3, 4, 5, 6], 8, 18], what: "The biggest", text: "A town of stacked shipping containers, more than a kilometre long. Clothes, shoes, phones and everything for a house. It opened in 1991, and around 70,000 people work here.", open: "Every day, about 8:00 to 18:00", go: "20 to 30 minutes by taxi, on the north-east edge of the city", by: inCag },
  { id: "akemir", name: "Ak Emir", ru: "Рынок Ак-Эмир", lat: 42.86913, lon: 74.61485, side: "bottom", hours: [[2, 3, 4, 5, 6, 0], 8, 21], what: "Small, neat and dear", text: "A covered food market in the centre with the best fruit, smoked fish, nuts and ready salads. Probably the most expensive one.", open: "Tuesday to Sunday, about 8:00 to 21:00", go: "On the corner of Moskovskaya and Shopokov Street", by: inCag },
  { id: "alamedin", name: "Alamedin", ru: "Аламединский рынок", lat: 42.8869, lon: 74.63783, side: "top", hours: [[2, 3, 4, 5, 6, 0], 7, 19], what: "Where people do their shopping", text: "Meat, vegetables and clothes without the tourists, and a bird market next door.", open: "Tuesday to Sunday, about 7:00 to 19:00", go: "On Jibek Jolu Avenue, in the east", by: inCag },
  { id: "ortosai", name: "Orto-Sai", ru: "Орто-Сайский рынок", lat: 42.83578, lon: 74.61841, side: "left", shut: 1, what: "The big one in the south", text: "Food, clothes and things for the house, cheaper than in the centre. Since the end of 2024 the city has tidied it up, with new asphalt and fewer street sellers.", open: "Closed on Mondays. We found no exact hours", go: "15 to 20 minutes by taxi from the centre", by: [...inCag, "Kaktus.media", ORTO_BZR] },
  { id: "alatoo", name: "Ala-Too market", ru: "Рынок Ала-Тоо", lat: 42.86979, lon: 74.64382, side: "right", what: "Cloth and curtains", text: "More than 1,500 stalls in new covered pavilions since November 2026. It takes over from the Madina market next to it.", open: "We found no opening hours", go: "On Shabdan Baatyr Street, in the east", by: inCag },
  { id: "flea", name: "The flea market", ru: "Барахолка на Шопена", lat: 42.82725, lon: 74.62284, side: "right", hours: [[6, 0], 7, 14], what: "Soviet pins and old books", text: "Medals, books, comics and cameras on blankets on the ground. Pins start at 10 som. When it rains, many sellers stay at home.", open: "Saturday and Sunday, about 7:00 to 14:00", go: "On the corner of Chopin and Yunusaliev Street, in the south", by: ["Kaktus.media, November 2025", FLEA_BZR, ...inCag] }
];

// The parts of the two big ones. kind colours them: food, wear, home, craft or mark. The shapes have the same names in bazaar-maps.js
const BZR_KINDS = { food: "Food", craft: "Souvenirs", wear: "Clothes and shoes", home: "House, phones and toys", mark: "To find your way" };
const BZR_ZONES = {
  osh: [
    ["kyyal", "craft", "Kyyal", "Souvenirs. Felt slippers and toys, shyrdak carpets, kalpak hats, embroidered clothes and leather. It's a building of its own, between Chuy Avenue and Kyiv Street."],
    ["rows", "food", "Fruit, nuts and kurut", "Four long rows with fruit, vegetables, walnuts, pistachios, dried apricots and raisins. The kurut has a row too: salty, spicy, smoked or sweet."],
    ["dairy", "food", "Milk and spices", "Milk, kefir, fresh cheese, sour cream and eggs in one hall. The spices and sauces are right beside it."],
    ["meat", "food", "Meat hall", "Mutton, beef, horse and even yak. At the far end there's pork, chicken, rabbit and home-made sausage."],
    ["wear", "wear", "Clothes and shoes", "Containers full of jackets, trousers, socks and trainers, behind the fruit."],
    ["bereket", "mark", "Bereket", "A long hall with blue arches, next to the river. Good to find your way back."]
  ],
  dordoi: [
    ["junhai", "home", "Junhai", "On your right when you come in from the south. Phone accessories, electronics, dishes, make-up, stationery, seeds, socks and some souvenirs."],
    ["asia", "home", "Dordoi Asia", "A shopping centre with phones, banks and jewellery. Seven rows of toys stand next to it."],
    ["muras", "wear", "Muras-Sport", "The heart of Dordoi, with numbered aisles. Clothes, and along the east side a long aisle only with shoes. See the list of aisles below."],
    ["china", "wear", "China", "Clothes for men and women, and a lot of slippers, belts and camouflage."],
    ["oberon", "home", "Oberon-Fort", "Flowers, soil and plant food in the warm months, and some shoes."],
    ["europe", "craft", "Europe", "Leather, fur, sheepskin coats, and national costumes and hats. Also brands and clothes from Turkey and Poland."],
    ["kerbens", "home", "Kerben South", "Curtains, which they sew to size while you're there. Cloth, dressing gowns and pyjamas from Uzbekistan, and two aisles of wholesale shoes."],
    ["alkanov", "wear", "Alkanov", "Almost only clothes that were made in Kyrgyzstan."],
    ["kerbenn", "wear", "Kerben North", "Underwear, and sports clothes made here. Between this part and Alkanov there's an aisle only with trousers."],
    ["north", "wear", "Dordoi North", "Jeans and other clothes, only in large amounts."],
    ["vostok", "wear", "Vostok", "Children's clothes, one piece or many."],
    ["aksuu", "wear", "Ak-Suu", "Clothes from Turkey, Thailand, China and South Korea. Jeans in aisles 5 to 7, only in large amounts."]
  ]
};
const BZR_AISLES = [["17", "Dishes and pans"], ["16", "Electronics, and machines for the house"], ["15 to 11", "Clothes, one piece at a time. Aisle 11 also has everything for sewing"], ["9 to 4", "Clothes made in Kyrgyzstan"], ["3 to −4", "Clothes in large amounts"]];
const BZR_FAR = [["Eurasia, across the road from Junhai", "Tools, taps, garden things, and saddles, bridles and whips for horses."], ["The carpets", "A few aisles of them, in every size."], ["Dordoi-AZS, a little west of Ak-Suu", "The cheapest clothes of all."], ["Car parts, at the very north", "Follow the central passage to the end. The containers are sorted by the make of the car."]];

// What somebody is looking for: [id, name, then for each place where it is: bazaar, part (or "" when it's not on a drawing), what to do]
const BZR_FIND = [
  ["gifts", "Souvenirs", ["osh", "kyyal", "Felt slippers, hats and carpets, all close together. This is the place for presents."], ["dordoi", "europe", "National costumes and hats."]],
  ["nuts", "Dried fruit and nuts", ["osh", "rows", "Everybody lets you taste. Look at the long rows in the middle."]],
  ["spice", "Spices", ["osh", "dairy", "Right beside the milk hall. Follow your nose."]],
  ["kurut", "Kurut", ["osh", "rows", "A whole row of salty yoghurt balls. Start with a mild one."]],
  ["clothes", "Clothes", ["dordoi", "muras", "Aisles 15 to 11 sell single pieces. In aisles 9 to 4 the clothes were made in Kyrgyzstan."], ["osh", "wear", "A smaller choice, but closer to the centre."]],
  ["shoes", "Shoes", ["dordoi", "muras", "An aisle of their own along the east side, with hundreds of containers."], ["osh", "wear", "Trainers and boots, between the clothes."]],
  ["kids", "Toys and children's clothes", ["dordoi", "asia", "Seven rows of toys next to the Dordoi Asia building, and prams too."], ["dordoi", "vostok", "Children's clothes."]],
  ["phone", "A charger or a phone", ["dordoi", "junhai", "Cables and accessories, far cheaper than in town."], ["dordoi", "asia", "Phones, inside the building."]],
  ["house", "Dishes", ["dordoi", "muras", "Aisle 17, at the south end."], ["dordoi", "junhai", "Here too, with other things for the kitchen."]],
  ["cloth", "Cloth and curtains", ["alatoo", "", "The new home of the cloth sellers."], ["dordoi", "kerbens", "They sew curtains to size while you're there."]],
  ["horse", "Things for a horse", ["dordoi", "", "Saddles, bridles and whips are in Eurasia, across the road from Junhai."]],
  ["old", "Soviet things", ["flea", "", "Pins, medals, books and cameras, on Saturday and Sunday morning."]]
];

// What changed, and what an older guide still says: [what, then, now, by, link, ...]
const BZR_NEW = [
  ["Osh Bazaar", "West of the centre, for good", "It moves in March or April 2027, to the road to Manas airport", "24.kg, October 2026", MOVE_BZR],
  ["Cloth and curtains", "The Madina market", "The Ala-Too market next to it. In November 2026 the curtain sellers didn't know yet when they have to go", "24.kg, November 2026", MAD_BZR],
  ["The flea market", "On the streets around Orto-Sai", "On the corner of Chopin and Yunusaliev Street, since the end of August 2025", "Kaktus.media, November 2025", FLEA_BZR],
  ["Bus 226 to Dordoi", "One bus from the south of the city", "Split into 226 and 26 on 21 December 2026, so from the south you have to change", "Economist.kg, December 2026", BUS_BZR]
];
const BZR_SAY = [["How much is this?", "Сколько стоит?", "skolko stoit"], ["Can you make it cheaper?", "Можно дешевле?", "mozhno deshevle"], ["Can I taste it?", "Можно попробовать?", "mozhno poprobovat"], ["Where is aisle 17?", "Где 17-й проход?", "gde semnadtsaty prokhod"]];

const bazaarsLink = () => `${LIVE}guide/${BZR_PAGE}/`;
const bazaarsTo = () => `href="${WEB ? `guide/${BZR_PAGE}/` : "#" + BZR_PAGE}" data-bazaarsto`;
document.addEventListener("click", e => { // the numbers on a drawing, and the links to this page, anywhere on the site
  const z = e.target.closest?.(".bz-draw [data-bzr]"); if (z) return bazaarLight(z.dataset.bzr);
  const a = e.target.closest?.("a[data-bazaarsto]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openBazaars();
});

/* The drawing of one bazaar with the list of its parts. Also on the page of Osh Bazaar (sights.js) */
const BZR_WORDS = { // names on the drawings: x, y, text, turned by how many degrees, kind
  osh: [[330, 42, "Chuy Avenue", 4], [545, 322, "Kyiv Street", 4], [862, 640, "Beishenalieva", -86], [560, 905, "Toktogul Street", 4], [160, 560, "Ala-Archa river", 52, "wet"], [784, 398, "Main entrance", 0, "door"]],
  dordoi: [[205, 903, "Kozhevennaya Street", 2], [812, 560, "Ibraimov Street", -78], [350, 30, "↑ Car parts", 0]]
};
const bzrExtra = { osh: `<circle class="bz-door" cx="826" cy="350" r="13"/>`, dordoi: `<path class="bz-pass" d="M379,1000L385,760 394,427 440,390 458,80"/>` };
function bazaarPlan(b) {
  const m = BAZAAR_MAPS[b], zones = BZR_ZONES[b], kinds = Object.keys(BZR_KINDS).filter(k => zones.some(z => z[1] === k)), top = b === "osh" ? 0 : -20, high = b === "osh" ? m.h : 1310;
  return `<div class="bz-plan" id="plan-${b}"><div class="bz-draw"><svg viewBox="0 ${top} 900 ${high - top}" aria-hidden="true"><path class="bz-block" d="${m.blocks}"/><path class="bz-lane" d="${m.lanes}"/><path class="bz-road" d="${m.roads}"/>${m.river ? `<path class="bz-river" d="${m.river}"/>` : ""}
    ${zones.map(([id, kind]) => `<path class="bz-zone" data-kind="${kind}" data-bzr="${b}:${id}" d="${m.zones[id][0]}"/>`).join("")}${bzrExtra[b]}
    ${BZR_WORDS[b].filter(w => w[2]).map(([x, y, t, turn, kind]) => `<text class="bz-word ${kind || ""}" x="${x}" y="${y}" transform="rotate(${turn} ${x} ${y})">${t}</text>`).join("")}
    ${zones.map(([id, kind], i) => `<g class="bz-no" data-kind="${kind}" data-bzr="${b}:${id}"><circle cx="${m.zones[id][1]}" cy="${m.zones[id][2]}" r="30"/><text x="${m.zones[id][1]}" y="${m.zones[id][2] + 12}">${i + 1}</text></g>`).join("")}</svg>
    <p class="credit">North is up. Map data ${out("https://www.openstreetmap.org/copyright", "© OpenStreetMap")}</p></div>
    <div><ul class="bz-kinds">${kinds.map(k => `<li data-kind="${k}">${BZR_KINDS[k]}</li>`).join("")}</ul><ol class="bz-parts">${zones.map(([id, kind, name, text], i) => `<li><button data-bzr="${b}:${id}" data-kind="${kind}" aria-pressed="false"><i>${i + 1}</i><span><strong>${esc(name)}</strong><span>${esc(text)}</span></span></button></li>`).join("")}</ol></div></div>`;
}
const bzrPick = { find: BZR_FIND[0][0], on: {} };
function bazaarFind() {
  const [, , ...spots] = BZR_FIND.find(f => f[0] === bzrPick.find);
  return `<ul class="bz-found">${spots.map(([b, z, text]) => { const zone = z && BZR_ZONES[b].findIndex(x => x[0] === z), market = BZR_LIST.find(x => x.id === b); return `<li><div><strong>${esc(market.name)}${z ? `, part ${zone + 1}: ${esc(BZR_ZONES[b][zone][2])}` : ""}</strong><p>${esc(text)}</p></div><button class="go second" ${z ? `data-bzrshow="${b}:${z}"` : `data-bzrto="${b}"`}>${z ? "Show it on the map" : "About this market"}</button></li>`; }).join("")}</ul>`;
}
function bazaarLight(key, go) { // lights up one part, on the drawing and in the list
  const [b] = key.split(":"); bzrPick.on[b] = bzrPick.on[b] === key && !go ? "" : key;
  document.querySelectorAll(`#plan-${b} [data-bzr]`).forEach(el => { const on = el.dataset.bzr === bzrPick.on[b]; el.classList.toggle("on", on); if (el.tagName === "BUTTON") el.setAttribute("aria-pressed", on); });
  $(`#plan-${b}`).classList.toggle("picked", !!bzrPick.on[b]);
}
const BZR_JUMP = [["which", "Which one?"], ["find", "Find something"], ["osh", "Map of Osh Bazaar"], ["dordoi", "Map of Dordoi"], ["new", "What moved"], ["tips", "How to shop"], ["where", "On the map"], ["reels", "On video"]];
function bazaarsView() {
  bzrPick.on = {};
  const part = (name, title, html) => `<section class="spot-part" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`, wide = (name, title, html) => part(name, title, html).replace(`class="spot-part"`, `class="spot-part wide"`);
  const pics = [["The big photo", BZR_PIC], ...BZR_PICS.map(p => [p.name, p.pic])];
  return `<div class="bar-top"><a class="back" ${spotTo("bishkek")}>← All about Bishkek</a></div>
    <section class="band ride-top bz-top" style="--c:${hue("bishkek")}"><div class="band-pic"><div class="full">${sightImg(BZR_PIC, 1280, false)}</div></div><div class="band-text"><h1 tabindex="-1">The bazaars of Bishkek</h1><p>Seven markets, and two of them are so big that you need a map. Here are both maps, with what you find where.</p><button class="go" data-spotgo="find">Find something</button></div></section>
    <article class="spot safe bazaars">
    <dl class="glance"><div><dt>Only time for one?</dt><dd>Osh Bazaar<small>food, spices and souvenirs</small></dd></div><div><dt>The biggest</dt><dd>Dordoi<small>more than a kilometre of containers</small></dd></div><div><dt>On Mondays</dt><dd>Most are closed<small>Dordoi stays open</small></dd></div><div><dt>Best time</dt><dd>The morning<small>many stalls pack up in the late afternoon</small></dd></div></dl>
    <nav class="jump" aria-label="Parts of this page">${BZR_JUMP.map(([to, text]) => `<button data-spotgo="${to}">${text}</button>`).join("")}</nav>
    ${part("which", "Which bazaar is for you?", `<ul class="bz-list">${BZR_LIST.map(b => `<li id="bazaar-${b.id}"><div><strong>${esc(b.name)}</strong><span lang="ru">${b.ru}</span><em data-bzrnow="${b.id}" hidden></em></div><div><p class="bz-what">${esc(b.what)}</p><p>${money(esc(b.text))}</p><dl><div><dt>Open</dt><dd>${esc(b.open)}</dd></div><div><dt>Where</dt><dd>${esc(b.go)}</dd></div></dl>${b.more ? `<p class="safe-more">${b.more()}</p>` : ""}${safeBy(b.by)}</div></li>`).join("")}</ul>`)}
    ${part("find", "What are you looking for?", `<div class="safe-chips" role="group" aria-label="What are you looking for?">${BZR_FIND.map(([id, name]) => `<button data-bzrfind="${id}" aria-pressed="${bzrPick.find === id}">${esc(name)}</button>`).join("")}</div><div id="bz-find" aria-live="polite">${bazaarFind()}</div>`)}
    ${wide("osh", "Osh Bazaar, part by part", `<p class="lead">There are no strict rows here. Someone may sell shoes across from the potatoes. But these six parts are easy to tell apart. Press one to see it on the map.</p>${bazaarPlan("osh")}
      <p class="ride-after">Come in from the corner of Kyiv and Beishenalieva Street. The meat hall is then on your right and the milk hall on your left. Around the bazaar, hundreds of small sellers stand on the street with socks, bags and fried dough.${safeBy(inSxo)}</p><p class="safe-more"><a ${sightTo("osh-bazaar")}>What things cost at Osh Bazaar, and how to get there</a></p>`)}
    ${wide("dordoi", "Dordoi, part by part", `<p class="lead">Every part has a name and sells its own kind of thing. The dotted line is the central passage. It runs from south to north through everything, so go back to it when you're lost.</p>${bazaarPlan("dordoi")}
      <div class="bz-two"><div><h3>The aisles of Muras-Sport</h3><p>The numbers are on signs above you. They get smaller as you walk north.</p><dl class="bz-aisles">${BZR_AISLES.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div><div><h3>Not on our map</h3><dl class="bz-aisles far">${BZR_FAR.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div></div>
      <ul class="know"><li>Hungry? Most of the cafés are on the south-east side of Muras-Sport, with manty, lagman, plov and shashlik. <a ${eatsTo()}>See what that is</a></li><li>Some parts only sell in large amounts. Those are marked in the list, so skip them if you want one pair of jeans.</li><li>Traders come very early in the morning. Late morning is fine if you just want to look.${safeBy(["Visit Kyrgyzstan (a private guide)", VISIT_BZR])}</li><li>A taxi trip of up to 10 km costs ${money("300 to 600 som")}. Order it in the Yandex Go app.${safeBy(["Reporter.kg, October 2026", TAXI_BZR])}</li></ul>${safeBy(inSxd)}
      <ul class="sight-grid three bz-pics">${BZR_PICS.map(p => `<li><div class="pic">${sightImg(p.pic, 500)}</div><div><strong>${esc(p.name)}</strong><p>${esc(p.text)}</p><small>${esc(p.pic.on)}</small></div></li>`).join("")}</ul>`)}
    ${part("new", "Older guides are wrong about this", `<div class="ride-table" tabindex="0" role="region" aria-label="What moved"><table class="sight-fresh"><thead><tr><th scope="col"></th><th scope="col">In older guides</th><th scope="col">Now</th></tr></thead><tbody>${BZR_NEW.map(([what, was, now, by, link]) => `<tr><th scope="row">${esc(what)}</th><td>${esc(was)}</td><td><strong>${esc(now)}</strong><small>${out(link, esc(by))}</small></td></tr>`).join("")}</tbody></table></div>`)}
    ${part("tips", "How to shop here", `<ul class="know"><li>Take small notes. Some stalls take a card or a QR code, many don't.</li><li>You can bargain for souvenirs, clothes and felt. Food has more or less fixed prices.</li><li>Taste dried fruit, nuts, honey and kurut before you buy. Nobody minds.</li><li>Keep your phone and money in a front pocket. Pickpockets like narrow aisles.</li><li>Ask before you photograph somebody up close.</li></ul>${safeBy(inCag)}
      <ul class="know"><li>Bring a bag. Since 1 January 2027 stalls may no longer give out normal plastic ones.${safeBy(["Kaktus.media", "https://kaktus.media/doc/559393_ogranicheniia_na_plastik_s_1_ianvaria_2027_goda:_kak_bydyt_proveriat_pakety_i_kogo_oshtrafyut.html"])}</li></ul>
      <h3>Four lines in Russian</h3><dl class="sight-say bz-say">${BZR_SAY.map(([en, ru, say]) => `<div><dt>${esc(en)}</dt><dd lang="ru">${ru}</dd><dd class="safe-sound">${say}</dd></div>`).join("")}</dl>`)}
    ${part("where", "All of them on the map", `<div class="spot-map" id="spot-map" role="region" aria-label="Map of Bishkek with the seven markets"></div><ul class="map-links bz-routes">${BZR_LIST.map(b => `<li>${out(directions(b.lat, b.lon), esc(b.name))}</li>`).join("")}</ul><p class="small">Press a name to open it in Google Maps.</p>`)}
    ${part("reels", "See it on video", `<p class="lead">Tap one to play it. In the second one the bazaar comes near the end.</p><ul class="spot-reels">${["lyjUdYnMTm8", "MJeDnrGuygk"].map(id => WATCH.find(r => r.id === id)).filter(Boolean).map(spotCard).join("")}</ul>`)}
    ${part("next", "Keep it for later", `<button class="go" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p>${sightCards("bishkek")}`)}
    ${part("from", "Where this comes from", `<p>We read these pages on ${READ_BZR}. We haven't walked through these markets with a list ourselves, and sellers change places.</p><ul class="sources">${[["Sxodim", SXO_BZR, "Which part of Osh Bazaar sells what, 18 April 2023, in Russian"], ["Sxodim", SXD_BZR, "The 15 parts of Dordoi, 28 February 2023, in Russian"], ["Central Asia Guide", CAG, "Opening hours, closed days and the other markets, 20 December 2026"], ["24.kg", MOVE_BZR, "The move of Osh Bazaar, 26 October 2026"], ["24.kg", MAD_BZR, "The end of Madina, 5 November 2026, in Russian"], ["Kaktus.media", FLEA_BZR, "The flea market and its new place, 16 November 2025, in Russian"], ["Kaktus.media", ORTO_BZR, "The repairs at Orto-Sai, in Russian"], ["Economist.kg", BUS_BZR, "Bus 226, 22 December 2026, in Russian"], ["Visit Kyrgyzstan (a private guide)", VISIT_BZR, "When traders come to Dordoi"], ["OpenStreetMap", "https://www.openstreetmap.org/copyright", "The shapes on both maps and the points, 2 January 2027"]].map(([by, link, what]) => `<li>${out(link, esc(by))}<span>${esc(what)}</span></li>`).join("")}</ul>
      <p class="small-note">The Russian lines are our own. Nobody from there has checked them yet.</p>
      <details class="credits"><summary>Who took the photos</summary><ul class="eat-credit">${pics.map(([what, p]) => `<li>${esc(what)}: ${out(p.page, esc(p.by))}, ${esc(p.lic)}, ${esc(p.on)}</li>`).join("")}</ul><p class="credit">All from Wikimedia Commons, cropped to fit.</p></details>
      <h3>What we don't know</h3><ul class="know"><li>If the parts are still the same today. The two guides to them are from 2023.</li><li>How the new Osh Bazaar will be laid out. We'll draw it when it opens.</li><li>What things cost at Dordoi. We found no list with a date on it.</li><li>Which bus goes from the centre to Dordoi since the change in December. Look it up in the 2GIS app on the day.</li></ul>`)}
  </article>`;
}

/* Opening it, and what moves on it */
function openBazaars() {
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: null, ride: null, sight: null, when: false, safe: false, eats: false, marks: false, bazaars: true });
  setHash(BZR_PAGE); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function bazaarsOpenNow() { // the file itself has no such line, because it depends on the time
  const now = bishkekNow();
  document.querySelectorAll("[data-bzrnow]").forEach(el => {
    const b = BZR_LIST.find(x => x.id === el.dataset.bzrnow), on = b.hours && b.hours[0].includes(now.week) && now.h >= b.hours[1] && now.h < b.hours[2], shut = b.hours ? !on : b.shut === now.week;
    el.hidden = !on && !shut; el.className = on ? "on" : ""; el.textContent = on ? "Normally open now" : "Closed now";
  });
}
function mountBazaars() {
  bazaarsOpenNow(); const el = $("#spot-map"); if (!el) return; if (!window.L) return el.remove();
  const small = phone.matches, m = spot.map = L.map(el, { zoomControl: !small, attributionControl: false, zoomSnap: .25, maxZoom: 17, dragging: !small, touchZoom: !small, scrollWheelZoom: false, doubleClickZoom: !small });
  L.control.attribution({ prefix: false }).addTo(m); layer("city").addTo(m); el.classList.add("streets");
  const all = [...BZR_LIST, { name: "New Osh Bazaar", lat: 42.9195, lon: 74.5047, side: "right", soon: true }];
  m.fitBounds(all.map(b => [b.lat, b.lon]), { animate: false, paddingTopLeft: [small ? 20 : 60, 40], paddingBottomRight: [small ? 128 : 130, 30] });
  all.forEach(b => { const pin = L.marker([b.lat, b.lon], { zIndexOffset: b.id === "osh" ? 500 : 0, alt: b.name, keyboard: false, icon: L.divIcon({ className: "pin small-pin", iconSize: [14, 14] }) }).addTo(m), s = b.side; pin.bindTooltip(esc(b.name) + (b.soon ? " (spring 2027)" : ""), { permanent: true, direction: s, offset: [s === "left" ? -9 : s === "right" ? 9 : 0, s === "top" ? -8 : s === "bottom" ? 8 : 0], className: "pin-label" }); if (b.id) pin.on("click", () => bazaarRow(b.id)); });
}
function bazaarRow(id) { const el = $(`#bazaar-${id}`); el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" }); el.classList.add("hit"); setTimeout(() => el.classList.remove("hit"), 1800); }
// Returns true when the click belonged to this page, or to the drawing on the page of Osh Bazaar
function bazaarsClick(d) {
  if (d.bzr) { bazaarLight(d.bzr); return true; }
  if (d.bzrshow) { bazaarLight(d.bzrshow, true); $(`#plan-${d.bzrshow.split(":")[0]}`).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }); return true; }
  if (d.bzrto) { bazaarRow(d.bzrto); return true; }
  if (d.bzrfind) { bzrPick.find = d.bzrfind; document.querySelectorAll("[data-bzrfind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.bzrfind === d.bzrfind)); $("#bz-find").innerHTML = bazaarFind(); return true; }
  return false;
}
