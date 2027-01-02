// The list page of a city: search, kinds, the map and which reels show each place.
// The page (places-bishkek.html, places-karakol.html) sets CITY and PLACES first. CITY.lead is for a list that isn't about a town, CITY.kinds for other names of the kinds. A new city needs its own places-….js and a copy of one of those small pages
// make-pages.mjs runs this file too and writes listPage() into the small pages, so the text is there before this has loaded, and Google can read it
const $ = s => document.querySelector(s), esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ё/g, "е").replace(/ң/g, "н").replace(/ө/g, "о").replace(/ү/g, "у").replace(/[’'"«»-]/g, " ");
const far = (a, b) => Math.hypot((a.lat - b.lat) * 111200, (a.lon - b.lon) * 81500);
// Which reels show a place: the beats in watch.js that sit on its point. Each beat goes to the place next to it only. CITY.near: how many metres away it may be
const reels = {};
for (const r of WATCH) for (const b of r.beats || []) {
  if (!("lat" in b)) continue;
  const p = PLACES.map(p => [far(p, b), p]).sort((x, y) => x[0] - y[0])[0];
  if (p[0] < (CITY.near ?? 120)) { const l = reels[p[1].id] ??= []; if (l.at(-1)?.r !== r) l.push({ r, b }); }
}
const words = PLACES.map(p => plain([p.en, p.ru, p.ky, p.look, p.fact, ...p.also].join(" ")));
const shown = Object.keys(reels).length > 0; // false: no reel with an exact spot here yet
const kinds = [...new Set(PLACES.map(p => p.kind))], KIND = { statue: "Statues", memorial: "Memorials", landmark: "Other things to spot", nature: "Canyons, waterfalls and rocks", stay: "Places to sleep", spring: "Hot springs", beach: "Beaches and piers", ruin: "Old ruins", art: "Murals and mosaics", square: "Squares", building: "Buildings", museum: "Museums", theatre: "Theatres and cinemas", faith: "Mosques and churches", park: "Parks", market: "Bazaars", food: "Food", ...CITY.kinds };
const KINDS = `<option value="">All kinds</option>` + kinds.map(k => `<option value="${k}">${KIND[k]} (${PLACES.filter(p => p.kind === k).length})</option>`).join("");
const inside = p => `${p.photo ? `<img src="${esc(p.photo.src)}" alt="${esc(p.en)}" loading="lazy"><small>Photo: <a href="${esc(p.photo.page)}" target="_blank" rel="noopener">${esc(p.photo.by)}</a>, ${esc(p.photo.lic)}</small>` : ""}
  ${p.look ? `<p>${esc(p.look)}.</p>` : ""}${p.fact ? `<p>${esc(p.fact)}. ${[p.from].flat().map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">Read at ${esc(new URL(u).hostname.replace("www.", ""))}</a>`).join(", ")}</p>` : ""}${p.also.length ? `<p><b>Also written</b> ${esc(p.also.join(", "))}</p>` : ""}
  ${reels[p.id] ? `<p><b>In our reels</b></p><ul>${reels[p.id].map(({ r, b }) => `<li><a href="./#watch-${r.id}">${esc(r.title)}, from second ${Math.floor(b.sec)}</a></li>`).join("")}</ul>` : ""}
  <p><a href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}" target="_blank" rel="noopener">Open the point in Google Maps</a></p>`;
const row = p => `<li class="place" id="p-${p.id}"><button aria-expanded="false" data-id="${p.id}">${p.photo ? `<img class="shot" src="${esc(p.photo.src)}" alt="" loading="lazy">` : `<span class="shot">No photo yet</span>`}<span><strong>${esc(p.en)}</strong><em>${esc([p.ru, p.ky].filter((x, i, a) => x && a.indexOf(x) === i && x !== p.en).join(" · "))}</em>${reels[p.id] ? `<span class="seen">In ${reels[p.id].length === 1 ? "1 reel" : reels[p.id].length + " reels"}</span>` : ""}</span></button><div class="more" hidden>${inside(p)}</div></li>`;
const amount = l => l.length === 1 ? "1 place" : `${l.length} places`;
const LEAD = CITY.lead || "Statues, buildings, parks and places to eat, each with its own point on the map.";
const listPage = () => `<header class="menu">
  <a class="logo" href="./" aria-label="Kyrgyzstan, to the front page">Kg</a>
  <nav id="tabs" aria-label="Main"><a href="./"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg><span>Home</span></a><a href="./#reels"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><span>Reels</span></a><a href="./#map"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20"/></svg><span>Map</span></a><a href="./#places" aria-current="page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20l6.5-13 4 7.5 2-3.5L21 20zM7.5 11l2 1.6 2-1.6"/></svg><span>Places</span></a><a href="./#drive"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3L4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3"/></svg><span>Drive</span></a><a href="./#things"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z"/></svg><span>Things to do</span></a><a href="./#news"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2h-1M7.5 9h6M7.5 12.5h6M7.5 16h3.5"/></svg><span>News</span></a></nav>
  <a id="mine" href="./#my-trip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4.5L6 20z"/></svg><span>My trip</span></a>
</header>
<main>
  <div class="side">
    <a class="back" href="places/${CITY.id}/">Back to ${CITY.name}</a>
    <h1>${CITY.name}, place by place</h1>
    <p class="lead">${LEAD}${shown ? `<span id="orange"> The ${document.documentElement.classList?.contains("bold") ? "red" : "orange"} ones are in our reels.</span>` : ""}</p>
    <div class="pick"><input id="find" type="search" placeholder="Search in English, Russian or Kyrgyz" aria-label="Search"><select id="kind" aria-label="Kind of place">${KINDS}</select></div>
    <label class="only"${shown ? "" : ` style="display:none"`}><input type="checkbox" id="seen"> Only the ones in our reels</label>
    <p id="count" role="status">${amount(PLACES)}</p>
    <ul id="list">${PLACES.map(row).join("")}</ul>
    <p class="foot">Points and names: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>, under the Open Database License. Photos: Wikimedia Commons, with the name of each photographer under the photo.</p>
  </div>
  <div id="map" role="region" aria-label="Map of the places"></div>
</main>`;
document.querySelectorAll("body > .menu, body > main").forEach(e => e.remove()); // the ready-made copy, which can be older than the list
document.body.insertAdjacentHTML("afterbegin", listPage());
const map = L.map("map").setView(CITY.at, CITY.zoom), marks = {};
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>` }).addTo(map);
for (const p of PLACES) marks[p.id] = L.marker([p.lat, p.lon], { alt: p.en, icon: L.divIcon({ className: "", iconSize: [16, 16], html: `<span class="dot ${reels[p.id] ? "on-reel" : ""}"></span>` }) }).bindTooltip(esc(p.en), { direction: "top", offset: [0, -8] }).on("click", () => open(p.id, true)).addTo(map);
let now = null;
function open(id, fromMap) {
  if (now) { document.getElementById("p-" + now)?.classList.remove("on"); const m = $(`#p-${now} .more`); if (m) m.hidden = true; $(`#p-${now} > button`)?.setAttribute("aria-expanded", "false"); marks[now].getElement()?.firstChild.classList.remove("now"); marks[now].setZIndexOffset(0); }
  if (now === id && !fromMap) { now = null; return; }
  now = id; const p = PLACES.find(p => p.id === id), li = $("#p-" + id), m = li.querySelector(".more");
  m.hidden = false; li.querySelector("button").setAttribute("aria-expanded", "true");
  marks[id].getElement()?.firstChild.classList.add("now"); marks[id].setZIndexOffset(1000);
  if (fromMap) li.scrollIntoView({ block: "start" }); else map.setView([p.lat, p.lon], Math.max(map.getZoom(), 16), { animate: false });
}
function draw() {
  const q = plain($("#find").value).split(/\s+/).filter(Boolean), k = $("#kind").value, s = $("#seen").checked; now = null;
  const some = PLACES.filter((p, i) => (!k || p.kind === k) && (!s || reels[p.id]) && q.every(w => words[i].includes(w)));
  $("#count").textContent = amount(some);
  $("#list").innerHTML = some.map(row).join("") || `<li class="place"><p style="padding:18px 0">Nothing with that name. Try a shorter word.</p></li>`;
  for (const p of PLACES) some.includes(p) ? marks[p.id].addTo(map) : marks[p.id].remove();
  if (some.length && (q.length || k || s)) map.fitBounds(L.latLngBounds(some.map(p => [p.lat, p.lon])), { padding: [40, 40], maxZoom: 16, animate: false });
}
$("#list").addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) open(b.dataset.id); });
$("#find").addEventListener("input", draw); $("#kind").addEventListener("change", draw); $("#seen").addEventListener("change", draw);
// How many things are saved in "My trip" (mytrip.js keeps them in this browser)
try { const n = JSON.parse(localStorage.getItem("my-trip"))?.length; if (n) $("#mine").insertAdjacentHTML("beforeend", `<b>${Number(n)}</b>`); } catch {}
