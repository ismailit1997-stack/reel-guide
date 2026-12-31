// Saves what a guide enters, in their own browser, and turns it into a page with its own link.
// The link carries everything in it, so no server is needed. Data from a link is checked before it's used.
const LIVE = "https://ismailit1997-stack.github.io/reel-guide/original/";
const FRESH = JSON.stringify(MINE);
const FIELDS = { title: 60, place: 60, who: 60, about: 300, price: 40, hours: 40, group: 20, langs: 80, contact: 80 };
const inKyrgyzstan = ([la, lo]) => la > 39.1 && la < 43.4 && lo > 69.2 && lo < 80.4;
const sampleRoute = () => makeRoute(gpxPoints(sampleGpx()), { name: "Sample recording", sample: true });
const keep = { note: "", clear: false };

function packPage(short) { // short: for a link, with fewer points on the route
  const o = { parts: MINE.parts.map(({ sec, go, at, title, text }) => ({ sec, go, at: at || undefined, title, text: text || undefined })), months: MINE.months, kids: MINE.kids, own: MINE.own, video: MINE.video || undefined };
  Object.keys(FIELDS).forEach(k => o[k] = MINE[k]);
  if (route.sample) o.route = "sample";
  else if (route !== BASE && !route.loose) {
    let points = route.points, part = p => p.go;
    if (short) {
      const at = go => { const i = route.dist.findIndex(d => d >= go * route.long); return i < 0 ? points.length - 1 : i; }, step = Math.ceil(points.length / 45);
      const stay = new Set(MINE.parts.filter(p => p.go !== null).map(p => at(p.go))), kept = [...points.keys()].filter(i => i % step === 0 || stay.has(i) || i === points.length - 1), small = makeRoute(kept.map(i => points[i]));
      o.parts.forEach(p => { if (p.go !== null) p.go = small.dist[kept.indexOf(at(p.go))] / small.long; }); points = small.points;
    }
    o.route = points.map(p => [+p[0].toFixed(5), +p[1].toFixed(5), Math.round(p[2] / 1000)]);
    if (!short) o.name = route.name;
  }
  o.parts.forEach(p => { if (p.go !== null) p.go = +p.go.toFixed(4); });
  if (route.start !== null) o.start = Math.round(route.start / 1000);
  return o;
}
function usePage(o) { // returns false when the data makes no sense
  try {
    const num = (n, a, b) => typeof n === "number" && n >= a && n <= b, base = JSON.parse(FRESH);
    if (!Array.isArray(o.parts) || !Array.isArray(o.months)) return false;
    const v = o.video, video = v && /^[\w-]{11}$/.test(v.id) && num(v.len, 1, 14400) ? { id: v.id, len: v.len, title: String(v.title || "").slice(0, 120), by: String(v.by || "").slice(0, 80), tall: !!v.tall } : null;
    if (v && !video) return false;
    const months = YEAR.filter(m => o.months.includes(m));
    const parts = o.parts.slice(0, 40).filter(p => num(p?.sec, 0, video?.len || LENGTH)).map(p => ({ sec: p.sec, go: num(p.go, 0, 1) ? p.go : null, at: Array.isArray(p.at) && num(p.at[0], -90, 90) && num(p.at[1], -180, 180) && inKyrgyzstan(p.at) ? [p.at[0], p.at[1]] : null, title: String(p.title || "Part").slice(0, 40), text: String(p.text || "").slice(0, 120) })).sort((a, b) => a.sec - b.sec);
    let next = video ? EMPTY : BASE;
    if (o.route === "sample") next = sampleRoute();
    else if (o.route) {
      if (!Array.isArray(o.route) || o.route.length < 2 || o.route.length > 1000 || !o.route.every(p => num(p?.[0], -90, 90) && num(p[1], -180, 180) && num(p[2], 0, 1e11)) || !o.route.some(inKyrgyzstan)) return false;
      next = makeRoute(o.route.map(p => [p[0], p[1], p[2] * 1000]), { name: String(o.name || "The guide's recording").slice(0, 80) });
      if (next.long < 50) return false;
    }
    if (next.timed && num(o.start, next.points[0][2] / 1000, next.points.at(-1)[2] / 1000)) next.start = o.start * 1000;
    Object.keys(FIELDS).forEach(k => MINE[k] = typeof o[k] === "string" ? o[k].slice(0, FIELDS[k]) : base[k] || "");
    Object.assign(MINE, { months: months.length || video ? months : base.months, video, kids: !!o.kids, own: !!o.own, parts }); route = next; if (video && next === EMPTY) relink();
    return true;
  } catch { return false; }
}
const toLink = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromLink = s => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)))); } catch { return null; } };

/* In this browser */
const savedPage = () => { try { return JSON.parse(localStorage.getItem("original-guide-page")); } catch { return null; } };
function savePage() {
  if (ex.mode && ex.mode !== "own") return; // somebody else's page is open
  try { localStorage.setItem("original-guide-page", JSON.stringify(packPage())); keep.note = `Saved in this browser at ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.`; }
  catch { keep.note = "Your browser didn't let us save this. Copy the link to keep it."; }
  keep.clear = false; const el = $("#save-note"); if (el) el.textContent = keep.note; const box = $("#link-box"); if (box) box.innerHTML = "";
}
function loadOwn() { if (!usePage(savedPage() || {})) usePage(JSON.parse(FRESH)); }

/* The guide's own page. mode: "own" (mine), "link" (somebody sent it), "sample" (the filled-in example) */
const SAMPLE_PAGE = { who: "Example guide", about: "I grew up in this valley and the horses are ours. We ride slowly, and at the top we stop for tea and bread.", price: "3,500 som", hours: "5 hours, with a tea stop", group: "4", langs: "Kyrgyz, Russian, some English", contact: "Your WhatsApp number goes here", months: [6,7,8,9], kids: true, own: true, route: "sample",
  parts: [
    { sec: 0, go: 0, title: "You meet your horse", text: "I help you up and set the saddle for you." },
    { sec: 13, go: .15, title: "Into the forest", text: "The road is wide, so we can ride side by side." },
    { sec: 20, go: .45, title: "The meadow at the top", text: "We stop here for tea. It's the best place for photos." },
    { sec: 45, go: .6, title: "Slowly home", text: "Same road, but now you see the valley below." } ] };
function openGuide(mode, data, hash, status = null) {
  ex.status = status; // a trip on the site: "yes" when it was approved, "new" when it wasn't yet
  if (mode === "own") { if (ex.mode) { ex.mode = null; loadOwn(); } }
  else if (!data || !usePage(data)) { loadOwn(); state.view = "list"; goHome(); state.error = "This guide's link is broken. Ask them to send it again."; return paint(); }
  openExample("page", mode, hash);
}
function guidePage() {
  const m = ex.mode, open = !state.month || MINE.months.includes(state.month), name = MINE.who || (m === "own" ? "Your name" : "the guide"), none = !MINE.months.length;
  const badge = { own: ["This is your page", "Only you see it, until you send the link to somebody."], link: ["A guide made this page", "They filled in everything about the trip. We haven't checked it."], yes: ["A guide made this page", "We looked at it before it went on the map, but we haven't been on the trip."], new: ["This trip isn't on the map yet", "Only people with this link can see it."], sample: ["This is an example", "It shows what a guide's page can look like. The guide is made up. The video and the road are real."] }[ex.status || m];
  return `<div class="bar-top">${backButton()}${whenBox()}</div><p class="badge region"><strong>${badge[0]}</strong><span>${badge[1]}</span></p>
    <header class="place"><p class="where">${custom() ? esc(MINE.place ? MINE.place + ", Kyrgyzstan" : "Kyrgyzstan") : "Jeti-Oguz, Kyrgyzstan"}<button class="link see-map" data-map>See on the map</button></p><h1>${custom() ? whole(MINE.title || "Your trip") : "Ride up to the Kok-Jaiyk valley"}</h1><p>With ${esc(name)}</p></header>
    ${none ? `<div class="answer similar"><p><strong>Ask when it runs</strong></p><p>No months added yet.</p></div>` : `<div class="answer ${open ? "same" : "no"}"><p><strong>${state.month ? open ? `Yes, you can do this in ${month()}` : `Not in ${month()}` : span(MINE.months)}</strong></p><p>${state.month ? open ? "The guide does this trip then." : `The guide does this trip ${span(MINE.months)}.` : "Choose a month to check your dates."}</p></div>`}${saveBox()}
    ${MINE.about ? `<section><h3>From the guide</h3><p class="says">${esc(MINE.about)}</p></section>` : ""}
    ${rideSection()}
    <section id="guides"><h3>The facts</h3><div class="option"><dl class="mini"><div><dt>Price each</dt><dd>${esc(MINE.price || "Ask")}</dd></div><div><dt>Time</dt><dd>${esc(MINE.hours || "Ask")}</dd></div><div><dt>Group</dt><dd>${MINE.group ? `Up to ${esc(MINE.group)}` : "Ask"}</dd></div><div><dt>Children</dt><dd>${MINE.kids ? "Can come" : "Ask first"}</dd></div><div class="wide"><dt>Speaks</dt><dd>${esc(MINE.langs || "Ask")}</dd></div></dl></div></section>
    ${none ? "" : `<section><h3>When you can go</h3>${bars(MINE.months)}</section>`}
    <section><h3>Ask ${esc(name)}</h3><div class="option"><p class="name contact">${esc(MINE.contact || "No contact added yet")}</p><p>You write to the guide directly.</p></div></section>
    ${custom() ? "" : `<section id="views">${viewsList()}</section>`}
    <section class="own-foot">${m === "own" ? `<button class="go" data-extab="form">Change something</button>` : `<h3>Are you a guide?</h3><p>You can make a page like this for your own trip.</p><button class="go" data-extab="form">Try it</button>`}</section>`;
}
const saveSection = () => `<h3>8. Your page</h3><p>Everything you enter is saved in this browser. To show it to somebody else, send them the link.</p>
  <p class="small" id="save-note" role="status">${esc(keep.note)}</p>
  <button type="button" class="go" data-guidepage="own">See your page</button><button type="button" class="go second" data-keep="link">Get the link</button><div id="link-box" role="status"></div>
  <div class="tap-foot"><button type="button" class="link" data-guidepage="sample">See a filled-in example</button><button type="button" class="link" data-keep="clear">Clear everything</button></div>
  ${sendSection()}`;
async function keepDo(what) {
  if (what === "send") return sendTrip();
  if (what === "clear") {
    if (!keep.clear) { keep.clear = true; $("[data-keep=clear]").textContent = "Tap again to clear everything"; return; }
    try { localStorage.removeItem("original-guide-page"); } catch {} sent.set(null);
    usePage(JSON.parse(FRESH)); keep.clear = false; keep.note = "Cleared. The example is back."; openExample("form"); return;
  }
  const url = (SHARED ? LIVE : location.href.split("#")[0].split("?")[0]) + "#guide-" + toLink(packPage(true)); let copied = false;
  $("#link-box").innerHTML = `<input id="page-link" readonly aria-label="Link to your page" value="${esc(url)}"><p class="small-note">Anyone with the link can see what you entered, also your contact${route === BASE || route.sample || route.loose ? "" : " and your whole route. Check that it doesn't start at your home"}. If you change something later, send a new link.</p>`;
  try { await navigator.clipboard.writeText(url); copied = true; } catch { $("#page-link").select(); }
  const p = document.createElement("p"); p.className = "small"; p.textContent = copied ? "The link is copied. Paste it in a message." : "Copy the link above."; $("#link-box").prepend(p);
}
loadOwn();
