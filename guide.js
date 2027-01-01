// What a guide does with a video: tap in where each part was filmed, or add a recording of the route.
// Everything stays in this browser. A recording is read here and never uploaded.
// The route on the page: points are [lat, lon, time]. xy is the same line on the picture (route.jpg)
const FRAME = [10, 4, 430, 712];
const metres = (a, b) => Math.hypot((b[0] - a[0]) * 111320, (b[1] - a[1]) * 111320 * Math.cos(a[0] * Math.PI / 180));
function makeRoute(points, more = {}) {
  let sum = 0; const dist = points.map((p, i) => sum += i ? metres(points[i - 1], p) : 0);
  let xy = points.map(onPicture); const pictured = xy.every(([x, y]) => x > 10 && x < 440 && y > 4 && y < 716);
  if (!pictured) { // somewhere else, so there's no picture: fit the line in the frame
    const lift = points.map(([la, lo]) => [lo * Math.cos(points[0][0] * Math.PI / 180), -la]), xs = lift.map(p => p[0]), ys = lift.map(p => p[1]);
    const l = Math.min(...xs), t = Math.min(...ys), w = Math.max(...xs) - l, h = Math.max(...ys) - t, k = Math.min(350 / (w || 1e-9), 620 / (h || 1e-9));
    xy = lift.map(([x, y]) => [225 + (x - l - w / 2) * k, 360 + (y - t - h / 2) * k]);
  }
  const timed = points.length > 1 && points.every(p => p[2]) && points.at(-1)[2] - points[0][2] > 60000;
  return { points, dist, long: sum, xy, pictured, timed, start: null, ...more };
}
const BASE = makeRoute(ROAD);
let route = BASE;
// A point on the line. go: how far along it is, from 0 to 1
function along(go, line = route.xy) {
  const want = go * route.long; let i = route.dist.findIndex(d => d >= want); if (i < 1) i = go <= 0 ? 1 : route.dist.length - 1;
  const t = Math.max(0, Math.min(1, (want - route.dist[i - 1]) / (route.dist[i] - route.dist[i - 1] || 1)));
  return [0, 1].map(k => line[i - 1][k] + (line[i][k] - line[i - 1][k]) * t);
}
// The spot on the line closest to a tap. The way back often follows the way out, so take the first one after the part before
function nearest([x, y], line, after = 0) {
  const all = line.slice(1).map((b, i) => {
    const a = line[i], w = b[0] - a[0], h = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * w + (y - a[1]) * h) / (w * w + h * h || 1)));
    return { off: Math.hypot(a[0] + w * t - x, a[1] + h * t - y), go: (route.dist[i] + (route.dist[i + 1] - route.dist[i]) * t) / route.long };
  });
  const best = Math.min(...all.map(p => p.off)), close = all.filter(p => p.off <= best * 1.15 + 1e-5);
  return close.find(p => p.go >= after) || close[0];
}
function goAt(time) { // where the recording was at that time
  const p = route.points, i = Math.max(1, p.findIndex(q => q[2] >= time)), t = (time - p[i - 1][2]) / (p[i][2] - p[i - 1][2] || 1);
  return (route.dist[i - 1] + (route.dist[i] - route.dist[i - 1]) * Math.max(0, Math.min(1, t))) / route.long;
}

/* Tapping in the parts */
const tap = { draft: null, sec: 0, wrong: "", routeNote: "" };
const partBefore = d => MINE.parts.filter((p, i) => i !== d.i && p.sec <= d.sec && p.go !== null).at(-1)?.go ?? 0;
const routePic = (dots, kind = "view") => !route.pictured ? (route.points.length || kind === "tap" ? `<div class="route mini" data-mini="${kind}" role="img" aria-label="Map of the route"></div>` : "") : `<svg class="route" viewBox="${FRAME.join(" ")}" role="img" aria-label="The route${route.pictured ? " on a satellite picture" : ""}">${route.pictured ? `<image href="${FILES}route.jpg" width="460" height="720"/>` : ""}<polyline points="${route.xy.join(" ")}" class="under"/><polyline points="${route.xy.join(" ")}"/>${dots}</svg>`;
const numbered = () => MINE.parts.map((p, i) => ({ ...p, n: i + 1 })).filter(p => p.go !== null).map(p => `<g class="route-n" transform="translate(${along(p.go)})"><circle r="26"/><text dy="10">${p.n}</text></g>`).join("");
function tapWork() {
  const d = tap.draft, own = route.start !== null;
  if (!d) return `<label>Second in the video: <output id="tap-clock">${clock(tap.sec)}</output><input type="range" id="tap-sec" min="0" max="${videoLen()}" value="${Math.floor(tap.sec)}"></label><button type="button" class="go" data-tap="new">A new part starts here</button>`;
  return `<div class="tap-card"><h4>${d.i === null ? "New part" : "Change this part"}</h4>
    <label>Starts at <output id="tap-clock">${clock(d.sec)}</output><input type="range" id="tap-sec" min="0" max="${videoLen()}" value="${Math.floor(d.sec)}"></label>
    <label>Name<input id="tap-name" maxlength="40" value="${esc(d.title)}" placeholder="Through the forest" autocomplete="off"></label>
    ${own ? `<p class="tap-ask">Your recording already shows where this is.</p>` : `<p class="tap-ask">${route.pictured ? "Tap where it is" : "Move the map, then tap where it is"}</p>
    <div class="tap-map" id="tap-map">${routePic(`<circle class="route-dot-small tap-dot" r="24" ${d.go === null ? `style="display:none"` : `transform="translate(${along(d.go)})"`}/>`, "tap")}</div><p class="paste-error" id="tap-out" role="alert"></p>
    ${route.loose ? "" : `<label>Or move it along the route<input type="range" id="tap-go" min="0" max="1000" value="${Math.round((d.go ?? partBefore(d)) * 1000)}"></label>`}`}
    ${tap.wrong ? `<p class="paste-error" role="alert">${tap.wrong}</p>` : ""}
    <div class="tap-buttons"><button type="button" class="go" data-tap="save">Save this part</button><button type="button" class="go second" data-tap="cancel">Cancel</button></div></div>`;
}
function tapParts() {
  const list = MINE.parts;
  return `${list.length ? `<div class="follow">${routePic(route.start === null ? numbered() : "", "parts")}<ol class="tap-list">${list.map((p, i) => `<li><b>${i + 1}</b><span><strong>${esc(p.title)}</strong><small>${clock(p.sec)}${p.go === null && route.start === null ? ", no place yet" : ""}</small></span><button type="button" class="link" data-tapedit="${i}" aria-label="Change ${esc(p.title)}">Change</button></li>`).join("")}</ol></div>` : `<p class="empty">No parts yet. Play the video and add the first one.</p>`}
    <div class="tap-foot">${list.length ? `<button type="button" class="link" data-tap="empty">${custom() ? "Remove all parts" : "Remove all and try it yourself"}</button>` : custom() ? "" : `<button type="button" class="link" data-tap="example">Put the example back</button>`}${list.length ? `<button type="button" class="link" data-seepage="watch">See it on the page</button>` : ""}</div>`;
}
const tapSection = () => `<h3>3. The parts of your video</h3><p>Play your video. Each time the place changes, press the button, name the part and tap where it is.</p>${filmBox()}
  <p class="small-note film-note">${SHARED ? "Here the video opens on YouTube. Move the slider to the second where a part starts." : "The slider moves the video too."}</p>
  <div id="tap-work">${tapWork()}</div><div id="tap-parts">${tapParts()}</div>
  <h3>4. A recording of the route, if you have one</h3><p>Many guides record their rides on a phone or a watch, with an app like Strava or Garmin. Save it as a GPX file and add it here. The page then draws the route you really took.</p><div id="tap-route">${tapRoute()}</div>`;
function drawTap(...which) {
  const parts = { work: tapWork, parts: tapParts, route: tapRoute };
  (which.length ? which : Object.keys(parts)).forEach(k => { const el = $("#tap-" + k); if (el) el.innerHTML = parts[k](); });
  if (map) paintMap();
  mountMinis();
}
// The film calls this while it plays
function tapSecond() { if (!$("#tap-work") || tap.draft) return; tap.sec = ex.sec; $("#tap-sec").value = Math.floor(ex.sec); $("#tap-clock").textContent = clock(ex.sec); const go = place(); if (go !== null) mapDot?.setLatLng(along(go, route.points)); }
function placeDraft(go) {
  tap.draft.go = go; mapDot?.setLatLng(along(go, route.points)); const dot = $(".tap-dot"); if (dot) { dot.style.display = ""; dot.setAttribute("transform", `translate(${along(go)})`); } miniDots.tap?.setLatLng(along(go, route.points)); $("#tap-go").value = Math.round(go * 1000);
}
function keepName() { if (tap.draft && $("#tap-name")) tap.draft.title = $("#tap-name").value.trim(); }
function tapDo(what) {
  const d = tap.draft; tap.wrong = "";
  if (what === "new") { try { player?.pauseVideo(); } catch {} tap.draft = { i: null, sec: Math.floor(tap.sec), title: "", go: null, at: null }; }
  if (what === "cancel") tap.draft = null;
  if (what === "remove") { MINE.parts.splice(d.i, 1); tap.draft = null; if (route.loose) relink(); }
  if (what === "empty") { MINE.parts = []; MINE.own = true; tap.draft = null; if (route.loose) relink(); }
  if (what === "example") { MINE.parts = STEPS.map(s => ({ ...s })); MINE.own = false; route = BASE; tap.routeNote = ""; tap.draft = null; }
  if (what === "save") {
    keepName(); const twice = MINE.parts.some((p, i) => i !== d.i && p.sec === d.sec);
    tap.wrong = !d.title ? "Give the part a name." : twice ? "Another part already starts at this second. Move the slider a little." : (route.loose ? !d.at : d.go === null) && route.start === null ? route.pictured ? "Tap the picture where this part is." : "Tap the map where this part is." : "";
    if (!tap.wrong) {
      const old = MINE.parts[d.i], part = { sec: d.sec, go: d.go, at: d.at, title: d.title, text: old?.title === d.title ? old.text : "" };
      if (d.i === null) MINE.parts.push(part); else MINE.parts[d.i] = part;
      MINE.parts.sort((a, b) => a.sec - b.sec); MINE.own = true; tap.draft = null; if (route.loose) relink();
    }
  }
  if (["remove", "empty", "example", "save"].includes(what)) savePage();
  drawTap(); if (tap.draft && what === "new") $("#tap-work").scrollIntoView({ block: "nearest" });
}

/* A recording of the route */
const hour = t => new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Bishkek" });
const lasted = ms => { const m = Math.round(ms / 60000); return m < 60 ? `${m} minutes` : `${Math.floor(m / 60)} h ${m % 60} min`; };
function tapRoute() {
  const r = route, err = tap.routeNote ? `<p class="paste-error" role="alert">${esc(tap.routeNote)}</p>` : "";
  if (r === BASE || r.loose) return `<label class="file">Add a GPX file<input type="file" id="tap-file" accept=".gpx,application/gpx+xml"></label>${err}${custom() ? "" : `<button type="button" class="link sample" data-taproute="sample">No file? Try it with a made-up recording</button>`}`;
  const first = r.points[0][2], last = r.points.at(-1)[2];
  return `<div class="tap-card"><p><strong>${esc(r.name)}</strong> ${r.sample ? EG : ""}</p><p>${(r.long / 1000).toFixed(1)} km${r.timed ? `, ${lasted(last - first)}, from ${hour(first)} to ${hour(last)}` : ". It has no times in it"}</p>
    ${r.timed ? `<p class="tap-ask">Is your video one piece, or cut together?</p><div class="pick"><label><input type="radio" name="cut" data-cut="yes"${r.start === null ? " checked" : ""}>Cut together. I tap the parts on my route</label><label><input type="radio" name="cut" data-cut="no"${r.start === null ? "" : " checked"}>One piece. Follow the times in my recording</label></div>
    ${r.start === null ? "" : `<label>The video starts at <output id="tap-when">${hour(r.start)}</output><input type="range" id="tap-start" min="0" max="${Math.max(0, Math.floor((last - first) / 1000) - videoLen())}" step="15" value="${Math.round((r.start - first) / 1000)}"></label>${routePic(`<circle class="route-dot-small when-dot" r="24" transform="translate(${along(goAt(r.start))})"/>`, "when")}<p class="small-note">The dot shows where you were at that time. In a short video it only moves a little, like you did.</p>`}` : ""}
    <button type="button" class="link sample" data-taproute="remove">Remove the recording</button></div>${err}`;
}
// Keep each part where it was, if the new line passes there
function useRoute(next) {
  const spots = MINE.parts.map(p => p.at || (p.go === null ? null : along(p.go, route.points).slice(0, 2))), back = MINE.parts.map(p => p.go);
  tap.draft = null; tap.wrong = "";
  if (next === EMPTY) { MINE.parts.forEach((p, i) => { p.at = spots[i]; }); relink(); return; }
  route = next; let after = 0, turned = false;
  MINE.parts.forEach((p, i) => {
    p.at = null; if (!spots[i]) return; if (i && back[i] < back[i - 1]) turned = true; // on the way back
    const hit = nearest(spots[i], route.points, turned ? Math.max(after, route.sample ? .5 : 0) : after), at = along(hit.go, route.points);
    p.go = metres(spots[i], at) < 300 ? (after = hit.go) : null;
  });
}
function gpxPoints(text) {
  const doc = new DOMParser().parseFromString(text, "text/xml"), all = ["trkpt", "rtept"].map(t => [...doc.getElementsByTagNameNS("*", t)]).find(l => l.length) || [];
  const points = all.map(p => [+p.getAttribute("lat"), +p.getAttribute("lon"), Date.parse(p.getElementsByTagNameNS("*", "time")[0]?.textContent) || 0]).filter(p => p[0] && p[1] && Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180);
  const step = Math.ceil(points.length / 800); return points.filter((_, i) => i % step === 0 || i === points.length - 1);
}
function readGpx(text, more) {
  const points = gpxPoints(text);
  if (points.length < 2) return "We couldn't find a route in this file. Export it as GPX and try again.";
  const made = makeRoute(points, more); if (made.long < 50) return "This recording doesn't move. Try another one.";
  if (!points.some(inKyrgyzstan)) return "This route isn't in Kyrgyzstan. The page only covers Kyrgyzstan for now.";
  useRoute(made); if (map) fit(); MINE.own = true; return "";
}
// The real road there and back at walking pace, with a break at the top, written as a GPX file
function sampleGpx() {
  let t = Date.UTC(2026, 7, 15, 4, 0); const line = [...ROAD, ...ROAD.slice(0, -1).reverse()], top = ROAD.length;
  return `<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg>${line.map((p, i) => { if (i) t += metres(line[i - 1], p) / 1.5 * 1000; if (i === top) t += 30 * 60000; return `<trkpt lat="${p[0]}" lon="${p[1]}"><time>${new Date(t).toISOString()}</time></trkpt>`; }).join("")}</trkseg></trk></gpx>`;
}

/* Taps and sliders in the form. Clicks return true when they belonged here */
function guideClick(d) {
  if (d.tap) return tapDo(d.tap), true;
  if (d.tapedit) { const p = MINE.parts[d.tapedit]; tap.draft = { i: +d.tapedit, sec: p.sec, title: p.title, go: p.go, at: p.at || null }; tap.wrong = ""; drawTap("work"); $("#tap-work .tap-buttons").insertAdjacentHTML("beforeend", `<button type="button" class="link" data-tap="remove">Remove</button>`); $("#tap-work").scrollIntoView({ block: "start" }); return true; }
  if (d.taproute === "sample") { tap.routeNote = readGpx(sampleGpx(), { name: "Sample recording", sample: true }); savePage(); drawTap(); return true; }
  if (d.taproute === "remove") { useRoute(custom() ? EMPTY : BASE); if (map) fit(); tap.routeNote = ""; savePage(); drawTap(); return true; }
}
document.querySelector("#panel").addEventListener("click", e => {
  const svg = e.target.closest("#tap-map svg"); if (!svg) return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  placeDraft(nearest([p.x, p.y], route.xy, partBefore(tap.draft)).go);
});
document.querySelector("#panel").addEventListener("input", e => {
  const id = e.target.id, v = +e.target.value;
  if (id === "tap-sec") { if (tap.draft) tap.draft.sec = v; else tap.sec = v; ex.sec = v; $("#tap-clock").textContent = clock(v); try { player?.seekTo(v, true); } catch {} }
  if (id === "tap-go") placeDraft(v / 1000);
  if (id === "tap-start") { route.start = route.points[0][2] + v * 1000; $("#tap-when").textContent = hour(route.start); $(".when-dot")?.setAttribute("transform", `translate(${along(goAt(route.start))})`); miniDots.when?.setLatLng(along(goAt(route.start), route.points)); savePage(); }
});
document.querySelector("#panel").addEventListener("change", async e => {
  if (e.target.dataset.cut) { keepName(); route.start = e.target.dataset.cut === "no" ? route.points[0][2] : null; MINE.own = true; tap.wrong = ""; savePage(); drawTap(); $(`[data-cut="${e.target.dataset.cut}"]`).focus({ preventScroll: true }); }
  if (e.target.id === "tap-file" && e.target.files[0]) {
    const file = e.target.files[0];
    try { tap.routeNote = file.size > 30e6 ? "This file is too big. Try a shorter recording." : readGpx(await file.text(), { name: file.name }); } catch { tap.routeNote = "We couldn't read this file. Export it as GPX and try again."; }
    if (!tap.routeNote) savePage(); drawTap();
  }
});
