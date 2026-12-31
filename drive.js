// Planning a drive between any two places (#drive). Drawn in #front, like the front page. The roads are in drive-routes.js, the videos and photos of the stops in drive-pics.js.
// The whole plan is in the address: #drive-<from>.<to>[.south or .north]~<stop>~<stop>, so a copied link opens the same drive.
//   stay: minutes at the stop, our own estimate. place: a place of ours, then the text and the reels come from there. months: when it makes sense, left out = we don't know
//   from: the pages we read for this stop, on 31 December 2026
const STOPS = {
  navekat: { name: "Navekat", stay: 30, text: "What's left of a Silk Road city from the 6th to the 12th century, by the village of Krasnaya Rechka.", note: "We don't know the opening hours or the price.", from: [["Wikipedia", "https://en.wikipedia.org/wiki/Navekat"]] },
  suyab: { name: "Suyab (Ak-Beshim)", stay: 30, text: "Ruins of a Silk Road city from the 5th to the 11th century, on the UNESCO list.", note: "We don't know the opening hours or the price.", from: [["Wikipedia", "https://en.wikipedia.org/wiki/Suyab"]] },
  burana: { place: "burana", stay: 60 },
  konorchek: { name: "Konorchek canyon", stay: 150, text: "Red rock canyon in the Boom gorge. Park near the Red Bridge and walk about 45 minutes in.", note: "Free. No toilets, so bring water and food. Watch out for snakes.", from: [["Megan Starr", "https://www.meganstarr.com/konorchek-canyon-red-bridge-kyrgyzstan/"]] },
  "kok-moynok": { name: "Kok-Moynok canyon", stay: 60, text: "Canyon across the river, with a walk of 20 to 30 minutes each way.", note: "The dirt road along it is slow. Guides describe the turn-off differently, so ask on the spot.", from: [["Central Asia Guide", "https://central-asia.guide/?p=29502"], ["Trip to Kyrgyzstan", "https://triptokyrgyzstan.com/en/destinations/places/kok-moinok-canyons"]] },
  petroglyphs: { name: "Cholpon-Ata petroglyphs", stay: 60, text: "A field of boulders with hunting scenes and other pictures carved into them, some from the Bronze Age.", note: "About 80 som, though one page says 200. Most pages say open from 8:00 to 20:00. There's little shade.", from: [["Global Sight Seekers", "https://globalsightseekers.com/destinations/asia/kyrgyzstan/the-petroglyphs-of-cholpon-ata/"], ["Eurasia Travel", "https://eurasia.travel/kyrgyzstan/museums/petroglyph-museum-cholpon-ata/"]] },
  "rukh-ordo": { name: "Rukh Ordo", stay: 90, text: "A cultural park by the lake, with galleries, chapels and a sculpture garden.", note: "There's an entry fee, but we don't know how much.", from: [["Visit Kyrgyzstan", "https://www.visitkyrgyzstan.org/destinations/cholpon-ata/"]] },
  grigorievka: { name: "Grigorievka gorge", stay: 120, text: "A mountain valley with a river, up from the north shore.", note: "Our driving time ends where the gorge starts. After that it's a dirt road, and a 4x4 is better.", from: [["Eurasia Travel", "https://eurasia.travel/kyrgyzstan/cholpon-ata/grigorievka-gorge/"]] },
  przhevalsky: { name: "Przhevalsky museum", stay: 60, text: "About the explorer who gave his name to the wild horse. In the garden is a bronze eagle from 1893.", note: "Usually 9:00 to 17:00. The prices we found are old.", from: [["Wikipedia", "https://en.wikipedia.org/wiki/Przhevalsky_Museum"], ["Visit Karakol", "https://visitkarakol.com/prjevalskimuseum"]] },
  "ak-say": { place: "ak-say", stay: 120, note: "The road data ends about 4 km before the canyons, so it takes longer than we show." },
  bokonbayevo: { place: "bokonbayevo", stay: 120 },
  manjyly: { name: "Manjyly-Ata", stay: 60, text: "A valley with springs that people visit as a holy place, on a short dirt road off the main road.", note: "Go early: the first light brings out the colours of the hills.", from: [["Lonely Planet", "https://www.lonelyplanet.com/points-of-interest/manjyly-ata/1571484"], ["Central Asia Guide", "https://central-asia.guide/kyrgyzstan/destinations-kg/issyk-kul/manjyly-ata"]] },
  skazka: { place: "skazka", stay: 90 },
  barskoon: { name: "Barskoon waterfalls", stay: 90, months: [6,7,8,9], text: "A 24 m waterfall in a mountain gorge, 15 to 20 minutes on foot from the parking place.", note: "Free. Bring cash for snacks or parking. The map data shows roadworks in the gorge.", from: [["Asia Mix Travel", "https://asiamixtravel.com/blog/barskoon-gorge"], ["DocTour", "https://doctourkyrgyz.com/kyrgyzstan-sights/barskoon-gorge/"]] },
  "jeti-oguz": { place: "jeti-oguz", stay: 60 },
  kochkor: { name: "Kochkor", stay: 60, text: "A village where women make felt carpets and show you how it's done.", note: "The workshops are free, or you leave a tip. On Saturday there's an animal market from about 7:00 to 10:00.", from: [["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-kochkor/"]] },
  dolon: { name: "Dolon pass", stay: 15, text: "The highest point on the way to Naryn, at 3,038 m.", note: "It can be icy in winter.", from: [["OpenStreetMap", "https://www.openstreetmap.org/#map=13/41.8402/75.7416"]] },
  naryn: { name: "Naryn", stay: 60, text: "The biggest town in these mountains, on the Naryn river, with a small history museum.", note: "Get petrol, cash and food here. Sources disagree on which days the museum is open.", from: [["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-naryn/"]] },
  "koshoy-korgon": { name: "Koshoy Korgon", stay: 45, text: "The walls of an old fortress near At-Bashy. You can walk among them freely.", note: "There's a small museum next to it, but it may be shut.", from: [["Journal of Nomads", "https://www.journalofnomads.com/tash-rabat-caravanserai-kyrgyzstan/"], ["Eurasia Travel", "https://eurasia.travel/kyrgyzstan/naryn/koshoy-korgon-fortress/"]] },
  "too-ashuu": { name: "Too-Ashuu pass", stay: 20, text: "Sharp bends, snowy peaks and a tunnel at the top. Behind it you look out over the Suusamyr valley.", note: "It's cold up here, even in summer.", from: [["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-too-ashuu-pass/"]] },
  suusamyr: { name: "Suusamyr valley", stay: 45, months: [6,7,8,9], text: "A wide, high valley. In summer families sell kymyz, which is sour horse milk, and bread from yurts beside the road.", note: "The yurts are only there in summer.", from: [["Kabar", "https://en.kabar.kg/news/kyrgyzstans-suusamyr-and-chychkan-best-spot-in-summer/"]] },
  chychkan: { name: "Chychkan gorge", stay: 45, text: "A gorge of about 50 km on the way down to Toktogul. People stop here for trout and honey.", note: "You can also sleep here, for about 2,500 to 10,000 som a room.", from: [["Nomad's Land", "https://nomadsland.travel/en/before-you-go/kyrgyzstan/sights/chychkan-gorge"], ["Kabar", "https://en.kabar.kg/news/kyrgyzstans-suusamyr-and-chychkan-best-spot-in-summer/"]] },
  toktogul: { name: "Toktogul reservoir", stay: 45, text: "The road follows the shore of this big lake, between bare hills.", note: "People swim here from June to August. Guards may stop you from taking pictures of the dam.", from: [["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-toktogul/"]] },
  arslanbob: { place: "arslanbob", stay: 180 },
  uzgen: { name: "Uzgen", stay: 90, text: "An old town with a 27.5 m minaret and three mausoleums.", note: "There's a small entry fee. The bazaar is busiest on Sunday.", from: [["Eurasia Travel", "https://eurasia.travel/kyrgyzstan/uzgen/minaret/"], ["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-osh/"]] },
  bishkek: { place: "bishkek", stay: 180 }, "ala-archa": { place: "ala-archa", stay: 240 }, karakol: { place: "karakol", stay: 120 }, "karakol-ski": { place: "karakol-ski", stay: 240 }, "song-kul": { place: "song-kul", stay: 240 }, "tash-rabat": { place: "tash-rabat", stay: 90 }, osh: { place: "osh", stay: 90 },
  "issyk-ata": { name: "Issyk-Ata", stay: 180, text: "A mountain gorge with hot springs, an old Soviet health resort and a Buddha carved into a rock. A small waterfall is about 2 km further.", note: "The price we found for the pool, about 200 som, is from 2020.", from: [["Central Asia Guide", "https://central-asia.guide/?p=1169"]] },
  "orto-tokoy": { name: "Orto-Tokoy reservoir", stay: 20, text: "A long lake behind a dam. The water goes from blue to green, between bare brown mountains.", note: "It's on the old road between Balykchy and Kochkor.", from: [["Central Asia Live", "https://central-asia.live/en/places/orto-tokoy-water-reservoir"]] },
  jyrgalan: { name: "Jyrgalan", stay: 180, text: "A quiet village at the end of a valley. People come to walk in summer and for the snow in winter.", note: "A bed with breakfast and dinner is about 2,300 som.", from: [["Beyond Wild Places", "https://beyondwildplaces.com/guide-to-jyrgalan-near-karakol/"]] },
  "manas-ordo": { name: "Manas Ordo", stay: 90, text: "A park around a mausoleum from 1334. Kyrgyz people say it belongs to Manas, the hero of their big epic.", note: "It was rebuilt in 2026. We don't know the price or the opening hours.", from: [["Central Asia Guide", "https://central-asia.guide/?p=1766"], ["24.kg", "https://24.kg/en/article/large-scale-reconstruction-of-manas-ordo-complex-completed-in-talas"]] },
  taldyk: { name: "Taldyk pass", stay: 20, text: "Fourteen sharp bends up to 3,615 m, on the road to the Pamir mountains.", note: "One of the more dangerous passes in winter.", from: [["Dangerous Roads", "https://dangerousroads.org/asia/kyrgyzstan/3222-taldyk-pass.html"]] },
  "sary-tash": { name: "Sary-Tash", stay: 30, text: "A small village at about 3,170 m where the roads to China and Tajikistan split.", note: "There are a few simple guesthouses.", from: [["OpenStreetMap", "https://www.openstreetmap.org/#map=13/39.7282/73.2489"]] },
  "tulpar-kul": { name: "Tulpar-Kul", stay: 180, months: [6,7,8,9], text: "Small lakes at about 3,500 m with yurt camps, right in front of Lenin Peak.", note: "Free. A yurt with three meals is about 2,000 to 4,000 som. Go early, before the wind.", from: [["Central Asia Guide", "https://central-asia.guide/?p=1479"], ["Take Your Backpack", "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-sary-mogol/"], ["Beyond Wild Places", "https://beyondwildplaces.com/guide-to-hiking-to-travellers-pass-from-tulpar-lake/"]] }
};
// Places you can start and end, next to the stops above
const DRIVE_TOWNS = { "manas-airport": "Manas airport", kant: "Kant", tokmok: "Tokmok", kemin: "Kemin", "kara-balta": "Kara-Balta", balykchy: "Balykchy", "cholpon-ata": "Cholpon-Ata", ananyevo: "Ananyevo", tamga: "Tamga", chaek: "Chaek", "at-bashy": "At-Bashy", "kel-suu": "Kel-Suu", talas: "Talas", "toktogul-town": "Toktogul", "kara-kul": "Kara-Kul", "tash-komur": "Tash-Komur", "bazar-korgon": "Bazar-Korgon", "jalal-abad": "Jalal-Abad", "osh-city": "Osh", "osh-airport": "Osh airport", gulcho: "Gulcha", "sary-mogol": "Sary-Mogol", nookat: "Nookat", "kyzyl-kiya": "Kyzyl-Kiya", batken: "Batken" };
const DRIVE_AREAS = {
  "Bishkek and around": ["bishkek", "manas-airport", "ala-archa", "burana", "issyk-ata", "kant", "kara-balta", "kemin", "navekat", "suyab", "tokmok"],
  "Issyk-Kul": ["karakol", "cholpon-ata", "bokonbayevo", "balykchy", "ak-say", "ananyevo", "barskoon", "petroglyphs", "skazka", "grigorievka", "jeti-oguz", "jyrgalan", "karakol-ski", "manjyly", "przhevalsky", "rukh-ordo", "tamga"],
  "Naryn and Song-Kul": ["naryn", "song-kul", "kochkor", "tash-rabat", "at-bashy", "chaek", "dolon", "kel-suu", "kok-moynok", "konorchek", "koshoy-korgon", "orto-tokoy"],
  "Talas and Toktogul": ["talas", "toktogul-town", "chychkan", "kara-kul", "manas-ordo", "suusamyr", "tash-komur", "too-ashuu", "toktogul"],
  "Osh and the south": ["osh-city", "osh-airport", "arslanbob", "jalal-abad", "uzgen", "bazar-korgon", "batken", "gulcho", "kyzyl-kiya", "nookat", "sary-mogol", "sary-tash", "osh", "taldyk", "tulpar-kul"]
};
const SLEEP = ["bishkek", "karakol", "cholpon-ata", "bokonbayevo", "kochkor", "naryn", "talas", "toktogul-town", "jalal-abad", "osh-city", "sary-tash"]; // towns where it's easy to find a bed
const NEAR = 60; // minutes of extra driving. More than that goes in the list "Further from the road"
const HOLD_AT = { "cholpon-ata": 1, "skazka/0": 1, toktogul: 1, "uzgen/0": 1, chaek: 1, nookat: 1, OJ: "otmok" }; // points that keep Google Maps on our road when no stop near them is picked. A name = only on that road
const drive = { from: "bishkek", to: "karakol", side: "south", stops: [], map: null, pins: {}, way: null };
const placeName = id => { const k = id.split("/")[0]; return STOPS[k] ? STOPS[k].name || WHERE[STOPS[k].place].name : DRIVE_TOWNS[k] || ""; };
const canDrive = id => Object.hasOwn(ROADNET.places, id);
const inDrive = id => drive.stops.includes(id);
const hours = min => { const m = Math.round(min / 10) * 10, h = Math.floor(m / 60), r = m % 60; return [h && `${h} h`, (r || !h) && `${r} min`].filter(Boolean).join(" "); };

// The shortest way in time from one place to all the others. not: a shore we don't want to follow
const LINKS = {}; ROADNET.edges.forEach(e => { (LINKS[e.a] ??= []).push([e.b, e]); (LINKS[e.b] ??= []).push([e.a, e]); });
const walks = {};
function walk(from, not = "") {
  const key = from + "|" + not; if (walks[key]) return walks[key];
  const at = { [from]: { min: 0, km: 0 } }, open = new Set([from]);
  while (open.size) {
    let u = null; for (const k of open) if (u === null || at[k].min < at[u].min) u = k; open.delete(u);
    for (const [v, e] of LINKS[u]) { if (e.tag === not) continue; const min = at[u].min + e.min; if (!at[v] || min < at[v].min) { at[v] = { min, km: at[u].km + e.km, prev: u, e }; open.add(v); } }
  }
  return walks[key] = at;
}
function leg(a, b, not) { const w = walk(a, not), l = []; for (let k = b; k !== a; k = w[k].prev) l.unshift({ e: w[k].e, back: w[k].e.a !== w[k].prev, to: k }); return l; }
function shores() { // both sides of the lake, when both make sense
  const n = walk(drive.from, "south")[drive.to], s = walk(drive.from, "north")[drive.to]; if (!n || !s || Math.max(n.min, s.min) > Math.min(n.min, s.min) * 1.35) return null;
  return leg(drive.from, drive.to, "south").some(x => x.e.tag === "north") && leg(drive.from, drive.to, "north").some(x => x.e.tag === "south") ? n.min < s.min ? ["north", "south"] : ["south", "north"] : null;
}
const notShore = () => { const s = shores(); if (!s) return ""; return (s.includes(drive.side) ? drive.side : s[0]) === "south" ? "north" : "south"; };
function plan() { // everything about this drive: the stops beside it, the ones you picked, the roads and the totals
  const not = notShore(), a = walk(drive.from, not), b = walk(drive.to, not), base = a[drive.to], far = Math.max(NEAR, Math.min(240, base.min * .7));
  const all = Object.keys(STOPS).filter(id => id !== drive.from && id !== drive.to && a[id] && b[id] && canDrive(id)).map(id => stopOf(id, { km: a[id].km, extraMin: Math.max(0, a[id].min + b[id].min - base.min), at: a[id].min - Math.max(0, a[id].min + b[id].min - base.min) / 2 }))
    .filter(s => inDrive(s.id) || s.extraMin <= far && s.extraMin < 2 * Math.min(a[s.id].min, b[s.id].min) + 1 || s.extraMin < NEAR).sort((x, y) => x.at - y.at);
  const on = all.filter(s => inDrive(s.id)), points = [drive.from, ...on.map(s => s.id), drive.to], legs = points.slice(1).flatMap((p, i) => leg(points[i], p, not)), nodes = [drive.from, ...legs.map(l => l.to)];
  return { all, on, legs, nodes, near: all.filter(s => s.extraMin < NEAR || inDrive(s.id)), more: all.filter(s => s.extraMin >= NEAR && !inDrive(s.id)), go: legs.reduce((n, l) => n + l.e.min, 0), km: legs.reduce((n, l) => n + l.e.km, 0), stay: on.reduce((n, s) => n + s.stay, 0), base, a, b, not };
}
const pointOf = id => ROADNET.places[id];
const stopOf = (id, r) => { const s = STOPS[id], p = s.place; return { id, lat: pointOf(id)[0], lon: pointOf(id)[1], ...(p ? { name: WHERE[p].name, text: INFO[p].what, note: INFO[p].glance.cost.replace(/\.?$/, "."), months: spotMonths(p) } : {}), ...s, ...r }; };
const lineOf = p => p.legs.flatMap(l => l.back ? [...l.e.line].reverse() : l.e.line);

const driveHash = () => `drive-${drive.from}.${drive.to}${notShore() ? notShore() === "north" ? ".south" : ".north" : ""}${plan().on.map(s => "~" + s.id).join("")}`;
function readDrive(h) { // false when it isn't the name of a drive
  if (h === "drive") return true; if (!h.startsWith("drive-")) return false;
  const [way, ...stops] = h.slice(6).split("~"), [from, to, side] = way.split("."); if (!canDrive(from) || !to || !canDrive(to) || from === to) return false;
  Object.assign(drive, { from, to, side: side || "", stops: stops.filter(id => Object.hasOwn(STOPS, id)) }); return true;
}
const MOST = 9; // Google Maps takes no more points between the start and the end
function driveMaps(p) { // Google Maps with the same stops. It picks its own road, so the points in HOLD_AT hold it on ours
  let km = 0; const on = p.on.map(s => ({ km: p.a[s.id].km, at: [s.lat, s.lon] })), keep = [], tags = new Set(p.legs.map(l => l.e.tag));
  p.legs.slice(0, -1).forEach(l => { km += l.e.km; const k = HOLD_AT[l.to]; if (k && (k === 1 || tags.has(k)) && !keep.some(x => x.id === l.to) && !on.some(s => Math.abs(s.km - p.a[l.to].km) < 40)) keep.push({ id: l.to, km: p.a[l.to].km, at: l.back ? l.e.line[0] : l.e.line.at(-1) }); });
  const pts = [...on.slice(0, MOST), ...keep.slice(0, Math.max(0, MOST - on.length))].sort((a, b) => a.km - b.km);
  return `https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${pointOf(drive.from).join()}&destination=${pointOf(drive.to).join()}${pts.length ? `&waypoints=${encodeURIComponent(pts.map(p => p.at.join()).join("|"))}` : ""}`;
}
// Roads that are normally closed or hard in some months. They count when the drive goes there
const SHUT = {
  "song-kul": [[10,11,12,1,2,3,4], "The pass to Song-Kul is normally closed from October to April."],
  "tash-rabat": [[11,12,1,2,3,4], "Tash-Rabat is hard to reach from November to April."],
  "kel-suu": [[10,11,12,1,2,3,4,5], "The road to Kel-Suu is normally closed or very hard from October to May."],
  "tulpar-kul": [[10,11,12,1,2,3,4,5], "The camps at Tulpar-Kul are only there from June to September."]
};
function driveWarn(p) {
  const out = [], all = p.go + p.stay, nights = Math.ceil(all / 600) - 1;
  for (const id in SHUT) if (p.nodes.includes(id) && SHUT[id][0].includes(state.month)) out.push(SHUT[id][1]);
  if (p.nodes.includes("tash-rabat")) out.push(WHERE["tash-rabat"].tip);
  if (p.nodes.includes("ala-archa")) out.push("Petrol cars can't drive into Ala-Archa. Leave the car at the gate, a free shuttle goes up.");
  if (p.nodes.includes("kel-suu")) out.push("You need a border permit and a 4x4 for Kel-Suu.");
  if (nights > 0) {
    const half = p.base.min / 2, beds = SLEEP.filter(id => id !== drive.from && id !== drive.to && p.a[id] && p.b[id] && p.a[id].min + p.b[id].min - p.base.min < 30 && p.a[id].min > 60 && p.b[id].min > 60).sort((x, y) => Math.abs(p.a[x].min - half) - Math.abs(p.a[y].min - half));
    out.push(`That's too long for one day. ${nights > 1 ? `Plan at least ${nights} nights on the way${beds.length ? `. ${placeName(beds[0])} is a good place for one of them` : ""}` : beds.length ? `Plan a night on the way, for example in ${placeName(beds[0])}` : "Leave a stop out"}.`);
  }
  const n = p.on.length; if (n > MOST) out.push(`Google Maps only takes the first ${MOST} stops.`); else if (n > 3 && phone.matches) out.push("On a phone, Google Maps may only take the first three stops.");
  return out.map(t => `<p class="heads">${esc(t)}</p>`).join("");
}
function driveSum(p) {
  return `<dl><div><dt>Driving</dt><dd>${hours(p.go)}</dd></div><div><dt>At the stops</dt><dd>${p.on.length ? hours(p.stay) : "No stops"}</dd></div><div><dt>Together</dt><dd>${hours(p.go + p.stay)}</dd></div><div><dt>Distance</dt><dd>${Math.round(p.km / 5) * 5 || Math.round(p.km)} km</dd></div></dl>
    ${driveWarn(p)}
    <div class="drive-do"><a class="go" href="${esc(driveMaps(p))}" target="_blank" rel="noopener">Open in Google Maps</a><button class="go second" data-drivecopy>Copy the link to this drive</button></div>`;
}

// The pictures of a stop: first the photo that shows best what it is, then our own reels, then other videos and photos
function looks(id) {
  const s = STOPS[id] || (WHERE[id] ? { place: id } : {}), own = s.place ? upright(s.place).slice(0, 3).map(r => ({ id: r.id, short: !r.wide, title: r.title, by: r.by || r.at, link: channel(r), img: poster(r) })) : [], more = STOP_PICS[id] || {};
  const big = s.place ? [s.place, s.place + "-2"].filter(k => PHOTOS[k]).map(k => { const p = PHOTOS[k]; return { img: p.src(500), big: p.src(1280), page: photoPage(p), by: p.by, lic: p.lic, title: WHERE[s.place].name }; }) : [];
  const photos = (more.photos || []).map(p => ({ ...p, img: p.src }));
  return [...big, ...photos.filter(p => p.front), ...own, ...(more.videos || []).map(v => ({ ...v, img: `https://i.ytimg.com/vi/${v.id}/${v.still || "hqdefault"}.jpg` })), ...photos.filter(p => !p.front)];
}
function lookRow(id, name) {
  const l = looks(id); if (!l.length) return "";
  return `<div class="looks" role="group" aria-label="Pictures of ${esc(name)}">${l.map((x, i) => `<button class="look-pic${x.short || x.thin || x.tall ? " tall" : ""}" data-look="${id}" data-n="${i}" aria-label="${x.id ? "Play the video" : "See the photo"}: ${esc(x.title)}"><img src="${esc(x.img)}" alt="" loading="lazy"${x.pos ? ` style="object-position:${x.pos}"` : ""}>${x.id ? `<i aria-hidden="true">${icon("play")}</i>` : ""}</button>`).join("")}</div>`;
}
function stopCard(s, n) {
  const on = inDrive(s.id), shut = state.month && s.months && !s.months.includes(state.month);
  return `<li class="stop${on ? " on" : ""}" id="stop-${s.id}">${n ? `<b class="stop-n" aria-hidden="true">${n}</b>` : ""}${lookRow(s.id, s.name)}
    <div class="stop-text"><p class="stop-km">${Math.round(s.km)} km from ${esc(placeName(drive.from))}</p><h3>${s.place ? `<a ${spotTo(s.place)}>${esc(s.name)}</a>` : esc(s.name)}</h3><p>${esc(s.text)}</p><p class="stop-note">${esc(s.note)}</p>
      ${shut ? `<p class="status shut">Not the usual season in ${month()}</p>` : ""}
      <p class="stop-time">${s.extraMin < 5 ? "Right by the road" : `${hours(s.extraMin)} extra driving`}, about ${hours(s.stay)} there</p>
      <button class="save" data-stop="${s.id}" aria-pressed="${on}">${on ? "In your drive" : "Add this stop"}</button></div></li>`;
}
const pickRow = (name, label, list, now) => `<div class="drive-pick" role="group" aria-label="${label}"><span>${label}</span><div>${list.map(([k, t]) => `<button data-${name}="${k}" aria-pressed="${k === now}">${t}</button>`).join("")}</div></div>`;
const pickPlace = (name, label, now) => `<label class="drive-pick"><span>${label}</span><select data-drive${name}>${Object.entries(DRIVE_AREAS).map(([r, ids]) => `<optgroup label="${r}">${ids.filter(canDrive).map(id => option(id, placeName(id), id === now)).join("")}</optgroup>`).join("")}</select></label>`;
const roadNews = (text, by, link) => `<li>${esc(text)}${link ? ` ${out(link, esc(by))}` : ""}</li>`;

function petrol(p) { // the longest part of the drive without a petrol station in OpenStreetMap
  let km = 0; const at = [0], names = [[0, drive.from]];
  p.legs.forEach(l => { (l.e.fuel || []).map(f => l.back ? l.e.km - f : f).sort((a, b) => a - b).forEach(f => at.push(km + f)); km += l.e.km; if (placeName(l.to)) names.push([km, l.to]); });
  if (at.length < 2 && km > 40) return roadNews(`Petrol: the map shows no station on this road, which is about ${Math.round(km / 5) * 5} km. Fill up before you go.`);
  const stops = [...at, km], gaps = stops.slice(1).map((k, i) => ({ km: k - stops[i], from: stops[i], last: i === stops.length - 2 })), big = gaps.sort((a, b) => b.km - a.km)[0]; if (!big || km < 40) return "";
  if (big.km < 60) return roadNews("Petrol: the map shows stations all along this road.");
  const near = names.reduce((b, n) => Math.abs(n[0] - big.from) < Math.abs(b[0] - big.from) ? n : b), long = Math.round(big.km / 5) * 5;
  return roadNews(big.last ? `Petrol: fill up around ${placeName(near[1])}. After that the map shows no station for the last ${long} km, and you also need petrol for the way back.` : `Petrol: the longest part without a station on the map is about ${long} km. It starts around ${placeName(near[1])}, so fill up there.`);
}
// What we know about the roads. on: a place on the drive, or a road (the tag in drive-routes.js)
const ROAD_NEWS = [
  ["too-ashuu", "The tunnel on this road isn't free. In 2026 the fee was set at 50 som for a local car and 200 som for a car with foreign plates.", "Economist.kg", "https://economist.kg/transport/2026/03/10/utvierzhdieny-tarify-za-proiezd-chieriez-tonnieli-skolko-budut-platit-voditieli-na-trassakh-bishkiek-osh-i-sievier-iugh/"],
  ["too-ashuu", "Snow can shut the passes for some hours. In winter the ministry asks drivers to use winter tyres and bring snow chains.", "Economist.kg", "https://economist.kg/transport/2026/11/13/perevaly-too-ashuu-otmok-dolon.md"],
  ["@otmok", "The Otmok pass was open on 23 December 2026, with crews clearing snow.", "24.kg", "https://24.kg/ky/article/ashuulardygy-abal-oetmoektoe-zhol-achyk-unaa-kyjmylyna-chektoeoe-zhok"],
  ["@chaek", "The road past Chaek goes over the Kyzart pass, which is kept open in winter. We don't know how good the road is right now.", "Economist.kg", "https://economist.kg/transport/2026/11/17/na-perevale-kyzart-otkryli-novyi-punkt-dorozhnogo-obsluzhivaniia.md"],
  ["@uzgen", "Stay on the road through Uzgen. A shorter way between Jalal-Abad and Osh crosses into Uzbekistan, and route planners may send you there."],
  ["toktogul", "We leave out the new north-south road past Kazarman. Its tunnel was due to close on 1 November 2026.", "24.kg", "https://24.kg/en/article/tunnel-on-kyrgyzstans-north-south-road-to-be-closed-on-november-1"],
  ["dolon", "In winter the road over the Dolon pass gets icy. On 29 December 2026 crews were spreading grit on the road to Naryn and Torugart.", "24.kg", "https://24.kg/ky/article/ashuularda-abal-bishkek-naryn-torugart-zholunda-tajgaktan-aldyn-aluu-ishi-ulanuuda"],
  ["@south", "South shore: on 13 November 2026 the minister said that 6 km between Balykchy and Barskoon still had no asphalt. The part from Barskoon to Karakol should be finished in 2027.", "24.kg", "https://24.kg/en/article/balykchy-bokonbaevo-karakol-road-to-be-completed-in-2027"],
  ["@north", "North shore: a road around Cholpon-Ata was being built in July 2026. We don't know if it's open yet.", "Economist.kg", "https://economist.kg/transport/2026/07/27/cholpon-ata-obezdnaya-doroga-4-km-asfalt/"],
  ["song-kul", "The road to Song-Kul goes over the Kalmak-Ashuu pass, at 3,446 m. It's closed every year from October to April.", "Economist.kg", "https://economist.kg/transport/2025/04/18/pierieval-kalmak-ashuu-v-narynskoi-oblasti-otkroiut-v-kontsie-aprielia/"],
  ["song-kul", "The last 60 km to Song-Kul are mostly gravel and dirt. A 4x4 is safer. Some people drive it in a normal car, but check that your rental contract allows dirt roads.", "Visit Kyrgyzstan", "https://visitkyrgyzstan.org/bishkek-to-song-kul/"],
  ["song-kul", "Stay on the tracks at the lake. In July 2026, 12 drivers were fined for driving on the grass."],
  ["tash-rabat", "The last 15 km to Tash-Rabat are gravel. In dry summer weather a normal car can do it if you drive carefully."],
  ["tash-rabat", "You don't need a border permit for Tash-Rabat. You do if you drive on to Chatyr-Kul lake or the Torugart pass.", "Too.kg", "https://tours.too.kg/permit"],
  ["kel-suu", "The road over the Kynda pass to Kel-Suu was closed in November 2026 until spring. From Naryn, people need 4 to 6 hours or more. The last 6 to 9 km are on foot or on a horse.", "Economist.kg", "https://economist.kg/transport/2026/11/12/v-kyrgyzstane-do-vesny-zakryli-dva-perevala-i-uchastok-gornoi-dorogi/"],
  ["ala-archa", "Only electric cars may drive into Ala-Archa, since May 2025. Parking at the gate was 50 som, and a free shuttle goes up about every 5 minutes.", "24.kg", "https://24.kg/a/1032130"],
  ["jyrgalan", "The road to Jyrgalan was open on 23 December 2026, and snow gets cleared.", "Economist.kg", "https://economist.kg/transport/2026/12/23/v-issyk-kulskoi-oblasti-raschishchaiut-dorogu-k-ala-too-rezort-proezd-otkryt/"],
  ["taldyk", "Snow and trucks blocked the road from Osh to Sary-Tash around 26 December 2026. It opened again the same evening.", "24.kg", "https://24.kg/article/nepogoda-i-probka-na-doroge-osh-sarytash-irkeshtam-vosstanovili-dvizhenie"],
  ["taldyk", "In summer 2026 a part of this road was dirt because of landslides. One traveler waited almost an hour there.", "Beyond Wild Places", "https://beyondwildplaces.com/guide-to-hiking-to-travellers-pass-from-tulpar-lake/"],
  ["tulpar-kul", "The last 20 km or so to Tulpar-Kul are a dirt track, and guides say to take a 4x4. They disagree on whether you need a border permit, so ask before you go.", "Central Asia Guide", "https://central-asia.guide/?p=1479"],
  ["batken", "Bring your passport, there are checkpoints on the way to Batken. The British foreign office says to be careful near the Tajik border: there may be mines there.", "GOV.UK", "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/regional-risks"]
];
function driveNotes(p) {
  const tags = new Set(p.legs.map(l => "@" + l.e.tag)), here = ROAD_NEWS.filter(n => tags.has(n[0]) || p.nodes.includes(n[0])), src = p.all.filter(s => s.from);
  return `<section class="part drive-know"><header><h2>Before you drive</h2></header><ul class="know">${here.map(n => roadNews(...n.slice(1))).join("")}${petrol(p)}
      ${roadNews("In winter, snow and ice make every road slower. Look at the weather and ask about the road before you leave.")}
      ${roadNews("Bring your real licence, plus an international driving permit or an official translation. A photo of it is not enough.", "Nomad's Life", "https://rentcar.nomads-life.com/driving-license-requirements/")}</ul>
    <p class="credit">Driving times come from ${out("https://project-osrm.org", "OSRM")} with map data from ${out("https://www.openstreetmap.org/copyright", "© OpenStreetMap")}. They don't know about traffic, snow or roadworks, so count on more. The time at each stop is our own estimate. Checked on 31 December 2026.${src.length ? ` More about the stops: ${src.map(s => `${esc(s.name)} (${s.from.map(f => out(f[1], esc(f[0]))).join(", ")})`).join(", ")}.` : ""}</p></section>`;
}
const endName = id => STOPS[id]?.place && spotOn(STOPS[id].place) ? `<a ${spotTo(STOPS[id].place)}>${esc(placeName(id))}</a>` : spotOn(id) ? `<a ${spotTo(id)}>${esc(placeName(id))}</a>` : esc(placeName(id));
function driveView() {
  const p = drive.way = plan(), side = shores(), n = p.near.length;
  return `<header class="places-head"><h1>Plan your drive</h1><p>Pick where you start and where you're going. Then look at what's on the way, and keep what you like.</p></header>
    <div class="drive-picks"><div class="drive-ends">${pickPlace("from", "From", drive.from)}<button class="drive-swap" data-swapway aria-label="Swap start and end"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L3 8h13M17 20l4-4H8" /></svg></button>${pickPlace("to", "To", drive.to)}</div>
      ${side ? pickRow("side", "Which side of the lake?", [["south", "South shore"], ["north", "North shore"]], p.not === "north" ? "south" : "north") : ""}
      <label class="drive-pick"><span>When?</span><select data-drivemonth>${["Any month", ...LONG].map((m, i) => option(i, m, i === state.month)).join("")}</select></label></div>
    <div class="drive"><div class="drive-side"><div id="drive-map" role="region" aria-label="Map of the drive"></div><div id="drive-sum" role="status">${driveSum(p)}</div></div>
      <div><ol class="stops"><li class="stop-end"><strong>${endName(drive.from)}</strong><span>${n ? `${n} ${n === 1 ? "place" : "places"} to stop on the way` : "We don't know a place to stop on this road yet"}</span></li>${p.near.map((s, i) => stopCard(s, i + 1)).join("")}<li class="stop-end"><strong>${endName(drive.to)}</strong><span>${Math.round(p.base.km)} km from ${esc(placeName(drive.from))}</span>${lookRow(drive.to, placeName(drive.to))}<button class="go second drive-back" data-swapway="back">Plan the way back</button></li></ol>
      ${p.more.length ? `<section class="drive-more"><h2>Further from the road</h2><p>Worth it if you have more time.</p><ul>${p.more.map(s => stopCard(s, 0)).join("")}</ul></section>` : ""}</div></div>${driveNotes(p)}`;
}
function driveMap() {
  drive.map?.remove(); drive.map = null; drive.pins = {}; const el = $("#drive-map"), p = drive.way; if (!el) return; if (!window.L) return el.remove();
  const m = drive.map = L.map(el, { zoomControl: !phone.matches, attributionControl: false, zoomSnap: .25, maxZoom: 14, scrollWheelZoom: false, dragging: !phone.matches, touchZoom: !phone.matches, doubleClickZoom: !phone.matches });
  L.control.attribution({ prefix: false }).addTo(m).addAttribution(`<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`); layer("land").addTo(m);
  const l = lineOf(p); drive.lines = [L.polyline(l, { color: "#0f1113", weight: 8, opacity: .55, interactive: false }).addTo(m), L.polyline(l, { color: "#fff", weight: 4, interactive: false }).addTo(m)];
  const a = pointOf(drive.from), b = pointOf(drive.to);
  [[drive.from, a, a[0] >= b[0]], [drive.to, b, b[0] > a[0]]].forEach(([id, at, up]) => L.marker(at, { interactive: false, alt: placeName(id), icon: L.divIcon({ className: "pin", iconSize: [16, 16] }) }).addTo(m).bindTooltip(esc(placeName(id)), { permanent: true, direction: up ? "top" : "bottom", offset: [0, up ? -8 : 8], className: "pin-label" }));
  p.near.forEach((s, i) => { drive.pins[s.id] = L.marker([s.lat, s.lon], { alt: s.name, riseOnHover: true, icon: L.divIcon({ className: "drive-pin", iconSize: [26, 26], html: i + 1 }) }).addTo(m).bindTooltip(esc(s.name), { direction: "top", offset: [0, -13], className: "pin-label" }).on("click", () => showStop(s.id)); });
  m.fitBounds(L.latLngBounds([...l, ...p.near.map(s => [s.lat, s.lon])]), { animate: false, maxZoom: 11, paddingTopLeft: [50, 44], paddingBottomRight: [50, 56] }); drivePins();
}
function showStop(id) { const c = $("#stop-" + id); if (!c) return; c.scrollIntoView({ block: "center", behavior: calm.matches ? "instant" : "smooth" }); c.classList.remove("look"); void c.offsetWidth; c.classList.add("look"); }
const drivePins = () => Object.entries(drive.pins).forEach(([id, p]) => { p.getElement().classList.toggle("on", inDrive(id)); p.setZIndexOffset(inDrive(id) ? 500 : 0); });
function drawDrive() { $("#front").innerHTML = driveView(); driveMap(); }
function keepDrive() { try { history.replaceState(null, "", address(driveHash())); } catch {} }
function toggleStop(id) {
  const far = !drive.way.near.some(s => s.id === id) || drive.way.near.find(s => s.id === id).extraMin >= NEAR; drive.stops = inDrive(id) ? drive.stops.filter(x => x !== id) : [...drive.stops, id];
  if (far) { drawDrive(); keepDrive(); showStop(id); return $(`[data-stop="${id}"]`)?.focus({ preventScroll: true }); } // it moves to the other list
  const on = inDrive(id), p = drive.way = plan(), c = $("#stop-" + id), b = $(`[data-stop="${id}"]`); b.setAttribute("aria-pressed", on); b.textContent = on ? "In your drive" : "Add this stop"; c.classList.toggle("on", on);
  $("#drive-sum").innerHTML = driveSum(p); $(".drive-know").outerHTML = driveNotes(p); if (drive.map) drive.lines.forEach(l => l.setLatLngs(lineOf(p))); drivePins(); keepDrive();
}
function goBetween(from, to, side = "") { // stops that are also on the new road stay
  Object.assign(drive, { from, to, side }); const p = plan(), ok = new Set([...p.near, ...p.more].filter(s => s.extraMin < NEAR || !inDrive(s.id)).map(s => s.id)); drive.stops = drive.stops.filter(id => ok.has(id)); drawDrive(); keepDrive();
}
$("#front").addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.look) return openLook(d.look, +d.n);
  if (d.stop) return toggleStop(d.stop);
  if (d.side) { goBetween(drive.from, drive.to, d.side); return $("[data-side][aria-pressed=true]")?.focus({ preventScroll: true }); }
  if ("swapway" in d) {
    const back = d.swapway === "back", was = notShore() === "north" ? "south" : notShore() === "south" ? "north" : ""; if (back) drive.stops = [];
    goBetween(drive.to, drive.from, back && was ? was === "south" ? "north" : "south" : was); if (back) $("#front").scrollIntoView({ behavior: "instant" }); return $("button[data-swapway='']")?.focus({ preventScroll: true });
  }
  if ("drivecopy" in d) { const link = `${LIVE}#${driveHash()}`; try { await navigator.clipboard.writeText(link); b.textContent = "Link copied"; } catch { b.textContent = "Didn't copy"; } setTimeout(() => { b.textContent = "Copy the link to this drive"; }, 2000); }
});
$("#front").addEventListener("change", e => {
  const d = e.target.dataset, v = e.target.value;
  if ("drivemonth" in d) { state.month = +v; paintTrip(); drawDrive(); return $("[data-drivemonth]").focus({ preventScroll: true }); }
  if ("drivefrom" in d) { goBetween(v, v === drive.to ? drive.from : drive.to); return $("[data-drivefrom]").focus({ preventScroll: true }); }
  if ("driveto" in d) { goBetween(v === drive.from ? drive.to : drive.from, v); $("[data-driveto]").focus({ preventScroll: true }); }
});

// A video or photo of a stop, big, with the button to keep it
const lookBox = document.createElement("dialog"); lookBox.className = "look-box"; document.body.append(lookBox);
function openLook(id, n) {
  const l = looks(id), x = l[n], s = STOPS[id], stop = s && id !== drive.from && id !== drive.to, on = inDrive(id); if (!x) return;
  lookBox.innerHTML = `<div class="look-top"><strong>${esc(placeName(id))}</strong><button data-shut aria-label="Close">✕</button></div>
    <div class="look-big${x.short ? " tall" : ""}">${x.id ? `<iframe src="https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&playsinline=1&rel=0${x.start ? `&start=${x.start}` : ""}" title="${esc(x.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>` : `<img src="${esc(x.big || x.img)}" alt="${esc(x.title)}">`}</div>
    <p class="look-by">${esc(x.title)}. ${x.id ? `Video by ${out(x.link, esc(x.by))}` : `Photo by ${out(x.page, esc(x.by))}, ${out(x.lic === "FAL" ? "https://artlibre.org/licence/lal/en/" : licencePage(x.lic), x.lic === "FAL" ? "Free Art License" : esc(x.lic))}`}</p>
    <div class="look-do">${l.length > 1 ? `<button data-turn="-1" aria-label="The one before">‹</button><span>${n + 1} of ${l.length}</span><button data-turn="1" aria-label="The next one">›</button>` : ""}${stop ? `<button class="save" data-keep aria-pressed="${on}">${on ? "In your drive" : "Add this stop"}</button>` : ""}</div>`;
  lookBox.dataset.id = id; lookBox.dataset.n = n; if (!lookBox.open) lookBox.showModal();
}
lookBox.addEventListener("click", e => {
  const b = e.target.closest("button"), id = lookBox.dataset.id, n = +lookBox.dataset.n; if (e.target === lookBox || b && "shut" in b.dataset) { lookBox.innerHTML = ""; return lookBox.close(); } if (!b) return;
  if (b.dataset.turn) { const k = looks(id).length; openLook(id, (n + +b.dataset.turn + k) % k); return $(`.look-do [data-turn="${b.dataset.turn}"]`).focus(); }
  if ("keep" in b.dataset) { toggleStop(id); const on = inDrive(id); b.setAttribute("aria-pressed", on); b.textContent = on ? "In your drive" : "Add this stop"; }
});
lookBox.addEventListener("close", () => { const id = lookBox.dataset.id; lookBox.innerHTML = ""; $(`[data-look="${id}"][data-n="${lookBox.dataset.n}"]`)?.focus({ preventScroll: true }); }); // also stops the video
addEventListener("popstate", () => { if (lookBox.open) lookBox.close(); });
