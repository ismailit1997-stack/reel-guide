// The maps in the news, for people who don't know the names yet. The shapes are in news-shapes.js.
// Every piece of news gets a small map of the whole country with its area, road or spot marked. Pressing it shows the same thing on the big map of the news page.
const LEVEL_FILL = { red: "#e2403a", orange: "#f39a3d", yellow: "#f4d64e", note: "#c3ced6" };
const AREA_NAME = { chuy: [42.62, 73.95], "issyk-kul": [41.93, 78.35], naryn: [41.72, 75.9], osh: [40.12, 73.1], "jalal-abad": [41.7, 72.55], batken: [39.86, 70.75], talas: [42.42, 71.75] }; // where the name goes
const COUNTRY = [[39.2, 69.25], [43.27, 80.25]];
const KEEP_CREDIT = `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`;
const shapeCredit = `<p class="map-credit">Shapes on the small maps: ${KEEP_CREDIT}</p>`;

/* What to mark for one piece of news, or for one warning */
const warnKey = o => "w:" + o.text + o.when;
function mapOf(n) { // news.js can say it exactly with map, otherwise it's the places or the regions
  const m = n.map || {}, exact = m.lines || m.points;
  return { title: n.title, news: n, areas: Object.fromEntries((exact ? [] : n.regions || []).map(r => [r, "note"])), lines: (m.lines || []).map(id => NEWS_LINES[id]), points: [...(m.points || []).map(p => NEWS_POINTS[p]), ...(exact ? [] : n.places || []).map(p => WHERE[p])], shut: !!(n.short || m.shut), close: m.close ? WHERE[m.close] : null };
}
const mapOfWarning = o => ({ title: o.text, warning: true, areas: Object.fromEntries(Object.entries(o.by).flatMap(([l, rs]) => rs.map(r => [r, l || "note"]))), lines: [], points: [] });
const hasMap = m => Object.keys(m.areas).length + m.lines.length + m.points.length > 0;

/* The small map. A drawing, so there's nothing to load */
const small = ([lat, lon]) => [(lon - 69.1) * 18, (43.4 - lat) * 24], smallPath = l => "M" + l.map(p => small(p).map(n => n.toFixed(1)).join(" ")).join("L");
let areaPaths = null;
function miniSvg(m) {
  areaPaths ||= Object.entries(AREAS).map(([k, rings]) => [k, rings.map(r => smallPath(r) + "Z").join("")]);
  const on = Object.keys(m.areas), spots = m.close ? [m.close] : m.points;
  const name = (text, [x, y], soft) => { const end = soft || x > 128; return `<text x="${(end ? x - 7 : x + 7).toFixed(1)}" y="${(y + 3.5).toFixed(1)}"${end ? ` text-anchor="end"` : ""}${soft ? ` class="soft"` : ""}>${esc(text)}</text>`; };
  const far = !spots.some(p => kmApart(p, WHERE.bishkek) < 60) && !on.includes("chuy");
  return `<svg class="mini" viewBox="0 0 204 105" aria-hidden="true">${areaPaths.map(([k, d]) => `<path d="${d}" fill-rule="evenodd"${m.areas[k] ? ` style="fill:${LEVEL_FILL[m.areas[k]]}"` : ""}/>`).join("")}${Object.values(LAKES).map(l => `<path class="lake" d="${smallPath(l)}Z"/>`).join("")}
    ${on.length < 3 ? on.map(k => { const [x, y] = small(AREA_NAME[k]); return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle">${esc(k === "chuy" ? "Chuy" : REGIONS[k])}</text>`; }).join("") : ""}${m.close ? "" : m.lines.map(l => `<path class="way${m.shut ? " shut" : ""}" d="${smallPath(l.line)}"/>`).join("")}${far ? `<circle class="soft" cx="${small([42.87, 74.6])[0]}" cy="${small([42.87, 74.6])[1]}" r="2"/>${name("Bishkek", small([42.93, 74.6]), true)}` : ""}
    ${spots.map(p => { const c = small([p.lat, p.lon]); return `<circle class="${m.shut ? "shut" : "spot"}" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="4.5"/>${name(p.name.split(",")[0], c)}`; }).join("")}</svg>`;
}
const markedNames = m => andList([...Object.keys(m.areas).map(r => REGIONS[r]), ...m.lines.map(l => l.name), ...m.points.map(p => p.name)]);
const mini = (m, key) => hasMap(m) ? `<button class="mini-map" data-newsshow="${esc(key)}" aria-label="${esc(`Show on the big map: ${markedNames(m)}`)}">${miniSvg(m)}</button>` : "";
const miniNews = n => mini(mapOf(n), n.id), miniWarning = o => mini(mapOfWarning(o), warnKey(o));

/* The big map: which part is chosen, and what that means in words */
function mapNow() { // everything at once, all closed places, or one piece of news
  const warn = warnings(), list = newsNow(), one = list.find(n => n.id === news.show), w = warn.find(o => warnKey(o) === news.show);
  if (one && hasMap(mapOf(one))) return mapOf(one); if (w) return mapOfWarning(w);
  const shut = list.filter(n => n.short).map(mapOf); if (news.show === "shut" && shut.length) return { title: "Closed or not allowed", group: shut, areas: {}, lines: [], points: [] };
  news.show = ""; const areas = {}; warn.forEach(o => Object.entries(o.by).forEach(([l, rs]) => rs.forEach(r => { if (!areas[r] || RANK[l] < RANK[areas[r] === "note" ? "" : areas[r]]) areas[r] = l || "note"; })));
  return { all: true, areas, group: list.map(mapOf).filter(m => !m.close && (m.shut || m.lines.length || m.news.map)), lines: [], points: [] };
}
function mapKey(m) { // what the colours mean. Also the text for people who can't see the map
  const at = l => Object.keys(REGIONS).filter(r => l ? m.areas[r] === l : !m.areas[r]).map(r => REGIONS[r]), row = (mark, word, names) => names.length ? `<li><i class="${mark}"></i><span><strong>${word}:</strong> ${esc(andList(names))}</span></li>` : "", group = m.group || [m];
  const areas = m.all || m.warning, names = (test, get) => [...new Set(group.filter(test).flatMap(get))];
  return `<ul class="map-key">${areas && !fresh("storm") ? `<li>We couldn't get today's warnings, so the areas have no colour.</li>` : areas ? ["red", "orange", "yellow"].map(l => row(l, l[0].toUpperCase() + l.slice(1) + " warning", at(l))).join("") + row("note", "Notice", at("note")) + row("none", m.all ? "No warning" : "Not in this warning", at("")) : row("note", "Area", at("note"))}
    ${row("dot shut", "Closed or not allowed", names(g => g.shut, g => g.points.map(p => p.name.split(",")[0])))}${row("dot spot", "Good to know", names(g => !g.shut, g => g.points.map(p => p.name)))}${row("line shut", "Closed road", names(g => g.shut, g => g.lines.map(l => l.name)))}${row("line", "Snow or ice on the road", names(g => !g.shut, g => g.lines.map(l => l.name)))}</ul>`;
}
function newsMapPart() {
  if (!window.L) return ""; const m = mapNow(), warn = warnings(), chip = (key, text, mark = "") => `<button data-newsshow="${esc(key)}" aria-pressed="${news.show === key}">${mark}${esc(text)}</button>`;
  const single = news.show && !["shut", ...warn.map(warnKey)].includes(news.show);
  return `<section class="map-part"><header><h2>Where it is</h2><p>${m.all ? "Colours show the weather warnings. Press an area or a pin to read what's going on there." : `<strong>${esc(m.title)}</strong>${m.warning && Object.keys(m.areas).length < 7 ? ". The other areas aren't in this warning." : ""}`}</p>${m.all || m.warning ? exampleNote() : ""}</header>
    <div class="map-chips" role="group" aria-label="Show on the map">${chip("", "Everything")}${warn.map(o => chip(warnKey(o), o.text, `<i class="${o.top || "note"}"></i>`)).join("")}${newsNow().some(n => n.short) ? chip("shut", "Closed or not allowed", `<i class="shut"></i>`) : ""}${single ? chip(news.show, m.title) : ""}</div>
    <div id="news-map-slot"></div><div id="news-tell" role="status"></div>${mapKey(m)}${news.from && news.show ? `<button class="link" data-newsback>Back to where you were reading</button>` : ""}</section>`;
}
const nmap = { el: null, map: null, on: null, land: null, city: null, was: "", pressed: null, water: [] };
function placeNewsMap() { // the page around it gets drawn again and again, the map itself moves along
  const slot = document.querySelector("#news-map-slot"); if (!slot || !window.L) return;
  if (!nmap.el) {
    nmap.el = document.createElement("div"); nmap.el.className = "news-map"; nmap.el.setAttribute("role", "region"); nmap.el.setAttribute("aria-label", "Map of the news"); slot.append(nmap.el);
    const m = nmap.map = L.map(nmap.el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .1, zoomDelta: 1, maxZoom: 17, scrollWheelZoom: false, dragging: !phone.matches, touchZoom: !phone.matches, doubleClickZoom: !phone.matches }).fitBounds(COUNTRY, { animate: false });
    L.control.attribution({ prefix: false }).addTo(m).addAttribution(KEEP_CREDIT); nmap.land = layer("land"); nmap.city = layer("city"); nmap.on = L.layerGroup().addTo(m);
  } else if (nmap.el.parentNode !== slot) slot.append(nmap.el);
  nmap.map.invalidateSize({ pan: false }); paintNewsMap();
}
function areaCard(r) { // what you read after pressing an area
  const warn = warnings(r), list = newsNow().filter(n => !n.all && ((n.regions || []).includes(r) || (n.places || []).some(p => REGION_OF[p] === r)));
  return `<strong>${esc(REGIONS[r])}</strong>${warn.length ? `<ul>${warn.map(o => `<li><i class="${o.top || "note"}"></i>${esc(o.text)}</li>`).join("")}</ul>` : `<p>${fresh("storm") ? NEWS_EXAMPLE ? `No weather warning on ${dayName(exampleDay())}.` : "No weather warning right now." : "We couldn't get today's warnings."}</p>`}${list.length ? `<ul>${list.map(n => `<li><i class="${n.short ? "shut" : "plain"}"></i>${esc(n.title)}</li>`).join("")}</ul>` : ""}`;
}
function tells(shape, text) { // pressing it shows the text: in a balloon on the map, or under it on a phone, where a balloon would cover everything
  if (!phone.matches) return shape.bindPopup(text, { className: "news-pop", maxWidth: 260 });
  return shape.on("click", () => { const box = document.querySelector("#news-tell"); if (box) box.innerHTML = `<div class="news-pop">${typeof text === "function" ? text() : text}</div>`; nmap.pressed?.setStyle?.({ weight: 1.2, opacity: .55 }); nmap.pressed = shape instanceof L.Polygon ? shape.setStyle({ weight: 3.5, opacity: 1 }).bringToFront() : null; nmap.water.forEach(w => w.bringToFront()); });
}
function paintNewsMap() {
  const { map: M, on } = nmap, m = mapNow(), group = m.group || [m], close = m.close, all = [], pins = [];
  on.clearLayers(); M.closePopup(); nmap.pressed = null; nmap.water = []; nmap.el.classList.toggle("streets", !!close); M.removeLayer(close ? nmap.land : nmap.city); (close ? nmap.city : nmap.land).addTo(M);
  if (!close) {
    L.polygon([[[-60, -170], [-60, 170], [80, 170], [80, -170]], ...Object.values(AREAS).flat()], { stroke: false, fillColor: "#0f1113", fillOpacity: .78, interactive: false }).addTo(on);
    Object.entries(AREAS).forEach(([r, rings]) => { const l = m.areas[r]; tells(L.polygon(rings, { color: "#fff", weight: 1.2, opacity: .55, fillColor: LEVEL_FILL[l] || "#fff", fillOpacity: l ? .74 : .02 }).addTo(on), () => areaCard(r)); });
    nmap.water = Object.values(LAKES).map(l => L.polygon(l, { stroke: false, fillColor: "#3b93b8", fillOpacity: .9, interactive: false }).addTo(on));
    Object.entries(AREA_NAME).forEach(([r, at]) => L.marker(at, { interactive: false, keyboard: false, icon: L.divIcon({ className: `area-name${m.areas[r] ? " on" : ""}`, iconSize: [0, 0], html: `<span>${esc(r === "chuy" ? "Chuy" : REGIONS[r])}</span>` }) }).addTo(on));
  }
  const name = (layer, text, side = "right", keep = true) => layer.bindTooltip(esc(text), { permanent: keep, direction: side, offset: side === "right" ? [10, 0] : side === "left" ? [-10, 0] : [0, -10], className: "pin-label" });
  group.forEach(g => {
    const tell = g.news ? `<strong>${esc(g.title)}</strong><p>${esc(g.news.text)}</p>` : "";
    g.lines.forEach(l => { const under = L.polyline(l.line, { color: "#0f1113", weight: 9, opacity: .6, interactive: false }).addTo(on); const way = L.polyline(l.line, { color: g.shut ? "#ff5f52" : "#fff", weight: 4.5 }).addTo(on); nmap.water.push(under, way); tells(way, tell); if (m === g) name(way, l.name, "top", !phone.matches); all.push(way.getBounds()); });
    g.points.forEach(p => { const pin = tells(L.marker(p, { alt: p.name, icon: L.divIcon({ className: `news-pin${g.shut ? " shut" : ""}`, iconSize: phone.matches ? [16, 16] : [20, 20] }) }).addTo(on), tell); pins.push([pin, p, m === g || g.shut]); });
  });
  if (!close && !m.points.some(p => kmApart(p, WHERE.bishkek) < 30)) name(L.marker(WHERE.bishkek, { interactive: false, keyboard: false, icon: L.divIcon({ className: "town", iconSize: [8, 8] }) }).addTo(on), "Bishkek", "top");
  const p = news.place && WHERE[news.place]; if (p && !close && news.place !== "bishkek" && !m.points.includes(p)) name(L.marker(p, { interactive: false, keyboard: false, icon: L.divIcon({ className: "town on", iconSize: [14, 14] }) }).addTo(on), p.name, p.lon > 77.5 ? "left" : "right");
  fitNewsMap(close, all); labelPins(pins, name);
}
function labelPins(pins, name) { // a name that would cover a pin or another name only shows when you point at its pin
  const taken = pins.map(([pin]) => [pin, pin.getElement().getBoundingClientRect()]), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  pins.forEach(([pin, p, show]) => {
    const text = p.name.split(",")[0], sides = show ? p.lon > 77.5 ? ["left", "right"] : ["right", "left"] : [];
    for (const side of sides) { name(pin, text, side); const b = pin.getTooltip().getElement().getBoundingClientRect(); if (!taken.some(([q, r]) => q !== pin && hit(b, r))) { taken.push([null, b]); return; } pin.unbindTooltip(); }
    name(pin, text, "top", false);
  });
}
function fitNewsMap(close, all) {
  const M = nmap.map;
  const view = close ? "streets" : "country"; if (nmap.was !== view + M.getSize() || close) { nmap.was = view + M.getSize(); if (close) M.fitBounds(all.reduce((b, x) => b.extend(x), L.latLngBounds(all[0])), { animate: false, padding: phone.matches ? [30, 30] : [70, 70], maxZoom: 16 }); else M.fitBounds(COUNTRY, { animate: false, padding: [2, 6] }); }
}
const showChip = () => { const c = document.querySelector(".map-chips [aria-pressed=true]"); if (!c) return; c.parentNode.scrollLeft = c.offsetLeft - c.parentNode.offsetLeft - 16; c.focus({ preventScroll: true }); };
document.addEventListener("click", e => {
  const b = e.target.closest?.("[data-newsshow], [data-newsback]"); if (!b || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault();
  const move = el => el?.scrollIntoView({ block: el.matches(".map-part") ? "start" : "center", behavior: calm.matches ? "instant" : "smooth" });
  if ("newsback" in b.dataset) { const back = document.querySelector(`.mini-map[data-newsshow="${CSS.escape(news.from)}"]`); news.from = ""; back?.focus({ preventScroll: true }); return move(back); }
  const key = b.dataset.newsshow, chip = b.closest(".map-chips"); news.show = key; news.from = !chip && b.closest(".news-page") ? key : "";
  if (document.body.dataset.view !== "news") { news.place = ""; goView("news"); return setTimeout(() => { move(document.querySelector(".map-part")); showChip(); }, 60); }
  const x = chip?.scrollLeft; drawNews(); if (chip) { const c = document.querySelector(".map-chips"); c.scrollLeft = x; return c.querySelector("[aria-pressed=true]")?.focus({ preventScroll: true }); }
  move(document.querySelector(".map-part")); showChip();
});
