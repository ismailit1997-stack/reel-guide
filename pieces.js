// A reel that shows a whole trip, taken apart into its pieces. Each piece is something we know the place, months and people for.
// Details checked on 31 December 2026.
//   items: seen = how we know it's in the trip. exp = the page it belongs to (options and months come from there).
//   who: used when a piece has no page yet.
//   together: companies that do several of the pieces in one trip. has = which pieces (by position, from 0).
ANSWERS.DeugwbvRIMO = {
  kind: "mix", title: "Around Issyk-Kul in the snow", about: "Six days of snow, horses, eagles and skiing, starting in Bishkek.",
  found: "The company that runs it posted the reel.",
  // The trip as it is sold. Leave it out when nobody sells it: the page then goes straight to the parts.
  whole: { days: "6 days", start: "Bishkek", group: "Up to 12 people" },
  items: [
    { at: "0:09", seen: "0:09 in the reel", title: "Ride a horse in the snow", sure: "looks", name: "Chon-Kemin", lat: 42.7213, lon: 76.0856, side: "bottom", exp: "chon-kemin-ride", why: "The caption says the riding is in Chon-Kemin. The picture only shows snow and spruce trees." },
    { seen: "In the caption", title: "See an eagle hunter", name: "Bokonbayevo", lat: 42.1141, lon: 76.9962, side: "left", exp: "eagle-hunt" },
    { seen: "In the caption", title: "Walk in a red canyon", name: "Fairytale Canyon", lat: 42.1565, lon: 77.3543, side: "bottom", exp: "fairytale-canyon" },
    { seen: "In the caption", title: "Stand under red cliffs", name: "Jeti-Oguz", lat: 42.3368, lon: 78.2387, side: "left", exp: "seven-bulls" },
    { at: "0:08", seen: "0:08 in the reel", title: "Ski above the lake", sure: "yes", name: "Karakol ski resort", lat: 42.4084, lon: 78.4662, exp: "karakol-skiing", why: "The Karakol Ski sign is in the picture." },
    { seen: "In the caption", title: "Sit in a hot spring", name: "Altyn-Arashan", lat: 42.373, lon: 78.612, side: "bottom", months: YEAR,
      who: [
        { who: "Kyrgyzstan Adventure Tours", months: [11,12,1,2,3], price: "21,000 som each for two people", link: "https://kyrgyzstanadventuretours.com/tours/2-day-winter-altyn-arashan-hot-springs" },
        { who: "Arashan Transfer", price: "3,750 som for a seat, there and back", link: "https://arashantransfer.com/how-to-get-there" } ],
      tip: "You ride up on a horse in two days, or go up and down by 4x4 in one. A normal car can't take the road." } ],
  together: [
    { who: "The Nomads Travel", self: true, has: [0,1,2,3,4,5], months: [1,2], price: "$900 each", text: "Fixed dates: 23 to 28 January and 20 to 25 February 2027.", link: "https://www.instagram.com/thenomads.travel/", linkText: "The Nomads on Instagram" },
    { who: "Nomada", has: [0,1,2,3,4], months: [1,2], price: "From $1,300 each", text: "Six days, on dates you choose. Two ski days with passes included.", link: "https://nomadawild.com/en/tours/winter-escape", linkText: "See Nomada's trip" },
    { who: "Casting Travel", has: [0,1,2,3,4], months: [12,1,2,3], price: "$1,200 each for two, $950 for four", text: "A private 6-day trip. The horse ride is optional and ski passes cost extra. It stops at other hot springs, near Karakol.", link: "https://castingtravel.com/tours/winter-tour-to-karakol-with-skiing-getaway", linkText: "See Casting Travel's trip" } ],
  rest: "The caption also names Barskoon and Jyluu-Suu. We don't have pages for those yet."
};
ANSWERS.DeugwbvRIMO.items.forEach(p => { if (p.exp) { p.months = EXPERIENCES.find(x => x.id === p.exp).months; p.instead = p.exp; p.insteadText = "See the full page"; } });

const leftOut = new Set(); // the pieces the visitor doesn't want
const kept = a => a.items.map((p, i) => ({ ...p, i })).filter(p => !leftOut.has(p.i));
const openNow = p => !state.month || p.months.includes(state.month);
const lower = s => s[0].toLowerCase() + s.slice(1);
const andList = (l, word = "and") => l.length > 1 ? `${l.slice(0, -1).join(", ")} ${word} ${l.at(-1)}` : l[0];

function pieceCard(p, i) {
  const on = state.pick === i, out = leftOut.has(i), x = p.exp && EXPERIENCES.find(e => e.id === p.exp);
  const all = x ? x.options : p.who, people = all.filter(o => o.match !== "none" && (!state.month || (o.months || p.months).includes(state.month))), alone = all.find(o => o.match === "none");
  const swap = x && !openNow(p) && EXPERIENCES.find(e => e.id !== x.id && inSeason(e) && e.tags[0] === x.tags[0] && e.tags[0] !== "Snow");
  return `<li class="item piece${on ? " on" : ""}${out ? " out" : ""}"><button data-pick="${i}" aria-expanded="${on}">${thumb(p)}<span class="row-text"><strong>${i + 1}. ${esc(p.title)}</strong><span>${esc(p.name)}</span><em class="${openNow(p) ? "" : "shut"}">${openNow(p) ? p.seen : `Not in ${month()}`}</em></span></button>
    <label class="want"><input type="checkbox" data-want="${i}"${out ? "" : " checked"} aria-label="I want this: ${esc(p.title)}"></label>
    ${on ? `<div class="item-more">${p.why ? `<p class="small-note"><b class="sure ${p.sure}">${SURE[p.sure]}</b> ${esc(p.why)}</p>` : ""}
      ${swap ? `<p class="swap">In ${month()} you can do this instead: <button class="link" data-exp="${swap.id}">${esc(lower(swap.title))}</button>.</p>` : ""}
      ${openNow(p) ? `<h3>Who offers it</h3><ul class="offers">${alone ? `<li><span><strong>You can go on your own</strong>${alone.price ? `<small>${esc(alone.price)}</small>` : ""}</span><a href="${esc(alone.link)}" target="_blank" rel="noopener">Directions</a></li>` : ""}${people.slice(0, alone ? 1 : 2).map(o => `<li><span><strong>${esc(o.who)}</strong><small>${esc(o.price || "Ask for the price")}</small></span><a href="${esc(o.link)}"${o.link.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${o.link.startsWith("tel:") ? "Call" : "Open"}</a></li>`).join("")}</ul>` : ""}
      ${p.tip ? `<p class="small-note">${esc(p.tip)}</p>` : ""}${x ? `<button class="go second" data-exp="${x.id}">See the full page</button>` : ""}</div>` : ""}</li>`;
}

// What the visitor kept: which months work, who can do it in one trip, and a message to send
function mixRest(a, id) {
  const mine = kept(a), n = mine.length;
  if (!n) return `<section><h3>Your version</h3><p>You've left everything out. Tick at least one thing above.</p></section>`;
  const ok = YEAR.filter(m => mine.every(p => p.months.includes(m))), shut = mine.filter(p => !openNow(p));
  const all = a.whole && !leftOut.size; // the trip itself is already at the top of the page
  const groups = a.together.filter(t => !all || !t.self).map(t => ({ ...t, got: mine.filter(p => t.has.includes(p.i)), not: mine.filter(p => !t.has.includes(p.i)) }))
    .filter(t => t.got.length > 1 && (!state.month || t.months.includes(state.month))).sort((s, t) => t.got.length - s.got.length);
  const things = n === 1 ? "this" : n === 2 ? "both" : `all ${n}`;
  return `<section><h3>When you can do ${things}</h3>${ok.length ? bars(ok) : ""}<p>${!ok.length ? "No month works for all of these. Leave one out." : ok.length === 12 ? "All year." : `${span(ok)}.`}${state.month && shut.length ? ` In ${month()} you can't ${esc(andList(shut.map(p => lower(p.title)), "or"))}.` : ""}</p></section>
    ${n > 1 ? `<section><h3>${all ? "Similar trips" : "Do your version in one trip"}</h3>${groups.length ? `<ul class="options">${groups.map(t => `<li class="option"><p class="close ${t.not.length ? "similar" : "same"}">${t.not.length ? `${t.got.length} of your ${n}` : n === 2 ? "Has both" : `Has all ${n}`}</p><p class="name">${esc(t.who)}</p><p class="match ${t.self ? "" : "found"}">${t.self ? MATCH.self : MATCH.found}</p><p class="price">${esc(t.price)}</p>${t.not.length ? `<p>Without: ${esc(andList(t.not.map(p => lower(p.title))))}.</p>` : ""}<p>${esc(t.text)}</p><a class="go" href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.linkText)}</a></li>`).join("")}</ul>` : `<p>We haven't found ${all ? "another" : "a"} company that does these together${state.month ? " in " + month() : ""}. You can still arrange them one by one. Tap each one above to see who offers it.</p>`}</section>` : ""}
    <section class="ask"><h3>Ask for your version</h3><p>Send this to a company or a guide. You can change the text first.</p>
      <textarea id="mix-text" rows="${n + 8}" aria-label="Your message">${esc(mixText(mine, id))}</textarea><button class="go" data-copymix>Copy the message</button><p class="small" id="mix-said" role="status"></p></section>`;
}
const mixText = (mine, id) => `Hi, I saw this reel:\nhttps://www.instagram.com/reel/${id}/\n\nI'd like to do ${mine.length > 1 ? "these things" : "this"}${state.month ? " in " + month() : ""}:\n${mine.map(p => `- ${p.title} (${p.name})`).join("\n")}\n\nCan you arrange it? What would it cost, and which dates work?`;

// The trip as it is: can you do it, who runs it, and what's in it
function wholeTrip(a) {
  const t = a.together.find(t => t.self), others = a.together.filter(o => o !== t && o.months.includes(state.month)).map(o => o.who), open = !state.month || t.months.includes(state.month);
  const next = !open && LONG[[...YEAR.keys()].map(i => (state.month + i) % 12 + 1).find(m => t.months.includes(m)) - 1];
  const [kind, big, small] = open ? ["same", `Yes, you can do this trip${state.month ? " in " + month() : ""}`, state.month ? "" : `It runs in ${andList(t.months.map(m => LONG[m - 1]))}.`]
    : others.length ? ["similar", `Not this exact trip in ${month()}`, `But ${andList(others)} ${others.length > 1 ? "do" : "does"} something similar. The next month for this one is ${next}.`]
    : ["no", `Not in ${month()}`, `The next month it runs is ${next}. Some parts of it work in ${month()}, see below.`];
  return `<div class="answer ${kind}"><p><strong>${esc(big)}</strong></p>${small ? `<p>${esc(small)}</p>` : ""}</div>${saveBox()}
    <section><h3>The whole trip</h3><div class="option"><p class="name">${esc(t.who)}</p><p class="match">${MATCH.self}</p>
      <dl class="mini whole-facts"><div><dt>Price</dt><dd>${esc(t.price)}</dd></div><div><dt>Time</dt><dd>${esc(a.whole.days)}</dd></div><div><dt>Starts in</dt><dd>${esc(a.whole.start)}</dd></div><div><dt>Group</dt><dd>${esc(a.whole.group)}</dd></div></dl>
      <p>${esc(t.text)}</p><p class="incl">You'll ${esc(andList(a.items.map(p => lower(p.title))))}.</p><a class="go" href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.linkText)}</a></div></section>`;
}
const mixView = (a, id, head, reel) => `${head}<p>${esc(a.about)}</p></header>${a.whole ? wholeTrip(a) : saveBox()}${reel}
    <section><h3>${a.whole ? "Only want part of it?" : "What's in it"}</h3><p>Untick what you don't want. Tap one to see who offers it.<button class="link see-map all-map" data-map="all">See them on the map</button></p><ol class="items">${items(a)}</ol></section>
    <div id="mix-rest">${mixRest(a, id)}</div>
    <section><h3>Missing from this page</h3><p>${esc(a.rest)}</p></section>
    <p class="foot">Checked on 31 December 2026. We haven't contacted the companies. Prices and dates can change, so ask before you book flights.</p>`;
const refreshMix = () => { const el = $("#mix-rest"); if (el) el.innerHTML = mixRest(ANSWERS[state.answer], state.answer); growMix(); };
function growMix() { const t = $("#mix-text") || $("#ask-text"); if (t) t.style.height = t.scrollHeight + 4 + "px"; }
function wantPiece(box) {
  const i = +box.dataset.want; box.checked ? leftOut.delete(i) : leftOut.add(i);
  box.closest(".piece").classList.toggle("out", !box.checked); keepParts(); refreshMix(); paintMap();
}
async function copyMix() {
  const t = $("#mix-text"); let ok = true;
  try { await navigator.clipboard.writeText(t.value); } catch { t.select(); ok = false; }
  $("#mix-said").textContent = ok ? "Copied." : "We couldn't copy it. The text is selected, so copy it yourself.";
}
