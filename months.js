// Two parts about the time of year:
// 1. "When are you going?" on the front page: choose a month and how many days there are, and only the places that fit stay.
//    It uses the same month and days as the reels and the map (state.month and state.days).
// 2. The month buttons at every place (band() in home.js): the big photo, the words and the reels change to that time of year.
// The pictures, texts and the season of every reel are in seasons.js. directions/g.html has its own copy of this code.
WATCH.push(...SEASON_WATCH.filter(r => !WATCH.some(x => x.id === r.id))); Object.assign(STILLS, SEASON_STILLS); // the reels from other times of the year are ordinary reels too

const seasons = (() => {
  const every = () => [...BIG, ...Object.keys(INFO).filter(id => spotOn(id) && !BIG.includes(id))];
  const move = () => !calm.matches;

  /* When are you going? */
  const going = { all: false, cols: 0 };
  const works = (id, m = state.month, d = state.days) => (!d || d === 7 || WHERE[id].days <= d) && (!m || spotMonths(id).includes(m));
  const isBest = id => !!state.month && spotBest(id).includes(state.month);
  const shortDays = id => WHERE[id].days === 1 ? id === "bishkek" ? "One day is enough" : "Day trip from Bishkek" : `${WHERE[id].days} days from Bishkek`;
  const columns = () => innerWidth > 1240 ? 6 : innerWidth > 799 ? 4 : 2;
  const goingPart = () => `<section class="part going" id="going"><header><h2>When are you going?</h2><label class="when">How many days?<select id="going-days">${["Any"].concat(DAYS.slice(1)).map((d, i) => `<option value="${i}">${d}</option>`).join("")}</select></label></header>
    <div class="going-months" role="group" aria-label="Which month?">${LONG.map((m, i) => `<button data-goingmonth="${i + 1}"><strong>${m}</strong><span>${count(every().filter(id => works(id, i + 1, 0)).length, "place")}</span></button>`).join("")}</div>
    <div class="going-row"><p class="going-said" role="status">Choose a month to see which places you can go to.</p><button class="see-all" data-goingreels hidden></button><button class="see-all" data-goingclear hidden>Clear</button></div>
    <ul class="cards places">${every().map((id, i) => `<li data-place="${id}"${i > 3 ? " hidden" : ""}><a ${spotTo(id)}><span class="pic">${usual(id)}</span><strong>${esc(WHERE[id].name)}</strong><span class="fit"></span><span>${shortDays(id)}</span></a></li>`).join("")}</ul>
    <p class="going-not"></p>
    <p class="going-more"><button class="go second" data-goingall>See all ${every().length} places</button></p></section>`;
  const usual = id => PHOTOS[id] ? `<img src="${PHOTOS[id].src(500)}" alt="" loading="lazy">` : shotOf(upright(id)[0]);
  function cardPic(card, id, m) { // the picture follows the month too, so January doesn't show a summer meadow
    const box = card.querySelector(".pic"), p = m && picFor(id, m), key = p ? picUrl(p, 500) : ""; if ((box.dataset.is || "") === key) return; box.dataset.is = key;
    if (!p) return void (box.innerHTML = usual(id));
    const img = new Image(); img.alt = ""; img.style.objectPosition = `50% ${p.y ?? 50}%`;
    img.onload = () => { if (box.dataset.is === key) box.replaceChildren(img); }; img.onerror = () => { if (box.dataset.is === key) box.innerHTML = usual(id); }; img.src = key;
  }
  function drawGoing(moving) {
    const box = $("#going"); if (!box) return;
    const all = every(), m = state.month, d = state.days, list = box.querySelector(".cards"), cards = allOf("li", list), place = c => { const b = c.getBoundingClientRect(); return [b.left, b.top]; };
    const was = new Map(cards.filter(c => !c.hidden).map(c => [c, place(c)]));
    going.cols = columns(); const few = going.cols === 6 ? 6 : 4;
    const ok = all.filter(id => works(id)).sort((a, b) => isBest(b) - isBest(a) || all.indexOf(a) - all.indexOf(b)), show = going.all ? 99 : few;
    allOf("[data-goingmonth]", box).forEach(b => { const x = +b.dataset.goingmonth; b.setAttribute("aria-pressed", x === m); b.querySelector("span").textContent = count(all.filter(id => works(id, x)).length, "place"); });
    box.querySelector("#going-days").value = d;
    cards.forEach(c => { c.hidden = true; });
    ok.forEach((id, i) => { const c = cards.find(c => c.dataset.place === id), f = c.querySelector(".fit"); list.append(c); c.hidden = i >= show; if (!c.hidden) cardPic(c, id, m); f.hidden = !m; f.classList.toggle("best", isBest(id)); f.textContent = isBest(id) ? "Best time" : spotBest(id).length ? "Possible" : "Works all year"; });
    const when = [m && "in " + LONG[m - 1], d && (d === 7 ? "with a week or more" : `with ${count(d, "day")}`)].filter(Boolean).join(" ");
    box.querySelector(".going-said").innerHTML = !when ? "Choose a month to see which places you can go to." : ok.length ? `<strong>${ok.length} of ${all.length} places</strong> ${ok.length === 1 ? "works" : "work"} ${when}.${d && ok.length > 1 ? " Each one fits by itself, not all in one trip." : ""}` : `None of our places work ${when}. Try another month or more days.`;
    const name = id => `<a ${spotTo(id)}>${esc(WHERE[id].name)}</a>`, wrong = m ? all.filter(id => !spotMonths(id).includes(m)) : [], long = all.filter(id => !works(id) && !wrong.includes(id));
    box.querySelector(".going-not").innerHTML = !going.all ? "" : [wrong.length && `Not in ${LONG[m - 1]}: ${wrong.map(name).join(", ")}.`, long.length && `Needs more days: ${long.map(id => `${name(id)} (${WHERE[id].days})`).join(", ")}.`].filter(Boolean).join("<br>");
    const n = when ? WATCH.filter(r => fitsTrip(r)).length : 0, reels = box.querySelector("[data-goingreels]"), more = box.querySelector("[data-goingall]");
    reels.hidden = !n; reels.textContent = n === 1 ? "Watch the reel" : `Watch the ${n} reels`;
    more.hidden = ok.length <= few; more.textContent = going.all ? "Show fewer places" : `See all ${ok.length} places`; more.setAttribute("aria-expanded", going.all);
    box.querySelector("[data-goingclear]").hidden = !when;
    if (moving && move()) cards.forEach(c => { if (c.hidden) return; const a = was.get(c), b = place(c); if (!a) c.animate([{ opacity: 0 }, {}], { duration: 280 }); else if (a[0] !== b[0] || a[1] !== b[1]) c.animate([{ transform: `translate(${a[0] - b[0]}px,${a[1] - b[1]}px)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }); });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest?.("#going button"); if (!b) return; const d = b.dataset;
    if ("goingreels" in d) { clearPick(); ask.gone = true; return openWatch(watchList()[0].id); }
    if ("goingall" in d) { going.all = !going.all; drawGoing(true); if (!going.all) $("#going").scrollIntoView({ block: "nearest" }); return; }
    if (d.goingmonth) state.month = state.month === +d.goingmonth ? 0 : +d.goingmonth;
    if ("goingclear" in d) { clearTrip(); going.all = false; }
    ask.gone = true; paintTrip(); drawGoing(true);
    if ("goingclear" in d) $("#going button").focus({ preventScroll: true }); // the button that had the focus is gone
  });
  document.addEventListener("change", e => { if (e.target.id !== "going-days") return; state.days = +e.target.value; ask.gone = true; paintTrip(); drawGoing(true); });
  addEventListener("resize", () => { if (columns() !== going.cols) drawGoing(); });

  /* Press a month at a place */
  const seasonOf = m => Math.floor(m % 12 / 3), apart = (a, b) => Math.min(Math.abs(a - b), 12 - Math.abs(a - b)), KNOWN = { month: 0, season: 1, looks: 2 };
  const partOf = (id, m) => INFO[id].year.find(y => y.m.includes(m)) || { m: [m] }; // the months that are alike at this place
  // Under 3: it fits this month (0 = the date is known, 1 = the creator says the season, 2 = it looks like it). Over 3: how far away it is. 99: not known
  const fitTo = (id, x, m) => !x.m.length ? 99 : x.m.includes(m) ? KNOWN[x.sure] + (x.m.length > 4 ? .05 : 0) : x.like?.includes(m) ? 3 : 3 + KNOWN[x.sure] / 10 + Math.min(...x.m.map(a => apart(a, m) + (partOf(id, m).m.includes(a) ? 0 : 1.5)));
  const low = s => /^\d/.test(s) || LONG.some(m => s.startsWith(m)) ? s : s[0].toLowerCase() + s.slice(1);
  const when = s => (/^\d/.test(s) ? "on " : /^the /i.test(s) ? "during " : "in ") + low(s);
  const filmed = s => s.sure === "looks" ? "Looks like " + low(s.is) : s.sure === "none" || s.sure === "any" ? s.is : "Filmed " + when(s.is);
  const reelSeason = r => SEASON_REELS[r.id] || { m: [], sure: "none", is: "Month not known" };
  function light(id, m) { // hours between sunrise and sunset in the middle of the month
    const rad = Math.PI / 180, d = 23.44 * Math.sin(2 * Math.PI * (284 + 30.4 * (m - 1) + 15) / 365) * rad, f = WHERE[id].lat * rad;
    return Math.round(2 * Math.acos((Math.sin(-.833 * rad) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d))) / rad / 15);
  }
  const picFor = (id, m) => [...SEASON_PICS[id] || []].sort((a, b) => fitTo(id, a, m) - fitTo(id, b, m))[0];
  const picUrl = (p, w) => p.reel ? `https://i.ytimg.com/vi/${p.reel}/${p.frame}.jpg` : commons(p.src[0], p.src[1], w || p.src[2]);
  function picSays(p, m) {
    const from = p.sure === "none" ? "We don't know which month this picture is from. There's no snow in it." : !p.m.includes(m) ? `We have no picture from ${LONG[m - 1]} yet. This one ${p.sure === "looks" ? "looks like" : "is from"} ${p.on}.` : p.sure === "looks" ? `The picture looks like ${p.on}. We don't know the month.` : `${p.reel ? "Filmed" : "Photo taken"} ${when(p.on)}.${p.sure === "season" ? " We don't know the month." : ""}`;
    return `${from}${p.note ? " " + p.note : ""} ${p.reel ? `From <a href="#watch-${p.reel}" data-watch="${p.reel}">the reel by ${esc(WATCH.find(r => r.id === p.reel).by)}</a>.` : `By ${out("https://commons.wikimedia.org/wiki/File:" + p.src[1], esc(p.by))}, ${out(p.licUrl, esc(p.lic))}, cropped.`}`;
  }
  function reelsFor(id, m) {
    const l = upright(id).map(r => ({ r, s: reelSeason(r), n: fitTo(id, reelSeason(r), m) })).sort((a, b) => a.n - b.n), hit = l.filter(x => x.n < 3 || seasonOf(m) === 0 && x.n < 6 && x.s.m.some(a => seasonOf(a) === 0)), known = l.filter(x => x.n < 99), any = l.filter(x => x.s.sure === "any"), none = l.filter(x => x.s.sure === "none");
    if (hit[0]?.n < 3) return { say: hit.length > 1 ? "Reels from this time of year" : "A reel from this time of year", l: hit.slice(0, 3) };
    if (any.length && !(known[0]?.n < 5)) return { say: `We have no outdoor reel from ${LONG[m - 1]} yet. These show the food and the town.`, l: any.slice(0, 3) };
    if (!known.length) return { say: "We don't know which month these were filmed. There's no snow in them.", l: none.slice(0, 3) };
    const by = known.filter(x => x.n <= known[0].n + 1), all = [...by, ...none].slice(0, 3);
    return { say: `We have no reel from ${LONG[m - 1]} yet. ${all.some(x => x.n === 99) ? "This is what we have." : all.length > 1 ? "These are the nearest we have." : "This is the nearest we have."}`, l: all };
  }
  const hint = id => `<p>Press a month to see what it's like then.${spotBest(id).length ? ` <span class="best-word">White</span> is the best time.` : ""}</p>`;
  const verdict = (id, m) => spotBest(id).includes(m) ? "One of the best months" : !spotMonths(id).includes(m) || partOf(id, m).shut ? "Not the usual season" : spotBest(id).length ? "Possible" : "Works all year";
  const buttons = id => `<div class="pick-month" role="group" aria-label="Choose a month">${LONG.map((m, i) => `<button data-mo="${i + 1}" aria-pressed="false" aria-label="${m}, ${low(verdict(id, i + 1))}"${spotBest(id).includes(i + 1) ? ` class="best"` : spotMonths(id).includes(i + 1) ? ` class="ok"` : ""}>${MONTHS[i]}</button>`).join("")}</div><div class="month-said" aria-live="polite">${hint(id)}</div>`;
  const thumbs = l => l.map((x, i) => `<button data-swap="${x.r.id}" aria-pressed="${!i}" aria-label="Play: ${esc(x.r.title)}. ${esc(filmed(x.s))}">${shotOf(x.r)}<span>${esc(filmed(x.s))}</span></button>`).join("");
  function showReel(box, r) {
    const h = box.querySelector(".clip"), t = box.querySelector(".now-title"); t.textContent = r.title; t.dataset.watch = r.id; t.setAttribute("href", "#watch-" + r.id);
    if (h.dataset.clip === r.id) return; if (clips.host === h) stopClip(); h.dataset.clip = r.id; h.innerHTML = shotOf(r); soonClip(400);
  }
  function showPic(box, p) {
    let pic = box.querySelector(".month-pic"); if (!p) return pic?.remove();
    if (!pic) { const link = box.querySelector("a.full"); pic = document.createElement(link ? "a" : "div"); pic.className = "month-pic"; if (link) { pic.setAttribute("href", link.getAttribute("href")); pic.dataset.spot = link.dataset.spot; pic.tabIndex = -1; } box.querySelector(".clip").before(pic); }
    const img = new Image(); pic.want = img; img.alt = p.alt; img.style.objectPosition = `50% ${p.y ?? 50}%`; img.style.opacity = 0; pic.append(img);
    img.onload = () => { if (pic.want !== img) return img.remove(); img.style.opacity = 1; setTimeout(() => allOf("img", pic).forEach(x => x !== pic.want && x.remove()), 400); };
    img.onerror = () => { if (pic.want !== img) return img.remove(); if (p.reel && !img.src.includes("hqdefault")) return img.src = `https://i.ytimg.com/vi/${p.reel}/hqdefault.jpg`; pic.replaceChildren(); const c = box.querySelector(".month-said .cap"); if (c) c.textContent = "The picture for this month didn't load."; };
    img.src = picUrl(p);
  }
  function show(box, m) { // m = 0: all year again
    const id = box.dataset.band, text = box.querySelector(".band-text"), title = text.querySelector("h1, h2"), go = text.querySelector(".go"), rail = box.querySelector(".band-reels");
    box.was ||= { reel: box.querySelector(".clip").dataset.clip, rail: rail.innerHTML };
    if (!phone.matches && !box.month && m) { const top = title.getBoundingClientRect().top - text.getBoundingClientRect().top - parseFloat(getComputedStyle(text).paddingTop); text.style.justifyContent = "flex-start"; title.style.marginTop = Math.max(0, top) + "px"; } // so the months don't move away from the mouse
    if (!m) text.style.justifyContent = title.style.marginTop = "";
    box.month = m; box.classList.toggle("in-month", !!m);
    allOf("[data-mo]", box).forEach(b => b.setAttribute("aria-pressed", +b.dataset.mo === m)); if (go) go.textContent = `See how to go${m ? " in " + LONG[m - 1] : ""}`;
    const p = m && picFor(id, m), says = m && (SEASON_TEXT[id]?.[m] || partOf(id, m).text || "We found nothing about this month.");
    box.querySelector(".month-said").innerHTML = m ? `<div><strong>${LONG[m - 1]}</strong><span>${verdict(id, m)}</span><button data-mo="0">All year</button></div><p>${esc(says)} About ${light(id, m)} hours of daylight.</p>${p ? `<p class="cap">${picSays(p, m)}</p>` : ""}` : hint(id);
    showPic(box, p);
    const f = m ? reelsFor(id, m) : null, one = f?.l.length === 1;
    box.querySelector(".reel-says").textContent = f ? f.say + (one ? (/\.$/.test(f.say) ? " " : ". ") + filmed(f.l[0].s) + "." : "") : "";
    rail.innerHTML = one ? "" : f ? thumbs(f.l) : box.was.rail; showReel(box, f ? f.l[0].r : WATCH.find(r => r.id === box.was.reel));
  }
  // On a place's own page the month is the one you chose for the whole trip, so the parts below follow it
  function follow(id, m) {
    state.month = m; ask.gone = true; paintTrip(); const s = $("#panel [data-when]"); if (s) s.value = m;
    const t = document.createElement("template"); t.innerHTML = spotView(id); ["#spot-when", "#spot-do"].forEach(q => { const now = $(q), next = t.content.querySelector(q); if (now && next) now.replaceWith(next); });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest?.(".band [data-mo]"); if (!b) return;
    const box = b.closest(".band"), n = +b.dataset.mo, m = n === box.month ? 0 : n; show(box, m); if (box.closest(".panel")) follow(box.dataset.band, m);
    if (!n) box.querySelector("[data-mo]").focus({ preventScroll: true });
    if (m && box.getBoundingClientRect().top < -90) box.scrollIntoView({ block: "start", behavior: move() ? "smooth" : "auto" }); // the photo has to be in sight
  });
  // "See how to go in March" opens the place in March. This runs before the link itself does (capture)
  document.addEventListener("click", e => {
    const a = e.target.closest?.("#front .band.in-month a[data-spot]"); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    state.month = a.closest(".band").month; ask.gone = true;
  }, true);
  addEventListener("resize", () => allOf(".band.in-month .band-text").forEach(t => { t.style.justifyContent = t.querySelector("h1, h2").style.marginTop = ""; }));
  return { goingPart, drawGoing, buttons, show };
})();
