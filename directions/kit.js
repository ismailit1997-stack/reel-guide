// Shared parts of the three design directions: real data from ../watch.js, ../reels.js and ../placeinfo.js, photos with a free licence.
const M = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const C = (path, name, w = 1920) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${name}/${w}px-${name}`;
const F = u => () => `https://live.staticflickr.com/${u}_b.jpg`;
const PH = {
  "ala-kul":   { src: w => C("7/77","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_63_%2850565167883%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  "ala-kul-2": { src: w => C("2/20","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_60_%2850566053452%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  "ala-kul-3": { src: w => C("e/e6","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_66_%2850566051677%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  arashan:     { src: w => C("6/68","Arashan_River_in_Altyn_Arashan%2C_Kyrgyzstan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "arashan-2": { src: w => C("6/6e","Yurts_in_Altyn_Arashan%2C_Kyrgyzstan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "arashan-3": { src: w => C("9/91","Horses_at_Altyn_Arashan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "song-kul":  { src: w => C("d/dd","Song-Kul%2C_Kyrgyzstan_%2843670184405%29.jpg", w), by: "Ninara", lic: "CC BY 2.0" },
  "song-kul-2":{ src: F("1857/30709627198_fa4e07ebd8"), by: "Ninara", lic: "CC BY 2.0", page: "https://www.flickr.com/photos/37583176@N00/30709627198" },
  skazka:      { src: w => C("1/1f","Skazka_Canyon%2C_Kyrgyzstan_%2830754163968%29.jpg", w), by: "Ninara", lic: "CC BY 2.0" },
  "jeti-oguz": { src: w => C("0/0d","The_Seven_Bulls.jpg", w), by: "Bernard Gagnon", lic: "CC0" },
  bishkek:     { src: w => C("7/73","Osh_Bazaar%2C_Bishkek%2C_Kyrgyzstan_%2830251255371%29.jpg", w), by: "Valerian Guillot", lic: "CC BY 2.0" },
  "tash-rabat":{ src: w => C("9/9d","Tash_Rabat_September_2012.jpg", w), by: "Martin Jung", lic: "CC BY-SA 3.0" },
  "ala-archa": { src: w => C("6/69","%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83_%281%29.jpg", w), by: "Nikolai Bulykin", lic: "CC BY-SA 4.0" },
  bokonbayevo: { src: F("65535/48215442356_e5605f0393"), by: "Kalpak Travel", lic: "CC BY 2.0", page: "https://www.flickr.com/photos/147403441@N04/48215442356" }
};
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const e_ = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const i_ = n => `<i data-lucide="${n}" aria-hidden="true"></i>`;
const still = r => `https://i.ytimg.com/vi/${r.id}/${STILLS[r.id] || "oardefault"}.jpg`;
const im = (key, w = 960, alt = "") => `<img src="${PH[key].src(w)}" alt="${e_(alt)}" loading="lazy">`;
const cover = r => `<img src="${still(r)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'">`;
const reel = id => WATCH.find(r => r.id === id), at = k => WHERE[k], reelsAt = k => WATCH.filter(r => r.place === k);
const expOf = k => typeof EXPERIENCES !== "undefined" ? EXPERIENCES.filter(x => x.place === k) : [];
const months = k => at(k).months || [...new Set(expOf(k).flatMap(x => x.months || []))], best = k => {
  if (at(k).best?.length) return at(k).best;
  // no list of best months: read them from the "best time" text, such as "July to mid-September"
  const n = "(" + M.join("|") + ")", out = new Set(), t = INFO[k]?.glance?.best || "";
  for (const x of t.matchAll(new RegExp(`${n}(?: to (?:mid-|early |late )?${n})?`, "g"))) { const a = M.indexOf(x[1]), z = x[2] ? M.indexOf(x[2]) : a; for (let i = a; i <= z; i++) out.add(i + 1); }
  return out.size > 8 ? [] : [...out];
};
const inMonth = m => WATCH.filter(r => WHERE[r.place] && months(r.place).includes(m) && r.place !== "nowhere");
const daysText = k => at(k).days ? (at(k).days === 1 ? "A day trip from Bishkek" : `${at(k).days} days from Bishkek and back`) : "";
const NAV = [["home", "Home", "house"], ["reels", "Reels", "play"], ["map", "Map", "map"], ["places", "Places", "mountain"], ["things", "Things to do", "compass"]];
const navHTML = () => NAV.map(([h, t, ic]) => `<a href="#${h}" data-nav="${h}">${i_(ic)}<span>${t}</span></a>`).join("");
const options = (first, list) => `<option value="">${first}</option>` + list.map((x, i) => `<option value="${i + 1}">${x}</option>`).join("");
const search = go => `<form class="find" onsubmit="event.preventDefault();find(this)"><label><span>What</span><select>${options("Anything", WHAT)}</select></label><label><span>When</span><select>${options("Any month", M)}</select></label><label><span>How long</span><select>${options("Any length", LONG)}</select></label><button>${i_("search")}<b>${go}</b></button></form>`;
const year = k => { const o = months(k), b = best(k); return `<span class="year" role="img" aria-label="${o.length === 12 ? "All year" : o.map(m => M[m - 1]).join(", ")}">${M.map((m, i) => `<i class="${b.includes(i + 1) ? "b" : o.includes(i + 1) ? "o" : ""}">${m[0]}</i>`).join("")}</span>`; };

const KEY = `<p class="key"><span><i class="b"></i>Best months</span><span><i class="o"></i>Also possible</span></p>`;

/* Paste a reel you saw. The answer comes from the same lists as the real page */
const TRY = "https://www.instagram.com/reel/DYHUchPtQUf/";
const pasteBox = (go = "Find it", hint = innerWidth < 600 ? "Paste the link here" : "Paste the Instagram or YouTube link") => `<form class="paste" novalidate onsubmit="event.preventDefault();pasted(this)"><div><input name="link" inputmode="url" autocomplete="off" aria-label="Link to the reel you saw" placeholder="${hint}"><button>${go}</button></div><p class="paste-said" role="alert"></p><p class="try">No link at hand? <button type="button" onclick="this.form.link.value=TRY;pasted(this.form)">Try an example</button></p></form>`;
function readLink(text) {
  let u; try { u = new URL(/^https?:/i.test(text) ? text : "https://" + text); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|vm|vt)\./, "");
  if (host === "instagram.com") { if (/^\/share\//.test(u.pathname)) return { share: true }; const m = u.pathname.match(/^\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]{5,})/); return m && { from: "ig", id: m[1] }; }
  if (host === "youtube.com" || host === "youtu.be") { const id = (u.searchParams.get("v") || u.pathname.split("/").at(-1)).match(/^[\w-]{11}$/)?.[0]; return id && { from: "yt", id }; }
  return host === "tiktok.com" && u.pathname.length > 1 ? { from: "tt", id: "video" } : null;
}
function pasted(f) {
  const l = readLink(f.link.value.trim()), said = t => { $(".paste-said", f).textContent = t; f.link.focus(); };
  if (!l) return said("That isn't a link to a reel. In Instagram, tap Share, then Copy link, and paste it here.");
  if (l.share) return said("This short link hides which reel it is. Open it in your browser and copy the address from there.");
  const r = l.from === "yt" && WATCH.find(x => x.id === l.id && WHERE[x.place] && x.place !== "nowhere");
  location.hash = r ? (ALL.includes(r) ? "reel/" + r.id : "place/" + r.place) : `pasted/${l.from}-${l.id}`;
}
function pastedView(arg = "") {
  const from = arg.slice(0, 2), id = arg.slice(3), away = ELSEWHERE[id], hits = EXPERIENCES.filter(x => x.reels.includes(id)).map(x => x.versions ? { ...x, ...x.versions[0] } : x), food = FOOD.find(f => f.video.id === id);
  const link = from === "ig" ? `https://www.instagram.com/reel/${encodeURIComponent(id)}/` : from === "yt" ? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}` : "", name = p => at(p)?.name || PLACES.find(x => x.id === p)?.name || "Kyrgyzstan";
  const page = (h, p, more) => `<section class="grid-page got"><h1>${h}</h1><p class="lead">${p}</p>${more}</section>`, open = link ? `<a class="btn quiet" href="${link}" target="_blank" rel="noopener">Open the reel</a>` : "";
  const kinds = `<div class="kinds">${WHAT.map((w, i) => `<button class="btn quiet" data-kind="${i + 1}">${w}</button>`).join("")}</div>`;
  if (away) return page("This reel isn't from Kyrgyzstan", `It shows ${e_(away)}. This guide only covers Kyrgyzstan.`, `<h2>Want something like it here?</h2>${kinds}`);
  if (food) return page(e_(food.title), `${e_(food.about)} It's in ${TOWNS[food.place]}.`, `<dl class="facts"><div><dt>What it cost in the video</dt><dd>${e_(food.paid)}</dd></div></dl><div class="acts"><a class="btn" href="#place/${food.place}">About ${TOWNS[food.place]}</a>${open}</div>`);
  if (!hits.length) return page("We don't know this reel yet", "So we can't say where it was filmed. The person who posted it knows best, so ask in the comments.", `<div class="acts">${open}</div><h2>What did you see in it?</h2><p class="credit">Choose one to see reels like it that we do know.</p>${kinds}`);
  const one = x => `<article class="hit"><div><h2>${e_(x.title)}</h2><p>${e_(x.about)}</p><ul class="who">${x.options.slice(0, 3).map(o => `<li><div><b>${o.link ? `<a href="${e_(o.link)}" target="_blank" rel="noopener">${e_(o.who)}</a>` : e_(o.who)}</b><p>${e_(o.text || "")}</p></div><span>${e_(o.price || "Ask for the price")}</span></li>`).join("")}</ul></div>
    <aside><dl class="facts"><div><dt>Where</dt><dd>${e_(name(x.place))}</dd></div><div><dt>When</dt><dd>${e_(x.when)}</dd></div><div><dt>How long</dt><dd>${e_(x.days)}</dd></div><div><dt>Cost</dt><dd>${e_(x.price)}</dd></div><div><dt>How hard</dt><dd>${e_(x.level)}</dd></div></dl>${WHERE[x.place] ? `<a class="btn" href="#place/${x.place}">More about ${e_(name(x.place))}</a>` : ""}</aside></article>`;
  return page(hits.length === 1 ? `This is ${e_(name(hits[0].place))}` : `This reel shows ${new Set(hits.map(x => x.place)).size > 1 ? "several places" : "several things to do"}`, `Filmed by ${e_(REELS[id]?.by || "someone we don't know")}. ${e_(REELS[id]?.note || "")}`, hits.map(one).join("") + `<div class="acts">${open}</div>`);
}
function kind(n) { LIST = ALL.filter(r => (r.tags || []).includes(WHAT[n - 1])); now = 0; found = WHAT[n - 1]; location.hash = "reels"; }

/* The reel page: one player, information on both sides */
const DRAFTS = [["g", "New 3"], ["c", "Old 3"], ["f", "Mix"], ["b", "2 Cinema"], ["e", "5 Colour"]];
const kept = { all() { try { return JSON.parse(localStorage.getItem("draft-saved")) || []; } catch { return []; } }, turn(x) { const a = this.all(), b = a.includes(x) ? a.filter(y => y !== x) : [x, ...a]; try { localStorage.setItem("draft-saved", JSON.stringify(b)); } catch { } } };
function showSaved() { const a = kept.all(); $$("[data-save]").forEach(b => { const on = a.includes(b.dataset.save); b.setAttribute("aria-pressed", on); $("span", b).textContent = on ? "Saved" : "Save"; }); }
function savedView() {
  const a = kept.all().map(x => x.split("/")), ps = a.filter(([t, k]) => t === "place" && WHERE[k]).map(x => x[1]), rs = a.filter(([t, id]) => t === "reel" && reel(id)).map(x => reel(x[1]));
  return `<section class="grid-page"><h1>Saved</h1>${!ps.length && !rs.length ? `<p class="lead">Nothing here yet. Press Save on a reel or a place and it shows up here, in this browser only.</p>` : ""}${ps.length ? `<div class="places">${ps.map(k => PH[k] ? placeCard(k) : reelCard(k)).join("")}</div>` : ""}${rs.length ? `<h2 style="margin:48px 0 18px">Reels</h2><div class="rail">${rs.map(card).join("")}</div>` : ""}</section>`;
}
const reelCard = k => `<a class="pc" href="#place/${k}"><span class="pic">${cover(reelsAt(k)[0])}</span><strong>${e_(at(k).name)}</strong><span>${e_(INFO[k]?.glance?.best || at(k).when || "")}</span><span>${daysText(k)}</span></a>`;
let now = 0, found = ""; const ALL = WATCH.filter(r => WHERE[r.place] && r.place !== "nowhere" && !r.wide); let LIST = ALL;
const WHAT = ["Horses", "Lakes", "Hiking", "Food", "Yurts", "Snow"], LONG = ["1 day", "2 days", "3 days", "4 days", "5 days", "6 days", "A week or more"];
function find(f) {
  const [w, m, d] = $$("select", f).map(x => +x.value), hit = ALL.filter(r => (!w || (r.tags || []).includes(WHAT[w - 1])) && (!m || months(r.place).includes(m)) && (!d || (at(r.place).days || 99) <= (d === 7 ? 99 : d)));
  const said = [w && WHAT[w - 1], m && M[m - 1], d && (d === 7 ? LONG[6] : "up to " + LONG[d - 1])].filter(Boolean).join(", ");
  if (!hit.length) { f.nextElementSibling?.classList.contains("none") || f.insertAdjacentHTML("afterend", `<p class="none" role="status">No reels match that yet. Try another month or more days.</p>`); return; }
  LIST = hit; now = 0; found = said; location.hash = "reels";
}
function reelsView() {
  const r = LIST[now], w = at(r.place), g = INFO[r.place]?.glance || {}, nx = [1, 2].map(k => (now + k) % LIST.length);
  return `<section class="rv"><img class="rv-back" src="${still(r)}" alt="">
  <div class="rv-left">${found ? `<p class="found">${LIST.length} ${LIST.length === 1 ? "reel" : "reels"}: ${found} <button data-all>Show all</button></p>` : ""}<a class="where" href="#place/${r.place}">${i_("map-pin")}${e_(w.name)}</a><h1>${e_(r.title)}</h1>
    <dl class="facts"><div><dt>Best time</dt><dd>${e_(g.best || w.when)}</dd></div><div><dt>How long</dt><dd>${daysText(r.place)}</dd></div><div><dt>Cost</dt><dd>${e_(g.cost || w.cost)}</dd></div><div><dt>How hard</dt><dd>${e_(g.hard || "We don't know")}</dd></div></dl>
    <div class="acts"><a class="btn" href="#place/${r.place}">See how to go</a><button class="btn quiet" data-save="reel/${r.id}">${i_("bookmark")}<span>Save</span></button></div></div>
  <div class="rv-stage"><div class="film"><div class="in"><div class="fr">${window.liveBox ? liveBox(r) : `<img src="${still(r)}" alt=""><iframe title="${e_(r.title)}" allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/${r.id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${r.id}"></iframe>`}</div></div></div>
    <div class="ctl"><button data-step="-1" aria-label="Previous reel">${i_("chevron-up")}</button><button data-step="1" aria-label="Next reel">${i_("chevron-down")}</button>${window.soundButton ? soundButton() : ""}</div></div>
  <div class="rv-next">${nx.map(i => `<button data-reel="${LIST[i].id}">${cover(LIST[i])}<strong>${e_(LIST[i].title)}</strong><span>${e_(at(LIST[i].place).name)}</span></button>`).join("")}</div>
  <div class="rv-right"><div class="mini" data-map="${r.place}"></div><h2>Getting there</h2><p>${e_(w.go || "")}</p><p class="by">Filmed by ${e_(r.by)}</p></div></section>`;
}
/* A place: photos, title, one panel with the facts, then the details */
function placeView(k) {
  const w = at(k), n = INFO[k] || {}, g = n.glance || {}, pics = [k, k + "-2", k + "-3"].filter(x => PH[x]), rs = reelsAt(k);
  const top = window.placeTop ? placeTop(k) : "";
  return `${top}<article class="pl">${top ? "" : `<nav class="crumb"><a href="#home">Kyrgyzstan</a>${i_("chevron-right")}<a href="#places">Places</a>${i_("chevron-right")}<span>${e_(w.name)}</span></nav>
  <div class="pl-pics n${pics.length + Math.min(3 - Math.min(pics.length, 3), rs.length)}">${pics.map((p, i) => `<figure>${im(p, i ? 960 : 1920, w.name)}</figure>`).join("")}${rs.slice(0, Math.max(0, 3 - pics.length)).map(r => `<figure><a href="#reel/${r.id}">${cover(r)}<b>${i_("play")}</b></a></figure>`).join("")}</div>`}
  <div class="pl-body">${top ? "" : `<div class="pl-top"><h1>${e_(w.name)}</h1><p class="lead">${e_(n.what || "")}</p></div>`}<div class="pl-main">
    <section><h2>When can you go?</h2>${year(k)}${KEY}<ul class="when">${(n.year || []).filter(y => !y.shut).slice(0, 4).map(y => `<li><b>${y.m.length > 1 ? M[y.m[0] - 1] + " to " + M[y.m.at(-1) - 1] : M[y.m[0] - 1]}</b><span>${e_(y.text)}</span></li>`).join("")}</ul></section>
    <section><h2>Reels from ${e_(w.name)}</h2><div class="rail">${rs.map(card).join("")}</div></section>
    <section><h2>Who can take you</h2><ul class="who">${(n.take || []).slice(0, 4).map(t => `<li><div><b>${e_(t.who)}</b><p>${e_(t.what)}</p></div><span>${e_(t.price || "Ask for the price")}</span></li>`).join("")}</ul></section></div>
  <aside class="pl-side"><dl class="facts"><div><dt>Best time</dt><dd>${e_(g.best)}</dd></div><div><dt>How long</dt><dd>${daysText(k)}</dd></div><div><dt>Cost</dt><dd>${e_(g.cost)}</dd></div><div><dt>How hard</dt><dd>${e_(g.hard)}</dd></div></dl><a class="btn" href="#reel/${rs[0]?.id}">${i_("play")}Watch the reels</a><button class="btn quiet" data-save="place/${k}">${i_("bookmark")}<span>Save</span></button><div class="mini" data-map="${k}"></div></aside></div>${PH[k] ? credit([k, k + "-2", k + "-3"].filter(x => PH[x])) : ""}</article>`;
}
const card = r => window.liveCard ? liveCard(r) : `<a class="rc" href="#reel/${r.id}"><span class="pic">${cover(r)}</span><strong>${e_(r.title)}</strong><span>${e_(at(r.place).name)}</span></a>`;
const ORDER = ["ala-kul", "song-kul", "skazka", "arashan", "jeti-oguz", "bishkek", "tash-rabat", "ala-archa"];
const placeCard = (k, w = 960) => `<a class="pc" href="#place/${k}"><span class="pic">${im(k, w, at(k).name)}</span><strong>${e_(at(k).name)}</strong><span>${e_(INFO[k]?.glance?.best || "")}</span><span>${daysText(k)}</span></a>`;
const mapView = () => `<section class="mv"><div class="mv-list"><h1>Map</h1><p>${ALL.length} reels in ${Object.keys(WHERE).length - 1} places</p>${Object.keys(WHERE).filter(k => k !== "nowhere" && reelsAt(k).length).map(k => `<a href="#place/${k}">${cover(reelsAt(k)[0])}<span><strong>${e_(at(k).name)}</strong><span>${reelsAt(k).length} ${reelsAt(k).length === 1 ? "reel" : "reels"}${daysText(k) ? " · " + daysText(k).replace(" and back", "") : ""}</span></span></a>`).join("")}</div><div class="big" data-map="all"></div></section>`;
const placesView = () => window.placesMix ? placesMix() : `<section class="grid-page"><h1>Places</h1><div class="places">${ORDER.map(k => placeCard(k)).join("")}</div>${credit(ORDER)}</section>`;
const thing = x => {
  const k = WHERE[x.place] ? x.place : "", rs = k ? reelsAt(k).filter(r => r.id !== "dYLxrQlq3A4") : [], r = rs[EXPERIENCES.filter(y => y.place === x.place).indexOf(x) % (rs.length || 1)];
  return `<a class="th" href="#${k ? "place/" + k : "places"}">${r ? cover(r) : ""}<span><strong>${e_(x.title)}</strong><span>${e_(x.about)}</span></span></a>`;
};
const thingsView = () => `<section class="grid-page"><h1>Things to do</h1><div class="things">${EXPERIENCES.map(thing).join("")}</div></section>`;
const photoPage = p => p.page || "https://commons.wikimedia.org/wiki/File:" + p.src(960).split("/").at(-2);
const licPage = l => l === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${l.slice(3).toLowerCase().replace(" ", "/")}/`;
const credit = (keys = Object.keys(PH)) => `<p class="credit">Photos, cropped to fit: ${keys.map(k => `<a href="${photoPage(PH[k])}" target="_blank" rel="noopener">${e_(at(k.replace(/-\d$/, "")).name)}</a> by ${PH[k].by}, <a href="${licPage(PH[k].lic)}" target="_blank" rel="noopener">${PH[k].lic}</a>`).join("; ")}. The reels belong to the people who filmed them.</p>`;

// Free map from OpenFreeMap, no key needed
let drawn = [];
function maps() {
  drawn.forEach(m => m.remove()); drawn = $$("[data-map]").map(el => {
    const k = el.dataset.map, all = k === "all", ks = Object.keys(WHERE).filter(p => p !== "nowhere" && reelsAt(p).length), b = new maplibregl.LngLatBounds(); ks.forEach(p => b.extend([at(p).lon, at(p).lat]));
    const m = new maplibregl.Map({ container: el, style: "https://tiles.openfreemap.org/styles/" + (document.body.dataset.tiles || "positron"), attributionControl: { compact: false }, cooperativeGestures: document.body.dataset.view !== "map", ...(all ? { bounds: b, fitBoundsOptions: { padding: innerWidth < 900 ? 34 : 70 } } : { center: [at(k).lon, at(k).lat], zoom: 6.6, interactive: false }) });
    if (all) m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    (all ? ks : [k]).forEach(p => { const d = document.createElement(all ? "a" : "div"); d.className = all ? "pin" : "dot"; if (all) { d.href = "#place/" + p; d.innerHTML = `<img src="${still(reelsAt(p)[0])}" alt=""><b>${e_(at(p).name)}</b>`; } new maplibregl.Marker({ element: d }).setLngLat([at(p).lon, at(p).lat]).addTo(m); });
    return m;
  });
}
function route() {
  const [v, arg] = (location.hash.slice(1) || "home").split("/"); let view = v;
  if (v === "reel") { if (!LIST.some(r => r.id === arg)) { LIST = ALL; found = ""; } now = Math.max(0, LIST.findIndex(r => r.id === arg)); view = "reels"; }
  $("#app").innerHTML = view === "reels" ? reelsView() : view === "place" ? placeView(arg) : view === "map" ? mapView() : view === "places" ? placesView() : view === "things" ? thingsView() : view === "pasted" ? pastedView(arg) : view === "saved" ? savedView() : homeView();
  document.body.dataset.view = view; if (window.tint) tint(view === "place" ? arg : view === "reels" ? LIST[now].place : ""); $$("[data-nav]").forEach(a => a.toggleAttribute("aria-current", a.dataset.nav === (view === "place" ? "places" : view)));
  lucide.createIcons(); maps(); scrollTo(0, 0); showSaved(); window.after?.();
  // the wheel over the video: YouTube passes it on to the box around the player, which moves a little and turns that into one reel
  const film = $(".film"); if (film && innerWidth > 900) { film.scrollTop = 60; film.onscroll = () => { const d = film.scrollTop - 60; if (Math.abs(d) < 20) return; if (Date.now() - turned > 700) { turned = Date.now(); step(Math.sign(d)); } else film.scrollTop = 60; }; }
}
let turned = 0; const step = d => { now = (now + d + LIST.length) % LIST.length; if (location.hash !== "#reels") history.replaceState(null, "", "#reels"); route(); };
document.addEventListener("click", e => { if (e.target.closest("[data-all]")) { const r = LIST[now]; LIST = ALL; found = ""; now = LIST.indexOf(r); return route(); } const sv = e.target.closest("[data-save]"); if (sv) { kept.turn(sv.dataset.save); showSaved(); } const s = e.target.closest("[data-step]"), r = e.target.closest("[data-reel]"); if (s) step(+s.dataset.step); if (r) location.hash = "reel/" + r.dataset.reel; const k = e.target.closest("[data-kind]"); if (k) kind(+k.dataset.kind); });
document.addEventListener("wheel", e => { if (!e.target.closest(".ctl, .rv-next, .rv-stage") || innerWidth < 900) return; e.preventDefault(); if (Date.now() - turned > 700 && Math.abs(e.deltaY) > 20) { turned = Date.now(); step(Math.sign(e.deltaY)); } }, { passive: false });
addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML("beforeend", `<nav class="tabs" aria-label="Main">${NAV.map(([h, t, ic]) => `<a href="#${h}" data-nav="${h}">${i_(ic)}<span>${h === "things" ? "To do" : t}</span></a>`).join("")}</nav><div class="swap">${DRAFTS.map(([f, t]) => `<a href="${f}.html" ${document.body.dataset.dir === f ? 'aria-current="true"' : ""}>${t}</a>`).join("")}</div>`);
  $$(".swap a").forEach(a => a.onclick = () => { a.href = a.href.split("#")[0] + location.hash; });
  route();
});
