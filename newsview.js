// The news: its own page (#news), a short list on the front page, and a note on the pages of the places it's about.
// The news itself is in news.js (checked by hand). The warnings come from the weather service, by way of news-live.json (update-news.mjs).
// How cold it is right now comes straight from Open-Meteo. All days are days in Bishkek, wherever the visitor is.
const LIVE_NEWS = "https://raw.githubusercontent.com/ismailit1997-stack/reel-guide/live/news-live.json"; // GitHub writes it there every hour
const news = { on: false, live: null, asked: 0, done: false, place: "", day: "", show: "", from: "", air: {}, airAt: 0, airBad: false }; // on: false while make-pages.mjs runs, so no old news gets into those files
const DAY = 864e5, STALE = 24 * 36e5, WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const bishkekDay = (plus = 0) => new Date(Date.now() + 6 * 36e5 + plus * DAY).toISOString().slice(0, 10);
const daysFrom = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
const weekday = d => new Date(d + "T00:00Z").getUTCDay();
const dayName = d => `${+d.slice(8)} ${LONG[d.slice(5, 7) - 1]}${d.slice(0, 4) === bishkekDay().slice(0, 4) || Math.abs(daysFrom(d, bishkekDay())) < 60 ? "" : " " + d.slice(0, 4)}`;
const ago = t => { const m = Math.max(0, Math.round((Date.now() - new Date(t)) / 6e4)); return m < 2 ? "just now" : m < 60 ? `${m} minutes ago` : m < 2880 ? `${count(Math.round(m / 60), "hour")} ago` : `${Math.round(m / 1440)} days ago`; };

/* What counts today */
const KINDS = { closed: "Closed", rule: "Not allowed", road: "Roads", border: "Border", holiday: "Holiday", air: "Air", ski: "Skiing", city: "City" };
const ORDER = ["closed", "rule", "border", "city", "holiday", "road", "air", "ski"];
const newsNow = () => !news.on ? [] : NEWS.filter(n => !n.until || n.until >= bishkekDay()).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || b.from.localeCompare(a.from));
const isOld = n => daysFrom(n.checked, bishkekDay()) > n.again;
const isAbout = (n, id) => (n.places || []).some(p => p === id || WHERE[id]?.part === p || WHERE[p]?.part === id); // this place itself
const touches = (n, id) => isAbout(n, id) || !!n.all || (n.regions || []).includes(REGION_OF[id]); // or the country or region it's in
const shutHere = id => newsNow().find(n => n.short && isAbout(n, id));
const reelNews = id => { const n = WHERE[id] && !WHERE[id].none && shutHere(id); return n ? `<p class="reel-news"><a ${spotTo(spotOn(id) ? id : n.places[0])}>${esc(n.short)}</a></p>` : ""; };

/* The warnings of the weather service */
const RANK = { red: 0, orange: 1, yellow: 2, "": 3 };
const fresh = part => news.live?.[part]?.read && (NEWS_EXAMPLE || Date.now() - Date.parse(news.live[part].read) < STALE);
const exampleDay = () => NEWS_EXAMPLE && fresh("storm") ? new Date(Date.parse(news.live.storm.read) + 6 * 36e5).toISOString().slice(0, 10) : "", warnDay = () => exampleDay() || bishkekDay(); // the day the warnings are about
const exampleNote = () => exampleDay() ? `<p class="example-note"><strong>Example.</strong> These weather warnings are from ${dayName(exampleDay())} and aren't updated yet. For today, look at ${out("https://meteo.kg/ru/alarms", "the weather service's own page")}.</p>` : "";
// While the warnings are an example, only the news page shows them. The front page and the pages of places say what counts today
const nowWarnings = region => NEWS_EXAMPLE ? [] : warnings(region), nowSlides = region => NEWS_EXAMPLE ? [] : slides(region);
function warnings(region = "") { // the same warning in several regions becomes one, with the regions in it
  if (!fresh("storm")) return [];
  const all = new Map();
  for (const w of news.live.storm.items) {
    if (w.day && w.day < warnDay() || !REGIONS[w.region] || region && w.region !== region) continue;
    const text = w.known ? w.text : w.ru, k = text + w.when, o = all.get(k) || { text, when: w.when, known: w.known, by: {} };
    (o.by[RANK[w.level] === undefined ? "" : w.level] ||= []).push(w.region); all.set(k, o);
  }
  const top = o => Object.keys(o.by).sort((a, b) => RANK[a] - RANK[b])[0];
  return [...all.values()].map(o => ({ ...o, top: top(o) })).sort((a, b) => RANK[a.top] - RANK[b.top] || Object.values(b.by).flat().length - Object.values(a.by).flat().length);
}
const slides = (region = "") => !fresh("avalanche") ? [] : news.live.avalanche.items.filter(a => (!a.day || a.day >= warnDay()) && (!region || Object.keys(WHERE).some(id => REGION_OF[id] === region && kmApart(WHERE[id], a) < 60)));
const levelMark = l => l ? `<b class="level ${l}">${l[0].toUpperCase() + l.slice(1)} warning</b>` : `<b class="level">Notice</b>`;
const byLevel = o => Object.keys(o.by).sort((a, b) => RANK[a] - RANK[b]).map((l, i, all) => `${all.length > 1 ? (l ? l[0].toUpperCase() + l.slice(1) : "No level given") + ": " : ""}${andList(o.by[l].map(r => REGIONS[r]))}`).join(". ");
const warnRow = (o, one) => `<li>${levelMark(o.top)}<div><strong${o.known ? "" : ` lang="ru"`}>${esc(o.text)}</strong>${o.known ? "" : `<p>We couldn't translate this one, so it's in Russian.</p>`}<p>${esc([o.when, one ? "" : byLevel(o)].filter(Boolean).join(". "))}</p></div>${miniWarning(o)}</li>`;
const slideRow = a => `<li><b class="level red">Avalanches</b><div><strong>${esc(a.name)}</strong><p lang="ru">${esc(a.ru)}</p></div></li>`;

/* The pieces */
const whereTo = n => n.all ? "All of Kyrgyzstan" : [...(n.places || []).map(p => spotOn(p) ? `<a ${spotTo(p)}>${esc(WHERE[p].name)}</a>` : esc(WHERE[p].name)), ...(n.regions || []).map(r => esc(REGIONS[r]) + " region")].join(", ");
const checkedOn = n => isOld(n) ? `<p class="old-news">We last checked this on ${dayName(n.checked)}. Ask before you go.</p>` : "";
const newsFrom = n => `<p class="news-from">${n.sources.map(s => out(s.link, esc(s.by))).join("<span>, </span>")}</p>`;
const newsRow = (n, h = "h3", here = "") => `<li class="news-row ${n.kind}"><p class="news-kind">${KINDS[n.kind]}<time datetime="${n.from}">${dayName(n.from)}</time></p><div><${h}>${esc(n.title)}</${h}><p>${esc(n.text)}</p>${checkedOn(n)}${here && n.places?.length === 1 && n.places[0] === here ? "" : `<p class="news-where">${whereTo(n)}</p>`}${newsFrom(n)}</div>${miniNews(n)}</li>`;
function newsCard(n) { // something is closed or not allowed: with a picture, because people should recognize the place
  const id = n.places.find(spotOn), pic = PHOTOS[id], still = n.pic || INFO[id].pic;
  return `<li class="news-card"><a class="pic" ${spotTo(id)} tabindex="-1" aria-hidden="true">${pic && !n.pic ? `<img src="${pic.src(960)}" alt="" loading="lazy">` : `<img src="https://i.ytimg.com/vi/${still.id}/${still.frame}.jpg" alt="" loading="lazy" style="object-position:50% ${still.y ?? 50}%">`}</a><p class="news-kind">${KINDS[n.kind]}<time datetime="${n.from}">since ${dayName(n.from)}</time></p><h3><a ${spotTo(id)}>${esc(n.title)}</a></h3><p>${esc(n.text)}</p>${checkedOn(n)}${newsFrom(n)}${miniNews(n)}</li>`;
}

/* Is the museum open that day? */
function openOn(m, d) {
  if (m.news) { const n = newsNow().find(n => n.id === m.news); return n && !isOld(n) ? ["shut", "Closed"] : ["ask", "Ask first"]; }
  const w = weekday(d), last = w === 5 && new Date(Date.parse(d) + 7 * DAY).getUTCMonth() !== new Date(d).getUTCMonth();
  if (m.off.includes(w) || m.lastFriday && last) return ["shut", "Closed"];
  const h = HOLIDAYS.find(([a, b]) => d >= a && d <= b);
  return h ? ["ask", "Ask first"] : m.unsure?.includes(w) ? ["ask", "Ask first"] : ["yes", "Normally open"];
}
function museums(id) {
  const list = HOURS.filter(m => !id || m.place === id || WHERE[id].part === m.place); if (!list.length) return "";
  const days = [...Array(10).keys()].map(bishkekDay), d = days.includes(news.day) ? news.day : days[0], h = HOLIDAYS.find(([a, b]) => d >= a && d <= b);
  return `<div class="pick-day" role="group" aria-label="Which day?">${days.map((x, i) => `<button data-newsday="${x}" aria-pressed="${x === d}"><span>${i ? WEEK[weekday(x)].slice(0, 3) : "Today"}</span><strong>${+x.slice(8)}</strong><span>${MONTHS[x.slice(5, 7) - 1]}</span></button>`).join("")}</div>
    ${h ? `<p class="heads"><strong>${h[2]}.</strong> Museums can be closed that day even if their normal hours say something else. Call first.</p>` : ""}
    <ul class="museums">${list.map(m => { const [k, word] = openOn(m, d); return `<li><b class="is ${k}">${word}</b><div><strong>${esc(m.name)}</strong><p>${esc(m.rule)}${m.hours && k !== "shut" ? `. Hours: ${esc(m.hours)}` : ""}</p></div><p class="news-from">${m.phone ? `<a href="tel:${m.phone.replace(/[^+\d]/g, "")}">${m.phone}</a>` : ""}${(m.sources || []).map(s => out(s.link, esc(s.by))).join("<span>, </span>")}</p></li>`; }).join("")}</ul>`;
}

/* How it is right now */
const skyWord = c => c === 0 ? "Clear" : c <= 2 ? "Some clouds" : c === 3 ? "Cloudy" : c <= 48 ? "Fog" : c <= 57 ? "Drizzle" : c <= 67 ? "Rain" : c <= 77 ? "Snow" : c <= 82 ? "Showers" : c <= 86 ? "Snow showers" : "Thunderstorm";
const AIR_IDS = () => Object.keys(INFO).filter(spotOn);
const cold = t => { const n = Math.round(t); return n < 0 ? `−${-n}°C` : `${n || 0}°C`; };
const snowSoon = a => a.snow < 1 ? a.snow > .05 || skyWord(a.sky).startsWith("Snow") ? "Less than 1 cm of snow" : "No snow" : `${Math.round(a.snow)} cm of snow`;
function airTable(id) {
  const ids = AIR_IDS().filter(k => news.air[k] && (!id || k === id || WHERE[id].part === k)); if (!ids.length) return news.airBad ? `<p>We couldn't get the weather just now.</p>` : `<p>Getting the weather.</p>`;
  return `<div class="table-box"><table class="air"><thead><tr><th scope="col">Place</th><th scope="col">Now</th><th scope="col">Coldest, next 3 days</th><th scope="col">Snow, next 3 days</th><th scope="col">Strongest wind, next 24 hours</th></tr></thead><tbody>${ids.map(k => { const a = news.air[k]; return `<tr><th scope="row"><a ${spotTo(k)}>${esc(WHERE[k].name)}</a></th><td><strong>${cold(a.now)}</strong> ${skyWord(a.sky)}</td><td>${cold(a.min)}</td><td class="${a.snow >= 15 ? "much" : ""}">${snowSoon(a)}</td><td class="${a.wind >= 60 ? "much" : ""}">${Math.round(a.wind)} km/h</td></tr>`; }).join("")}</tbody></table></div>
    <p class="small-note">Calculated for each place by ${out("https://open-meteo.com/", "Open-Meteo.com")}, not measured there. In the mountains it can be quite different from one valley to the next.</p>`;
}

/* The page and the smaller spots. Each one is a box that gets drawn again when something new comes in */
function newsPage() {
  const id = news.place, region = REGION_OF[id] || "", list = newsNow().filter(n => !id || touches(n, id)), shut = list.filter(n => n.short), rest = list.filter(n => !n.short), warn = warnings(region), av = slides(region), old = daysFrom(NEWS_CHECKED, bishkekDay()) > 3, name = id ? WHERE[id].name : "";
  const part = (title, note, html) => `<section class="news-part"><header><h2>${title}</h2>${note ? `<p>${note}</p>` : ""}</header><div>${html}</div></section>`, read = !NEWS_EXAMPLE && fresh("storm") && news.live.storm.read, meteo = out("https://meteo.kg/ru/alarms", "the government's weather service"), hours = museums(id);
  return `<header class="news-head"><div><h1 tabindex="-1">What's happening now</h1><p>Closed places, snow, roads and borders in Kyrgyzstan. We checked the closures on ${dayName(NEWS_CHECKED)}${read ? ` and read the warnings ${ago(read)}` : ""}.</p>${old ? `<p class="heads">That's ${daysFrom(NEWS_CHECKED, bishkekDay())} days ago, so something may have changed. Ask before you go.</p>` : ""}</div>
      <label>Where are you going?<select data-newsplace><option value="">All of Kyrgyzstan</option>${AIR_IDS().map(k => `<option value="${k}"${k === id ? " selected" : ""}>${esc(WHERE[k].name)}</option>`).join("")}</select></label></header>
    ${newsMapPart()}
    ${part("Weather warnings", `From ${meteo}. ${region ? `For the whole ${esc(REGIONS[region])} region.` : ""}`, warn.length || av.length ? `${exampleNote()}<ul class="warns">${av.map(slideRow).join("")}${warn.map(o => warnRow(o, !!region)).join("")}</ul>${!NEWS_EXAMPLE && fresh("avalanche") && !av.length ? `<p class="small-note">There's no avalanche warning out${region ? " near the places we show here" : ""} right now. That doesn't make every slope safe.</p>` : ""}`
      : fresh("storm") ? `<p class="calm">No warnings${region ? ` for the ${esc(REGIONS[region])} region` : ""} ${NEWS_EXAMPLE ? `on ${dayName(exampleDay())}` : "right now"}.</p>${exampleNote()}` : `<p class="calm">${news.live || news.done ? `We couldn't get today's warnings. Look at ${out("https://meteo.kg/ru/alarms", "the weather service's own page")} before you leave.` : "Getting the warnings."}</p>`)}
    ${shut.length ? `<section class="news-part wide"><header><h2>Closed or not allowed</h2></header><ul class="news-cards">${shut.map(newsCard).join("")}</ul></section>` : id ? part("Closed or not allowed", "", `<p class="calm">We know of nothing that's closed at ${esc(name)}. We don't hear about everything, so call ahead if you're going for one thing only.</p>`) : ""}
    ${rest.length ? part("Good to know this week", "", `<ul class="news-list">${rest.map(n => newsRow(n)).join("")}</ul>`) : ""}
    ${hours ? part("Is it open that day?", "Pick the day you want to go.", hours) : ""}
    ${part(id ? "The weather there" : "The weather at each place", news.airAt ? `From ${ago(news.airAt)}` : "", airTable(id))}
    ${part("Check it yourself", "", `<ul class="news-links"><li>${out("tel:112", "112")}<span>The emergency number</span></li><li>${out("https://meteo.kg/ru/alarms", "Storm warnings")}<span>Map of the weather service, in Russian</span></li><li>${out("https://meteo.kg/ru/avalanche-warning", "Avalanche danger")}<span>Map of the weather service, in Russian</span></li><li>${out("https://www.mchs.gov.kg/ru/news/", "Emergency ministry")}<span>Its own news, in Russian</span></li><li>${out("https://www.gov.uk/foreign-travel-advice/kyrgyzstan", "UK travel advice")}<span>In English</span></li></ul>`)}
    <footer class="news-foot">${shut.some(n => PHOTOS[n.places[0]]) ? credit(shut.map(n => n.places[0]).filter(k => PHOTOS[k])) : ""}${shapeCredit}</footer>`;
}
function newsHome() { // the most serious warning, and what somebody planning a trip has to know first
  const w = nowWarnings()[0], list = newsNow().slice(0, w ? 3 : 4); if (!list.length && !w) return "";
  return `<header><h2>Happening now</h2><a class="see-all" href="#news" data-go="news">All news</a></header><ul class="news-short">${w ? `<li><a href="#news" data-newsshow="${esc(warnKey(w))}">${miniSvg(mapOfWarning(w))}<span class="news-kind">${w.top ? `${w.top[0].toUpperCase() + w.top.slice(1)} warning` : "Weather"}</span><strong>${esc(w.text)}</strong><span>${esc(andList(Object.values(w.by).flat().map(r => REGIONS[r])))}</span></a></li>` : ""}${list.map(n => `<li class="${n.kind}"><a href="#news" ${hasMap(mapOf(n)) ? `data-newsshow="${n.id}">${miniSvg(mapOf(n))}` : `data-go="news">`}<span class="news-kind">${KINDS[n.kind]}</span><strong>${esc(n.title)}</strong><span>${n.all ? "All of Kyrgyzstan" : esc(andList([...(n.places || []).map(p => WHERE[p].name), ...(n.regions || []).map(r => REGIONS[r])]))}</span></a></li>`).join("")}</ul>${shapeCredit}`;
}
function newsSpot(id) { // on the page of a place
  const list = newsNow().filter(n => isAbout(n, id)), wide = newsNow().filter(n => !isAbout(n, id) && touches(n, id)), warn = nowWarnings(REGION_OF[id]), av = nowSlides(REGION_OF[id]), a = news.air[id];
  if (!list.length && !warn.length && !av.length && !wide.length && !a) return "";
  return `<h2>Right now</h2>${list.length ? `<ul class="news-list">${list.map(n => newsRow(n, "h3", id)).join("")}</ul>` : ""}${a ? `<p class="air-line"><strong>${cold(a.now)}</strong> ${skyWord(a.sky)}. ${snowSoon(a)} expected in the next 3 days.</p>` : ""}${av.length || warn.length ? `<ul class="warns">${av.map(slideRow).join("")}${warn.map(w => `<li>${levelMark(w.top)}<div><strong${w.known ? "" : ` lang="ru"`}>${esc(w.text)}</strong><p>${esc([w.when, `${REGIONS[REGION_OF[id]]} region`].filter(Boolean).join(". "))}</p></div>${miniWarning(warnings().find(o => warnKey(o) === warnKey(w)) || w)}</li>`).join("")}</ul>` : ""}${NEWS_EXAMPLE ? `<p class="air-line">Before you leave, look at ${out("https://meteo.kg/ru/alarms", "today's weather warnings")} from the government's weather service. The page is in Russian.</p>` : ""}
    <p class="more-news">${wide.length ? `Also for this area: ${wide.map(n => esc(n.title)).join(". ")}. ` : ""}<a href="#news" data-newsat="${id}">All news for ${esc(WHERE[id].name)}</a></p>${list.length || warn.length ? shapeCredit : ""}`;
}
function newsTrip() { // on "My trip": what is closed or not allowed at the places they saved
  const ids = [...new Set(planItems().map(p => p.k.startsWith("place-") ? p.k.slice(6) : p.k.startsWith("watch-") ? WATCH.find(r => r.id === p.k.slice(6))?.place : EXPERIENCES.find(x => x.id === p.k.split(".")[0])?.place).filter(id => id && WHERE[id] && !WHERE[id].none))];
  const list = newsNow().filter(n => ids.some(id => isAbout(n, id))); return list.length ? `<h3>News about these places</h3><ul class="news-list">${list.map(n => newsRow(n, "h4")).join("")}</ul>${shapeCredit}` : "";
}
const NEWS_SPOTS = { page: newsPage, home: newsHome, spot: newsSpot, trip: newsTrip };
const newsBox = (name, id = "") => `<div class="news-${name}" data-news="${name}" data-id="${id}">${news.on ? NEWS_SPOTS[name](id) : ""}</div>`;
function drawNews() { // keeps the keyboard where it was
  const f = document.activeElement?.dataset || {}, again = f.newsday ? `[data-newsday="${f.newsday}"]` : "newsplace" in f ? "[data-newsplace]" : "";
  document.querySelectorAll("[data-news]").forEach(b => { b.innerHTML = NEWS_SPOTS[b.dataset.news](b.dataset.id); }); placeNewsMap(); if (again) document.querySelector(again)?.focus({ preventScroll: true });
}

/* Getting it */
async function getNews() {
  if (!WEB || Date.now() - news.asked < 6e5) return; news.asked = Date.now();
  const read = async u => { const r = await fetch(u, { cache: "no-cache" }); if (!r.ok) throw r.status; return r.json(); };
  for (const u of !NEWS_EXAMPLE && /\.github\.io$/.test(location.hostname) ? [LIVE_NEWS, FILES + "news-live.json"] : [FILES + "news-live.json"]) try { news.live = await read(u); break; } catch {}
  news.done = true; drawNews();
}
async function getAir() {
  if (!WEB || Date.now() - news.airAt < 18e5) return; const ids = AIR_IDS(), all = k => ids.map(id => WHERE[id][k]).join(","); news.airAt = Date.now();
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${all("lat")}&longitude=${all("lon")}&current=temperature_2m,weather_code&hourly=temperature_2m,snowfall,wind_gusts_10m&forecast_hours=72&timezone=Asia%2FBishkek`); if (!r.ok) throw r.status;
    (await r.json()).forEach((w, i) => { news.air[ids[i]] = { now: w.current.temperature_2m, sky: w.current.weather_code, min: Math.min(...w.hourly.temperature_2m), snow: w.hourly.snowfall.reduce((a, b) => a + b, 0), wind: Math.max(...w.hourly.wind_gusts_10m.slice(0, 24)) }; }); news.airBad = false;
  } catch { news.airAt = 0; news.airBad = true; }
  drawNews();
}
const freshNews = () => { placeNewsMap(); getNews(); if (["news", "place"].includes(document.body.dataset.view)) getAir(); }; // called from showView()
document.addEventListener("visibilitychange", () => { if (!document.hidden && news.on) freshNews(); });
document.addEventListener("change", e => { if (e.target.matches?.("[data-newsplace]")) { news.place = e.target.value; drawNews(); } });
document.addEventListener("click", e => {
  const b = e.target.closest?.("[data-newsday], [data-newsat]"); if (!b) return;
  if (b.dataset.newsday) { news.day = b.dataset.newsday; return drawNews(); }
  if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); news.place = b.dataset.newsat; goView("news");
});
