// The front page: reels to scroll through (#watch-<id>), with the information and the map following the video,
// and the map of all reels (#map). Both use the same filters. The reels themselves are in watch.js.
const pick = { tag: "", near: false, by: "", made: "", views: 0, place: "", most: false };
const TAGS = ["Food", "Horses", "Lakes", "Hiking", "Snow", "Nomad life", "Yurts", "Canyons", "Hot springs", "City", "History"];
const MADE = { traveler: "Travelers and locals", photo: "Photographers and drone films", company: "Tour companies and yurt camps" };
const feed = { list: [], i: 0, sec: 0, beat: -1, muted: true, paused: false, tube: null, timer: null, moved: false, where: "" };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const whereOf = r => WHERE[r.place], expOf = r => { const x = EXPERIENCES.find(x => x.id === (r.exp || whereOf(r).exp)); return r.version ? { ...x, ...x.versions.find(v => v.icon === r.version) } : x; };
const monthsOf = r => r.winter || whereOf(r).months || expOf(r).months, bestOf = r => r.winter ? [] : whereOf(r).best || expOf(r)?.best || [];
const poster = r => `https://i.ytimg.com/vi/${r.id}/${STILLS[r.id] || "oardefault"}.jpg`;
const channel = r => r.at ? `https://www.youtube.com/@${r.at}` : `https://www.youtube.com/shorts/${r.id}`;
const seen = n => n >= 1e6 ? (n / 1e6).toFixed(1) + " million views" : n ? n.toLocaleString("en-US") + (n === 1 ? " view" : " views") : "";
const count = (n, one) => `${n} ${one}${n === 1 ? "" : "s"}`;
const creators = list => new Set(list.map(r => r.by)).size;
// The start question: state.days and state.month. Both count for the reels and the map. 7 means a week or more
const daysOf = r => r.days || whereOf(r).days, longEnough = (r, days) => !days || daysOf(r) <= days; // unknown days never fit
const fitsTrip = (r, t = state) => longEnough(r, t.days) && (!t.month || monthsOf(r).includes(t.month));
const DAYS = ["", "1 day", "2 days", "3 days", "4 days", "5 days", "6 days", "7 days or more"];
const tripName = (t = state) => [DAYS[t.days], t.month && LONG[t.month - 1]].filter(Boolean).join(" in ");
const suits = (r, skip, t = state) => (!pick.tag || r.tags.includes(pick.tag)) && (!pick.near || whereOf(r).near) && (!pick.by || r.by === pick.by) && (!pick.made || r.made === pick.made)
  && (!pick.views || (r.views || 0) >= pick.views) && (skip === "place" || !pick.place || pick.place.split("+").includes(r.place)) && fitsTrip(r, t);
function watchList(skip) { const l = WATCH.filter(r => suits(r, skip)); return pick.most ? l.sort((a, b) => (b.views || 0) - (a.views || 0)) : l; }
const picked = () => pick.tag || pick.near || pick.by || pick.made || pick.views || pick.place;
const clearPick = () => Object.assign(pick, { tag: "", near: false, by: "", made: "", views: 0, place: "" });
const clearTrip = () => { state.days = state.month = 0; };
// When little or nothing fits: the smallest change that gives more reels
function nearest() {
  const n = watchList().length, tryOut = t => WATCH.filter(r => suits(r, "", t)).length, out = [], { days, month: m } = state;
  const more = days && [1,2,3,4,5,6,7].find(d => d > days && tryOut({ days: d, month: m }) > n);
  if (more) out.push({ days: more, month: m, name: `With ${DAYS[more]}`, n: tryOut({ days: more, month: m }) });
  const near = m && [1,-1,2,-2,3,-3,4,-4,5,-5,6].map(s => (m + s + 11) % 12 + 1).find(x => tryOut({ days, month: x }) > n);
  if (near) out.push({ days, month: near, name: `In ${LONG[near - 1]}`, n: tryOut({ days, month: near }) });
  const all = picked() ? WATCH.filter(r => fitsTrip(r)).length : 0;
  if (all > n) out.push({ days, month: m, drop: true, name: "Without the other filters", n: all });
  return out;
}
const nearestView = () => { const l = nearest(); return l.length ? `<ul class="nearest">${l.map(o => `<li><button data-try="${o.days},${o.month}"${o.drop ? " data-drop" : ""}><strong>${o.name}</strong><span>${count(o.n, "reel")}</span></button></li>`).join("")}</ul>` : ""; };
const FEW = 3, fewView = n => (state.days || state.month) && n && n <= FEW && nearest().length ? `<div class="few"><p>Only ${count(n, "reel")} ${n === 1 ? "fits" : "fit"} ${tripName()}${picked() ? " with your other filters" : ""}. To see more:</p>${nearestView()}</div>` : "";
const noneText = () => state.days || state.month ? `We have no reels for ${tripName()}${picked() ? " with your other filters" : ""}. ${nearest().length ? "These come closest:" : ""}` : "Take a filter away and try again.";
function takeTry(b) { const [days, m] = b.dataset.try.split(",").map(Number); if ("drop" in b.dataset) clearPick(); setTrip({ days, month: m }); }
const groupName = ids => { const [a, ...more] = ids.split("+"); return WHERE[a].name + (more.length ? " and nearby" : ""); };

const ICON = { sound: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11", mute: "M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5", pause: "M8 5v14M16 5v14", play: "M7 4.5v15l12-7.5z", save: "M6 4h12v16l-6-4.5L6 20z", share: "M12 15V4M8 7.5 12 3.5l4 4M5 12v8h14v-8", up: "M5 15l7-7 7 7", down: "M5 9l7 7 7-7", close: "M6 6l12 12M18 6L6 18",
  who: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20.5c.6-4 3.600-6 7.500-6s6.900 2 7.500 6", when: "M5 6h14v14H5zM5 10.500h14M9 3.500V7M15 3.500V7", way: "M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h7a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h7", cost: "M4 12V4h8l8.500 8.500-8 8zM8.200 8.200h.01" };
ICON.hard = "M2.5 19 9 7.5l4 6.5 2.5-3.5 6 8.5z";
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* A YouTube player in a box. Only one is ever playing on the page */
function tube(box, on) {
  const me = { muted: true }; let p = null, ready = false, want = null, dead = false, late = 0, loud = 0, calmly = false; // loud: when the sound went on. An iPhone that refuses it stops the video
  const show = yes => box.classList.toggle("on", yes);
  const mine = () => p?.getVideoData?.()?.video_id === want?.id;
  const go = () => { p.loadVideoById({ videoId: want.id, startSeconds: want.from || want.start || 0, ...(want.end ? { endSeconds: want.end } : {}) }); if (me.muted) return p.mute(); p.unMute(); loud = Date.now(); clearTimeout(me.try); me.try = setTimeout(() => { if (!dead && !me.muted && ![1, 2, 3].includes(p?.getPlayerState?.())) quiet(); }, 5000); };
  const quiet = () => { loud = 0; wait(); me.mute(true); on.muted?.(); p.playVideo(); };
  // When it doesn't start by itself, show YouTube's own player so it can be tapped
  const wait = () => { clearTimeout(late); late = setTimeout(() => { if (!dead && want && p?.getPlayerState?.() !== 1) { box.classList.remove("plays"); show(true); on.stuck?.(); } }, 6000); };
  box.innerHTML = "<div></div>"; show(false);
  me.load = (id, start, end, from) => { want = { id, start, end, from }; // from: go on from this second, the first time
    box.classList.remove("plays"); show(false); wait(); if (ready) go(); };
  me.time = () => ready && mine() ? p.getCurrentTime?.() : undefined;
  me.seek = s => { if (ready) { p.seekTo(s, true); p.playVideo(); } };
  me.pause = yes => { calmly = yes; if (ready) yes ? p.pauseVideo() : p.playVideo(); };
  me.mute = yes => { me.muted = yes; if (ready) yes ? p.mute() : (p.unMute(), p.setVolume(100), loud = Date.now()); };
  me.stop = () => { dead = true; clearTimeout(late); clearTimeout(me.try); try { p?.destroy(); } catch {} box.innerHTML = ""; show(false); };
  youtube().then(() => {
    if (dead) return;
    p = new YT.Player(box.firstElementChild, { host: "https://www.youtube-nocookie.com", width: "100%", height: "100%", playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, disablekb: 1 },
      events: { onReady: () => { ready = true; p.getIframe().title = "The reel, from YouTube"; if (want) go(); },
        onStateChange: ({ data }) => { if (dead || !mine()) return;
          if (data === 1) { clearTimeout(late); show(true); box.classList.add("plays"); on.play?.(); } else if (data === 2) { if (!me.muted && !calmly && Date.now() - loud < 1500) return quiet(); on.pause?.(); } else if (data === 0) on.end ? on.end() : me.seek(want.start || 0); },
        onAutoplayBlocked: () => { if (!me.muted) quiet(); else { box.classList.remove("plays"); show(true); on.stuck?.(); } },
        onError: () => { clearTimeout(late); on.fail?.(); } } });
  }, () => on.fail?.());
  return me;
}

/* The chips above the reels, and the filters above the map */
const CHIPS = ["", "near", "Food", "Horses", "Lakes", "Hiking", "Snow", "Nomad life", "History"];
const chipOn = c => c === "near" ? pick.near : c ? pick.tag === c : !picked();
const chip = c => `<button data-chip="${c}" aria-pressed="${!!chipOn(c)}">${c === "near" ? "In and near Bishkek" : c || "Everything"}</button>`;
function chipRow() {
  const extra = [pick.place && ["place", groupName(pick.place)], pick.by && ["by", pick.by], pick.made && ["made", MADE[pick.made]], pick.views && ["views", `Over ${pick.views.toLocaleString("en-US")} views`], pick.tag && !CHIPS.includes(pick.tag) && ["tag", pick.tag]].filter(Boolean);
  return extra.map(([k, n]) => `<button class="cut" data-cut="${k}" aria-label="Remove the filter ${esc(n)}">${esc(n)} <b aria-hidden="true">×</b></button>`).join("") + CHIPS.map(chip).join("") + `<button class="more-filters" data-view="map">More filters</button>`;
}
// The same choices as one list, for the wide screen, where they share one line with the days and the month
const cuts = () => [pick.place && groupName(pick.place), pick.by, pick.made && MADE[pick.made], pick.views && `Over ${pick.views.toLocaleString("en-US")} views`, pick.tag && !CHIPS.includes(pick.tag) && pick.tag].filter(Boolean);
function kindRow() {
  const c = CHIPS.find(c => c && chipOn(c)) || "", more = cuts(), n = state.days || state.month || picked() ? ` (${feed.list.length})` : "", name = c => c === "near" ? "Near Bishkek" : c || "Everything";
  return (more.length ? `<option value="now" selected>${esc([...more, c && name(c)].filter(Boolean).join(", "))}${n}</option>` : "") + CHIPS.map(x => `<option value="${x}"${!more.length && x === c ? " selected" : ""}>${!x && !c && n && !more.length ? "All" : name(x)}${!more.length && x === c ? n : ""}</option>`).join("") + `<option value="more">More filters</option>`;
}
// On a phone the choices above the reels are gone. Somebody who chose a month, a place or a kind somewhere else sees it beside the video, and can take it away there
function onlyView() {
  const l = [pick.near && "Near Bishkek", ...cuts(), CHIPS.includes(pick.tag) && pick.tag, tripName()].filter(Boolean); if (!l.length) return "";
  return `<button class="only-now" data-clearpick aria-label="Only ${esc(l.join(", "))}. Show all the reels instead"><span>${esc(l.join(", "))}</span>${icon("close")}</button>`;
}
function cutPick(k) { pick[k] = k === "views" ? 0 : ""; }
function takeChip(c) { const on = chipOn(c); if (!c) return clearPick(); pick.near = c === "near" && !on; pick.tag = c !== "near" && !on ? c : ""; }

/* Sound. A tap on a reel plays it with sound, as on YouTube. Somebody who turned it off keeps it off, also the next time.
   A browser can refuse sound on a page nobody touched yet. Then it plays without, and the next tap turns it on */
const sound = { key: "reel-sound", tapped: false, blocked: false, front: false, tries: 0, at: 0,
  get saved() { try { return localStorage.getItem(this.key); } catch { return null; } }, set saved(v) { try { localStorage.setItem(this.key, v); } catch {} },
  wanted() { return this.saved ? this.saved === "on" : this.tapped; } };
function turnSound(on) { sound.saved = on ? "on" : "off"; sound.blocked = false; feed.muted = !on; feed.tube?.mute(!on); drawRail(); }
["click", "touchend"].forEach(type => document.addEventListener(type, e => {
  if (!sound.blocked || sound.tries > 1 || document.body.dataset.view !== "reels" || e.target.closest?.("[data-sound]") || navigator.userActivation?.isActive === false) return;
  sound.blocked = false; sound.tries++; sound.at = Date.now(); feed.muted = false; feed.tube?.mute(false); drawRail();
}, { passive: true }));
// A tap anywhere on the video stops it or lets it go on. Nothing lies over the player (YouTube's rule): on a phone its taps fall through to the list behind it,
// but only once the reel has played (.plays), so a player that has something to say, or has to be tapped to start, still gets them
$("#reels").addEventListener("click", e => {
  if (!feed.tube || !$("#tube.plays") || e.target.closest("a, button") || Date.now() - sound.at < 700) return; // that tap turned the sound on
  feed.tube.pause(!feed.paused); playing(feed.paused);
});

/* The reels */
const reelNow = () => feed.list[feed.i];
const slide = (r, i) => `<article class="slide${r.wide ? " wide" : ""}"${r.wide ? ` style="--still:url(https://i.ytimg.com/vi/${r.id}/hqdefault.jpg)"` : ""} data-slide="${i}" aria-label="${esc(r.title)}, by ${esc(r.by)}"><img src="${poster(r)}" alt="" ${i > 1 ? 'loading="lazy"' : ""} onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'"></article>`;
const railButton = (d, name, label, extra = "") => `<button data-${d} ${extra}>${icon(name)}<span>${label}</span></button>`;
function rail() {
  const r = reelNow(), on = r && isSaved("watch-" + r.id);
  return railButton("sound", feed.muted ? "mute" : "sound", feed.muted ? "Sound off" : "Sound on", `aria-pressed="${!feed.muted}"`) + railButton("pause", feed.paused ? "play" : "pause", feed.paused ? "Play" : "Pause")
    + railButton("keep", "save", on ? "Saved" : "Save", `aria-pressed="${!!on}"`) + railButton("share", "share", "Share")
    + `<span class="steps-ud">${railButton("prev", "up", "Previous", feed.i ? "" : "disabled")}${railButton("next", "down", "Next", feed.i < feed.list.length - 1 ? "" : "disabled")}</span>`;
}
// On a wide screen the next two reels stand beside this one. After the last reel it starts again with the first
function nextUp() { const l = feed.list, n = Math.min(2, l.length - 1); return Array.from({ length: n }, (_, k) => (feed.i + 1 + k) % l.length).map(i => `<button data-goto="${i}"><img src="${poster(l[i])}" alt="" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${l[i].id}/hqdefault.jpg'"><strong>${esc(l[i].title)}</strong><span>${esc(whereOf(l[i]).name)}</span></button>`).join(""); }
// The reels never run out: after the chosen ones come all the others (first those that fit the days and the month), and then it starts again
function moreReels() {
  if (!feed.list.length || feed.list.length - feed.i > 6) return;
  const own = feed.list.slice(0, feed.own), rest = WATCH.filter(r => !own.includes(r)), all = [...own, ...rest.filter(r => fitsTrip(r)), ...rest.filter(r => !fitsTrip(r))], n = feed.list.length;
  const add = Array.from({ length: 20 }, (_, k) => all[(n + k) % all.length]); feed.list = [...feed.list, ...add];
  $("#tube").insertAdjacentHTML("beforebegin", add.map((r, k) => slide(r, n + k)).join(""));
}
function openFeed(id) { // (re)builds the list. id: the reel to stand on, if it's in there
  const box = $("#feed"), keep = id || reelNow()?.id; feed.list = watchList();
  // A reel somebody opened by a link, "My trip" or the back button is always shown. If it doesn't fit the days or the month, it goes in front and says so
  if (id && !feed.list.some(r => r.id === id)) { clearPick(); feed.list = watchList(); const r = WATCH.find(r => r.id === id); if (!feed.list.includes(r)) feed.list = [r, ...feed.list]; }
  feed.own = feed.list.length; feed.i = Math.max(0, feed.list.findIndex(r => r.id === keep)); closeFeed();
  $("#chips").innerHTML = chipRow(); paintTrip();
  $("#kind-top").innerHTML = kindRow(); $("#kind-top").classList.toggle("set", !!picked());
  Object.entries(liveDots).forEach(([place, m]) => WATCH.some(r => r.place === place && fitsTrip(r)) ? m.addTo(liveMap) : m.remove());
  box.classList.toggle("none", !feed.list.length);
  if (!feed.list.length) { $("#reels").innerHTML = ""; $("#rail").innerHTML = ""; $("#next-up").innerHTML = ""; $("#reel-info").innerHTML = `<h1>No reels for that yet</h1><p>${noneText()}</p>${nearestView()}<button class="link" data-clearpick>Show all the reels</button>`; document.title = "Kyrgyzstan, reel by reel"; return; }
  $("#reels").innerHTML = feed.list.map(slide).join("") + `<div class="tube" id="tube"></div>`;
  feed.tube = tube($("#tube"), { play: () => { playing(true); if (reading.on) { reading.held = true; feed.tube.pause(true); } }, pause: () => playing(false), muted: () => { feed.muted = true; sound.blocked = true; drawRail(); }, stuck: () => playing(false), fail: () => { const n = $("#now"); if (n) n.innerHTML = `<p>This reel doesn't play here. <a href="https://www.youtube.com/shorts/${reelNow().id}" target="_blank" rel="noopener">Watch it on YouTube</a></p>`; } });
  feed.tube.mute(feed.muted); sound.blocked = false;
  if (liveMap) { const had = liveMap.getSize().x; liveMap.invalidateSize({ pan: false }); if (!had) feed.where = ""; } // the map was hidden, so it has to measure itself again
  freeReel(); feed.h = $("#reels").clientHeight; $("#reels").scrollTop = feed.i * feed.h; stand(true);
  feed.timer = setInterval(tick, 150);
}
function closeFeed() { clearInterval(feed.timer); clearTimeout(feed.load); feed.tube?.stop(); feed.tube = null; }
const playing = yes => { feed.paused = !yes; drawRail(); };
const drawRail = () => { const had = document.activeElement?.closest("#rail button")?.getAttributeNames().find(n => n.startsWith("data-")); $("#rail").innerHTML = rail(); if (had) $(`#rail [${had}]`)?.focus({ preventScroll: true }); };
function stand(now) { // the visitor stopped on a reel: everything beside it changes at once, the video a moment later
  moreReels(); const r = reelNow(), from = feed.from < (r.end || r.len || 1e9) - 2 ? feed.from : 0; feed.from = 0; tint(r.place); feed.sec = from || r.start || 0; feed.beat = -1; feed.paused = false; feed.place = r.place;
  $("#tube").classList.remove("on");
  document.querySelectorAll("[data-slide]").forEach((s, i) => s.classList.toggle("here", i === feed.i));
  const back = $("#feed-back"), old = back.lastElementChild, img = Object.assign(new Image(), { alt: "", src: poster(r) }); back.append(img); setTimeout(() => old?.remove(), 700);
  $("#reel-info").innerHTML = infoView(r); fitSide(); document.fonts?.ready.then(fitSide); $("#reel-info").scrollTop = 0; readFrom(); $("#next-up").innerHTML = nextUp(); drawRail(); beatNow();
  $("#to-reel").innerHTML = `<img src="${poster(r)}" alt="" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'"><span><strong>${esc(whereOf(r).name)}</strong><small>Back to the reel</small></span>${icon("up")}`;
  if (feed.moved) try { history.replaceState(null, "", address("watch-" + r.id)); } catch {}
  document.title = r.title;
  clearTimeout(feed.load); feed.load = setTimeout(() => { const t = $("#tube"); if (!t || !feed.tube) return; t.style.top = feed.i * 100 + "%"; t.classList.toggle("wide", !!r.wide); feed.tube.load(r.id, r.start, r.end, from); }, now ? 0 : 180);
}
// On a phone the whole page scrolls: the reel goes up while somebody reads, pauses when most of it is gone, and goes on when they come back
const reading = { on: false, held: false };
const readMark = on => { reading.on = on; document.body.classList.toggle("reading", on); };
function readFrom() { $(".feed-body").scrollTop = 0; reading.held = false; readMark(false); } // a new reel starts at the top
const toReel = () => $(".feed-body").scrollTo({ top: 0, behavior: calm.matches ? "instant" : "smooth" });
function readOn() {
  if (!phone.matches || !feed.tube) return;
  const gone = $(".feed-body").scrollTop > $("#reels").clientHeight * (reading.on ? .35 : .55); if (gone === reading.on) return;
  readMark(gone);
  if (gone) textFor(reelNow(), reelNow().place); else { feed.beat = -1; beatNow(); } // the text is about the place of the whole reel, not about where the video happened to stop
  if (gone) { reading.held = !feed.paused; if (reading.held) feed.tube.pause(true); } else if (reading.held) { reading.held = false; feed.tube.pause(false); }
}
function goReel(i) {
  if (i < 0 || i >= feed.list.length) return; feed.moved = true;
  const box = $("#reels"), top = i * box.clientHeight, jump = calm.matches || Math.abs(i - feed.i) > 1;
  if (mouse.matches) return holdReel(top, jump); box.scrollTo({ top, behavior: jump ? "instant" : "smooth" });
}
// Mouse wheel and touchpad: one reel per scroll. Over the video YouTube's player gets the wheel and passes it on, so there we only see that
// the list has moved a little (scrolled). Everywhere else we get the wheel itself (wheeled). Nothing is put over the player.
const mouse = matchMedia("(hover: hover) and (pointer: fine)"), wheel = { hold: null, at: 0, size: 0, sum: 0, step: 0 };
function freeReel() { clearInterval(wheel.hold); $("#reels").classList.remove("moving"); }
function holdReel(top, jump) { // moves the list itself: the browser's own smooth scroll sometimes stops halfway and falls back. No second step until the reel has arrived
  freeReel(); const box = $("#reels"), start = box.scrollTop, from = Date.now(); box.classList.add("moving"); if (jump) box.scrollTop = top;
  wheel.hold = setInterval(() => { const gone = Date.now() - from, t = Math.min(1, gone / 380); if (!jump) box.scrollTop = start + (top - start) * (1 - (1 - t) ** 3); if (gone > 480) { box.scrollTop = top; freeReel(); } }, 12);
}
function nudged() { // true when a small move over the video became a step to the next reel
  const box = $("#reels"), h = box.clientHeight; if (!mouse.matches || !h || box.classList.contains("moving")) return false;
  if (h !== feed.h) { feed.h = h; box.scrollTop = feed.i * h; return true; }
  const off = box.scrollTop - feed.i * h, to = feed.i + Math.sign(off);
  return Math.abs(off) > 30 && Math.abs(off) < h && feed.list[to] ? (goReel(to), true) : false;
}
function wheeled(e) {
  if (e.ctrlKey || !feed.list.length || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault();
  const now = Date.now(), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 600 : 1), size = Math.abs(d), rest = now - wheel.at;
  // A touchpad keeps rolling after the fingers are gone, slower and slower. That tail isn't a new scroll
  const fresh = rest > 150 || size > wheel.size * 1.2 + 4 || size >= 48 && size === wheel.size; // the last one: a mouse wheel that keeps turning
  if (rest > 200 || Math.sign(d) !== Math.sign(wheel.sum)) wheel.sum = 0;
  wheel.at = now; wheel.size = size;
  if ($("#reels").classList.contains("moving") || wheel.step && !fresh) { wheel.sum = 0; return; }
  wheel.step = 0; wheel.sum += d;
  if (Math.abs(wheel.sum) >= 30) { wheel.step = 1; const way = Math.sign(wheel.sum); wheel.sum = 0; goReel(feed.i + way); }
}
// Only over the reels, not over the text or the map. On the body, not on #feed: on a wide screen #feed has no box of its own (display:contents), and then the browser never sends it the real wheel
document.body.addEventListener("wheel", e => { if (document.body.dataset.view === "reels" && e.target.closest("#feed-back, #reels, #rail, #next-up")) wheeled(e); }, { passive: false });
function scrolled() { if (nudged()) return; const box = $("#reels"), i = Math.round(box.scrollTop / box.clientHeight); if (!box.clientHeight || i === feed.i || !feed.list[i]) return; feed.i = i; feed.moved = true; if (i > 1 && ask.on()) { ask.gone = true; paintTrip(); } stand(); }
function tick() {
  const s = feed.tube?.time(); if (typeof s !== "number" || !reelNow()) return;
  feed.sec = s; beatNow();
}

/* What's on screen now, and where */
function spotOf(r, b, k) { // where this part of the reel is: { lat, lon, name, line, wide }
  if (b.meadow) { const [lat, lon] = ROAD.at(-1); return { lat, lon, name: "Kok-Jaiyk" }; }
  if (b.way) { const [a, c] = b.way.map(w => WHERE[w]), end = r.beats[k + 1]?.sec ?? r.end ?? r.len, first = r.beats.findIndex(x => x.way?.join() === b.way.join()), run = r.beats.slice(first).findIndex(x => x.way?.join() !== b.way.join()), to = run < 0 ? r.len : r.beats[first + run].sec, go = Math.max(0, Math.min(1, (feed.sec - r.beats[first].sec) / (Math.max(to, end) - r.beats[first].sec)));
    return { lat: a.lat + (c.lat - a.lat) * go, lon: a.lon + (c.lon - a.lon) * go, name: "On the way", line: [a, c] }; }
  const w = b.at ? WHERE[b.at] : whereOf(r);
  return "lat" in b ? { ...w, lat: b.lat, lon: b.lon, name: b.in || b.name, close: true } : w;
}
const START_TOWNS = ["bishkek", "karakol"]; // a trip to the mountains starts here, but the reel is not about the town. The map still follows the video
const aboutPlace = (r, id) => START_TOWNS.includes(id) ? r.place : id;
function textFor(r, at, way) { // the text beside the reel is about this place
  if (at !== feed.place) { feed.place = at; Object.entries(placeView(r, at)).forEach(([k, html]) => { $("#place-" + k).innerHTML = html; }); fitSide(); }
  const name = $("#place-name"); name.textContent = way ? `On the way to ${WHERE[at].name}` : WHERE[at].name; if (name.dataset.spot) { name.dataset.spot = at; name.href = spotPath(at); } $("#side-name").textContent = name.textContent;
}
function beatNow() {
  const r = reelNow(), k = Math.max(0, r.beats.findLastIndex(b => b.sec <= feed.sec + .1)), b = r.beats[k], end = r.end || r.len;
  document.querySelectorAll("#now [data-beat]").forEach((el, i) => { const from = r.beats[i].sec, to = r.beats[i + 1]?.sec ?? end; el.style.setProperty("--done", Math.max(0, Math.min(1, (feed.sec - from) / (to - from)))); });
  if (k !== feed.beat) {
    feed.beat = k; const said = $("#now-said"); if (!said) return;
    said.innerHTML = `<strong>${esc(b.name)}</strong>${b.text ? `<span>${money(esc(b.text))}</span>` : ""}`; said.classList.remove("new"); void said.offsetWidth; said.classList.add("new");
    document.querySelectorAll("#now [data-beat]").forEach((el, i) => el.setAttribute("aria-pressed", i === k));
    if (!reading.on) { const to = b.way ? b.way[1] : b.at || r.place, at = aboutPlace(r, to); textFor(r, at, !!b.way && at === to); }
    showWhere(spotOf(r, b, k));
  } else if (b.way) liveMark?.setLatLng(spotOf(r, b, k));
}
const project = p => [(p.lon - 69.1) * 10, (43.4 - p.lat) * 13.4];
const country = p => `<svg viewBox="0 0 113 58" aria-hidden="true"><path d="M${OUTLINE.map(([lat, lon]) => project({ lat, lon }).map(n => n.toFixed(1)).join(" ")).join("L")}Z"/>${p.none ? "" : `<circle cx="${project(p)[0]}" cy="${project(p)[1]}" r="5"/>`}</svg>`;
const liveMap = window.L && L.map("reel-map", { zoomControl: false, attributionControl: false, zoomSnap: .25, maxZoom: 17, dragging: !phone.matches, touchZoom: !phone.matches, scrollWheelZoom: !phone.matches, doubleClickZoom: !phone.matches }).setView([41.8, 75], 6);
const layer = kind => kind === "city" ? L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>` }) : L.tileLayer("https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg", { maxNativeZoom: 13, maxZoom: 17, attribution: CREDIT });
let liveMark = null, liveLine = null, liveKind = "";
const liveTiles = {}, liveDots = {};
if (liveMap) {
  if (!phone.matches) L.control.zoom({ position: "topright" }).addTo(liveMap);
  L.control.attribution({ prefix: false }).addTo(liveMap);
  Object.entries(WHERE).forEach(([id, w]) => { if (w.none || phone.matches) return; liveDots[id] = L.marker(w, { alt: w.name, icon: L.divIcon({ className: "pin small-pin", iconSize: [16, 16] }) }).addTo(liveMap).bindTooltip(w.name, { className: "pin-label", direction: "top", offset: [0, -8] }).on("click", () => jumpTo(id)); });
  liveMap.on("click", () => { if (phone.matches) openExplore(); });
}
function jumpTo(place) { const i = feed.list.findIndex(r => r.place === place); if (i >= 0) return goReel(i); clearPick(); openFeed(WATCH.find(r => r.place === place).id); }
function showWhere(p) {
  $("#country").innerHTML = country(p); if (!liveMap) return;
  const kind = p.city || p.close && whereOf(reelNow()).city ? "city" : "land";
  if (kind !== liveKind) { liveTiles[liveKind]?.remove(); (liveTiles[kind] ||= layer(kind)).addTo(liveMap); liveKind = kind; $("#reel-map").classList.toggle("streets", kind === "city"); }
  liveLine?.remove(); liveLine = null; $("#reel-map").classList.toggle("lost", !!p.none);
  if (p.none) { liveMark?.remove(); liveMark = null; feed.where = "none"; return liveMap.setView([41.5, 74.8], phone.matches ? 4 : 5.5, { animate: false }); }
  const at = L.latLng(p.lat, p.lon);
  if (!liveMark) liveMark = L.marker(at, { interactive: false, zIndexOffset: 1000, icon: L.divIcon({ className: "pin live-pin", iconSize: [26, 26] }) }).addTo(liveMap).bindTooltip("", { permanent: true, direction: "top", offset: [0, -14], className: "pin-label" });
  liveMark.setLatLng(at).setTooltipContent(esc(p.name));
  if (p.line) { liveLine = L.polyline(p.line.map(q => [q.lat, q.lon]), { color: "#f5a83c", weight: 4, dashArray: "2 9" }).addTo(liveMap); feed.where = "way"; return liveMap.fitBounds(liveLine.getBounds(), { padding: phone.matches ? [18, 24] : [40, 50], animate: !calm.matches }); }
  const zoom = Math.round((p.wide ? 14 - Math.log2(p.wide) : p.close ? 14.5 : p.city ? 12.5 : 10) - (phone.matches ? 1 : 0)), key = [at.lat, at.lng, zoom].join(), near = feed.where !== "" && liveMap.getCenter().distanceTo(at) < 4e5;
  if (key === feed.where) return; const first = !feed.where; feed.where = key;
  if (first || calm.matches || !near) liveMap.setView(at, zoom, { animate: false }); else liveMap.flyTo(at, zoom, { duration: 1.1 });
}

/* The information next to the reel */
// Companies from the place page, for reels without a page about how to do it. The ones that fit what you see come first
const FITS = { Horses: /horse/i, Hiking: /on foot|walk|hik|trek|days with a guide/i, Yurts: /yurt/i, "Nomad life": /eagle|yurt|horse/i, Food: /dinner|lunch|cooking|food/i, "Hot springs": /hot springs/i };
const sameName = (a, b) => a.toLowerCase().replace(/[^a-z0-9]/g, "") === b.toLowerCase().replace(/[^a-z0-9]/g, "");
function placeTakers(r, at) {
  const id = WHERE[at].part || at; if (!spotOn(id)) return null;
  const ms = spotMonths(id), said = t => t.what + " " + (t.price || ""), fit = t => r.tags.some(k => FITS[k]?.test(said(t)));
  const cold = ms.length < 12 && r.tags.includes("Snow"), shut = !!state.month && !ms.includes(state.month); // most companies only go in the season
  let list = takers(id).filter(t => !sameName(t.who, r.by) && !t.link.includes("youtube.com"));
  if (cold || shut) list = list.filter(t => /winter/i.test(said(t)));
  if (r.tags[0] === "Food") list = list.filter(fit); // somebody eating isn't looking for a city tour
  list = list.map((t, i) => ({ t, i })).sort((a, b) => fit(b.t) - fit(a.t) || !!b.t.price - !!a.t.price || a.i - b.i).map(o => o.t);
  return { id, own: INFO[id].own, cold: cold || shut, list: list.slice(0, 3).map(t => ({ who: t.who, text: cold || shut ? t.what : t.what.split(/(?<=\.)\s/)[0], price: [t.price, t.price && t.on !== NODATE && t.on].filter(Boolean).join(", "), link: t.link })) };
}
// "at" is the place on screen now. Some reels go from one place to the next, and then this part changes with them
function takesYou(r, at) {
  const w = WHERE[at], x = at === r.place ? expOf(r) : EXPERIENCES.find(x => x.id === w.exp), f = at === r.place && FOOD.find(f => f.id === r.food);
  const open = x && !f ? x.options.filter(o => o.price && optionOpen(x, o)).slice(0, 2) : [];
  const more = f || open.length ? null : placeTakers(r, at), alone = more && !x && r.tags[0] !== "Food" && !more.cold ? more.own : null, name = more && esc(WHERE[more.id].name);
  const rows = [...(r.made === "company" ? [{ who: r.by, price: r.offer || "Posted this reel", link: channel(r) }] : []), ...open.map(({ who, price, link }) => ({ who, price, link })), ...(more?.list || [])]; // their text is about the reel on their own page
  const text = `${rows.length || alone || more?.cold ? `<h3>${icon("who")}Who can take you</h3>` : ""}${alone ? `<p class="alone"><strong>${alone.ok ? "You can go on your own." : "It's not easy on your own."}</strong> ${money(esc(alone.text))}</p>` : ""}${rows.length ? `<ul class="offers">${rows.map(o => `<li><span><strong>${esc(o.who)}</strong>${[o.text && `<small>${money(esc(o.text))}</small>`, o.price && `<small class="price">${money(esc(o.price))}</small>`].filter(Boolean).join("")}</span><a href="${esc(o.link)}" ${o.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${o.link.startsWith("tel:") ? "Call" : o.link.includes("youtube.com") ? "Channel" : "Open"}</a></li>`).join("")}</ul>` : ""}${more?.list.length ? `<p class="small-note">These companies go to ${name}, but maybe not on exactly this trip. Ask before you pay.</p>` : ""}${more?.cold ? `<p class="small-note">${more.list.length ? "Few companies go" : `We don't know ${rows.length ? "another" : "a"} company that goes`} there at this time of year.</p>` : ""}
    ${f ? `<button class="go" data-food="${f.id}">Where to eat it</button>` : x ? `<button class="go" data-exp="${x.id}"${r.version ? ` data-from="${r.id}"` : ""}>How to do this yourself</button>` : more ? `<a class="go" ${spotTo(more.id)}>Everything about ${name}</a>` : ""}${w.link ? `<a class="go${x || f || more ? " second" : ""}" href="${w.link}" target="_blank" rel="noopener">${w.linkText}</a>` : ""}`.trim();
  return text && `<section class="sec sec-who">${text}</section>`;
}
// Only on a phone. Beside the video: the place, when to go and what it costs (sideView). Under it: the way from Bishkek on a map of the country, and who can take you (topView).
// What YouTube doesn't tell. Every kind of information has one colour, here and in the text below: green for when, turquoise for the way, orange for the cost, yellow for who
// Each price is the one from the place's own facts (WHERE and INFO), so change both when it changes
const COSTS = { bishkek: ["Walking around", "Free"], "ala-archa": ["Park ticket", "250 som"], burana: ["Ticket", "About 220 som"], karakol: ["Minibus there", "About 500 som"], "karakol-ski": ["Day pass", "From 1,800 som"], "ala-kul": ["With a guide", "About $298"],
  arashan: ["Seat, both ways", "3,750 som"], "jeti-oguz": ["Bus from Karakol", "About 100 som"], skazka: ["Ticket", "About 50 som"], bokonbayevo: ["Eagle show", "From 4,500 som"], "issyk-kul": ["City beach", "Free"], "song-kul": ["Night in a yurt", "About $25"], "kel-suu": ["3-day tour", "From $195"],
  "tash-rabat": ["Ticket", "150 som"], arslanbob: ["Night and meals", "From $15"], osh: ["Ticket", "Up to 150 som"], "osh-city": ["Flight there", "From 4,100 som"], uzgen: ["Ride from Osh", "From 80 som"], "jalal-abad": ["Seat there", "About 1,500 som"], naryn: ["Minibus there", "600 som"], talas: ["Seat there", "From 1,000 som"] };
// Beside the video too: how long it takes one way (the quickest usual way in INFO, ways) and how hard it is (INFO, glance)
const ROADS = { "ala-archa": ["About 1 hour", "by bus"], burana: ["About 1.5 hours", "by taxi"], karakol: ["5 to 7 hours", "by minibus"], "karakol-ski": ["5 to 7 hours", "by minibus", "To Karakol"], "ala-kul": ["5 to 7 hours", "by minibus", "To Karakol"], arashan: ["5 to 7 hours", "by minibus", "To Karakol"], "jeti-oguz": ["5 to 7 hours", "by minibus", "To Karakol"],
  skazka: ["4 to 5 hours", "by car"], "ak-say": ["4.5 to 5 hours", "by car"], bokonbayevo: ["5 to 6 hours", "by minibus"], "issyk-kul": ["4 to 5 hours", "by minibus"], "song-kul": ["5 to 7 hours", "by car"], "kel-suu": ["9 to 14 hours", "by car"], "tash-rabat": ["6 to 7 hours", "by car"], arslanbob: ["9 to 12 hours", "by road"],
  osh: ["40 minutes", "by plane"], "osh-city": ["40 minutes", "by plane"], uzgen: ["11 to 14 hours", "by shared taxi"], "jalal-abad": ["8 to 10 hours", "by shared taxi"], naryn: ["5 to 7 hours", "by minibus"], talas: ["5 to 6 hours", "by shared taxi"] };
const HARD = { "karakol-ski": "Every level", "kel-suu": "Moderate" }, hardOf = id => HARD[id] || (INFO[id]?.glance?.hard || "").split(/[.,]/)[0].replace(/ but .*/, "");
const shape = l => `M${l.map(([lat, lon]) => project({ lat, lon }).map(n => n.toFixed(1)).join(" ")).join("L")}Z`;
function wayMap(at) { // the whole country, with the place and Bishkek
  const w = WHERE[at], [bx, by] = project(WHERE.bishkek), [x, y] = w.none ? [0, 0] : project(w), far = !w.none && Math.hypot(x - bx, y - by) > 7, low = y > 46, side = x < 28 ? "start" : x > 84 ? "end" : "middle", left = !(far && x < bx && y < 22);
  const say = (x, y, t, a, c = "") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}"${c}>${esc(t)}</text>`;
  return `<svg viewBox="-3 -2 119 62" aria-hidden="true"><path class="land" d="${shape(OUTLINE)}"/>${Object.values(LAKES).map(l => `<path class="lake" d="${shape(l)}"/>`).join("")}${far ? `<path class="route" pathLength="100" d="M${bx} ${by}Q${(x + bx) / 2} ${(y + by) / 2 - Math.hypot(x - bx, y - by) * .2} ${x} ${y}"/><circle class="from" cx="${bx}" cy="${by}" r="1.9"/>${say(bx + (left ? -3.5 : 3.5), by + 2, "Bishkek", left ? "end" : "start")}` : ""}${w.none ? "" : `<circle class="ring" cx="${x}" cy="${y}" r="5"/><circle class="to" cx="${x}" cy="${y}" r="2.9"/>${say(side === "middle" ? x : side === "end" ? Math.min(x + 6, 114) : Math.max(x - 6, 0), low ? y - 6.5 : y + 10.5, w.name.split(",")[0].replace(/ \(.*/, ""), side, ` class="name"`)}`}</svg>`;
}
function topView(r, at, who) {
  const w = WHERE[at], n = at === r.place ? daysOf(r) : w.days, f = at === r.place && FOOD.find(f => f.id === r.food), rows = (who.match(/<li>/g) || []).length, home = at === "bishkek";
  const [label, big, small] = w.none ? ["On the map", "Not known", "We don't know where this is"] : [home ? "The capital" : "From Bishkek", n >= 7 ? "A week" : n ? count(n, "day") : "On the map", n ? home ? "is enough" : "there and back" : ""];
  return `<button class="way" data-openhere><span class="way-text"><span class="way-label">${icon("way")}${label}</span><strong>${big}</strong><span>${small}</span><em>Open the map</em></span>${wayMap(at)}</button>${w.none ? "" : f ? `<button class="see-who" data-food="${f.id}">Where to eat it</button>` : `<button class="see-who" data-toinfo="${rows ? "who" : "facts"}">${rows ? `See who can take you <b>${rows}</b>` : "See how to get there"}</button>`}`;
}
function sideView(r, at, ms, best) {
  const w = WHERE[at], [, small, big] = COSTS[at]?.[1].match(/^(From|About|Up to)? ?(.*)$/) || [], when = best.length ? best : ms, road = ROADS[at], hard = hardOf(at);
  return `${onlyView()}<p class="side-place">${spotOn(at) ? `<a id="side-name" ${spotTo(at)}>${esc(w.name)}</a>` : `<span id="side-name">${esc(w.name)}</span>`}${at === r.place && r.sure === "looks" ? "<small>Our best guess</small>" : ""}</p>${reelNews(at)}<h1 class="side-title">${esc(r.title)}</h1>
    ${w.none ? "" : `<dl class="side-facts"><div class="sec-when"><dt>${icon("when")}Best time</dt><dd>${best.join() === "4,5,9,10" ? "Spring, autumn" : span(when)}</dd><dd class="ticks" aria-hidden="true">${MONTHS.map((_, i) => `<i class="${best.includes(i + 1) || !best.length && ms.includes(i + 1) ? "best" : ms.includes(i + 1) ? "ok" : ""}"></i>`).join("")}</dd></div>${big ? `<div class="sec-cost"><dt>${icon("cost")}${COSTS[at][0]}</dt><dd>${small ? `<small>${small}</small> ` : ""}${/\d/.test(big) ? money(big, { about: true }) : `<span>${big}</span>`}</dd></div>` : ""}${road ? `<div class="sec-way"><dt>${icon("way")}${road[2] || "From Bishkek"}</dt><dd>${road[0]}<small class="euro">${road[1]}</small></dd></div>` : ""}${hard ? `<div class="sec-hard"><dt>${icon("hard")}How hard</dt><dd>${hard}</dd></div>` : ""}</dl>`}`;
}
function fitSide() { // as many boxes beside the video as there is room for: first the way gets shorter, then it goes, and last the little months
  const box = $("#place-side .side-facts"); if (!box || !phone.matches) return; box.classList.remove("fit1", "fit2", "fit3");
  const out = name => [...box.children].some(e => (!name || e.classList.contains(name)) && e.offsetWidth && e.getBoundingClientRect().left > box.getBoundingClientRect().left + 2), step = n => box.classList.add("fit" + n);
  if (out()) step(1); if (out("sec-way")) step(2); if (out("sec-cost")) step(3);
}
function placeView(r, at) { // three parts: can I go (when), who can take me (who), how to get there and what it costs (facts)
  const w = WHERE[at], here = at === r.place, x = here ? expOf(r) : EXPERIENCES.find(x => x.id === w.exp);
  if (w.none) return { when: "<p>We only put a reel on the map when we know where it was filmed, or have a good guess.</p>", who: "", facts: "", top: topView(r, at, ""), side: sideView(r, at, [], []) };
  const ms = here ? monthsOf(r) : w.months || x.months, best = here ? bestOf(r) : w.best || x?.best || [], when = here && r.winter ? "This is only possible in winter, when the ice is thick enough." : w.when || x.when, cost = w.cost || x?.price;
  const who = takesYou(r, at);
  return { who, top: topView(r, at, who), side: sideView(r, at, ms, best), when: `${daysView(here ? r : null, w)}
    <section class="sec sec-when"><h3>${icon("when")}When to go</h3>${state.month ? `<p class="status ${ms.includes(state.month) ? "now" : "shut"}">${ms.includes(state.month) ? "Works" : "Not"} in ${month()}</p>` : ""}${bars(ms, best)}<p>${money(esc(when))}</p>
    ${w.tip ? `<p class="heads">${money(esc(w.tip))}</p>` : ""}</section>`,
    facts: `<dl class="info-facts"><div class="sec sec-way"><dt>${icon("way")}Getting there</dt><dd>${money(esc(w.go))}</dd></div>${cost ? `<div class="sec sec-cost"><dt>${icon("cost")}What it costs</dt><dd>${money(esc(cost))}</dd></div>` : ""}</dl>` };
}
function daysView(r, w) { // how many days the place takes from Bishkek
  const n = r?.days || w.days; if (!n) return "";
  return `<section class="sec sec-way"><h3>${icon("way")}How many days</h3>${state.days ? `<p class="status ${n <= state.days ? "now" : "shut"}">${n <= state.days ? `Fits in ${DAYS[state.days]}` : `Too long for ${DAYS[state.days]}`}</p>` : ""}<p><strong>At least ${count(n, "day")}${w === WHERE.bishkek ? "" : ", there and back from Bishkek"}.</strong> ${money(esc(r?.stay || w.stay))}</p></section>`;
}
function infoView(r) {
  const end = r.end || r.len, from = r.start || 0, p = placeView(r, r.place);
  return `<div class="info-main"><p class="info-place">${spotOn(r.place) ? `<a id="place-name" ${spotTo(r.place)}>${esc(whereOf(r).name)}</a>` : `<span id="place-name">${esc(whereOf(r).name)}</span>`}${r.sure === "looks" ? ` <b class="sure looks">Our best guess</b>` : r.sure === "no" ? ` <b class="sure no">We don't know where</b>` : ""}</p>${reelNews(r.place)}
    <h1>${esc(r.title)}</h1><div id="place-side">${p.side}</div><div id="place-top">${p.top}</div>
    <div id="now"><div class="beats" role="group" aria-label="Parts of this reel">${r.beats.map((b, i) => `<button data-beat="${i}" aria-label="${clock(b.sec - from)} ${esc(b.name)}" title="${esc(b.name)}" style="flex-grow:${((r.beats[i + 1]?.sec ?? end) - b.sec).toFixed(1)}"></button>`).join("")}</div><p id="now-said"></p></div>
    <p class="info-about">${money(esc(r.about))}${r.sure === "looks" ? ` The reel doesn't say where it was filmed. Many eagle hunters who welcome visitors live around here.` : ""}</p>
    ${fewView(watchList().length)}<div id="place-when">${p.when}</div></div>
    <div class="info-more"><div id="place-who">${p.who}</div><div id="place-facts">${p.facts}</div>
    <p class="info-by">Filmed by <a href="${channel(r)}" target="_blank" rel="noopener">${esc(r.by)}</a>${r.views ? `, ${seen(r.views)}` : ""}. ${sameHere(r)}</p></div>`;
}
function sameHere(r) { const n = WATCH.filter(q => q.place === r.place && q !== r && fitsTrip(q)).length; return n && !whereOf(r).none ? `<button class="link" data-only="${r.place}">See ${n === 1 ? "one more reel" : n + " more reels"} from ${esc(whereOf(r).name)}</button>` : ""; }
function keepReel(k) { const l = store.get(), on = isSaved(k); store.set(on ? l.filter(s => plain(s.k) !== k) : [...l, { k }]); paintTop(); }
async function shareReel(b) {
  const r = reelNow(), url = `${LIVE}#watch-${r.id}`, said = b.querySelector("span");
  if (phone.matches && navigator.share) return navigator.share({ title: r.title, url }).catch(() => {});
  try { await navigator.clipboard.writeText(url); said.textContent = "Link copied"; } catch { said.textContent = "Didn't copy"; }
  setTimeout(() => { said.textContent = "Share"; }, 2000);
}
const feedClick = e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if ("chip" in d) { takeChip(d.chip); return paint(); }
  if (d.cut) { cutPick(d.cut); return paint(); }
  if ("skiptrip" in d) { ask.gone = true; return paintTrip(); }
  if ("cleartrip" in d) { setTrip({ days: 0, month: 0 }); return $("#days-top").focus({ preventScroll: true }); }
  if (d.try) return takeTry(b);
  if ("clearpick" in d) { feed.moved = true; clearPick(); clearTrip(); return paint(); }
  if (d.view) return goView(d.view);
  if (d.only) { clearPick(); pick.place = d.only; const id = reelNow().id; feed.moved = true; paint(); const next = feed.list.findIndex(r => r.id === id) + 1; return goReel(next < feed.own ? next : 0); }
  if (d.goto) return goReel(+d.goto);
  if (reading.on && (d.beat || "pause" in d)) { reading.held = true; toReel(); if (!d.beat) return; } // they want to watch again
  if (d.beat) { feed.sec = reelNow().beats[d.beat].sec; feed.tube?.seek(feed.sec); return beatNow(); }
  if ("sound" in d) return turnSound(feed.muted);
  if ("pause" in d) { feed.tube.pause(!feed.paused); return playing(feed.paused); }
  if ("keep" in d) { keepReel("watch-" + reelNow().id); return drawRail(); }
  if ("share" in d) return shareReel(b);
  if ("toreel" in d) return toReel();
  if ("openhere" in d) return openHere();
  if ("toinfo" in d) { const box = $(".feed-body"); return box.scrollTo({ top: box.scrollTop + $("#place-" + d.toinfo).getBoundingClientRect().top - 72, behavior: calm.matches ? "instant" : "smooth" }); }
  if ("prev" in d) return goReel(feed.i - 1);
  if ("next" in d) return goReel(feed.i + 1);
  if (d.food) return openFood(d.food);
  if (d.exp) return openExp(d.exp, d.from);
};
$("#kind-top").onchange = e => { const c = e.target.value; if (c === "more") return goView("map"); clearPick(); if (c) { pick.near = c === "near"; pick.tag = c === "near" ? "" : c; } paint(); };
$("#feed").addEventListener("click", feedClick); $("#trip-row").addEventListener("click", feedClick);
$("#reels").addEventListener("scroll", scrolled, { passive: true }); $(".feed-body").addEventListener("scroll", readOn, { passive: true });
addEventListener("resize", () => { if (document.body.dataset.view !== "reels" || !feed.list.length) return; freeReel(); feed.h = $("#reels").clientHeight; $("#reels").scrollTop = feed.i * feed.h; liveMap?.invalidateSize(); fitSide(); });
addEventListener("keydown", e => {
  if (document.body.dataset.view !== "reels" || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, select, textarea, .leaflet-container")) return;
  const step = { ArrowDown: 1, j: 1, PageDown: 1, ArrowUp: -1, k: -1, PageUp: -1 }[e.key];
  if (step) { e.preventDefault(); goReel(feed.i + step); } else if (e.key === " " && !e.target.closest("button, a")) { e.preventDefault(); $("#rail [data-pause]")?.click(); } else if (e.key === "m") $("#rail [data-sound]")?.click(); else if (["AudioVolumeUp", "AudioVolumeDown"].includes(e.key) && feed.muted) turnSound(true); // phones never tell a page about these keys, some computers do
});
{ let from = null; const info = $("#reel-info"); // on a phone: swipe the text sideways for the next reel
  info.addEventListener("touchstart", e => { from = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  info.addEventListener("touchend", e => { if (!from) return; const x = e.changedTouches[0].clientX - from[0], y = e.changedTouches[0].clientY - from[1]; from = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) goReel(feed.i + (x < 0 ? 1 : -1)); }, { passive: true }); }

// On a phone: swipe what stands beside the video for the next reel too, and tap a map to see the place on the big one
function openHere() {
  const id = feed.place, from = { reel: reelNow().id, sec: feed.sec }; mapWas = null; goView("map"); openTrip(id, from);
}
$(".live").addEventListener("click", e => { if (phone.matches && !e.target.closest("a, button")) openHere(); });
{ let from = null; const box = $("#feed"), beside = e => phone.matches && e.target.closest("#place-side, #rail");
  box.addEventListener("touchstart", e => { from = beside(e) ? e.touches[0].clientY : null; }, { passive: true });
  box.addEventListener("touchend", e => { if (from === null) return; const y = e.changedTouches[0].clientY - from; from = null; if (Math.abs(y) > 40) goReel(feed.i + (y < 0 ? 1 : -1)); }, { passive: true }); }

/* The map of all reels */
const wideMap = window.L && L.map("wide-map", { zoomControl: false, attributionControl: false, zoomSnap: .25, maxZoom: 15 }).setView([41.8, 75], 6);
const bubbles = wideMap && L.layerGroup().addTo(wideMap);
const OTHERS = PLACES.filter(p => !WHERE[p.id]); // places with trips, but without a reel that can play here
const peek = { ids: null, list: [], i: 0, tube: null, timer: null };
if (wideMap) {
  L.control.zoom({ position: "topright" }).addTo(wideMap); L.control.attribution({ prefix: false }).addTo(wideMap); layer("land").addTo(wideMap);
  wideMap.on("zoomend", drawBubbles);
}
const option = (v, n, on) => `<option value="${esc(v)}"${on ? " selected" : ""}>${esc(n)}</option>`;
function filterBar() {
  const people = [...new Set(WATCH.map(r => r.by))].sort((a, b) => a.localeCompare(b));
  return `<div class="chips2" role="group" aria-label="What you want to do">${["", ...TAGS].map(t => `<button data-chip="${t}" aria-pressed="${t ? pick.tag === t : !pick.tag && !pick.near}">${t || "Everything"}</button>`).join("")}</div>
    <details class="more-pick"${!phone.matches || pick.open || pick.by || pick.made || pick.views || pick.place || pick.most ? " open" : ""}><summary>More filters: creator, views, place</summary><div class="selects">
      <label>Creator<select data-f="by">${option("", "Everyone", !pick.by)}${people.map(p => option(p, p, pick.by === p)).join("")}</select></label>
      <label>Made by<select data-f="made">${option("", "Anyone", !pick.made)}${Object.entries(MADE).map(([k, n]) => option(k, n, pick.made === k)).join("")}</select></label>
      <label>Views<select data-f="views">${[[0, "Any number"], [1000, "Over 1,000"], [3000, "Over 3,000"], [10000, "Over 10,000"]].map(([n, t]) => option(n, t, pick.views === n)).join("")}</select></label>
      <label>Place<select data-f="place">${option("", "Whole country", !pick.place)}${pick.place.includes("+") ? option(pick.place, groupName(pick.place), true) : ""}${Object.entries(WHERE).filter(([, w]) => !w.none).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([k, w]) => option(k, w.name, pick.place === k)).join("")}</select></label>
      <label>Order<select data-f="most">${option("", "Mixed", !pick.most)}${option("1", "Most watched first", pick.most)}</select></label>
    </div></details>`;
}
const card = r => `<li><button data-open="${r.id}"><img src="${poster(r)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${r.id}/hqdefault.jpg'"><strong>${esc(r.title)}</strong><span>${esc(whereOf(r).none ? "Place unknown" : whereOf(r).name)}</span><small>${esc(r.by)}${r.views ? `<br>${seen(r.views)}` : ""}</small></button></li>`;
function drawExplore() {
  const list = watchList(), more = picked() || state.month || state.days;
  $("#filters").innerHTML = filterBar();
  $("#found").innerHTML = `<p class="found-line"><strong>${count(list.length, "reel")}</strong> by ${count(creators(list), "creator")}${tripName() ? `, for ${tripName()}` : ""}${more ? ` <button class="link" data-clearpick>Clear the filters</button>` : ""}</p>${state.days && list.length > 1 ? `<p class="each">Each place fits on its own. They won't all fit in one trip.</p>` : ""}
    ${fewView(list.length)}${list.length ? `<ul class="wall">${list.map(card).join("")}</ul>` : `<p class="empty">${noneText()}</p>${nearestView()}`}
    <p class="foot">Videos play from YouTube. Views were read on 31 December 2026. The number of days per place is our own count, from travel times we checked that same day.</p>`;
  drawBubbles();
}
function openExplore(ids) { if (ids !== undefined) { pick.place = ids; mapWas = null; } goView("map"); }
function fitWide() {
  if (!wideMap) return; wideMap.invalidateSize({ pan: false });
  const some = state.days || state.month ? [...new Set(watchList().map(r => r.place))].filter(k => !WHERE[k].none) : [];
  const ids = pick.place ? pick.place.split("+") : some.length ? some : Object.keys(WHERE).filter(k => !WHERE[k].none), at = ids.map(k => [WHERE[k].lat, WHERE[k].lon]);
  at.length === 1 ? wideMap.setView(at[0], 9.5, { animate: false }) : wideMap.fitBounds(at, { animate: false, maxZoom: 10, paddingTopLeft: phone.matches ? [36, 40] : [44, 60], paddingBottomRight: phone.matches ? [36, 60] : [60, 60] });
}
// Places that would touch at this zoom share one bubble, named after the one with most reels
function groups() {
  const list = watchList("place"), all = Object.entries(WHERE).filter(([, w]) => !w.none).map(([id, w]) => ({ id, w, reels: list.filter(r => r.place === id) })).filter(g => g.reels.length)
    .sort((a, b) => (b.w.city && !b.w.exp ? 1 : 0) - (a.w.city && !a.w.exp ? 1 : 0) || b.reels.length - a.reels.length), out = [];
  for (const g of all) { const pt = wideMap.latLngToLayerPoint(g.w), home = out.find(o => o.pt.distanceTo(pt) < 58); if (home) { home.ids.push(g.id); home.reels.push(...g.reels); } else out.push({ pt, w: g.w, ids: [g.id], reels: [...g.reels] }); }
  return out;
}
const variedReels = reels => { const by = new Map(); reels.forEach(r => by.set(r.by, [...(by.get(r.by) || []), r])); return [...[...by.values()].map(l => l[0]), ...[...by.values()].flatMap(l => l.slice(1))]; }; // a different creator each time, then the rest
const nameOf = g => g.w.name.replace("Sulaiman-Too, ", "") + (g.ids.length > 1 ? ` and ${g.ids.length - 1} nearby` : "");
function drawBubbles() {
  if (!wideMap || document.body.dataset.view !== "map" || tripOn.id) return; bubbles.clearLayers();
  const plainOnes = picked() || state.days || state.month ? [] : OTHERS;
  groups().forEach(g => {
    const top = variedReels(g.reels), chosen = pick.place && pick.place.split("+").some(k => g.ids.includes(k));
    const m = L.marker(g.w, { alt: nameOf(g), riseOnHover: true, zIndexOffset: 100 + g.reels.length, icon: L.divIcon({ className: `bubble${pick.place && !chosen ? " dim" : ""}`, iconSize: [48, 48], html: `<img src="${poster(top[0])}" alt="" onerror="this.remove()"><b>${g.reels.length}</b>` }) }).addTo(bubbles);
    m.bindTooltip(esc(nameOf(g).replace(/ and (\d+) nearby$/, " +$1")), { permanent: true, direction: g.w.up ? "top" : "bottom", offset: [0, g.w.up ? -26 : 22], className: "pin-label bubble-name" });
    if (!phone.matches) { m.on("mouseover", () => hover(g, m)); m.on("mouseout", () => { $("#hover").innerHTML = ""; }); }
    m.on("click", () => { $("#hover").innerHTML = ""; openPeek(g.ids, top, nameOf(g)); });
  });
  plainOnes.forEach(p => L.marker([p.lat, p.lon], { alt: p.name, icon: L.divIcon({ className: "pin small-pin", iconSize: [18, 18] }) }).addTo(bubbles).bindTooltip(p.name, { direction: "top", offset: [0, -8], className: "pin-label" }).on("click", () => openPeek([p.id], [], p.name)));
}
function hover(g, m) { // stills of different creators, one after the other
  const top = variedReels(g.reels).slice(0, 4), at = wideMap.latLngToContainerPoint(m.getLatLng()), size = wideMap.getSize(), right = at.x < size.x - 230;
  $("#hover").innerHTML = `<div class="hover-card" style="left:${right ? at.x + 34 : at.x - 34 - 180}px;top:${Math.max(8, Math.min(size.y - 330, at.y - 130))}px"><div class="fade n${top.length}">${top.map(r => `<img src="${poster(r)}" alt="">`).join("")}</div><strong>${esc(nameOf(g))}</strong><span>${count(g.reels.length, "reel")} by ${count(creators(g.reels), "creator")}</span><small>Click to see them</small></div>`;
}
/* The card for one place: a few seconds from each creator, one after the other. It starts when the big picture is tapped, not by itself:
   YouTube wants every picture that starts a video to be at least 120 x 70, and the round ones on the map are smaller */
const cutOf = r => (r.beats.length > 2 ? r.beats[1] : r.beats[0]).sec || r.start || 0;
const thingsAt = ids => ({ do: ids.flatMap(at).filter(x => !state.month || inSeason(x)), eat: ids.flatMap(eatAt) });
function openPeek(ids, list, name) {
  closePeek(); const things = thingsAt(ids); Object.assign(peek, { ids, list, i: 0, muted: true });
  $("#peek").innerHTML = `<div class="peek-head"><div><h2 tabindex="-1">${esc(name)}</h2><p>${list.length ? `${count(list.length, "reel")} by ${count(creators(list), "creator")}` : "No reels that can play here yet"}</p></div><button class="peek-x" data-closepeek aria-label="Close">×</button></div>
    ${list.length ? `<div class="peek-play"><div class="peek-film"><img id="peek-still" src="${poster(list[0])}" alt=""><div class="tube" id="peek-tube"></div><button class="peek-start" data-startpeek aria-label="${list.length === 1 ? "Play the reel" : "Play a few seconds of each reel"}"><i aria-hidden="true">${icon("play")}</i></button></div>
      ${list.length === 1 ? `<div class="who-one"><strong>${esc(list[0].title)}</strong><span>Filmed by ${esc(list[0].by)}</span>${list[0].views ? `<small>${seen(list[0].views)}</small>` : ""}</div>` : `<ul class="who">${list.map((r, i) => `<li><button data-open="${r.id}" data-cutto="${i}"><img src="${poster(r)}" alt="" loading="lazy"><strong>${esc(r.by)}</strong><small>${esc(ids.length > 1 ? whereOf(r).name : r.title)}</small></button></li>`).join("")}</ul>`}</div>
      <button class="go" data-watchall>${list.length === 1 ? "Watch the reel" : `Watch all ${list.length} reels`}</button>` : ""}
    ${ids.some(spotOn) ? `<div class="spot-links">${ids.filter(spotOn).map(id => `<a class="go second" ${spotTo(id)}>All about ${esc(WHERE[id].name)}</a>`).join("")}</div>` : ""}
    ${things.do.length || things.eat.length ? `<h3>Things to do here</h3><ul class="peek-do">${things.do.map(x => `<li><button data-exp="${x.id}"><strong>${esc(x.title)}</strong><small>${span(x.months)}${x.price ? `, ${esc(x.price)}` : ""}</small></button></li>`).join("")}${things.eat.map(f => `<li><button data-food="${f.id}"><strong>${esc(f.title)}</strong><small>${esc(f.name)}</small></button></li>`).join("")}</ul>` : ""}`;
  $("#explore").classList.add("peeking"); $("#peek").scrollTop = 0; $("#peek h2").focus({ preventScroll: true });
}
function startPeek() {
  $(".peek-start")?.remove(); if (peek.tube || !peek.list.length) return;
  peek.tube = tube($("#peek-tube"), { play: () => { peek.until = Date.now() + 5000; }, fail: () => nextCut(), end: () => nextCut() });
  cutTo(0); peek.timer = setInterval(() => { if (peek.until && Date.now() > peek.until && peek.list.length > 1) nextCut(); }, 250);
}
function cutTo(i) {
  peek.i = i; peek.until = 0; const r = peek.list[i]; $("#peek-still").src = poster(r); $(".peek-film").classList.toggle("wide", !!r.wide);
  document.querySelectorAll("[data-cutto]").forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) { const ul = b.closest("ul"), li = b.parentElement; ul.scrollTo({ top: li.offsetTop - ul.clientHeight / 2 + li.clientHeight / 2, left: li.offsetLeft - ul.clientWidth / 2 + li.clientWidth / 2, behavior: calm.matches ? "instant" : "smooth" }); } });
  peek.tube.load(r.id, cutOf(r));
}
const nextCut = () => { if (peek.list.length) cutTo((peek.i + 1) % peek.list.length); };
function closePeek() { closeTrip(); clearInterval(peek.timer); peek.tube?.stop(); Object.assign(peek, { ids: null, list: [], tube: null, until: 0 }); $("#peek").innerHTML = ""; $("#hover").innerHTML = ""; $("#explore").classList.remove("peeking"); }
$("#explore").addEventListener("click", e => {
  if (phone.matches && peek.tube && e.target.closest(".peek-film")) return openWatch(peek.list[peek.i].id, peek.tube.time());
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if ("chip" in d) { takeChip(d.chip); if (!d.chip) pick.tag = ""; closePeek(); return paint(); }
  if (d.try) return takeTry(b);
  if ("clearpick" in d) { clearPick(); clearTrip(); closePeek(); paint(); return fitWide(); }
  if ("closepeek" in d) { const trip = tripOn.id; closePeek(); if (trip) { drawExplore(); fitWide(); } return; }
  if ("startpeek" in d) return startPeek();
  if ("watchall" in d) { const ids = peek.ids.join("+"), first = peek.list[0].id; pick.place = ids; feed.moved = true; return openWatch(first); }
  if (d.open) { feed.moved = true; return openWatch(d.open); }
  if (d.food) return openFood(d.food);
  if (d.exp) return openExp(d.exp);
});
$("#explore").addEventListener("change", e => {
  const f = e.target.dataset.f; if (!f) return; pick[f] = f === "views" ? +e.target.value : f === "most" ? !!e.target.value : e.target.value;
  closePeek(); drawExplore(); if (f === "place" || f === "by") fitWide(); $(`[data-f="${f}"]`)?.focus({ preventScroll: true });
});
addEventListener("keydown", e => { if (e.key === "Escape") { if (peek.ids) $("#peek [data-closepeek]")?.click(); } });

/* The bar at the top, and moving between the three views */
// The days and the month. Kept for this visit, so a reload doesn't lose them
const ask = { gone: false, on: () => !ask.gone && !state.days && !state.month };
const tripStore = { get() { try { return JSON.parse(sessionStorage.getItem("trip")) || {}; } catch { return {}; } }, set(o) { try { sessionStorage.setItem("trip", JSON.stringify(o)); } catch {} } };
{ const t = tripStore.get(); state.days = DAYS[t.days] ? t.days : 0; state.month = LONG[t.month - 1] ? t.month : 0; ask.gone = !!t.gone; }
function setTrip(t) { Object.assign(state, t); ask.gone = true; closePeek(); paint(); if (state.view === "map") fitWide(); }
const roomy = matchMedia("(min-width:1360px)"); roomy.addEventListener("change", () => paintTrip()); // the reel stands in the middle, and the days, the month and the kind share one short line
function paintTrip() {
  const n = state.days || state.month ? watchList().length : 0, row = $("#trip-row");
  $("#days-top").innerHTML = option(0, state.days ? "Any number of days" : roomy.matches && document.body.dataset.view === "reels" ? "How long?" : "How many days?", !state.days) + `<optgroup label="Full days, without your flights">${DAYS.slice(1).map((d, i) => option(i + 1, d, i + 1 === state.days)).join("")}</optgroup>`;
  $("#when-top").innerHTML = [state.month ? "Any month" : roomy.matches && document.body.dataset.view === "reels" ? "When?" : "Which month?", ...LONG].map((m, i) => option(i, m, i === state.month)).join("");
  $("#days-top").classList.toggle("set", !!state.days); $("#when-top").classList.toggle("set", !!state.month);
  row.classList.toggle("asking", ask.on()); $("#trip-clear").hidden = !state.days && !state.month;
  $("#trip-said").textContent = state.days || state.month ? `${count(n, "reel")} ${n === 1 ? "fits" : "fit"}` : "";
  tripStore.set({ days: state.days, month: state.month, gone: ask.gone });
}
function paintTop() {
  const now = state.place || state.ride || state.sight || state.when || state.safe || state.eats || state.bazaars || state.marks ? "places" : state.mine ? "mine" : document.body.dataset.view === "page" ? "list" : document.body.dataset.view;
  document.querySelectorAll("#tabs [data-view], #mine").forEach(b => b.setAttribute("aria-current", now === (b.dataset.view || "mine") ? "page" : "false"));
  paintTrip();
  const n = store.get().length; $("#mine").innerHTML = `${icon("save")}<span>My trip</span>${n ? `<b>${n}</b>` : ""}`;
}
let shown = "";
function showView(view) { // called from paint()
  const before = shown; shown = view; document.body.dataset.view = view; if (view !== "reels") tint(state.place || RIDES[state.ride]?.place || SIGHTS[state.sight]?.place || current()?.place || theFood()?.place || "");
  if (view !== "reels") closeFeed(); if (before === "reels" && view !== before) feed.muted = !sound.front; // the front page stays silent unless they turned it on there
  if (view !== "map") closePeek();
  paintTop();
  if (view === "reels") { if (before !== view) feed.muted = !sound.wanted(); openFeed(feed.want); feed.want = null; if (before !== view) { liveMap?.invalidateSize({ pan: false }); feed.where = ""; feed.beat = -1; if (reelNow()) beatNow(); } }
  if (view === "map" && !(before !== view && restoreMap())) { if (before !== view) fitWide(); drawExplore(); }
  if (["page", "list"].includes(view) && ["home", "places", "news", "drive", "reels", "map", "place", ""].includes(before)) map?.invalidateSize({ pan: false });
  if (before !== view) drawFront(view, before); resetClips(); freshNews();
}
const HASH = { drive: () => driveHash(), news: () => "news", home: () => "", places: () => "places", reels: () => feed.moved && reelNow() ? "watch-" + reelNow().id : "reels", map: () => "map", list: () => "things" };
const backName = () => ({ home: "← Back to the front page", places: "← All places", news: "← Back to the news", drive: "← Back to the drive", reels: "← Back to the reels", map: "← Back to the map", list: "← All things to do" }[state.view]);
function goView(view) { state.view = view; setHash(HASH[view]()); goHome(); }
function openWatch(id, from = 0) { sound.tapped = true; feed.from = from; state.view = "reels"; feed.want = id; feed.moved = true; setHash("watch-" + id); goHome(); }
$("#top").addEventListener("click", e => { const b = e.target.closest("button, a"); if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; if (b.dataset.view) { e.preventDefault(); goView(b.dataset.view); } if (b.id === "mine") openPlan(); });
$("#when-top").onchange = e => setTrip({ month: +e.target.value });
$("#days-top").onchange = e => setTrip({ days: +e.target.value });

const KEEP = ["version", "month", "days", "tag", "text", "exp", "answer", "pick", "reel", "pasted", "link", "food", "view"];
window.claude?.hot?.snapshot(() => Object.fromEntries(KEEP.map(k => [k, state[k]])));
function start(before) { news.on = true; if (pageName()) openHash(); Object.assign(state, before); if (state.view === "reels") feed.want = reelNow()?.id; paint(); loadTrips(); } // want: this draws a second time, and a reel from a link has to stay, also when it doesn't fit the month somebody chose before
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start();
