// Trips that guides send to the site. They go to a private Google Sheet (collect/script.gs) and only show here once approved.
// SEND_TO is the address of that script. While it's empty, nothing is sent and nothing is loaded.
const SEND_TO = "";
const online = () => !!SEND_TO && !SHARED;
const guideTrips = [];
const sent = {
  get() { try { return JSON.parse(localStorage.getItem("original-guide-sent")); } catch { return null; } },
  set(o) { try { o ? localStorage.setItem("original-guide-sent", JSON.stringify(o)) : localStorage.removeItem("original-guide-sent"); } catch {} }
};
const post = body => fetch(SEND_TO, { method: "POST", body: JSON.stringify(body) }); // plain text, so the browser doesn't ask first
const sendReel = (url, note) => { if (online()) post(note === undefined ? { url } : { url, note, again: false }).catch(() => {}); };

/* The guide's side */
const sendSection = () => { const s = sent.get(); return `<h3>9. Put it on the site</h3><p>Send your trip to us. We watch the video and read your page first. Then it shows on the map for everyone.</p>
  ${s ? `<p class="small">You sent this trip on ${esc(s.on)}. Changed something? Send it again. The old version stays up until we've looked at the new one.</p>` : ""}
  <label class="check"><input type="checkbox" id="send-ok"><span>I filmed the video, or I'm allowed to use it. My name, my contact and the route can be shown to everyone.</span></label>
  <button type="button" class="go" data-keep="send">${s ? "Send it again" : "Send to the site"}</button><div id="send-note" role="status"></div>`; };
const saySend = (html, bad) => { const el = $("#send-note"); if (el) el.innerHTML = `<p class="${bad ? "paste-error" : "small"}">${html}</p>`; };
function missing() {
  const m = [!custom() && "your own video", !MINE.title && "the name of the trip", !MINE.place && "where it is", !MINE.parts.some(p => p.at) && (route.loose || route === BASE) && "at least one place on the map", !MINE.months.length && "the months", !MINE.who && "your name", !MINE.contact && "how travelers reach you"].filter(Boolean);
  return m.length > 1 ? m.slice(0, -1).join(", ") + " and " + m.at(-1) : m[0];
}
async function sendTrip() {
  if (SHARED) return saySend(`You can't send from this copy of the page. <a href="${LIVE}#add-trip" target="_blank" rel="noopener">Open the full page</a> and send it there.`, true);
  const gaps = missing(); if (gaps) return saySend(`Still missing: ${gaps}.`, true);
  if (!$("#send-ok").checked) return saySend("Tick the box first, so we know we can show it.", true);
  if (!SEND_TO) return saySend("Sending isn't turned on yet. Use “Get the link” for now.", true);
  const b = $("[data-keep=send]"), s = sent.get(); b.disabled = true; saySend("Sending.");
  let trip = packPage(); if (JSON.stringify(trip).length > 40000) trip = packPage(true);
  delete trip.name; // the name of the file the guide picked
  let r; try { r = await (await post({ trip, id: s?.id, key: s?.key })).json(); } catch {}
  b.disabled = false;
  if (!r?.ok) return saySend(r?.why === "limit" ? "We can't take more trips today. Try again tomorrow. Your trip is still saved in this browser." : "It didn't go through. Check your connection and try again. Your trip is still saved in this browser.", true);
  sent.set({ id: r.id, key: r.key, on: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" }) });
  b.textContent = "Send it again"; saySend(`Sent. We'll look at it before it goes on the map.`);
}

/* The traveler's side */
const goodCard = t => t && /^\w{8,40}$/.test(t.id) && Array.isArray(t.months) && typeof t.lat === "number" && typeof t.lon === "number" && inKyrgyzstan([t.lat, t.lon]);
const wantedTrip = t => !state.tag && state.text.toLowerCase().split(/\s+/).every(w => [t.title, t.place, t.who].join(" ").toLowerCase().includes(w));
const nearPlace = (p, t) => metres([p.lat, p.lon], [t.lat, t.lon]) < 25000;
const tripOpen = t => !state.month || t.months.includes(state.month);
const tripRow = t => `<li><button class="row" data-trip="${t.id}">${thumb(t)}<span class="row-text"><strong>${esc(t.title)}</strong><span>${esc(t.place)}, with ${esc(t.who)}</span><em class="${state.month && tripOpen(t) ? "now" : ""}">${span(t.months)}</em></span></button></li>`;
function tripList() {
  const list = guideTrips.filter(wantedTrip).sort((a, b) => tripOpen(b) - tripOpen(a)); if (!list.length) return "";
  return `<h2>Trips from guides <span>${list.length}</span></h2><ul>${list.map(tripRow).join("")}</ul>`;
}
// On the page of an activity: trips that guides added close to it
const nearGuides = p => { const list = guideTrips.filter(t => nearPlace(p, t)).sort((a, b) => tripOpen(b) - tripOpen(a)); return list.length ? `<p class="also">Guides close by, with their own videos</p><ul>${list.map(tripRow).join("")}</ul>` : ""; };
let tripPins = [];
function paintTrips() { tripPins.forEach(({ t, m }) => m.getElement()?.classList.toggle("off", !(wantedTrip(t) && tripOpen(t)))); }
async function loadTrips() {
  if (!online()) return;
  let list; try { list = (await (await fetch(SEND_TO + "?trips=1")).json()).trips; } catch { return; } // the rest of the page works without them
  guideTrips.push(...(Array.isArray(list) ? list : []).filter(goodCard).map(t => ({ ...t, months: YEAR.filter(m => t.months.includes(m)), title: String(t.title), place: String(t.place), who: String(t.who) })));
  if (map) tripPins = guideTrips.map(t => {
    const m = L.marker([t.lat, t.lon], { alt: t.title, icon: L.divIcon({ className: `pin trip${PLACES.some(p => nearPlace(p, t)) ? " near" : ""}`, iconSize: [24, 24], html: "<span></span>" }), zIndexOffset: -200 }).addTo(map);
    m.bindTooltip(esc(t.title), { direction: "top", className: "pin-label", offset: [0, -12] });
    m.on("click", () => { if (!phone.matches) return openTrip(t.id); $("#sheet").innerHTML = `<h2>From a guide</h2><ul>${tripRow(t)}</ul><button class="link close-sheet" data-close>Close</button>`; });
    return { t, m };
  });
  const by = $("#near-guides"); if (by) by.innerHTML = nearGuides(placeOf(current()));
  if ($("#list")) $("#list").innerHTML = listItems(); if (map) paintTrips();
}
async function openTrip(id) {
  const hash = "trip-" + id; setHash(hash);
  const stop = text => { state.opening = null; state.view = "list"; setHash("things"); goHome(); state.error = text; paint(); };
  if (!online()) return stop("Trips from guides can't be opened here yet.");
  Object.assign(state, { example: false, food: null, exp: null, answer: null, mine: null, opening: id }); paint();
  let r; try { r = await (await fetch(SEND_TO + "?trip=" + encodeURIComponent(id))).json(); } catch {}
  if (pageName() !== hash) return; // they went somewhere else while it loaded
  if (!r) return stop("The trip didn't load. Check your connection and try again.");
  if (!r.ok) return stop("This trip isn't on the site.");
  state.opening = null; openGuide("link", r.trip, hash, r.status);
}
