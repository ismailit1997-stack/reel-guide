// Prices in the visitor's own currency. Every price on the page can be pressed to choose another one, and the browser remembers it.
// money(text) finds the prices in som, dollars and euros in a text that went through esc(), and puts the other price behind each one
// What one of each is in som, on 1 January 2027, from ExchangeRate-API (open.er-api.com/v6/latest/KGS). Change the numbers and the date together
const RATES_ON = "1 January 2027";
const MONEY = { EUR: ["Euro", 92.687, "€"], USD: ["US dollar", 87.4355, "$"], GBP: ["British pound", 111.1605, "£"], CHF: ["Swiss franc", 100.4117, "CHF "], PLN: ["Polish zloty", 20.8842, "", " zł"], DKK: ["Danish krone", 12.396, "", " DKK"], NOK: ["Norwegian krone", 8.7593, "", " NOK"], SEK: ["Swedish krona", 8.2617, "", " SEK"],
  RUB: ["Russian rouble", 1.0492, "", " ₽"], KZT: ["Kazakh tenge", .1925, "", " ₸"], TRY: ["Turkish lira", 1.6865, "", " ₺"], AED: ["UAE dirham", 23.8078, "AED "], INR: ["Indian rupee", .934, "₹"], CNY: ["Chinese yuan", 13.0962, "CN¥"], JPY: ["Japanese yen", .5383, "¥"], KRW: ["South Korean won", .0658, "₩"],
  AUD: ["Australian dollar", 56.7279, "A$"], CAD: ["Canadian dollar", 60.6318, "C$"], KGS: ["Kyrgyz som", 1, "", " som"] };
const coin = { now: "EUR", key: "currency" };
try { const c = localStorage.getItem(coin.key); if (MONEY[c]) coin.now = c; } catch {}
function inCoin(n, from) { // rounded: the rates move, and most prices are "about" anyway
  const [, rate, before, after = ""] = MONEY[coin.now], v = n * MONEY[from][1] / rate, step = v < 100 ? 1 : v < 1000 ? 5 : v < 10000 ? 10 : 100;
  return before + (v < 10 ? (Math.round(v * 10) / 10).toFixed(2) : (Math.round(v / step) * step).toLocaleString("en-US")) + after;
}
// "KGS 1800 to 2300" is what stands in data-money. about: the big price beside a reel says "about €19" on its own line, all the others "(€19)"
function coinText(data, about) { const [from, a, mid, b] = data.split(" "); if (from === coin.now) return ""; const t = inCoin(+a, from) + (b ? ` ${mid} ${inCoin(+b, from)}` : ""); return about ? `about ${t}` : ` (${t})`; }
const PRICE = /([$€])(\d+(?:,\d{3})*(?:\.\d+)?)(?: (to|and|or) \1(\d+(?:,\d{3})*(?:\.\d+)?))?|\b(\d+(?:,\d{3})*)(?: (to|and|or) (\d+(?:,\d{3})*))? som\b/g;
function money(text, { about = false, press = true } = {}) { // press: false inside something that is a button already
  return text.replace(PRICE, (all, sign, a, mid, b, c, mid2, d) => {
    const data = [sign === "$" ? "USD" : sign ? "EUR" : "KGS", ...[a || c, mid || mid2, b || d].filter(Boolean).map(x => x.replace(/,/g, ""))].join(" ");
    return `<span class="money${about ? " big" : ""}" data-money="${data}"${press ? ` role="button" tabindex="0" title="Choose your currency"` : ""}><span>${all}</span><span class="in">${coinText(data, about)}</span></span>`;
  });
}
function paintMoney() { document.querySelectorAll("[data-money]").forEach(el => { el.querySelector(".in").textContent = coinText(el.dataset.money, el.classList.contains("big")); }); if (typeof fitSide === "function") fitSide(); }
function chooseMoney(el) {
  let box = document.getElementById("money-box");
  if (!box) {
    box = document.createElement("dialog"); box.id = "money-box"; box.setAttribute("aria-labelledby", "money-title"); document.body.append(box);
    box.addEventListener("click", e => {
      const b = e.target.closest("button"); if (e.target === box || b && "close" in b.dataset) return box.close(); if (!b?.dataset.coin) return;
      coin.now = b.dataset.coin; try { localStorage.setItem(coin.key, coin.now); } catch {} paintMoney(); box.close();
    });
  }
  box.innerHTML = `<div><header><h2 id="money-title">Show prices in</h2><button data-close aria-label="Close">×</button></header><ul>${Object.entries(MONEY).map(([c, [name, , a, b]]) => `<li><button data-coin="${c}" aria-pressed="${c === coin.now}"><b>${(a || b).trim()}</b>${name}</button></li>`).join("")}</ul>
    <p>Rounded, with the rates from ${RATES_ON}. You pay in som, or in the currency the company asks for. <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates by ExchangeRate-API</a></p></div>`;
  const held = document.body.dataset.view === "reels" && feed.tube && !feed.paused; if (held) feed.tube.pause(true); // nothing lies over a reel that plays
  box.showModal(); box.querySelector("[aria-pressed=true]").focus({ preventScroll: true }); box.onclose = () => { if (held) feed.tube?.pause(false); if (el.isConnected) el.focus({ preventScroll: true }); };
}
// First of all listeners, so a price never also does what stands around it
const pressMoney = e => { const el = e.target.closest?.(".money[role]"); if (!el) return; e.preventDefault(); e.stopPropagation(); chooseMoney(el); };
document.addEventListener("click", pressMoney, true); document.addEventListener("keydown", e => { if (["Enter", " "].includes(e.key)) pressMoney(e); }, true); // a span, not a button: a button can't break over two lines like the words around it
addEventListener("load", () => coin.now !== "EUR" && paintMoney()); // pages that came with the prices in euro already in them
