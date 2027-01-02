// What was added or changed, newest first. whats-new.html shows this list, and its links open a page with the new parts marked.
// For each publish: add one block at the top. parts: [id of the part without "spot-", or the id of something inside a part, what it is]. Without parts the link just opens the page.
const WHATS_NEW = [
  { id: "marks", date: "2 January 2027", title: "Statues, landmarks and parks of Bishkek", kind: "New page", page: "guide/bishkek-landmarks/", text: "Find out which statue you saw, and walk past twelve of them.",
    parts: [["seen", "What did you see? Press what you remember"], ["walk", "The walk, with a map that moves along"], ["parks", "Which park is for you?"], ["mosaics", "Soviet mosaics you can still see"], ["new", "What older guides have wrong"], ["know", "Going into a mosque, and photos"]] },
  { id: "bazaars", date: "2 January 2027", title: "The bazaars of Bishkek", kind: "New page", page: "guide/bishkek-bazaars/", text: "Seven markets, and two maps that show what is sold where.",
    parts: [["which", "The seven markets compared"], ["find", "What are you looking for?"], ["osh", "Map of Osh Bazaar"], ["dordoi", "Map of Dordoi"], ["new", "What older guides have wrong"], ["where", "All markets on a city map"]] },
  { id: "oshmap", date: "2 January 2027", title: "Osh Bazaar", kind: "Changed", page: "sights/osh-bazaar/", text: "Only one thing is new here.", parts: [["plan-osh", "The map of the bazaar"]] },
  { id: "food", date: "2 January 2027", title: "What to eat in Kyrgyzstan", kind: "New page", page: "guide/what-to-eat/", text: "15 dishes with pictures and prices.",
    parts: [["menu", "The picture menu, with a filter for what you don't eat"], ["card", "A card in Russian for the cook"], ["drinks", "Drinks"], ["cost", "What a meal costs"], ["where", "Where to eat what"], ["guest", "As a guest"], ["tummy", "Water and your stomach"]] },
  { id: "safe", date: "2 January 2027", title: "Is Kyrgyzstan safe?", kind: "New page", page: "guide/is-kyrgyzstan-safe/", text: "What goes wrong, what four governments say, and who to call.",
    parts: [["watch", "What to watch for, by kind of trip"], ["call", "Who to call"], ["says", "What governments say"], ["area", "The border area on a map"], ["women", "Women travelling alone"]] },
  { id: "oshbazaar", date: "2 January 2027", title: "Osh Bazaar", kind: "New page", page: "sights/osh-bazaar/", text: "Prices, opening days and the move in spring 2027.", parts: [["buy", "What to buy, and what it costs"], ["open", "When it's open"], ["move", "The move in 2027"]] },
  { id: "square", date: "2 January 2027", title: "Ala-Too Square", kind: "New page", page: "sights/ala-too-square/", text: "The guards, the museum and the winter fair.", parts: [["guard", "When the guards change"], ["see", "What to see"], ["new", "What changed since 2024"], ["museum", "The museum"]] },
  { id: "when", date: "2 January 2027", title: "When to go", kind: "New page", page: "guide/when-to-go/", text: "All months and all places next to each other.", parts: [["month", "Month by month"], ["places", "Every place in every month"], ["weather", "The weather"], ["days", "Festivals in 2027"]] },
  { id: "songkul", date: "2 January 2027", title: "The Song-Kul horse trek", kind: "New page", page: "trips/song-kul-horse-trek/", text: "What the trip costs, day by day, and who runs it.", parts: [["cost", "The whole cost"], ["days", "Day by day"], ["can", "Can you do it?"], ["ask", "What to ask before you book"]] },
  { id: "reels", date: "1 January 2027", title: "Reels on the phone", kind: "Changed", page: "#reels", text: "Tap the video to pause it, press a price to change the currency, and press the small map to open the trip. Best seen on a phone." }
];

/* On a page that was opened with ?new=bazaars.osh: the new parts get a label, and a bar at the bottom goes from one to the next */
(() => {
  const ask = new URLSearchParams(location.search).get("new"); if (!ask) return;
  const [id, first] = ask.split("."), log = WHATS_NEW.find(x => x.id === id); if (!log || !log.parts) return;
  const ids = log.parts.map(p => p[0]), spotOf = i => document.getElementById("spot-" + i) || document.getElementById(i), path = location.pathname; let at = Math.max(0, ids.indexOf(first));
  const look = document.createElement("style"), bar = document.createElement("div"); bar.className = "new-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "What's new on this page");
  look.textContent = `${ids.map(i => `#spot-${i} > h2::before, #${i}::before`).join(",")} { content:"New"; display:table; width:max-content; justify-self:start; margin-bottom:8px; padding:3px 10px; border-radius:6px; background:#ffd23f; color:#111; font-size:.85rem; font-weight:700; letter-spacing:0; }
    .new-bar { position:fixed; z-index:900; left:50%; bottom:calc(16px + env(safe-area-inset-bottom)); transform:translateX(-50%); display:flex; align-items:center; gap:6px; width:max-content; max-width:calc(100vw - 20px); padding:7px; border-radius:16px; background:#ffd23f; color:#111; box-shadow:0 6px 24px #0007; }
    .new-bar p { margin:0; padding:0 8px; font-weight:600; line-height:1.25; } .new-bar small { display:block; font-weight:500; } .new-bar :is(button, a) { flex:none; display:grid; place-items:center; min-width:44px; min-height:44px; padding:0 12px; border-radius:11px; background:#111; color:#fff; font-weight:600; text-decoration:none; } .new-bar button:disabled { opacity:.3; } .new-bar .new-shut { background:none; color:#111; padding:0; font-size:1.5rem; }
    .new-bar .less { display:none; }
    @media (max-width:799px) { .new-bar { bottom:calc(76px + env(safe-area-inset-bottom)); } .new-bar .less { display:inline; } .new-bar .more { display:none; } }`;
  const go = (n, smooth) => { at = n; draw(); spotOf(ids[n])?.scrollIntoView({ behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" }); };
  const draw = () => { { const one = ids.length < 2, step = (n, sign, name, off) => one ? "" : `<button data-n="${n}" aria-label="${name}"${off ? " disabled" : ""}>${sign}</button>`;
    bar.innerHTML = `${step(-1, "←", "The one before", !at)}<p><small>${one ? "New here" : `New, ${at + 1} of ${ids.length}`}</small>${log.parts[at][1]}</p>${step(1, "→", "The next one", at === ids.length - 1)}<a href="whats-new.html" aria-label="All changes"><span class="more">All changes</span><span class="less">List</span></a><button class="new-shut" data-n="0" aria-label="Close">×</button>`; }; };
  const end = () => { look.remove(); bar.remove(); watch.disconnect(); };
  const watch = new MutationObserver(() => { if (location.pathname !== path) end(); }); // somebody went on to another page of the site
  bar.onclick = e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); b.dataset.n === "0" ? end() : go(at + +b.dataset.n, true); };
  addEventListener("load", () => {
    if (location.pathname !== path) return;
    document.head.append(look); document.body.append(bar); go(at); let moved = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => moved = true, { once: true, passive: true }));
    setTimeout(() => moved || go(at), 900); setTimeout(() => moved || go(at), 2200); // pictures above it can still push it down
    const panel = document.querySelector("#panel"); if (panel) watch.observe(panel, { childList: true });
  });
})();
