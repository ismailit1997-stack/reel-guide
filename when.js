// The page "When to go": all months and all places next to each other. Its address is guide/when-to-go/ and make-pages.mjs writes it.
// The seasons of the places come from placeinfo.js, the photos and the season of every reel from seasons.js, the public holidays from news.js.
// Only what is about the whole country is here: the words for each month, the temperatures, the festivals and what you can do when.
const READ_WHEN = "2 January 2027";
const WHEN_TITLE = "Best time to visit Kyrgyzstan: all 12 months and 21 places compared";
const WHEN_ABOUT = "July to mid-September for the mountains, spring and autumn for the towns, January and February for skiing. Temperatures, closed roads and festivals for every month.";
const WHEN_TEXT = ["",
  "The time for snow. Skiers go to Karakol, Bishkek is cold and smoggy, and the roads to the high lakes are closed.",
  "Still full winter, and good for skiing. Bishkek gets to about 5°C by day, and the eagle hunters are still out.",
  "In between. It thaws in the valleys while the mountains stay white. The ski season in Karakol ends on 31 March, and the spring new year, Nooruz, is on 21 March.",
  "Spring starts in the south. Osh and Bishkek get close to 20°C. The tracks in the mountains are muddy or still under snow, so stay low.",
  "Green hills and poppies, with some rain. Good for towns, canyons and low walks. The high camps aren't open yet.",
  "The mountains open bit by bit. Most yurt camps at Song-Kul go up from the middle of the month, and there can still be snow on the Ala-Kul pass. Late June is safer than early June.",
  "High season. The high lakes and the yurt camps are open, and Issyk-Kul is warm enough to swim. Bishkek and Osh pass 30°C. Camps fill up, so book ahead.",
  "As good as July for the mountains and for swimming. Thunderstorms are common in the afternoon, and the north shore of Issyk-Kul is packed.",
  "The month with the most places at their best. In the first half the high camps are still open, the towns have cooled down and there are fewer people. Many camps leave between the 15th and the 20th.",
  "Yellow trees, and the walnut harvest in Arslanbob. Good for the towns and the south. The summer yurts are gone and snow comes back to the high passes.",
  "The quiet month. Most summer places are shut and there isn't always enough snow to ski. The season for eagle hunting starts.",
  "Cold, with the first weeks of skiing. In December 2026 the snow was thin. Ski prices are highest from 26 December to 12 January, and Bishkek often has smog."];
// The photo of each month: a place in seasons.js that has a dated one
const WHEN_PIC = ["", "ala-archa", "karakol-ski", "burana", "jeti-oguz", "arslanbob", "naryn", "song-kul", "ala-kul", "song-kul", "jalal-abad", "naryn", "ala-archa"];

// Day and night, January to December, in °C. Bishkek and Naryn are measured (averages of 1991 to 2020). For the others there is no open record of day and night,
// so they are from a weather model (Open-Meteo, 2015 to 2024). We compared it with the nearest measured stations: 3.5°C apart at most
const WHEN_TEMP = [
  { name: "Bishkek", m: 760, place: "bishkek", day: [3,5,12,19,24,30,32,31,26,19,10,5], night: [-7,-5,1,7,11,16,18,17,12,6,-1,-5] },
  { name: "Osh", m: 990, place: "osh", model: true, day: [5,7,13,18,23,28,32,30,26,18,11,6], night: [-4,-2,3,8,13,17,21,19,14,8,2,-3] },
  { name: "Karakol", m: 1750, place: "karakol", model: true, day: [-2,0,5,12,16,19,22,21,18,11,3,-1], night: [-10,-8,-3,1,6,9,12,11,7,0,-5,-9] },
  { name: "Naryn", m: 2040, place: "naryn", day: [-9,-5,4,14,19,22,25,25,22,14,5,-6], night: [-19,-16,-6,2,6,9,11,10,7,1,-6,-16] },
  { name: "Song-Kul", m: 3020, place: "song-kul", model: true, day: [-10,-8,-2,3,8,12,15,14,11,3,-4,-9], night: [-18,-15,-10,-5,-2,4,7,6,2,-5,-11,-17] }];
// Above this height the average of a whole day is under 0°C. From the measured averages of Bishkek, Cholpon-Ata, Naryn, the Dolon pass (3,030 m) and Teo-Ashuu (3,500 m). 0: everywhere
const WHEN_ZERO = ["", 0, 0, 1900, 3100, 3600, 4200, 4600, 4600, 4000, 3000, 1900, 0];

const CBT_EVENT = "https://cbtkyrgyzstan.kg/events/";
const FESTIVALS = [
  { a: "2027-03-21", name: "Sumolok, the spring dish", at: "Jalal-Abad", place: "jalal-abad", cost: "800 som", link: "https://www.central-asia.com/post/calendar-of-festivals-and-national-events-in-kyrgyzstan", by: "central-asia.com" },
  { a: "2027-06-24", name: "Horse games and birds of prey", at: "Tamchy, north shore of Issyk-Kul", place: "issyk-kul", cost: "3,000 som with lunch", tel: "+996 705 629 472", link: CBT_EVENT + "festival-konnyh-igr-v-tamchy/" },
  { a: "2027-06-29", name: "National horse games", at: "Kyzyl-Oi", cost: "2,500 som with lunch", tel: "+996 559 568 838", link: CBT_EVENT + "festival-naczionalnyh-konnyh-igr/" },
  { a: "2027-07-03", name: "Jaichy Agro-Festival", at: "Jaichy yurt camp, Kok-Sai, south shore of Issyk-Kul", place: "bokonbayevo", cost: "3,000 som with lunch", tel: "+996 557 556 455", link: CBT_EVENT + "jaichy-agro-festival/" },
  { a: "2027-07-16", b: "2027-07-18", name: "KOLFEST, music by the lake", at: "South shore of Issyk-Kul", place: "issyk-kul", link: "https://www.kolfest.com/", by: "KOLFEST" },
  { a: "2027-07-28", name: "Kochkor Fest, with the Manas epic and nomad games", at: "Batai-Aral, Song-Kul", place: "song-kul", cost: "2,500 som with lunch. The car there and back is 10,000 som", tel: "+996 705 467 565", link: CBT_EVENT + "english-festival-of-manas-and-nomad-games/" },
  { a: "2027-08-03", name: "National horse games", at: "Kyzyl-Oi", cost: "2,500 som with lunch", tel: "+996 559 568 838", link: CBT_EVENT + "festival-naczionalnyh-konnyh-igr/" },
  { a: "2027-08-07", name: "Birds of Prey Festival", at: "Jaichy yurt camp, near Bokonbayevo", place: "bokonbayevo", cost: "3,000 som with lunch", tel: "+996 779 455 045", link: CBT_EVENT + "festival-lovchih-pticz/" },
  { a: "2027-08-16", name: "Yurt Festival", at: "Kyzyl-Tuu, south shore of Issyk-Kul", place: "issyk-kul", cost: "5,000 som with lunch", note: "Another calendar says 2,500 som.", tel: "+996 700 394 041", link: CBT_EVENT + "english-nomad-games-festival/" },
  { a: "2027-08-22", name: "Horse games and birds of prey", at: "Tamchy, north shore of Issyk-Kul", place: "issyk-kul", cost: "3,000 som with lunch", note: "Another calendar says 15 August.", tel: "+996 705 629 472", link: CBT_EVENT + "festival-konnyh-igr-v-tamchy/" }];
const MOON = [["2027-03-09", "2027-03-10", "Orozo Ait, the end of Ramadan", "Expected. It follows the moon, and the official date isn't out."], ["2027-05-16", "2027-05-16", "Kurman Ait", "Expected. It follows the moon, and the official date isn't out."]];

const WHEN_DO = [
  { name: "Hike to Ala-Kul", ok: [7,8,9], best: [7,8,9], place: "ala-kul", text: "Until about 20 September" },
  { name: "Ride a horse to Song-Kul and sleep in a yurt", ok: [6,7,8,9], best: [7,8], ride: "song-kul-horse-trek", text: "Mid-June to mid-September" },
  { name: "Swim in Issyk-Kul", ok: [6,7,8,9], best: [7,8], place: "issyk-kul", text: "The water is 20 to 22°C in July and August" },
  { name: "See poppies and green hills", ok: [4,5], best: [5], place: "arslanbob", text: "Our photo is from 5 May" },
  { name: "See yellow trees", ok: [9,10], best: [10], place: "naryn", text: "From the end of September. By the end of October they're bare" },
  { name: "Help with the walnut harvest", ok: [9,10], best: [10], place: "arslanbob", text: "Busiest in the first half of October" },
  { name: "Meet an eagle hunter", ok: [1,2,3,4,5,6,7,8,9,10,11,12], best: [1,2,3,11,12], place: "bokonbayevo", text: "Shows all year, real hunting from November to March" },
  { name: "Ski in Karakol", ok: [11,12,1,2,3], best: [1,2], place: "karakol-ski", text: "Until 31 March" },
  { name: "Walk around towns and bazaars", ok: [1,2,3,4,5,6,7,8,9,10,11,12], best: [4,5,9,10], place: "osh", text: "Not too hot and not too cold" }];

const whenPage = { m: 0 };
const whenLink = () => `${LIVE}guide/when-to-go/`;
const whenTo = () => `href="${WEB ? "guide/when-to-go/" : "#when-to-go"}" data-whento`;
document.addEventListener("click", e => { // the links to this page, anywhere on the site
  const a = e.target.closest?.("a[data-whento]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); openWhen();
});

/* What fits a month */
const WHEN_SHUT = { "tash-rabat": "The building is closed for repairs." }; // never "at its best" as long as this is true
const whenAll = () => Object.keys(INFO).filter(spotOn);
const whenBest = id => WHEN_SHUT[id] ? [] : spotBest(id);
const whenGroup = (id, m) => INFO[id].year.find(y => y.m.includes(m)) || { m: [m], text: "" };
// The texts in placeinfo.js are about a few months together. Where that reads wrong for one month, this is used. The facts are the same
const WHEN_SAY = {
  bishkek: { 4: "About 19°C by day, and green.", 5: "About 24°C by day, and green. The month with the most rain.", 6: "Green, and about 30°C by day.", 9: "About 26°C by day. Good for walking.", 10: "About 19°C by day. Good for walking." },
  "ala-archa": { 7: "The season for the high trails. Thunderstorms are common in the afternoon.", 8: "The season for the high trails. Thunderstorms are common in the afternoon.", 9: "Still the season for the high trails.", 11: "The ice and snow come back." },
  burana: { 3: "About 11°C by day.", 11: "Cool, and open all year." },
  "issyk-kul": { 11: "Cold, and places start to close." },
  karakol: { 2: "About 0°C by day. Skiers use the town as a base.", 3: "About 5°C by day. Snow in the mountains, mud in the valleys.", 6: "About 20°C by day. The hiking season starts.", 11: "About 3°C by day." },
  arashan: { 6: "Green meadows. Early in the month it can still be wet." },
  "jeti-oguz": { 6: "The meadows are green and the yurt camps open. The flowers are best from the end of the month." },
  "song-kul": { 7: "All camps are open. About 15°C by day, and nights can get close to freezing.", 8: "All camps are open. About 14°C by day, and nights can get close to freezing." },
  bokonbayevo: { 8: "The Birds of Prey Festival is on 7 August." },
  osh: { 4: "About 18°C by day. Good for walking up.", 5: "About 23°C by day. Good for walking up.", 9: "About 26°C by day. Good again for walking up.", 10: "About 18°C by day. Good for walking up." },
  uzgen: { 4: "About 8 to 18°C.", 5: "The month with the most rain.", 9: "Good for walking around.", 10: "About 7 to 18°C. Good for walking around." },
  "jalal-abad": { 4: "Green and mild. Heavy rain can bring mud onto the roads.", 5: "Green and mild. Heavy rain can bring mud onto the roads.", 9: "Warm, up to 29°C by day.", 10: "About 21°C by day, with the walnut harvest in Arslanbob nearby." },
  talas: { 5: "About 22°C by day. There are tulips at Besh-Tash.", 6: "Warm and dry, about 27°C by day. There are still tulips at Besh-Tash.", 9: "About 23°C by day." } };
function whenSays(id, m) { // one or two sentences about the place in this month
  if (WHEN_SAY[id]?.[m]) return WHEN_SAY[id][m];
  if (WHEN_SHUT[id] && spotMonths(id).includes(m)) return WHEN_SHUT[id];
  const l = (SEASON_TEXT[id]?.[m] || whenGroup(id, m).text).split(/(?<=[.!?])\s+/); return l[0].length < 42 && l[1] ? l[0] + " " + l[1] : l[0];
}
const whenPicUrl = (p, w) => p.reel ? `https://i.ytimg.com/vi/${p.reel}/${p.frame}.jpg` : commons(p.src[0], p.src[1], w);
function whenPic(id, m) { // the picture that is nearest to this month. Not the one close-up of a child, which is too much on a small card
  const far = (a, b) => Math.min(Math.abs(a - b), 12 - Math.abs(a - b)), score = p => !p.m.length ? 50 : p.m.includes(m) ? ["month", "season", "looks"].indexOf(p.sure) + (p.src ? 0 : .5) : 5 + Math.min(...p.m.map(x => far(x, m)));
  return (SEASON_PICS[id] || []).filter(p => p.reel !== "NW5ehnV7m28").sort((a, b) => score(a) - score(b))[0];
}
const whenHero = m => SEASON_PICS[WHEN_PIC[m]].find(p => p.src && p.sure === "month" && p.m.length === 1 && p.m[0] === m);
const whenBy = p => p.reel ? `${out("https://www.youtube.com/watch?v=" + p.reel, esc(p.by || WATCH.find(r => r.id === p.reel)?.by || "YouTube"))}` : `${out(p.page || "https://commons.wikimedia.org/wiki/File:" + p.src[1], esc(p.by))}, ${out(p.licUrl, esc(p.lic))}`;
const whenReels = m => WATCH.filter(r => { const s = SEASON_REELS[r.id]; return s && s.m.includes(m) && s.m.length < 4 && ["month", "season", "looks"].includes(s.sure) && !r.wide; }).sort((a, b) => ["month", "season", "looks"].indexOf(SEASON_REELS[a.id].sure) - ["month", "season", "looks"].indexOf(SEASON_REELS[b.id].sure) || (b.views || 0) - (a.views || 0));
function whenDate(a, b = a) { const [, m, d] = a.split("-").map(Number), [, n, e] = b.split("-").map(Number); return a === b ? `${d} ${LONG[m - 1]}` : m === n ? `${d} to ${e} ${LONG[m - 1]}` : `${d} ${LONG[m - 1]} to ${e} ${LONG[n - 1]}`; }
const whenDays = () => [...HOLIDAYS.map(([a, b, name]) => ({ a, b, name, off: true })), ...MOON.map(([a, b, name, note]) => ({ a, b, name, note, off: true })), ...FESTIVALS].sort((x, y) => x.a.localeCompare(y.a));
const inMonth = (x, m) => +x.a.slice(5, 7) <= m && +(x.b || x.a).slice(5, 7) >= m;
const whenDay = x => `<li><b>${whenDate(x.a, x.b)}</b><div><strong>${esc(x.name)}</strong>${x.at ? `<p>${x.place ? `<a ${spotTo(x.place)}>${esc(x.at)}</a>` : esc(x.at)}${x.cost ? `. ${money(esc(x.cost))}` : ""}.</p>` : ""}${x.note ? `<p>${esc(x.note)}</p>` : ""}${x.link ? `<p class="from">${x.tel ? `<a class="whole" href="tel:${x.tel.replace(/ /g, "")}">${x.tel}</a>` : ""}${out(x.link, esc(x.by || "CBT Kyrgyzstan"))}</p>` : ""}</div></li>`;

/* The slope: four places at their real height. White is where it freezes. The picture stretches, the words on it don't */
const HILL = { low: 400, high: 5100, at: { Bishkek: 20, Karakol: 43, Naryn: 65, "Song-Kul": 87 }, line: [[0,620],[9,700],[20,760],[27,1180],[33,1060],[43,1750],[50,1980],[56,1820],[65,2040],[71,2900],[76,2780],[87,3020],[91,4150],[93,3980],[96,4895],[100,4200]] };
const hillUp = h => 100 - (h - HILL.low) / (HILL.high - HILL.low) * 100;
const deg = n => `${n < 0 ? "−" : ""}${Math.abs(n)}°`;
const hillSnow = m => WHEN_ZERO[m] ? Math.max(0, hillUp(WHEN_ZERO[m])).toFixed(1) : 104;
const hillText = m => `White is where the average of day and night is below 0°C. ${WHEN_ZERO[m] ? `In ${LONG[m - 1]} that starts at about ${WHEN_ZERO[m].toLocaleString("en-US")} m.` : `In ${LONG[m - 1]} that's the whole picture.`}`;
const hillStops = m => WHEN_TEMP.filter(t => HILL.at[t.name]).map(t => `<li style="left:${HILL.at[t.name]}%;top:${hillUp(t.m).toFixed(1)}%"><strong>${t.name}</strong><small>${t.m.toLocaleString("en-US")} m</small><span><b>${deg(t.day[m - 1])}</b><span class="sr"> by day, </span> <i>${deg(t.night[m - 1])}</i><span class="sr"> at night</span></span></li>`).join("");
const whenHill = m => `<figure class="hill" id="when-hill" style="--snow-to:${hillSnow(m)}%"><div class="hill-pic"><div class="rock" style="clip-path:polygon(${HILL.line.map(([x, h]) => `${x}% ${hillUp(h).toFixed(1)}%`).join(",")},100% 100%,0 100%)"><i></i></div><ul>${hillStops(m)}</ul></div>
    <figcaption><strong>Big: a normal afternoon. Small: the night.</strong> <span>${hillText(m)}</span></figcaption></figure>`;

/* One month */
const whenNames = l => l.map(id => `<a ${spotTo(id)}>${esc(WHERE[id].name)}</a>`).join(", ");
function whenCard(id, m) {
  const p = whenPic(id, m), other = p && p.m.length && !p.m.includes(m);
  return `<li><a ${spotTo(id)}><span class="pic">${p ? `<img src="${whenPicUrl(p, 500)}" alt="" loading="lazy" style="object-position:50% ${p.y ?? 50}%">` : shotOf(upright(id)[0])}</span><strong>${esc(WHERE[id].name)}</strong><span>${esc(whenSays(id, m))}</span>${other ? `<small>Picture from ${esc(/^\d|^[A-Z][a-z]+ \d/.test(p.on) || LONG.some(x => p.on.startsWith(x)) ? p.on : p.on.toLowerCase())}</small>` : ""}</a></li>`;
}
function whenMonth(m) {
  const name = LONG[m - 1], all = whenAll(), best = all.filter(id => whenBest(id).includes(m)), shut = all.filter(id => !spotMonths(id).includes(m)), some = all.filter(id => !best.includes(id) && !shut.includes(id)), days = whenDays().filter(x => inMonth(x, m)), reels = whenReels(m);
  return `<p class="lead">${esc(WHEN_TEXT[m])}</p>
    ${best.length ? `<h3>At their best in ${name}</h3><ul class="when-cards">${best.map(id => whenCard(id, m)).join("")}</ul>` : `<p class="heads"><strong>No place we know is at its best in ${name}.</strong> These are still worth a visit.</p>`}
    ${some.length ? `<h3>${best.length ? "Also possible" : "Possible"}</h3>${best.length ? `<p>${whenNames(some)}.${some.includes("tash-rabat") ? " The building at Tash-Rabat is closed for repairs." : ""}</p>` : `<ul class="when-cards">${some.slice(0, 8).map(id => whenCard(id, m)).join("")}</ul>${some.length > 8 ? `<p>And ${whenNames(some.slice(8))}.</p>` : ""}`}` : ""}
    ${shut.length ? `<h3>Not in ${name}</h3><ul class="when-not">${shut.map(id => `<li><a ${spotTo(id)}>${esc(WHERE[id].name)}</a><span>${esc(whenSays(id, m))}</span></li>`).join("")}</ul>` : ""}
    ${days.length ? `<h3>What's on in ${name} 2027</h3><ul class="when-days">${days.map(whenDay).join("")}</ul>` : ""}
    ${reels.length ? `<div class="when-reels"><h3>Reels from this time of year</h3><button class="see-all" data-whenreels>Watch all that fit ${name}</button></div><ul class="spot-reels">${reels.slice(0, 8).map(spotCard).join("")}</ul><p class="small-note">For some reels we judged the season from the picture.</p>` : ""}`;
}
const whenCredit = m => { const all = whenAll(), best = all.filter(id => whenBest(id).includes(m)), some = all.filter(id => !best.includes(id) && spotMonths(id).includes(m)), ids = best.length ? best : some.slice(0, 8), l = [[WHEN_PIC[m], whenHero(m)], ...ids.map(id => [id, whenPic(id, m)])].filter(([, p], i, a) => p && a.findIndex(x => x[1] === p) === i); return `Photos, cropped to fit: ${l.map(([id, p]) => `${esc(WHERE[id].name)} by ${whenBy(p)}`).join("; ")}.`; };

/* Twelve months next to each other, for what you can do and for every place */
const whenTable = (rows, first, m) => `<div class="when-table"><table><thead><tr><th scope="col">${first}</th>${LONG.map((n, i) => `<th scope="col"${i + 1 === m ? ` class="mine"` : ""}><button data-whenmo="${i + 1}" data-whendown aria-label="${n}">${n[0]}<span>${n.slice(1, 3)}</span></button></th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><a ${r.to}>${esc(r.name)}</a>${r.text ? `<small>${esc(r.text)}</small>` : ""}</th>${LONG.map((n, i) => { const k = r.best.includes(i + 1) ? "best" : r.ok.includes(i + 1) ? "ok" : ""; return `<td class="${k}${i + 1 === m ? " mine" : ""}" aria-label="${n}: ${k === "best" ? "best time" : k ? "possible" : "no"}"></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`;
const whenLegend = `<p class="legend"><span class="best">Best time</span><span class="ok">Possible</span><span>Closed or not the season</span></p>`;
const whenDoRows = () => WHEN_DO.map(x => ({ ...x, to: x.ride ? rideTo(x.ride) : spotTo(x.place) }));
const whenPlaceRows = () => [...whenAll()].sort((a, b) => spotMonths(a).length - spotMonths(b).length || WHERE[a].name.localeCompare(WHERE[b].name)).map(id => ({ name: WHERE[id].name, ok: spotMonths(id), best: whenBest(id), to: spotTo(id), text: WHEN_SHUT[id] ? "Closed for repairs" : "" }));
const whenWeather = () => `<div class="ride-table" tabindex="0" role="region" aria-label="Temperatures by month"><table><thead><tr><th scope="col">Day and night, °C</th>${MONTHS.map(n => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody>${WHEN_TEMP.map(t => `<tr><th scope="row"><a ${spotTo(t.place)}>${t.name}</a><small>${t.m.toLocaleString("en-US")} m</small></th>${t.day.map((d, i) => `<td><b>${deg(d)}</b><br>${deg(t.night[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const WHEN_JUMP = [["month", "Month by month"], ["do", "What you want to do"], ["places", "All places"], ["weather", "Temperatures"], ["days", "Festivals and holidays"], ["from", "Sources"]];
function whenView() {
  const m = whenPage.m = state.month || whenPage.m || 7, p = whenHero(m), many = Math.max(...LONG.map((_, i) => whenAll().filter(id => whenBest(id).includes(i + 1)).length));
  const part = (name, title, html, wide) => `<section class="spot-part${wide ? " wide" : ""}" id="spot-${name}"><h2>${title}</h2><div>${html}</div></section>`;
  return `<div class="bar-top">${backButton()}</div>
    <section class="band when-top" style="--c:${hue(WHEN_PIC[m])}"><div class="band-pic"><div class="full" id="when-pic"><img src="${whenPicUrl(p, 1280)}" alt="${esc(p.alt)}" style="object-position:50% ${p.y ?? 50}%"></div></div>
      <div class="band-text"><h1 tabindex="-1">When to go to Kyrgyzstan</h1><p>July to mid-September for the mountains. Spring and autumn for the towns and the south. January and February for skiing.</p>
      <div class="pick-month" role="group" aria-label="Choose a month">${LONG.map((n, i) => `<button class="ok" data-whenmo="${i + 1}" aria-pressed="${i + 1 === m}" aria-label="${n}">${MONTHS[i]}</button>`).join("")}</div><p class="when-said" id="when-said">${whenSaid(m)}</p></div></section>
    <article class="spot when-page">
    <dl class="glance"><div><dt>High lakes and yurt camps</dt><dd>July to mid-September<small>Ala-Kul, Song-Kul, Kel-Suu</small></dd></div><div><dt>Towns and the south</dt><dd>April to June, September, October<small>Bishkek, Osh, Arslanbob</small></dd></div><div><dt>Skiing</dt><dd>January and February<small>Karakol</small></dd></div><div><dt>If you can choose any month</dt><dd>The first half of September<small>${many} of ${whenAll().length} places are at their best</small></dd></div></dl>
    <nav class="jump" aria-label="Parts of this page">${WHEN_JUMP.map(([to, text]) => `<button data-spotgo="${to}">${text}</button>`).join("")}</nav>
    <section class="spot-part wide" id="spot-month"><div class="when-head"><h2 id="when-name">${LONG[m - 1]}</h2><div id="when-steps">${whenSteps(m)}</div></div><div>${whenHill(m)}<div id="when-rest" aria-live="off">${whenMonth(m)}</div></div></section>
    ${part("do", "What do you want to do?", whenTable(whenDoRows(), "Press a month to see it above", m) + whenLegend, true)}
    ${part("places", "All places, all months", whenTable(whenPlaceRows(), "The shortest seasons come first", m) + whenLegend, true)}
    ${part("weather", "Temperatures by month", `${whenWeather()}<p class="small-note">The first number is a normal afternoon, the second the night. Bishkek and Naryn are measured, as averages of 1991 to 2020. The others come from a weather model for 2015 to 2024. It was never more than 3.5°C away from the nearest measured stations.</p>`, true)}
    ${part("year", "Every month in short", `<ul class="year when-year">${LONG.map((n, i) => `<li><button class="link" data-whenmo="${i + 1}" data-whendown>${n}</button><span>${esc(WHEN_TEXT[i + 1])}</span></li>`).join("")}</ul>`)}
    ${part("days", "Festivals and holidays in 2027", `<p class="lead">Call before you plan a trip around a festival, because the dates can still move.</p><ul class="when-days">${whenDays().map(whenDay).join("")}</ul><p class="small-note">On public holidays banks and offices close, and buses and shared taxis fill up. Days off from ${out(HOLIDAYS_FROM.link, esc(HOLIDAYS_FROM.by))}.</p>`)}
    ${part("next", "Keep it for later", `<button class="go" data-copy="page">Copy the link to this page</button><p class="small" id="copy-said" role="status"></p>`)}
    ${part("from", "Where this comes from", `<p>The season of each place, and its sources, are on the page of that place. The rest comes from these, read on ${READ_WHEN}.</p><ul class="sources">${[["pogodaiklimat.ru, Bishkek", "https://www.pogodaiklimat.ru/climate/38353.htm", "Measured day and night temperatures, 1991 to 2020"], ["pogodaiklimat.ru, Naryn", "https://www.pogodaiklimat.ru/climate/36974.htm", "Measured day and night temperatures, 1991 to 2020"], ["World Meteorological Organization", "https://www.ncei.noaa.gov/data/oceans/archive/arc0216/0253808/4.4/data/0-data/Region-2-WMO-Normals-9120/Kyrgyzstan/CSV/", "Measured averages at other heights, for the white part of the mountain and to check the model"], ["Open-Meteo", "https://open-meteo.com/en/docs/historical-weather-api", "The weather model for Osh, Karakol and Song-Kul"], ["CBT Kyrgyzstan", CBT_EVENT, "Most festivals, with prices and phone numbers"], ["central-asia.com", "https://www.central-asia.com/post/calendar-of-festivals-and-national-events-in-kyrgyzstan", "The second calendar we compared"], ["KG Nomad", "https://kgnomad.com/blog/kyrgyzstan-holidays-festivals-2027", "The expected dates of Orozo Ait and Kurman Ait"]].map(([by, link, what]) => `<li>${out(link, by)}<span>${what}</span></li>`).join("")}</ul><p class="credit" id="when-credit">${whenCredit(m)}</p>
      <h3>What we don't know</h3><ul class="know"><li>The exact day the passes open. It depends on the snow and changes every year.</li><li>The official dates of Orozo Ait and Kurman Ait in 2027.</li><li>If all festivals go ahead. We only read the calendars.</li></ul>`)}
  </article>`;
}
const whenSaid = m => `<strong>${LONG[m - 1]}.</strong> ${esc(WHEN_TEXT[m])}`;
const whenSteps = m => { const a = m === 1 ? 12 : m - 1, b = m === 12 ? 1 : m + 1; return `<button data-whenmo="${a}" aria-label="Back to ${LONG[a - 1]}">← ${LONG[a - 1]}</button><button data-whenmo="${b}" aria-label="On to ${LONG[b - 1]}">${LONG[b - 1]} →</button>`; };
function openWhen() {
  if (document.body.dataset.view === "map") rememberMap();
  Object.assign(state, { exp: null, answer: null, pick: null, moment: null, reel: null, pasted: null, unknown: null, error: "", link: "", example: false, food: null, from: null, asked: null, mine: null, opening: null, place: null, ride: null, when: true });
  setHash("when-to-go"); paint(); if (readyMade) { readyMade = false; return; } $("#panel").scrollTop = 0; if (phone.matches) scrollTo(0, 0); $(".band h1").focus({ preventScroll: true });
}
function setWhen(m) { // another month: the words and pictures change, the slope stays and only its snow moves
  const step = document.activeElement?.closest("#when-steps") && [...$("#when-steps").children].indexOf(document.activeElement), p = whenHero(m);
  whenPage.m = state.month = m; ask.gone = true; paintTrip(); stopSpot();
  const img = new Image(); img.alt = p.alt; img.style.objectPosition = `50% ${p.y ?? 50}%`; img.src = whenPicUrl(p, 1280); $("#when-pic").want = img;
  img.onload = () => { const box = $("#when-pic"); if (box?.want === img) box.replaceChildren(img); };
  $(".when-top").style.setProperty("--c", hue(WHEN_PIC[m])); $("#when-said").innerHTML = whenSaid(m);
  $("#when-name").textContent = LONG[m - 1]; $("#when-steps").innerHTML = whenSteps(m); if (step === 0 || step === 1) $("#when-steps").children[step].focus({ preventScroll: true });
  const hill = $("#when-hill"); hill.style.setProperty("--snow-to", hillSnow(m) + "%"); hill.querySelector("ul").innerHTML = hillStops(m); hill.querySelector("figcaption span").textContent = hillText(m);
  $("#when-rest").innerHTML = whenMonth(m); $("#when-credit").innerHTML = whenCredit(m);
  document.querySelectorAll(".when-top [data-whenmo]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.whenmo === m));
  document.querySelectorAll(".when-table tr").forEach(r => [...r.children].forEach((c, i) => c.classList.toggle("mine", i === m)));
}
// Returns true when the click belonged to this page
function whenClick(d) {
  if ("whenreels" in d) { clearPick(); ask.gone = true; state.month = whenPage.m; openWatch(watchList()[0].id); return true; }
  if (!d.whenmo) return false;
  setWhen(+d.whenmo); if (!("whendown" in d)) return true;
  const h = $("#when-name"); h.tabIndex = -1; h.focus({ preventScroll: true }); $("#spot-month").scrollIntoView({ behavior: "instant" }); return true; // straight there: a long smooth scroll stops halfway when the pictures load
}
