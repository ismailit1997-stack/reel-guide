// The bold version of the site: red, sun yellow and white. It lives in bold/, and make-pages.mjs writes the pages there.
// Everything works with the site's own code. This file only changes the front page, and bold.css the colours and the letters.
// It's loaded just before feed.js, the last file, because that one starts the page.

const BOLD_FRONT = ["ala-kul", ...ON_FRONT]; // the big places on the front page: the four of the site, after the lake everybody asks about
const boldRow = (title, tag) => `<section class="part"><header><h2>${title}</h2>${loudButton()}<button class="see-all" data-alltag="${tag}">See all</button></header>${strip(WATCH.filter(r => r.tags?.includes(tag) && !r.wide && WHERE[r.place] && !WHERE[r.place].none).slice(0, 12))}</section>`;
function boldMap() { // the whole country with every place, each a link to its page
  const ids = Object.keys(INFO).filter(spotOn), dots = ids.map(id => { const [x, y] = project(WHERE[id]), big = (BOLD_FRONT.includes(id) || ["osh", "karakol", "tash-rabat", "talas", "arslanbob"].includes(id)) && !["ala-kul", "ala-archa"].includes(id), name = id === "osh" ? "Osh" : WHERE[id].name.split(",")[0].replace(/ \(.*/, "").replace(" lake", ""), end = x > 92;
    return `<a ${spotTo(id)} aria-label="${esc(WHERE[id].name)}"${big ? ` class="big"` : ""}><circle class="hit" cx="${x}" cy="${y}" r="3.6"/><circle cx="${x}" cy="${y}" r="${big ? 1.5 : 1}"/><text x="${x + (end ? -2.6 : 2.6)}" y="${y + 1.1}"${end ? ` text-anchor="end"` : ""}>${esc(name)}</text></a>`; }).sort((a, b) => a.includes(`class="big"`) - b.includes(`class="big"`)).join("");
  return `<svg class="bold-map" viewBox="-2 -1 117 59" role="group" aria-label="Map of the places"><path class="land" d="${shape(OUTLINE)}"/>${Object.values(LAKES).map(l => `<path class="lake" d="${shape(l)}"/>`).join("")}${dots}</svg>`;
}
const siteFront = frontView;
frontView = () => { // the site's own front page, in another order and with the rows the bold version always had
  const html = siteFront(), cut = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a); if (a < 0 || b < 0) throw new Error("bold.js: the front page in home.js has no " + from); return html.slice(a, b); };
  const first = cut(`<section class="first">`, `<section class="part going"`).replace("Saw it in a reel?", `Saw it in a reel? <span class="go-word">Go.</span>`);
  return first + cut(`<section class="part going"`, `<section class="part"><header><h2>Reels from`) + BOLD_FRONT.map(id => band(id, bandWith(id))).join("")
    + cut(`<p class="more-places">`, `<section class="part now-part">`) + cut(`<section class="part"><header><h2>Reels from`, `<section class="band"`)
    + boldRow("Snow and frozen lakes", "Snow") + boldRow("On horseback", "Horses") + boldRow("What people eat", "Food") + cut(`<section class="part now-part">`, `<section class="part"><header><h2>More to look at`)
    + `<section class="part map-part"><header><h2>Where it all is</h2><a class="see-all" href="#map" data-go="map">See the reels on the map</a></header>${boldMap()}</section>`
    + html.slice(html.indexOf(`<section class="part"><header><h2>More to look at`));
};
