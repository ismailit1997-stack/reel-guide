// Reels that play on the page itself. Only one plays at a time (YouTube's rule): the one the visitor is looking at,
// or the one under the mouse. The others show their picture until it's their turn. Nothing is ever put over the player.
let ytLoad, live = { host: null, p: null }, want = null, quiet = true;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const youtube = () => ytLoad ||= new Promise(ok => { window.onYouTubeIframeAPIReady = ok; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.append(s); });
function liveBox(r, link = "") { const pic = cover(r); return `<div class="live" data-live="${r.id}">${link ? `<a href="${link}" tabindex="-1" aria-hidden="true">${pic}</a>` : pic}</div>`; }
function liveCard(r) { return `<article class="rc lc">${liveBox(r, "#reel/" + r.id)}<a href="#reel/${r.id}"><strong>${e_(r.title)}</strong><span>${e_(at(r.place).name)}</span></a></article>`; }
function soundButton() { return `<button class="snd" data-sound aria-label="Sound">${i_("volume-x")}${i_("volume-2")}<span></span></button>`; }

function stopLive() {
  const { host, p } = live; live = { host: null, p: null }; if (!host) return;
  try { p?.destroy(); } catch { } $(".tube", host)?.remove(); host.classList.remove("on");
}
function playIn(host) {
  if (host === live.host) return; stopLive(); live.host = host; host.classList.add("on");
  const box = document.createElement("div"), r = reel(host.dataset.live), mine = () => live.host === host && box.isConnected, show = () => box.classList.add("seen");
  box.className = "tube"; box.innerHTML = "<div></div>"; host.append(box);
  youtube().then(() => {
    if (!mine()) return;
    const p = live.p = new YT.Player(box.firstElementChild, { host: "https://www.youtube-nocookie.com", width: "100%", height: "100%", videoId: r.id,
      playerVars: { autoplay: calm ? 0 : 1, mute: 1, controls: 0, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, disablekb: 1, ...(r.start ? { start: r.start } : {}), ...(r.end ? { end: r.end } : {}) },
      events: {
        onReady: () => { if (!mine()) return; p.getIframe().title = "Reel: " + r.title; if (calm) return show(); if (!quiet) p.unMute(); p.playVideo(); },
        onStateChange: ({ data }) => { if (!mine()) return; if (data === 1) show(); if (data === 0) ended(host, r); },
        onAutoplayBlocked: () => { if (!mine()) return; if (!quiet) { quiet = true; sound(); p.mute(); p.playVideo(); } else show(); },
        onError: () => { if (mine()) box.remove(); } } });
    setTimeout(() => { if (mine()) show(); }, 7000); // it didn't start by itself: show YouTube's own player, so it can be tapped
  });
}
function ended(host, r) { // in a row the next one takes over, anywhere else it starts again
  const row = host.closest(".rail, .duo"), all = row ? $$("[data-live]", row).filter(h => h.offsetWidth) : [];
  if (all.length < 2) { live.p.seekTo(r.start || 0, true); return live.p.playVideo(); }
  want = all[(all.indexOf(host) + 1) % all.length];
  if (row.matches(".rail")) row.scrollTo({ left: want.closest(".rc").offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: "smooth" });
  setTimeout(choose, 700);
}
const seen = el => { const b = el.getBoundingClientRect(), wide = innerWidth > 900, x = Math.min(b.right, innerWidth) - Math.max(b.left, wide ? 92 : 0), y = Math.min(b.bottom, innerHeight - (wide ? 0 : 66)) - Math.max(b.top, wide ? 0 : 56); return b.width && x > 0 && y > 0 ? x * y / (b.width * b.height) : 0; };
function choose() {
  const can = $$("[data-live]").filter(h => seen(h) > .5), far = h => { const b = h.getBoundingClientRect(); return Math.abs(b.top + b.height / 2 - innerHeight / 2) + b.left * .02 - (h === live.host ? 90 : 0); };
  if (want && !can.includes(want)) want = null;
  const h = want || can.sort((a, b) => far(a) - far(b))[0]; h ? playIn(h) : stopLive();
}
function sound() { document.body.classList.toggle("loud", !quiet); $$("[data-sound]").forEach(b => { b.setAttribute("aria-pressed", !quiet); $("span", b).textContent = quiet ? "Turn sound on" : "Turn sound off"; }); }
function after() { stopLive(); want = null; sound(); setTimeout(choose, 60); }

let waiting = 0; const soon = (ms = 180) => { clearTimeout(waiting); waiting = setTimeout(choose, ms); };
addEventListener("scroll", () => soon(), { capture: true, passive: true }); addEventListener("resize", () => soon());
document.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const h = e.target.closest(".rail [data-live], .duo [data-live]"); if (h && h !== live.host) { want = h; soon(260); } });
document.addEventListener("click", e => {
  if (e.target.closest("[data-sound]")) { quiet = !quiet; try { quiet ? live.p?.mute() : (live.p?.unMute(), live.p?.setVolume(100)); } catch { } sound(); }
  const b = e.target.closest("[data-swap]"); if (!b) return; // another reel from the same place
  const band = b.closest(".band"), h = $("[data-live]", band), r = reel(b.dataset.swap); if (live.host === h) stopLive();
  h.dataset.live = r.id; h.innerHTML = cover(r); $$("[data-swap]", band).forEach(x => x.setAttribute("aria-pressed", x === b)); $(".now-t", band).textContent = r.title; $(".now-t", band).href = "#reel/" + r.id; want = h; choose();
});
