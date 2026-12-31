// What each place looks like at different times of the year: pictures, texts and the season of every reel.
// Made on 31 December 2026. Used by months.js (the main page) and directions/g.html. watch.js and placeinfo.js stay as they are.
//
// sure: how we know the month or season
//   "month"  = the date the photo was taken, or the creator names the month
//   "season" = the creator says the season
//   "looks"  = only what can be seen, like snow, green grass or yellow leaves. The page says "looks like"
//   "none"   = we don't know.  "any" = food or indoors, where the season can't be seen
// A YouTube upload date alone never counts.
// m: the months it can stand for. An empty list = we don't know

// Pictures. Photos are from Wikimedia Commons with a free licence, and "on" is the date they were taken. Every photo was looked at,
// because some dates on Commons are wrong. Where there's no free photo we use a picture from a reel (reel + frame).
//   src: [path, file name, width]. y: which part to keep when it's cropped, 0 = top. like: the nearest picture for these months too, because the
//   place looks most like it then. The page still says which season it's really from
const SEASON_PICS = {
  "skazka": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "y-Bh13uHAp4", frame: "oardefault", y: 35, alt: "The red ridges of Fairytale Canyon white with snow" },
    { m: [2, 3], sure: "looks", on: "late winter", reel: "qAkEuByrMCI", frame: "oar3", y: 60, alt: "Patches of snow between the red ridges" },
    { m: [4], sure: "month", on: "27 April 2023", by: "Nikolai Bulykin", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["f/f5", "%D0%98%D1%81%D1%81%D1%8B%D0%BA-%D0%9A%D1%83%D0%BB%D1%8C%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C_%D0%BA%D0%B0%D0%BD%D1%8C%D0%BE%D0%BD_%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%286%29.jpg", 1280], alt: "Red clay ridges with a little green in spring" },
    { m: [6], sure: "month", on: "22 June 2026", by: "Incall", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e5", "Fairy_Tale_Canyon_%2822-06-2026%29_%28114%29.jpg", 1280], alt: "The red and orange ridges on a June day" },
    { m: [7], sure: "month", on: "18 July 2018", by: "Ninara", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["1/1f", "Skazka_Canyon%2C_Kyrgyzstan_%2830754163968%29.jpg", 1280], alt: "Dry red slopes under a summer sky" },
    { m: [8], sure: "month", on: "10 August 2019", by: "Bruno Rijsman", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["9/9a", "Karakol_-_332_%2849354337006%29.jpg", 1280], alt: "The canyon in dry August light" },
    { m: [9], sure: "month", on: "3 September 2026", reel: "xafKqDIwHJw", frame: "oar3", y: 60, alt: "People on the red slopes on a sunny September day" }
  ],
  "ala-archa": [
    { m: [1], sure: "month", on: "24 January 2016", by: "Vilya Shoni", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["8/82", "Winter_in_Ala_Archa_National_Park.jpg", 1280], alt: "Ala-Archa under snow" },
    { m: [2], sure: "month", on: "21 February 2026", by: "Aiperi Khozhaeva", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["8/86", "%D0%9D%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0%2C_%D0%B2%D0%B5%D1%81%D0%BD%D0%BE%D0%B9.jpg", 1280], alt: "Ala-Archa in late February" },
    { m: [3], sure: "month", on: "8 March 2026", by: "Aiperi Khozhaeva", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["2/2f", "%D0%9D%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0%2C_%D1%80%D0%B0%D0%BD%D1%8F%D1%8F_%D0%B2%D0%B5%D1%81%D0%BD%D0%B0.jpg", 1280], alt: "Ala-Archa in early March" },
    { m: [4], sure: "month", on: "21 April 2024", by: "Benjamin Steelwell", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["3/3e", "%D0%97%D0%B5%D0%BB%D0%B5%D0%BD%D1%8B%D0%B5_%D0%B5%D0%BB%D0%B8.jpg", 960], alt: "Spruce trees in Ala-Archa in April", y: 30 },
    { m: [5], sure: "month", on: "10 May 2025", by: "SimPilotAdamT", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["4/48", "Ala_Archa_Nature_Park_facing_South_2025-05-10.jpg", 1280], alt: "The valley in May, with snow on the peaks" },
    { m: [6], sure: "month", on: "14 June 2026", by: "Aiperi Khozhaeva", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/ee", "%D0%9D%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0%2C_%D0%BA%D1%80%D0%B0%D1%81%D0%B8%D0%B2%D1%8B%D0%B9_%D0%B2%D0%B8%D0%B4.jpg", 1280], alt: "Green slopes in the valley in June" },
    { m: [8], sure: "month", on: "25 August 2023", by: "ElenaLitera", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["f/f0", "%D0%9A%D1%8B%D1%80%D0%B3%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD%2C_%D0%BD%D0%B0%D1%86%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0%2C_%D1%80%D0%B5%D0%BA%D0%B0_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0_%284%29.jpg", 1280], alt: "The river in August" },
    { m: [9], sure: "month", on: "14 September 2025", by: "Eugenia Ricciotti", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["1/14", "Hike_Through_Ala_Archa_National_Park_-_September_2025_01.jpg", 1280], alt: "Horses on yellow grass in September" },
    { m: [10], sure: "month", on: "4 October 2015", by: "Vilya Shoni", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["b/ba", "River_in_the_national_park_Ala_Archa.jpg", 1280], alt: "The river in early October" },
    { m: [11], sure: "month", on: "20 November 2023", by: "Elaman.toktoshev", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["6/67", "%D0%90%D0%BB%D0%B0_%D0%B0%D1%80%D1%87%D0%B0_%D0%BD%D0%BF2.jpg", 960], alt: "Ala-Archa in November", y: 30 },
    { m: [12], sure: "month", on: "22 December 2025", by: "Nuraikaaah", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["0/0b", "Ala-Archa_in_winter.jpg", 1280], alt: "Ala-Archa in the snow" }
  ],
  "song-kul": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "0pyvN2S8VsU", frame: "oar3", y: 100, alt: "A car on a road through deep snow at Song-Kul", like: [3, 4, 11] },
    { m: [6], sure: "month", on: "18 June 2025", by: "Vilya Shoni", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["9/92", "%D0%9A%D0%B0%D1%80%D0%B0%D1%82%D0%B0%D0%BB-%D0%96%D0%B0%D0%BF%D1%8B%D1%80%D1%8B%D0%BA%D1%81%D0%BA%D0%B8%D0%B9_%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9_%D0%B7%D0%B0%D0%BF%D0%BE%D0%B2%D0%B5%D0%B4%D0%BD%D0%B8%D0%BA_03.jpg", 1280], alt: "Open grassland by the lake in June", note: "In the nature reserve by the lake." },
    { m: [7], sure: "month", on: "16 July 2018", by: "Ninara", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["d/dd", "Song-Kul%2C_Kyrgyzstan_%2843670184405%29.jpg", 1280], alt: "A row of yurts by the lake in the evening" },
    { m: [8], sure: "month", on: "30 August 2015", by: "Thomas Holbach", lic: "CC BY 4.0", licUrl: "https://creativecommons.org/licenses/by/4.0/", src: ["a/ac", "Song-Kul_2015_02.jpg", 1280], alt: "The lake in late August, with fresh snow on the hills" },
    { m: [9], sure: "month", on: "25 September 2009", by: "Peretz Partensky", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["4/4d", "Serenity_on_Song-Kul._%283968872838%29.jpg", 960], alt: "The lake in late September" }
  ],
  "burana": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "oAflefDFsas", frame: "oardefault", y: 60, alt: "Burana Tower in the snow" },
    { m: [3], sure: "month", on: "8 March 2016", by: "Vilya Shoni", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["c/ce", "Burana_tower_01.jpg", 1280], alt: "Burana Tower in March" },
    { m: [5], sure: "month", on: "May 2026", reel: "ROxgS5bo-Jw", frame: "oar3", y: 60, alt: "Burana Tower under a grey sky in May" },
    { m: [6], sure: "month", on: "11 June 2015", by: "Sgnpkd", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["1/11", "Balasagun_ruins.jpg", 1280], alt: "Green fields around the old town in June" },
    { m: [7], sure: "month", on: "18 July 2018", by: "Ninara", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["b/b3", "Burana%2C_Kyrgyzstan_%2830791687288%29.jpg", 1280], alt: "The tower over dry yellow grass in July" },
    { m: [8], sure: "month", on: "27 August 2018", by: "Adam Harangozó", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e7", "Burana_Tower_04.jpg", 1280], alt: "The tower in August" },
    { m: [9], sure: "month", on: "25 September 2023", by: "Bgag", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["0/01", "Burana_Tower%2C_Kyrgyzstan_01.jpg", 1280], alt: "The stone figures and the tower in September" },
    { m: [10], sure: "month", on: "9 October 2014", by: "Dan Lundberg", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["5/51", "Kyrgyzstan_Burana_tower.jpg", 1280], alt: "The tower in October" }
  ],
  "jeti-oguz": [
    { m: [12, 1, 2], sure: "looks", on: "winter", reel: "RGxz8YK1lvI", frame: "oardefault", y: 30, alt: "The red rocks of Jeti-Oguz with snow" },
    { m: [4], sure: "month", on: "28 April 2023", by: "Nikolai Bulykin", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["9/98", "%D0%94%D0%B6%D0%B5%D1%82%D0%B8-%D0%9E%D0%B3%D1%83%D0%B7%2C_%D1%80%D0%B0%D0%B7%D0%B1%D0%B8%D1%82%D0%BE%D0%B5_%D1%81%D0%B5%D1%80%D0%B4%D1%86%D0%B5_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83.jpg", 1280], alt: "The Broken Heart rock from above in April" },
    { m: [6], sure: "month", on: "20 June 2026", reel: "p94po_9Y3PY", frame: "oardefault", y: 70, alt: "Horses on a green meadow in June" },
    { m: [7], sure: "month", on: "14 July 2024", by: "Mamatkazy", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["1/14", "%D0%A1%D0%BA%D0%B0%D0%BB%D1%8B_%D0%94%D0%B6%D0%B5%D1%82%D0%B8-%D0%9E%D0%B3%D1%83%D0%B7_0424.jpg", 1280], alt: "The red cliffs above green grass in July" },
    { m: [8], sure: "month", on: "24 August 2018", by: "Adam Harangozó", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["8/82", "Jeti-%C3%96g%C3%BCz_Rocks_4.jpg", 1280], alt: "The red cliffs in August" },
    { m: [9], sure: "month", on: "23 September 2023", by: "Bernard Gagnon", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["0/0d", "The_Seven_Bulls.jpg", 1280], alt: "The long row of red cliffs above the village in September" },
    { m: [9, 10], sure: "looks", on: "autumn", reel: "q5DKXTY1gAE", frame: "oar2", y: 60, alt: "A red cliff and dry yellow bushes" },
    { m: [11], sure: "month", on: "10 November 2007", by: "Firespeaker", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["6/6f", "Jeti_Oguz_rock_formation_and_resort.jpg", 1280], alt: "The red cliffs in November" }
  ],
  "bishkek": [
    { m: [1], sure: "month", on: "8 January 2025", by: "Artelow", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["7/7d", "%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA._%D0%A4%D1%80%D1%83%D0%BD%D0%B7%D0%B5_%D0%BA%D3%A9%D1%87%D3%A9%D1%81%D2%AF_%288-%D1%8F%D0%BD%D0%B2%D0%B0%D1%80%D1%8C_2025%29.jpg", 1280], alt: "Frunze Street with snow on the pavement" },
    { m: [3], sure: "month", on: "22 March 2016", by: "A.Savin", lic: "FAL", licUrl: "https://artlibre.org/licence/lal/en/", src: ["9/9e", "Bishkek_03-2016_img14_Moscow_Street.jpg", 1280], alt: "Moscow Street in the first green of spring" },
    { m: [4], sure: "month", on: "29 April 2025", by: "xiquinhosilva", lic: "CC BY 4.0", licUrl: "https://creativecommons.org/licenses/by/4.0/", src: ["8/85", "Bishkek_-_55488152232.jpg", 1280], alt: "A statue among green trees in April" },
    { m: [7], sure: "month", on: "19 July 2018", by: "Ninara", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["c/c6", "Bishkek%2C_Kyrgyzstan_%2830791780198%29.jpg", 1280], alt: "Bishkek in July" },
    { m: [8], sure: "month", on: "18 August 2018", by: "Adam Harangozó", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["d/db", "Ala-Too_Square_in_Bishkek.jpg", 1280], alt: "Ala-Too Square in August" },
    { m: [9], sure: "month", on: "17 September 2019", by: "Davide Mauro", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["7/7b", "Different_perspective_Ala_too_square.jpg", 1280], alt: "Ala-Too Square in September" },
    { m: [10], sure: "month", on: "13 October 2026", by: "Bishkekmeria", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["7/74", "Amphitheater-in-Panfilov-Park-2026_%282%29.jpg", 960], alt: "Panfilov Park in October" },
    { m: [11], sure: "month", on: "10 November 2025", by: "Bishkekmeria", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["b/b6", "Zhashtyk-Arena-Bishkek-2025.jpg", 960], alt: "The city from above in November, with yellow and bare trees" },
    { m: [12], sure: "month", on: "19 December 2024", by: "Azika20", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e2", "Bishkek_2024.jpg", 960], alt: "Bishkek in December", y: 30 }
  ],
  "osh": [
    { m: [2], sure: "month", on: "7 February 2024", by: "Mirlankhan", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["7/7a", "%D0%9E%D1%88_%D1%88%D0%B0%D0%B0%D1%80%D1%8B%D0%BD%D1%8B%D0%BD_%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD_%D1%82%D0%BE%D0%BE%D1%81%D1%83%D0%BD%D0%B0%D0%BD_%D1%82%D0%B0%D1%80%D1%82%D1%8B%D0%BB%D0%B3%D0%B0%D0%BD_%D0%BA%D1%B3%D1%80%D2%AF%D0%BD%D2%AF%D1%88%D2%AF_3.jpg", 960], alt: "A snowy path on Sulaiman-Too" },
    { m: [3], sure: "month", on: "23 March 2024", by: "Adamboluu", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["6/66", "%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD_%D0%A2%D0%BE%D0%BE%D0%B4%D0%BE_%D3%A9%D1%80%D2%AF%D0%BA_%D0%B3%D2%AF%D0%BB%D0%B4%D3%A9%D0%B3%D3%A9%D0%BD_%D0%BC%D0%B5%D0%B7%D0%B3%D0%B8%D0%BB.jpg", 1280], alt: "Blossom on Sulaiman-Too in March" },
    { m: [4], sure: "month", on: "23 April 2025", by: "Мариини", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["8/87", "%D0%97%D0%B0%D0%BA%D0%B0%D1%82_%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD-%D1%82%D0%BE%D0%BE.jpg", 1280], alt: "Sulaiman-Too at sunset in April" },
    { m: [5], sure: "month", on: "3 May 2023", by: "Artur198686", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e1", "%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD-%D1%82%D0%BE%D0%BE.jpg", 1280], alt: "Sulaiman-Too with green trees below in May" },
    { m: [6], sure: "month", on: "12 June 2024", by: "Nefesh03", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["d/db", "%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD-%D0%A2%D0%BE%D0%BE_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%BD%D0%B0%D1%8F_%D1%81_%D0%B4%D1%80%D0%BE%D0%BD%D0%B0.jpg", 1280], alt: "Sulaiman-Too from above in June" },
    { m: [7], sure: "month", on: "5 July 2023", by: "Artur198686", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["5/5b", "%D0%A1%D1%83%D0%BB%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD-%D1%82%D0%BE%D0%BE_2.jpg", 1280], alt: "Sulaiman-Too and the city in July" },
    { m: [8], sure: "month", on: "16 August 2018", by: "Adam Harangozó", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["6/62", "Sulayman_Mountain_with_flag.jpg", 1280], alt: "Sulaiman-Too in August" },
    { m: [9], sure: "month", on: "10 September 2017", by: "Erkinorozov", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e3", "SulaimanTooOshErkin.jpg", 1280], alt: "Sulaiman-Too in September" },
    { m: [10], sure: "month", on: "4 October 2016", by: "Hans Birger Nilsen", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["c/cd", "Bridge_to_the_market_%2831622063414%29.jpg", 1280], alt: "The footbridge to the bazaar in October" },
    { m: [12], sure: "month", on: "4 December 2005", by: "alexeya", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["0/07", "Osh_from_Suleymanka_mountain.jpg", 1280], alt: "Osh from Sulaiman-Too in December" }
  ],
  "issyk-kul": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "ug6EwSGcEzc", frame: "oar3", y: 60, alt: "Snow on the shore of Issyk-Kul" },
    { m: [3], sure: "month", on: "28 March 2026", by: "TumarB", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e3", "Issyk_Kol.jpg", 1280], alt: "Calm water and snowy mountains in March" },
    { m: [4], sure: "month", on: "28 April 2023", by: "Nikolai Bulykin", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["a/ab", "%D0%9F%D1%80%D0%B8%D1%81%D1%82%D0%B0%D0%BD%D1%8C-%D0%9F%D1%80%D0%B6%D0%B5%D0%B2%D0%B0%D0%BB%D1%8C%D1%81%D0%BA_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83.jpg", 1280], alt: "The shore near Karakol from above in April" },
    { m: [5], sure: "month", on: "21 May 2017", by: "Nurmanbetova Aida", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["a/a0", "%D0%9D%D0%B5%D0%B1%D0%BE_%D0%B3%D0%BE%D1%80%D1%8B_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE.jpg", 1280], alt: "The lake and the mountains in May" },
    { m: [6], sure: "month", on: "13 June 2022", by: "Артур Дольченко", lic: "CC BY 4.0", licUrl: "https://creativecommons.org/licenses/by/4.0/", src: ["2/27", "Bosteri_%2806.2022%29_Lake_Issyk-Kul.jpg", 1280], alt: "A grey day at Bosteri in June" },
    { m: [7], sure: "month", on: "5 July 2015", by: "Mountins13", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["d/d0", "%D0%98%D1%81%D1%81%D1%8B%D0%BA-%D0%9A%D1%83%D0%BB%D1%8C.JPG", 1280], alt: "Waves on a stormy day in July" },
    { m: [8], sure: "month", on: "1 August 2010", by: "Robert-Antonio", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["8/87", "Issyk_Kul_beach.jpg", 960], alt: "A beach on the north shore in August" },
    { m: [9], sure: "month", on: "16 September 2007", by: "Vmenkov", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["c/c0", "E8321-Tamchy-skyline-seen-from-Ak-Jol-pier.jpg", 1280], alt: "The north shore at Tamchy in September" },
    { m: [10], sure: "month", on: "15 October 2019", by: "Jaya govinda", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["d/da", "Issyk_kul_Lake_1.jpg", 1280], alt: "Seagulls by a pier in October" }
  ],
  "karakol": [
    { m: [4], sure: "month", on: "28 April 2023", by: "Nikolai Bulykin", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["0/02", "%D0%9A%D0%B0%D1%80%D0%B0%D0%BA%D0%BE%D0%BB%2C_%D0%A2%D1%80%D0%BE%D0%B8%D1%86%D0%BA%D0%B0%D1%8F_%D1%86%D0%B5%D1%80%D0%BA%D0%BE%D0%B2%D1%8C_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83_%284%29.jpg", 1280], alt: "The wooden church in Karakol in April" },
    { m: [8], sure: "month", on: "5 August 2019", by: "Bruno Rijsman", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["d/d0", "Karakol_-_245_%2849355286307%29.jpg", 1280], alt: "Summer fruit at a market in Karakol" },
    { m: [9], sure: "month", on: "23 September 2023", by: "Bgag", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["7/72", "Tian_Shan_in_Kyrgyzstan_01.jpg", 1280], alt: "Fresh snow on the mountains near Karakol in September", note: "Near the town." },
    { m: [12], sure: "month", on: "6 December 2026", by: "Bosogo", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["3/30", "%22%D0%9A%D0%B0%D1%80%D0%B0%D0%BA%D0%BE%D0%BB%22_%D1%8D%D0%BB_%D0%B0%D1%80%D0%B0%D0%BB%D1%8B%D0%BA_%D0%B0%D1%8D%D1%80%D0%BE%D0%BF%D0%BE%D1%80%D1%82%D1%83.jpg", 1280], alt: "Karakol airport in the snow" }
  ],
  "karakol-ski": [
    { m: [12, 1, 2, 3], sure: "looks", on: "the ski season", reel: "2yY1TNURIS8", frame: "oardefault", y: 70, alt: "The slope and the chairlift at Karakol ski resort" }
  ],
  "arashan": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "aZixiQB4vZo", frame: "oar1", y: 60, alt: "Snow along the river in Altyn-Arashan" },
    { m: [5], sure: "month", on: "12 May 2021", by: "Aidar Em", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/ee", "Altyn_Arashan.jpg", 1280], alt: "The river and fresh green grass in May" },
    { m: [7], sure: "month", on: "15 July 2024", by: "Mamatkazy", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["7/71", "%D0%90%D0%BB%D1%82%D1%8B%D0%BD-%D0%90%D1%80%D0%B0%D1%88%D0%B0%D0%BD_1624.jpg", 960], alt: "The valley in July", y: 30 },
    { m: [8], sure: "month", on: "22 August 2018", by: "Adam Harangozó", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["6/68", "Arashan_River_in_Altyn_Arashan%2C_Kyrgyzstan.jpg", 1280], alt: "The river in August" },
    { m: [10], sure: "month", on: "October 2026", reel: "Pvc56l6i-4A", frame: "oar3", y: 60, alt: "The first snow in Altyn-Arashan" }
  ],
  "ala-kul": [
    { m: [6], sure: "month", on: "29 June 2012", by: "Ekrem Canli", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["1/1d", "Ala-Kul_lake.jpg", 1280], alt: "The lake still half frozen in late June" },
    { m: [8], sure: "month", on: "13 August 2019", by: "Bruno Rijsman", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["7/77", "Lake_Ala_Kul_Trek_%28Kyrgyzstan%2C_August_2019%29_-_63_%2850565167883%29.jpg", 1920], alt: "The blue lake in August" },
    { m: [11], sure: "month", on: "November", reel: "OroYvLcpe_g", frame: "oar2", y: 0, alt: "A hiker in the snow on the way to Ala-Kul" }
  ],
  "tash-rabat": [
    { m: [3], sure: "month", on: "22 March 2008", by: "Firespeaker", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["7/72", "Tash_Rabat_in_mountains.jpg", 1280], alt: "Tash-Rabat with snow around it in March" },
    { m: [5], sure: "month", on: "25 May 2024", by: "Arzybek Mallabaev", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["5/51", "%D0%A2%D0%B0%D1%88-%D0%A0%D0%B0%D0%B1%D0%B0%D1%82_%D0%90%D1%82-%D0%B1%D0%B0%D1%88%D1%8B.jpg", 960], alt: "Tash-Rabat in May", y: 30 },
    { m: [6], sure: "month", on: "30 June 2009", by: "WikiTofu", lic: "CC BY-SA 3.0 de", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/", src: ["2/24", "Tash_Rabat.JPG", 1280], alt: "Tash-Rabat in green grass in June" },
    { m: [9], sure: "month", on: "20 September 2012", by: "Martin Jung", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["9/9d", "Tash_Rabat_September_2012.jpg", 1280], alt: "Tash-Rabat in September" }
  ],
  "arslanbob": [
    { m: [4], sure: "month", on: "25 April 2014", by: "Mirzoulug'bek", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", src: ["a/a6", "Arslanbob5.JPG", 1280], alt: "Arslanbob on a foggy day in April" },
    { m: [5], sure: "month", on: "5 May 2026", by: "General husi", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["7/7c", "%D0%9F%D1%80%D0%B5%D0%B4%D0%B3%D0%BE%D1%80%D1%8C%D0%B5_%D0%90%D1%80%D1%81%D0%BB%D0%B0%D0%BD%D0%B1%D0%BE%D0%B1.jpg", 1280], alt: "Poppies in the hills below Arslanbob in May", note: "In the hills below the village." },
    { m: [6], sure: "month", on: "16 June 2024", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["c/c4", "Arslanbob_01.jpg", 1280], alt: "Old jeeps on the square in June" },
    { m: [7], sure: "month", on: "4 July 2025", by: "Nurkama1", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["6/62", "Arslanbab_1.jpg", 1280], alt: "The village among green trees in July" },
    { m: [8], sure: "month", on: "9 August 2017", by: "Kondephy", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["5/57", "Arslanbob_way_to_large_waterfall.jpg", 1280], alt: "The way to the big waterfall in August" },
    { m: [9], sure: "month", on: "24 September 2009", by: "surrealpenguin", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["a/a1", "Panorama_in_Arslanbob.jpg", 1280], alt: "The walnut forest in September" },
    { m: [9, 10], sure: "season", on: "the walnut harvest", reel: "NW5ehnV7m28", frame: "oar1", y: 30, alt: "Walnut trees above Arslanbob" },
    { m: [12], sure: "month", on: "18 December 2019", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["b/b5", "Arslonbob_ko%27chalari_%282%29.jpg", 1280], alt: "A road in Arslanbob with snow in December" }
  ],
  "uzgen": [
    { m: [12, 1], sure: "looks", on: "winter", reel: "9zkOnSxffHI", frame: "oar1", y: 40, alt: "The minaret of Uzgen on a clear winter day" },
    { m: [2], sure: "month", on: "8 February 2024", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["0/0e", "%C3%96zg%C3%B6n.jpg", 1280], alt: "The Manas monument by the road in February" },
    { m: [3], sure: "month", on: "10 March 2014", by: "deactualizator", lic: "CC BY 3.0", licUrl: "https://creativecommons.org/licenses/by/3.0/", src: ["7/75", "Usgen_-_panoramio.jpg", 1280], alt: "The bazaar in Uzgen with snow in March" },
    { m: [7], sure: "month", on: "14 July 2018", by: "Ninara", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/", src: ["4/4c", "From_Osh_to_Uzgen%2C_Kyrgyzstan_%2829472615617%29.jpg", 1280], alt: "The minaret in the park in July", like: [5, 6] },
    { m: [8], sure: "month", on: "8 August 2018", by: "JohnNewton8", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["4/43", "Kirghizistan_2018_-_Uzgen_et_la_rivi%C3%A8re_Kara-Daria.jpg", 1280], alt: "The Kara-Darya river at Uzgen in August" },
    { m: [9], sure: "month", on: "8 September 2018", by: "Fabienkhan", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["1/11", "Uzgen-karakhanid-mausoleum-details-1090812.jpg", 1280], alt: "Patterns on the mausoleums in September", like: [10] },
    { m: [11], sure: "month", on: "5 November 2023", by: "Бабаназаров Алайбек", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["d/d0", "%D3%A8%D0%B7%D0%B3%D3%A9%D0%BD_%D0%BC%D1%83%D0%BD%D0%B0%D1%80%D0%B0%D1%81%D1%8B.jpg", 1280], alt: "The minaret in November", y: 30 }
  ],
  "jalal-abad": [
    { m: [1], sure: "month", on: "9 January 2024", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["9/96", "Jalalabat_2024_januar_%286%29.jpg", 1280], alt: "A statue and an old fountain in Jalal-Abad in January" },
    { m: [2], sure: "month", on: "16 February 2026", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["9/9c", "Jalal-Abad_Central_Bazaar_01.jpg", 1280], alt: "The central bazaar in February" },
    { m: [3], sure: "month", on: "13 March 2026", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["1/12", "Madaminov_Street%2C_Jalal-Abad_city._05.jpg", 1280], alt: "Blossom on a street in Jalal-Abad in March" },
    { m: [4], sure: "month", on: "1 April 2024", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["2/26", "Jalalabad_sity.jpg", 1280], alt: "The green hill above the city in April", note: "The letters on the hill still said Jalal-Abad then." },
    { m: [6], sure: "month", on: "7 June 2026", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["9/93", "Bust_of_Mikhail_Frunze.jpg", 1280], alt: "The square by the train station in June", like: [5, 7] },
    { m: [8], sure: "month", on: "August 2025", reel: "fn2J58MzSyY", frame: "oar1", y: 40, alt: "Jalal-Abad on an August night" },
    { m: [10], sure: "month", on: "18 October 2026", reel: "zy6agd14-Ow", frame: "oardefault", y: 60, alt: "Flower sellers in Jalal-Abad in October", like: [9] },
    { m: [11], sure: "month", on: "30 November 2025", by: "Mirzoulugʻbek", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["9/98", "%D0%92%D0%BE%D0%B4%D0%BE%D0%BD%D0%B0%D0%BF%D0%BE%D1%80%D0%BD%D0%B0%D1%8F_%D0%B1%D0%B0%D1%88%D0%BD%D1%8F_%D1%81%D1%82%D0%B0%D0%BD%D1%86%D0%B8%D1%8F_%D0%94%D0%B6%D0%B0%D0%BB%D0%B0%D0%BB-%D0%90%D0%B1%D0%B0%D0%B4_01.jpg", 1280], alt: "The old water tower at the station in November", like: [12] }
  ],
  naryn: [
    { m: [1], sure: "looks", on: "winter", reel: "7Ej_8mhyC6A", frame: "oar3", y: 55, alt: "The snowy road into Naryn, with white hills behind the town" },
    { m: [2], sure: "month", on: "19 February 2023", by: "Artelow", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["1/17", "%D0%9D%D0%B0%D1%80%D1%8B%D0%BD_%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%D1%83%D0%BD%D0%B4%D0%B0%D0%B3%D1%8B_%D0%BA%D1%8B%D1%88.jpg", 1280], alt: "A snowy field with bare poplars north of Naryn", note: "It's near Ottuk, by the road from Bishkek." },
    { m: [3], sure: "month", on: "17 March 2023", by: "Artelow", lic: "CC0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", src: ["5/5d", "%D0%9A%D1%8B%D1%80%D0%B3%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD._%D0%9D%D0%B0%D1%80%D1%8B%D0%BD_%D1%88%D0%B0%D0%B0%D1%80%D1%8B%D0%BD%D1%8B%D0%BD_%D0%B1%D0%B0%D1%82%D1%8B%D1%88%D1%8B%D0%BD%D0%B4%D0%B0%D0%B3%D1%8B_%D0%B0%D1%88%D1%83%D1%83_%282023-03-17_15-32-38%29.jpg", 1280], alt: "The road west of Naryn in March, with snow on the rocks" },
    { m: [5], sure: "month", on: "18 May 2010", by: "Raki_Man", lic: "CC BY 3.0", licUrl: "https://creativecommons.org/licenses/by/3.0/", src: ["d/d6", "Naryn_Main_Street_-_panoramio.jpg", 1280], alt: "Lenina street in Naryn with new leaves in May", like: [4] },
    { m: [6], sure: "month", on: "23 June 2018", by: "Nurmanbetova Aida", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["0/09", "%D0%93%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9_%D0%BF%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_%D0%A1%D0%B0%D0%BB%D0%BA%D1%8B%D0%BD-%D0%A2%D3%A9%D1%80.jpg", 1280], alt: "Green slopes in Salkyn-Tor in June", note: "It's in Salkyn-Tor, 18 to 20 km east of the town." },
    { m: [7], sure: "looks", on: "summer", reel: "9xDTewQvy2I", frame: "oar2", y: 45, alt: "A footbridge over the river in Salkyn-Tor" },
    { m: [8], sure: "month", on: "2 August 2026", reel: "BM3gTiYicK0", frame: "oar3", y: 70, alt: "A yurt in Salkyn-Tor in August" },
    { m: [9], sure: "month", on: "6 September 2019", by: "Coopypasted", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["e/e4", "%D0%A5%D1%80%D0%B5%D0%B1%D0%B5%D1%82_%D0%90%D0%BB%D0%B0%D0%BC%D1%8B%D1%88%D0%B8%D0%BA%2C_%D1%80%D0%B5%D0%BA%D0%B0_%D0%9D%D0%B0%D1%80%D1%8B%D0%BD_%D0%B8_%D0%B3%D0%BE%D1%80%D0%BE%D0%B4_%D0%9D%D0%B0%D1%80%D1%8B%D0%BD.jpg", 1280], alt: "The river, the town and the mountains from a plane in September" },
    { m: [10], sure: "looks", on: "autumn", reel: "lTzQVzjLKFU", frame: "oar3", y: 45, alt: "Blue water and yellow bushes at Eki-Naryn" },
    { m: [11], sure: "looks", on: "autumn", reel: "KElW7VU33yc", frame: "oar1", y: 55, alt: "The main street of Naryn under rocky mountains" },
    { m: [12], sure: "looks", on: "winter", reel: "jXr2NnBh7a4", frame: "oar1", y: 40, alt: "A heart-shaped swing in the snow above Naryn" }
  ],
  talas: [
    { m: [1], sure: "looks", on: "winter", reel: "tVQC5K26Ahk", frame: "oar1", y: 75, alt: "The new Talas arch over a snowy road" },
    { m: [2], sure: "month", on: "February 2026", reel: "eEqycbVujU0", frame: "oar2", y: 40, alt: "Deep snow in Talas in February 2026" },
    { m: [3], sure: "month", on: "14 March 2026", reel: "GmoKHoc_WBg", frame: "oar3", y: 60, alt: "Snowy hills, bare trees and horses near Talas in March" },
    { m: [5], sure: "looks", on: "spring", reel: "fjyxiVcucQE", frame: "oar2", y: 45, alt: "Besh-Tash lake with some ice left, under snowy mountains" },
    { m: [6], sure: "month", on: "2 June 2025", by: "Aktan Sovetbekov", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", src: ["4/47", "Aytmatov_and_Manas_Peaks_at_Sunset.jpg", 1280], alt: "Rocky peaks with snow above the Talas valley in June" },
    { m: [7], sure: "looks", on: "summer", reel: "LuYikEMCafI", frame: "oar3", y: 50, alt: "A green lake between green slopes at Besh-Tash" },
    { m: [8], sure: "looks", on: "summer", reel: "cYJOqwS_RKU", frame: "oar1", y: 55, alt: "Talas and its green river forest from the air" },
    { m: [9], sure: "month", on: "20 September 2024", by: "Mheidegger", lic: "CC BY 4.0", licUrl: "https://creativecommons.org/licenses/by/4.0/", src: ["4/46", "Manas_Mausoleum_2024.jpg", 1280], alt: "The Manas mausoleum in September", note: "It's at Manas Ordo, 10 to 15 km east of the town. The photo is from before the rebuild." },
    { m: [10], sure: "season", on: "autumn 2026", reel: "1SJNeXtTcHk", frame: "oar3", y: 60, alt: "The new fountain in Talas with coloured lights at night" },
    { m: [11], sure: "looks", on: "late autumn", reel: "2LcazzlpF_g", frame: "oar3", y: 60, alt: "The blue yurt building at Manas Ordo under a grey sky" },
    { m: [12], sure: "month", on: "23 December 2026", reel: "d0WbuynKRno", frame: "oar1", y: 50, alt: "A road near Talas between trees white with frost" }
  ],
  "bokonbayevo": [
    { m: [9], sure: "month", on: "27 September 2009", by: "Peretz Partensky", lic: "CC BY-SA 2.0", licUrl: "https://creativecommons.org/licenses/by-sa/2.0/", src: ["a/a5", "Ishenbek_and_Berkut_scout_for_prey._%283968888530%29.jpg", 960], alt: "An eagle hunter on the hills above Issyk-Kul in September", note: "On the hills above Issyk-Kul." }
  ],
  "kel-suu": [
    { m: [12, 1, 2], sure: "season", on: "winter", reel: "8B9SUO-muZo", frame: "oar1", y: 80, alt: "Kel-Suu frozen, with cracks in the ice", like: [3, 4, 11] },
    { m: [6, 7, 8], sure: "looks", on: "summer", reel: "NQvD4jn3A4g", frame: "oar2", y: 50, alt: "A boat on green water between the cliffs of Kel-Suu" }
  ],
  "ak-say": [
    { m: [], sure: "none", on: "", reel: "CqS7yzfffdY", frame: "oar3", y: 50, alt: "The ridges of the Ak-Say canyons from above" }
  ]
};

// Fairytale Canyon, month by month. From placeinfo.js, and takeyourbackpack.com/fairytale-canyon (updated 14 December 2026) for the
// temperatures, crowds and guesthouses. The other places use the texts in placeinfo.js.
const SEASON_TEXT = {
  skazka: {
    1: "About 0 to 4°C by day and down to -10°C at night. There can be snow, and the paths can be icy. It's open, but nobody may be at the ticket booth.",
    2: "Still cold, about 0 to 4°C by day. The paths can be icy, and the clay is very slippery when it's wet. Almost nobody comes now.",
    3: "The cold ends slowly. Don't walk on the clay when it's wet. It gets very slippery.",
    4: "About 10 to 18°C by day. April is windy and the weather changes fast, so bring a jacket.",
    5: "Mild, about 15 to 25°C. Good for walking around.",
    6: "Warm, about 24 to 30°C. Go in the morning or late in the day.",
    7: "Hot. It can pass 30°C, so go before 9:00 or after 16:00. Weekends are the busiest.",
    8: "Hot. It can pass 30°C, so go before 9:00 or after 16:00. Weekends are the busiest.",
    9: "About 18 to 23°C, and fewer people than in summer.",
    10: "Around 15°C and colder towards the end. It can be windy.",
    11: "Cold, about 0 to 4°C by day. Almost nobody comes, and many guesthouses are closed.",
    12: "About 0 to 4°C by day and down to -10°C at night. There can be snow and icy paths. On clear days you can still walk around. Nobody may be at the ticket booth."
  }
};

// When each reel was filmed. is: the words on the page. why: how we know
const SEASON_REELS = {
  "2LcazzlpF_g": { m: [10, 11], sure: "looks", is: "Late autumn", why: "Few leaves and a grey sky. It was put online on 9 November 2026" },
  "pA2VC1y_CDM": { m: [4, 5], sure: "looks", is: "Spring", why: "Fresh green trees. It was put online on 14 May 2025" },
  "1oqmM8S8AdI": { m: [9], sure: "looks", is: "September", why: "Green trees and people in jackets. It was put online on 15 September 2026" },
  "BuYDF7agjT4": { m: [9], sure: "looks", is: "September", why: "The mosque opened on 11 September 2026, and this was put online on 27 September" },
  "pc_I7ehZ2AA": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green slopes with a little snow at the top. It was put online on 22 September 2025" },
  "3DdP_-g7t10": { m: [4, 5], sure: "looks", is: "Spring", why: "Green fields and bare hills. It was put online on 31 May 2025" },
  "QCCTYaf2-QE": { m: [9], sure: "looks", is: "September", why: "The museum opened on 12 September 2026, and this was put online on 25 September" },
  "d0WbuynKRno": { m: [12], sure: "month", is: "23 December 2026", why: "The title gives the date" },
  "tVQC5K26Ahk": { m: [12, 1], sure: "looks", is: "Winter", why: "Snow everywhere. It was put online on 7 January 2026" },
  "eEqycbVujU0": { m: [2], sure: "month", is: "February 2026", why: "It was in the news on 12 February 2026" },
  "GmoKHoc_WBg": { m: [3], sure: "month", is: "14 March 2026", why: "The title gives the date" },
  "fjyxiVcucQE": { m: [4, 5], sure: "looks", is: "Spring", why: "There is still ice on the lake. It was put online on 9 May 2025" },
  "LuYikEMCafI": { m: [6, 7], sure: "looks", is: "Summer", why: "Green slopes. It was put online on 8 July 2026" },
  "cYJOqwS_RKU": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green trees and fields. It was put online on 23 August 2025" },
  "1SJNeXtTcHk": { m: [9, 10, 11], sure: "season", is: "Autumn 2026", why: "The title says autumn 2026" },
  "7qLtgLAgzjA": { m: [11], sure: "month", is: "5 November 2025", why: "The title gives the date" },
  "0KTJlpRYYsQ": { m: [5, 6, 7], sure: "looks", is: "Late spring or summer", why: "The hills are green and the river is brown and full" },
  "L-HH6nm2VDM": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow on the ground and ice on the river. It was put online on 3 March 2026" },
  "jXr2NnBh7a4": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow everywhere. It was put online on 30 December 2026" },
  "ktNSfq2-Wp0": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Somebody is in a T-shirt. It was put online on 1 July 2024" },
  "lTzQVzjLKFU": { m: [9, 10], sure: "looks", is: "Autumn", why: "The bushes are yellow. It was put online on 6 October 2023" },
  "Tqg_l8TZxXU": { m: [11, 3], sure: "looks", is: "Late autumn or early spring", why: "Brown grass and a little snow. The creator gives no month" },
  "9xDTewQvy2I": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green trees, and people eat in a yurt. It was put online on 11 July 2023" },
  "KpXw-_FCsLQ": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green trees and dry hills. It was put online on 27 August 2026" },
  "WFRi_MPYzkc": { m: [4, 5], sure: "looks", is: "Spring", why: "Fresh green and brown water. It was put online on 12 May 2026" },
  "BM3gTiYicK0": { m: [8], sure: "month", is: "2 August 2026", why: "The title says 2 August 26" },
  "KElW7VU33yc": { m: [10, 11], sure: "looks", is: "Autumn", why: "Few leaves left and no snow. It was put online on 13 November 2026" },
  "7Ej_8mhyC6A": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow on the road. It was put online on 21 January 2024" },
  "y-Bh13uHAp4": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The creator tags it #wintertourism, and there is deep snow" },
  "qAkEuByrMCI": { m: [2, 3], sure: "looks", is: "Late winter", why: "Old snow in patches. The creator gives no month" },
  "8RfwF8S8EEA": { m: [4], sure: "month", is: "April 2025", why: "The creator tags it #april2025" },
  "AZ4y48J0L2A": { m: [6], sure: "month", is: "June 2026", why: "The title says June 2026" },
  "xafKqDIwHJw": { m: [9], sure: "month", is: "3 September 2026", why: "The creator gives the date" },
  "mQEkH2OpoLc": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and there is deep snow" },
  "0pyvN2S8VsU": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The creator tags it #wintertourism, and there is deep snow" },
  "q4MDjgOfess": { m: [9], sure: "month", is: "Late September", why: "The title says the end of September" },
  "8B9SUO-muZo": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and the lake is frozen" },
  "1A4Kyefm6UI": { m: [3], sure: "month", is: "March 2026", why: "The title says March 2026" },
  "8tf6DRnao44": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The creator tags it #WinterVibes, and there is snow" },
  "oiCB9sUQzkE": { m: [3, 4], sure: "season", is: "Spring", why: "The title says spring, and the trees are in blossom" },
  "YExiNTizkyQ": { m: [12], sure: "month", is: "December", why: "The title says December" },
  "2It191qAW74": { m: [9, 10, 11], sure: "season", is: "Autumn", why: "The title says autumn" },
  "GXQ01S99Jas": { m: [9, 10, 11], sure: "season", is: "Autumn", why: "The title says autumn, and the trees are yellow" },
  "oAflefDFsas": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and there is snow" },
  "XdCX4t6kkDQ": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow on the ground, and the creator tags it #snow" },
  "Nvoh3hC3Z-0": { m: [6], sure: "month", is: "June 2026", why: "The title says June 2026" },
  "p94po_9Y3PY": { m: [6], sure: "month", is: "20 June 2026", why: "The creator gives the date" },
  "q5DKXTY1gAE": { m: [9, 10], sure: "looks", is: "Autumn", why: "Yellow bushes and trees. The creator gives no month" },
  "Pvc56l6i-4A": { m: [10], sure: "month", is: "October 2026", why: "The title says October 2026" },
  "hUQUMsBX8sM": { m: [10, 11], sure: "season", is: "Autumn", why: "The creator says it was autumn when they went to sleep" },
  "aZixiQB4vZo": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and there is deep snow" },
  "E32D93Os3gA": { m: [7], sure: "month", is: "25 July 2026", why: "The title gives the date" },
  "gc8NR2wNBko": { m: [12], sure: "month", is: "December", why: "The title says December" },
  "00DdxxNU0H4": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and there is snow" },
  "KbJp_OlvI0s": { m: [9, 10, 11], sure: "season", is: "Autumn", why: "The title says autumn, and the leaves are yellow" },
  "81LqZXDInOQ": { m: [3, 4, 5], sure: "season", is: "Spring", why: "The title says spring, and the tulips are out" },
  "ug6EwSGcEzc": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The title says winter, and there is snow" },
  "gmgCZ_0hss4": { m: [10], sure: "month", is: "10 October 2026", why: "The title gives the date" },
  "bmpSKodzLec": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The creator tags it #winter #2026, and there is deep snow" },
  "OroYvLcpe_g": { m: [11], sure: "month", is: "November", why: "The title says November" },
  "6P5i63840M4": { m: [6], sure: "month", is: "9 June 2026", why: "The creator gives the date" },
  "AVetnSmcLJc": { m: [4], sure: "month", is: "April 2025", why: "The title says April 2025" },
  "iqgmA425gu8": { m: [5, 6, 7, 8], sure: "looks", is: "Summer", why: "Green trees. The creator gives no month" },
  "WujcNSDI4Rc": { m: [5, 6, 7, 8, 9], sure: "looks", is: "The warm months", why: "No snow, dry ground and strong sun" },
  "p8HKGayE_IA": { m: [5, 6, 7, 8, 9], sure: "looks", is: "The warm months", why: "No snow, dry ground and strong sun" },
  "IdnGzuoqCRw": { m: [5, 6, 7, 8, 9], sure: "looks", is: "The warm months", why: "No snow, dry ground and strong sun" },
  "GBqi52SPE_Y": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green meadows" },
  "qRqCcpfnfek": { m: [4], sure: "month", is: "April", why: "The creator says April" },
  "r829lizcN8k": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "5AaP2qH9ZaU": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green trees and light clothes" },
  "98EocTFnWes": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow everywhere" },
  "MN_NY_Ino1k": { m: [10], sure: "month", is: "October", why: "The creator says October" },
  "RGxz8YK1lvI": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow on the rocks" },
  "nOzl6JzOUbM": { m: [3, 4, 10, 11], sure: "looks", is: "Spring or late autumn", why: "Bare trees, no snow" },
  "FK1Y6F0ESmU": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass and yurts" },
  "yF3OU8UeqRs": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "ujD7kTQ_sqc": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass and yurts" },
  "3KTQOcE2e-U": { m: [], sure: "none", is: "Month not known", why: "No snow, dry grass" },
  "ROxgS5bo-Jw": { m: [5], sure: "month", is: "May 2026", why: "The creator says May, and the poppies are out" },
  "mosMHyABE5o": { m: [12, 1, 2], sure: "looks", is: "Winter", why: "Snow in the first shot" },
  "WNCy8SeRyJ4": { m: [], sure: "any", is: "Food and town", why: "The season can't be seen" },
  "kqEpLpPpB8M": { m: [], sure: "any", is: "Food", why: "Indoors" },
  "CY8AqrWWBLw": { m: [], sure: "any", is: "Food", why: "Indoors" },
  "sXgc-XiEzwQ": { m: [], sure: "any", is: "Food", why: "Indoors" },
  "2yY1TNURIS8": { m: [12, 1, 2, 3], sure: "looks", is: "The ski season", why: "Skiing on snow" },
  "p8sFCT7m_ys": { m: [12, 1, 2, 3], sure: "looks", is: "The ski season", why: "Skiing on snow" },
  "7mCFaSX7uiM": { m: [12, 1, 2, 3], sure: "looks", is: "The ski season", why: "Skiing on snow" },
  "tPjvXc6OlQo": { m: [], sure: "none", is: "Month not known", why: "Dry brown ground, no snow" },
  "lQGYVlKF9bA": { m: [], sure: "none", is: "Month not known", why: "Dry brown ground, no snow" },
  "02GLHBNAKnk": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "rWv0A0BqjuI": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "A full beach" },
  "ngKPD05N8Fo": { m: [], sure: "none", is: "Month not known", why: "A sunset. The season can't be seen" },
  "NbGo-2CSuqY": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "People swimming" },
  "LJxnVSA-Q_w": { m: [12, 1, 2, 6, 7, 8], sure: "looks", is: "Winter and summer", why: "Both a snowy shore and warm days" },
  "6YVU4i8QJaU": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "0QpFNeTP-Qw": { m: [12, 1, 2, 6, 7, 8], sure: "season", is: "Winter and summer", why: "The reel shows the lake frozen and in summer" },
  "UQ3ZOniAFX0": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "A yurt camp in green grass" },
  "JFMW1bNW2jU": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "tQk1Sa0pp6g": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Green grass" },
  "NQvD4jn3A4g": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Open water and a boat" },
  "GR43_y7kZrY": { m: [6, 7, 8, 9], sure: "looks", is: "The warm months", why: "No snow, and Kel-Suu is open" },
  "irj4nDFDn3g": { m: [9, 10], sure: "looks", is: "Autumn", why: "Yellow grass" },
  "TurPJYciIas": { m: [7], sure: "month", is: "July 2024", why: "The creator says July 2024" },
  "fre6nfXxPhc": { m: [7, 8, 9], sure: "looks", is: "Summer", why: "No snow on the pass" },
  "QMv8C3wp9MM": { m: [7, 8, 9], sure: "looks", is: "Summer", why: "No snow on the trail" },
  "BkiZyCEYT8s": { m: [], sure: "any", is: "Food", why: "The season can't be seen" },
  "NW5ehnV7m28": { m: [9, 10], sure: "season", is: "The walnut harvest", why: "The walnut harvest is in September and October" },
  "c9aA15pJHsE": { m: [12, 1, 2], sure: "season", is: "Winter", why: "The reel shows the village in snow" },
  "fIhMuS3UYoY": { m: [9, 10, 11], sure: "looks", is: "Autumn", why: "Yellow leaves" },
  "SLRrpxeiUcY": { m: [3, 11], sure: "looks", is: "Early spring or late autumn", why: "Bare trees, no snow" },
  "ZSTZO9g6Iww": { m: [4, 5, 6, 7, 8], sure: "looks", is: "Spring or summer", why: "Green trees" },
  "CqS7yzfffdY": { m: [], sure: "none", is: "Month not known", why: "No snow" },
  "dYLxrQlq3A4": { m: [], sure: "none", is: "Month not known", why: "No snow" },
  "l0FxMvSfzMA": { m: [6, 7, 8], sure: "season", is: "Summer", why: "The creator says summer" },
  "yF3zzuZouT8": { m: [5, 6, 7, 8, 9], sure: "looks", is: "The warm months", why: "Green trees below snowy peaks" },
  "MJeDnrGuygk": { m: [6, 7, 8], sure: "looks", is: "Summer", why: "Flowers and green trees" },
  "lyjUdYnMTm8": { m: [], sure: "any", is: "Bazaar", why: "The season can't be seen" },
  "9TJu4vC6dmE": { m: [], sure: "any", is: "Food", why: "Indoors" },
  "PeNd1zZrj94": { m: [], sure: "any", is: "Food", why: "Indoors" },
  "ikWraajiOzM": { m: [], sure: "any", is: "Food", why: "Indoors" }
};

// More reels, in the same shape as WATCH in watch.js. Each one was played and checked on 31 December 2026.
const SEASON_WATCH = [
  { id: "y-Bh13uHAp4", by: "Offroad Tour Kyrgyzstan", at: "offroadtourkyrgyzstan", made: "company", len: 32, place: "skazka", tags: ["Canyons", "Snow"], title: "Fairytale Canyon under snow", about: "The red ridges from above, white with snow.", beats: [{ sec: 0, name: "Fairytale Canyon under snow" }] },
  { id: "qAkEuByrMCI", by: "Monts Célestes Trekking Kirghizstan", at: "montscelestestrekking", made: "company", len: 17, place: "skazka", tags: ["Canyons", "Snow"], title: "The last snow in Fairytale Canyon", about: "Patches of snow between the red ridges.", beats: [{ sec: 0, name: "The last snow in Fairytale Canyon" }] },
  { id: "8RfwF8S8EEA", by: "Aakhil Travel", at: "AakhilTravel", made: "traveler", len: 69, place: "skazka", tags: ["Canyons", "Hiking"], title: "Fairytale Canyon in April", about: "A walk between the red ridges in spring.", beats: [{ sec: 0, name: "Fairytale Canyon in April" }] },
  { id: "AZ4y48J0L2A", by: "Jnfr921", at: "Jnfr921", made: "traveler", len: 60, place: "skazka", tags: ["Canyons", "Hiking"], title: "Fairytale Canyon in June", about: "Two people on the ridges.", beats: [{ sec: 0, name: "Fairytale Canyon in June" }] },
  { id: "xafKqDIwHJw", by: "zeyan liu", at: "hahiZY", made: "traveler", len: 95, place: "skazka", tags: ["Canyons", "Hiking"], title: "A sunny September day in the canyon", about: "Climbing around on the red slopes.", beats: [{ sec: 0, name: "A sunny September day in the canyon" }] },
  { id: "mQEkH2OpoLc", by: "Kyrgyzstan Tours | Kyrgyz Nature Travel", at: "maksatbekazizov", made: "company", len: 23, place: "song-kul", tags: ["Horses", "Snow", "Lakes"], title: "On a horse through the snow to Song-Kul", about: "Riders and a dog in deep snow.", beats: [{ sec: 0, name: "Out over the snow" }, { sec: 2.7, name: "In the valley" }, { sec: 6, name: "Up a stony hill" }, { sec: 8.4, name: "Snowy mountains all around" }, { sec: 11.7, name: "Back on the snow" }, { sec: 14.7, name: "Through deep snow" }, { sec: 18.6, name: "A wide white plain below" }] },
  { id: "0pyvN2S8VsU", by: "Offroad Tour Kyrgyzstan", at: "offroadtourkyrgyzstan", made: "company", len: 55, place: "song-kul", tags: ["Snow", "Lakes"], title: "The south side of Song-Kul in winter", about: "One car on a road through the snow.", beats: [{ sec: 0, name: "The road on the south side" }, { sec: 9, name: "White and flat all around" }, { sec: 34, name: "The car from the front" }, { sec: 46, name: "The mountains to the south" }] },
  { id: "q4MDjgOfess", by: "doublesunday", at: "doublesundaykg", made: "traveler", len: 9, place: "song-kul", tags: ["Yurts", "Snow", "Lakes"], title: "Yurts in the snow in late September", about: "The end of the season at the lake.", beats: [{ sec: 0, name: "Yurts in the snow" }, { sec: 5.2, name: "The lake behind the camp" }] },
  { id: "8B9SUO-muZo", by: "Chingiz__Life", at: "chingiz__life", made: "traveler", len: 15, place: "kel-suu", tags: ["Lakes", "Snow"], title: "Kel-Suu frozen", about: "Clear ice below the cliffs.", beats: [{ sec: 0, name: "Kel-Suu frozen" }] },
  { id: "1A4Kyefm6UI", by: "Shukhratbek Azimov Bekzad", at: "shukhratbekazimov", made: "traveler", len: 36, place: "osh", tags: ["Snow", "City"], title: "Snow in Osh in March", about: "Snow falling below Sulaiman-Too.", beats: [{ sec: 0, name: "The cave museum in the snow", in: "Cave museum", lat: 40.52866, lon: 72.78373 }] },
  { id: "8tf6DRnao44", by: "Temirova Toktokan", at: "Temirova.91", made: "traveler", len: 27, place: "osh", tags: ["Snow", "City"], title: "Driving through Osh in the snow", about: "A white day in the city.", beats: [{ sec: 0, name: "Driving through Osh in the snow" }] },
  { id: "oiCB9sUQzkE", by: "Osh Walker", at: "OshWalker", made: "traveler", len: 16, place: "osh", tags: ["City", "Hiking"], title: "Spring at Sulaiman-Too", about: "Trees in blossom. The colours look edited.", beats: [{ sec: 0, name: "Spring at Sulaiman-Too" }] },
  { id: "YExiNTizkyQ", by: "Айсулуу", at: "Aisuluu007", made: "traveler", len: 28, place: "ala-archa", tags: ["Snow"], title: "Ala-Archa in December", about: "A white valley and an icy river.", beats: [{ sec: 0, name: "Ala-Archa in December" }] },
  { id: "2It191qAW74", by: "Kyrgyzstan", at: "Kyrgyzstan-z3h", made: "traveler", len: 15, place: "ala-archa", tags: ["Hiking"], title: "Autumn in Ala-Archa", about: "Yellow trees and clouds over the valley.", beats: [{ sec: 0, name: "Autumn in Ala-Archa" }] },
  { id: "GXQ01S99Jas", by: "IRLnotes", at: "IRLnotes", made: "traveler", len: 15, place: "ala-archa", tags: ["Hiking"], title: "A golden forest in Ala-Archa", about: "Walking under yellow trees.", beats: [{ sec: 0, name: "A golden forest in Ala-Archa" }] },
  { id: "oAflefDFsas", by: "Double Wanderlust", at: "Doublewanderlust", made: "traveler", len: 15, place: "burana", tags: ["Snow", "History"], title: "Burana Tower in the snow", about: "A sunny winter day at the tower.", beats: [{ sec: 0, name: "Burana Tower in the snow" }] },
  { id: "XdCX4t6kkDQ", by: "Amit HP world", at: "amithpworld4721", made: "traveler", len: 45, place: "burana", tags: ["Snow", "History"], title: "A cold day at Burana Tower", about: "Patches of snow around the tower.", beats: [{ sec: 0, name: "A cold day at Burana Tower" }] },
  { id: "Nvoh3hC3Z-0", by: "Jnfr921", at: "Jnfr921", made: "traveler", len: 59, place: "burana", tags: ["History"], title: "Burana Tower in June", about: "A summer visit to the tower.", beats: [{ sec: 0, name: "Burana Tower in June" }] },
  { id: "p94po_9Y3PY", by: "TOT_TRAVEL", at: "TOT_TRAVEL", made: "traveler", len: 12, place: "jeti-oguz", tags: ["Horses"], title: "Horses on a green meadow at Jeti-Oguz", about: "Grass, spruce trees and grazing horses.", beats: [{ sec: 0, name: "Horses on a green meadow at Jeti-Oguz" }] },
  { id: "q5DKXTY1gAE", by: "KULCHORO | CENTRAL ASIA", at: "Kulchoro_CA", made: "company", len: 37, place: "jeti-oguz", tags: ["Hiking"], title: "Jeti-Oguz in autumn colours", about: "Red cliffs and yellow bushes.", beats: [{ sec: 0, name: "Jeti-Oguz in autumn colours" }] },
  { id: "Pvc56l6i-4A", by: "Nurul Ulfa", at: "nurululfa1280", made: "traveler", len: 49, place: "arashan", tags: ["Snow"], title: "First snow in Altyn-Arashan", about: "The valley turns white in October.", beats: [{ sec: 0, name: "Steps in the first snow" }, { sec: 13.8, name: "Around the camp" }, { sec: 27, name: "Horses in the snow" }, { sec: 43, name: "The yurt and the huts" }] },
  { id: "hUQUMsBX8sM", by: "memorie sh", at: "memorie-sh", made: "traveler", len: 32, place: "arashan", tags: ["Snow", "Yurts"], title: "They woke up to snow in Altyn-Arashan", about: "Autumn in the evening, snow in the morning.", beats: [{ sec: 0, name: "The evening they came" }, { sec: 5.2, name: "Snow the next morning" }, { sec: 18.7, name: "The valley without snow" }] },
  { id: "aZixiQB4vZo", by: "Bülent", at: "serdengecti29", made: "traveler", len: 17, place: "arashan", tags: ["Snow"], title: "The Altyn-Arashan gorge in winter", about: "A river between snowy banks.", beats: [{ sec: 0, name: "The Altyn-Arashan gorge in winter" }] },
  { id: "E32D93Os3gA", by: "TOT_TRAVEL", at: "TOT_TRAVEL", made: "traveler", len: 17, place: "arashan", tags: ["Hiking"], title: "Altyn-Arashan in July", about: "Cows on the green slopes.", beats: [{ sec: 0, name: "Altyn-Arashan in July" }] },
  { id: "gc8NR2wNBko", by: "Saqlain Trangpa", at: "muhammadsaqlain4642", made: "traveler", len: 6, place: "bishkek", tags: ["City"], title: "An ice rink in Bishkek in December", about: "People skating under the lights.", beats: [{ sec: 0, name: "An ice rink in Bishkek in December" }] },
  { id: "00DdxxNU0H4", by: "Surya Amar", at: "SuryaAmar", made: "traveler", len: 23, place: "bishkek", tags: ["City", "Snow"], title: "Winter in Bishkek", about: "Snowy streets and a New Year tree.", beats: [{ sec: 0, name: "Winter in Bishkek" }] },
  { id: "KbJp_OlvI0s", by: "IshaansPOV", at: "Ishaaaanforyou", made: "traveler", len: 25, place: "bishkek", tags: ["City"], title: "Bishkek in autumn", about: "Yellow leaves in the parks.", beats: [{ sec: 0, name: "Bishkek in autumn" }] },
  { id: "81LqZXDInOQ", by: "Andie Plaza", at: "andieplaza", made: "traveler", len: 31, place: "bishkek", tags: ["City"], title: "Tulips in Bishkek", about: "The parks in spring.", beats: [{ sec: 0, name: "Tulips in Bishkek" }] },
  { id: "ug6EwSGcEzc", by: "Sayem Vlogs", at: "SayemVlogs", made: "traveler", len: 9, place: "issyk-kul", tags: ["Lakes", "Snow"], title: "Snow on a pier at Issyk-Kul", about: "A grey winter day by the lake.", beats: [{ sec: 0, name: "Snow on a pier at Issyk-Kul" }] },
  { id: "gmgCZ_0hss4", by: "Гульбарчын Джекшеновна", at: "barchyn1359", made: "traveler", len: 38, place: "issyk-kul", tags: ["Lakes"], title: "Issyk-Kul in October", about: "An empty beach and small waves.", beats: [{ sec: 0, name: "Issyk-Kul in October" }] },
  { id: "bmpSKodzLec", by: "Kyrgyz", at: "KyrgyzKGS", made: "traveler", len: 12, place: "karakol", tags: ["Snow", "City"], title: "Karakol under snow", about: "High snow along the street.", beats: [{ sec: 0, name: "Karakol under snow" }] },
  { id: "OroYvLcpe_g", by: "vputnap", at: "alexey.pognali", made: "traveler", len: 59, place: "ala-kul", tags: ["Hiking", "Snow"], title: "To Ala-Kul in November", about: "Hikers in the snow on the way up.", beats: [{ sec: 0, name: "Ala-Kul lake in November" }, { sec: 3.8, name: "On the way up the gorge", way: ["karakol", "ala-kul"] }, { sec: 9.4, name: "The second bridge", ...SPOT.akBridge }, { sec: 17.4, name: "A hut in the forest" }, { sec: 19.6, name: "Over the big stones" }, { sec: 30.8, name: "Ice on the rocks" }, { sec: 35.2, name: "Deep snow near the lake" }, { sec: 49.2, name: "At the lake", text: "The water wasn't frozen yet." }] },
  { id: "6P5i63840M4", by: "Journey.kyrgyzstan Traveling", at: "journey.kyrgyzstan", made: "company", len: 15, place: "ala-kul", tags: ["Hiking", "Snow"], title: "A snowstorm on the Ala-Kul pass in June", about: "Heavy snow on 9 June 2026.", beats: [{ sec: 0, name: "Snow on the pass", text: "9 June 2026.", ...SPOT.akPass }, { sec: 3.6, name: "The lake, still frozen" }, { sec: 5.6, name: "Hikers in the snow", ...SPOT.akPass }, { sec: 9.6, name: "No new snow at Keldike", ...SPOT.akKeldike }, { sec: 13.2, name: "From Sirota camp", text: "The next group went up from here.", ...SPOT.akSirota }] },
  { id: "AVetnSmcLJc", by: "JONO5K1", at: "JONO5K1", made: "traveler", len: 62, place: "tash-rabat", tags: ["History"], title: "Inside Tash-Rabat in April", about: "The dark stone rooms, with snow outside.", beats: [{ sec: 0, name: "The stone corridor" }, { sec: 8.3, name: "A dark side room with ice on the floor" }, { sec: 42, name: "Back in the corridor" }, { sec: 47.3, name: "The gate" }, { sec: 56.5, name: "The corridor again" }] },
  { id: "iqgmA425gu8", by: "#Живая природа#", at: "", made: "traveler", len: 17, place: "arslanbob", tags: ["Hiking"], title: "The big waterfall in the mountains above Arslanbob", about: "Seen from far, over the green trees.", beats: [{ sec: 0, name: "The big waterfall in the mountains above Arslanbob", in: "Big waterfall", lat: 41.38036, lon: 72.9362 }] },
  { id: "9zkOnSxffHI", by: "Агатай", at: "kalil_tegin", made: "traveler", len: 58, place: "uzgen", tags: ["History"], title: "The old buildings of Uzgen in winter", about: "Bare trees, dry grass and blue sky, with nobody else around.", beats: [{ sec: 0, name: "The minaret in winter", ...SPOT.uzMinaret }, { sec: 24.5, name: "The mausoleums", ...SPOT.uzTombs }] },
  { id: "N4ohssU3mbM", by: "Eduard Omurbaev", at: "oeduard5175", made: "traveler", views: 1474, len: 58, place: "jalal-abad", tags: ["City"], title: "Spring at the health resort above Jalal-Abad", about: "New leaves on 31 March 2026, and taps where you can fill a cup.", beats: [{ sec: 0, name: "Old trees at the resort", ...SPOT.jaResort }, { sec: 11.2, name: "The house with the spring water", ...SPOT.jaResort }, { sec: 13, name: "Fruit trees" , ...SPOT.jaResort }, { sec: 22, name: "The taps", text: "The signs say where the water comes from and what's in it.", ...SPOT.jaResort }, { sec: 52.6, name: "Back under the trees", ...SPOT.jaResort }] },
  { id: "7Ej_8mhyC6A", by: "Kanybek Samsakov", at: "kanybeksamsakov9536", made: "traveler", views: 104, len: 60, place: "naryn", tags: ["Snow", "City"], title: "The way into Naryn in winter", about: "The road goes past a red rock, and then the white hills open up.", beats: [{ sec: 0, name: "The road into Naryn" }] },
  { id: "KElW7VU33yc", by: "Эсте калган көз ирмем", at: "AizaKerim", made: "traveler", views: 1925, len: 30, place: "naryn", tags: ["City"], title: "A clear autumn day in Naryn", about: "The main street, with rocky mountains right behind it.", beats: [{ sec: 0, name: "The main street" }] },
  { id: "BM3gTiYicK0", by: "Нурлан Данияров", at: "НурланДанияров-г9й", made: "traveler", views: 7290, len: 20, place: "naryn", tags: ["Yurts", "Food"], title: "Lunch by a yurt in Salkyn-Tor", about: "Meat on the fire and a kettle for tea, on 2 August 2026.", beats: [{ sec: 0, name: "A yurt in Salkyn-Tor", ...SPOT.nrSalkyn }] },
  { id: "WFRi_MPYzkc", by: "Words of wisdom", at: "ТахТах-ц5ь", made: "traveler", views: 4309, len: 29, place: "naryn", tags: ["Canyons"], title: "Spring at Eki-Naryn", about: "Spruce slopes, brown water and red cliffs.", beats: [{ sec: 0, name: "Spruces above the river", ...SPOT.nrRivers }, { sec: 17.3, name: "The bend under the red cliffs", ...SPOT.nrRivers }] },
  { id: "KpXw-_FCsLQ", by: "guli travels", at: "gulayimyrysbaeva2411", made: "traveler", views: 5012, len: 24, place: "naryn", tags: ["City"], title: "A summer day in Naryn", about: "New buildings, the bus station, the electric bus and a big Ferris wheel.", beats: [{ sec: 0, name: "New buildings going up" }, { sec: 14.3, name: "The bus station", ...SPOT.nrBus }, { sec: 16.5, name: "Along the street" }, { sec: 18.3, name: "Flats and an electric bus" }, { sec: 21, name: "The Ferris wheel", text: "We don't know if it runs yet." }] },
  { id: "d0WbuynKRno", by: "Azamat Jumabekov", at: "AzamatJumabekov-x8z", made: "traveler", views: 1441, len: 19, place: "talas", tags: ["Snow"], title: "A frosty road near Talas", about: "Trees white with frost along the road, on 23 December 2026.", beats: [{ sec: 0, name: "The road between white trees" }] },
  { id: "tVQC5K26Ahk", by: "WILDKG", at: "JanekErkebai", made: "traveler", views: 39548, len: 17, place: "talas", tags: ["Snow"], title: "The new Talas arch in the snow", about: "An arch over the road, with a flag and a statue on the hill next to it.", beats: [{ sec: 0, name: "The new arch", text: "We don't know exactly where on the road it stands." }, { sec: 3, name: "Snowy hills" }, { sec: 8.4, name: "The flag and the statue" }, { sec: 13, name: "Back to the arch" }] },
  { id: "eEqycbVujU0", by: "УТРК", at: "UTRKkgchannel", made: "traveler", views: 120763, len: 54, place: "talas", tags: ["Snow"], title: "The big snow of February 2026", about: "About 70 cm of snow fell in Talas, says the state broadcaster.", beats: [{ sec: 0, name: "Tractors clear the road" }, { sec: 33.5, name: "Snow up to the knees" }] },
  { id: "GmoKHoc_WBg", by: "Aiylvibe", at: "Aiylvibe", made: "traveler", views: 1370, len: 24, place: "talas", tags: ["Snow", "Nomad life"], title: "March in a village near Talas", about: "Snow on the hills, the first green and horses in the field.", beats: [{ sec: 0, name: "Fields under snowy hills" }] },
  { id: "fjyxiVcucQE", by: "Lakes-996", at: "Lakes-996", made: "traveler", views: 10350, len: 27, place: "talas", tags: ["Lakes", "Snow"], title: "Besh-Tash lake in spring", about: "Ice on the water and snow on the mountains.", beats: [{ sec: 0, name: "By car up the valley" }, { sec: 8.8, name: "Over the big stones" }, { sec: 11.3, name: "The lake with ice", ...SPOT.taBesh }, { sec: 21.5, name: "A break on the grass" }] },
  { id: "LuYikEMCafI", by: "гид Любовь alatoo_travels", at: "gid_Lyubov_alatoo", made: "company", views: 1316, len: 16, place: "talas", tags: ["Lakes"], title: "Besh-Tash lake in summer", about: "Green water between green slopes.", beats: [{ sec: 0, name: "The lake in summer", ...SPOT.taBesh }] },
  { id: "cYJOqwS_RKU", by: "UlanTashmatov", at: "Ulan_Tashmatov", made: "traveler", views: 5087, len: 61, place: "talas", tags: ["City"], title: "Talas from the air", about: "The river forest, the straight streets and the fields around the town.", beats: [{ sec: 0, name: "The river forest" }, { sec: 13, name: "The straight streets" }, { sec: 46, name: "The south side and the hills" }] },
  { id: "1SJNeXtTcHk", by: "Albert_Talas_Raduga", at: "Albert_Talas_Raduga", made: "traveler", views: 1226, len: 73, place: "talas", tags: ["City"], title: "The new fountain at night", about: "Coloured water in the new centre of Talas, autumn 2026.", beats: [{ sec: 0, name: "The fountain from afar" }, { sec: 4, name: "A small train with lights" }, { sec: 25, name: "The fountain up close" }, { sec: 61, name: "Lights along the path" }, { sec: 71, name: "Red water" }] },
  { id: "7qLtgLAgzjA", by: "Александр Мячин", at: "АлександрМячин-б5т", made: "traveler", views: 1891, len: 10, place: "talas", tags: ["Snow"], title: "Snow in Kopuro-Bazar", about: "A village in the mountains east of Talas, on 5 November 2025.", beats: [{ sec: 0, name: "Snow in the village" }] }
];
// The sharpest still of each, where it isn't the usual one
const SEASON_STILLS = {"d0WbuynKRno": "oar1", "tVQC5K26Ahk": "oar1", "eEqycbVujU0": "oar2", "GmoKHoc_WBg": "oar3", "fjyxiVcucQE": "oar2", "LuYikEMCafI": "oar3", "cYJOqwS_RKU": "oar1", "1SJNeXtTcHk": "oar3", "7qLtgLAgzjA": "oar2", "7Ej_8mhyC6A": "oar3", "KElW7VU33yc": "oar1", "BM3gTiYicK0": "oar3", "WFRi_MPYzkc": "oar3", "KpXw-_FCsLQ": "oar3", "N4ohssU3mbM": "oar3", "9zkOnSxffHI": "oar1", "qAkEuByrMCI": "oar3", "xafKqDIwHJw": "oar3", "q5DKXTY1gAE": "oar2", "OroYvLcpe_g": "oar2", "00DdxxNU0H4": "oar2", "bmpSKodzLec": "oar3", "ug6EwSGcEzc": "oar3", "8B9SUO-muZo": "oar1", "8tf6DRnao44": "oar3", "hUQUMsBX8sM": "oar1", "AVetnSmcLJc": "oar3", "0pyvN2S8VsU": "oar3"};
