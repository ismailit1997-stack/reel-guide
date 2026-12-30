const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MATCH = { named: "Named in the reel", self: "Posted the reel", found: "Not from the reel, found separately", none: "No guide needed" };
const CLOSE = { same: "The same trip", similar: "A similar trip" };
const CREDIT = '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless by EOX</a>, Copernicus data 2016 & 2017';
const state = { month: 0, tag: "", text: "", exp: null, reel: null, pasted: null, unknown: null, error: "", link: "", reelsOn: false };
// The shared page (see index.html there) uses a saved map picture and links to Instagram, because its host blocks both.
const SHARED = "shared" in document.documentElement.dataset;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const whole = s => esc(s).replace(/[^\s]+-[^\s]+/g, "<span class=\"whole\">$&</span>"); // no line break inside "Ala-Kul"
const at = place => EXPERIENCES.filter(x => x.place === place);
const placeOf = x => PLACES.find(p => p.id === x.place);
const current = () => EXPERIENCES.find(x => x.id === state.exp);
const tags = [...new Set(EXPERIENCES.flatMap(x => x.tags))];
const phone = matchMedia("(max-width:799px)");
// "Jun to Oct", from a list of months
function span(ms) {
  if (ms.length === 12) return "All year";
  const first = ms.find(m => !ms.includes((m + 10) % 12 + 1)), last = ms.find(m => !ms.includes(m % 12 + 1));
  return `${MONTHS[first - 1]} to ${MONTHS[last - 1]}`;
}
// A square cut from the saved satellite picture (map.jpg), centred on the place
const EDGE = { n: 43.765143, w: 74.19342, s: 40.92389, e: 81.609192 };
const merc = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
function thumb(p, size = 76, wide = 1500) {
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
    return { url: u.origin + u.pathname + (u.searchParams.get("v") ? "?v=" + encodeURIComponent(u.searchParams.get("v")) : ""), from: host === "tiktok.com" ? "TikTok" : "YouTube" };
  return null;
}
function findReel(text) {
  const link = readLink(text.trim());
  Object.assign(state, { error: "", unknown: null, pasted: null, link: text.trim() });
  if (!link) state.error = "That isn't a link to a reel. In Instagram, tap Share, then Copy link, and paste it here.";
  else if (link.share) state.error = "This is a short share link, and it hides which reel it is. Open it in your browser, then copy the address from there.";
  else {
    const hits = EXPERIENCES.filter(x => x.reels.includes(link.id));
    if (hits.length) {
      state.pasted = link.id; state.link = "";
      if (hits.length === 1) return openExp(hits[0].id, link.id);
    } else {
      state.unknown = link; state.link = "";
      if (!saved.all().some(r => r.url === link.url)) state.unknown.kept = saved.write([{ ...link, note: "" }, ...saved.all()]);
      else state.unknown.kept = true;
    }
  }
  paint(); $("#panel").scrollTop = 0;
}

/* Map */
const map = window.L && L.map("map", { zoomControl: false, attributionControl: false, minZoom: 7, maxZoom: 13, zoomSnap: 0.25 });
const pins = {};
const labelSide = p => phone.matches && p.phoneLabel || p.label;
if (map) {
  if (!phone.matches) L.control.zoom({ position: "bottomright" }).addTo(map);
  L.control.attribution({ prefix: false, position: "bottomright" }).addTo(map);
  if (SHARED) {
    const edge = [[43.765143, 74.19342], [40.92389, 81.609192]];
    L.imageOverlay("map.jpg", edge, { attribution: CREDIT, className: "ground" }).addTo(map);
    map.setMaxBounds(edge); map.setMaxZoom(10.5);
  } else L.tileLayer("https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg", { attribution: CREDIT }).addTo(map);
  PLACES.forEach(p => {
    const m = L.marker([p.lat, p.lon], { alt: p.name, icon: L.divIcon({ className: "pin", iconSize: [30, 30], html: `<span>${at(p.id).length}</span>` }) }).addTo(map);
    m.bindTooltip(p.name, { permanent: true, direction: labelSide(p), className: "pin-label", offset: { left: [-14,0], right: [14,0], top: [0,-14], bottom: [0,14] }[labelSide(p)] });
    m.on("click", () => phone.matches ? showSheet(p) : openPlace(p.id));
    pins[p.id] = m;
  });
  fitAll();
  map.on("resize", () => { if (!state.exp) fitAll(); });
}
function fitAll() {
  const small = phone.matches;
  map.fitBounds(PLACES.map(p => [p.lat, p.lon]), { animate: false, paddingTopLeft: small ? [48, 110] : [90, 50], paddingBottomRight: small ? [52, 190] : [150, 50] });
  if (SHARED) { // zoom in a little when the saved picture wouldn't fill a tall window
    const cover = map.getBoundsZoom(map.options.maxBounds, true);
    if (!small && cover > map.getZoom() && cover - map.getZoom() <= 0.5) map.setZoom(cover, { animate: false });
  }
}
function paintMap() {
  if (!map) return;
  const m = state.month;
  $("#map").dataset.season = !m ? "" : [12,1,2,3].includes(m) ? "winter" : [6,7,8].includes(m) ? "summer" : "between";
  const here = current()?.place;
  PLACES.forEach(p => {
    const n = at(p.id).filter(fits).length, el = pins[p.id].getElement(), tip = pins[p.id].getTooltip().getElement();
    el.firstChild.textContent = n;
    [el, tip].forEach(e => { e.classList.toggle("off", !n); e.classList.toggle("on", here === p.id); });
    pins[p.id].setZIndexOffset(here === p.id ? 1000 : n ? 100 : 0);
  });
}

/* Months */
$("#months").innerHTML = `<button data-m="0">Any</button>` + MONTHS.map((n, i) => `<button data-m="${i + 1}" aria-label="${LONG[i]}">${n}</button>`).join("");
const whenBox = () => `<label class="when"><span>When?</span><select id="when-${state.exp ? "trip" : "home"}" data-when>${["Any month", ...LONG].map((n, i) => `<option value="${i}"${i === state.month ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;
$("#months").onclick = e => { const b = e.target.closest("button"); if (!b) return; state.month = +b.dataset.m; paint(); };

/* Panel */
const row = x => `<li><button class="row" data-exp="${x.id}">${thumb(placeOf(x))}<span class="row-text"><strong>${esc(x.title)}</strong><span>${esc(placeOf(x).name)}</span><em class="${state.month && inSeason(x) ? "now" : ""}">${span(x.months)}</em></span></button></li>`;
function listItems() {
  const rows = EXPERIENCES.filter(wanted), now = rows.filter(inSeason), later = rows.filter(x => !inSeason(x));
  if (!rows.length) return `<p class="empty">Nothing matches that yet. Try “horse” or “snow”, or <button class="link" data-clear>show everything</button>.</p>`;
  return `<h2>${state.month ? "Good in " + month() : "Around Issyk-Kul, Kyrgyzstan"} <span>${now.length} of ${EXPERIENCES.length}</span></h2>
    ${now.length ? `<ul>${now.map(row).join("")}</ul>` : `<p class="empty">None of these work in ${month()}. Pick another month.</p>`}
    ${later.length ? `<h2>Not in ${month()}</h2><ul class="later">${later.map(row).join("")}</ul>` : ""}`;
}
function pasteResult() {
  if (state.error) return `<p class="paste-error" role="alert">${state.error}</p>`;
  if (state.pasted) {
    const r = REELS[state.pasted];
    return `<div class="result"><h2>This reel shows several places</h2><p>It was posted by @${esc(r.by)}. ${esc(r.note || "")} Which part did you like?</p><ul>${EXPERIENCES.filter(x => x.reels.includes(state.pasted)).map(row).join("")}</ul></div>`;
  }
  if (state.unknown) {
    const k = state.unknown, mine = saved.all().find(r => r.url === k.url);
    return `<div class="result"><h2>We don't know this one yet</h2><p>${k.kept ? "It's saved as a request, in this browser only." : "Your browser didn't let us save it."} If you know what it shows, add a note.</p>
      ${k.kept ? `<label>What did you see?<input id="note" data-url="${esc(k.url)}" value="${esc(mine?.note || "")}" placeholder="Hot springs in the snow, Iceland"></label>` : ""}
      <p>Meanwhile, search below for something like it.</p></div>`;
  }
  return "";
}
function requests() {
  const list = saved.all(); if (!list.length) return "";
  return `<section class="requests"><h2>Reels you asked about</h2><ul>${list.map((r, i) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.note || r.from + " reel")}</a><button class="link" data-remove="${i}" aria-label="Remove ${esc(r.note || "reel " + (i + 1))}">Remove</button></li>`).join("")}</ul></section>`;
}
function homeView() {
  return `<div class="hero"><header><h1>Paste the reel you saw</h1><p>See where it is, when to go and who can take you.</p></header>
    <form class="paste" id="paste"><input id="link" aria-label="Link to the reel" inputmode="url" autocomplete="off" placeholder="instagram.com/reel/…" value="${esc(state.link)}"><button>Find it</button></form>
    <p class="try">No link ready? <button class="link" data-try="DYHUchPtQUf">Try a horse ride</button> or <button class="link" data-try="DeugwbvRIMO">a winter tour</button></p></div>
    ${pasteResult()}
    <div class="browse"><label class="search"><span>Or search for what you want to do</span><input id="q" type="search" placeholder="Horse riding, snow, yurt" value="${esc(state.text)}"></label>${whenBox()}</div>
    <div class="tags">${tags.map(t => `<button data-tag="${t}" aria-pressed="${state.tag === t}">${t}</button>`).join("")}</div>
    <div id="list">${listItems()}</div>${requests()}
    <p class="foot">Early demo. Details checked 30 December 2026. The companies and creators shown haven't been contacted. Satellite pictures: ${CREDIT}.</p>`;
}
function verdict(x) {
  const a = answer(x), near = x.options.filter(o => optionOpen(x, o)).map(o => o.who);
  if (!state.month) return x.options.some(o => o.close === "same")
    ? ["same", "Yes, you can do this trip", "Choose a month to check your dates."]
    : ["similar", "You can do something close", "We haven't found the exact guide from the reel."];
  if (a === "same") return ["same", `Yes, you can do this in ${month()}`, x.best.includes(state.month) ? "It's one of the best months for it." : ""];
  if (a === "similar" && inSeason(x)) return ["similar", `Something close, in ${month()}`, "We haven't found the exact guide from the reel."];
  if (a === "similar") return ["similar", `Not this exact trip in ${month()}`, `But ${near.join(" and ")} ${near.length > 1 ? "offer" : "offers"} something similar.`];
  const next = [...YEAR.keys()].map(i => (state.month + i) % 12 + 1).find(m => x.months.includes(m));
  return ["no", `Not in ${month()}`, `The next month it works is ${LONG[next - 1]}.`];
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
    ${o.price ? `<p class="price">${esc(o.price)}</p>` : ""}<p>${esc(o.text)}</p>
    <a class="go" href="${esc(o.link)}" ${o.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(o.linkText)}</a></li>`;
}
function expView(x) {
  const p = placeOf(x), r = REELS[state.reel], [kind, big, small] = verdict(x), others = at(x.place).filter(y => y !== x);
  const bars = MONTHS.map((n, i) => { const m = i + 1; return `<li class="${x.best.includes(m) ? "best" : x.months.includes(m) ? "ok" : ""}${state.month === m ? " mine" : ""}"><span>${n[0]}</span></li>`; }).join("");
  const options = [...x.options].sort((a, b) => optionOpen(x, b) - optionOpen(x, a));
  const instead = kind === "no" ? EXPERIENCES.filter(y => y !== x && inSeason(y) && y.tags.some(t => x.tags.includes(t))).slice(0, 3) : [];
  return `<div class="bar-top"><button class="back" data-back>← All experiences</button>${whenBox()}</div>
    ${state.pasted === state.reel ? `<p class="hit">We know this reel. Here's how to do it.</p>` : ""}
    <header class="place"><p class="where">${esc(p.name)}<button class="link see-map" data-map>See on the map</button></p><h1>${whole(x.title)}</h1><p>${esc(x.about)}</p></header>
    <div class="answer ${kind}"><p><strong>${esc(big)}</strong></p>${small ? `<p>${esc(small)}</p>` : ""}</div>
    ${instead.length ? `<section><h3>Good in ${month()} instead</h3><ul>${instead.map(row).join("")}</ul></section>` : ""}
    <section class="watch"><h3>${x.reels.length > 1 ? `${x.reels.length} reels of this` : "The reel"}</h3>
      ${x.reels.length > 1 ? `<div class="switch" role="group" aria-label="Choose a reel">${x.reels.map(id => `<button data-switch="${id}" aria-pressed="${id === state.reel}"><span>@${esc(REELS[id].by)}</span><small>${esc(REELS[id].kind)}</small></button>`).join("")}</div>` : ""}
      ${x.reels.length > 1 ? "" : `<p class="by"><a href="https://www.instagram.com/${r.by}/" target="_blank" rel="noopener">@${esc(r.by)}</a><span class="kind ${r.sells ? "sells" : ""}">${esc(r.kind)}</span></p>`}
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}${reelBox(state.reel)}</section>
    <dl class="facts"><div><dt>Time</dt><dd>${esc(x.days)}</dd></div><div><dt>Difficulty</dt><dd>${esc(x.level)}</dd></div><div><dt>Rough price</dt><dd>${esc(x.price)}</dd></div><div><dt>Starts in</dt><dd>${esc(x.start)}</dd></div></dl>
    <section><h3>Who can take you</h3><ul class="options">${options.map(o => optionCard(x, o)).join("")}</ul></section>
    <section><h3>When to go</h3><ol class="bar" aria-hidden="true">${bars}</ol><p>${esc(x.when)}</p></section>
    <section><h3>Good to know</h3><p>${esc(x.tip)}</p></section>
    ${others.length ? `<section><h3>Also in ${esc(p.name)}</h3><ul>${others.map(row).join("")}</ul></section>` : ""}`;
}
function loadReel() {
  if (!state.reelsOn || !state.exp) return;
  if (window.instgrm) return instgrm.Embeds.process();
  if ($("#ig")) return;
  document.body.append(Object.assign(document.createElement("script"), { id: "ig", src: "https://www.instagram.com/embed.js", async: true }));
}
function paint() {
  document.querySelectorAll("#months button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.m === state.month));
  const x = current(), panel = $("#panel"), top = panel.scrollTop;
  document.body.classList.toggle("open", !!x); showMap(false);
  document.title = x ? `${x.title}, ${placeOf(x).name}` : "Issyk-Kul, reel by reel";
  panel.innerHTML = x ? expView(x) : homeView();
  panel.scrollTop = top;
  paintMap(); loadReel();
}
function setHash(name) { if (location.hash.slice(1) !== name) try { history.pushState(null, "", "#" + name); } catch { /* the page still works without it */ } }
function openExp(id, reel) {
  const x = EXPERIENCES.find(y => y.id === id); if (!x) return;
  state.exp = id; state.reel = x.reels.includes(reel) ? reel : x.reels[0];
  setHash(id);
  paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true });
  const p = placeOf(x);
  if (map) map.panTo([p.lat, p.lon], { animate: !matchMedia("(prefers-reduced-motion: reduce)").matches });
  if (phone.matches) scrollTo(0, 0);
}
/* Phones: the map opens over the page, and a pin shows its trips at the bottom */
function showMap(on) {
  document.body.classList.toggle("map-open", on);
  $("#map-toggle").textContent = on ? "Close map" : "Map";
  $("#sheet").innerHTML = "";
  if (!on || !map) return;
  map.invalidateSize({ pan: false }); fitAll();
  const x = current(); if (x) showSheet(placeOf(x));
}
function showSheet(p) {
  $("#sheet").innerHTML = `<h2>${esc(p.name)}</h2><ul>${at(p.id).map(row).join("")}</ul>`;
  PLACES.forEach(q => [pins[q.id].getElement(), pins[q.id].getTooltip().getElement()].forEach(e => e.classList.toggle("on", q === p)));
}
$("#map-toggle").onclick = () => showMap(!document.body.classList.contains("map-open"));
$("#sheet").onclick = e => { const b = e.target.closest("[data-exp]"); if (b) openExp(b.dataset.exp, state.pasted); };
const openPlace = id => openExp((at(id).find(fits) || at(id)[0]).id);
function goHome() {
  Object.assign(state, { exp: null, reel: null, pasted: null, unknown: null, error: "", link: "" });
  paint(); $("#panel").scrollTop = 0; if (map) fitAll(); if (phone.matches) scrollTo(0, 0);
}
addEventListener("popstate", () => EXPERIENCES.some(x => x.id === location.hash.slice(1)) ? openExp(location.hash.slice(1)) : goHome());

$("#panel").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.exp) return openExp(d.exp, state.pasted);
  if (d.try) return findReel(`https://www.instagram.com/reel/${d.try}/`);
  if ("back" in d) { setHash("all"); return goHome(); }
  if ("map" in d) return showMap(true);
  if (d.switch) state.reel = d.switch;
  else if ("play" in d) state.reelsOn = true;
  else if (d.tag) state.tag = state.tag === d.tag ? "" : d.tag;
  else if (d.remove) { saved.write(saved.all().filter((_, i) => i !== +d.remove)); state.unknown = null; }
  else if ("clear" in d) { state.tag = ""; state.text = ""; }
  else return;
  paint();
});
$("#panel").addEventListener("submit", e => { e.preventDefault(); findReel($("#link").value); });
$("#panel").addEventListener("input", e => {
  if (e.target.id === "q") { state.text = e.target.value.trim(); $("#list").innerHTML = listItems(); paintMap(); }
  if (e.target.id === "link") state.link = e.target.value;
  if (e.target.id === "note") saved.write(saved.all().map(r => r.url === e.target.dataset.url ? { ...r, note: e.target.value.trim() } : r));
});
$("#panel").addEventListener("change", e => { if ("when" in e.target.dataset) { state.month = +e.target.value; return paint(); } if (e.target.id === "note") { const s = $(".requests"); if (s) s.outerHTML = requests(); } });
const KEEP = ["month", "tag", "text", "exp", "reel", "pasted", "link"];
window.claude?.hot?.snapshot(() => Object.fromEntries(KEEP.map(k => [k, state[k]])));
function start(before) { if (location.hash) openExp(location.hash.slice(1)); Object.assign(state, before); paint(); }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start();
