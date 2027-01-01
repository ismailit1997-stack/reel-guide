// The map of one trip, opened from a reel: the road from Bishkek on the map, and under it what you need to know about that trip.
// The road and the stops come from drive.js, the rest from the place's own facts (INFO, COSTS, ROADS). tripOn.id is the place while this map is open
const tripOn = { id: "", reel: "", sec: 0, lines: null, pins: {} };
const TRIP_END = { "ala-kul": "karakol", arashan: "karakol", "issyk-kul": "cholpon-ata" }; // the road ends here
const TRIP_ON = { "ala-kul": "on foot", arashan: "in a 4x4 or on foot" }; // and this is how it goes on
function tripRoad(id) { // the drive from Bishkek, with the stops that take less than half an hour extra
  const to = TRIP_END[id] || id; if (id === "bishkek" || !canDrive(to)) return null;
  const was = { from: drive.from, to: drive.to, side: drive.side, stops: drive.stops }; Object.assign(drive, { from: "bishkek", to, side: "south", stops: [] });
  const p = plan(); Object.assign(drive, was);
  // Not the other shore of the lake, and not two numbers on top of each other
  const line = lineOf(p), km = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 82), near = []; p.near.forEach(s => { const at = [s.lat, s.lon]; if (s.extraMin < 30 && STOPS[s.id].place !== id && line.some(q => km(q, at) < 25) && ![...near.map(n => [n.lat, n.lon]), pointOf(to)].some(q => km(q, at) < 9)) near.push(s); });
  const on = near.length > 6 ? [...near].sort((a, b) => a.extraMin - b.extraMin).slice(0, 6).sort((a, b) => a.at - b.at) : near;
  return { to, line, go: p.go, km: p.km, on };
}
function tripView(id, road) {
  const w = WHERE[id], info = spotOn(id) ? id : w.part, p = INFO[info], r = WATCH.find(r => r.id === tripOn.reel && r.place === id), x = EXPERIENCES.find(x => x.id === w.exp), ms = r ? monthsOf(r) : w.months || x?.months || spotMonths(info), best = r ? bestOf(r) : w.best || x?.best || [], when = best.length ? best : ms, days = r ? daysOf(r) : w.days, // the same answers as beside the reel
     cost = COSTS[id] || COSTS[info], time = ROADS[id] || ROADS[info], reels = spotReels(info), name = esc(w.name);
  const box = (kind, title, big, small) => `<div class="sec-${kind}"><dt>${icon(kind)}${title}</dt><dd>${big}${small ? `<small>${small}</small>` : ""}</dd></div>`;
  return `<div class="trip-top">${tripOn.reel ? `<button class="trip-back" data-tripback>← Back to the reel</button>` : ""}<button class="peek-x" data-closepeek aria-label="Close, and see the whole map">×</button></div>
    <h2 tabindex="-1">${road ? `Bishkek to ${name}` : name}</h2>
    ${road ? `<p class="trip-line">${Math.round(road.km / 10) * 10 || Math.round(road.km)} km by road${TRIP_END[id] ? ` to ${esc(placeName(road.to))}` : ""}, about ${hours(road.go)} of driving without stops.${TRIP_ON[id] ? ` The rest is ${TRIP_ON[id]}.` : ""}</p>` : ""}
    <dl class="trip-facts">${box("when", "Best time", when.length === 12 ? "All year" : span(when))}${days ? box("way", road ? "From Bishkek" : "Stay", days >= 7 ? "A week" : count(days, "day"), road ? "there and back" : "is enough") : ""}${cost ? box("cost", cost[0], cost[1].replace(/^(From|About|Up to) (.*)|^.*$/, (all, lead, rest) => `${lead ? `<small>${lead}</small>` : ""}${money(rest || all, { about: true })}`)) : ""}${box("hard", "How hard", hardOf(info))}</dl>
    ${reelNews(id)}${state.month && !ms.includes(state.month) ? `<p class="heads">${month()} is outside the usual season.</p>` : ""}${w.tip ? `<p class="heads">${money(esc(w.tip))}</p>` : ""}${p.permit.need ? `<p class="heads"><strong>${esc(p.permit.need)}</strong> ${esc(p.permit.text)}</p>` : ""}
    <div class="trip-go"><a class="go" ${spotTo(info)}>Everything about ${esc(WHERE[info].name)}</a>${road ? `<button class="go second" data-tripdrive="${road.to}">Plan this drive</button>` : ""}</div>
    <h3>${road ? "Ways to get there" : "Getting there and around"}</h3>${spotWays(p)}
    ${road?.on.length ? `<h3>Stops on the way</h3><ol class="trip-stops">${road.on.map((s, i) => `<li><button data-tripstop="${s.id}"><b>${i + 1}</b><span><strong>${esc(s.name)}</strong><small>${s.extraMin < 5 ? "Right by the road" : `${hours(s.extraMin)} of extra driving`}</small><span>${esc(s.text)}</span></span></button></li>`).join("")}</ol>` : ""}
    ${reels.length ? `<button class="link trip-reels" data-triple="${info}">Watch ${reels.length === 1 ? "the reel" : `all ${reels.length} reels`} from here</button>` : ""}`;
}
function openTrip(id, from = {}) { // from: the reel to go back to
  closePeek(); if (!WHERE[id] || WHERE[id].none || !wideMap) return;
  const road = tripRoad(id), w = WHERE[id]; Object.assign(tripOn, { id, reel: from.reel || "", sec: from.sec || 0, pins: {} }); peek.ids = [id];
  $("#explore").classList.add("trip"); $("#peek").innerHTML = tripView(id, road); $("#peek").scrollTop = 0; $("#explore").scrollTop = 0; bubbles.clearLayers();
  const all = tripOn.lines = L.layerGroup().addTo(wideMap), name = (at, text, up, on) => L.marker(at, { interactive: false, zIndexOffset: 800, alt: text, icon: L.divIcon({ className: `pin${on ? " live-pin" : ""}`, iconSize: on ? [26, 26] : [18, 18] }) }).addTo(all).bindTooltip(esc(text), { permanent: true, direction: up ? "top" : "bottom", offset: [0, (on ? 14 : 9) * (up ? -1 : 1)], className: "pin-label" });
  wideMap.invalidateSize({ pan: false });
  if (!road) { name([w.lat, w.lon], w.name, true, true); wideMap.setView([w.lat, w.lon], w.city ? 12 : 10, { animate: false }); }
  else {
    wideMap.attributionControl.addAttribution(TRIP_CREDIT);
    L.polyline(road.line, { color: "#0f1113", weight: 8, opacity: .55, interactive: false }).addTo(all); L.polyline(road.line, { color: "#fff", weight: 4, interactive: false }).addTo(all);
    if (TRIP_ON[id]) L.polyline([pointOf(road.to), [w.lat, w.lon]], { color: "#fff", weight: 4, dashArray: "1 9", interactive: false }).addTo(all);
    const a = pointOf("bishkek"), b = TRIP_END[id] && !TRIP_ON[id] ? pointOf(road.to) : [w.lat, w.lon]; name(a, "Bishkek", a[0] >= b[0]); name(b, w.name, b[0] > a[0], true);
    road.on.forEach((s, i) => { tripOn.pins[s.id] = L.marker([s.lat, s.lon], { alt: s.name, riseOnHover: true, zIndexOffset: 400, icon: L.divIcon({ className: "drive-pin", iconSize: [24, 24], html: i + 1 }) }).addTo(all).bindTooltip(esc(s.name), { direction: "top", offset: [0, -12], className: "pin-label" }).on("click", () => tripStop(s.id)); });
    wideMap.fitBounds(L.latLngBounds([...road.line, b]), { animate: false, maxZoom: 11, paddingTopLeft: [64, 44], paddingBottomRight: [84, 52] });
  }
  $("#peek h2").focus({ preventScroll: true });
}
const TRIP_CREDIT = `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`;
function closeTrip() { if (!tripOn.id) return; tripOn.lines?.remove(); wideMap.attributionControl.removeAttribution(TRIP_CREDIT); Object.assign(tripOn, { id: "", reel: "", lines: null, pins: {} }); $("#explore").classList.remove("trip"); wideMap.invalidateSize({ pan: false }); }
function tripStop(id) { // the same stop on the map and in the list
  const b = $(`#peek [data-tripstop="${id}"]`); document.querySelectorAll("#peek [data-tripstop]").forEach(x => x.classList.toggle("on", x === b)); b?.scrollIntoView({ block: "nearest", behavior: calm.matches ? "instant" : "smooth" });
  Object.entries(tripOn.pins).forEach(([k, m]) => { m.getElement()?.classList.toggle("on", k === id); k === id ? m.openTooltip() : m.closeTooltip(); });
}
$("#peek").addEventListener("click", e => {
  const d = e.target.closest("button")?.dataset; if (!d || !tripOn.id) return;
  if ("tripback" in d) { const { reel, sec } = tripOn; closePeek(); return openWatch(reel, sec); }
  if (d.tripstop) { tripStop(d.tripstop); return wideMap.panTo(tripOn.pins[d.tripstop].getLatLng(), { animate: !calm.matches }); }
  if (d.tripdrive) { closePeek(); Object.assign(drive, { from: "bishkek", to: d.tripdrive, side: "south", stops: [] }); return goView("drive"); }
  if (d.triple) { const id = d.triple; closePeek(); clearPick(); clearTrip(); pick.place = spotParts(id).join("+"); return openWatch(spotReels(id)[0].id); }
});
