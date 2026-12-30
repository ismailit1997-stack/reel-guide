// The example of a full page, at #example-ride. The videos, photos, road and the 35 dollars are real.
// The guides and what travelers say are made up and marked Example.
// MINE is what "Example guide 1" filled in. The questions tab changes it, and the page shows the change.
const MINE = { who: "", about: "", contact: "", title: "", place: "", video: null, price: "3,000 som", hours: "Half a day", group: "6", langs: "Kyrgyz, Russian, English", months: [5,6,7,8,9], kids: true };
// The real road from Jeti-Oguz up to the Kok-Jaiyk valley, from OpenStreetMap. route.jpg is 460 x 720 around the same road
const ROAD = [[42.33619,78.23876],[42.33196,78.24004],[42.33171,78.23989],[42.32929,78.2422],[42.32767,78.24328],[42.32515,78.24603],[42.32406,78.24684],[42.32337,78.24696],[42.32266,78.2482],[42.32164,78.24826],[42.32124,78.24889],[42.32112,78.2497],[42.31955,78.25123],[42.31937,78.25194],[42.3177,78.25308],[42.31724,78.25467],[42.316,78.25653],[42.31565,78.25651],[42.31477,78.25727],[42.31437,78.2587],[42.31363,78.25967],[42.31302,78.26013],[42.31183,78.26033],[42.31133,78.26067],[42.31056,78.26195],[42.3098,78.2621],[42.30928,78.26338],[42.30846,78.26409],[42.30707,78.26464],[42.30442,78.2642],[42.30335,78.26467],[42.30208,78.26473],[42.29938,78.26678],[42.29847,78.26845],[42.29775,78.26919],[42.29725,78.27047],[42.29671,78.27091]];
const onPicture = ([lat, lon]) => [(lon - 78.2548) * 11651 + 230, (42.3163 - lat) * 15755 + 360].map(n => Math.round(n * 10) / 10);
const VIDEO = { id: "nOzl6JzOUbM", by: "Through my eyes", link: "https://www.youtube.com/@trough-my-eyes" };
// sec: when this part starts in the video. go: how far along the road it is, from 0 to 1. pic: a frame from the video
const STEPS = [
  { sec: 0, go: 0, title: "Walk to the horses", text: "The guide meets you near Jeti-Oguz." },
  { sec: 13, go: .3, title: "Through the forest", text: "A wide dirt road between spruce trees." },
  { sec: 20, go: .9, title: "Out on the meadow", text: "This is Kok-Jaiyk, with snow on the peaks." },
  { sec: 45, go: .8, title: "Back down again", text: "The ride is a loop, so you end where you began." } ];
const LENGTH = 59;
MINE.parts = STEPS.map(s => ({ ...s })); // what the guide tapped in. go is null when the place isn't set
MINE.own = false; // true once somebody changed the parts or the route
const yt = (id, sec = 0) => `https://www.youtube.com/watch?v=${id}${sec ? `&t=${sec}s` : ""}`;
const wiki = "https://upload.wikimedia.org/wikipedia/commons/", wikiSmall = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
// Real videos and photos. Each month comes from the person who filmed it
const VIEWS = [
  { m: 5, img: wiki + "8/8f/Kok_-Jaiyk_Jeti_-Ogyz_Kyrgyzstan.jpg", page: "https://commons.wikimedia.org/wiki/File:Kok_-Jaiyk_Jeti_-Ogyz_Kyrgyzstan.jpg", when: "May 2024", text: "Rain clouds over the valley", by: "Almazova Nadira" },
  { m: 6, id: "FE087GBZ2vM", pic: "hq1", when: "June 2019", text: "The waterfall in the valley", by: "Gland" },
  { m: 8, id: "tcDmD5nxmVU", pic: "hq3", when: "August 2023", text: "The road up, beside the river", by: "just-car-driving" },
  { m: 9, id: "qBOGLs1rL8E", pic: "hq2", sec: 95, when: "Early September 2026", text: "Riding in the valley", by: "Abd Al Rahman Gharaibeh" },
  { m: 9, id: "tHzlDfq03zY", pic: "hqdefault", when: "September 2022", text: "The meadow is still green", by: "112 миллионов" },
  { m: 9, img: wikiSmall + "d/da/Horses_in_Jeti-%C3%96g%C3%BCz_Rocks.jpg/960px-Horses_in_Jeti-%C3%96g%C3%BCz_Rocks.jpg", page: "https://commons.wikimedia.org/wiki/File:Horses_in_Jeti-%C3%96g%C3%BCz_Rocks.jpg", when: "September 2023", text: "Horses by the red rocks", by: "Bgag" },
  { m: 12, id: "4D2Glbkci48", pic: "hq2", when: "December", text: "Snow on the road to the start", by: "Candid Authentic Routes" } ];
const guides = () => [
  { ...MINE, who: MINE.who || "Example guide 1", mine: MINE.who, same: true, what: MINE.about || "The ride in the video, on their own horses." },
  { who: "Example guide 2", same: true, what: "The same ride, with lunch at a family yurt camp.", price: "3,500 som", hours: "5 hours", group: "4", langs: "Kyrgyz, Russian", months: [6,7,8,9], kids: true },
  { who: "Example guide 3", what: "Starts up in the valley and goes to the waterfall.", price: "1,500 som", hours: "2 hours", group: "8", langs: "Russian, English", months: [5,6,7,8,9,10], kids: false },
  { who: "Example guide 4", what: "Further up the valley, with a night in a yurt.", price: "9,000 som", hours: "2 days", group: "6", langs: "Russian, English, German", months: [7,8], kids: false } ];
const FILTERS = { same: ["Exactly this ride", g => g.same], kids: ["Good for children", g => g.kids], english: ["Speaks English", g => /english/i.test(g.langs)] };
const ex = { tab: "page", filters: [], sec: 0, timer: null, view: null, mode: null };
let player = null;
const EG = `<b class="eg">Example</b>`;

const still = (id, pic) => `<img src="https://i.ytimg.com/vi/${id}/${pic}.jpg" alt="" loading="lazy" onerror="this.remove()">`;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
// The video on the open page: the ride, or somebody eating
const film = () => { const f = theFood(); return f ? { ...f.video, steps: f.ordered.filter(o => "sec" in o) } : { ...(MINE.video || VIDEO), sec: 0, end: videoLen(), steps: MINE.parts }; };
function place() { // how far along the route the video is now, or null when nobody said where it is
  if (route.start !== null) return goAt(route.start + ex.sec * 1000);
  const known = MINE.parts.filter(p => p.go !== null); if (!known.length) return null;
  const i = Math.max(0, known.findLastIndex(p => p.sec <= ex.sec)), a = known[i], b = known[i + 1];
  return b ? a.go + (b.go - a.go) * Math.max(0, ex.sec - a.sec) / (b.sec - a.sec) : a.go;
}
const nowStep = () => film().steps.findLastIndex(s => s.sec <= ex.sec + .05);

/* The video says which second it is at, and the parts, the small map and the big map follow */
let mapDot = null;
function drawRoute() {
  const line = route.points.map(p => [p[0], p[1]]), go = place(); mapDot = null; if (!line.length) return;
  L.polyline(line, { color: "#fff", weight: 8, opacity: .9 }).addTo(extra);
  L.polyline(line, { color: "#b3203a", weight: 4, dashArray: route.loose ? "2 9" : null }).addTo(extra);
  if (go === null) return;
  mapDot = L.marker(along(go, line), { interactive: false, icon: L.divIcon({ className: "pin spot on route-dot", iconSize: [26, 26], html: "<span></span>" }) }).addTo(extra);
  mapDot.bindTooltip(custom() ? "In the video" : "The ride", { permanent: true, direction: "right", className: "pin-label spot", offset: [14, 0] });
}
function showSecond() {
  if (!$(".film")) return;
  if ($("#tap-work")) return tapSecond();
  const { steps, end } = film(), now = nowStep(), go = state.example ? place() : null, dot = $(".route-dot-small");
  if (dot && go !== null) dot.setAttribute("transform", `translate(${along(go)})`); if (go !== null) { mapDot?.setLatLng(along(go, route.points)); miniDots.view?.setLatLng(along(go, route.points)); }
  document.querySelectorAll("[data-step]").forEach((b, k) => {
    const from = steps[k].sec, to = steps[k + 1]?.sec ?? end, bar = b.querySelector("i");
    b.setAttribute("aria-pressed", k === now && ex.sec < end); if (bar) bar.style.width = Math.max(0, Math.min(1, (ex.sec - from) / (to - from))) * 100 + "%";
  });
}
function stopFilm() { clearInterval(ex.timer); ex.timer = null; try { player?.destroy(); } catch {} player = null; }
const youtube = () => window.YT?.Player ? Promise.resolve() : new Promise((ok, no) => {
  window.onYouTubeIframeAPIReady = ok; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { s.remove(); no(); }; document.head.append(s);
});
async function playFrom(sec) {
  if (SHARED) return;
  const v = film();
  if (ex.view !== null) { ex.view = null; $("#views").innerHTML = viewsList(); }
  if (player?.seekTo) { player.seekTo(sec, true); player.playVideo(); return; }
  if (player || ex.loading) return;
  ex.loading = true; $("[data-film]").textContent = "Loading";
  try { await youtube(); } catch { $(".film-note").textContent = "The video didn't load. Check your connection and try again."; $("[data-film]").textContent = "Play"; return; } finally { ex.loading = false; }
  if (!$(".film")) return;
  $(".film").innerHTML = `<div id="film"></div>`;
  player = new YT.Player("film", { host: "https://www.youtube-nocookie.com", videoId: v.id, width: "100%", height: "100%", playerVars: { autoplay: 1, playsinline: 1, rel: 0, start: Math.floor(sec) },
    events: { onReady: e => { e.target.playVideo(); ex.timer = setInterval(() => {
      if (!$(".film")) return stopFilm();
      const s = player?.getCurrentTime?.(); if (typeof s === "number" && s !== ex.sec) { ex.sec = $("#tap-work") ? Math.min(videoLen(), s) : s; showSecond(); }
    }, 100); }, onError: () => { $(".film-note").innerHTML = `The video can't play here. <a href="${yt(v.id, v.sec)}" target="_blank" rel="noopener">Watch it on YouTube</a>`; } } });
}
const filmBox = () => { const v = film(); return `<div class="film${v.tall ? " tall" : ""}">${still(v.id, "hqdefault")}${SHARED ? `<a class="play" href="${yt(v.id, v.sec)}" target="_blank" rel="noopener">Watch on YouTube</a>` : `<button type="button" class="play" data-film>Play</button>`}</div>`; };
function stepList() {
  return MINE.parts.map((s, k) => { const inside = `<small>${clock(s.sec)}</small><strong>${esc(s.title)}</strong>${s.text ? `<span>${esc(s.text)}</span>` : ""}<i></i>`;
    return `<li>${SHARED ? `<a data-step="${k}" href="${yt(film().id, s.sec)}" target="_blank" rel="noopener">${inside}</a>` : `<button data-step="${k}" aria-pressed="${k === nowStep()}">${inside}</button>`}</li>`; }).join("");
}

const tabs = () => `<div class="ex-tabs" role="group" aria-label="Choose a side"><button data-extab="page" aria-pressed="${ex.tab === "page"}">What travelers see</button><button data-extab="form" aria-pressed="${ex.tab === "form"}">What guides add</button></div>`;
const exTop = () => `<div class="bar-top"><button class="back" data-back>← All experiences</button>${ex.tab === "page" ? whenBox() : ""}</div>
  ${ex.tab === "form" && custom() ? `<p class="badge region"><strong>This is your trip</strong><span>Only you see it, until you send the link to somebody.</span></p>` : `<p class="badge region"><strong>This is an example</strong><span>The videos, photos and road are real. The guides and traveler comments marked Example are made up, and nobody can be booked here.</span></p>`}${tabs()}`;
function guideList() {
  const open = g => !state.month || g.months.includes(state.month);
  const list = guides().filter(g => ex.filters.every(f => FILTERS[f][1](g))).sort((a, b) => open(b) - open(a) || !!b.same - !!a.same);
  return list.length ? list.map(g => `<li class="option${open(g) ? "" : " shut"}"><p class="close ${g.same ? "same" : "similar"}">${g.same ? CLOSE.same : CLOSE.similar}${open(g) ? "" : `, not in ${month()}`}</p>${g.mine ? `<b class="eg">You</b>` : EG}<p class="name">${esc(g.who)}</p><p>${esc(g.what)}</p>
    <dl class="mini"><div><dt>Price each</dt><dd>${esc(g.price || "Ask")}</dd></div><div><dt>Time</dt><dd>${esc(g.hours || "Ask")}</dd></div><div><dt>Group</dt><dd>Up to ${esc(g.group || "?")}</dd></div><div><dt>Months</dt><dd>${span(g.months)}</dd></div><div class="wide"><dt>Speaks</dt><dd>${esc(g.langs || "Ask")}</dd></div></dl></li>`).join("") : `<li class="empty">None of the guides match all of these. Turn one off.</li>`;
}
function viewsList() {
  const m = state.month, away = v => Math.min(Math.abs(v.m - m), 12 - Math.abs(v.m - m)), near = Math.min(...VIEWS.map(away));
  const list = m ? VIEWS.filter(v => away(v) === near) : VIEWS, v = VIEWS[ex.view];
  return `<h3>${m ? `What it looks like in ${month()}` : "What it looks like through the year"}</h3>${m && near ? `<p>We don't have a video from ${month()} yet. This is the closest.</p>` : ""}
    <ul class="views">${list.map(v => { const n = VIEWS.indexOf(v), inside = `<div class="shot">${v.id ? still(v.id, v.pic) : `<img src="${v.img}" alt="" loading="lazy" onerror="this.remove()">`}${v.id ? `<b>Video</b>` : `<b>Photo</b>`}</div><strong>${v.when}</strong><span>${v.text}</span><small>By ${esc(v.by)}</small>`;
      return `<li>${SHARED ? `<a href="${v.id ? yt(v.id, v.sec) : v.page}" target="_blank" rel="noopener">${inside}</a>` : `<button data-view="${n}" aria-pressed="${ex.view === n}">${inside}</button>`}</li>`; }).join("")}</ul>
    ${v && list.includes(v) ? `<div class="stage">${v.id ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0&start=${v.sec || 0}" title="${esc(v.text)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` : `<img src="${v.img}" alt="${esc(v.text)}">`}</div><p class="small-note">${esc(v.text)}, ${v.when}. <a href="${v.id ? yt(v.id, v.sec) : v.page}" target="_blank" rel="noopener">By ${esc(v.by)}</a></p>` : ""}`;
}
const rideSection = () => `<section class="watch"><h3>${custom() ? "The video, part by part" : "The ride, minute by minute"}</h3>
      ${filmBox()}
      ${MINE.parts.length || route !== BASE && route !== EMPTY ? `<div class="follow">${routePic(place() === null ? "" : `<circle class="route-dot-small" r="20" transform="translate(${along(place())})"/>`)}<ol class="steps">${stepList()}</ol></div>` : ""}
      <p class="small-note film-note">${SHARED ? "Here the video opens on YouTube." : place() === null ? "The parts follow the video. Nobody has said where they were filmed yet." : "The parts and the map follow the video. Tap a part to jump to it."}</p>
      <p class="small-note">${custom() ? `Video: <a href="${yt(MINE.video.id)}" target="_blank" rel="noopener">${esc(MINE.video.by || "on YouTube")}</a>.` : `Filmed by <a href="${VIDEO.link}" target="_blank" rel="noopener">${VIDEO.by}</a>, a traveler who paid about 35 US dollars for half a day.`} ${routeNote()}</p></section>`;
function examplePage() {
  const sure = guides().filter(g => g.same && g.months.includes(state.month)).length, ok = !state.month || sure > 0;
  return `${exTop()}
    <header class="place"><p class="where">Jeti-Oguz, Kyrgyzstan<button class="link see-map" data-map>See on the map</button></p><h1>Ride up to the Kok-Jaiyk valley</h1><p>Half a day on horseback, through spruce forest to a wide meadow below snowy peaks.</p></header>
    <div class="answer ${ok ? "same" : "no"}"><p><strong>${!state.month ? "Yes, you can do this trip" : ok ? `Yes, you can do this in ${month()}` : `Not in ${month()}`}</strong></p><p>${!state.month ? "Choose a month to check your dates." : ok ? `${sure} ${sure > 1 ? "guides offer" : "guide offers"} exactly this ride then.` : "None of these guides do this ride then."}</p></div>
    ${rideSection()}
    <section id="views">${viewsList()}</section>
    <section id="guides"><h3>Who can take you</h3><p>The closest match comes first.</p><div class="tags">${Object.entries(FILTERS).map(([k, f]) => `<button data-filter="${k}" aria-pressed="${ex.filters.includes(k)}">${f[0]}</button>`).join("")}</div><ul class="options">${guideList()}</ul></section>
    <section><h3>Was it like the video?</h3><div class="option"><p class="name">9 of 11 travelers said yes ${EG}</p><ul class="know"><li>The meadow was greener than in the video when we went in June.</li><li>The horses walk. Ask before if you want to go faster.</li><li>Bring a jacket. It gets cold when the sun goes behind the peaks.</li></ul></div></section>
    <section><h3>Other rides in this valley</h3><ul>${row(EXPERIENCES.find(x => x.id === "jeti-oguz-ride"))}</ul></section>`;
}
function routeNote() {
  const sat = route.pictured || !route.points.length ? "" : ` Satellite picture: ${CREDIT}.`;
  if (route.loose) return route.points.length ? `The guide tapped in the places.${route.long ? " The dashed lines only join them, they aren't the real path." : ""}${sat}` : "";
  const osm = `The road is the real one, from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>.`;
  if (route.start !== null) return `${route.sample ? osm : ""} The dot follows the times in ${route.sample ? "a made-up recording" : "the guide's recording"}.${sat}`;
  const line = route === BASE || route.sample ? osm : `The route is from the guide's own recording.${sat}`;
  if (place() === null) return line;
  return MINE.own ? `${line} ${ex.mode === "link" || ex.mode === "sample" ? "The guide" : "You"} added the parts. Between two parts, the dot's place is a guess.` : `${line} Where on it each part was filmed is our guess.`;
}
const field = (k, label, hint = "") => `<label>${label}<input data-mine="${k}" maxlength="${FIELDS[k]}" value="${esc(MINE[k])}" autocomplete="off">${hint ? `<small>${hint}</small>` : ""}</label>`;
function exampleForm() {
  return `${exTop()}<header class="place"><h1>Add your trip</h1><p>The guide's side of the page. Everything you enter is saved in this browser. Nothing is sent until you press “Send to the site”.</p></header>
    <form class="ask guide-form" id="guide-form">
      ${videoSection()}
      ${tripSection()}
      ${tapSection()}
      <h3>5. The facts</h3>${field("price", "Price for one person")}${field("hours", "How long it takes")}${field("group", "Most people in a group")}${field("langs", "Languages you speak")}
      <label class="check"><input type="checkbox" data-mine="kids"${MINE.kids ? " checked" : ""}>Children can come</label>
      <h3>6. Months you do this trip</h3><div class="month-pick" role="group" aria-label="Months">${MONTHS.map((n, i) => `<button type="button" data-mymonth="${i + 1}" aria-pressed="${MINE.months.includes(i + 1)}">${n}</button>`).join("")}</div>
      <h3>7. You</h3>${field("who", "Your name, or your company")}${field("contact", "How travelers reach you", "WhatsApp, phone or Instagram. They write to you directly.")}
      <label>Say something about the trip<textarea data-mine="about" rows="4" maxlength="300">${esc(MINE.about)}</textarea></label>
      ${saveSection()}</form>`;
}
function openExample(tab = "page", mode = null, hash = "") {
  if (ex.mode && !mode) loadOwn();
  if (tab === "page" && !mode && custom()) { usePage(JSON.parse(FRESH)); mode = "demo"; } // the example stays the example
  if (tab === "page") Object.assign(videoNote, { text: "", bad: false });
  stopProbe(); ex.mode = mode;
  stopFilm(); ex.tab = tab; ex.sec = 0; ex.view = null; Object.assign(tap, { draft: null, sec: 0, wrong: "" });
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", food: null, example: true });
  setHash(mode === "own" ? "my-page" : mode === "sample" ? "example-guide" : mode === "link" ? hash : "example-ride"); paint(); $("#panel").scrollTop = 0; if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
// Returns true when the click belonged to the example
function exampleClick(d) {
  if (guideClick(d)) return true;
  if (d.guidepage) return openGuide(d.guidepage, SAMPLE_PAGE), true;
  if ("addvideo" in d) return addVideo(), true;
  if (d.keep) return keepDo(d.keep), true;
  if ("example" in d) return openExample(), true;
  if (d.extab === "page" && custom()) return openGuide("own"), true;
  if (d.extab) return openExample(d.extab), true;
  if ("film" in d) return playFrom($("#tap-work") ? tap.draft?.sec ?? tap.sec : film().sec), true;
  if (d.step) return ex.sec = film().steps[d.step].sec, showSecond(), playFrom(ex.sec), $(".film").scrollIntoView({ block: "nearest" }), true;
  if (d.view) { const left = $(".views").scrollLeft; ex.view = ex.view === +d.view ? null : +d.view; try { player?.pauseVideo(); } catch {} $("#views").innerHTML = viewsList(); $(".views").scrollLeft = left; $(".stage")?.scrollIntoView({ block: "nearest" }); return true; }
  if (d.filter) { ex.filters = ex.filters.includes(d.filter) ? ex.filters.filter(f => f !== d.filter) : [...ex.filters, d.filter]; $(`[data-filter="${d.filter}"]`).setAttribute("aria-pressed", ex.filters.includes(d.filter)); $("#guides .options").innerHTML = guideList(); return true; }
  if (d.mymonth) { const m = +d.mymonth, on = MINE.months.includes(m); if (on && MINE.months.length === 1 && !custom()) return true; MINE.months = on ? MINE.months.filter(n => n !== m) : [...MINE.months, m].sort((a, b) => a - b); $(`[data-mymonth="${m}"]`).setAttribute("aria-pressed", !on); savePage(); return true; }
  if ("seepage" in d) { if (custom()) openGuide("own"); else openExample(); (d.seepage === "watch" ? $(".watch") : $("#guides")).scrollIntoView(); return true; }
}
document.addEventListener("input", e => { const k = e.target.dataset.mine; if (k) MINE[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value.trim(), savePage(); });
