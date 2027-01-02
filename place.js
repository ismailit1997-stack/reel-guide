// One page per place, at places/<id>/. The ids are the ones in WHERE (watch.js), the text is in INFO (placeinfo.js).
// spotView() only reads that data and returns the page. make-pages.mjs uses it to write the files in places/, so run that again after a change.
const spotOn = id => !!id && Object.hasOwn(INFO, id) && !!WHERE[id];
const spotTitle = id => `${WHERE[id].name}: when to go, how to get there and what it costs`;
const spotAbout = id => `${INFO[id].what} Best months: ${INFO[id].glance.best.replace(/\.$/, "")}.`; // what a search result shows
const spotParts = id => [id, ...Object.keys(WHERE).filter(k => WHERE[k].part === id)];
const spotReels = id => variedReels(WATCH.filter(r => spotParts(id).includes(r.place)));
const spotMonths = id => INFO[id].months || WHERE[id].months || EXPERIENCES.find(x => x.id === WHERE[id].exp).months;
function spotBest(id) {
  const list = INFO[id].best || WHERE[id].best || EXPERIENCES.find(x => x.id === WHERE[id].exp)?.best; if (list?.length) return list;
  // No list: the months are read from the text about the best time, such as "July to mid-September"
  const n = `(${LONG.join("|")})`, found = new Set();
  for (const [, a, b] of INFO[id].glance.best.matchAll(new RegExp(`${n}(?: to (?:mid-|early |late )?${n})?`, "g"))) for (let i = LONG.indexOf(a); i <= LONG.indexOf(b || a); i++) found.add(i + 1);
  return [...found].filter(m => spotMonths(id).includes(m));
}
const spotLink = id => `${LIVE}places/${id}/`;
const spotPath = id => WEB ? `places/${id}/` : `#place-${id}`;
const spotTo = id => `href="${spotPath(id)}" data-spot="${id}"`; // a real link, so it can be opened in a new tab and Google can follow it
const out = (link, text) => `<a href="${esc(link)}" ${link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${text}</a>`;
const kmApart = (a, b) => metres([a.lat, a.lon], [b.lat, b.lon]) / 1000;
const nearSpots = id => Object.entries(WHERE).filter(([k]) => k !== id && spotOn(k)).map(([k, w]) => ({ k, w, km: kmApart(WHERE[id], w) })).sort((a, b) => a.km - b.km).filter((n, i) => i < 2 || n.km < 90).slice(0, 4);
const roundKm = km => km < 10 ? Math.max(1, Math.round(km)) : Math.round(km / 5) * 5;
// "December to March", from [12,1,2,3]
function monthsName(ms) {
  if (ms.length === 12) return "All year";
  const from = ms.find(m => !ms.includes((m + 10) % 12 + 1)), to = ms.find(m => !ms.includes(m % 12 + 1));
  return from === to ? LONG[from - 1] : `${LONG[from - 1]} ${ms.length === 2 ? "and" : "to"} ${LONG[to - 1]}`;
}

/* The parts of the page, in the same order for every place */
function spotWhen(id) {
  const p = INFO[id], ms = spotMonths(id), best = spotBest(id), m = state.month, yes = ms.includes(m), all = ms.length === 12;
  const kind = g => g.shut ? "shut" : g.m.some(x => best.includes(x)) ? "best" : "ok";
  return `${WHERE[id].tip ? `<p class="heads">${esc(WHERE[id].tip)}</p>` : ""}${m ? `<p class="status ${yes ? "now" : "shut"}">${yes ? best.includes(m) ? `${month()} is one of the best months` : `You can go in ${month()}` : `${month()} is outside the usual season`}</p>` : ""}
    ${bars(ms, best)}<p class="legend">${best.length ? `<span class="best">Best</span>` : ""}<span class="ok">Possible</span>${all ? "" : `<span class="shut">Outside the season</span>`}</p>
    <ul class="year">${p.year.map(g => `<li class="${kind(g)}${g.m.includes(m) ? " mine" : ""}"><strong>${monthsName(g.m)}</strong><span>${esc(g.text)}</span></li>`).join("")}</ul>
    <h3>${p.permit.need ? "Permit" : "Permits"}</h3><p class="${p.permit.need ? "heads" : ""}">${p.permit.need ? `<strong>${esc(p.permit.need)}</strong> ` : ""}${esc(p.permit.text)}</p>${spotDiffer(p, "when")}<p class="when-link"><a ${whenTo()}>Compare all places, month by month</a></p>`;
}
// Where two sources say different things, both are shown
const spotDiffer = (p, part) => (p.differ || []).filter(d => d.part === part).map(d => `<div class="differ"><h4>${esc(d.about)} Sources don't agree</h4><ul>${d.says.map(s => `<li>${esc(s.text)} ${out(s.link, esc(s.by))}</li>`).join("")}</ul>${d.so ? `<p>${esc(d.so)}</p>` : ""}</div>`).join("");
const spotWays = p => `<ul class="ways">${p.ways.map(w => `<li><div><strong>${esc(w.how)}</strong><p>${esc(w.text)}</p></div><dl>${w.time ? `<div><dt>Time</dt><dd>${esc(w.time)}</dd></div>` : ""}<div><dt>Cost</dt><dd>${w.cost ? money(esc(w.cost)) : "We don't know"}${w.on ? ` <small>${esc(w.on)}</small>` : ""}</dd></div></dl></li>`).join("")}</ul>${spotDiffer(p, "ways")}`;
// Everybody we know who takes people here: our own list, then the options on the pages about things to do, then companies that posted a reel
function takers(id) {
  const same = (a, b) => a.toLowerCase().replace(/[^a-z0-9]/g, "") === b.toLowerCase().replace(/[^a-z0-9]/g, ""), list = INFO[id].take.map(t => ({ ...t }));
  const add = t => { if (!list.some(o => same(o.who, t.who))) list.push(t); };
  at(id).forEach(x => x.options.filter(o => o.match !== "none" && !/^(Families|Horsemen)/.test(o.who)).forEach(o => add({ who: o.who, what: o.text, price: o.price, on: o.price ? "seen December 2026" : "", link: o.link })));
  WATCH.filter(r => r.place === id && r.made === "company").forEach(r => add({ who: r.by, what: "Posted one of the reels below. We didn't find a page with this trip and its price.", price: r.offer, link: channel(r) }));
  return list.map(t => ({ ...t, posted: WATCH.some(r => r.place === id && r.made === "company" && same(r.by, t.who)) }));
}
const linkWord = l => l.startsWith("tel:") ? "Call" : l.includes("youtube.com") ? "See the channel" : l.includes("instagram.com") ? "Open Instagram" : "Open their page";
function spotWho(id) {
  const p = INFO[id], list = takers(id);
  return `<div class="own ${p.own.ok ? "yes" : ""}"><h3>${p.own.ok ? "You can go on your own" : "Not easy on your own"}</h3><p>${esc(p.own.text)}</p></div>
    ${list.length ? `${rideAt(id) ? `<p class="ride-after"><a ${rideTo(rideAt(id))}>Compare what they ask for a horse trek with your group</a></p>` : ""}<h3>Companies and local offices we know</h3><ul class="takers">${list.map(t => `<li><div><strong>${esc(t.who)}</strong>${t.posted ? `<b class="posted">Posted a reel from here</b>` : ""}<p>${esc(t.what)}</p>${t.price ? `<p class="cost">${money(esc(t.price))}${t.on ? ` <small>${esc(t.on)}</small>` : ""}</p>` : ""}</div>${out(t.link, linkWord(t.link))}</li>`).join("")}</ul>` : `<p>We haven't found a company with this trip on its own page yet.</p>`}
    <p class="small-note">Nobody pays to be on this list. We haven't travelled with these companies, so check the price and what's included before you pay.</p>${spotDiffer(p, "who")}`;
}
const spotCard = r => `<li data-spotreel="${r.id}"><div class="spot-film"><button data-spotplay="${r.id}" aria-label="Play ${esc(r.title)}, by ${esc(r.by)}"><img src="${poster(r)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'"><i aria-hidden="true">${icon("play")}</i></button></div>
    <strong>${esc(r.title)}</strong><span>Filmed by ${out(channel(r), esc(r.by))}</span>${r.views || r.sure ? `<small>${[r.sure === "looks" && "The place is our best guess", r.views && seen(r.views)].filter(Boolean).join("<br>")}</small>` : ""}</li>`;
// The places with a list of their own (places-….html). SEE_IN: these places share the list of the lake
const SEE = { talas: "We have a list of about 100 places in and around Talas: Manas Ordo, the town, places to eat and sleep, Besh-Tash, the Kirov dam and Sheker.", naryn: "We have a list of about 110 places in and around Naryn: mosques, statues, parks, markets, places to eat and sleep, Salkyn-Tor park, Eki-Naryn and the road from Bishkek.", "tash-rabat": "We have a list of more than 40 places in the valley and on the way: yurt camps, the gorge, the passes to Chatyr-Kul lake, an old fortress, an animal market and a high waterfall.", "kel-suu": "We have a list of more than 30 places at the lake and on the road there: lookouts, caves, yurt camps, river crossings and the border posts.", "song-kul": "We have a list of more than 60 places at the lake and on the way up: yurt camps, passes, lookouts, rock drawings, old stone circles and a waterfall.", "ala-kul": "We have a list of more than 50 places on the trek and in the Karakol gorge: the bridges, yurt camps, tent places, springs, waterfalls and the pass.", arashan: "We have a list of more than 50 places in the valley and on the way up: hot pools, bath houses, yurt camps, guesthouses, bridges and lookouts.", "ala-archa": "We have a list of about 60 places in the park: lookouts, waterfalls, mountain huts, bridges, lakes and places to sleep and eat.", "jalal-abad": "We have a list of almost 100 statues, buildings, springs, markets, mosques and places to eat in Jalal-Abad.", bishkek: "We have a list of almost 200 statues, buildings, parks, bazaars and places to eat in Bishkek.", karakol: "We have a list of about 120 statues, old houses, mosques, bazaars and places to eat in and around Karakol.", osh: "We have a list of about 170 statues, caves, mosques, parks, bazaars and places to eat in Osh. Some of them have moved or closed in 2026, and the list says which.", uzgen: "We have a list of about 40 places in and around Uzgen: the old buildings, statues, parks, mosques, markets and places to eat.", arslanbob: "We have a list of the waterfalls, lookouts, lakes and other places in and around Arslanbob.", "issyk-kul": "We have a list of about 210 places around the lake: canyons, waterfalls, hot springs, beaches, statues, old ruins and places to eat." };
const SEE_TITLE = { talas: "What to see in and around Talas", naryn: "What to see in and around Naryn", uzgen: "What to see in Uzgen", arslanbob: "What to see in Arslanbob", "issyk-kul": "What to see around the lake", "ala-archa": "What to see in the park", arashan: "What to see in the valley", "ala-kul": "Places on the trek", "song-kul": "What to see around the lake", "kel-suu": "At the lake and on the way", "tash-rabat": "What else to see around here" };
const SEE_IN = { skazka: "issyk-kul", "jeti-oguz": "issyk-kul", bokonbayevo: "issyk-kul", "ak-say": "issyk-kul" };
// The parts of a finished page: see, sleep and eat are lists with a price and where it comes from. Beyond "first" rows the rest is folded away
const spotFact = f => `<li><div><strong>${esc(f.name)}</strong>${f.cost ? `<b>${money(esc(f.cost))}</b>` : ""}</div><p>${esc(f.text)}</p><small>${f.hours ? `${esc(f.hours)}. ` : ""}${out(f.link, esc(f.by))}${f.on ? `, ${esc(f.on)}` : ""}</small></li>`;
const spotFacts = (list, first = 4) => `<ul class="finds">${list.slice(0, first).map(spotFact).join("")}</ul>${list.length > first ? `<details class="rest"><summary>Show ${list.length - first} more</summary><ul class="finds">${list.slice(first).map(spotFact).join("")}</ul></details>` : ""}`;
const spotMoney = p => `${p.money.trips.map(t => `<div class="sum"><h3>${esc(t.how)}</h3><dl>${t.parts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${money(esc(b))}</dd></div>`).join("")}<div class="all"><dt>Together</dt><dd>${money(esc(t.all))}</dd></div></dl></div>`).join("")}<p class="small-note">${esc(p.money.note)}</p>`;
const SPOT_JUMP = [["when", "When to go"], ["first", "For beginners"], ["see", "What to see"], ["ways", "Getting there"], ["money", "Whole cost"], ["sleep", "Sleep"], ["eat", "Eat"], ["who", "Who can take you"], ["reels", "Reels"], ["near", "Map"]]; // the buttons at the top of a finished page
function spotView(id) {
  const w = WHERE[id], p = INFO[id], reels = spotReels(id), eat = eatAt(id), things = EXPERIENCES.filter(x => x.place === id || x.id === w.exp);
  const part = (name, title, html) => `<section class="spot-part" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`;
  return `<div class="bar-top">${backButton()}${whenBox()}</div>${band(id, { top: true, first: id === "bishkek" ? BAZAAR : "" })}<article class="spot">
    ${newsBox("spot", id)}
    <dl class="glance"><div><dt>Best months</dt><dd>${esc(p.glance.best)}</dd></div><div><dt>Fewest days from Bishkek</dt><dd>${w.days ? count(w.days, "day") : "We don't know"}${id === "bishkek" ? "" : `<small>there and back</small>`}</dd></div><div><dt>Cost</dt><dd>${money(esc(p.glance.cost))}</dd></div><div><dt>How hard</dt><dd>${esc(p.glance.hard)}</dd></div></dl>
    ${p.first ? `<nav class="jump" aria-label="Parts of this page">${SPOT_JUMP.map(([to, text]) => `<button data-spotgo="${to}">${text}</button>`).join("")}</nav>` : ""}
    ${rideCard(id)}
    ${part("when", "Can you go?", spotWhen(id))}
    ${p.first ? part("first", "Can a beginner do it?", `<ul class="know">${p.first.map(k => `<li>${esc(k)}</li>`).join("")}</ul>`) : ""}
    ${SEE[SEE_IN[id] ?? id] ? part("see", SEE_TITLE[id] ?? (w.city ? "What to see in the city" : "What else to see around the lake"), `${sightCards(id)}${id === "bishkek" ? `<p class="to-safe"><a ${bazaarsTo()}>All the bazaars of Bishkek, with maps of where to find what</a></p><p class="to-safe"><a ${lmTo()}>Statues, landmarks and parks, with a walk of 4 km</a></p>` : ""}${p.see ? spotFacts(p.see) : ""}<p class="lead">${SEE[SEE_IN[id] ?? id]} Each one has its own point on the map.</p><a class="go" href="places-${SEE_IN[id] ?? id}.html">See the list and the map</a>`) : ""}
    ${part("ways", id === "bishkek" ? "Getting there and around" : "Getting there from Bishkek", `${id === "bishkek" ? "" : `<p class="lead">${esc(w.stay)}</p>`}${spotWays(p)}`)}
    ${p.money ? part("money", "What the whole trip costs", spotMoney(p)) : ""}
    ${p.sleep ? part("sleep", "Where to sleep", spotFacts(p.sleep)) : ""}
    ${p.eat ? part("eat", "Where to eat", `${spotFacts(p.eat)}${eat.length ? `<h3>With a video of the meal</h3><ul class="rows">${eat.map(foodRow).join("")}</ul>` : ""}<p class="to-safe"><a ${eatsTo()}>What to eat in Kyrgyzstan: a picture menu with prices</a></p>`) : ""}
    ${part("who", "Who can take you", spotWho(id))}
    ${part("reels", reels.length === 1 ? "A reel from here" : `${reels.length} reels from here`, `<p class="lead">Tap one to play it here. The videos stay on YouTube, on the channels of the people who made them.</p><ul class="spot-reels">${reels.map(spotCard).join("")}</ul>${reels.length > 1 ? `<button class="go second" data-spotall="${id}">Scroll through them in the reels</button>` : ""}`)}
    ${things.length ? part("do", "What you can do here", `<ul class="rows">${things.map(row).join("")}</ul>`) : ""}
    ${part("know", "Good to know", `<ul class="know">${p.know.map(k => `<li>${esc(k)}</li>`).join("")}</ul>${spotDiffer(p, "know")}<p class="to-safe"><a ${safeTo()}>Is Kyrgyzstan safe? What to watch for, and who to call</a></p>`)}
    ${part("near", "On the map", `<div class="spot-map" id="spot-map" role="region" aria-label="Map with ${esc(w.name)} and places nearby"></div><p class="map-links">${out(directions(w.lat, w.lon), "Open in Google Maps")}<button class="link" data-spotmap="${id}">See it on our big map</button></p>
      <h3>Places nearby</h3><ul class="near">${nearSpots(id).map(n => `<li><a ${spotTo(n.k)}><strong>${esc(n.w.name)}</strong><span>About ${roundKm(n.km)} km in a straight line</span></a></li>`).join("")}</ul>
      <details class="rest all-places"><summary>All ${Object.keys(INFO).length} places</summary><ul>${Object.keys(INFO).filter(spotOn).map(k => k === id ? `<li>${esc(WHERE[k].name)}</li>` : `<li><a ${spotTo(k)}>${esc(WHERE[k].name)}</a></li>`).join("")}</ul></details>
      ${eat.length && !p.eat ? `<h3>Where to eat</h3><ul class="rows">${eat.map(foodRow).join("")}</ul>` : ""}`)}
    ${part("next", "Keep it for later", `<p class="lead">Save this place, and see which months work for everything on your list.</p>${saveBox()}<button class="go second" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p>`)}
    ${part("from", "Where this comes from", `<p>We read these pages on ${esc(p.checked)}. Prices change, so take them as a guide.</p><ul class="sources">${p.sources.map(s => `<li>${out(s.link, esc(s.by))}<span>${esc(s.for)}</span></li>`).join("")}</ul>
      ${PHOTOS[id] ? credit([id]) : ""}<h3>What we don't know</h3><ul class="know">${p.unknown.map(k => `<li>${esc(k)}</li>`).join("")}</ul>`)}
  </article>`;
}

/* Opening it, and what moves on it */
const spot = { player: null, playing: "", map: null };
let readyMade = !!document.querySelector("#panel .spot"); // the file already had the page in it. Then nothing jumps when the rest has loaded
function openSpot(id) {
  if (!spotOn(id)) return;
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: id });
  setHash("place-" + id); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function closeSpot() { stopSpot(); spot.map?.remove(); spot.map = null; closeLandmarks(); }
function stopSpot() {
  try { spot.player?.destroy(); } catch {} spot.player = null;
  const li = spot.playing && $(`[data-spotreel="${spot.playing}"]`), r = WATCH.find(r => r.id === spot.playing); spot.playing = "";
  if (li && r) li.outerHTML = spotCard(r);
}
async function playSpot(id) { // the video plays where its picture was. The one before it goes back to being a picture
  stopSpot(); const r = WATCH.find(r => r.id === id), box = $(`[data-spotreel="${id}"] .spot-film`); if (!r || !box) return; spot.playing = id; stopClip();
  const sorry = () => { if (spot.playing === id) box.innerHTML = `<p>This reel doesn't play here. ${out(`https://www.youtube.com/shorts/${id}`, "Watch it on YouTube")}</p>`; };
  box.innerHTML = "<div></div>"; box.classList.add("on");
  try { await youtube(); } catch { return sorry(); }
  if (spot.playing !== id || !box.isConnected) return;
  spot.player = new YT.Player(box.firstElementChild, { host: "https://www.youtube-nocookie.com", videoId: id, width: "100%", height: "100%", playerVars: { autoplay: 1, playsinline: 1, rel: 0, ...(r.start ? { start: r.start } : {}), ...(r.end ? { end: r.end } : {}) },
    events: { onReady: e => { const f = e.target.getIframe(); f.title = `${r.title}, from YouTube`; f.focus({ preventScroll: true }); e.target.playVideo(); }, onAutoplayBlocked: e => { e.target.mute(); e.target.playVideo(); }, onError: sorry } });
}
function mountSpot(id) {
  if (state.month) seasons.show($("#panel .band"), state.month);
  const el = $("#spot-map"); if (!el || !window.L) return el?.remove();
  const w = WHERE[id], m = spot.map = L.map(el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .25, maxZoom: 16, dragging: !phone.matches, touchZoom: !phone.matches, scrollWheelZoom: false, doubleClickZoom: !phone.matches });
  L.control.attribution({ prefix: false }).addTo(m); layer(w.city ? "city" : "land").addTo(m); el.classList.toggle("streets", !!w.city);
  const eat = eatAt(id), close = w.city ? [] : nearSpots(id), lons = [w, ...close.map(n => n.w)].map(p => p.lon), east = close.length && w.lon > (Math.min(...lons) + Math.max(...lons)) / 2; // its name goes to the side with room
  const pins = [];
  close.forEach(n => pins.push(L.marker(n.w, { alt: n.w.name, icon: L.divIcon({ className: "pin small-pin", iconSize: [18, 18] }) }).addTo(m).bindTooltip(esc(n.w.name), { permanent: true, direction: n.w.lat > w.lat ? "top" : "bottom", offset: [0, n.w.lat > w.lat ? -9 : 9], className: "pin-label" }).on("click", () => openSpot(n.k))));
  eat.forEach(f => pins.push(L.marker(f, { alt: f.name, icon: L.divIcon({ className: "pin small-pin", iconSize: [18, 18] }) }).addTo(m).bindTooltip(esc(f.name), { permanent: true, direction: "right", offset: [9, 0], className: "pin-label" }).on("click", () => openFood(f.id))));
  const mine = L.marker(w, { alt: w.name, zIndexOffset: 1000, icon: L.divIcon({ className: "pin live-pin", iconSize: [26, 26] }) }).addTo(m).bindTooltip(esc(w.name), { permanent: true, direction: east ? "left" : "right", offset: [east ? -14 : 14, 0], className: "pin-label on" });
  const all = [w, ...close.map(n => n.w), ...eat].map(p => [p.lat, p.lon]);
  if (w.wide) m.fitBounds(L.latLng(w).toBounds(w.wide * 2200), { animate: false }); else if (all.length > 1) m.fitBounds(all, { animate: false, maxZoom: w.city ? 14 : 11, paddingTopLeft: [62, 44], paddingBottomRight: [east ? 62 : phone.matches ? 100 : 120, 44] }); else m.setView([w.lat, w.lon], w.city ? 13 : 10, { animate: false });
  // Names that would cover each other: the first one stays, the others only show when you point at the pin. All of them are in the list below the map
  const kept = [];
  [mine, ...pins].forEach(p => { const t = p.getTooltip(), b = t.getElement().getBoundingClientRect(); if (kept.some(k => k.left < b.right && b.left < k.right && k.top < b.bottom && b.top < k.bottom)) { const text = t.getContent(); p.unbindTooltip().bindTooltip(text, { direction: "top", offset: [0, -9], className: "pin-label" }); } else kept.push(b); });
}
// The map of all reels comes back as it was: same spot, same filters, same open card
let mapWas = null;
function rememberMap() { if (wideMap) mapWas = { trip: tripOn.id && { ...tripOn }, at: wideMap.getCenter(), zoom: wideMap.getZoom(), ids: peek.ids, name: $("#peek h2")?.textContent, y: [$("#explore").scrollTop, $(".explore-list").scrollTop, $("#peek").scrollTop] }; }
function restoreMap() { // true when there was something to go back to
  const was = mapWas; mapWas = null; if (!was) return false;
  wideMap.invalidateSize({ pan: false }); wideMap.setView(was.at, was.zoom, { animate: false }); drawExplore();
  if (was.trip) openTrip(was.trip.id, was.trip); else if (was.ids) openPeek(was.ids, variedReels(watchList("place").filter(r => was.ids.includes(r.place))), was.name);
  [$("#explore"), $(".explore-list"), $("#peek")].forEach((el, i) => { el.scrollTop = was.y[i]; }); return true;
}
// Links to a place, anywhere on the site. With Ctrl, Shift or the middle button the browser opens a new tab as usual
document.addEventListener("click", e => {
  const a = e.target.closest?.("a[data-spot]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openSpot(a.dataset.spot);
});
// Returns true when the click belonged to a place page
function spotClick(d) {
  if (d.spotplay) return phone.matches ? tapReel(d.spotplay) : playSpot(d.spotplay), true;
  if (d.spotgo) { const h = $(`#spot-${d.spotgo} h2`); h.tabIndex = -1; h.focus({ preventScroll: true }); h.parentElement.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return true; }
  if (d.spotall) { clearPick(); clearTrip(); pick.place = spotParts(d.spotall).join("+"); return openWatch(spotReels(d.spotall)[0].id), true; }
  if (d.spotmap) { mapWas = null; clearPick(); clearTrip(); return openExplore(d.spotmap), true; }
}
