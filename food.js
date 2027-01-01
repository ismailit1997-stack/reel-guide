// Restaurants and cafés, each from a real video of somebody eating there. Details checked on 30 December 2026.
//   video: sec = where the food part starts, end = where it stops. tall: filmed upright on a phone.
//   ordered: what they ordered in the video. sec = when you see it, left out when we aren't sure of the moment.
//   Opening hours, phone numbers and ratings are from Google. streets-*.jpg is a street map with the place in the middle.
const TOWNS = { karakol: "Karakol", bishkek: "Bishkek" };
PLACES.push(
  { id: "karakol", name: "Karakol", lat: 42.4925, lon: 78.3895, label: "left", phoneLabel: "top" },
  { id: "bishkek", name: "Bishkek", lat: 42.8746, lon: 74.6122, label: "bottom", far: true });
const FOOD = [
  { id: "ashlan-fu", place: "karakol", name: "Ashlan-fu Alley", title: "Ashlan-fu at Bugu bazaar", about: "Cold, spicy noodles from a row of small stalls. It's the dish Karakol is known for.",
    video: { id: "sXgc-XiEzwQ", by: "Where is Mirjan?", link: "https://www.youtube.com/@mirjhipolito", when: "October 2024", sec: 27, end: 157, tall: true },
    paid: "120 som for all of it, in 2024",
    ordered: [
      { sec: 85, name: "Fried bread with potato", text: "Called piroshki. You eat it with the noodles." },
      { name: "Apple juice", text: "A glass on the side." },
      { sec: 102, name: "Ashlan-fu", text: "Two kinds of noodles in a cold, sour broth with egg, tomato and chilli.", price: "About 90 som in May 2026" } ],
    lat: 42.4910307, lon: 78.3946774, where: "Across the street from Bugu bazaar, on the corner of Alybakov and Gagarin", hours: "8:00 to 20:00", rating: "4.4 from 437 people",
    sure: "The video shows the alley, but not the name of the stall. They picked one that was full of locals.",
    tip: "It's cold and spicy, so it's best on a hot day." },
  { id: "dastorkon", place: "karakol", name: "Dastorkon", title: "A big Kyrgyz meal at Dastorkon", about: "Kyrgyz, Dungan and Uyghur food at wooden tables, with a terrace in summer.",
    video: { id: "W2gQugSCVYU", by: "russtoo", link: "https://www.youtube.com/@russo_rs19", when: "July 2023", sec: 250, end: 375, note: "In Russian, with Spanish subtitles." },
    ordered: [
      { sec: 270, name: "Fried dough and flatbread", text: "Small golden pillows called boorsok, and a round bread." },
      { sec: 290, name: "Two salads", text: "One Greek and one spicy Chinese salad." },
      { name: "Eggplant", text: "Shared at the table." },
      { sec: 320, name: "Solyanka", text: "A sour, meaty soup." },
      { name: "Chinese-style meat with rice", text: "One of the main dishes." },
      { sec: 350, name: "Beshbarmak with horse meat", text: "Thin noodles with finely cut meat. It's the national dish." },
      { sec: 360, name: "Lamb shashlik", text: "Grilled on skewers, two each." },
      { sec: 370, name: "Horse sausage", text: "Served cold, in slices." } ],
    lat: 42.4984702, lon: 78.3833704, where: "107 Przhevalsky", hours: "10:00 to 23:00", phone: "+996555400270", rating: "4.7 from 5,852 people",
    sure: "The name is on the menu in the video.",
    tip: "Some summer evenings there's live Kyrgyz music on the terrace." },
  { id: "lighthouse", place: "karakol", name: "Lighthouse Coffee", title: "Ganfan at the Lighthouse café", about: "A café and bakery near the wooden Dungan mosque.",
    video: { id: "Q4R-Ba_HYVI", by: "Smile With Scotty", link: "https://www.youtube.com/@smilewithscotty", when: "March 2022", sec: 272, end: 476 },
    ordered: [
      { sec: 361, name: "Local beer", text: "One each, at eleven in the morning." },
      { sec: 389, name: "Ganfan", text: "Rice with meat, vegetables and a spicy sauce. They say it's among the best in the country." } ],
    lat: 42.4960267, lon: 78.3908621, where: "127 Abdrakhmanov", hours: "9:00 to 22:00", web: "https://www.instagram.com/lighthousekarakol/", webText: "Lighthouse on Instagram", rating: "4.7 from 671 people",
    sure: "They say the name in the video, and you see the menu.",
    tip: "The video is from 2022. Ask if ganfan is still on the menu." },
  { id: "frunze", place: "bishkek", name: "Frunze", title: "A long meal at Frunze", about: "One of the smarter restaurants in Bishkek, with a menu in English.",
    video: { id: "x8vk_Dv4qoE", by: "Burnhearts World", link: "https://www.youtube.com/@burnheartsworld2548", when: "October 2025", sec: 200, end: 405 },
    paid: "About $43 for two, in 2025",
    ordered: [
      { sec: 207, name: "Salad", text: "Came first, after small free starters with fish." },
      { sec: 221, name: "Hummus with beetroot chips", text: "Made with sun-dried tomato." },
      { sec: 232, name: "Trout bruschetta", text: "Local trout on toasted bread." },
      { sec: 292, name: "Lentil soup", text: "Not on the menu. The kitchen made it for a vegetarian guest." },
      { sec: 311, name: "Trout ceviche", text: "With crab and a tomato sauce." } ],
    lat: 42.8789935, lon: 74.606927, where: "205 Abdumomunov", hours: "10:00 to midnight", phone: "+996551664466", rating: "4.6 from 1,872 people",
    sure: "The name is on the sign in the video.",
    tip: "Tell them if you don't eat meat. In the video they cooked something extra." }
];
const EAT = "Places to eat";
const theFood = () => FOOD.find(f => f.id === state.food);
const eatAt = place => FOOD.filter(f => f.place === place);
const near = town => x => x.start.includes(TOWNS[town]);
const wantedFood = f => (!state.tag || state.tag === EAT) && state.text.toLowerCase().split(/\s+/).every(w => [f.title, f.about, f.name, TOWNS[f.place], "restaurant cafe café food eat", ...f.ordered.map(o => o.name)].join(" ").toLowerCase().includes(w));
const foodRow = f => `<li><button class="row" data-food="${f.id}"><i class="thumb eat" aria-hidden="true"><img src="https://i.ytimg.com/vi/${f.video.id}/mq2.jpg" alt="" loading="lazy" onerror="this.remove()"></i><span class="row-text"><strong>${esc(f.title)}</strong><span>${TOWNS[f.place]}</span><em>${money(esc(f.ordered.at(-1).price || f.paid || "Open " + f.hours), { press: false })}</em></span></button></li>`;

function dishes(f) {
  const played = f.ordered.filter(o => "sec" in o);
  return f.ordered.map(o => { const k = played.indexOf(o), inside = `<span class="dish-text"><strong>${esc(o.name)}</strong><span>${esc(o.text)}</span>${o.price ? `<b>${money(esc(o.price), { press: false })}</b>` : ""}</span>${k < 0 ? "" : `<small>${clock(o.sec)}</small>`}`;
    return `<li>${k < 0 ? `<div>${inside}</div>` : SHARED ? `<a href="${yt(f.video.id, o.sec)}" target="_blank" rel="noopener">${inside}</a>` : `<button data-step="${k}" aria-pressed="false">${inside}</button>`}</li>`; }).join("");
}
function foodView(f) {
  const v = f.video, others = FOOD.filter(o => o !== f).sort((a, b) => (b.place === f.place) - (a.place === f.place)), trips = EXPERIENCES.filter(near(f.place)).sort((a, b) => inSeason(b) - inSeason(a)).slice(0, 3);
  const map = directions(f.lat, f.lon), [kind, now] = clockAt(f);
  return `<div class="bar-top">${backButton()}</div>
    ${state.pasted === v.id ? `<p class="hit">We know this video. Here's where they ate.</p>` : ""}
    <header class="place"><p class="where">${esc(f.name)}, ${TOWNS[f.place]}<button class="link see-map" data-map>See on the map</button></p><h1>${whole(f.title)}</h1><p>${esc(f.about)}</p></header>
    <div class="answer ${kind}"><p><strong>Open every day, ${f.hours}</strong></p><p>${now}</p></div>${saveBox()}
    <section id="guides"><h3>How to get there</h3><dl class="facts"><div class="wide"><dt>Address</dt><dd>${esc(f.where)}, ${TOWNS[f.place]}</dd></div>${f.paid ? `<div class="wide"><dt>What they paid</dt><dd>${esc(f.paid)}</dd></div>` : ""}<div class="wide"><dt>Google rating</dt><dd>${f.rating}</dd></div></dl>
      <a class="street" href="${map}" target="_blank" rel="noopener" aria-label="Open directions to ${esc(f.name)}"><img src="${FILES}streets-${f.id}.jpg" alt="Street map around ${esc(f.name)}" width="860" height="480"><span class="pin"></span></a>
      <p class="small-note">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></p>
      <a class="go" href="${map}" target="_blank" rel="noopener">Open directions</a>${f.phone ? `<a class="go second" href="tel:${f.phone}">Call ${f.phone}</a>` : f.web ? `<a class="go second" href="${f.web}" target="_blank" rel="noopener">${esc(f.webText)}</a>` : ""}</section>
    <section class="watch"><h3>The video</h3>${filmBox()}
      <p class="small-note film-note">${SHARED ? "Here the video opens on YouTube." : "It starts at the food. Tap a dish to see it in the video."}</p>
      <p class="small-note">Filmed by <a href="${v.link}" target="_blank" rel="noopener">${esc(v.by)}</a>, a traveler, ${v.when}. ${v.note || ""}</p></section>
    <section><h3>What they ordered</h3><ul class="dishes">${dishes(f)}</ul></section>
    <section><h3>Good to know</h3><ul class="know"><li>${esc(f.tip)}</li><li>${esc(f.sure)}</li></ul></section>
    <section><h3>More places to eat</h3><ul>${others.map(foodRow).join("")}</ul></section>
    <section><h3>Trips that start in ${TOWNS[f.place]}</h3><ul>${trips.map(row).join("")}</ul></section>
    <section class="next"><h3>Send it to a friend</h3><button class="go" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p></section>
    <p class="foot">Opening hours, phone numbers and ratings are from Google, checked 30 December 2026. We haven't contacted the places or the people who filmed.</p>`;
}
// Is it open right now? Kyrgyzstan is always 6 hours ahead of UTC
function clockAt(f, date = new Date()) {
  const [from, to] = f.hours.replace("midnight", "24:00").split(" to ").map(t => { const [h, m] = t.split(":"); return h * 60 + +m; }), now = (date.getUTCHours() * 60 + date.getUTCMinutes() + 360) % 1440;
  const time = `${Math.floor(now / 60)}:${String(now % 60).padStart(2, "0")}`, open = now >= from && now < to;
  return ["same", `It's ${time} in ${TOWNS[f.place]} now, so it's ${open ? "open" : "closed"}.${open && to - now <= 60 ? " It closes soon." : ""}`];
}
function openFood(id, pasted = null) {
  state.asked = state.unknown?.url || null; state.from = state.mine = null;
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted, unknown: null, error: "", link: "", example: false, food: id });
  setHash(id); paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true }); if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
