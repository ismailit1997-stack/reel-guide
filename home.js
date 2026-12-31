// The front page (no name in the address) and the page with all places (#places). Both are drawn in #front.
// The big colour and photo sections (band) are on the place pages too, and the reels in them play on the page (clips).

/* Reels that play by themselves. Only one at a time (YouTube's rule): the one in the middle of the screen, or the one under the mouse.
   The others show a picture until it's their turn. Nothing is ever put over the player, and it never gets smaller than 200 px */
const clips = { host: null, tube: null, want: null, wait: 0 };
const guess = r => r.sure === "looks" ? ", our best guess" : "";
const shotOf = r => `<img src="https://i.ytimg.com/vi/${r.id}/${STILLS[r.id] || "oardefault"}.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'">`;
const clip = (r, link) => `<div class="clip" data-clip="${r.id}">${link ? `<a href="#watch-${r.id}" data-watch="${r.id}" tabindex="-1" aria-hidden="true">${shotOf(r)}</a>` : shotOf(r)}</div>`;
const loudButton = () => `<button class="loud" data-loud><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/><path class="off" d="M17 9.5l5 5M22 9.5l-5 5"/></svg><span>Turn sound on</span></button>`;
const allOf = (s, box = document) => [...box.querySelectorAll(s)];
function stopClip() { const { host, tube } = clips; Object.assign(clips, { host: null, tube: null }); if (!host) return; tube.stop(); host.querySelector(".tube")?.remove(); }
function playClip(host) {
  if (host === clips.host) return; stopClip();
  const box = document.createElement("div"), r = WATCH.find(r => r.id === host.dataset.clip); box.className = "tube"; host.append(box); clips.host = host;
  const t = clips.tube = tube(box, { end: () => clipEnded(host, r), muted: () => { feed.muted = true; paintLoud(); }, fail: () => { if (clips.host === host) box.remove(); } });
  t.mute(feed.muted); t.load(r.id, r.start, r.end);
}
function clipEnded(host, r) { // in a row the next reel takes over, anywhere else it starts again
  if (clips.host !== host) return;
  const line = host.closest(".strip, .duo"), all = line ? allOf(".clip", line).filter(h => h.offsetWidth) : [];
  if (all.length < 2) return clips.tube.seek(r.start || 0);
  const next = clips.want = all[(all.indexOf(host) + 1) % all.length];
  if (line.matches(".strip")) line.scrollTo({ left: next.parentElement.offsetLeft - line.offsetLeft - parseFloat(getComputedStyle(line).paddingLeft), behavior: "smooth" });
  setTimeout(chooseClip, 700);
}
function onScreen(el) { // how much of it can be seen, 0 to 1
  const b = el.getBoundingClientRect(), x = Math.min(b.right, innerWidth) - Math.max(b.left, phone.matches ? 0 : 92), y = Math.min(b.bottom, innerHeight - (phone.matches ? 62 : 0)) - Math.max(b.top, phone.matches ? 52 : 0);
  return b.width && x > 0 && y > 0 ? x * y / (b.width * b.height) : 0;
}
function chooseClip() {
  if (calm.matches || document.hidden || spot.playing || !["home", "places", "place"].includes(document.body.dataset.view)) return stopClip();
  const can = allOf(".clip").filter(h => onScreen(h) > .5), far = h => { const b = h.getBoundingClientRect(); return Math.abs(b.top + b.height / 2 - innerHeight / 2) + b.left * .02 - (h === clips.host ? 90 : 0); };
  if (clips.want && !can.includes(clips.want)) clips.want = null;
  const h = clips.want || can.sort((a, b) => far(a) - far(b))[0]; h ? playClip(h) : stopClip();
}
const soonClip = (ms = 180) => { clearTimeout(clips.wait); clips.wait = setTimeout(chooseClip, ms); };
function resetClips() { stopClip(); clips.want = null; paintLoud(); soonClip(60); } // after another page was drawn
function paintLoud() { document.body.classList.toggle("sound-on", !feed.muted); allOf("[data-loud]").forEach(b => { b.setAttribute("aria-pressed", !feed.muted); b.querySelector("span").textContent = feed.muted ? "Turn sound on" : "Turn sound off"; }); }
addEventListener("scroll", () => soonClip(), { capture: true, passive: true }); addEventListener("resize", () => soonClip()); document.addEventListener("visibilitychange", () => soonClip());
document.addEventListener("pointerover", e => { const h = e.pointerType === "mouse" && e.target.closest?.(".strip .clip, .duo .clip"); if (h && h !== clips.host) { clips.want = h; soonClip(260); } });

/* One place: its colour, a photo and a reel. top: the head of the place's own page */
const daysAway = id => !WHERE[id].days ? "" : WHERE[id].days === 1 ? id === "bishkek" ? "One day is enough" : "A day trip from Bishkek" : `${WHERE[id].days} days from Bishkek and back`;
const upright = id => { const l = spotReels(id), t = l.filter(r => !r.wide); return t.length ? t : l; };
const LINE = { sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4", clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2" };
const line = n => `<svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINE[n]}"/></svg>`;
function band(id, { photo = id, first = "", top = false } = {}) {
  const w = WHERE[id], p = INFO[id], reels = upright(id), r = reels.find(r => r.id === first) || reels[0], h = top ? "h1" : "h2", pic = PHOTOS[photo];
  const img = pic && `<img src="${pic.src(1920)}" alt="${esc(w.name)}"${top ? "" : ` loading="lazy"`}>`, shown = [r, ...reels.filter(q => q !== r)].slice(0, 3);
  return `<section class="band" data-band="${id}" style="--c:${hue(id)}"><div class="band-pic">${img ? top ? `<div class="full">${img}</div>` : `<a class="full" ${spotTo(id)} tabindex="-1" aria-hidden="true">${img}</a>` : `<div class="full soft">${shotOf(r)}</div>`}${clip(r)}</div>
    <div class="band-text"><${h}${top ? ` tabindex="-1"` : ""}>${whole(w.name)}</${h}><p>${esc(p.what)}</p>${seasons.buttons(id)}<ul class="band-facts"><li>${line("sun")}${esc(p.glance.best.replace(/\.$/, ""))}</li>${w.days ? `<li>${line("clock")}${daysAway(id)}</li>` : ""}</ul>${top ? "" : `<a class="go" ${spotTo(id)}>See how to go</a>`}
      <div class="now-on"><p class="reel-says" aria-live="polite"></p><div><a class="now-title" href="#watch-${r.id}" data-watch="${r.id}">${esc(r.title)}</a>${loudButton()}</div><div class="band-reels">${shown.length > 1 ? shown.map(q => `<button data-swap="${q.id}" aria-pressed="${q === r}" aria-label="Play: ${esc(q.title)}">${shotOf(q)}</button>`).join("") : ""}</div></div></div></section>`;
}

/* The two pages */
const BIG = ["ala-kul", "skazka", "song-kul", "jeti-oguz", "ala-archa", "bishkek", "arashan", "bokonbayevo", "tash-rabat"]; // the places with a good photo, in the order they are shown
const BAZAAR = "lyjUdYnMTm8"; // the reel that goes with the photo of Bishkek
const placeCard = id => `<li><a ${spotTo(id)}><span class="pic">${shotOf(upright(id)[0])}</span><strong>${esc(WHERE[id].name)}</strong><span>${esc(INFO[id].glance.best)}</span><span>${daysAway(id)}</span></a></li>`;
const strip = tag => { const l = variedReels(WATCH.filter(r => r.tags.includes(tag) && !r.wide)); return `<ul class="strip">${l.map(r => `<li>${clip(r, true)}<a href="#watch-${r.id}" data-watch="${r.id}"><strong>${esc(r.title)}</strong><span>${esc(whereOf(r).none ? "Place unknown" : whereOf(r).name + guess(r))}</span></a></li>`).join("")}</ul>`; };
const stripPart = (title, tag) => `<section class="part"><header><h2>${title}</h2>${loudButton()}<button class="see-all" data-alltag="${tag}">See all</button></header>${strip(tag)}</section>`;
const homeThings = () => varied(EXPERIENCES.filter(inSeason)).slice(0, 6).map(row).join("");
function frontView() {
  const side = id => { const r = WATCH.find(r => r.id === id); return `<figure>${clip(r, true)}<figcaption><a href="#watch-${id}" data-watch="${id}">${esc(r.title)}</a><span>${esc(whereOf(r).name + guess(r))}</span></figcaption></figure>`; };
  return `<section class="first"><img src="${PHOTOS["song-kul"].src(1920)}" alt=""><div class="duo">${side("yF3OU8UeqRs")}
      <div class="ask-reel"><h1>Saw it in a reel?</h1><p>Paste the link. We'll tell you where in Kyrgyzstan it is, when to go and what it costs.</p>
        <form id="paste-home" novalidate><div><input name="link" inputmode="url" autocomplete="off" aria-label="Link to the reel you saw" placeholder="${phone.matches ? "Paste the link here" : "Paste the Instagram or YouTube link"}"><button>Find it</button></div><p class="paste-said" role="alert"></p></form>
        <p>No link at hand? <button class="link" data-example>Try an example</button></p>${loudButton()}</div>${side("tPjvXc6OlQo")}</div></section>
    ${seasons.goingPart()}
    <section class="part now-part">${newsBox("home")}</section>
    ${band("ala-kul")}${band("skazka")}${band("song-kul", { photo: "song-kul-2" })}${band("jeti-oguz")}${band("bishkek", { first: BAZAAR })}
    <p class="more-places"><a class="go second" href="#places" data-go="places">See all ${Object.keys(INFO).filter(spotOn).length} places</a></p>
    ${stripPart("Snow and frozen lakes", "Snow")}${stripPart("On horseback", "Horses")}${stripPart("What people eat", "Food")}
    <section class="part"><header><h2>On the map</h2><a class="see-all" href="#map" data-go="map">Open the map</a></header><div id="front-map" role="region" aria-label="Map of the places"></div></section>
    <section class="drive-teaser"><div><h2>Driving yourself?</h2><p>Pick where you start and where you're going. See videos of what's on the way, and keep the stops you like.</p></div><a class="go" href="#drive" data-go="drive">Plan the drive</a></section>
    <section class="part"><header><h2>Things to do</h2><a class="see-all" href="#things" data-go="list">See all</a></header><ul class="cards" id="home-things">${homeThings()}</ul></section>
    <footer class="part">${credit([...BIG, "song-kul-2"])}<p class="credit">Early demo. The companies and creators shown haven't been contacted. Satellite pictures: ${CREDIT}.</p></footer>`;
}
function placesView() {
  const rest = Object.keys(INFO).filter(id => spotOn(id) && !BIG.includes(id));
  return `<header class="places-head"><h1>Places</h1><p>${BIG.length + rest.length} places, each with the reels filmed there.</p></header>${BIG.map(id => band(id, id === "bishkek" ? { first: BAZAAR } : {})).join("")}
    <section class="part"><header><h2>More places</h2></header><ul class="cards places">${rest.map(placeCard).join("")}</ul></section><footer class="part">${credit(BIG)}</footer>`;
}
const FRONT = ["home", "places", "news", "drive"]; // the views drawn in #front
const front = { map: null, y: {}, back: false };
function drawFront(view, before) { // called from showView()
  if (FRONT.includes(before)) front.y[before] = front.last || 0;
  front.map?.remove(); front.map = null;
  $("#front").innerHTML = view === "home" ? frontView() : view === "places" ? placesView() : view === "news" ? newsBox("page") : view === "drive" ? driveView() : "";
  if (view === "home") { seasons.drawGoing(); frontMap(); } driveMap();
  const y = front.back ? front.y[view] || 0 : 0; front.back = false; if (FRONT.includes(view)) setTimeout(() => scrollTo(0, y));
}
addEventListener("scroll", () => { if (FRONT.includes(document.body.dataset.view)) front.last = scrollY; }, { passive: true });
function frontMap() {
  const el = $("#front-map"); if (!window.L) return el.closest("section").remove();
  const ids = Object.keys(INFO).filter(spotOn), m = front.map = L.map(el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .25, maxZoom: 13, scrollWheelZoom: false, dragging: !phone.matches, touchZoom: !phone.matches, doubleClickZoom: !phone.matches });
  L.control.attribution({ prefix: false }).addTo(m); layer("land").addTo(m);
  m.fitBounds(ids.map(id => [WHERE[id].lat, WHERE[id].lon]), { animate: false, padding: phone.matches ? [24, 34] : [60, 50] });
  const kept = [];
  [...BIG, ...ids.filter(id => !BIG.includes(id))].forEach(id => { // names that would cover each other only show when you point at the pin
    const w = WHERE[id], p = L.marker(w, { alt: w.name, icon: L.divIcon({ className: "pin", iconSize: [22, 22] }) }).addTo(m).on("click", () => openSpot(id)); p.getElement().style.background = hue(id);
    p.bindTooltip(esc(w.name), { permanent: true, direction: "right", offset: [12, 0], className: "pin-label" }); const b = p.getTooltip().getElement().getBoundingClientRect();
    if (phone.matches || kept.some(k => k.left < b.right && b.left < k.right && k.top < b.bottom && b.top < k.bottom)) p.unbindTooltip().bindTooltip(esc(w.name), { direction: "top", offset: [0, -11], className: "pin-label" }); else kept.push(b);
  });
}
const tint = id => document.body.style.setProperty("--accent", hue(id));

document.addEventListener("click", e => {
  if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const b = e.target.closest?.("a, button"); if (!b) return; const d = b.dataset;
  if (d.watch) { e.preventDefault(); return openWatch(d.watch); }
  if (d.go && b.matches("a")) { e.preventDefault(); return goView(d.go); }
  if ("loud" in d) { feed.muted = !feed.muted; clips.tube?.mute(feed.muted); return paintLoud(); }
  if (d.swap) { // another reel from the same place
    const box = b.closest(".band"), h = box.querySelector(".clip"), r = WATCH.find(r => r.id === d.swap), t = box.querySelector(".now-title"); if (clips.host === h) stopClip(); stopSpot();
    h.dataset.clip = r.id; h.innerHTML = shotOf(r); allOf("[data-swap]", box).forEach(x => x.setAttribute("aria-pressed", x === b)); t.textContent = r.title; t.dataset.watch = r.id; t.setAttribute("href", "#watch-" + r.id); clips.want = h; return chooseClip();
  }
  if (!b.closest("#front")) return;
  if ("example" in d) return findReel("https://www.instagram.com/reel/DdWEtTnDlYy/");
  if (d.alltag) { clearPick(); pick.tag = d.alltag; const l = watchList(); return l.length ? openWatch(l[0].id) : goView("reels"); }
  if (d.exp) return openExp(d.exp);
});
$("#front").addEventListener("submit", e => {
  e.preventDefault(); const i = e.target.elements.link, wrong = linkError(readLink(i.value.trim())); if (!wrong) return findReel(i.value);
  $(".paste-said").textContent = wrong; i.focus();
});
