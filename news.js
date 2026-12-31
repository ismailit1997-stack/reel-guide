// What is closed, banned or different right now. Checked by hand, see NEWS.md. The storm and avalanche warnings are not in here:
// update-news.mjs reads those from the government's weather service every hour. newsview.js draws both.
//   kind: closed, rule (not allowed), road, border, holiday, air, ski, city.
//   places: ids from WHERE (watch.js). regions: for news about a whole region. all: true = the whole country.
//   from: the day it started or was reported. until: the last day it matters, then it disappears by itself. Leave it out when nobody gave an end date.
//   map: what to mark on the map, when it isn't just the places or regions: lines and points are ids from news-shapes.js, close = a place, for streets in
//        a town, shut: true = marked in red as closed.
//   checked: the day we last read the source. again: how many days that stays good. After that the page tells people to ask first.
//   short: a few words for beside a reel. Only for what is closed or not allowed. pic: another still than the one of the place itself.
const NEWS_CHECKED = "2026-12-31"; // the last day somebody went through all of this. Change it even when nothing else changed
const NEWS_EXAMPLE = true; // true while nothing updates the weather warnings: the ones in news-live.json stay on the page as an example, with their date. Make it false when the hourly job runs
const REGIONS = { chuy: "Bishkek and Chuy", "issyk-kul": "Issyk-Kul", naryn: "Naryn", osh: "Osh", "jalal-abad": "Jalal-Abad", batken: "Batken", talas: "Talas" };
const REGION_OF = { bishkek: "chuy", "ala-archa": "chuy", burana: "chuy", karakol: "issyk-kul", "karakol-ski": "issyk-kul", "ala-kul": "issyk-kul", arashan: "issyk-kul", "jeti-oguz": "issyk-kul", skazka: "issyk-kul", "ak-say": "issyk-kul", bokonbayevo: "issyk-kul", "issyk-kul": "issyk-kul", "song-kul": "naryn", "kel-suu": "naryn", "tash-rabat": "naryn", arslanbob: "jalal-abad", osh: "osh", "osh-city": "osh", uzgen: "osh", "jalal-abad": "jalal-abad", naryn: "naryn", talas: "talas" };

const NEWS = [
  { id: "tash-rabat-repairs", kind: "closed", places: ["tash-rabat"], from: "2026-08-06", checked: "2026-12-31", again: 14, short: "Closed for repairs",
    title: "Tash-Rabat is closed for repairs", text: "The culture ministry asks visitors to stay away until the main work is done. Parts of the site are fenced off. The repairs run in stages until 2027, and there's no reopening date yet.",
    sources: [{ by: "Kaktus.media", link: "https://kaktus.media/doc/551026_istoricheskiy_kompleks_tash_rabat_zakryt_na_rekonstrykciu.html" }] },
  { id: "sulaiman-too-museums", kind: "closed", places: ["osh"], from: "2026-11-23", checked: "2026-12-31", again: 14, short: "Museums closed", pic: { id: "SLRrpxeiUcY", frame: "oar3", y: 48 },
    title: "Two museums on Sulaiman-Too are closed", text: "The Sulaiman-Too museum and the cave museum closed for rebuilding. The culture ministry says the hall in the main building stays open. The museum's own office told 24.kg that the whole complex is closed, so ask in Osh before you go. Nobody has given a reopening date.",
    sources: [{ by: "Economist.kg", link: "https://economist.kg/society/2026/11/24/sulayman-too-rekonstruktsiya-muzei/" }, { by: "24.kg", link: "https://24.kg/article/kompleks-sulajman-too-v-oshe-vremenno-zakroyut-na-rekonstrukciyu" }] },
  { id: "kel-suu-ice", kind: "rule", places: ["kel-suu"], from: "2026-12-25", until: "2027-04-30", checked: "2026-12-31", again: 14, short: "No cars on the ice",
    title: "Cars are banned from the ice at Kel-Suu", text: "The lake is frozen, but driving on it is not allowed. In late December the police stopped cars from Bishkek before they got onto the ice. They say the videos of cars on the lake are old.",
    sources: [{ by: "24.kg, from the Naryn police", link: "https://24.kg/article/miliciya-napomnila-o-zaprete-vuezda-avtomobilej-na-ozero-kel-suu" }] },
  { id: "new-year-holiday", kind: "holiday", all: true, from: "2026-12-21", until: "2027-01-10", checked: "2026-12-31", again: 10,
    title: "Long New Year break until 10 January", text: "1 to 7 January are public holidays, and most state workers are off until the 10th. Many bank offices are closed all that time. State museums and ticket offices may be closed too. We found no list of their holiday hours, so call before you go.",
    sources: [{ by: "Economist.kg, about the holiday", link: "https://economist.kg/society/2026/12/21/novogodnie-kanikuly-prodlili-kto-v-kyrgyzstane-budet-otdykhat-do-10-ianvaria/" }, { by: "Economist.kg, about the banks", link: "https://economist.kg/banki/2026/12/29/kak-budut-rabotat-banki-kyrgyzstana-s-31-dekabria-po-10-ianvaria-grafik/" }] },
  { id: "china-border-new-year", kind: "border", regions: ["naryn", "osh"], map: { points: ["torugart", "irkeshtam"], shut: true }, from: "2026-12-30", until: "2027-01-01", checked: "2026-12-31", again: 3,
    title: "Both road borders with China are closed on 1 January", text: "Nobody gets through at Torugart or Irkeshtam that day. They open again on 2 January at 8:00.",
    sources: [{ by: "24.kg, from the border service", link: "https://24.kg/article/pp-torugart-i-irkeshtam-na-kyrgyzsko-kitajskoj-granice-budut-zakryty-1-yanvarya" }] },
  { id: "bishkek-new-year-streets", kind: "city", places: ["bishkek"], map: { lines: ["chuy-avenue", "razzakov", "orozbekov"], close: "bishkek", shut: true }, from: "2026-12-30", until: "2026-12-31", checked: "2026-12-31", again: 2,
    title: "Streets around Ala-Too Square are closed on 31 December", text: "From 8:00 there are no cars on Chuy Avenue between Erkindik and Panfilov, or on Razzakov and Orozbekov on the side of Abdumomunov. The New Year concert starts at 17:00. Some buses run until about 4:00 or 5:00 at night.",
    sources: [{ by: "Economist.kg, from the city", link: "https://economist.kg/society/2026/12/30/gde-v-bishkeke-ogranichat-dvizhenie-31-dekabria/" }, { by: "Sputnik", link: "https://ru.sputnik.kg/20261230/bishkek-tsentr-proyezd-zakrytiye-1105814391.html" }] },
  { id: "naryn-road-ice", kind: "road", regions: ["naryn", "jalal-abad"], map: { lines: ["naryn-torugart", "naryn-baetov", "kazarman"] }, from: "2026-12-29", until: "2027-01-05", checked: "2026-12-31", again: 5,
    title: "Snow and ice on the road from Naryn to Torugart", text: "Road crews are spreading sand between Naryn and the Chinese border, and clearing snow on the road to Baetov and around Kazarman. The transport ministry asks drivers to slow down and keep their distance.",
    sources: [{ by: "Economist.kg, from the transport ministry", link: "https://economist.kg/transport/2026/12/29/na-trassakh-bishkek-naryn-torugart-i-naryn-baetov-vedut-borbu-s-gololedom/" }] },
  { id: "winter-driving", kind: "road", all: true, from: "2026-12-21", until: "2027-03-15", checked: "2026-12-31", again: 21,
    title: "The government's advice for mountain roads in winter", text: "The emergency ministry asks drivers on passes to use winter tyres and stay 500 metres behind the car in front. Take food, water, medicine, a small shovel and snow chains.",
    sources: [{ by: "Emergency ministry", link: "https://www.mchs.gov.kg/ru/news/v-svyazi-s-ponizheniem-temperatury-vozduha-na-territorii-respubliki-mchs-preduprezhdaet/" }] },
  { id: "bishkek-smog", kind: "air", places: ["bishkek"], from: "2026-12-25", until: "2027-02-15", checked: "2026-12-31", again: 7,
    title: "Heavy smog in Bishkek", text: "On 25 December the city had the third worst air of all big cities on IQAir's list, at 273. That counts as very unhealthy. It changes from day to day, so look at today's number before you plan a day outside.",
    sources: [{ by: "24.kg", link: "https://24.kg/a/1039347" }, { by: "Today's number on IQAir", link: "https://www.iqair.com/kyrgyzstan/bishkek" }] },
  { id: "ala-too-lifts", kind: "ski", places: ["karakol"], map: { points: ["jyrgalan"] }, from: "2026-12-18", until: "2027-03-31", checked: "2026-12-31", again: 21,
    title: "Lifts at the new Ala-Too Resort can stop in bad weather", text: "This is the new ski resort in Jyrgalan, not the older one above Karakol. It opened on 1 December. One visitor said people were stuck on a lift for about an hour. The resort says wind, fog and snow can stop the lifts.",
    sources: [{ by: "Time.kg", link: "https://time.kg/todaynews/obschestvo/386274-kanatki-v-ala-too-rezort-ne-rabotali-okolo-chasa-otvet-administracii.html" }] },
];

// Public holidays, when a museum can be closed even if its normal hours say it's open. The Muslim holidays aren't in the official list yet
const HOLIDAYS = [["2027-01-01", "2027-01-07", "New Year holiday"], ["2027-01-08", "2027-01-08", "Day off for state workers"], ["2027-01-27", "2027-01-27", "Election day"], ["2027-03-08", "2027-03-08", "Women's Day"], ["2027-03-21", "2027-03-21", "Nooruz"], ["2027-05-01", "2027-05-08", "May holidays"], ["2027-08-31", "2027-08-31", "Independence Day"]];
const HOLIDAYS_FROM = { by: "Vecherniy Bishkek, from the labour ministry", link: "https://www.vb.kg/doc/463651_skolko_dney_kyrgyzstancy_bydyt_rabotat_i_otdyhat_v_2027_gody.html" };

// Museums and sights with opening days. off: closed on these days of the week, 0 = Sunday. unsure: the sources don't agree about these days.
// lastFriday: also closed on the last Friday of the month. news: closed as long as that piece of news is on the page
const TEN_MUSEUMS = { by: "24.kg, September 2025", link: "https://24.kg/obschestvo/323944_prikosnutsya_kistorii10muzeev_bishkeka_iokrestnostey_stolitsyi/" };
const HOURS = [
  { name: "National History Museum", place: "bishkek", off: [1], lastFriday: true, hours: "9:00 to 18:00, tickets until 17:30", rule: "Closed on Mondays and on the last Friday of the month", phone: "+996 312 62-61-05", sources: [{ by: "The museum's own site", link: "https://historymuseum.kg/ru/%D1%80%D0%B5%D0%B6%D0%B8%D0%BC-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%8B/" }] },
  { name: "Aitiev Museum of Fine Arts", place: "bishkek", off: [], unsure: [1], hours: "mostly 11:00 to 19:00, on Sundays until 17:00", rule: "24.kg says it's open every day, a ticket site says it's closed on Mondays", sources: [TEN_MUSEUMS, { by: "Kupibilet", link: "https://www.kupibilet.ru/gid/kirgiziia/bishkek/natsionalnyi-muzei-izobrazitelnykh-iskusstv-imeni-gapara-aitieva" }] },
  { name: "Frunze House Museum", place: "bishkek", off: [1], hours: "9:30 to 17:30", rule: "Closed on Mondays", sources: [TEN_MUSEUMS] },
  { name: "Chingiz Aitmatov's house", place: "bishkek", off: [0], hours: "10:00 to 17:00", rule: "Closed on Sundays", sources: [TEN_MUSEUMS] },
  { name: "Animal museum in Ala-Archa", place: "ala-archa", off: [2, 3], hours: "9:00 to 17:00", rule: "Closed on Tuesdays and Wednesdays", sources: [TEN_MUSEUMS] },
  { name: "Cave museum on Sulaiman-Too", place: "osh", news: "sulaiman-too-museums", rule: "Closed for rebuilding, no reopening date" },
  { name: "Tash-Rabat", place: "tash-rabat", news: "tash-rabat-repairs", rule: "Closed for repairs, no reopening date" },
];
