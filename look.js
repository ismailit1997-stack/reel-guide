// Three directions for the name and the looks, to compare on the real page: ?look=1, ?look=2 and ?look=3.
// Without ?look the page is as before. When one is chosen, its colors move into style.css and this file goes away.
const LOOKS = [
  { id: "kayda", name: "Kayda", mark: "Kayda?", color: "#0a5c3b", fonts: "Overpass:wght@400;600;700;900", title: "Where is that reel?", text: "“Kayda” means “where” in Kyrgyz. Paste a reel and see where it is, when to go and who can take you." },
  { id: "valley", name: "That Valley", mark: "That Valley", color: "#0e3b43", fonts: "Figtree:wght@400;500;600&family=Young+Serif", title: "Find the place in the reel", text: "Paste it and see where in Kyrgyzstan it is, when to go and who can take you." },
  { id: "shyrdak", name: "Shyrdak", mark: "Shyrdak", color: "#a8122a", fonts: "Dela+Gothic+One&family=Rubik:wght@400;500;600", title: "Paste the reel you saw", text: "See where in Kyrgyzstan it is, when to go and who can take you." }
];
const lookNow = LOOKS[+new URLSearchParams(location.search).get("look") - 1];
const brandMark = () => lookNow ? `<p class="brand">${lookNow.mark}</p>` : "";
const heroTitle = lookNow?.title || "Paste the reel you saw", heroText = lookNow?.text || "See where in Kyrgyzstan it is, when to go and who can take you.";
if (lookNow) {
  document.documentElement.dataset.look = lookNow.id;
  document.querySelector("meta[name=theme-color]")?.setAttribute("content", lookNow.color);
  for (const href of [`https://fonts.googleapis.com/css2?family=${lookNow.fonts}&display=swap`, "look.css?v=1"]) document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href }));
  document.querySelector(".season").insertAdjacentHTML("afterbegin", brandMark());
  document.querySelector(".season").insertAdjacentHTML("beforebegin", `<nav class="look-bar" aria-label="Compare the three looks"><span>Compare:</span>${LOOKS.map((l, i) => `<a href="?look=${i + 1}"${l === lookNow ? ' aria-current="page"' : ""}>${l.name}</a>`).join("")}</nav>`);
}
