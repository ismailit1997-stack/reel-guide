// A guide's own trip: any YouTube video, with places tapped on a real map instead of on the example road.
// Without a recording the route is only the tapped places, joined by straight dashed lines (loose).
const EMPTY = { points: [], dist: [], long: 0, xy: [], pictured: false, loose: true, timed: false, start: null };
const custom = () => !!MINE.video;
const videoLen = () => MINE.video?.len || LENGTH;
function relink() { // rebuild the loose route from the places that were tapped
  const on = MINE.parts.filter(p => p.at);
  route = on.length ? makeRoute((on.length < 2 ? [on[0], on[0]] : on).map(p => p.at), { loose: true, pictured: false }) : EMPTY;
  MINE.parts.forEach(p => { p.go = p.at && route.long ? route.dist[on.indexOf(p)] / route.long : p.at ? 0 : null; });
}

/* 1. The video */
const videoNote = { text: "", bad: false };
let probe = null;
function videoSection() {
  const v = MINE.video;
  return `<h3>1. Your video</h3><div class="up"><div class="shot">${still(v?.id || VIDEO.id, "mqdefault")}</div><p>${v ? `<strong>${esc(v.title || "Your video")}</strong><br>${clock(v.len)} long${v.by ? `, by ${esc(v.by)}` : ""}` : `<strong>Horseback riding in the Kyrgysz Mountains</strong><br>${EG} A traveler's video, 59 seconds.`}</p></div>
    <label>${v ? "Use another video" : "Add your own"}<input id="video-link" inputmode="url" autocomplete="off" placeholder="YouTube link"><small>${v && MINE.parts.length ? "A new video removes the parts you tapped in. " : ""}Use a video you filmed yourself, or ask the person who did. It can be unlisted on YouTube.</small></label>
    <button type="button" class="go" data-addvideo>Use this video</button><p id="video-note" class="${videoNote.bad ? "paste-error" : "small"}" role="status">${videoNote.text}</p><div id="video-probe"></div>`;
}
const tripSection = () => custom()
  ? `<h3>2. Your trip</h3>${field("title", "Name of the trip")}${field("place", "Where it is", "The valley, lake or nearest village.")}`
  : `<h3>2. Your trip</h3><p>This is the example ride, up to the Kok-Jaiyk valley. Add your own video above to describe your own trip.</p>`;
function sayVideo(text, bad = true) { Object.assign(videoNote, { text, bad }); const p = $("#video-note"); if (p) { p.className = bad ? "paste-error" : "small"; p.innerHTML = text; } }
function stopProbe() { if (!probe) return; clearInterval(probe.timer); try { probe.player?.destroy(); } catch {} probe = null; const b = $("#video-probe"); if (b) b.innerHTML = ""; }
async function addVideo() {
  const text = $("#video-link").value.trim(), link = readLink(text); stopProbe();
  if (link?.from === "Instagram" || link?.share || link?.from === "TikTok") return sayVideo("Videos on Instagram and TikTok can't tell the page which second is playing, so the map can't follow them. Put the same video on YouTube and add that link.");
  if (!link?.id) return sayVideo("That isn't a link to a YouTube video. In YouTube, tap Share, then Copy link, and paste it here.");
  if (SHARED) return sayVideo(`Videos can't play on this copy of the page. <a href="${LIVE}#add-trip" target="_blank" rel="noopener">Open the full page</a> to add your own.`);
  const mine = probe = { player: null, timer: null }; stopFilm(); sayVideo("Looking for the video.", false);
  try { await youtube(); } catch { probe = null; return sayVideo("We couldn't reach YouTube. Check your connection and try again."); }
  if (probe !== mine || !$("#video-probe")) return;
  $("#video-probe").innerHTML = `<div class="film"><div id="probe"></div></div>`; let tries = 0;
  mine.player = new YT.Player("probe", { host: "https://www.youtube-nocookie.com", videoId: link.id, width: "100%", height: "100%", playerVars: { playsinline: 1, rel: 0 }, events: {
    onError: () => { if (probe !== mine) return; stopProbe(); sayVideo("This video can't play here. It may be private or deleted, or its owner has turned off playing on other pages."); },
    onReady: e => { mine.timer = setInterval(() => {
      if (probe !== mine || !$("#video-probe")) return clearInterval(mine.timer);
      const len = Math.floor(e.target.getDuration?.() || 0), d = e.target.getVideoData?.() || {};
      if (len) { stopProbe(); return useVideo({ id: link.id, len: Math.min(len, 14400), title: String(d.title || "").slice(0, 120), by: String(d.author || "").slice(0, 80), tall: /\/shorts\//.test(text) }); }
      if (++tries === 20) sayVideo("Press play on the video once, so we can see how long it is.", false);
    }, 300); } } });
}
function useVideo(video) {
  if (!custom()) Object.assign(MINE, { price: "", hours: "", group: "", langs: "", months: [], kids: false }); // the example's answers
  Object.assign(MINE, { video, parts: [], own: true }); if (route === BASE || route.sample || route.loose) route = EMPTY; route.start = null;
  Object.assign(videoNote, { text: "Your video is in. Now tell us about the trip.", bad: false });
  sent.set(null); // another video is another trip
  savePage(); openExample("form"); $("#video-note").scrollIntoView({ block: "center" });
}

/* Small maps, for routes that aren't on the saved picture */
let minis = [];
const miniDots = {};
const miniPin = (at, name, n = "") => L.marker(at, { interactive: false, keyboard: false, icon: L.divIcon({ className: name, iconSize: [26, 26], html: `<span>${n}</span>` }) });
function mountMinis() {
  minis = minis.filter(m => m.getContainer().isConnected || (m.remove(), false)); if (!map) return;
  document.querySelectorAll("[data-mini]:not(.leaflet-container)").forEach(el => {
    const kind = el.dataset.mini, tapping = kind === "tap", line = route.points.map(p => [p[0], p[1]]);
    const m = L.map(el, tapping ? { maxZoom: 16, zoomSnap: .5 } : { zoomControl: false, dragging: false, touchZoom: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, attributionControl: false, zoomSnap: .25 });
    minis.push(m); delete miniDots[kind];
    const sat = SHARED ? L.imageOverlay(FILES + "map.jpg", [[EDGE.n, EDGE.w], [EDGE.s, EDGE.e]], { attribution: CREDIT }) : L.tileLayer("https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg", { maxNativeZoom: 13, maxZoom: 16, attribution: CREDIT });
    if (tapping) {
      m.attributionControl.setPrefix(false);
      if (SHARED) sat.addTo(m); else { const names = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 16, attribution: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>` }).addTo(m); L.control.layers({ "Map": names, "Satellite": sat }, null, { collapsed: false }).addTo(m); }
    } else sat.addTo(m);
    if (line.length > 1) { L.polyline(line, { color: "#fff", weight: 7, opacity: .9 }).addTo(m); L.polyline(line, { color: "#b3203a", weight: 3.5, dashArray: route.loose ? "2 8" : null }).addTo(m); }
    if (kind !== "when") MINE.parts.forEach((p, i) => { if (p.go !== null && route.start === null && !(tapping && tap.draft.i === i)) miniPin(along(p.go, route.points), "mini-n", i + 1).addTo(m); });
    const d = tap.draft, at = tapping ? d.at || (d.go !== null ? along(d.go, route.points) : null) : kind === "view" ? (place() === null ? null : along(place(), route.points)) : kind === "when" ? along(goAt(route.start), route.points) : null;
    if (tapping && d.at && route.loose || tapping && !line.length || line.length) m.fitBounds(line.length ? (d?.at && tapping ? [...line, d.at] : line) : d?.at ? [d.at, d.at] : [[39.9, 70.2], [43, 79.8]], { animate: false, padding: line.length ? [24, 24] : [0, 0], maxZoom: 13 });
    if (at) miniDots[kind] = miniPin(at, "mini-dot").addTo(m);
    if (tapping) m.on("click", e => placeAt([+e.latlng.lat.toFixed(5), +e.latlng.lng.toFixed(5)], m));
  });
}
function placeAt(at, m) {
  const say = $("#tap-out"); say.textContent = "";
  if (!inKyrgyzstan(at)) { say.textContent = "That's outside Kyrgyzstan. The page only covers Kyrgyzstan for now."; return; }
  if (!route.loose) { placeDraft(nearest(at, route.points, partBefore(tap.draft)).go); at = along(tap.draft.go, route.points); }
  else { tap.draft.at = at; mapDot?.setLatLng(at); }
  if (miniDots.tap) miniDots.tap.setLatLng(at); else miniDots.tap = miniPin(at, "mini-dot").addTo(m);
}
