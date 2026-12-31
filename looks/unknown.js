// The page for a reel we don't know yet, at #new-ig-... or #new-yt-... It asks what the visitor saw,
// and shows the closest things we do know. What they tell us is kept in this browser.
const newHash = k => k.id ? `new-${k.from === "YouTube" ? "yt" : "ig"}-${k.id}` : "new";
function openNew(hash) { // from a link or the back button
  const m = hash.match(/^new-(ig|yt)-([\w-]{5,40})$/); if (!m) return false;
  findReel(m[1] === "yt" ? `https://www.youtube.com/watch?v=${m[2]}` : `https://www.instagram.com/reel/${m[2]}/`); return true;
}
const mineOf = k => saved.all().find(r => r.url === k.url) || {};
const wordsIn = s => s.toLowerCase().split(/[^\p{L}]+/u).filter(w => w.length > 3 && !["with", "from", "near", "kyrgyzstan", "place", "some", "there", "they", "that", "this", "then", "very", "into"].includes(w)).map(w => w.replace(/(ing|es|s)$/, "")).filter(w => w.length > 2);
// The more of it fits what they saw, the higher it comes. Things that work in the chosen month win a tie
function closest(seen, note) {
  const words = [...new Set(wordsIn(note))], hits = s => { const all = wordsIn(s); return words.filter(w => all.some(o => o.startsWith(w) || w.startsWith(o))).length; };
  const trips = EXPERIENCES.map(x => ({ n: seen.filter(t => x.tags.includes(t)).length * 2 + 3 * hits([x.title, x.about, placeOf(x).name, ...x.tags].join(" ")), now: inSeason(x), html: row(x) }));
  const food = FOOD.map(f => ({ n: (seen.includes(EAT) ? 2 : 0) + 3 * hits([f.title, f.about, f.name, TOWNS[f.place], ...f.ordered.map(o => o.name)].join(" ")), now: true, html: foodRow(f) }));
  return [...trips, ...food].filter(o => o.n).sort((a, b) => b.n - a.n || b.now - a.now).slice(0, 5);
}
function closeList() {
  const mine = mineOf(state.unknown), seen = state.unknown.seen, note = state.unknown.note ?? mine.note ?? "", list = closest(seen, note);
  if (!seen.length && !note.trim()) return `<p class="small-note">Choose something above and the closest things we know show up here.</p>`;
  return list.length ? `<h3>The closest things we know</h3><p class="close-note">These aren't from the reel itself.</p><ul>${list.map(o => o.html).join("")}</ul>` : `<p class="empty">We don't know anything like that yet. Try fewer words, or choose one above.</p>`;
}
const newVideo = k => {
  if (k.from === "Instagram") return reelBox(k.id);
  if (k.from === "YouTube" && k.id && !SHARED) return `<div class="film" id="new-film">${still(k.id, "hqdefault")}<button type="button" class="play" data-newplay>Play</button></div>`;
  return `<div class="reel"><a class="play" href="${esc(k.url)}" target="_blank" rel="noopener">Watch it on ${k.from}</a></div>`;
};
const WHERE_TEXT = "Hi! Where was this filmed? Is it in Kyrgyzstan?";
function newView(k) {
  const away = k.away, mine = mineOf(k);
  return `<div class="bar-top"><button class="back" data-back>← All experiences</button>${whenBox()}</div>
    <header class="place"><p class="where">Your ${k.from} ${k.from === "Instagram" ? "reel" : "video"}</p><h1>${away ? "This reel isn't from Kyrgyzstan" : `We don't know this ${k.from === "Instagram" ? "reel" : "video"} yet`}</h1></header>
    <div class="answer ${away ? "no" : "similar"}"><p><strong>${away ? "Not in Kyrgyzstan" : "We can't say if you can do this yet"}</strong></p><p>${away ? `It shows ${esc(away)}. This page only covers Kyrgyzstan for now.` : "Tell us what you saw. We'll show you the closest things we know."}</p></div>
    <section class="watch"><h3>${k.from === "Instagram" ? "The reel" : "The video"}</h3>${newVideo(k)}</section>
    <section class="ask saw"><h3>${away ? "Want something like it in Kyrgyzstan?" : "What did you see?"}</h3><p>Tap everything that fits.</p>
      <div class="tags" role="group" aria-label="What you saw">${tags.map(t => `<button data-seen="${t}" aria-pressed="${k.seen.includes(t)}">${t}</button>`).join("")}</div>
      <label>Anything else?<input id="saw" maxlength="150" value="${esc(k.note ?? mine.note ?? "")}" placeholder="A lake, eagles, a name you saw" autocomplete="off"></label></section>
    <section id="close" aria-live="polite">${closeList()}</section>
    ${away ? "" : `<section class="next"><h3>Find out where it is</h3><p>The person who posted it knows best. Ask under the ${k.from === "Instagram" ? "reel" : "video"}.</p><textarea id="ask-text" rows="2" aria-label="Your question">${WHERE_TEXT}</textarea><button class="go" data-copy="ask">Copy the question</button><a class="go second" href="${esc(k.url)}" target="_blank" rel="noopener">Open it on ${k.from}</a><p class="small" id="copy-said" role="status"></p>
      <p class="small-note">${online() ? "We've added the link to our list of reels to look up, without your name." : k.kept ? "This reel is saved in this browser, so you can find it on the front page again. This is a demo, so nobody looks it up yet." : "Your browser didn't let us save this reel."}</p></section>`}`;
}
function keepSaw() { // the reel stays on the visitor's own list, with what they saw
  const k = state.unknown; if (k.away) return;
  saved.write(saved.all().map(r => r.url === k.url ? { ...r, seen: k.seen, note: (k.note ?? r.note ?? "").trim() } : r));
}
function sawThis(tag) {
  const k = state.unknown; k.seen = k.seen.includes(tag) ? k.seen.filter(t => t !== tag) : [...k.seen, tag];
  $(`[data-seen="${tag}"]`).setAttribute("aria-pressed", k.seen.includes(tag)); keepSaw(); $("#close").innerHTML = closeList();
}
function playNew() { $("#new-film").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${state.unknown.id}?autoplay=1&playsinline=1&rel=0" title="The video you pasted" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; }
// The way back from a page they opened here
const backButton = () => state.from ? `<button class="back to-trip" data-whole="${state.from}">← The whole trip</button>` : state.asked ? `<button class="back to-reel" data-ask="${esc(state.asked)}">← Your reel</button>` : state.back ? `<button class="back to-plan" data-plan="${esc(state.back)}">← ${state.back === "my-trip" ? "My trip" : "The trip"}</button>` : `<button class="back" data-back>← All experiences</button>`;
