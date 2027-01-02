const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MATCH = { named: "Named in the reel", self: "Posted the reel", found: "Not from the reel, found separately", none: "No guide needed" };
const CLOSE = { same: "The same trip", similar: "A similar trip" };
const CREDIT = '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless by EOX</a>, Copernicus data 2016 & 2017';
const state = { view: "home", month: 0, days: 0, tag: "", text: "", exp: null, answer: null, pick: null, reel: null, pasted: null, unknown: null, error: "", link: "", reelsOn: false, version: 0, moment: null, example: false, food: null, opening: null, place: null, ride: null, from: null, more: [] };
// The shared page (see index.html there) uses a saved map picture and links to Instagram, because its host blocks both.
const SHARED = "shared" in document.documentElement.dataset;
// Addresses. A page is #name after the address of the site. Only a place, places/<id>/, and a page about one trip, trips/<name>/, have a real address of their own, because Google
// doesn't read what comes after a #. Those files are made by make-pages.mjs. The base keeps pictures and links right on every address
const WEB = !SHARED && /^http/.test(location.protocol), ROOT = WEB ? new URL("./", document.baseURI).href : "";
if (WEB) (document.querySelector("base") || document.head.appendChild(document.createElement("base"))).href = ROOT;
const address = name => !WEB ? "#" + name : name.startsWith("place-") ? `${ROOT}places/${name.slice(6)}/` : rideOn(name.slice(5)) && name.startsWith("ride-") ? `${ROOT}trips/${name.slice(5)}/` : name.startsWith("sight-") && sightOn(name.slice(6)) ? `${ROOT}sights/${name.slice(6)}/` : ["when-to-go", "is-kyrgyzstan-safe", "what-to-eat", "bishkek-bazaars", "bishkek-landmarks"].includes(name) ? `${ROOT}guide/${name}/` : ROOT + (name && "#" + name);
const pageName = () => { const m = WEB && location.href.startsWith(ROOT) && location.href.slice(ROOT.length).match(/^(places|trips|sights|guide)\/([\w-]+)\//); return m ? ({ places: "place-", trips: "ride-", sights: "sight-", guide: "" })[m[1]] + m[2] : location.hash.slice(1); };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const whole = s => esc(s).replace(/[^\s]+-[^\s]+/g, "<span class=\"whole\">$&</span>"); // no line break inside "Ala-Kul"
const at = place => EXPERIENCES.filter(x => x.place === place);
const placeOf = x => PLACES.find(p => p.id === x.place);
// A trip with versions is shown as the version that was picked
const pickVersion = x => x?.versions ? { ...x, ...x.versions[state.version] } : x;
const current = () => pickVersion(EXPERIENCES.find(x => x.id === state.exp));
// The parts of a reel we can put on the map: [{ at: "0:08", title, lat, lon, ... }]
const reelShown = () => state.answer || state.reel;
const momentsOf = id => (ANSWERS[id]?.items || []).map((p, i) => ({ ...p, i, title: p.title || p.name })).filter(p => p.at && "lat" in p).sort((a, b) => a.at.localeCompare(b.at, "en", { numeric: true }));
const theMoment = () => state.moment === null ? null : momentsOf(reelShown()).find(p => p.i === state.moment);
const tags = [EAT, ...new Set(EXPERIENCES.flatMap(x => x.tags))];
const phone = matchMedia("(max-width:799px)");
// "Jun to Oct", from a list of months
function span(ms) {
  if (ms.length === 12) return "All year";
  if (!ms.length) return "Closed";
  const gaps = ms.filter(m => !ms.includes(m % 12 + 1));
  if (gaps.length > 1) return gaps.map(end => { let a = end; while (ms.includes((a + 10) % 12 + 1)) a = (a + 10) % 12 + 1; return a === end ? MONTHS[a - 1] : `${MONTHS[a - 1]} to ${MONTHS[end - 1]}`; }).join(", ");
  const first = ms.find(m => !ms.includes((m + 10) % 12 + 1)), last = ms.find(m => !ms.includes(m % 12 + 1));
  return first === last ? MONTHS[first - 1] : `${MONTHS[first - 1]} to ${MONTHS[last - 1]}`;
}
// A square cut from the saved satellite picture (map.jpg), centred on the place
const EDGE = { n: 43.765143, w: 74.19342, s: 40.92389, e: 81.609192 };
const merc = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
function thumb(p, size = 76, wide = 1500) {
  if (p.sure === "no") return `<i class="thumb unknown" aria-hidden="true">?</i>`;
  const x = (p.lon - EDGE.w) / (EDGE.e - EDGE.w) * wide, y = (merc(EDGE.n) - merc(p.lat)) / (merc(EDGE.n) - merc(EDGE.s)) * wide * 1610 / 3105;
  return `<i class="thumb" aria-hidden="true" style="background-size:${wide}px auto;background-position:${Math.round(size / 2 - x)}px ${Math.round(size / 2 - y)}px"></i>`;
}
const month = () => LONG[state.month - 1];

const inSeason = x => !state.month || x.months.includes(state.month);
const optionOpen = (x, o) => !state.month || (o.months || x.months).includes(state.month);
// "same" / "similar" / "no": the answer to "can I do exactly this?"
function answer(x) {
  const open = x.options.filter(o => optionOpen(x, o));
  if (inSeason(x) && open.some(o => o.close === "same")) return "same";
  return open.length ? "similar" : "no";
}
const wanted = x => (!state.tag || x.tags.includes(state.tag)) &&
  state.text.toLowerCase().split(/\s+/).every(w => [placeOf(x).name, x.about, x.title, ...x.options.map(o => o.who), ...x.tags].join(" ").toLowerCase().includes(w));
const fits = x => inSeason(x) && wanted(x);

/* Reels we don't know yet, kept in this browser only */
const saved = {
  all() { try { return JSON.parse(localStorage.getItem("reel-requests")) || []; } catch { return []; } },
  write(list) { try { localStorage.setItem("reel-requests", JSON.stringify(list)); return true; } catch { return false; } }
};
function readLink(text) {
  let u; try { u = new URL(/^https?:/i.test(text) ? text : "https://" + text); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|vm|vt)\./, "");
  if (host === "instagram.com") {
    if (/^\/share\//.test(u.pathname)) return { share: true };
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]{5,})/);
    return m && { id: m[1], url: `https://www.instagram.com/reel/${m[1]}/`, from: "Instagram" };
  }
  if (["tiktok.com", "youtube.com", "youtu.be"].includes(host) && u.pathname.length > 1)
    return { id: host === "tiktok.com" ? undefined : u.searchParams.get("v") || u.pathname.match(/^\/(?:shorts\/|embed\/)?([\w-]{11})$/)?.[1], url: u.origin + u.pathname + (u.searchParams.get("v") ? "?v=" + encodeURIComponent(u.searchParams.get("v")) : ""), from: host === "tiktok.com" ? "TikTok" : "YouTube" };
  return null;
}
const linkError = link => !link ? "That isn't a link to a reel or video. In Instagram, tap Share, then Copy link, and paste it here." : link.share ? "This is a short share link, and it hides which reel it is. Open it in your browser, then copy the address from there." : "";
// How many reels and videos have an answer here. The page says this number, so nobody expects an answer to every link
const knownReels = () => new Set([...EXPERIENCES.flatMap(x => x.reels), ...FOOD.map(f => f.video.id), ...Object.keys(ANSWERS), ...WATCH.map(r => r.id)]).size;
function findReel(text) {
  const link = readLink(text.trim());
  Object.assign(state, { error: "", unknown: null, pasted: null, link: text.trim() });
  if (linkError(link)) state.error = linkError(link);
  else {
    const hits = EXPERIENCES.filter(x => x.reels.includes(link.id));
    const food = FOOD.find(f => f.video.id === link.id);
    if (food) return openFood(food.id, link.id);
    if (ELSEWHERE[link.id]) { return openUnknown({ ...link, away: ELSEWHERE[link.id], seen: [] }); }
    else if (ANSWERS[link.id]) return openAnswer(link.id);
    else if (hits.length) {
      state.pasted = link.id; state.link = "";
      if (hits.length === 1) return openExp(hits[0].id, link.id);
    } else if (WATCH.some(r => r.id === link.id)) return openWatch(link.id);
    else {
      const before = saved.all().find(r => r.url === link.url); state.unknown = { ...link, seen: before?.seen || [] }; if (!before) sendReel(link.url);
      if (!saved.all().some(r => r.url === link.url)) state.unknown.kept = saved.write([{ ...link, note: "" }, ...saved.all()]);
      else state.unknown.kept = true;
      return openUnknown(state.unknown);
    }
  }
  state.view = "list"; setHash("things");
  Object.assign(state, { mine: null, back: null, from: null, asked: null, example: false, food: null, exp: null, answer: null, pick: null, reel: null });
  paint(); $("#panel").scrollTop = 0;
}

function openUnknown(k) {
  Object.assign(state, { exp: null, answer: null, pick: null, reel: null, moment: null, example: false, food: null, mine: null, back: null, from: null, asked: null, link: "", unknown: k });
  setHash(newHash(k)); paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true }); if (map) fit(); if (phone.matches) scrollTo(0, 0);
}

/* Map */
const map = window.L && L.map("map", { zoomControl: false, attributionControl: false, minZoom: 1, maxZoom: 13, zoomSnap: 0.25 });
const pins = {};
let ground = null; // the satellite pictures. A place to eat needs a street map instead
const streets = map && !SHARED && L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>` });
const countAt = id => at(id).length + eatAt(id).length;
const labelSide = p => phone.matches && p.phoneLabel || p.label;
if (map) {
  if (!phone.matches) L.control.zoom({ position: "bottomright" }).addTo(map);
  L.control.attribution({ prefix: false, position: "bottomright" }).addTo(map);
  if (SHARED) {
    const edge = [[43.765143, 74.19342], [40.92389, 81.609192]];
    L.imageOverlay(FILES + "map.jpg", edge, { attribution: CREDIT, className: "ground" }).addTo(map);
    map.setMaxBounds(edge); map.setMaxZoom(10.5);
  } else ground = L.tileLayer("https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg", { attribution: CREDIT }).addTo(map);
  PLACES.forEach(p => {
    const m = L.marker([p.lat, p.lon], { alt: p.name, icon: L.divIcon({ className: "pin", iconSize: [30, 30], html: `<span>${countAt(p.id)}</span>` }) }).addTo(map);
    m.bindTooltip(p.name, { permanent: true, direction: labelSide(p), className: "pin-label", offset: { left: [-14,0], right: [14, phone.matches && p.nudge || 0], top: [0,-14], bottom: [0,14] }[labelSide(p)] });
    m.on("click", () => phone.matches || countAt(p.id) !== at(p.id).length ? showSheet(p) : openPlace(p.id));
    pins[p.id] = m;
  });
  fitAll();
  map.on("resize", () => { if (!state.exp || spots().length) fit(); });
}
const many = a => ["list", "scenes", "mix"].includes(a?.kind); // answers with several places to pick from
/* A single place gets its own pin, only while its page is open */
const extra = map && L.layerGroup().addTo(map);
const spots = () => {
  if (onRoad()) return [{ name: "The ride", route: true }];
  const f = theFood(); if (f) return [{ ...f, eat: true }];
  const x = current(), a = ANSWERS[state.answer];
  if (x) { const p = theMoment() || x.spot || placeOf(x); return p !== placeOf(x) ? [p] : []; }
  if (state.mine && !a) return planItems().map(p => ({ ...p, name: p.pin || p.title }));
  return !a ? [] : many(a) ? a.items : a.kind === "region" ? [{ ...a, name: a.place }] : [a.guess];
};
const inside = p => p.lat < EDGE.n && p.lat > EDGE.s && p.lon > EDGE.w && p.lon < EDGE.e; // on the detailed map
function fit(fly) {
  const most = SHARED ? 10.5 : state.food ? 18 : 13;
  if (map.getZoom() > most) map.setView(map.getCenter(), most, { animate: false });
  map.setMaxZoom(most);
  if (onRoad() && !route.points.length) return fitAll();
  if (onRoad()) return map.fitBounds(route.points.map(p => [p[0], p[1]]), { animate: false, maxZoom: SHARED ? 10 : 13, padding: [30, 30] });
  const all = spots(), list = all.filter(p => "lat" in p), small = phone.matches;
  if (!list.length) return fitAll();
  const one = all[state.pick]?.lat ? all[state.pick] : list.length === 1 && list[0], near = one ? inside(one) : list.every(inside), top = near ? (SHARED ? 10 : one.eat ? 17 : 11) : SHARED ? 5 : 8;
  if (one?.wide) return map.fitBounds(L.latLng(one.lat, one.lon).toBounds(one.wide * 4000), { animate: false, maxZoom: top });
  if (one && fly) return map.flyTo([one.lat, one.lon], top, { duration: 1.6 });
  if (one) return map.setView([one.lat, one.lon], state.answer && ANSWERS[state.answer].kind === "none" ? 4 : top, { animate: false });
  map.fitBounds(list.map(p => [p.lat, p.lon]), { animate: false, maxZoom: top, paddingTopLeft: small ? [50, 110] : [110, 70], paddingBottomRight: small ? [50, 60] : [110, 70] });
}
function paintSpots() {
  extra.clearLayers();
  const a = ANSWERS[state.answer], numbers = many(a) || !!state.mine && !onRoad() && !state.exp && !state.food;
  spots().forEach((p, i) => {
    if (p.route) return drawRoute();
    if (!("lat" in p)) return;
    if (p.wide) L.circle([p.lat, p.lon], { radius: p.wide * 1000, color: "#fff", weight: 3, dashArray: "8 8", fillColor: "#f5a83c", fillOpacity: .3 }).addTo(extra);
    const off = state.month && p.months && !p.months.includes(state.month) || p.months && !p.months.length || a?.kind === "mix" && leftOut.has(i);
    const m = L.marker([p.lat, p.lon], { alt: p.name, interactive: numbers, icon: L.divIcon({ className: `pin spot${p.wide ? " hidden" : ""}${off ? " off" : ""}${many(a) && state.pick === i ? " on" : ""}`, iconSize: [30, 30], html: `<span>${numbers ? i + 1 : a ? "?" : ""}</span>` }) }).addTo(extra);
    if (!p.k || !phone.matches) m.bindTooltip(p.name.split(",")[0], { permanent: !p.k, direction: p.wide ? "center" : p.side || "top", className: "pin-label spot", offset: p.wide ? [0, 0] : p.side === "left" ? [-14, 0] : [0, p.side ? 14 : -14] });
    m.on("click", () => { if (p.k) { if (!phone.matches) return goSaved(p.k); $("#sheet").innerHTML = `<ul>${planRow({ ...p, name: planItems()[i].name }, i, true)}</ul><button class="link close-sheet" data-close>Close</button>`; return; } state.pick = i; state.moment = null; refreshItems(); showMap(false); showPick(); });
  });
}
function fitAll() {
  const small = phone.matches || map.getSize().x < 700; // a narrow map has no room for the places far away
  map.fitBounds(PLACES.filter(p => !small || !p.far).map(p => [p.lat, p.lon]), { animate: false, paddingTopLeft: small ? [62, 110] : [90, 50], paddingBottomRight: small ? [52, 190] : [150, 50] });
  if (SHARED) { // zoom in a little when the saved picture wouldn't fill a tall window
    const cover = map.getBoundsZoom(map.options.maxBounds, true);
    if (!small && cover > map.getZoom() && cover - map.getZoom() <= 0.5) map.setZoom(cover, { animate: false });
  }
}
function paintMap() {
  if (!map) return;
  paintSpots();
  if (streets) { const eat = !!state.food; map[eat ? "addLayer" : "removeLayer"](streets); map[eat ? "removeLayer" : "addLayer"](ground); $("#map").classList.toggle("streets", eat); }
  const m = state.month;
  $("#map").classList.toggle("away", !!spots().length);
  $("#map").dataset.season = !m || spots().length ? "" : [12,1,2,3].includes(m) ? "winter" : [6,7,8].includes(m) ? "summer" : "between";
  const here = current()?.place;
  PLACES.forEach(p => {
    const n = at(p.id).filter(fits).length + eatAt(p.id).filter(wantedFood).length, el = pins[p.id].getElement(), tip = pins[p.id].getTooltip().getElement();
    el.firstChild.textContent = n;
    [el, tip].forEach(e => { e.classList.toggle("off", !n); e.classList.toggle("on", here === p.id); });
    pins[p.id].setZIndexOffset(here === p.id ? 1000 : n ? 100 : 0);
  });
  paintTrips();
}

/* Months */
const whenBox = () => `<label class="when"><span>When?</span><select id="when-${state.exp ? "trip" : "home"}" data-when>${["Any month", ...LONG].map((n, i) => `<option value="${i}"${i === state.month ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;

/* Panel */
// A picture from its own reel, or else from a reel of the same place, a different one for each thing to do there (dYL… only shows a face). Without a reel it's the place from above
function rowPic(x) {
  const l = WHERE[x.place] ? WATCH.filter(r => r.place === x.place && !r.wide && r.id !== "dYLxrQlq3A4") : [], r = WATCH.find(r => x.reels.includes(r.id)) || l[at(x.place).findIndex(y => y.id === x.id) % (l.length || 1)];
  return r ? `<i class="thumb eat" aria-hidden="true">${shotOf(r)}</i>` : thumb(placeOf(x));
}
const row = x => `<li><button class="row" data-exp="${x.id}">${rowPic(x)}<span class="row-text"><strong>${esc(x.title)}</strong><span>${esc(placeOf(x).name)}</span><em class="${state.month && inSeason(x) ? "now" : ""}">${span(x.months)}</em></span></button></li>`;
// Different kinds of things first, so the short list shows what there is. In a chosen month, its best things come first
function varied(rows) {
  const seen = new Set(), first = rows.filter(x => !seen.has(x.tags[0]) && seen.add(x.tags[0]));
  const best = x => state.month && x.best.includes(state.month) ? 0 : 1;
  return [...first, ...rows.filter(x => !first.includes(x))].sort((a, b) => best(a) - best(b));
}
function listItems() {
  const looking = !!state.tag || !!state.text, short = (key, list, n, draw, what) => { const all = looking || state.more.includes(key) || list.length <= n + 1; return `<ul>${(all ? list : list.slice(0, n)).map(draw).join("")}</ul>${all ? "" : `<button class="more-list" data-more="${key}">Show all ${list.length} ${what}</button>`}`; };
  const rows = EXPERIENCES.filter(wanted), now = varied(rows.filter(inSeason)), later = rows.filter(x => !inSeason(x)), eat = FOOD.filter(wantedFood), guided = tripList();
  if (!rows.length && !eat.length && !guided) return `<p class="empty">Nothing matches that yet. Try “horse” or “noodles”, or <button class="link" data-clear>show everything</button>.</p>`;
  return `${guided}${now.length ? `${state.month ? `<h2>Good in ${month()}</h2>` : ""}${short("do", now, phone.matches ? 4 : 6, row, "things to do")}` : rows.length ? `<p class="empty">None of these work in ${month()}. Pick another month.</p>` : ""}
    ${eat.length ? `<h2>${EAT}</h2>${short("eat", eat, phone.matches ? 2 : 3, foodRow, "places to eat")}` : ""}
    ${later.length ? `<details class="rest later"${looking || !now.length ? " open" : ""}><summary>Not in ${month()} (${later.length})</summary><ul>${later.map(row).join("")}</ul></details>` : ""}`;
}
function pasteResult() {
  if (state.error) return `<p class="paste-error" role="alert">${state.error}</p>`;
  if (state.pasted) {
    const r = REELS[state.pasted];
    return `<div class="result"><h2>This reel shows several places</h2><p>It was posted by @${esc(r.by)}. ${esc(r.note || "")} Which part did you like?</p><ul>${EXPERIENCES.filter(x => x.reels.includes(state.pasted)).map(row).join("")}</ul></div>`;
  }
  return "";
}
function requests() {
  const list = saved.all(); if (!list.length) return "";
  return `<section class="requests"><h2>Reels you asked about</h2><ul>${list.map((r, i) => `<li><button class="link" data-ask="${esc(r.url)}">${esc([...(r.seen || []), r.note].filter(Boolean).join(", ") || r.from + (r.from === "Instagram" ? " reel" : " video"))}</button><button class="link" data-remove="${i}" aria-label="Remove ${esc(r.note || "reel " + (i + 1))}">Remove</button></li>`).join("")}</ul></section>`;
}
function homeView() {
  const form = `<form class="paste" id="paste"><input id="link" aria-label="Link to the reel" inputmode="url" autocomplete="off" placeholder="Instagram or YouTube link" value="${esc(state.link)}"><button>Find it</button></form>`, stuck = state.error || state.pasted;
  return `<header class="list-head"><h1>Things to do</h1><p>What you can do in Kyrgyzstan, when it works and who can take you.</p></header>
    ${stuck ? `<div class="stuck">${state.error ? form : ""}${pasteResult()}</div>` : ""}${tripLink()}
    <div class="browse"><label class="search"><span>Search</span><input id="q" type="search" placeholder="Horse, noodles" value="${esc(state.text)}"></label>${whenBox()}</div>
    <div class="tags">${tags.map(t => `<button data-tag="${t}" aria-pressed="${state.tag === t}">${t}</button>`).join("")}</div>
    <div id="list">${listItems()}</div>${stuck ? "" : `<section class="ask-more"><h2>Saw it in a reel?</h2><p>Paste the link. We know ${knownReels()} reels so far. If yours is new to us, we'll show you the closest things we know.</p>${form}</section>`}${requests()}
    <p class="foot">Do you take people on trips? <button class="link" data-extab="form">Add your own trip</button></p>
    <p class="foot">Early demo. Details checked 30 December 2026. The companies and creators shown haven't been contacted. Satellite pictures: ${CREDIT}.</p>`;
}
const ICONS = { meadow: "M2 19c5-5 15-5 20 0M6 14V9M6 9l-2 3h4zM12 13V6M12 5l-3 5h6zM18 14v-4M18 9l-2 3h4z", river: "M2 8c3-3 5-3 8 0s5 3 8 0 3-2 4-2M2 16c3-3 5-3 8 0s5 3 8 0 3-2 4-2", peak: "M2 20 9 6l4 7 3-4 6 11zM7 10l2 2 2-2", falls: "M3 5h18M8 5v11M12 5v13M16 5v11M4 20c3-2 5 2 8 0s5-2 8 0" };
const versionPicker = x => `<section class="versions"><h3>${x.versions.length} different rides here</h3><p>Same valley, different ride. Pick the one you want.</p>
    <div role="group" aria-label="Choose a ride">${x.versions.map((v, i) => `<button data-version="${i}" aria-pressed="${i === state.version}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[v.icon]}"/></svg><span><strong>${esc(v.label)}</strong><small>${esc(v.see)}</small></span></button>`).join("")}</div></section>`;
function verdict(x) {
  const a = answer(x), near = x.options.filter(o => optionOpen(x, o)).map(o => o.who);
  if (!state.month) return x.options.some(o => o.close === "same")
    ? ["same", "Yes, you can do this trip", "Choose a month to check your dates."]
    : ["similar", "You can do something close", "We haven't found the exact guide from the reel."];
  if (a === "same") return ["same", `Yes, you can do this in ${month()}`, x.best.includes(state.month) ? "It's one of the best months for it." : ""];
  if (a === "similar" && inSeason(x) && !x.options.some(o => o.close === "same")) return ["similar", `Something close, in ${month()}`, "We haven't found the exact guide from the reel."];
  if (a === "similar") return ["similar", `Not this exact trip in ${month()}`, `But ${near.join(" and ")} ${near.length > 1 ? "offer" : "offers"} something similar.`];
  const next = [...YEAR.keys()].map(i => (state.month + i) % 12 + 1).find(m => x.months.includes(m));
  return ["no", `Not in ${month()}`, `The next month it works is ${LONG[next - 1]}.`];
}
// Buttons next to the reel. Instagram doesn't tell the page which second is playing, so the visitor taps.
function momentBar(id) {
  const all = momentsOf(id); if (all.length < 2) return "";
  return `<div class="moments"><p>Tap what you see to find it on the map</p><div role="group" aria-label="Parts of the reel">${all.map(p => `<button data-moment="${p.i}" aria-pressed="${state.moment === p.i}"><small>${p.at}</small> ${esc(p.title)}</button>`).join("")}</div></div>`;
}
function reelBox(id) {
  const url = `https://www.instagram.com/reel/${id}/`;
  if (SHARED) return `<div class="reel"><a class="play" href="${url}" target="_blank" rel="noopener">Watch the reel</a><p>Opens on Instagram.</p></div>`;
  return `<div class="reel" id="reel">${state.reelsOn
    ? `<blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14"><a href="${url}" target="_blank" rel="noopener">Watch this reel on Instagram</a></blockquote>`
    : `<button class="play" data-play>Show the reel</button><p>It loads from Instagram, which may set cookies. You only choose once.</p>`}</div>`;
}
function optionCard(x, o) {
  const open = optionOpen(x, o);
  return `<li class="option ${open ? "" : "shut"}"><p class="close ${o.close}">${CLOSE[o.close]}${open ? "" : `, not in ${month()}`}</p><p class="name">${esc(o.who)}</p><p class="match ${o.match}">${MATCH[o.match]}</p>
    ${o.price ? `<p class="price">${money(esc(o.price))}</p>` : ""}<p>${esc(o.text)}</p>
    <a class="go" href="${esc(o.link)}" ${o.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(o.linkText)}</a></li>`;
}
const eatNear = x => { const trip = EXPERIENCES.find(y => y.id === x.id), town = Object.keys(TOWNS).find(t => near(t)(trip)), list = town ? eatAt(town) : []; return list.length ? `<section><h3>Where to eat in ${TOWNS[town]}</h3><ul>${list.map(foodRow).join("")}</ul></section>` : ""; };
function expView(x) {
  const p = placeOf(x), r = REELS[state.reel], [kind, big, small] = verdict(x), others = at(x.place).filter(y => y.id !== x.id);
  const options = [...x.options].sort((a, b) => optionOpen(x, b) - optionOpen(x, a));
  const instead = kind === "no" ? EXPERIENCES.filter(y => y.id !== x.id && inSeason(y) && y.tags.some(t => x.tags.includes(t))).slice(0, 3) : [];
  const top = options.filter(o => o.close === "same" && optionOpen(x, o)), rest = options.filter(o => !top.includes(o));
  // Every page answers the same questions in the same order: what, can I, who, the video, what to know, what now
  return `<div class="bar-top">${backButton()}${whenBox()}</div>
    ${state.pasted === state.reel ? `<p class="hit">We know this reel. ${x.mine ? `It shows ${x.mine}.` : "Here's how to do it."}</p>` : ""}
    <header class="place"><p class="where">${esc(p.name)}<button class="link see-map" data-map>See on the map</button></p><h1>${whole(x.title)}</h1><p>${esc(x.about)}</p></header>${x.versions ? versionPicker(x) : ""}
    <div class="answer ${kind}"><p><strong>${esc(big)}</strong></p>${small ? `<p>${esc(small)}</p>` : ""}</div>${saveBox()}
    ${instead.length ? `<section><h3>Good in ${month()} instead</h3><ul>${instead.map(row).join("")}</ul></section>` : ""}
    <section id="guides"><h3>Who can take you</h3><dl class="facts"><div><dt>Rough price</dt><dd>${money(esc(x.price))}</dd></div><div><dt>Time</dt><dd>${esc(x.days)}</dd></div><div><dt>Difficulty</dt><dd>${esc(x.level)}</dd></div><div><dt>Starts in</dt><dd>${esc(x.start)}</dd></div></dl>
      <ul class="options">${(top.length ? top : rest).map(o => optionCard(x, o)).join("")}</ul>
      ${top.length && rest.length ? `<details class="rest"><summary>${rest.length === 1 ? "One more option" : `${rest.length} more options`}</summary><ul class="options">${rest.map(o => optionCard(x, o)).join("")}</ul></details>` : ""}<div id="near-guides">${nearGuides(p)}</div></section>
    ${x.ride ? rideSection() : `<section class="watch"><h3>${x.reels.length > 1 ? `${x.reels.length} reels of this` : "The reel"}</h3>
      ${x.reels.length > 1 ? `<div class="switch" role="group" aria-label="Choose a reel">${x.reels.map(id => `<button data-switch="${id}" aria-pressed="${id === state.reel}"><span>@${esc(REELS[id].by)}</span><small>${esc(REELS[id].kind)}</small></button>`).join("")}</div>` : ""}
      ${x.reels.length > 1 ? "" : `<p class="by"><a href="https://www.instagram.com/${r.by}/" target="_blank" rel="noopener">@${esc(r.by)}</a><span class="kind ${r.sells ? "sells" : ""}">${esc(r.kind)}</span></p>`}
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}${momentBar(state.reel)}${reelBox(state.reel)}</section>`}
    ${x.expect ? `<section class="expect"><h3>The reel and the real trip</h3><p>${esc(x.expect)}</p></section>` : ""}
    ${x.views ? `<section id="views">${viewsList()}</section>` : ""}
    <section><h3>When to go</h3>${bars(x.months, x.best)}<p>${esc(x.when)}</p></section>
    <section><h3>Good to know</h3><p>${esc(x.tip)}</p></section>
    ${others.length ? `<section><h3>Also in ${esc(p.name)}</h3><ul>${others.map(row).join("")}</ul></section>` : ""}${eatNear(x)}
    ${nextStep(x)}<p class="foot">Do you take people on trips here? <button class="link" data-extab="form">Add your own trip</button></p>`;
}
/* The last thing on the page: ask somebody, or send it to a friend */
const expHash = x => x.id + (x.versions ? "." + x.versions[state.version].icon : "");
const askText = x => `Hi, I saw this video:\n${REELS[state.reel].youtube ? yt(state.reel) : `https://www.instagram.com/reel/${state.reel}/`}\n\nI'd like to do ${x.mine || "this trip"}${state.month ? " in " + month() : ""}. Can you take me? What does it cost, and which dates work?`;
const nextStep = x => { const ask = x.options.some(o => o.match !== "none"); return `<section class="next"><h3>${ask ? "Ask about it, or send it to a friend" : "Send it to a friend"}</h3>${ask ? `<textarea id="ask-text" rows="7" aria-label="Your message">${esc(askText(x))}</textarea><button class="go" data-copy="ask">Copy the message</button>` : ""}<button class="go second" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p></section>`; };
async function copyThis(what) {
  const text = what === "ask" ? $("#ask-text").value : what === "plan" ? planLink() : state.when ? whenLink() : state.safe ? safeLink() : state.eats ? eatsLink() : state.bazaars ? bazaarsLink() : state.marks ? lmLink() : state.ride ? rideLink(state.ride) : state.sight ? sightLink(state.sight) : state.place ? spotLink(state.place) : `${LIVE}#${state.food || expHash(current())}`, said = $("#copy-said");
  try { await navigator.clipboard.writeText(text); said.textContent = what === "ask" ? state.unknown ? "Copied. Paste it as a comment." : "Copied. Paste it in a message to the guide." : "Link copied."; }
  catch { if (what === "ask") $("#ask-text").select(); said.textContent = what === "ask" ? "Your browser didn't let us copy. The text is selected, so you can copy it yourself." : text; }
}

/* What we could tell from a pasted reel */
const FOUND = { mix: "We know this trip", list: "This reel shows several places", scenes: "This reel mixes several places", region: "We only know the area", none: "We couldn't find the place" };
const badge = (kind, how) => `<p class="badge ${kind}"><strong>${FOUND[kind]}</strong>${how ? `<span>${esc(how)}</span>` : ""}</p>`;
const tryMore = () => `<section class="more"><h3>More things to do</h3><ul>${EXPERIENCES.filter(inSeason).slice(0, 3).map(row).join("")}</ul></section><p class="foot">Checked on 30 December 2026. We haven't confirmed it with the companies or creators.</p>`;
const itemStatus = p => {
  const good = p.months.includes(state.month);
  return !p.months.length ? ["shut", "Closed"] : !state.month ? ["", p.months.length === 12 ? "All year" : "Best " + span(p.months)] : good ? ["now", "Good in " + month()] : ["shut", `${p.off || "Not the best in"} ${month()}`];
};
const SURE = { yes: "We're sure", looks: "Looks like", no: "We don't know" };
function sceneCard(p, i) {
  const on = state.pick === i, trip = p.instead && EXPERIENCES.find(x => x.id === p.instead), status = p.months && itemStatus(p);
  return `<li class="item${on ? " on" : ""}"><button data-pick="${i}" aria-expanded="${on}">${thumb(p)}<span class="row-text"><strong>${i + 1}. ${esc(p.title)}</strong><span class="guess"><b class="sure ${p.sure}">${SURE[p.sure]}</b>${p.name ? ` ${esc(p.name)}` : ""}</span><em>${p.at} in the reel</em></span></button>
    ${on ? `<div class="item-more"><h3>${p.sure === "no" ? "Why we can't tell" : "Why we think so"}</h3><p>${esc(p.why)}</p>${p.months ? `<h3>When to go</h3>${bars(p.months)}${state.month ? `<p class="status ${status[0]}">${status[1]}</p>` : ""}` : p.when ? `<h3>Somewhere you can do this</h3>` : ""}${p.when ? `<p>${esc(p.when)}</p>` : ""}
      ${p.link ? `<div class="item-links"><a class="go" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText)}</a><button class="link see-map" data-map>See on the map</button></div>` : ""}${trip ? `<button class="go" data-exp="${trip.id}">${esc(p.insteadText)}</button>` : ""}</div>` : ""}</li>`;
}
function itemCard(p, i) {
  const on = state.pick === i, status = itemStatus(p);
  return `<li class="item${on ? " on" : ""}"><button data-pick="${i}" aria-expanded="${on}">${thumb(p)}<span class="row-text"><strong>${i + 1}. ${esc(p.name)}</strong><span>${esc(p.land)}</span><em class="${status[0]}">${status[1]}</em></span></button>
    ${on ? `<div class="item-more"><p>${esc(p.says)}</p>${p.months.length ? bars(p.months) : ""}<p>${esc(p.when)}</p><div class="item-links"><a class="go" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText)}</a><button class="link see-map" data-map>See on the map</button></div></div>` : ""}</li>`;
}
const bars = (ok, best = []) => `<ol class="bar" aria-hidden="true">${MONTHS.map((n, i) => { const m = i + 1; return `<li class="${best.includes(m) ? "best" : ok.includes(m) ? "ok" : ""}${state.month === m ? " mine" : ""}"><span>${n}</span></li>`; }).join("")}</ol>`;
const items = a => a.items.map(a.kind === "list" ? itemCard : a.kind === "mix" ? pieceCard : sceneCard).join("");
// Update the list and the map only, so a reel that is playing keeps playing
function refreshItems() { const ol = $(".items"); if (ol) ol.innerHTML = items(ANSWERS[state.answer]); paintMap(); }
function answerView(id) {
  const a = ANSWERS[id], r = REELS[id], g = a.guess, note = saved.all().find(q => q.url === `https://www.instagram.com/reel/${id}/`)?.note || "";
  const reel = `<section class="watch"><h3>The reel</h3><p class="by"><a href="https://www.instagram.com/${r.by}/" target="_blank" rel="noopener">@${esc(r.by)}</a><span class="kind ${r.sells ? "sells" : ""}">${esc(r.kind)}</span></p>${momentBar(id)}${reelBox(id)}</section>`;
  const head = `<div class="bar-top">${backButton()}${whenBox()}</div>${badge(a.kind, a.found)}
    <header class="place">${a.place ? `<p class="where">${esc(a.place)}<button class="link see-map" data-map>See on the map</button></p>` : ""}<h1>${whole(a.title)}</h1>`;
  if (a.kind === "mix") return mixView(a, id, head, reel);
  if (a.kind === "list") return `${head}</header>${saveBox()}${reel}
    <section><h3>Which one did you like?</h3><ol class="items">${items(a)}</ol></section>${tryMore()}`;
  const ask = `<section class="ask"><h3>${a.kind === "scenes" ? "Help us with the rest" : "Two ways to find out"}</h3>
      <p>Ask @${esc(r.by)} under the reel where it was filmed.</p><a class="go" href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener">Open the reel</a>
      <label>Or tell us, if you know the place<input id="tip" data-id="${id}" value="${esc(note)}" placeholder="Name of the place"></label><p class="small" id="tip-saved" role="status">${note ? "Saved in this browser." : ""}</p></section>`;
  if (a.kind === "scenes") return `${head}</header>${saveBox()}${reel}
    <section><h3>Which part did you like?</h3><ol class="items">${items(a)}</ol></section>${a.items.some(p => p.sure === "no") ? ask : ""}${tryMore()}`;
  return `${head}</header>
    <div class="answer similar"><p><strong>We can't say if you can do exactly this</strong></p><p>${g ? "But we know somewhere you can do the same thing." : "We only know part of it so far."}</p></div>${saveBox()}
    ${g ? `<section><h3>Somewhere you can do this</h3><div class="option"><p class="name">${esc(g.name)}</p><p class="match found">Our suggestion, not from the reel</p><p>${esc(g.text)}</p><a class="go" href="${esc(g.link)}" target="_blank" rel="noopener">${esc(g.linkText)}</a></div></section>` : ""}
    ${reel}
    <section><h3>What we know</h3><ul class="know">${a.know.map(k => `<li>${esc(k)}</li>`).join("")}</ul></section>
    <section><h3>What's missing</h3><p>${esc(a.missing)}</p></section>
    ${tryMore()}${ask}`;
}
function openAnswer(id) {
  Object.assign(state, { mine: null, from: null, asked: null, exp: null, reel: null, pasted: null, unknown: null, error: "", link: "", answer: id, pick: null, moment: null, example: false, food: null });
  setHash("reel-" + id); paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true });
  if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
function goMoment(i) {
  state.moment = i; if (state.answer) state.pick = i;
  if (phone.matches) showMap(true); else if (map) fit(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (state.answer) refreshItems(); else paintMap();
  markMoment();
  const p = theMoment(), trip = p.instead && EXPERIENCES.find(x => x.id === p.instead && x.id !== state.exp);
  $("#sheet").innerHTML = `<h2>${esc(p.title)}</h2><p>${p.sure ? `<b class="sure ${p.sure}">${SURE[p.sure]}</b> ` : ""}${esc(p.name === p.title ? p.land : p.name)}</p><p>${esc(p.why || p.says)}</p>
    ${trip ? `<button class="go" data-exp="${trip.id}">${esc(p.insteadText)}</button>` : p.link ? `<a class="go" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText)}</a>` : ""}<button class="link close-sheet" data-close>Close</button>`;
  if (phone.matches) $("#map-toggle").textContent = "Back to the reel";
}
const markMoment = () => document.querySelectorAll("[data-moment]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.moment === state.moment));
function showPick() { if (map) fit(); document.querySelector(".item.on")?.scrollIntoView({ block: "nearest" }); }
function loadReel() {
  if (!state.reelsOn || !state.exp && !state.answer && !state.example && !state.unknown) return;
  if (window.instgrm) return instgrm.Embeds.process();
  if ($("#ig")) return;
  document.body.append(Object.assign(document.createElement("script"), { id: "ig", src: "https://www.instagram.com/embed.js", async: true }));
}
function paint() {
  if (state.opening && pageName() !== "trip-" + state.opening) state.opening = null;
  if (state.place && pageName() !== "place-" + state.place) state.place = null; // every other page sets its own address first
  if (state.ride && pageName() !== "ride-" + state.ride) state.ride = null;
  if (state.sight && pageName() !== "sight-" + state.sight) state.sight = null;
  if (state.when && pageName() !== "when-to-go") state.when = false;
  if (state.safe && pageName() !== SAFE_PAGE) state.safe = false;
  if (state.eats && pageName() !== EATS_PAGE) state.eats = false;
  if (state.bazaars && pageName() !== BZR_PAGE) state.bazaars = false;
  if (state.marks && pageName() !== LM_PAGE) state.marks = false;
  readyRide();
  const x = current(), f = theFood(), panel = $("#panel"), top = panel.scrollTop;
  const open = !!x || !!state.answer || state.example || !!state.food || !!state.unknown || !!state.mine || !!state.place || !!state.ride || !!state.sight || !!state.when || !!state.safe || !!state.eats || !!state.bazaars || !!state.marks;
  document.body.classList.toggle("open", open); showMap(false); stopFilm(); closeSpot(); ex.sec = 0;
  document.title = state.when ? WHEN_TITLE : state.safe ? SAFE_TITLE : state.eats ? EATS_TITLE : state.bazaars ? BZR_TITLE : state.marks ? LM_TITLE : state.ride ? RIDES[state.ride].title : state.sight ? SIGHTS[state.sight].title : state.place ? spotTitle(state.place) : x ? `${x.title}, ${placeOf(x).name}` : state.answer ? ANSWERS[state.answer].title : state.example ? ex.tab === "form" ? "Add your trip" : `${custom() ? MINE.title || "Your trip" : "Ride to Kok-Jaiyk"}${MINE.who ? ` with ${MINE.who}` : ""}` : f ? `${f.name}, ${TOWNS[f.place]}` : state.unknown ? "A reel we don't know yet" : state.mine ? "My trip" : { places: "Places in Kyrgyzstan", drive: "Plan your drive", news: "News for visitors: closures, snow and roads in Kyrgyzstan", map: "Map of the reels, Kyrgyzstan", list: "Things to do in Kyrgyzstan" }[state.view] || "Kyrgyzstan, reel by reel";
  panel.innerHTML = state.when ? whenView() : state.safe ? safeView() : state.eats ? eatsView() : state.bazaars ? bazaarsView() : state.marks ? landmarksView() : state.ride ? rideView(state.ride) : state.sight ? sightView(state.sight) : state.place ? spotView(state.place) : x ? expView(x) : state.answer ? answerView(state.answer) : state.example ? (ex.tab === "form" ? exampleForm() : guidePage()) : f ? foodView(f) : state.opening ? `<div class="bar-top"><button class="back" data-back>${backName()}</button></div><p class="empty">Opening the trip.</p>` : state.unknown ? newView(state.unknown) : state.mine ? planView() : homeView();
  panel.scrollTop = top;
  showView(state.place || state.ride || state.sight || state.when || state.safe || state.eats || state.bazaars || state.marks ? "place" : open || state.opening ? "page" : state.view); if (state.place) mountSpot(state.place); if (state.sight) mountSight(state.sight); if (state.safe) mountSafe(); if (state.eats) mountEats(); if (state.bazaars) mountBazaars(); if (state.marks) mountLandmarks(); if (state.ride) { ride.text = $("#ask-text").value; mountRide(state.ride); }
  paintMap(); mountMinis(); loadReel(); if (onRoad() || f) showSecond(); growMix();
}
function setHash(name) { if (pageName() !== name) try { history.pushState(null, "", address(name)); } catch { /* the page still works without it */ } }
function openExp(id, reel) {
  const x = EXPERIENCES.find(y => y.id === id); if (!x) return;
  state.from = ANSWERS[state.answer]?.kind === "mix" ? state.answer : null; // so the visitor can go back to the whole trip
  state.asked = state.unknown?.url || null; state.unknown = state.mine = null;
  state.exp = id; state.example = false; state.food = null; state.answer = state.pick = state.moment = null; state.reel = x.reels.includes(reel) ? reel : x.reels[0];
  state.version = Math.max(0, x.versions?.findIndex(v => v.reels.includes(state.reel)) ?? 0);
  ex.view = null; setHash(expHash(x));
  paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true });
  const p = placeOf(x);
  if (map && spots().length) fit();
  else if (map) { if (SHARED || map.getZoom() < 7 || map.getZoom() > 10) fit(); map.panTo([p.lat, p.lon], { animate: !matchMedia("(prefers-reduced-motion: reduce)").matches }); }
  if (phone.matches) scrollTo(0, 0);
}
/* Phones: the map opens over the page, and a pin shows its trips at the bottom */
function showMap(on) {
  document.body.classList.toggle("map-open", on);
  $("#map-toggle").textContent = on ? "Close map" : "Map";
  $("#sheet").innerHTML = "";
  if (!on) { state.moment = null; markMoment(); }
  if (!on || !map) return;
  map.invalidateSize({ pan: false }); fit();
  const x = current(); if (x && !spots().length) showSheet(placeOf(x));
}
function showSheet(p) {
  $("#sheet").innerHTML = `<h2>${esc(p.name)}</h2><ul>${at(p.id).map(row).join("")}${eatAt(p.id).map(foodRow).join("")}${guideTrips.filter(t => nearPlace(p, t)).map(tripRow).join("")}</ul><button class="link close-sheet" data-close>Close</button>`;
  PLACES.forEach(q => [pins[q.id].getElement(), pins[q.id].getTooltip().getElement()].forEach(e => e.classList.toggle("on", q === p)));
}
$("#map-toggle").onclick = () => showMap(!document.body.classList.contains("map-open"));
$("#sheet").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.trip) return openTrip(b.dataset.trip); if (b.dataset.go) return goSaved(b.dataset.go); if (b.dataset.food) return openFood(b.dataset.food); if (b.dataset.exp) return openExp(b.dataset.exp, state.pasted || reelShown()); showMap(false); paintMap(); if (map) fit(); };
const openPlace = id => openExp((at(id).find(fits) || at(id)[0]).id);
function goHome() {
  Object.assign(state, { mine: null, back: null, from: null, asked: null, example: false, food: null, exp: null, answer: null, pick: null, reel: null, pasted: null, unknown: null, error: "", link: "" });
  paint(); $("#panel").scrollTop = 0; if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
function openHash() {
  const h = pageName(), a = h.replace(/^reel-/, ""), w = h.startsWith("watch-") && WATCH.find(r => r.id === h.slice(6));
  if (w) return state.view = "reels", feed.want = w.id, feed.moved = true, goHome(), true;
  const view = { map: "map", things: "list", places: "places", news: "news", reels: "reels" }[h]; if (view) return state.view = view, goHome(), true;
  if (h.startsWith("drive") && readDrive(h)) return state.view = "drive", goHome(), drawDrive(), true;
  if (h === "my-trip" || h.startsWith("plan-")) return openPlan(h), true;
  if (h.startsWith("new-")) return openNew(h);
  if (h.startsWith("place-") && spotOn(h.slice(6))) { // an old link with #place-... gets the real address, without an extra step back
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openSpot(h.slice(6)), true;
  }
  if (h.startsWith("ride-") && rideOn(h.slice(5))) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openRide(h.slice(5)), true;
  }
  if (h.startsWith("sight-") && sightOn(h.slice(6))) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openSight(h.slice(6)), true;
  }
  if (h === "when-to-go") {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openWhen(), true;
  }
  if (h === SAFE_PAGE) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openSafe(), true;
  }
  if (h === EATS_PAGE) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openEats(), true;
  }
  if (h === BZR_PAGE) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openBazaars(), true;
  }
  if (h === LM_PAGE) {
    if (location.href !== address(h)) try { history.replaceState(null, "", address(h)); } catch {}
    return openLandmarks(), true;
  }
  if (h === "example-ride") openExp("jeti-oguz-ride", VIDEO.id); else if (h === "add-trip") openExample(); else if (h === "my-page") openGuide("own"); else if (h === "example-guide") openGuide("sample", SAMPLE_PAGE); else if (h.startsWith("trip-")) openTrip(h.slice(5)); else if (h.startsWith("guide-")) openGuide("link", fromLink(h.slice(6)), h); else if (FOOD.some(f => f.id === h)) openFood(h); else if (h !== a && ANSWERS[a]) openAnswer(a); else if (EXPERIENCES.some(x => x.id === h.split(".")[0])) { const [id, v] = h.split("."); openExp(id, EXPERIENCES.find(x => x.id === id).versions?.find(o => o.icon === v)?.reels[0]); } else return false;
  return true;
}
addEventListener("popstate", () => { front.back = true; if (!openHash()) { state.view = "home"; goHome(); } front.back = false; }); // no name in the address is the front page

$("#panel").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (saveClick(d) || spotClick(d) || rideClick(d) || sightClick(d) || whenClick(d) || safeClick(d) || eatsClick(d) || bazaarsClick(d) || landmarksClick(d) || exampleClick(d)) return;
  if (d.trip) return openTrip(d.trip);
  if (d.food) return openFood(d.food);
  if (d.tryfood) return openFood(d.tryfood, FOOD.find(f => f.id === d.tryfood).video.id);
  if (d.exp) return openExp(d.exp, state.pasted || state.answer);
  if (d.moment) return goMoment(+d.moment);
  if (d.version) { state.version = +d.version; state.reel = current().reels[0]; ex.view = null; try { history.replaceState(null, "", address(expHash(current()))); } catch {} paint(); if (map) fit(); return; }
  if (d.try) return findReel(`https://www.instagram.com/reel/${d.try}/`);
  if (d.whole) return openAnswer(d.whole);
  if ("copymix" in d) return copyMix();
  if (d.more) { state.more.push(d.more); $("#list").innerHTML = listItems(); return; }
  if (d.copy) return copyThis(d.copy);
  if (d.seen) return sawThis(d.seen);
  if ("newplay" in d) return playNew();
  if (d.ask) return findReel(d.ask);
  if ("back" in d) return goView(state.view);
  if ("map" in d) { if (d.map === "all") { state.pick = null; refreshItems(); } return showMap(true); }
  if (d.pick) { state.pick = state.pick === +d.pick ? null : +d.pick; state.moment = null; $("#sheet").innerHTML = ""; markMoment(); refreshItems(); return showPick(); }
  if (d.switch) state.reel = d.switch;
  else if ("play" in d) state.reelsOn = true;
  else if (d.tag) state.tag = state.tag === d.tag ? "" : d.tag;
  else if (d.remove) { saved.write(saved.all().filter((_, i) => i !== +d.remove)); state.unknown = null; }
  else if ("clear" in d) { state.tag = ""; state.text = ""; }
  else return;
  paint();
});
$("#panel").addEventListener("submit", e => { e.preventDefault(); if (e.target.id === "paste") findReel($("#link").value); });
$("#panel").addEventListener("input", e => {
  if (e.target.id === "q") { state.text = e.target.value.trim(); $("#list").innerHTML = listItems(); paintMap(); }
  if (e.target.id === "link") state.link = e.target.value;
  if (e.target.id === "saw") { state.unknown.note = e.target.value; keepSaw(); $("#close").innerHTML = closeList(); }
});
$("#panel").addEventListener("change", e => {
  if (e.target.dataset.want) return wantPiece(e.target);
  if (e.target.id === "tip") {
    const url = `https://www.instagram.com/reel/${e.target.dataset.id}/`, note = e.target.value.trim(), rest = saved.all().filter(r => r.url !== url);
    const ok = saved.write(note ? [{ id: e.target.dataset.id, url, from: "Instagram", note }, ...rest] : rest);
    $("#tip-saved").textContent = !note ? "" : ok ? "Saved in this browser." : "Your browser didn't let us save it."; return;
  }
  if ("when" in e.target.dataset) { state.month = +e.target.value; return paint(); } if (e.target.id === "saw" && !state.unknown.away) { const note = [...state.unknown.seen, e.target.value.trim()].join(", "); if (e.target.value.trim()) sendReel(state.unknown.url, note); } });
