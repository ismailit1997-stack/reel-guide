// "My trip": pages the visitor saved, at #my-trip. The list stays in their own browser, no account needed.
// Each page is saved by the name in its link: "eagle-hunt", "jeti-oguz-ride.river", "place-kel-suu", "dastorkon", "reel-...", "trip-...", "guide-...".
// A whole trip also keeps the parts they left out: "reel-...~1~3". A link to #plan-... carries the whole list, to send to somebody.
const store = {
  get() { try { const l = JSON.parse(localStorage.getItem("my-trip")); return Array.isArray(l) ? l.filter(s => typeof s?.k === "string") : []; } catch { return []; } },
  set(l) { try { localStorage.setItem("my-trip", JSON.stringify(l)); return true; } catch { return false; } }
};
const plain = k => k.split("~")[0];
const isSaved = k => store.get().some(s => plain(s.k) === plain(k));
const fromGuide = k => /^(trip|guide)-/.test(k);
// What we need to show a saved page in the list and on the map. null when the page is gone
function lookUp({ k, card }) {
  if (fromGuide(k)) return card && Array.isArray(card.months) ? { k, title: String(card.title), name: String(card.name), months: YEAR.filter(m => card.months.includes(m)), ...(typeof card.lat === "number" && typeof card.lon === "number" ? { lat: card.lat, lon: card.lon } : {}) } : null;
  const w = k.startsWith("watch-") && WATCH.find(r => r.id === k.slice(6)); if (w) { const p = whereOf(w); return { k, title: w.title, name: p.none ? "A reel, place unknown" : `A reel from ${p.name}`, pin: p.name, months: monthsOf(w), img: w.id, ...(p.none ? {} : { lat: p.lat, lon: p.lon }) }; }
  const r = k.startsWith("ride-") && rideOn(k.slice(5)) && RIDES[k.slice(5)]; if (r) return { k, title: r.name, name: r.kind, pin: WHERE[r.place].name, months: r.months, img: r.img, lat: r.lat, lon: r.lon };
  const g = k.startsWith("sight-") && sightOn(k.slice(6)) && SIGHTS[k.slice(6)]; if (g) return { k, title: g.name, name: g.kind, pin: g.name, months: YEAR, img: g.img, lat: g.lat, lon: g.lon };
  if (k.startsWith("place-")) { const id = k.slice(6), w = WHERE[id]; return spotOn(id) ? { k, title: w.name, name: "A place", months: spotMonths(id), img: INFO[id].pic.id, lat: w.lat, lon: w.lon } : null; }
  const f = FOOD.find(f => f.id === k); if (f) return { k, title: f.title, name: `${f.name}, ${TOWNS[f.place]}`, pin: f.name, months: YEAR, lat: f.lat, lon: f.lon, img: f.video.id, note: "Open " + f.hours };
  if (k.startsWith("reel-")) {
    const [id, ...out] = k.slice(5).split("~"), a = Object.hasOwn(ANSWERS, id) && ANSWERS[id]; if (!a?.items) return null;
    const mine = a.items.filter((p, i) => !out.includes(String(i))), self = a.together?.find(t => t.self), p = mine.find(p => "lat" in p); if (!p) return null;
    return { k, title: a.title, name: out.length ? `${mine.length} of ${a.items.length} parts` : a.whole ? `${a.whole.days}, from ${a.whole.start}` : `${mine.length} parts`, pin: a.title, months: !out.length && self ? self.months : YEAR.filter(m => mine.every(q => q.months.includes(m))), lat: p.lat, lon: p.lon };
  }
  const [id, v] = k.split("."), x = EXPERIENCES.find(x => x.id === id); if (!x) return null;
  const ver = x.versions && (x.versions.find(o => o.icon === v) || x.versions[0]), spot = ver?.spot || x.spot || placeOf(x);
  return { k, title: x.title, name: ver ? ver.label : placeOf(x).name, pin: placeOf(x).name, months: x.months, lat: spot.lat, lon: spot.lon };
}
const planItems = () => (state.mine === "sent" ? state.plan : store.get()).map(lookUp).filter(Boolean);

/* The button on every page */
function pageKey() { // the page that is open now
  if (state.ride) return "ride-" + state.ride;
  if (state.sight) return "sight-" + state.sight;
  if (state.place) return "place-" + state.place;
  const x = current(); if (x) return expHash(x);
  if (state.answer) return "reel-" + [state.answer, ...(ANSWERS[state.answer].kind === "mix" ? [...leftOut].sort() : [])].join("~");
  if (state.food) return state.food;
  return state.example && ex.mode === "link" ? pageName() : null;
}
const saveInside = (k, note = "") => { const on = isSaved(k), n = store.get().length; return `<button class="save" data-save aria-pressed="${on}">${on ? "Saved" : "Save to my trip"}</button>${n ? `<button class="link" data-mytrip>See my trip (${n})</button>` : ""}<span class="small" role="status">${note}</span>`; };
const saveBox = () => { const k = pageKey(); return k ? `<div class="save-box">${saveInside(k)}</div>` : ""; };
function saveNow() {
  const k = pageKey(), list = store.get(), at = route.points[0];
  const next = isSaved(k) ? list.filter(s => plain(s.k) !== plain(k)) : [...list, { k, ...(fromGuide(k) ? { card: { title: custom() ? MINE.title || "A guide's trip" : "Ride up to the Kok-Jaiyk valley", name: MINE.who ? "With " + MINE.who : "From a guide", months: MINE.months, lat: at?.[0], lon: at?.[1] } } : {}) }];
  $(".save-box").innerHTML = saveInside(k, store.set(next) ? "" : "Your browser didn't let us save it."); $(".save").focus();
}
function keepParts() { // the visitor changed the parts of a trip they had saved
  const k = pageKey(); if (isSaved(k)) store.set(store.get().map(s => plain(s.k) === plain(k) ? { ...s, k } : s));
}

/* The page */
const during = ms => (span(ms).includes(" to ") ? "from " : "in ") + span(ms); // "from May to Sep"
function planVerdict(list) {
  const dated = list.filter(p => p.months.length), n = dated.length, on = m => dated.filter(p => p.months.includes(m)), all = YEAR.filter(m => on(m).length === n), it = n === 1 ? "It" : "Everything";
  if (!n) return ["similar", "Ask the guide when it runs", ""];
  if (state.month) {
    const yes = on(state.month), no = dated.filter(p => !yes.includes(p));
    if (!no.length) return ["same", `${it} works in ${month()}`, ""];
    const small = all.length ? `${it} works ${all.length === 12 ? "all year" : during(all)}.` : `No month works for everything.`;
    return yes.length ? ["similar", `${yes.length} of ${n} work in ${month()}`, small] : ["no", `${n === 1 ? "Not" : "Nothing here works"} in ${month()}`, small];
  }
  if (all.length) return ["same", `${it} works ${all.length === 12 ? "all year" : during(all)}`, "Choose a month to check your dates."];
  const most = Math.max(...YEAR.map(m => on(m).length)), best = YEAR.filter(m => on(m).length === most);
  const out = dated.filter(p => !best.some(m => p.months.includes(m)));
  if (out.length === n - most) return ["similar", "No month works for everything", `Leave out “${andList(out.map(p => esc(p.title)))}” and the rest works ${during(best)}.`];
  return ["similar", "No month works for everything", `The most you can do at once is ${most} of ${n}, ${during(best)}.`];
}
const planRow = (p, i, sent) => { const open = !state.month || p.months.includes(state.month);
  // A saved reel starts playing when you tap it, so its picture is wide enough for YouTube's rule (at least 120 x 70)
  return `<li><button class="row" data-go="${esc(p.k)}">${p.img ? `<i class="thumb eat${p.k.startsWith("watch-") ? " plays" : ""}" aria-hidden="true"><img src="https://i.ytimg.com/vi/${p.img}/mq2.jpg" alt="" loading="lazy" onerror="this.remove()"></i>` : "lat" in p ? thumb(p) : ""}<span class="row-text"><strong>${i + 1}. ${esc(p.title)}</strong><span>${esc(p.name)}</span><em class="${!state.month ? "" : open ? "now" : "shut"}">${!p.months.length ? "Ask when it runs" : open ? p.note || span(p.months) : `Not in ${month()}, ${span(p.months)}`}</em></span></button>${sent ? "" : `<button class="link drop" data-drop="${esc(p.k)}" aria-label="Remove ${esc(p.title)}">Remove</button>`}</li>`; };
function planView() {
  const sent = state.mine === "sent", list = planItems(), top = `<div class="bar-top"><button class="back" data-back>${backName()}</button>${list.length ? whenBox() : ""}</div>`;
  if (!list.length) return `${top}<header class="place"><h1>${sent ? "This trip is empty" : "My trip"}</h1><p>${sent ? "The link doesn't have anything in it that we know. Ask them to send it again." : "Nothing saved yet. Open something you'd like to do and tap “Save to my trip”."}</p></header>${sent ? "" : tryMore()}`;
  const [kind, big, small] = planVerdict(list), dated = list.filter(p => p.months.length), all = YEAR.filter(m => dated.every(p => p.months.includes(m)));
  const asks = list.some(p => fromGuide(p.k)), fresh = list.filter(p => !isSaved(p.k)).length;
  return `${top}<header class="place"><p class="where">${list.length} ${list.length === 1 ? "thing" : "things"} saved<button class="link see-map" data-map>See on the map</button></p><h1>${sent ? "A trip somebody sent you" : "My trip"}</h1></header>
    <div class="answer ${kind}"><p><strong>${big}</strong></p>${small ? `<p>${small}</p>` : ""}</div>
    ${sent ? `<div class="save-box">${fresh ? `<button class="save" data-saveall>Save ${fresh === list.length ? "it all" : `the other ${fresh}`} to my trip</button>` : `<button class="link" data-mytrip>You have all of it in your trip</button>`}</div>` : ""}
    ${newsBox("trip")}
    <section><h3>What's in it</h3><ul class="plan">${list.map((p, i) => planRow(p, i, sent)).join("")}</ul></section>
    ${dated.length > 1 && all.length ? `<section><h3>When everything works</h3>${bars(all)}<p>${all.length === 12 ? "All year." : span(all) + "."}</p></section>` : ""}
    ${sent ? "" : `<section class="next"><h3>Send it, or open it on another phone or computer</h3><p>Your trip is only saved in this browser. The link has the whole list in it.</p><button class="go" data-copy="plan">Copy the link to my trip</button><p class="small" id="copy-said" role="status"></p>${asks ? `<p class="small-note">Trips that guides made themselves aren't in the link.</p>` : ""}</section>`}`;
}
const planLink = () => `${LIVE}#plan-${store.get().map(s => s.k).filter(k => !fromGuide(k) && lookUp({ k })).join(",")}`;
function openPlan(hash) {
  const sent = hash?.startsWith("plan-"); let keys = [];
  if (sent) { try { hash = decodeURIComponent(hash); } catch {} keys = [...new Map(hash.slice(5).split(",").slice(0, 60).filter(k => !fromGuide(k)).map(k => [plain(k), { k }])).values()]; }
  Object.assign(state, { exp: null, answer: null, pick: null, reel: null, pasted: null, unknown: null, error: "", link: "", moment: null, example: false, food: null, from: null, asked: null, back: null, mine: sent ? "sent" : "own", plan: keys });
  setHash(sent ? hash : "my-trip"); paint(); $("#panel").scrollTop = 0; $("#panel").focus({ preventScroll: true }); if (map) fit(); if (phone.matches) scrollTo(0, 0);
}
function goSaved(k) {
  state.back = state.mine === "sent" ? pageName() : "my-trip";
  if (k.startsWith("reel-")) { const [id, ...out] = k.slice(5).split("~"); leftOut.clear(); out.forEach(i => leftOut.add(+i)); return openAnswer(id); }
  setHash(k); openHash();
}
// Returns true when the click belonged to saving
function saveClick(d) {
  if ("save" in d) return saveNow(), true;
  if ("mytrip" in d) return openPlan(), true;
  if (d.plan) return openPlan(d.plan), true;
  if (d.go) return goSaved(d.go), true;
  if (d.drop) { store.set(store.get().filter(s => s.k !== d.drop)); paint(); if (map) fit(); $("#panel").focus({ preventScroll: true }); return true; }
  if ("saveall" in d) { store.set([...store.get(), ...state.plan.filter(s => lookUp(s) && !isSaved(s.k))]); return openPlan(), true; }
}
const tripLink = () => { const n = planItems().length; return n ? `<button class="row full-link to-plan" data-mytrip><span class="row-text"><strong>My trip</strong><span>${n} saved. See which months work for all of it.</span></span></button>` : ""; };
