// The big photos and the colour of every place. All photos have a free licence that asks for the name of the photographer, so credit() has to stay on every page that shows one.
const commons = (path, name, w = 1920) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${name}/${w}px-${name}`;
const flickr = u => () => `https://live.staticflickr.com/${u}_b.jpg`;
const PHOTOS = {
  "ala-kul":   { src: w => commons("7/77","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_63_%2850565167883%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  "ala-kul-2": { src: w => commons("2/20","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_60_%2850566053452%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  "ala-kul-3": { src: w => commons("e/e6","Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_66_%2850566051677%29.jpg", w), by: "Bruno Rijsman", lic: "CC BY-SA 2.0" },
  arashan:     { src: w => commons("6/68","Arashan_River_in_Altyn_Arashan%2C_Kyrgyzstan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "arashan-2": { src: w => commons("6/6e","Yurts_in_Altyn_Arashan%2C_Kyrgyzstan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "arashan-3": { src: w => commons("9/91","Horses_at_Altyn_Arashan.jpg", w), by: "Adam Harangozó", lic: "CC BY-SA 4.0" },
  "song-kul":  { src: w => commons("d/dd","Song-Kul%2C_Kyrgyzstan_%2843670184405%29.jpg", w), by: "Ninara", lic: "CC BY 2.0" },
  "song-kul-2":{ src: flickr("1857/30709627198_fa4e07ebd8"), by: "Ninara", lic: "CC BY 2.0", page: "https://www.flickr.com/photos/37583176@N00/30709627198" },
  skazka:      { src: w => commons("1/1f","Skazka_Canyon%2C_Kyrgyzstan_%2830754163968%29.jpg", w), by: "Ninara", lic: "CC BY 2.0" },
  "jeti-oguz": { src: w => commons("0/0d","The_Seven_Bulls.jpg", w), by: "Bernard Gagnon", lic: "CC0" },
  bishkek:     { src: w => commons("7/73","Osh_Bazaar%2C_Bishkek%2C_Kyrgyzstan_%2830251255371%29.jpg", w), by: "Valerian Guillot", lic: "CC BY 2.0" },
  "tash-rabat":{ src: w => commons("9/9d","Tash_Rabat_September_2012.jpg", w), by: "Martin Jung", lic: "CC BY-SA 3.0" },
  "ala-archa": { src: w => commons("6/69","%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83_%281%29.jpg", w), by: "Nikolai Bulykin", lic: "CC BY-SA 4.0" },
  bokonbayevo: { src: flickr("65535/48215442356_e5605f0393"), by: "Kalpak Travel", lic: "CC BY 2.0", page: "https://www.flickr.com/photos/147403441@N04/48215442356" }
};
const HUE = { "ala-kul": "#0b6a6c", skazka: "#b23c1c", "song-kul": "#4c6a1e", arashan: "#1f553f", "jeti-oguz": "#9a3022", bishkek: "#7d5410", "tash-rabat": "#5d5145", "ala-archa": "#2f5f8c", bokonbayevo: "#8a5a18", "issyk-kul": "#12609a", "karakol-ski": "#3c5a86", "ak-say": "#9b4a20", karakol: "#6b3f7a", "kel-suu": "#2b6474", burana: "#85561f", arslanbob: "#3f6b2e", osh: "#6d4a86", "osh-city": "#8a4a2c", uzgen: "#8c5a2b", "jalal-abad": "#2f6a5a", naryn: "#7a4b5c", talas: "#4a5a86" };
const FILES = document.documentElement.dataset.files || ""; // where the pictures and the news are. The bold version (bold/) uses the same ones, one folder up
const hue = k => HUE[k] || "#0b6a6c";
const photoPage = p => p.page || "https://commons.wikimedia.org/wiki/File:" + p.src(960).split("/").at(-2);
const licencePage = l => l === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${l.slice(3).toLowerCase().replace(" ", "/")}/`;
const credit = keys => `<p class="credit">${keys.length > 1 ? "Photos" : "The big photo"}, cropped to fit: ${keys.map(k => `<a href="${photoPage(PHOTOS[k])}" target="_blank" rel="noopener">${esc(WHERE[k.replace(/-\d$/, "")].name)}</a> by ${esc(PHOTOS[k].by)}, <a href="${licencePage(PHOTOS[k].lic)}" target="_blank" rel="noopener">${PHOTOS[k].lic}</a>`).join("; ")}. The reels belong to the people who filmed them.</p>`;
