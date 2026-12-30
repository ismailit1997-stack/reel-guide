// The example of a full page, at #example-ride. Everything here is made up, except the one real reel.
// MINE is what "Example guide 1" filled in. The questions tab changes it, and the page shows the change.
const MINE = { price: "1,500 som", hours: "2 hours", group: "6", langs: "Kyrgyz, Russian, English", months: [5,6,7,8,9], kids: true };
const ROUTE = [[120,158],[170,194],[260,240],[370,270],[468,318],[545,376],[636,398]]; // on route.jpg, 840 x 560
const routeLatLng = ([x, y]) => [42.2887 - (y - 280) / 11650 * .74, 78.2949 + (x - 420) / 11650];
// go: how far along the route, from 0 to 1. x: which part of the drawing the video shows
const STEPS = [
  { sec: 0, go: 0, x: 0, title: "Meet at the yurt camps", text: "You get a calm horse and a short lesson." },
  { sec: 5, go: .3, x: 400, title: "Ride across the meadow", text: "Flat and easy. Full of flowers around the start of July." },
  { sec: 10, go: .65, x: 800, title: "Follow the river", text: "The part you see in the reel. The horses walk right beside the water." },
  { sec: 15, go: 1, x: 1200, title: "Stop below the peaks", text: "A break with tea, then the same way back." } ];
const LENGTH = 20;
const VIEWS = [
  { m: 5, x: 400, text: "Green, but few flowers yet", sells: true }, { m: 6, x: 400, text: "The first flowers" }, { m: 6, x: 0, text: "The yurt camps have just opened" },
  { m: 7, x: 400, text: "The meadow in full flower" }, { m: 7, x: 800, text: "Lots of water in the river" }, { m: 8, x: 1200, text: "Clear days and long views", sells: true },
  { m: 8, x: 800, text: "Riding next to the river" }, { m: 9, x: 800, text: "Low water and yellow grass" }, { m: 9, x: 1200, text: "The first new snow on the peaks" } ];
const guides = () => [
  { who: "Example guide 1", same: true, what: "The ride in the reel, on their own horses.", ...MINE },
  { who: "Example guide 2", same: true, what: "The same ride, starting from a family yurt camp.", price: "1,200 som", hours: "2 hours", group: "4", langs: "Kyrgyz, Russian", months: [6,7,8,9], kids: true },
  { who: "Example guide 3", what: "Along the river, then up to the waterfall.", price: "2,500 som", hours: "Half a day", group: "8", langs: "Russian, English", months: [5,6,7,8,9,10], kids: false },
  { who: "Example guide 4", what: "Further up the valley, with a night in a yurt.", price: "9,000 som", hours: "2 days", group: "6", langs: "Russian, English, German", months: [7,8], kids: false } ];
const FILTERS = { same: ["Exactly this ride", g => g.same], kids: ["Good for children", g => g.kids], english: ["Speaks English", g => /english/i.test(g.langs)] };
const ex = { tab: "page", filters: [], sec: 0, timer: null };
const EG = `<b class="eg">Example</b>`;

// One wide drawing. The video slides along it, and the small pictures each show a part of it.
function drawing(x, m = 7) {
  const grass = m === 9 ? "#b9a24c" : m === 5 ? "#7fae5a" : "#5f9e56", snow = m >= 9 ? 150 : 110, flowers = m === 7 ? 46 : m === 6 ? 18 : m === 8 ? 8 : 0;
  const dots = [...Array(flowers).keys()].map(i => `<circle cx="${380 + i * 97 % 470}" cy="${218 + i * 53 % 74}" r="${3 + i % 3}" fill="${["#fff", "#f5a83c", "#e2566d"][i % 3]}"/>`).join("");
  const peak = (cx, top, w) => `<path d="M${cx - w} 210 L${cx} ${top} L${cx + w} 210Z" fill="#6f86a3"/><path d="M${cx} ${top} l${w * snow / 300} ${(210 - top) * snow / 300} l${-w * .18} -8 l${-w * .16} 14 l${-w * .2} -14 l${-w * .16} 10Z" fill="#fff"/>`;
  const trees = (from, n) => [...Array(n).keys()].map(i => { const a = from + i * 24, h = 34 + i * 7 % 18; return `<path d="M${a - 10} 212 L${a} ${212 - h} L${a + 10} 212Z" fill="#1f4f3c"/>`; }).join("");
  const yurt = (a, b, s) => `<g transform="translate(${a} ${b}) scale(${s})"><path d="M-42 0V-26Q0-62 42-26V0Z" fill="#f7f2e6"/><path d="M-42-26Q0-62 42-26Z" fill="#dccfae"/><path d="M-42-20H42" stroke="#b3203a" stroke-width="5"/><path d="M-10 0V-18H10V0Z" fill="#b3203a"/></g>`;
  return `<svg class="drawing" viewBox="${x} 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-200 0H1900V300H-200Z" fill="#a9cdec"/>${peak(60, 90, 170)}${peak(330, 70, 190)}${peak(620, 100, 180)}${peak(900, 60, 200)}${peak(1180, 80, 180)}${peak(1400, 18, 260)}${peak(1640, 80, 190)}
    <path d="M-200 205Q300 175 800 208T1900 200V300H-200Z" fill="${grass}"/>${trees(230, 9)}${trees(760, 6)}${trees(1010, 9)}${trees(1560, 6)}
    <path d="M760 300Q860 262 960 250T1140 214L1160 214Q1110 250 1080 268T1010 300Z" fill="#5fb0cf"/><path d="M860 284q30-12 60-12M960 270q30-10 60-14" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>${dots}${yurt(130, 250, 1)}${yurt(270, 236, .7)}${yurt(40, 232, .6)}</svg>`;
}
function along(go) { // a point on the route
  const seg = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])); let left = go * seg.reduce((a, b) => a + b);
  for (let i = 0; i < seg.length; i++) { if (left <= seg[i] || i === seg.length - 1) { const t = Math.min(1, left / seg[i]); return ROUTE[i].map((v, k) => v + (ROUTE[i + 1][k] - v) * t); } left -= seg[i]; }
}
const between = key => { const i = STEPS.findLastIndex(s => s.sec <= ex.sec), a = STEPS[i], b = STEPS[i + 1]; return b ? a[key] + (b[key] - a[key]) * (ex.sec - a.sec) / (b.sec - a.sec) : a[key]; };
const nowStep = () => STEPS.findLastIndex(s => s.sec <= ex.sec);

/* The video and the dot on the map move together */
let mapDot = null;
function drawRoute() {
  L.polyline(ROUTE.map(routeLatLng), { color: "#fff", weight: 8, opacity: .9 }).addTo(extra);
  L.polyline(ROUTE.map(routeLatLng), { color: "#b3203a", weight: 4 }).addTo(extra);
  mapDot = L.marker(routeLatLng(along(between("go"))), { interactive: false, icon: L.divIcon({ className: "pin spot on route-dot", iconSize: [26, 26], html: "<span></span>" }) }).addTo(extra);
  mapDot.bindTooltip("Example route", { permanent: true, direction: "top", className: "pin-label spot", offset: [0, -12] });
}
function showSecond() {
  const box = $(".film"); if (!box) return;
  const p = along(between("go")), i = nowStep();
  $(".film .drawing").setAttribute("viewBox", `${between("x")} 0 400 300`);
  $(".film-now").textContent = STEPS[i].title; $(".film-line i").style.width = ex.sec / LENGTH * 100 + "%";
  $(".route-dot-small").setAttribute("transform", `translate(${p})`); mapDot?.setLatLng(routeLatLng(p));
  document.querySelectorAll("[data-step]").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  $("[data-film]").textContent = ex.timer ? "Pause" : ex.sec >= LENGTH ? "Play again" : "Play";
}
function stopFilm() { clearInterval(ex.timer); ex.timer = null; }
function playFilm() {
  if (ex.timer) { stopFilm(); return showSecond(); }
  if (ex.sec >= LENGTH) ex.sec = 0;
  let last = performance.now();
  ex.timer = setInterval(() => { const t = performance.now(); ex.sec = Math.min(LENGTH, ex.sec + (t - last) / 1000); last = t; if (ex.sec >= LENGTH || !$(".film")) stopFilm(); showSecond(); }, 50);
  showSecond();
}

const tabs = () => `<div class="ex-tabs" role="group" aria-label="Choose a side"><button data-extab="page" aria-pressed="${ex.tab === "page"}">What travelers see</button><button data-extab="form" aria-pressed="${ex.tab === "form"}">What guides add</button></div>`;
const exTop = () => `<div class="bar-top"><button class="back" data-back>← All experiences</button>${ex.tab === "page" ? whenBox() : ""}</div>
  <p class="badge region"><strong>This is an example</strong><span>It shows how a page could look once guides and travelers have added to it. Everything marked Example is made up, and nobody can be booked here.</span></p>${tabs()}`;
function guideList() {
  const open = g => !state.month || g.months.includes(state.month);
  const list = guides().filter(g => ex.filters.every(f => FILTERS[f][1](g))).sort((a, b) => open(b) - open(a) || !!b.same - !!a.same);
  return list.length ? list.map(g => `<li class="option${open(g) ? "" : " shut"}"><p class="close ${g.same ? "same" : "similar"}">${g.same ? CLOSE.same : CLOSE.similar}${open(g) ? "" : `, not in ${month()}`}</p>${EG}<p class="name">${esc(g.who)}</p><p>${esc(g.what)}</p>
    <dl class="mini"><div><dt>Price each</dt><dd>${esc(g.price || "Ask")}</dd></div><div><dt>Time</dt><dd>${esc(g.hours || "Ask")}</dd></div><div><dt>Group</dt><dd>Up to ${esc(g.group || "?")}</dd></div><div><dt>Months</dt><dd>${span(g.months)}</dd></div><div class="wide"><dt>Speaks</dt><dd>${esc(g.langs || "Ask")}</dd></div></dl></li>`).join("") : `<li class="empty">None of the guides match all of these. Turn one off.</li>`;
}
function viewsList() {
  const m = state.month, list = m ? VIEWS.filter(v => v.m === m) : VIEWS;
  return `<h3>${m ? `What it looks like in ${month()}` : "What it looks like through the season"}</h3>${list.length
    ? `<ul class="views">${list.map(v => `<li>${drawing(v.x, v.m)}<strong>${LONG[v.m - 1]}</strong><span>${esc(v.text)}</span><small>${v.sells ? "From a guide" : "From a traveler"}</small></li>`).join("")}</ul><p class="small-note">${EG} Drawings stand in for real reels.</p>`
    : `<p>Nobody has posted from here in ${month()} yet.</p>`}`;
}
function examplePage() {
  const sure = guides().filter(g => g.same && g.months.includes(state.month)).length, ok = !state.month || sure > 0, p = along(between("go")), i = nowStep();
  return `${exTop()}
    <header class="place"><p class="where">Jeti-Oguz, Kyrgyzstan<button class="link see-map" data-map>See on the map</button></p><h1>Ride along the river</h1><p>An easy ride through a green valley, beside the water, with snowy peaks ahead.</p></header>
    <div class="answer ${ok ? "same" : "no"}"><p><strong>${!state.month ? "Yes, you can do this trip" : ok ? `Yes, you can do this in ${month()}` : `Not in ${month()}`}</strong></p><p>${!state.month ? "Choose a month to check your dates." : ok ? `${sure} ${sure > 1 ? "guides offer" : "guide offers"} exactly this ride then.` : "The horses are in the valley from May to September."}</p></div>
    <section class="watch"><h3>The ride, minute by minute</h3>
      <div class="film">${drawing(between("x"))}<p class="film-now">${STEPS[i].title}</p>${EG}<button class="play" data-film>Play</button><div class="film-line"><i></i></div></div>
      <svg class="route" viewBox="0 0 840 560" role="img" aria-label="The route on a satellite picture"><image href="route.jpg" width="840" height="560"/><polyline points="${ROUTE.join(" ")}" class="under"/><polyline points="${ROUTE.join(" ")}"/><circle class="route-dot-small" r="17" transform="translate(${p})"/></svg>
      <p class="small-note">When a guide gives us the video, the dot follows it. Tap a part to jump there.</p>
      <ol class="steps">${STEPS.map((s, k) => `<li><button data-step="${k}" aria-pressed="${k === i}"><small>0:${String(s.sec).padStart(2, "0")}</small><span><strong>${s.title}</strong>${s.text}</span></button></li>`).join("")}</ol></section>
    <section>${viewsList()}</section>
    <section class="watch"><h3>The reel that started this page</h3><p class="by"><a href="https://www.instagram.com/_alikov/" target="_blank" rel="noopener">@_alikov</a><span class="kind sells">Sells horse rides</span></p><p class="note">This one is real.</p>${reelBox("DdWEtTnDlYy")}</section>
    <section id="guides"><h3>Who can take you</h3><p>The closest match comes first.</p><div class="tags">${Object.entries(FILTERS).map(([k, f]) => `<button data-filter="${k}" aria-pressed="${ex.filters.includes(k)}">${f[0]}</button>`).join("")}</div><ul class="options">${guideList()}</ul></section>
    <section><h3>Was it like the reel?</h3><div class="option"><p class="name">9 of 11 travelers said yes ${EG}</p><ul class="know"><li>In August the river is lower than in the video.</li><li>The horses walk. Ask before if you want to go faster.</li><li>Bring a jacket. It gets cold when the sun goes behind the peaks.</li></ul></div></section>
    <section><h3>Other rides in this valley</h3><ul>${row(EXPERIENCES.find(x => x.id === "jeti-oguz-ride"))}</ul></section>`;
}
function exampleForm() {
  const field = (k, label, hint = "") => `<label>${label}<input data-mine="${k}" value="${esc(MINE[k])}" autocomplete="off">${hint ? `<small>${hint}</small>` : ""}</label>`;
  return `${exTop()}<header class="place"><h1>Add your ride</h1><p>The guide's side of the page. Change an answer and it changes on the page too. Nothing is saved or sent.</p></header>
    <form class="ask guide-form" id="guide-form">
      <h3>1. Your video</h3><div class="up">${drawing(800)}<p><strong>river-ride.mp4</strong> ${EG}<br>20 seconds, filmed by you</p></div>
      <h3>2. Which ride is it?</h3><p>We already know three rides in this valley.</p><div class="pick">${["Along the river", "Below the snowy peaks", "Up to the waterfall", "Something else"].map((t, i) => `<label><input type="radio" name="ride"${i ? "" : " checked"}>${t}</label>`).join("")}</div>
      <h3>3. The route</h3><p>You tap the parts on a map while you watch your own video. That's how the dot knows where to go.</p><ol class="know">${STEPS.map(s => `<li>0:${String(s.sec).padStart(2, "0")} ${s.title}</li>`).join("")}</ol>
      <h3>4. The facts</h3>${field("price", "Price for one person")}${field("hours", "How long it takes")}${field("group", "Most people in a group")}${field("langs", "Languages you speak")}
      <label class="check"><input type="checkbox" data-mine="kids"${MINE.kids ? " checked" : ""}>Children can come</label>
      <h3>5. Months you do this ride</h3><div class="month-pick" role="group" aria-label="Months">${MONTHS.map((n, i) => `<button type="button" data-mymonth="${i + 1}" aria-pressed="${MINE.months.includes(i + 1)}">${n}</button>`).join("")}</div>
      <h3>6. How travelers reach you</h3><p>WhatsApp, phone or Instagram. They write to you directly.</p>
      <button type="button" class="go" data-seepage>See it on the page</button></form>`;
}
function openExample(tab = "page") {
  stopFilm(); ex.tab = tab; ex.sec = 0;
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: true });
  setHash("example-ride"); paint(); $("#panel").scrollTop = 0; if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
// Returns true when the click belonged to the example
function exampleClick(d) {
  if ("example" in d) return openExample(), true;
  if (d.extab) return openExample(d.extab), true;
  if ("film" in d) return playFilm(), true;
  if (d.step) return ex.sec = STEPS[d.step].sec, showSecond(), true;
  if (d.filter) { ex.filters = ex.filters.includes(d.filter) ? ex.filters.filter(f => f !== d.filter) : [...ex.filters, d.filter]; $(`[data-filter="${d.filter}"]`).setAttribute("aria-pressed", ex.filters.includes(d.filter)); $("#guides .options").innerHTML = guideList(); return true; }
  if (d.mymonth) { const m = +d.mymonth, on = MINE.months.includes(m); if (on && MINE.months.length === 1) return true; MINE.months = on ? MINE.months.filter(n => n !== m) : [...MINE.months, m].sort((a, b) => a - b); $(`[data-mymonth="${m}"]`).setAttribute("aria-pressed", !on); return true; }
  if ("seepage" in d) { openExample(); $("#guides").scrollIntoView(); return true; }
}
document.addEventListener("input", e => { const k = e.target.dataset.mine; if (k) MINE[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value.trim(); });
