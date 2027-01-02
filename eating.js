// The page "What to eat in Kyrgyzstan". Its address is guide/what-to-eat/ and make-pages.mjs writes it, so run that again after a change.
// Every price stands next to the page it comes from. Prices rise fast here (11.4% in the year to April 2026), so look at them again every few months and change READ_EATS.
const READ_EATS = "2 January 2027", EATS_PAGE = "what-to-eat";
const EATS_TITLE = "What to eat in Kyrgyzstan: 15 dishes with pictures and prices";
const EATS_ABOUT = "A picture menu with the Russian names to point at, what each dish costs, and what to order if you don't eat meat, mutton or gluten. With drinks, table manners and a card to show the cook.";
const YNN_EATS = "https://discoverynn.ru/blog/kirgiziya/chto-poprobovat-v-kirgizii-beshbarmak-kuurdak-kumys/", HELLO_EATS = "https://www.travelwithhello.com/blog/kyrgyzstan-food-dining-guide", WE_EATS = "https://www.weproject.media/articles/detail/gde-poest-v-bishkeke-12-byudzhetnykh-mest-kotorye-lyubyat-mestnye/";
const VEG_EATS = "https://visitkyrgyzstan.org/vegetarian-vegan-kyrgyzstan", WILD_EATS = "https://beyondwildplaces.com/gluten-free-travel-guide-to-kyrgyzstan/", VISIT_EATS = "https://visitkyrgyzstan.org/food/", ADV_EATS = "https://advantour.com/kyrgyzstan/cuisine/etiquette-and-traditions.htm", MARE_EATS = "https://deeparrival.com/insights/food-culture/kyrgyzstan-kymyz-fermented-mares-milk-jailoo-summer/";
const LITRE_EATS = "https://24.kg/obschestvo/375691_sezon_kumyisa_nachalsya_skolko_stoit_litr_napitka_vregionah_kyirgyizstana/", SICK_EATS = "https://24.kg/obschestvo/334801_vbishkeke_vyirosla_zabolevaemost_brutsellezom/", FEE_EATS = "https://24.kg/english/357666__Service_charge_abolished_prices_rise_Cafes_and_restaurants_face_heavy_fines", FAST_EATS = "https://24.kg/en/article/orozo-2027-muftiyat-announces-tentative-start-date-of-fasting-month", STARR_EATS = "https://www.meganstarr.com/?p=96089", CA_EATS = "https://travel.gc.ca/destinations/kyrgyzstan";
const inYnn = ["Discover YNN, August 2026", YNN_EATS], inHello = ["Hello Travel, May 2026", HELLO_EATS], inVeg = ["Visit Kyrgyzstan, December 2026", VEG_EATS], inWild = ["Beyond Wild Places", WILD_EATS], inVisit = ["Visit Kyrgyzstan", VISIT_EATS];
const eatPic = (at, file, alt, by, lic, on, y) => sightPic(at, file, alt, by, lic, on, y);
const EATS_PIC = eatPic("3/32", "Ashlan-fu_in_Karakol.jpg", "A bowl of ashlan-fu with white noodles, chilli and herbs in a dark sour broth", "Adam Harangozó", "CC BY-SA 4.0", "in Karakol, August 2018", 55);

// What people can't or don't eat. Each dish says "ok", "ask" or "no" for it, with a word about why
const EAT_DIETS = [["", "Everything"], ["meat", "No meat"], ["sheep", "No mutton or horse"], ["wheat", "No gluten"]];
const EAT_MENU = [
  { name: "Beshbarmak", ru: "Бешбармак", pic: eatPic("5/5d", "Beshbarmak1.jpg", "A plate of beshbarmak: thin noodles, finely cut meat and onion sauce in broth", "Arthoum", "CC BY-SA 4.0", "September 2017"),
    text: "The national dish. Meat that has boiled for hours, cut small, on noodles with onion. The name means five fingers, because people used to eat it with their hands. Go at lunch, because in small cafés it's gone by the evening.", cost: "350 to 900 som", by: inYnn,
    meat: ["no"], sheep: ["no", "It's mostly horse or mutton."], wheat: ["no"] },
  { name: "Ashlan-fu", ru: "Ашлянфу", pic: eatPic("5/56", "Ashlan-fu_in_Karakol_2.jpg", "White noodles with chilli, onion and herbs in a bowl", "Adam Harangozó", "CC BY-SA 4.0", "in Karakol, August 2018", 55),
    text: "Cold noodles and starch jelly in a sour, spicy broth. It's the dish of the Dungans in Karakol, and you eat it with a big fried bread with potato inside.", cost: "90 to 300 som", by: ["Megan Starr, November 2026", STARR_EATS, ...inHello],
    meat: ["ask", "Ask for it without the meat on top, and ask what the broth is made of. There can be egg in it."], sheep: ["ok"], wheat: ["no"] },
  { name: "Lagman", ru: "Лагман", pic: eatPic("1/16", "Karakol_-_302_%2849354580616%29.jpg", "Fried lagman: thick noodles with beef, red pepper and green herbs", "Bruno Rijsman", "CC BY 2.0", "in Karakol, August 2019"),
    text: "Noodles pulled by hand, with meat and vegetables. You get it as a soup, or fried. The fried one is called boso-lagman.", cost: "250 to 490 som", by: [...inHello, ...inYnn],
    meat: ["ask", "Many menus have one with vegetables. Ask if the sauce has meat stock in it."], sheep: ["ask", "Ask for beef or vegetables."], wheat: ["no"] },
  { name: "Samsa", ru: "Самса", pic: eatPic("2/2b", "%D0%9E%D1%88_%D1%81%D0%B0%D0%BC%D1%81%D0%B0%D1%81%D1%8B.jpg", "Samsa from a clay oven on a rack", "Осмоналиев А.", "CC0", "in Osh, 2013"),
    text: "Meat and onion in dough, baked on the wall of a clay oven. Careful with the first bite, because the juice is hot.", cost: "60 to 150 som each", by: inHello,
    meat: ["ask", "Some have pumpkin or potato, but often with mutton fat."], sheep: ["ask", "They also make it with beef or potato."], wheat: ["no"] },
  { name: "Plov", ru: "Плов", pic: eatPic("b/b8", "Kyrgyzstan_9_2007_%282462342855%29.jpg", "A big plate of plov with yellow carrots and meat on top", "Thomas Depenbusch", "CC BY 2.0", "October 2007", 60),
    text: "Rice with carrots, onions and meat from a big pan. Osh is the best place for it. Most cooks make it once, in the morning, so come at lunch.", cost: "200 to 495 som", by: [...inHello, ...inYnn],
    meat: ["no", "The rice cooks together with the meat."], sheep: ["ask", "Ask which meat is in it."], wheat: ["ok"] },
  { name: "Manty", ru: "Манты", pic: eatPic("3/35", "Manty_%283968046229%29.jpg", "Five steamed dumplings with herbs on a plate", "Peretz Partensky", "CC BY-SA 2.0", "September 2009"),
    text: "Big steamed dumplings with meat and onion. You usually get five, with sour cream or vinegar.", cost: "About 470 som for five", by: inYnn,
    meat: ["ask", "They exist with potato or pumpkin. Ask about fat inside and butter on top."], sheep: ["ask", "It's usually lamb."], wheat: ["no"] },
  { name: "Kuurdak", ru: "Куурдак", pic: eatPic("c/c6", "Kazakh_quwyrdaq.jpg", "Meat and onions frying in a big iron pan", "Rio Murr", "CC BY-SA 2.0", "a Kazakh cook, September 2006"),
    text: "Fried meat with onions and potatoes. It's a heavy plate, often half a kilo.", cost: "300 to 815 som", by: [...inHello, ...inYnn],
    meat: ["no"], sheep: ["ask", "Some places have one with chicken."], wheat: ["ok"] },
  { name: "Oromo", ru: "Оромо", pic: eatPic("e/e5", "Oromo_%28dish%29.jpg", "Slices of steamed roll with herbs on a white plate", "Абдырашит Сатылганов", "CC BY 4.0", "May 2025"),
    text: "Thin dough with a filling, rolled up and steamed. It's home food, so you meet it at a family's table more than on a menu.", cost: "About $2 to $4", by: inVisit,
    meat: ["ask", "Ask for pumpkin, and if there's mutton fat in it."], sheep: ["ask", "Ask for pumpkin."], wheat: ["no"] },
  { name: "Boorsok", ru: "Боорсок", pic: eatPic("d/d4", "Frying_boorsoq.jpg", "Small diamonds of dough frying in an iron pan", "Firespeaker", "CC BY-SA 3.0", "July 2009"),
    text: "Small pieces of fried dough. They're on the table at every party and in every yurt, with cream, honey or jam.", cost: "Often free with tea", by: inVisit,
    meat: ["ok", "If you're vegan, ask about milk, butter and egg."], sheep: ["ok"], wheat: ["no"] }
];
// The same, without a good free photo
const EAT_MORE = [
  { name: "Shashlik", ru: "Шашлык", text: "Meat on a skewer, grilled over coals. 100 to 350 som each.", by: inHello, meat: ["no"], sheep: ["ask", "Ask for beef or chicken."], wheat: ["ask", "Ask what's in the marinade, and skip the bread."] },
  { name: "Shorpo", ru: "Шорпо", text: "Clear soup with meat, potatoes and carrots.", by: inWild, meat: ["no"], sheep: ["ask", "Ask for beef."], wheat: ["ok"] },
  { name: "Ganfan", ru: "Ганфан", text: "Rice with fried vegetables and meat sauce. The easiest dish if you don't want to try anything new.", by: inYnn, meat: ["ask", "Ask for it without meat."], sheep: ["ok"], wheat: ["ask", "There can be soy sauce in it."] },
  { name: "Trout", ru: "Форель", text: "From the fish farms on the south shore of Issyk-Kul, fried while you wait.", by: inYnn, meat: ["no", "Fine if you eat fish."], sheep: ["ok"], wheat: ["ask", "Ask if they turn it in flour first."] },
  { name: "Dymdama", ru: "Дымдама", text: "Meat, potatoes, cabbage and carrots, cooked slowly in one pot.", by: inWild, meat: ["no"], sheep: ["ask", "Ask which meat is in it."], wheat: ["ok"] },
  { name: "Achik-chuchuk", ru: "Ачик-чучук", text: "Tomato and onion salad. Good next to all that meat.", by: inVeg, meat: ["ok"], sheep: ["ok"], wheat: ["ok"] }
];

const EAT_DRINKS = [
  { name: "Kymyz", ru: "Кымыз", pic: eatPic("9/92", "Mare_milking_Suusamyr.jpg", "A family milks a mare in the Suusamyr valley", "Firespeaker", "CC BY-SA 3.0", "June 2008", 40), text: "Mare's milk that has turned sour and fizzy, with a little alcohol in it, 0.7 to 2.5%. You find it fresh from May to the end of summer.", by: [...inYnn, "Deep Arrival", MARE_EATS] },
  { name: "Maksym", ru: "Максым", pic: eatPic("7/78", "Shoro_sold_on_street.jpg", "A street stall with a parasol and barrels of Shoro drinks in Bishkek", "Firespeaker", "CC BY-SA 3.0", "July 2009"), text: "Made from barley, wheat and corn. Sour, thick and a bit like liquid bread. From April women sell it from barrels in the street, and the price is on the barrel.", by: inYnn },
  { name: "Chalap", ru: "Чалап", pic: eatPic("7/78", "Chalap_at_Navat_August_2026.jpg", "Seven small glasses of white chalap on a plate", "Nurken", "CC BY-SA 4.0", "at Navat in Almaty, August 2026"), text: "Sour milk with water and salt. Mixed with maksym it's called aralash, and that's what most people here order.", by: inYnn },
  { name: "Kurut", ru: "Курут", pic: eatPic("6/60", "Kurut_fromages_kirghize.jpg", "Hundreds of small white balls drying on a mat above a mountain stream", "Paul Munhoven", "CC BY-SA 3.0", "August 2011", 30), text: "Not a drink, but always close to one: dried balls of sour milk, hard as stone and very salty. Don't bite, let it melt in your mouth.", by: inYnn }
];
const EAT_LITRE = [["Bishkek", "350 som"], ["Issyk-Kul", "250 to 300 som"], ["Sary-Chelek, where tourists come", "300 som"], ["Osh", "250 som"], ["Naryn", "230 to 250 som"], ["Tokmok", "200 som"], ["Near Sary-Chelek, without tourists", "150 som"]];

// What one person pays: [where, from, to, a word about it, where that comes from]
const EAT_COSTS = [
  ["A canteen", 200, 350, "In Russian it's stolovaya, in Kyrgyz ashkana. You take a tray and point.", inHello],
  ["A café by the bazaar", 300, 500, "Lagman, samsa and plov, and no frills.", inYnn],
  ["Arzu, Bishkek", 400, 700, "A chain since 1995, known for big plates.", inYnn],
  ["A meal in a yurt camp", 700, 1200, "Dinner often comes with the bed, so ask first.", ["Eco Yurt Camp", "https://adventureskg.com/eco-yurt-camp-altyn-arashan/", "Kyrgyz Life", "https://kyrgyzlife.com/yurt-camps/"]],
  ["Navat, Bishkek and other cities", 800, 1200, "A teahouse chain. The menu has pictures.", inYnn],
  ["Supara, near Bishkek", 1500, 2000, "You eat in a yurt, 20 minutes from the centre.", inYnn],
  ["Dinner with a Dungan family", 1600, 1600, "Eight dishes in Yrdyk near Karakol. Book a day ahead, for four people or more.", inYnn]
];

// What to eat where: [place on this site, name on the map, side of the name, what]
const EAT_WHERE = [
  ["karakol", "Ashlan-fu", "top", "Ashlan-fu and everything else the Dungans cook. Go to the alley by the small bazaar."],
  ["osh-city", "Plov and samsa", "left", "Plov at lunch, and samsa straight from the clay oven."],
  ["uzgen", "Red rice", "right", "Plov with devzira, the red rice that grows here."],
  ["arslanbob", "Walnuts", "top", "Walnuts from the forest. The harvest starts in late September."],
  ["bokonbayevo", "Trout", "bottom", "Trout from the fish farms along the south shore."],
  ["song-kul", "Kymyz", "bottom", "Bread with thick cream, kurut and, in summer, kymyz in a yurt."],
  ["bishkek", "All of it", "top", "Every dish on this page, and food from the rest of the world too."]
];

// The lines for the card: [what you press, Russian, how it sounds, on from the start]
const EAT_LINES = [
  ["I don't eat meat, chicken or fish", "Я не ем мясо, курицу и рыбу.", "ya ne yem myaso, kuritsu i rybu", true],
  ["No meat broth", "Без мясного бульона, пожалуйста.", "bez myasnovo bulyona, pozhaluysta", true],
  ["No animal fat", "Без животного жира.", "bez zhivotnovo zhira"],
  ["No milk, butter, sour cream or eggs", "Без молока, масла, сметаны и яиц.", "bez moloka, masla, smetany i yaits"],
  ["No mutton or horse", "Без баранины и конины, пожалуйста.", "bez baraniny i koniny, pozhaluysta"],
  ["No wheat, rye or barley", "Мне нельзя пшеницу, рожь и ячмень. Мне от них плохо.", "mne nelzya pshenitsu, rozh i yachmen. mne ot nikh plokho"],
  ["I'm allergic to nuts", "У меня аллергия на орехи. Это опасно.", "u menya allergiya na orekhi. eto opasno"],
  ["Not spicy", "Не острое, пожалуйста.", "ne ostroye, pozhaluysta"]
];

const eatsLink = () => `${LIVE}guide/${EATS_PAGE}/`;
const eatsTo = () => `href="${WEB ? `guide/${EATS_PAGE}/` : "#" + EATS_PAGE}" data-eatsto`;
document.addEventListener("click", e => { // the links to this page, anywhere on the site
  const a = e.target.closest?.("a[data-eatsto]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openEats();
});

const eatPick = { diet: "", lines: EAT_LINES.map(l => !!l[3]) };
const eatFit = d => { const [how, why] = eatPick.diet ? d[eatPick.diet] : []; return how && how !== "no" ? `<p class="eat-fit ${how}"><b>${how === "ok" ? "Fits" : "Check first"}</b>${why ? " " + esc(why) : ""}</p>` : ""; };
const eatFits = d => !eatPick.diet || d[eatPick.diet][0] !== "no";
const eatCard = d => `<li><div class="pic">${sightImg(d.pic, 500)}</div><div><strong>${esc(d.name)}</strong><span class="eat-ru" lang="ru">${d.ru}</span>${d.cost ? `<b>${money(esc(d.cost))}</b>` : ""}${eatFit(d)}<p>${esc(d.text)}</p>${safeBy(d.by)}</div></li>`;
const eatRow = d => `<li><div><strong>${esc(d.name)}</strong><span class="eat-ru" lang="ru">${d.ru}</span></div><div>${eatFit(d)}<p>${money(esc(d.text))}</p>${safeBy(d.by)}</div></li>`;
function eatMenu() {
  const all = [...EAT_MENU, ...EAT_MORE], off = all.filter(d => !eatFits(d)), more = EAT_MORE.filter(eatFits);
  return `<div class="safe-chips" role="group" aria-label="What don't you eat?">${EAT_DIETS.map(([id, name]) => `<button data-eatdiet="${id}" aria-pressed="${eatPick.diet === id}">${name}</button>`).join("")}</div>
    ${off.length ? `<p class="eat-off" role="status"><strong>${all.length - off.length} of ${all.length} can work.</strong> Leave out ${esc(off.map(d => d.name).join(", ").replace(/, ([^,]*)$/, " and $1").replace(/(?<=, |and |^)[A-Z]/g, c => c.toLowerCase()))}.</p>` : ""}
    <ul class="sight-grid three eat-grid">${EAT_MENU.filter(eatFits).map(eatCard).join("")}</ul>
    ${more.length ? `<h3>On the menu too</h3><ul class="eat-rows">${more.map(eatRow).join("")}</ul>` : ""}`;
}
const eatCardLines = () => { const l = EAT_LINES.filter((x, i) => eatPick.lines[i]); return l.length ? l.map(([en, ru, say]) => `<p><strong lang="ru">${ru}</strong><span>${say}</span></p>`).join("") : "<p><span>Press a line above to put it on the card.</span></p>"; };
const eatLines = () => EAT_LINES.map(([en], i) => `<button data-eatline="${i}" aria-pressed="${eatPick.lines[i]}">${esc(en)}</button>`).join("");
const eatBars = () => { const top = 2000; return `<ul class="eat-bars">${EAT_COSTS.map(([who, a, b, text, by]) => `<li><div><strong>${esc(who)}</strong><b>${money(a === b ? `from ${a.toLocaleString("en")} som` : `${a.toLocaleString("en")} to ${b.toLocaleString("en")} som`)}</b></div><span class="eat-bar" aria-hidden="true"><i style="left:${a / top * 100}%;width:${Math.max(1.5, (b - a) / top * 100)}%"></i></span><p>${esc(text)}</p>${safeBy(by)}</li>`).join("")}</ul>`; };
const EATS_JUMP = [["menu", "The menu"], ["card", "A card for the cook"], ["drinks", "Drinks"], ["cost", "What it costs"], ["where", "Where to eat what"], ["guest", "As a guest"], ["tummy", "Water and stomach"], ["reels", "On video"]];
function eatsView() {
  const part = (name, title, html) => `<section class="spot-part" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`;
  const pics = [["The big photo", EATS_PIC], ...[...EAT_MENU, ...EAT_DRINKS].map(d => [d.name, d.pic])];
  return `<div class="bar-top">${backButton()}</div>
    <section class="band ride-top eats-top" style="--c:${hue("karakol")}"><div class="band-pic"><div class="full">${sightImg(EATS_PIC, 1280, false)}</div></div><div class="band-text"><h1 tabindex="-1">What to eat in Kyrgyzstan</h1><p>Noodles, dumplings, mutton and a lot of bread. In a simple café one person eats for ${money("300 to 500 som")}.</p><button class="go" data-spotgo="menu">See the picture menu</button></div></section>
    <article class="spot safe eats">
    <dl class="glance"><div><dt>National dish</dt><dd>Beshbarmak<small>boiled meat on noodles</small></dd></div><div><dt>One day, cheaply</dt><dd>${money("700 to 1,500 som")}<small>canteens, bazaars and simple cafés</small></dd></div><div><dt>Service charge</dt><dd>Forbidden<small>since January 2026, you pay what the menu says</small></dd></div><div><dt>Without meat</dt><dd>Easy in the cities<small>in a yurt, tell them days before</small></dd></div></dl>
    <nav class="jump" aria-label="Parts of this page">${EATS_JUMP.map(([to, text]) => `<button data-spotgo="${to}">${text}</button>`).join("")}</nav>
    ${part("menu", "The menu", `<p class="lead">Point at the Russian name to order. Is there something you don't eat? Choose it, and the menu shows what's left.</p><div id="eat-menu">${eatMenu()}</div>
      <h3>Before you order</h3><ul class="know"><li>Plates are big, often half a kilo. A salad, a soup and a main dish are too much for most people.${safeBy(inYnn)}</li><li>Eat beshbarmak and plov at lunch. They're made in the morning, and when the pan is empty, that's it.${safeBy([...inYnn, ...inWild])}</li><li>Places with national food don't serve pork. European restaurants and supermarkets do.${safeBy(inYnn)}</li><li>Hardly anything is spicy, only the Dungan dishes. The chilli often comes separately.${safeBy(inYnn)}</li></ul>`)}
    ${part("card", "A card for the cook", `<p class="lead">Most cooks read Russian. Choose the lines you need and show this, or take a screenshot for when you have no signal.</p><div class="safe-chips" id="eat-lines" role="group" aria-label="Lines on the card">${eatLines()}</div><div class="eat-card" id="eat-card" aria-live="polite">${eatCardLines()}</div>
      <p class="ride-after">In Kyrgyz, “I don't eat meat” is <strong lang="ky">Мен эт жебейм</strong> (men et jebeym).${safeBy(inVeg)}</p>
      <h3>If you don't eat meat</h3><p>Bishkek, Karakol and Osh are easy, and Karakol is the best of the three, because the Dungans cook with a lot of vegetables. Watch out for these:</p><ul class="know"><li>Vegetable soup is often made with meat broth. “No meat” can mean they only take the pieces out.</li><li>Some people don't count chicken and fish as meat, so name them.</li><li>In a yurt camp there's one pot for everyone. Write to them a few days before, and say it again when you arrive.</li><li>Take nuts, dried apricots and roasted beans from the bazaar with you into the mountains.</li></ul>${safeBy(inVeg)}
      <h3>If you can't eat gluten</h3><p>Somebody with that problem travelled here for two months. Plov, kuurdak and shorpo worked best, and in yurt camps buckwheat. The real trouble is flour: almost every kitchen uses it, so if a crumb makes you ill, no kitchen is fully safe. Large Globus supermarkets in Bishkek and Osh have a few gluten-free things.${safeBy(inWild)}</p>`)}
    ${part("drinks", "What to drink with it", `<p class="lead">Tea, all day long. And in summer, these.</p><ul class="sight-grid four eat-grid">${EAT_DRINKS.map(eatCard).join("")}</ul>
      <h3>Your first kymyz</h3><p>Take half a bowl, not a litre. It can run straight through you if you're not used to it, so give it two or three days. Ask for today's, because yesterday's is stronger and more sour. Don't buy it from a can that stands in the sun, and don't drive after a litre.${safeBy(inYnn)}</p>
      <div class="ride-table"><table class="eat-litre"><caption>What a litre of kymyz cost in May 2026</caption><tbody>${EAT_LITRE.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${money(b)}</td></tr>`).join("")}</tbody></table></div>${safeBy(["24.kg, 28 May 2026", LITRE_EATS])}`)}
    ${part("cost", "What a meal costs", `<p class="lead">For one person, in 2026.</p>${eatBars()}
      <h3>The bill</h3><ul class="know"><li>Cafés and restaurants can't add a service charge any more. That's been the law since 1 January 2026, so you pay what the menu says.${safeBy(["24.kg, January 2026", FEE_EATS])}</li><li>A tip is nice, but nobody has to. Round up, or give 5 to 10% if they were good to you.${safeBy(inHello)}</li><li>Take cash to bazaars, yurt camps and cafés by the road.${safeBy(inHello)}</li><li>In the year to April 2026 prices went up by 11.4%. Expect to pay a bit more than you read here.${safeBy(inYnn)}</li></ul>`)}
    ${part("where", "Where to eat what", `<div class="spot-map" id="spot-map" role="region" aria-label="Map of Kyrgyzstan with the food of each place"></div><ul class="eat-where">${EAT_WHERE.map(([id, , , text]) => `<li><a ${spotTo(id)}><strong>${esc(WHERE[id].name)}</strong><span>${esc(text)}</span></a></li>`).join("")}</ul><p class="ride-after">In Bishkek, start at <a ${sightTo("osh-bazaar")}>Osh Bazaar</a>. It has clay ovens, dried fruit, kurut and cafés in one place. Here's <a ${bazaarsTo()}>a map of it</a>.</p>`)}
    ${part("guest", "As a guest", `<p class="lead">People here will feed you. A few things make it easier for everyone.</p>
      <dl class="safe-rules">${[["Take the tea", "Even if you only drink a little. If you've had enough, leave some in the cup or put your hand over it.", ...inVisit], ["Bread is special", "You tear it with your hands. Don't put it upside down, and don't waste it.", "Advantour", ADV_EATS, ...inVisit], ["An empty plate gets filled", "They'll keep giving you more. You may have to say no several times, and that's fine.", "Advantour", ADV_EATS], ["Think before the first vodka", "After one glass it's hard to refuse the next. It's easier not to start, and any excuse will do.", "Advantour", ADV_EATS], ["Mind your feet", "On floor cushions, don't point them at people or at the food.", ...inVisit], ["At the end, hands to your face", "People hold up their open hands and move them down over their face, like an amen. Do the same, then get up.", "Advantour", ADV_EATS]].map(([a, b, ...by]) => `<div><dt>${a}</dt><dd>${esc(b)}${safeBy(by)}</dd></div>`).join("")}</dl>
      <h3>During Ramadan</h3><p>In 2027 it should start on 8 February and end around 8 March. Many people then eat and drink nothing until the sun goes down, so don't be surprised if you eat lunch alone. The exact first day comes shortly before.${safeBy(["24.kg, October 2026", FAST_EATS])}</p>`)}
    ${part("tummy", "Water and your stomach", `<ul class="know"><li>Drink bottled or boiled water. In the mountains, boil or filter what you take from a stream.${safeBy(inVisit)}</li><li>Eat where it's busy and where the food comes hot from the fire. Leave what has been standing in the sun.${safeBy(inVisit)}</li><li>Milk, cream and soft cheese straight from a farm can carry brucellosis, a long illness with fever. Bishkek's health office says to buy only pasteurised milk products. In a yurt, ask if the milk was boiled. Kymyz never is.${safeBy(["24.kg, July 2025", SICK_EATS])}</li><li>Raw milk can also pass on an illness that ticks carry.${safeBy(["Canada", CA_EATS])}</li><li>Are you pregnant? Then leave kymyz and everything else from raw milk, because brucellosis can end a pregnancy.${safeBy(["24.kg, July 2025", SICK_EATS])}</li><li>At Song-Kul you're at 3,000 m. Fat meat is hard to digest up there, so keep to soup and tea on the first evening.${safeBy(inYnn)}</li></ul><p class="safe-more"><a ${safeTo()}>More about staying well, and who to call</a></p>`)}
    ${part("reels", "See it on video", `<p class="lead">Ashlan-fu from the first noodle to the last spoon, lagman in a teahouse, a Dungan dinner and the clay ovens of Osh. Tap one to play it.</p><ul class="spot-reels">${["kqEpLpPpB8M", "9TJu4vC6dmE", "CY8AqrWWBLw", "BkiZyCEYT8s", "q87E8IcaCK8", "CeEKKeabGIM"].map(id => WATCH.find(r => r.id === id)).filter(Boolean).map(spotCard).join("")}</ul><p class="ride-after"><button class="go second" data-eatreels>All reels with food</button></p>`)}
    ${part("next", "Keep it for later", `<button class="go" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p>`)}
    ${part("from", "Where this comes from", `<p>We read these pages on ${READ_EATS}. We haven't eaten at the places named here ourselves.</p><ul class="sources">${[["Discover YNN", YNN_EATS, "Dishes, portions, kymyz and the Navat menu, 22 August 2026, in Russian"], ["Hello Travel", HELLO_EATS, "Prices, tips and cash, 17 May 2026"], ["Visit Kyrgyzstan (a private guide)", VISIT_EATS, "Dishes, water and manners"], ["Visit Kyrgyzstan (a private guide)", VEG_EATS, "Eating without meat, and the Russian lines, December 2026"], ["Beyond Wild Places", WILD_EATS, "Two months without gluten"], ["Advantour", ADV_EATS, "Manners at the table"], ["Deep Arrival", MARE_EATS, "How kymyz is made"], ["Megan Starr", STARR_EATS, "Ashlan-fu in Karakol, November 2026"], ["24.kg", LITRE_EATS, "Kymyz by region, 28 May 2026, in Russian"], ["24.kg", FEE_EATS, "The end of the service charge, January 2026"], ["24.kg", SICK_EATS, "Raw milk and brucellosis, July 2025, in Russian"]].map(([by, link, what]) => `<li>${out(link, esc(by))}<span>${esc(what)}</span></li>`).join("")}</ul>
      <p class="small-note">The lines about mutton, wheat, nuts and chilli on the card are our own Russian. Nobody from there has checked them yet.</p>
      <details class="credits"><summary>Who took the photos</summary><ul class="eat-credit">${pics.map(([what, p]) => `<li>${esc(what)}: ${out(p.page, esc(p.by))}, ${esc(p.lic)}, ${esc(p.on)}</li>`).join("")}</ul><p class="credit">All from Wikimedia Commons, cropped to fit.</p></details>
      <h3>What we don't know</h3><ul class="know"><li>What these dishes cost today. The prices are from May to November 2026.</li><li>How many cafés stay open at lunch during Ramadan.</li><li>When the kymyz season ends. One source says mid-July, another says high valleys have it until the end of summer.</li></ul>`)}
  </article>`;
}

/* Opening it, and what moves on it */
function openEats() {
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: null, ride: null, sight: null, when: false, safe: false, eats: true });
  setHash(EATS_PAGE); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function mountEats() { // the food of each place, written on the map. On a phone without the names of the two that stand too close to others
  const el = $("#spot-map"); if (!el) return; if (!window.L) return el.remove();
  const small = phone.matches, m = spot.map = L.map(el, { zoomControl: !small, attributionControl: false, zoomSnap: .25, maxZoom: 11, dragging: !small, touchZoom: !small, scrollWheelZoom: false, doubleClickZoom: !small });
  layer("land").addTo(m); m.fitBounds([[39.1, 69.2], [43.3, 80.3]], { animate: false, padding: [6, 6] });
  EAT_WHERE.forEach(([id, name, side]) => {
    const pin = L.marker([WHERE[id].lat, WHERE[id].lon], { alt: `${name}, ${WHERE[id].name}`, keyboard: false, icon: L.divIcon({ className: "pin small-pin", iconSize: [12, 12] }) }).addTo(m);
    pin.bindTooltip(small ? esc(name) : `<b>${esc(WHERE[id].name)}</b> ${esc(name.toLowerCase())}`, { permanent: !(small && ["uzgen", "bokonbayevo"].includes(id)), direction: small && id === "osh-city" ? "bottom" : side, offset: [side === "left" && !small ? -8 : side === "right" ? 8 : 0, side === "top" ? -7 : side === "bottom" || small ? 7 : 0], className: "pin-label" });
    pin.on("click", () => openSpot(id));
  });
}
// Returns true when the click belonged to this page
function eatsClick(d) {
  if ("eatdiet" in d) { eatPick.diet = d.eatdiet; $("#eat-menu").innerHTML = eatMenu(); $(`[data-eatdiet="${eatPick.diet}"]`).focus({ preventScroll: true }); return true; }
  if ("eatreels" in d) { clearPick(); pick.tag = "Food"; const l = watchList(); l.length ? openWatch(l[0].id) : goView("reels"); return true; }
  if ("eatline" in d) { const i = +d.eatline; eatPick.lines[i] = !eatPick.lines[i]; $(`[data-eatline="${i}"]`).setAttribute("aria-pressed", eatPick.lines[i]); $("#eat-card").innerHTML = eatCardLines(); return true; }
  return false;
}
