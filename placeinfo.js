// What the place pages say (place.js draws them). One entry per place, same ids as WHERE in watch.js.
// Our own words, from the pages under "sources". Checked on the date in "checked": change that date only after reading the sources again.
//   pic: a frame from one of our reels. y: which part of the picture to keep, 0 = top.
//   year: every month once. shut: true = outside the usual season. months/best: only if the place differs from the thing to do there.
//   ways: no cost = the page says we don't know. take: companies and local offices, paid or not. Options from reels.js are added by place.js.
//   differ: when sources say different things. part = the part of the page it belongs to (when, ways, who, know).
const NODATE = "no date on their page", READ = "31 December 2026";
const INFO = {
  bishkek: {
    what: "The capital, at about 800 m with snowy mountains right behind it. Nearly every trip in the country starts here, and the bazaars and parks fill a day.",
    checked: READ, pic: { id: "yF3zzuZouT8", frame: "oardefault", y: 40, alt: "Bishkek from above, with snowy mountains behind the city" },
    glance: { best: "April to June, September and October", cost: "Free to walk around. A city bus is 17 som.", hard: "Easy" },
    year: [
      { m: [12,1,2], text: "Around 1 to 3°C by day and -6 to -8°C at night. Smog is a real problem: on 25 December 2026 Bishkek had the third worst air of the big cities on IQAir's list." },
      { m: [3], text: "About 11°C by day. It can still snow until early April." },
      { m: [4,5,6], text: "18 to 29°C and green. May has the most rain." },
      { m: [7,8], text: "About 31°C, and some days pass 35°C. Go out early or in the evening." },
      { m: [9,10], text: "25°C in September, 17°C in October. Good for walking." },
      { m: [11], text: "About 9°C by day, freezing at night. The smog season starts." } ],
    permit: { need: "", text: "You don't need a permit for the city. The visa rules did change: since the start of 2026, people from 55 countries, including most of the EU, the UK and the US, can stay 30 days in any 60 without a visa. It used to be 60 days." },
    ways: [
      { how: "Bus 153 from Manas airport", text: "Runs between the airport and the city. Pay by card. People have waited 30 minutes or more for it. At night it leaves at 00:00, 03:00 and 05:00.", cost: "122 som", on: "by card, October 2026" },
      { how: "Taxi from the airport", text: "Order it in an app like Yandex Go. The airport is 25 to 30 km from the centre.", cost: "About 800 som", on: "650 to 1,200, October 2026" },
      { how: "City bus or trolleybus", text: "No cash since 1 July 2026. Pay with a bank card, a QR code or the Tulpar card, which costs 60 som from the driver.", cost: "17 som", on: "October 2026" },
      { how: "Minibus (marshrutka)", text: "The small vans. These still take cash.", cost: "20 som", on: "October 2026" },
      { how: "Taxi in the city", text: "Yandex Go is the biggest app, then inDrive.", cost: "300 to 600 som", on: "for up to 10 km, October 2026" } ],
    own: { ok: true, text: "Most of the sights are within 2 km of Ala-Too Square, so you can do it on foot." },
    take: [
      { who: "Datka Travel", what: "Private city tour.", price: "$99 alone, $55 each for two, $40 each for three or four", on: NODATE, link: "https://datkatravel.com/private-bishkek-city-tour" },
      { who: "Too.kg", what: "City tour of 5 to 6 hours for your own group.", price: "$75 for up to four people", on: NODATE, link: "https://tours.too.kg/bishkek-city-tour" },
      { who: "Kyrgyz Guided Tours", what: "City tour, at least two people.", price: "$45 each", on: NODATE, link: "https://www.wetravel.com/trips/4726041603" },
      { who: "Central Asia Guide", what: "City tour, all year. You ask for the price.", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/bishkek-city-tour/" } ],
    differ: [
      { part: "know", about: "Do you have to register with the police?", says: [
        { text: "Only if you stay longer than 30 days, and then within 5 days of arriving.", by: "UK travel advice", link: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/entry-requirements" },
        { text: "Within 30 days.", by: "Canada's travel advice", link: "https://travel.gc.ca/destinations/kyrgyzstan" },
        { text: "Within 5 working days, unless your country is on the list that doesn't have to.", by: "The e-visa site", link: "https://evisa.e-gov.kg/get_information.php" } ], so: "Check the travel advice from your own country before you fly." } ],
    know: [
      "There are two bus stations. The new Bishkek Bus Station on the north edge is for long trips like Karakol. The Eastern station is for nearby towns like Tokmok, on the way to Burana.",
      "Keep your bag closed at Osh Bazaar and on busy buses. The UK warns about pickpockets there.",
      "Don't wave down a taxi on the street. Use an app.",
      "Some thieves pretend to be police and ask for a fine. Offer to go to the nearest station with them.",
      "The National History Museum is closed on Mondays." ],
    unknown: [ "If the 30 days become 60 again. The tourism agency proposed 60 days in any 120 in November 2026, but we found no sign it was approved.", "When the new Western Bus Station by Osh Market opens. It was almost finished in September 2026." ],
    sources: [
      { by: "Government of Kyrgyzstan, Resolution 855", link: "https://www.gov.kg/ru/npa/s/4751", for: "The 30-day rule, 31 December 2025" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/538103_v_kyrgyzstane_izmenen_poriadok_bezvizovogo_prebyvaniia_dlia_grajdan_55_stran.html", for: "The list of 55 countries" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/557106_v_kyrgyzstane_planiryut_yvelichit_srok_prebyvaniia_tyristov_iz_stran_s_bezvizom_do_60_dney.html", for: "The plan to go back to 60 days, 18 November 2026" },
      { by: "Reporter.kg", link: "https://reporter.kg/ru/transport-bishkeka-na-chem-segodnya-mozhno-ezdit-v-stolitse-kyrgyzstana/", for: "Bus and taxi prices, 1 October 2026" },
      { by: "Economist.kg", link: "https://economist.kg/transport/2026/07/01/bishkek-avtobusy-beznal-peresadki/", for: "No cash on buses, 1 July 2026" },
      { by: "WeatherSpark", link: "https://weatherspark.com/y/108097/Average-Weather-in-Bishkek-Kyrgyzstan-Year-Round", for: "Temperatures" },
      { by: "24.kg", link: "https://24.kg/a/1039347", for: "Smog, 25 December 2026" },
      { by: "Caravanistan", link: "https://caravanistan.com/kyrgyzstan/north/bishkek/transport/", for: "Bus stations" },
      { by: "UK travel advice", link: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security", for: "Safety" } ] },

  "ala-archa": {
    what: "A mountain gorge about 40 km south of Bishkek, with easy river paths and hard trails up to waterfalls and glaciers. It's the quickest way from the city into real mountains.",
    checked: READ, pic: { id: "MN_NY_Ino1k", frame: "oar3", y: 100, alt: "A rocky ridge high above the Ala-Archa gorge" },
    glance: { best: "June to September", cost: "250 som to get in, 40 som for the bus", hard: "Easy by the river, hard higher up" },
    year: [
      { m: [12,1,2,3], text: "Snow. The marked paths near the alpine camp are fine in good weather. Leave the waterfall and the Ratsek hut to people with winter gear and experience." },
      { m: [4], text: "Muddy, and icy in places." },
      { m: [5], text: "The low paths are good. There's still snow higher up." },
      { m: [6,7,8,9], text: "The season for the high trails, though snow can stay on the upper Ak-Sai trail until late June. Thunderstorms are common on July and August afternoons." },
      { m: [10,11], text: "October can be good when it's dry. In November the ice and snow come back." } ],
    permit: { need: "", text: "You only need the park ticket. Two travel companies say there's no border permit here. We didn't find a government page about it." },
    ways: [
      { how: "Bus 1", text: "Goes from the city to the park gate every 20 to 30 minutes, 08:00 to 19:00. From the gate a free electric bus takes you up to the alpine camp, where the trails start.", time: "40 to 60 minutes", cost: "40 som", on: "by card or QR code, December 2026" },
      { how: "Yandex taxi", text: "Easy to get in the city, hard to find at the gate. Arrange the way back before you walk off.", time: "40 to 50 minutes", cost: "800 to 1,200 som", on: "one way, November 2026" },
      { how: "Driver who waits for you", text: "There and back with waiting time.", time: "Half a day", cost: "3,000 to 4,500 som", on: "for the car, November 2026" } ],
    own: { ok: true, text: "The bus and the free shuttle take you to the trails. There's a board with all the trails in the park." },
    take: [
      { who: "Datka Travel", what: "Day trip with lunch.", price: "$100 alone, $65 each for two, $50 each for three or four", on: NODATE, link: "https://datkatravel.com/hiking-at-ala-archa-national-park-with-lunch" },
      { who: "Too.kg", what: "Half a day in a private car, park tickets included.", price: "$115 for one person, up to $170 for six", on: NODATE, link: "https://tours.too.kg/ala-archa-tour-private" },
      { who: "RideKG", what: "Private car and driver for the day.", price: "From $100 for the car", on: NODATE, link: "https://ridekg.com/" } ],
    differ: [
      { part: "ways", about: "Where does bus 1 leave from?", says: [
        { text: "Old Square, in the centre.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/?p=894" },
        { text: "The stop by the circus on Zhumabek Street.", by: "Weproject, December 2026", link: "https://weproject.media/articles/detail/iz-bishkeka-v-ala-archu-zimoy-bez-mashiny-kak-dobratsya-i-gde-otdokhnut/?amp=y" } ], so: "There were roadworks on the route in summer 2026. Look up bus 1 in the 2GIS app on the day." },
      { part: "know", about: "How do you pay at the gate?", says: [
        { text: "Card or QR code only.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/?p=894" },
        { text: "By card, or cash in a machine that gives no change.", by: "Travelbelka, September 2026", link: "https://travelbelka.ru/ekskursii/mesta/ala-archa/" } ], so: "Bring a card and some small notes." } ],
    know: [
      "Tickets went up on 8 June 2026: 250 som for adults and 180 som for children from 7 to 14. Under 7 is free.",
      "The Ak-Sai waterfall is 3.8 km and 700 m up, so 2 to 3 hours one way. The Ratsek hut takes 4 to 6 hours. The river path is easy and takes about 2 hours in all.",
      "A cable car opened in February 2026. It costs 600 som return, 400 for children. One climbing site says it runs from about 9:00 to 19:00 and is closed on Mondays. It also stops in strong wind and for repairs.",
      "The free park bus runs about every 10 minutes by day and every 30 to 40 minutes at night, says the same climbing site. At weekends the queue can be long.",
      "Petrol and diesel cars can't go in. They park at the gate for 50 som.",
      "They're building a hotel and a rail sled in the lower valley, so expect dust, trucks and some closed paths.",
      "Fridays to Sundays are the busiest.",
      "Bring a warm layer and shoes with grip, also in summer. Phone signal comes and goes.",
      "In winter, stay off the frozen river. The emergency number is 112." ],
    unknown: [ "Which building the animal museum is in.", "If the rail sled is open yet, and what it costs." ],
    sources: [
      { by: "Kaktus.media", link: "https://kaktus.media/doc/547793_v_parke_ala_archa_povysili_stoimost_posesheniia_i_vezda_elektromobiley.html", for: "Ticket prices, 11 June 2026" },
      { by: "24.kg", link: "https://24.kg/a/1032130", for: "The park director on opening times and building work, 4 November 2026" },
      { by: "Weproject", link: "https://weproject.media/articles/detail/iz-bishkeka-v-ala-archu-zimoy-bez-mashiny-kak-dobratsya-i-gde-otdokhnut/?amp=y", for: "Bus, cable car and winter advice, 17 December 2026" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/?p=894", for: "Trails and season, 27 December 2026" },
      { by: "SummitX", link: "https://summitx.info/en/articles/64816882", for: "Cable car hours, the park bus and the mountain huts, 2026" },
      { by: "Travelbelka", link: "https://travelbelka.ru/ekskursii/mesta/ala-archa/", for: "Cable car stops and closed paths, September 2026" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/558038_v_parke_ala_archa_vnov_ne_hvataet_avtobysov_po_vyhodnym_video.html", for: "Too few buses at weekends, 6 December 2026" },
      { by: "The Traveler", link: "https://www.thetraveler.org/how-to-visit-ala-archa-national-park-independently-from-bishkek/", for: "Taxi prices and what to bring, 10 November 2026" },
      { by: "Kabar", link: "https://en.kabar.kg/news/new-cable-car-to-be-opened-in-ala-archa-park/", for: "The cable car, 18 February 2026" },
      { by: "Too.kg", link: "https://tours.too.kg/permit", for: "Permits, 8 October 2026" } ] },

  burana: {
    what: "An 11th-century minaret, about 25 m high, standing in a field with old stone figures around it. It's what's left of Balasagun, a city on the Silk Road, and you can climb it.",
    checked: READ, pic: { id: "3KTQOcE2e-U", frame: "oar1", y: 10, alt: "The view from the top of Burana Tower" },
    glance: { best: "All year", cost: "About 220 som to get in", hard: "Easy, except the dark, narrow stairs" },
    year: [
      { m: [12,1,2], text: "You can visit, and clear days have the best mountain views. Snow makes the stairs slippery." },
      { m: [3], text: "Much like Bishkek, about 11°C by day." },
      { m: [4,5], text: "Poppies in spring. There may still be snow on the mountains." },
      { m: [6,7,8,9], text: "Hot, with little shade. Come early." },
      { m: [10,11], text: "Cooler. We found nothing about these months in particular." } ],
    permit: { need: "", text: "None of the permit lists we read has Burana on it." },
    ways: [
      { how: "Two minibuses", text: "Take 353 from the Eastern Bus Station in Bishkek to Tokmok, 1 to 1.5 hours. From the bazaar in Tokmok, 212 goes to the tower about once an hour. Tell the driver you want Burana.", time: "About 2 hours", cost: "About 150 som", on: "one way: 100 and 50, 2025 to 2026" },
      { how: "Minibus and taxi", text: "Take 353 to Tokmok and a taxi from there. The driver waits at the tower and brings you back.", time: "Half a day", cost: "800 to 1,000 som", on: "for the taxi, December 2026" },
      { how: "Taxi from Bishkek", text: "The quickest way, and the most expensive.", time: "About 1.5 hours", cost: "2,500 to 3,000 som", on: "one way, November 2026" } ],
    own: { ok: true, text: "Two minibuses get you there, or a minibus and a taxi from Tokmok." },
    take: [
      { who: "Datka Travel", what: "Burana and a tour of Bishkek in one day.", price: "$130 alone, $70 each for two, $50 each for three or four", on: NODATE, link: "https://datkatravel.com/medieval-burana-tower-and-bishkek-city-tour" },
      { who: "Too.kg", what: "Group day with Burana, canyons and the shore of Issyk-Kul.", price: "$95 alone, $80 each for two, $75 each for three or more", on: NODATE, link: "https://tours.too.kg/burana-canyons-issyk-kul-group-tour" },
      { who: "DocTour Kyrgyz", what: "Tours to Burana all year. You ask for the price.", link: "https://doctourkyrgyz.com/kyrgyzstan-tours/regions/chui/burana-tower/" } ],
    differ: [
      { part: "know", about: "What does it cost to get in?", says: [
        { text: "220 som, paid in August 2025.", by: "Dan Round the World", link: "https://danroundtheworld.com/how-to-visit-burana-tower-from-bishkek-kyrgyzstan/" },
        { text: "220 som, page updated in November 2026.", by: "Megan Starr", link: "https://www.meganstarr.com/burana-tower/" },
        { text: "150 som.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/burana-tower/" },
        { text: "100 som.", by: "Wanderlust Designers, December 2026", link: "https://www.wanderlustdesigners.com/burana-tower/" } ], so: "Bring 220 som in small notes. It's cash only." },
      { part: "know", about: "When does it close?", says: [
        { text: "At 17:00.", by: "Megan Starr", link: "https://www.meganstarr.com/burana-tower/" },
        { text: "At 19:00.", by: "Ummi Goes Where", link: "https://ummigoeswhere.com/burana-tower/" } ], so: "Plan to be out by 17:00." } ],
    know: [
      "You climb metal stairs on the outside, then steep stone steps in the dark, one person at a time. Not nice if you don't like tight spaces.",
      "Use your phone as a light, and wear shoes with grip.",
      "Bring water, food and toilet paper. Often nothing is sold there.",
      "Be back in Tokmok by about 16:00. People report the last minibus anywhere from 17:00 to 19:00.",
      "Groups arrive around 10:30, so come before that." ],
    unknown: [ "The official ticket price and opening hours. We found no page from the museum itself.", "If minibus 212 runs all winter." ],
    sources: [
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/burana-tower/", for: "History, stairs and the way back, December 2026" },
      { by: "Dan Round the World", link: "https://danroundtheworld.com/how-to-visit-burana-tower-from-bishkek-kyrgyzstan/", for: "Minibuses and the ticket, visit in August 2025" },
      { by: "Megan Starr", link: "https://www.meganstarr.com/burana-tower/", for: "Prices and hours, 25 November 2026" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/burana-tower/", for: "Winter visits, 1 December 2026" },
      { by: "Ummi Goes Where", link: "https://ummigoeswhere.com/burana-tower/", for: "What to bring, January 2025" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Burana_Tower", for: "Age and height" } ] },

  "issyk-kul": {
    what: "A huge mountain lake, 182 km long and slightly salty, at 1,600 m. The north shore has sandy beaches and hotels. The south shore is quieter, with yurt camps and canyons.",
    checked: READ, pic: { id: "LJxnVSA-Q_w", frame: "oar2", y: 100, alt: "A boat on the blue water of Issyk-Kul" },
    glance: { best: "July and August for swimming", cost: "The city beach in Cholpon-Ata is free. Some beaches charge 150 to 300 som.", hard: "Easy" },
    year: [
      { m: [12,1,2,3], text: "Cold and quiet. Most beach places are shut, but some hotels stay open. The open lake doesn't freeze. Shallow bays can, and that ice isn't safe to walk on." },
      { m: [4,5], text: "Quiet and cool. The water is still very cold, about 11 to 16°C." },
      { m: [6], text: "Up to 27°C by day. The water gets warm enough for most people around the end of the month." },
      { m: [7,8], text: "The high season. The water is about 20 to 22°C. The north shore is packed, so book two to four weeks ahead." },
      { m: [9], text: "Still about 24°C by day, with fewer people. The water drops to about 18°C." },
      { m: [10,11], text: "Cool in October, cold in November. Places start to close." } ],
    permit: { need: "", text: "You don't need a permit for the shores or for Karakol, says the travel company Too.kg. You do for the high mountains to the east, such as Enilchek and Khan Tengri." },
    ways: [
      { how: "Minibus to Cholpon-Ata (north shore)", text: "Leaves from Bishkek Bus Station when it's full, all year.", time: "4 to 5 hours", cost: "400 to 600 som", on: "July 2026" },
      { how: "Shared taxi to Cholpon-Ata", text: "A seat in a car from the same station.", time: "About 4 hours", cost: "1,000 to 1,500 som", on: "a seat, July 2026" },
      { how: "Minibus to Bokonbayevo (south shore)", text: "Ask for Bokonbaevo by name, because most minibuses to Karakol use the north shore.", time: "5 to 6 hours", cost: "500 to 650 som", on: "December 2026" },
      { how: "Summer train to Balykchy", text: "Goes to the west end of the lake. In 2026 it ran from 5 June to 13 September, so it isn't running now. It sells out weeks ahead.", time: "About 4 hours", cost: "150 som", on: "by card, 180 in cash, summer 2026" } ],
    own: { ok: true, text: "The north shore is easy by minibus. On the south shore a minibus gets you to Bokonbayevo, but you need a driver for the canyons and valleys." },
    take: [
      { who: "CBT Kyrgyzstan", what: "Two days on the south shore with an eagle demonstration. Meals, transport and a bed are included, for groups of four or more. CBT is the network of local tourism offices.", price: "$150 each", on: NODATE, link: "https://cbtkyrgyzstan.kg/winter-travel/dvuhdnevnyj-demonstraczionnyj-tur-po-ohote-na-orlov-na-yuzhnom-ozere-issyk-kul/" },
      { who: "Too.kg", what: "Two days on the south shore with a night in a yurt.", price: "$260 each", on: NODATE, link: "https://tours.too.kg/2-day-issyk-kul" },
      { who: "Datka Travel", what: "Two days on the south shore.", price: "$500 alone, $300 each for two, $250 each for three or four", on: NODATE, link: "https://datkatravel.com/2days-around-issyk-kul-lake" },
      { who: "Advantour", what: "Five days around the lake.", price: "$2,310 alone, $1,270 each for two, $885 each for four", on: NODATE, link: "https://www.advantour.com/kyrgyzstan/tours/cultural-tour4.htm" } ],
    differ: [
      { part: "know", about: "Are the beaches free?", says: [
        { text: "Resorts aren't allowed to charge people for walking through, said the mayor of Cholpon-Ata in 2022.", by: "Kaktus.media", link: "https://kaktus.media/doc/462735_otdyh_bez_zaborov._kak_bydet_rabotat_ykaz_sadyra_japarova_o_dostype_k_pliajam_issyk_kylia.html" },
        { text: "Several beaches charged 150 to 300 som in summer 2026.", by: "Freedom Travel", link: "https://freedom-travel.kz/media/guide/otdyh-na-issyk-kule/" } ], so: "The city beach in Cholpon-Ata is free. Bring some cash for the others." } ],
    know: [
      "It's too far for a relaxed day trip. You'd spend 8 hours or more on the road.",
      "In July and August, don't leave Bishkek on a Friday afternoon or drive back on a Sunday afternoon. Everybody does.",
      "The south shore is mostly pebbles and gets deep quickly, so bring water shoes.",
      "Nights are 10 to 15°C even in July, and the sun is strong.",
      "The south shore road was still being rebuilt in December 2026. Count some extra time." ],
    unknown: [ "The train's dates for 2027.", "Which hotels in Cholpon-Ata are open this winter.", "If the beach rules from 2022 still count." ],
    sources: [
      { by: "Economist.kg", link: "https://economist.kg/society/2026/07/14/stoimost-otdyha-issyk-kul-iyul-2026/", for: "Minibus and taxi prices, 14 July 2026" },
      { by: "Economist.kg", link: "https://economist.kg/transport/2026/05/19/poezd-bishkek-balykchy-vozobnovliaet-reisy-grafik-i-tseny-na-2026-god/", for: "The summer train, 19 May 2026" },
      { by: "Journal of Nomads", link: "https://www.journalofnomads.com/issyk-kul-lake-kyrgyzstan-itinerary/", for: "Both shores and travel times, 18 December 2026" },
      { by: "Weproject", link: "https://weproject.media/articles/detail/severnyy-ili-yuzhnyy-bereg-issyk-kulya-kak-vybrat-mesto-dlya-otdykha/", for: "North or south shore, 26 June 2026" },
      { by: "TripBase", link: "https://www.tripbase.com/destinations/lake-issyk-kul-extra/when-to-visit/", for: "Air and water temperatures" },
      { by: "Travelto", link: "https://travelto.ru/blog/issyk-kul-v-yanvare/", for: "Winter and ice, 2 November 2026" },
      { by: "CAIAG research institute", link: "https://www.caiag.kg/en/departments/department-3-monitoring-systems-and-data-management/issyk-kul", for: "Size and salt" },
      { by: "24.kg", link: "https://24.kg/article/stroitelstvo-dorogi-balykchy-bokonbaevo-karakol-na-stadii-zaversheniya", for: "The south shore road, 2 December 2026" },
      { by: "Too.kg", link: "https://tours.too.kg/permit", for: "Permits, 8 October 2026" } ] },

  karakol: {
    what: "A town at the east end of Issyk-Kul, with a wooden mosque, a wooden church and good noodles. Most treks and the ski trips in the area start here.",
    checked: READ, pic: { id: "WNCy8SeRyJ4", frame: "oar1", y: 0, alt: "Painted wood under the roof of the Dungan mosque in Karakol" },
    glance: { best: "June to September to hike, January and February to ski", cost: "About 500 to 600 som for the minibus", hard: "Easy" },
    year: [
      { m: [12,1,2], text: "About -2 to -5°C by day and well below -10°C at night. Skiers use the town as a base." },
      { m: [3,4], text: "5°C in March, 14°C in April. Snow in the mountains, mud in the valleys." },
      { m: [5], text: "Green and about 19°C, with some rain. The high trails still have snow." },
      { m: [6,7,8,9], text: "20 to 26°C. The hiking season, and the busiest time." },
      { m: [10,11], text: "13°C in October, 3°C in November." } ],
    permit: { need: "", text: "You don't need a border permit for the town, Ala-Kul, Altyn-Arashan or Jeti-Oguz. You do for Enilchek, Sary-Jaz and the Karkara valley." },
    ways: [
      { how: "Minibus", text: "From the new Bishkek Bus Station on the north edge of the city, about once an hour from 6:00. It leaves when it's full. Be there by 9:00 to arrive in daylight.", time: "5 to 7 hours", cost: "About 500 to 600 som", on: "2026" },
      { how: "Shared taxi", text: "A seat in a car from the same station.", time: "5 to 6 hours", cost: "About 600 to 700 som", on: "a seat, 2026" },
      { how: "Private car", text: "With a driver. The price depends on the car.", time: "5.5 to 6 hours", cost: "$75 to $180", on: "for the car, December 2026" },
      { how: "GoBus night bus", text: "Left at 23:00 and arrived at 05:40. One writer couldn't get its website to work in November 2026, so check that it still runs.", time: "About 7 hours", cost: "700 som", on: "March 2026" } ],
    own: { ok: true, text: "It's easy to reach and easy to walk around. Hostels and the tourism office can set up the treks." },
    take: [
      { who: "Destination Karakol", what: "The local tourism office. Town walks, a Dungan family dinner and cooking classes. No prices on the page.", link: "https://destinationkarakol.com/tours/cultural-tours/" },
      { who: "Advantour", what: "A walk through the town, or a visit to a Dungan village with dinner.", price: "500 som for the walk, 1,600 som for the dinner", on: NODATE, link: "https://advantour.com/kyrgyzstan/karakol/things-to-do.htm" },
      { who: "CBT Karakol", what: "Local tourism office at 123 Abdrakhmanov Street. No prices on the page.", link: "https://cbtkyrgyzstan.kg/en/cbt-groups/karakol/" } ],
    differ: [
      { part: "ways", about: "Can you fly?", says: [
        { text: "Asman Airlines flies on Fridays and Sundays, about 4,000 som.", by: "Weproject, November 2026", link: "https://weproject.media/articles/detail/iz-bishkeka-v-karakol-na-novogodnie-vykhodnye-marshrut-dlya-nasyshchennogo-otdykha/" },
        { text: "No flights at the moment.", by: "FlightConnections, 31 December 2026", link: "https://www.flightconnections.com/flights-from-bsz-to-ikg" } ], so: "Check with Asman Airlines before you plan on it. Bad weather also cancels small planes, so don't book it for the day you fly home." } ],
    know: [
      "Many guides still send you to the old Western Bus Station in Bishkek. It closed in 2024.",
      "The animal market is early on Sunday and over by about 10:00. The main bazaar is open every day from 8:00 to 18:00.",
      "Take out cash here. There are no ATMs in the valleys.",
      "Minibuses from town: 101 to the Karakol gorge, 350 to Ak-Suu, 355 to Jeti-Oguz.",
      "Mountain rescue is +996 555 445 174. The tourist police is +996 705 009 102." ],
    unknown: [ "The official bus fare. We only have what travelers paid.", "If the flight and the GoBus run this winter." ],
    sources: [
      { by: "Backpack Moments", link: "https://backpackmoments.com/bishkek-to-karakol-by-bus/", for: "Minibus, taxi and night bus, 4 March 2026" },
      { by: "Megan Starr", link: "https://www.meganstarr.com/?p=96089", for: "Minibus price and GoBus, 25 November 2026" },
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/bishkek-to-karakol/", for: "The road, the new station and private cars, December 2026" },
      { by: "Caravanistan", link: "https://caravanistan.com/kyrgyzstan/north/karakol/", for: "Markets and local minibuses, 20 July 2026" },
      { by: "Visit Karakol", link: "https://visitkarakol.com/permits", for: "Areas that need a permit" },
      { by: "Destination Karakol", link: "https://destinationkarakol.com/", for: "Emergency numbers" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Karakol", for: "Temperatures" } ] },

  "karakol-ski": {
    what: "A small ski resort in spruce forest above Karakol, with four chairlifts and about 20 km of runs. The top is at 3,040 m, and you can see Issyk-Kul from there.",
    checked: READ, pic: { id: "2yY1TNURIS8", frame: "oardefault", y: 50, alt: "The slope and the chairlift at Karakol ski resort on a sunny day" },
    glance: { best: "January and February", cost: "1,800 to 2,300 som a day", hard: "Runs for every level" },
    year: [
      { m: [11], text: "The resort planned to open on 18 November 2026. One ski site says the lifts started on 30 November. It depends on the snow." },
      { m: [12], text: "Snow was thin in December 2026. High-season prices run from 26 December to 12 January, with lifts every day." },
      { m: [1,2], text: "Usually the best snow." },
      { m: [3], text: "The published season ends on 31 March 2027." },
      { m: [4,5,6,7,8,9,10], shut: true, text: "No skiing. The resort advertises forest walks and chairlift rides in summer, but gives no hours or prices." } ],
    permit: { need: "", text: "You don't need a border permit. One ski site says there's a gate on the road up: 200 som a person and 300 som a car, once a day." },
    ways: [
      { how: "Bishkek to Karakol", text: "Go to Karakol first, by minibus, shared taxi or private car. See the Karakol page.", time: "5 to 7 hours", cost: "About 500 to 600 som", on: "by minibus, 2026" },
      { how: "Ski shuttle from Karakol", text: "Arashan Transfer leaves at 08:45 from the Kantis ski rental and comes back at 16:30. It goes when at least three seats are booked.", cost: "1,500 som", on: "there and back, " + NODATE },
      { how: "Taxi from Karakol", text: "Agree on the pick-up time for the way back.", time: "About 20 minutes", cost: "About 3,000 som", on: "there and back, December 2026" } ],
    own: { ok: true, text: "Take a taxi or the shuttle from Karakol. You can rent skis at the resort. Bring your passport for that." },
    take: [
      { who: "Karakol Ski Resort", what: "The resort itself. Call before you go, because opening depends on the snow.", price: "Day pass 1,800 som Tuesday to Thursday, 2,000 som Friday to Monday, 2,300 som from 26 December to 12 January", on: "winter 2026/27", link: "https://karakol-ski.kg/price" },
      { who: "Arashan Transfer", what: "The shuttle from town, and ski weekends from Bishkek.", price: "Shuttle 1,500 som, weekend from 16,500 som", on: NODATE, link: "https://arashantransfer.com/karakol-ski/" },
      { who: "Nomad Transfer", what: "Private car from Karakol. The driver waits.", price: "$75 for the car, there and back", on: "October 2026", link: "https://nomad-transfer.com/guides/karakol-ski-resort" },
      { who: "Destination Karakol", what: "Three-day winter weekend in Karakol. No price on the page.", link: "https://destinationkarakol.com/tours/winter-tours/" } ],
    differ: [
      { part: "when", about: "Is it open right now?", says: [
        { text: "Open since 30 November 2026.", by: "Ski Central Asia, 20 December 2026", link: "https://skicentralasia.com/skiing-in-kyrgyzstan/karakol/" },
        { text: "Not open yet, and no report from the lifts.", by: "SnowSure, 31 December 2026", link: "https://www.snowsure.ai/resorts/karakol/snow-report" } ], so: "The resort's own news page hasn't changed since 2025. Call +996 772 53 40 81 before you travel." } ],
    know: [
      "A children's day pass (under 12) is 1,400 som. Everybody also pays 300 som for the card, and you don't get that back.",
      "Night skiing is 18:30 to 22:00 and costs 1,300 to 1,500 som.",
      "Ski rental is 900 som a day for older skis and 1,500 som for new ones.",
      "Ask about Mondays. The price list has a Monday ticket, but one ski site says the lifts are closed that day.",
      "Outside the marked runs nobody checks for avalanches. Only go there with the right gear and people who know how to use it.",
      "A double room at the resort starts at 5,000 som, or 8,000 som in the high season." ],
    unknown: [ "If the lifts run today. We found no word from the resort itself.", "The lift's hours and price in summer." ],
    sources: [
      { by: "Karakol Ski Resort", link: "https://karakol-ski.kg/price", for: "Prices and dates, winter 2026/27" },
      { by: "Karakol Ski Resort", link: "https://karakol-ski.kg/winter/", for: "Lifts, runs and height" },
      { by: "24.kg", link: "https://24.kg/a/1038895", for: "The same prices, 23 December 2026" },
      { by: "Ski Central Asia", link: "https://skicentralasia.com/skiing-in-kyrgyzstan/karakol/", for: "Opening day, gate fee and taxi, 20 December 2026" },
      { by: "KG Nomad", link: "https://kgnomad.com/practical/skiing-kyrgyzstan/", for: "Best months for snow, 12 November 2026" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/karakol-ski/", for: "The shuttle" } ] },

  "ala-kul": {
    what: "A turquoise lake at about 3,500 m in the mountains above Karakol. You reach it on a hard trek of three or four days that goes over a high pass and usually ends at the hot springs of Altyn-Arashan.",
    checked: READ, pic: { id: "fre6nfXxPhc", frame: "oardefault", y: 100, alt: "Hikers on the steep loose stones below the Ala-Kul pass" },
    glance: { best: "July to mid-September", cost: "From about $298 with a guide. Much less on your own.", hard: "Hard. Long days, a pass at about 3,900 m" },
    year: [
      { m: [10,11,12,1,2,3,4,5], shut: true, text: "Deep snow and a risk of avalanches. The camps are closed. One company sells the trek until mid-October, but two others stop around 20 September." },
      { m: [6], shut: true, text: "The camps start to open, but there can still be snow on the pass. Not for beginners." },
      { m: [7,8], text: "The main season. The camps are open and full, so book ahead. It can still hail or snow." },
      { m: [9], text: "Good until about the middle of the month, and colder. Many camps close around the 20th." } ],
    permit: { need: "", text: "You don't need a border permit or a trekking permit. You pay a park fee in cash, about 250 to 300 som in 2026, at the gate of the Karakol gorge or at the second bridge. You may pay again at Altyn-Arashan, because it's a different park." },
    ways: [
      { how: "Bishkek to Karakol", text: "Go to Karakol first and sleep there a night or two, to get used to the height. See the Karakol page.", time: "5 to 7 hours", cost: "About 500 to 600 som", on: "by minibus, 2026" },
      { how: "Karakol to the park gate", text: "Minibus 101 goes to the start of the gorge.", cost: "30 som", on: "one way, 2026" },
      { how: "Taxi to the first bridge", text: "Saves you about 7 km on the road. Drivers mix up the two bridges, so show the point on our map.", cost: "1,500 to 2,000 som", on: "one way, 2026" },
      { how: "4x4 to the second bridge", text: "The road mostly ends here, and the climb to Sirota camp starts on the other side. It's about 10 km further than the first bridge.", cost: "6,000 to 9,000 som", on: "for the car, 2026" },
      { how: "Back from Altyn-Arashan", text: "A seat in a 4x4 at 16:00, or 15 km down on foot to Ak-Suu and minibus 350 from there.", cost: "2,750 som", on: "a seat, " + NODATE } ],
    own: { ok: true, text: "Fit hikers with experience do it without a guide from July to mid-September. If it's your first high trek, go with a guide." },
    take: [
      { who: "Kyrgyz Wow Travel", what: "Three days with a guide, beds, food and the hot springs. They also do it on horseback, but the horses stay below the pass and you walk the last part.", price: "From $298 each on foot, from $400 each on a horse, in a group of four", on: NODATE, link: "https://www.kyrgyzwowtravel.kg/trekkingtourtoalakulfromkarakol" },
      { who: "Kyrgyz Life", what: "Three days in a group of 3 to 12.", price: "$355 each", on: NODATE, link: "https://www.wetravel.com/trips/3-day-trek-karakol-gorge-to-altyn-arashan-kyrgyz-life-llc-78679547" },
      { who: "Hiking Kyrgyzstan", what: "Three days with everything carried for you.", price: "$1,210 alone, $760 each for two, $610 each for four", on: NODATE, link: "https://hikingkyrgyzstan.com/best-hikes-in-kyrgyzstan/ala-kul-lake" },
      { who: "AdventuresKG", what: "Four days. They also run the Sirota yurt camp on the way, where a bed with dinner and breakfast is 4,500 som.", price: "$450 for one person, $860 for two, $1,295 for four", on: "looks like the price for the whole group, so ask", link: "https://adventureskg.com/trekking-to-the-alpine-lake-ala-kol-4-days/" } ],
    differ: [
      { part: "know", about: "How long is the trek?", says: [
        { text: "36 km.", by: "Hiking Kyrgyzstan", link: "https://hikingkyrgyzstan.com/best-hikes-in-kyrgyzstan/ala-kul-lake" },
        { text: "45 km.", by: "Caravanistan, October 2026", link: "https://caravanistan.com/kyrgyzstan/things-to-do/trekking/karakol/" },
        { text: "40 to 50 km.", by: "Journal of Nomads, December 2026", link: "https://www.journalofnomads.com/ala-kul-trek/" } ], so: "It depends on where the car drops you. Count on 40 to 50 km." },
      { part: "who", about: "Should you ride a horse to the lake?", says: [
        { text: "Sold as a three-day ride from June to mid-October.", by: "Kyrgyz Wow Travel", link: "https://kyrgyzwowtravel.kg/ala-kul-horseback-riding-tour" },
        { text: "Advises against it, because it's too hard on the horses.", by: "Journal of Nomads", link: "https://www.journalofnomads.com/ala-kul-trek/" } ] } ],
    know: [
      "Three days means 7 to 10 hours of walking a day. Journal of Nomads says take four.",
      "Both sides of the pass are loose stones. Rocks can fall between the lake and the pass, so don't stop there.",
      "If you get a bad headache or feel sick, go down.",
      "There's no phone signal. Download the map first.",
      "Filter the water you drink.",
      "The path passes a waterfall right before the lake. You climb around it.",
      "Heavy rain can flood the road in the gorge and wash away the second bridge. Ask in Karakol before you go.",
      "There are no beds at the lake. You sleep at Sirota before it, at Keldike right after the pass, or in your own tent.",
      "A yurt bed with meals is about 2,500 to 5,000 som. In Karakol you can rent a tent for 400 to 600 som a day." ],
    unknown: [ "The official park fee. We only have what hikers paid.", "If foreigners will pay more in 2027. A member of parliament proposed $20 to $50 in June 2026, and we found no decision.", "The date the pass was clear of snow in 2026." ],
    sources: [
      { by: "Journal of Nomads", link: "https://www.journalofnomads.com/ala-kul-trek/", for: "Route, dangers and season, 28 December 2026" },
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/ala-kul-trek/", for: "Permits, park fee and rental, December 2026" },
      { by: "BucketListly", link: "https://www.bucketlistly.blog/posts/two-day-ala-kul-trekking-kyrgyzstan-daypack", for: "Season and bed prices, 27 December 2026" },
      { by: "Caravanistan", link: "https://caravanistan.com/kyrgyzstan/things-to-do/trekking/karakol/", for: "Park fee, 19 October 2026" },
      { by: "Chasing ADVNTR", link: "https://chasingadvntr.com/ala-kol-trek/", for: "The two bridges, the camps and the second fee, October 2026" },
      { by: "Beyond Wild Places", link: "https://beyondwildplaces.com/guide-to-the-ala-kul-trek-kyrgyzstan/", for: "The fee at the second bridge, August 2026" },
      { by: "The Planet Edit", link: "https://www.theplanetedit.com/ala-kul-trek/", for: "Beds and prices, November 2026" },
      { by: "Visit Karakol", link: "https://visitkarakol.com/alakul_lake", for: "Height of the lake" },
      { by: "AdventuresKG", link: "https://adventureskg.com/", for: "Beds at Sirota and Keldike" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/ala-kul/", for: "The seat back to Karakol" },
      { by: "24.kg", link: "https://24.kg/vlast/378894_deputat_predlagaet_vzimat_do50s_inostrantsev_zaposeschenie_natsionalnyih_parkov/", for: "The proposed fee for foreigners, 22 June 2026" } ] },

  arashan: {
    what: "A green valley at about 2,400 m with hot springs next to a cold river. The road up is so rough that you go by 4x4, on foot or on a horse.",
    checked: READ, pic: { id: "r829lizcN8k", frame: "oardefault", y: 50, alt: "A small hot pool in the rock beside the river in Altyn-Arashan" },
    glance: { best: "Late June to September", cost: "3,750 som for a seat, there and back", hard: "Easy by 4x4. A long walk up on foot" },
    year: [
      { m: [11,12,1,2,3], text: "The springs stay open and so do some guesthouses. Heavy snow can close the track for a few days." },
      { m: [4,5], text: "The worst time for the road. The mud can be worse than the snow." },
      { m: [6,7,8,9], text: "Green meadows, and all the camps are open. Early June can still be wet. Nights are cold even in July." },
      { m: [10], text: "Possible, but cold. The summer yurts close." } ],
    permit: { need: "", text: "You don't need a border pass, says a car rental site that checked in December 2026. There's a small entry fee on the road from Ak-Suu, about 220 to 300 som in cash." },
    ways: [
      { how: "Bishkek to Karakol", text: "Go to Karakol first. There's no direct transport from Bishkek. See the Karakol page.", time: "5 to 7 hours", cost: "About 500 to 600 som", on: "by minibus, 2026" },
      { how: "Seat in a 4x4 from Karakol", text: "Arashan Transfer leaves at 08:00 from Giraffe Coffee and is back at 16:00. It goes from two seats.", time: "2 to 2.5 hours each way", cost: "3,750 som", on: "there and back, 2,750 one way, December 2026" },
      { how: "A whole 4x4", text: "Ask if the price is one way or return. The two companies we found don't make that clear.", cost: "12,000 to 25,000 som", on: "for up to four people, " + NODATE },
      { how: "On foot from Ak-Suu", text: "Take minibus 350 from Karakol to Ak-Suu, then walk about 16 km up the valley. Start by 9:00.", time: "4 to 7 hours up", cost: "About 50 som", on: "for the minibus, 2026" } ],
    own: { ok: true, text: "In summer you can walk up from Ak-Suu and sleep in the valley. The track is easy to follow." },
    take: [
      { who: "Arashan Transfer", what: "A seat in a 4x4 every day. They book local drivers for you.", price: "3,750 som there and back, the driver waits", on: "seen December 2026", link: "https://arashantransfer.com/" },
      { who: "AdventuresKG", what: "A whole 4x4 from Karakol, and beds at Eco Yurt Camp, which says it's open all year.", price: "12,000 som for a car with four seats, bed and breakfast 3,350 som", on: NODATE, link: "https://adventureskg.com/eco-yurt-camp-altyn-arashan/" },
      { who: "Hiking Kyrgyzstan", what: "Two days on a horse with a night in the valley, June to September.", price: "€270 alone, €210 each for two, €190 each for four", on: NODATE, link: "https://hikingkyrgyzstan.com/best-horseback-riding-tours-around-karakol/horseback-riding-to-altyn-arashan" },
      { who: "Silk Way Trips", what: "One day on a horse from Karakol.", price: "$170 alone, $105 each for two, $80 each for four or more", on: NODATE, link: "https://silkwaytrips.com/kyrgyzstan/tours/horse-riding-to-altyn-arashan-valley/" } ],
    differ: [
      { part: "know", about: "What does it cost to get in?", says: [
        { text: "220 som a person and 80 som a car.", by: "Passport Nomads, December 2026", link: "https://passportnomads.com/altyn-arashan-kyrgyzstan/" },
        { text: "About 300 som.", by: "Arashan Transfer", link: "https://arashantransfer.com/" } ], so: "Bring 300 som in cash. You pay it on foot too." } ],
    know: [
      "A bath house costs about 250 to 300 som. The ones at the guesthouses have a door you can close.",
      "Two free pools by the river have names: Swallow's Nest and Frog Princess. They're about 700 m below the first guesthouse. There's no sign, so ask on the way.",
      "Don't use soap in the pools. They run into the river.",
      "Stay in the hot water for 15 to 20 minutes at a time.",
      "Bring cash. There's no ATM and almost no phone signal.",
      "Book a bed ahead in July and August. Shared beds are about 2,500 som.",
      "If you're walking the Ala-Kul trek, you come down into this valley on the last day." ],
    unknown: [ "The official entry fee.", "What the guesthouses charge now. Most prices we found have no date.", "A fixed price for a horse in the valley. Arashan Transfer says there isn't one." ],
    sources: [
      { by: "Arashan Transfer", link: "https://arashantransfer.com/how-to-get-there/", for: "The road and the 4x4, 2026" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/winter/", for: "Winter and mud" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/hot-springs/", for: "The springs and bath prices" },
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/altyn-arashan/", for: "Walking up and what to bring, December 2026" },
      { by: "Kyrgyzstan Planner", link: "https://kyrgyzstanplanner.com/altyn-arashan/", for: "Best months, 28 September 2026" },
      { by: "Passport Nomads", link: "https://passportnomads.com/altyn-arashan-kyrgyzstan/", for: "Entry fee and baths, 3 December 2026" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/free-hot-springs/", for: "The free pools" },
      { by: "rent.kg", link: "https://rent.kg/routes/altyn-arashan", for: "No border pass, 4 December 2026" },
      { by: "Visit Karakol", link: "https://visitkarakol.com/altyn_arashan_valley", for: "Height of the valley" } ] },

  "jeti-oguz": {
    months: YEAR, best: [6,7,8,9],
    what: "A row of steep red cliffs called the Seven Bulls, about 30 km from Karakol. Behind them a green valley goes up to the Kok-Jaiyk meadow, where people ride horses and sleep in yurts.",
    checked: READ, pic: { id: "nOzl6JzOUbM", frame: "maxres2", y: 50, alt: "Riding through the Jeti-Oguz valley above the red cliffs" },
    glance: { best: "June to September", cost: "About 100 som by minibus from Karakol", hard: "Easy" },
    year: [
      { m: [12,1,2,3], text: "The road stays open and the red rocks look good in snow. Fewer minibuses run." },
      { m: [4,5], text: "The camps aren't open yet. After rain the red soil turns to slippery mud." },
      { m: [6,7,8,9], text: "The best time. The meadows are green and the summer yurt camps are open. The flowers are best around late June and early July." },
      { m: [10,11], text: "The summer camps are gone, though two camps say they're open all year." } ],
    permit: { need: "", text: "You don't need a border permit, says the company Hiking Kyrgyzstan." },
    ways: [
      { how: "Bishkek to Karakol", text: "Go to Karakol first. See the Karakol page.", time: "5 to 7 hours", cost: "About 500 to 600 som", on: "by minibus, 2026" },
      { how: "Minibus 355 from Karakol", text: "Leaves from the Ak-Tilek bazaar when it's full. Say “kurort” before you get on. Other minibuses stop in the village, 12 km before the rocks.", time: "40 to 60 minutes", cost: "About 100 som", on: "2026" },
      { how: "Taxi from Karakol", text: "Agree on the price and the waiting time before you leave.", time: "About 45 minutes", cost: "About 1,000 to 1,500 som", on: "one way, 2026" } ],
    own: { ok: true, text: "The cliffs are next to the road. A short, steep path leads to the viewpoint, and it's 2 to 3 hours there and back to the Kok-Jaiyk meadow." },
    take: [
      { who: "Arashan Transfer", what: "Shared day tour from Karakol, 09:00 to 15:00, with about 2.5 hours at the meadow. It goes from three seats. Food, horses and fees are extra.", price: "3,000 som a seat", on: NODATE, link: "https://arashantransfer.com/jeti-oguz-tour/" },
      { who: "Silk Way Trips", what: "Private day with lunch in a yurt, May to September.", price: "$195 alone, $115 each for two, $75 each for four or more", on: NODATE, link: "https://silkwaytrips.com/kyrgyzstan/tours/discover-jeti-oguz-rocks-kok-jaiyk-valley/" },
      { who: "Advantour", what: "A day along the south shore with Jeti-Oguz, Fairytale Canyon and Barskoon.", price: "12,000 som for a car with up to four people", on: NODATE, link: "https://advantour.com/kyrgyzstan/karakol/things-to-do.htm" },
      { who: "Nomad Lodge", what: "Beds and horses near the rocks. You pay for a full day on the horse, also for a short ride.", price: "Horses $45 alone, $35 each for four to six", on: NODATE, link: "https://nomad-lodge.com/nomad-loge-jety-oguz/" } ],
    differ: [
      { part: "ways", about: "What does the taxi cost?", says: [
        { text: "About 700 som, but not checked lately.", by: "Arashan Transfer, October 2026", link: "https://arashantransfer.com/guide/jeti-oguz-day-trip/" },
        { text: "1,000 to 1,200 som one way.", by: "Visit Kyrgyzstan, December 2026", link: "https://visitkyrgyzstan.org/jeti-oguz" },
        { text: "1,500 to 2,000 som one way.", by: "Destination Karakol", link: "https://destinationkarakol.com/what-to-do/day-trips/" } ], so: "Count on 1,000 to 1,500 som and agree first." },
      { part: "know", about: "What does an hour on a horse cost?", says: [
        { text: "About 300 som.", by: "A traveler on Trip.com, 2026", link: "https://www.trip.com/moments/poi-kok-jaiyk-valley-138663428/" },
        { text: "2,500 som, around Karakol.", by: "Advantour", link: "https://advantour.com/kyrgyzstan/karakol/things-to-do.htm" } ], so: "Agree on the route, the time and the total before you get on." } ],
    know: [
      "The old sanatorium next to the rocks is a building site until about May 2027, so don't come for the baths.",
      "The building work can block the path from the viewpoint into the valley. Go back to the road and use the bridge.",
      "Wear shoes with grip. The red soil is slippery when it's wet.",
      "Bring cash, water, a rain jacket and an offline map.",
      "Ask the minibus driver when the last one goes back. Reports go from mid-afternoon to 18:00." ],
    unknown: [ "If you pay to get in. Travelers report anything from nothing to 150 som.", "If the baths take any visitors during the building work." ],
    sources: [
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/jeti-oguz", for: "Minibus, taxi, walks and season, December 2026" },
      { by: "Time.kg", link: "https://time.kg/todaynews/obschestvo/371256-rekonstrukciju-sanatorija-zheti-oguz-namereny-zavershit-v-mae-2027-goda.html", for: "The sanatorium, 28 October 2026" },
      { by: "Arashan Transfer", link: "https://arashantransfer.com/jeti-oguz-tour/", for: "The day tour" },
      { by: "Matt's Next Steps", link: "https://mattsnextsteps.com/how-to-visit-jeti-oguz-day-trip-from-karakol/", for: "Entry fee and taxi, 17 March 2026" },
      { by: "Hiking Kyrgyzstan", link: "https://hikingkyrgyzstan.com/blog-about-kyrgyzstan/border-zone-permit", for: "Permits" },
      { by: "Nomad Lodge", link: "https://nomad-lodge.com/nomad-loge-jety-oguz/", for: "Horses and beds" } ] },

  skazka: {
    what: "Red and orange clay ridges shaped by rain and wind, just above the south shore of Issyk-Kul. It's also called Skazka, and an hour or two is enough to walk around.",
    checked: READ, pic: { id: "WujcNSDI4Rc", frame: "oardefault", y: 50, alt: "Red rock walls at Fairytale Canyon" },
    glance: { best: "April to June, September and October", cost: "About 50 som to get in", hard: "Easy, but the ground is loose" },
    year: [
      { m: [12,1,2], text: "Open, but the paths can be icy. Nobody may be at the ticket booth." },
      { m: [3,4,5], text: "About 15 to 25°C later in spring. April is windy and changes fast." },
      { m: [6,7,8], text: "Can pass 30°C. In July and August go before 9:00 or after 16:00." },
      { m: [9,10,11], text: "About 15 to 25°C in autumn, colder towards the end. October can be windy." } ],
    permit: { need: "", text: "The shores of Issyk-Kul don't need a border permit. No list names the canyon itself." },
    ways: [
      { how: "Minibus from Bishkek to Bokonbayevo", text: "The canyon is about 30 km further along the shore. Take another minibus or a taxi from there.", time: "5 to 6 hours", cost: "About 500 som", on: "to Bokonbayevo, December 2026" },
      { how: "Minibus from Karakol", text: "Travelers say 310 and 315 pass the canyon. Get off at the sign and walk about 2 km.", time: "About 1.5 hours", cost: "100 to 150 som", on: "2026" },
      { how: "Taxi from Karakol", text: "Half a day, with time at the canyon.", time: "Half a day", cost: "2,000 to 3,500 som", on: "for the car, 2026" },
      { how: "Car from Bishkek", text: "Long for one day. A company that does it leaves at 07:00 and is back at 22:00.", time: "4 to 5 hours each way" } ],
    own: { ok: true, text: "It works well from Karakol or Bokonbayevo. Be back at the road by 16:00, because it's hard to find a ride after 17:00." },
    take: [
      { who: "Silk Way Trips", what: "Private day from Karakol with an eagle show, this canyon, Jeti-Oguz and lunch.", price: "$295 alone, $165 each for two, $95 each for four or more", on: "page updated March 2026", link: "https://silkwaytrips.com/kyrgyzstan/tours/eagle-hunting-show-and-natural-wonders-of-south-shore/" },
      { who: "KarakolGuide", what: "Day from Karakol with Jeti-Oguz, Barskoon and this canyon, May to October. Entry fees are extra.", price: "$150 for the car", on: NODATE, link: "https://www.karakolguide.com/karakol_djetyoguz_skazka.html" },
      { who: "Karakol Ski (tour company)", what: "One long day from Bishkek with the canyon and a beach, 07:00 to 22:00.", price: "26,400 som for two people, 31,600 som for four", on: NODATE, link: "https://www.karakol-ski.info/en/tours-around-issyk-kul-1day-southern-shore" },
      { who: "Mirano Travel", what: "From Bishkek to Karakol in one day, with stops at Burana, this canyon and Jeti-Oguz.", price: "20,000 som for a car with up to four people", on: NODATE, link: "https://miranotravel.com/bishkek-to-karakol-1-day-tour" },
      { who: "DocTour Kyrgyz", what: "Day tour from Bishkek or Karakol, all year. You ask for the price.", link: "https://doctourkyrgyz.com/kyrgyzstan-tours/regions/issyk-kul/skazka-canyon/" } ],
    differ: [
      { part: "know", about: "What does it cost to get in?", says: [
        { text: "50 som, cash only.", by: "Wakaabuja, December 2026", link: "https://wakaabuja.com/skazka-canyon/" },
        { text: "100 som.", by: "DocTour Kyrgyz, November 2026", link: "https://doctourkyrgyz.com/kyrgyzstan-tours/regions/issyk-kul/skazka-canyon/" } ], so: "Bring 100 som in small notes." } ],
    know: [
      "Don't walk on the clay when it's wet. It gets very slippery.",
      "There are no fences along the edges.",
      "Nothing is sold there and there's no toilet. Bring food and about 2 litres of water.",
      "Many short paths go up and down the ridges. There's no single round trail." ],
    unknown: [ "The official price and opening hours. We don't know who runs it.", "If minibuses 310 and 315 are on an official timetable. We only have travelers' word for the numbers." ],
    sources: [
      { by: "Wakaabuja", link: "https://wakaabuja.com/skazka-canyon/", for: "Prices, minibuses and winter, 21 December 2026" },
      { by: "In Between Travels", link: "https://inbetweentravels.com/visiting-fairytale-canyon-in-kyrgyzstan-a-travel-guide/", for: "Weather and entry, 7 July 2026" },
      { by: "The Planet Edit", link: "https://www.theplanetedit.com/skazka-canyon-kyrgyzstan/", for: "Minibus from Karakol, June 2026" },
      { by: "Visit Kyrgyzstan (private guide)", link: "https://www.visitkyrgyzstan.org/skazka-canyon/", for: "Paths and the best time of day" },
      { by: "Nomad's Land", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/sights/skazka-fairy-tale-canyon", for: "The way back, 2 May 2026" },
      { by: "Too.kg", link: "https://tours.too.kg/permit", for: "Permits, 8 October 2026" } ] },

  "ak-say": {
    what: "Pale clay canyons and dry riverbeds near the south shore of Issyk-Kul, about 16 km from Bokonbayevo. There's no gate and no single path, so you just walk in.",
    checked: READ, pic: { id: "CqS7yzfffdY", frame: "oar3", y: 50, alt: "The ridges of the Ak-Say canyons from above" },
    glance: { best: "Late May to September", cost: "We found no ticket price. A yurt bed is from 2,400 som.", hard: "Easy walks, rough road in" },
    year: [
      { m: [11,12,1,2,3], shut: true, text: "Snow makes the road hard. The yurt camp is closed from 31 October to 24 March." },
      { m: [4,5], text: "One tour company likes spring best. Another writer says to wait until late May." },
      { m: [6,7,8,9], text: "20 to 30°C, sometimes hotter. Bring a lot of water." },
      { m: [10], text: "Cooler. The camp stays open until the 30th." } ],
    permit: { need: "", text: "The shores of Issyk-Kul don't need a border permit. Don't mix it up with the Ak-Sai valley in Naryn, which does." },
    ways: [
      { how: "Minibus towards Bokonbayevo", text: "Get off at Ak-Sai village. The yurt camp picks you up if you call at least 2 hours ahead, or you take a taxi.", time: "5 to 6 hours", cost: "About 500 som", on: "for the minibus, December 2026" },
      { how: "Car booked by the camp", text: "From Bishkek to Feel Nomad Yurt Camp.", cost: "8,500 som", on: "one way, December 2025" },
      { how: "Your own car", text: "The last 15 to 20 minutes are on dirt, in a dry riverbed with loose stones. The turn is easy to miss.", time: "4.5 to 5 hours" } ],
    own: { ok: true, text: "Fine with your own car in dry weather, or by minibus with a pick-up from the camp. By bus alone it's hard." },
    take: [
      { who: "Feel Nomad Yurt Camp", what: "15 yurts next to the canyon, open 25 March to 30 October. They list horse riding, but don't say if the ride goes into the canyon.", price: "3,500 to 4,000 som alone in a yurt, 6,000 to 6,500 som for two, 9,500 to 10,000 som for four, with breakfast", on: "page from December 2025", link: "https://feelnomad.com/yurt-camp/" },
      { who: "Nuraiym, on Indy Guide", what: "A long ride over the hills that ends in the canyons, May to October. The title says three days, the plan says four.", price: "€430 to €800 each", on: NODATE, link: "https://indyguide.com/tours/3-day-horse-riding-from-the-upper-valley-to-ak-say-canyons" },
      { who: "Destination Karakol", what: "Five days from Bishkek with these canyons at sunset. A winter tour, no price on the page.", link: "https://destinationkarakol.com/ru/tury/vnedorojnye-tury/skazka-issik-kulya/" } ],
    differ: [
      { part: "ways", about: "Do you need a 4x4?", says: [
        { text: "Recommended.", by: "Myway.kg, December 2026", link: "https://myway.kg/en/destination/ak-sai-canyons/6" },
        { text: "A high car is fine when it's dry. After rain you need a 4x4.", by: "Seeking the Now, August 2026", link: "https://seekingthenow.com/central-asia/kyrgyzstan/ak-sai-canyon/" } ], so: "Don't try it in a low car, and don't go in after rain." },
      { part: "know", about: "Is it free?", says: [
        { text: "Yes, says the family in a reel we have.", by: "ourtravels_withkids on Instagram", link: "https://www.instagram.com/reel/Dbe7V0go4JV/" },
        { text: "Nobody has confirmed one price, so ask about local charges.", by: "Central Asia Live", link: "https://central-asia.live/en/places/ak-say-canyons" } ], so: "Have some small notes with you." } ],
    know: [
      "Stay out of the riverbeds when it rains. Water comes down fast.",
      "Save the spot on an offline map. The camp says to use 2GIS.",
      "Some Yandex drivers refuse the last road.",
      "There are no shops. Bring water and food.",
      "The short walk to the viewpoint is about 2 km and takes 45 to 90 minutes." ],
    unknown: [ "If there's an official entry fee.", "The camp's prices for 2027. The page was last changed in December 2025." ],
    sources: [
      { by: "Feel Nomad Yurt Camp", link: "https://feelnomad.com/yurt-camp/", for: "Dates, prices and the way there, December 2025" },
      { by: "Seeking the Now", link: "https://seekingthenow.com/central-asia/kyrgyzstan/ak-sai-canyon/", for: "The road and the season, 4 August 2026" },
      { by: "Myway.kg", link: "https://myway.kg/en/destination/ak-sai-canyons/6", for: "Summer weather and the road, 21 December 2026" },
      { by: "Central Asia Live", link: "https://central-asia.live/en/places/ak-say-canyons", for: "Walks, rain and entry" },
      { by: "Ulush Travel", link: "https://www.ulushtravel.com/en/directions/kyrgyzstan/issyk-kul/overview-kanon-ak-say", for: "Winter and the last road" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-border-permit/", for: "Permits, 24 November 2026" } ] },

  bokonbayevo: {
    what: "The main village on the south shore of Issyk-Kul, and the place to meet families who hunt with golden eagles. They show visitors how the birds work, all year.",
    checked: READ, pic: { id: "tPjvXc6OlQo", frame: "oar2", y: 100, alt: "A hunter on a horse with his golden eagle" },
    glance: { best: "7 August 2027 for the bird festival. Winter for real hunting.", cost: "About 4,500 to 5,000 som for an eagle show", hard: "Easy" },
    year: [
      { m: [11,12,1,2,3], text: "The season for real hunting, and there's snow from December. A real hunt takes a full day." },
      { m: [4,5], text: "The eagle shows run all year." },
      { m: [6,7,8,9], text: "Mild, around 21°C in July. The festivals are now. CBT lists the Birds of Prey Festival for 7 August 2027, 3,000 som with lunch." },
      { m: [10], text: "Some hunters start in October." } ],
    permit: { need: "", text: "The shores of Issyk-Kul don't need a border permit. No list names the village itself." },
    ways: [
      { how: "Minibus", text: "From the new Bishkek Bus Station. The sign says Bokonbaevo, Ton or Tosor.", time: "5 to 6 hours", cost: "About 500 som", on: "December 2026" },
      { how: "Shared taxi", text: "A seat in a car from the same station.", cost: "About 700 som", on: "a seat, December 2026" },
      { how: "Car", text: "Your own, or with a driver.", time: "4 to 5 hours" },
      { how: "Minibus from Karakol", text: "From the Southern Bus Station at 12:20, 14:20, 15:20 and 16:30.", time: "About 2 hours", cost: "From 200 som", on: "June 2025" } ],
    own: { ok: true, text: "Take the minibus and ask CBT or your guesthouse to call a hunter. Do it a day or two ahead." },
    take: [
      { who: "CBT Bokonbaevo", what: "The local tourism office, at 16 Mambetov Street. Call or write on WhatsApp: +996 779 455 045. No price for the show on its page.", link: "https://cbtkyrgyzstan.kg/cbt-groups/bokonbaevo/" },
      { who: "Kyrgyzstan Tourism", what: "Three days with eagle hunters, October to April, for two to six people. You ask for the price.", link: "https://kyrgyzstan-tourism.com/tours/experience-eagle-hunting-show-kyrgyzstan-tours/" },
      { who: "Silk Way Trips", what: "Private day from Karakol with an eagle show, Fairytale Canyon and Jeti-Oguz.", price: "$295 alone, $165 each for two, $95 each for four or more", on: "page updated March 2026", link: "https://silkwaytrips.com/kyrgyzstan/tours/eagle-hunting-show-and-natural-wonders-of-south-shore/" },
      { who: "Datka Travel", what: "Two days around the lake. You can add an eagle show.", price: "The show is $80", on: NODATE, link: "https://datkatravel.com/2days-around-issyk-kul-lake" } ],
    differ: [
      { part: "know", about: "What does an eagle show cost?", says: [
        { text: "$20 to $40 for each person.", by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/eagle-hunting/" },
        { text: "4,500 som or more for the whole show.", by: "Wikivoyage, June 2026", link: "https://en.wikivoyage.org/wiki/Bokonbayevo" },
        { text: "Paid 5,000 som for about an hour in September 2025.", by: "Jamie Wanders the World", link: "https://jamiewanderstheworld.wordpress.com/2025/09/05/bokonbayevo/" } ], so: "Ask if the price is per person or for the show, and if the ride there is included." },
      { part: "when", about: "When is the real hunting season?", says: [
        { text: "November to February.", by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/eagle-hunting/" },
        { text: "October to April.", by: "Kyrgyzstan Tourism", link: "https://kyrgyzstan-tourism.com/tours/experience-eagle-hunting-show-kyrgyzstan-tours/" } ], so: "December to February fits both." } ],
    know: [
      "Ask what the eagle will chase before you book. Often it's a fox skin on a rope.",
      "The birds are taken from the nest young and kept on a leash. Hunters say they let them go after 10 to 20 years, but nobody checks that.",
      "Leave if the bird is chained up or rushed from photo to photo, says one travel writer.",
      "A guesthouse bed is about 1,000 to 2,000 som.",
      "The festival date moves. In 2025 it was 10 August." ],
    unknown: [ "What CBT charges for a show in 2027.", "The number +996 705 001 723 is still on some sites. We don't know if it works, so use the one on CBT's page." ],
    sources: [
      { by: "CBT Kyrgyzstan", link: "https://cbtkyrgyzstan.kg/events/festival-lovchih-pticz/", for: "The festival on 7 August 2027" },
      { by: "CBT Bokonbaevo", link: "https://cbtkyrgyzstan.kg/cbt-groups/bokonbaevo/", for: "Address and phone" },
      { by: "Journal of Nomads", link: "https://www.journalofnomads.com/kyrgyzstan-itinerary-winter/", for: "Minibus and taxi, 18 December 2026" },
      { by: "Destination Karakol", link: "https://destinationkarakol.com/plan-your-trip/transportation/", for: "Minibuses from Karakol, June 2025" },
      { by: "Matt's Next Steps", link: "https://mattsnextsteps.com/where-to-see-eagle-hunting-in-kyrgyzstan/", for: "Prices and beds, 17 March 2026" },
      { by: "Little Wandering Wren", link: "https://www.littlewanderingwren.com/eagle-hunting-in-kyrgyzstan-should-you-watch-our-views/", for: "How the birds are kept, November 2026" },
      { by: "Too.kg", link: "https://tours.too.kg/permit", for: "Permits, 8 October 2026" } ] },

  "song-kul": {
    what: "A wide lake at 3,016 m with open grass all around it and no shops. In summer, families bring their animals up and rent out beds in their yurts.",
    checked: READ, pic: { id: "ujD7kTQ_sqc", frame: "oar1", y: 50, alt: "Yurts in the grass by Song-Kul from above" },
    glance: { best: "July and August", cost: "About $25 a night in a simple yurt", hard: "Easy by car, but you sleep at 3,000 m" },
    year: [
      { m: [10,11], shut: true, text: "The yurts are gone and the main pass closes for the winter." },
      { m: [12,1,2,3], shut: true, text: "Thick ice and about -20°C on average in January. You can only get in on a horse, skis or snowshoes. One winter camp takes up to 12 people from December to April." },
      { m: [4,5], shut: true, text: "The main pass is cleared around the end of April and the ice melts in May. Hardly any yurts yet." },
      { m: [6], text: "Camps go up, most of them from mid-June. It can still snow." },
      { m: [7,8], text: "All camps are open. Days are around 11°C on average, and nights get close to freezing." },
      { m: [9], text: "Most camps leave by the middle of the month. Frost at night." } ],
    permit: { need: "", text: "You don't need a border permit for the lake. Three different guides say so." },
    ways: [
      { how: "Minibus to Kochkor", text: "From Bishkek. Sleep here a night if you can, to get used to the height.", time: "3 to 4 hours", cost: "350 som", on: "December 2026" },
      { how: "4x4 from Kochkor to the lake", text: "The local tourism office, CBT, can book one. Share it with others to pay less.", time: "2 to 3 hours", cost: "About 4,000 to 6,000 som", on: "for the car, one way, 2026" },
      { how: "On a horse from Kyzart", text: "Usually three days and two nights, with 4 to 6 hours a day in the saddle. A direct minibus from Bishkek to Kyzart is 400 som.", time: "3 days", cost: "About €300", on: "each, in a group, November 2026" },
      { how: "On foot from Kyzart", text: "About 27 km over a pass.", time: "2 days" },
      { how: "Your own car from Bishkek", text: "The road from Kochkor over the Kalmak-Ashuu pass is the easiest. Three more roads go up: from Naryn, from the south and from the west. See below for what kind of car.", time: "5 to 7 hours" } ],
    own: { ok: true, text: "In summer you can take the minibus to Kochkor and share a 4x4 from there, or walk in from Kyzart. No bus goes to the lake. In winter you need a guide." },
    take: [
      { who: "CBT Kochkor", what: "The local tourism office. Cars, horses and yurts, mid-June to mid-September. Call +996 776 467 565. No prices on the page.", link: "https://cbtkyrgyzstan.kg/cbt-groups/tos-kochkor/" },
      { who: "CBT Travel", what: "Three days on a horse.", price: "$245 each", on: "summer 2026. For one or two people it looks higher, so ask", link: "https://www.wetravel.com/trips/jailoo-hopping-to-the-song-kol-lake-for-1-2-people-2026-cbt-travel-5950880173" },
      { who: "Kyrgyzstan Tourism", what: "Three days on a horse from Kyzart, June to September. They also ride in winter.", price: "$680 alone, $440 each for two, $340 each for four. In winter $880 each for two", on: "2026/27", link: "https://kyrgyzstan-tourism.com/tours/song-kol-horse-riding-tour-3-days-from-kyzart/" },
      { who: "Central Asia Guide", what: "Three days on a horse.", price: "From $480 each", on: "2027", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/son-kol-lake-3-days-horseback-tour/" },
      { who: "Journal of Nomads", what: "Three days on a horse from Kochkor, at least four people.", price: "€440 to €500 each", on: "2027", link: "https://www.journalofnomads.com/song-kul-lake-horse-riding-tours/" } ],
    differ: [
      { part: "ways", about: "Do you need a 4x4?", says: [
        { text: "No, but a high car is better. All four roads are decent gravel.", by: "Caravanistan, September 2025", link: "https://caravanistan.com/kyrgyzstan/center/song-kol/" },
        { text: "Normal cars get there, and often break down.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" },
        { text: "Normal cars can't make it.", by: "Kyrgyzstan Tourism, April 2026", link: "https://kyrgyzstan-tourism.com/blog/best-time-to-visit-song-kol-lake/" } ], so: "Take a high car at least, and a 4x4 if there's rain or snow about." },
      { part: "ways", about: "How bad is the road with the 33 turns?", says: [
        { text: "Good gravel, with wonderful views.", by: "Caravanistan, September 2025", link: "https://caravanistan.com/kyrgyzstan/center/song-kol/" },
        { text: "Steep and in bad condition. Not for small cars.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" } ], so: "Only drive it when it's dry, and ask at your camp first. It's the road towards Naryn." },
      { part: "know", about: "What does a yurt cost?", says: [
        { text: "$15 to $25 with dinner and breakfast.", by: "Visit Kyrgyzstan, July 2026", link: "https://visitkyrgyzstan.org/where-to-stay-song-kul/" },
        { text: "About $25 with breakfast only.", by: "Journal of Nomads, November 2026", link: "https://www.journalofnomads.com/song-kul-horse-trek/" } ], so: "Count on about $25, and ask which meals are included." } ],
    know: [
      "Bring a warm jacket and a hat, even in August.",
      "Bring all your cash in small notes. The last ATMs are in Kochkor and Naryn, and there's no shop at the lake.",
      "There's no phone signal and very little electricity. Bring a power bank, and tell people at home that you'll be offline.",
      "If you get a headache that gets worse, go down.",
      "You can swim, but the water is cold. Don't fish, because you need a special permit.",
      "Stay on the tracks. In July 2026, 12 drivers were fined for driving on the grass.",
      "Look at the saddle and the horse before you pay. You may not get a helmet." ],
    unknown: [ "When the pass opens in 2027. In 2025 it was 27 April.", "What CBT Kochkor charges now." ],
    sources: [
      { by: "Visit Kyrgyzstan (private guide)", link: "https://visitkyrgyzstan.org/bishkek-to-song-kul/", for: "Transport and prices, 26 December 2026" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/", for: "Season and roads, 30 December 2026" },
      { by: "Journal of Nomads", link: "https://www.journalofnomads.com/song-kul-horse-trek/", for: "Horse treks and yurts, November 2026" },
      { by: "Economist.kg", link: "https://economist.kg/transport/2025/04/18/pierieval-kalmak-ashuu-v-narynskoi-oblasti-otkroiut-v-kontsie-aprielia/", for: "The main pass, 18 April 2025" },
      { by: "Nomad's Land", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/places-to-stay/yurt/yurt-camp-song-kul-travel", for: "The winter camp" },
      { by: "WeRent", link: "https://werent.kg/blog/song-kul-by-car", for: "Driving, cash and cold nights, 10 August 2026" },
      { by: "Caravanistan", link: "https://caravanistan.com/kyrgyzstan/center/song-kol/", for: "The four roads and the horse routes, September 2025" },
      { by: "Economist.kg", link: "https://economist.kg/transport/2026/07/27/son-kul-shtrafy-ezda-pastbishcha/", for: "The fines, 27 July 2026" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Song-K%C3%B6l", for: "Height, ice and temperatures" } ] },  "kel-suu": {
    what: "A long, narrow lake between high cliffs at 3,514 m, close to the Chinese border. You need a border permit, a long drive and a walk or a ride to see it.",
    checked: READ, pic: { id: "NQvD4jn3A4g", frame: "oardefault", y: 50, alt: "On a boat between the cliffs of Kel-Suu" },
    glance: { best: "July and August", cost: "$195 for a three-day group tour in summer 2026", hard: "A long, cold trip. The walk itself is moderate" },
    year: [
      { m: [10,11,12,1,2,3], shut: true, text: "The camps are closed, the lake freezes and the usual road is shut for part of the winter. Driving on the ice is banned. In December 2026 the police turned back cars from Bishkek." },
      { m: [4,5], shut: true, text: "The road opens around late May. In May 2026 the lake was empty. It filled up again in early June." },
      { m: [6], text: "Go late in the month if you can. The rivers are high." },
      { m: [7,8], text: "The best months. It can still snow, and nights can drop below zero." },
      { m: [9], text: "Good until about the middle of the month. After that, snow is possible. One company runs tours until the 25th." } ],
    permit: { need: "You need a border permit.", text: "Every source agrees on that. An agency or a CBT office gets it for you. Ask two weeks ahead, and three to four weeks ahead for July and August. We found no rule that keeps out certain nationalities, but we couldn't open the official permit site." },
    ways: [
      { how: "Car with a driver from Bishkek", text: "About 460 to 520 km. Most people sleep at a yurt camp near the lake.", time: "9 to 14 hours each way" },
      { how: "Minibus to Naryn", text: "The first one leaves at 07:00. You change to a car in Naryn.", time: "5 to 6 hours", cost: "600 som", on: "May 2026" },
      { how: "Car and driver from Naryn", text: "To the camps in the Kok-Kiya valley and back, for up to four people.", time: "4 to 6 hours each way, sometimes more", cost: "13,000 to 20,000 som", on: "for the car, there and back, 2026" },
      { how: "The last part", text: "On foot or on a horse from the camp. It's about 6 to 9 km one way, depending on where you sleep.", time: "2 to 2.5 hours on foot", cost: "About $20", on: "for a horse, summer 2026" } ],
    own: { ok: false, text: "In January 2025 the ministry said you can only visit with a permit and on an organised tour. Travelers did drive there on their own that summer. If you want to try it, ask the office that gets your permit." },
    take: [
      { who: "Too.kg", what: "Three days from Bishkek in a group, permit included. It left on Fridays from 3 July to 18 September 2026. They do private trips too.", price: "$195 each in the group. Private: $880 alone, $490 each for two, $295 each for four", on: "summer 2026", link: "https://tours.too.kg/kel-suu-group-tour" },
      { who: "Journal of Nomads", what: "Two days from Naryn, 25 June to 25 September.", price: "From €230 each", on: "December 2026", link: "https://www.journalofnomads.com/kel-suu-lake-tour/" },
      { who: "CBT Kyrgyzstan", what: "Three days from Naryn with Tash-Rabat, June to September, from four people.", price: "$450", on: "the page doesn't say if that's each", link: "https://cbtkyrgyzstan.kg/summer-travel/express-trip-to-tash-rabat-and-kel-suu-lake/" },
      { who: "CBT Naryn", what: "Two days from Naryn. They also get permits. You ask for the price of the trip.", price: "Permit €30, or €50 within two days", on: NODATE, link: "https://www.cbt-naryn.com/permits.html" } ],
    differ: [
      { part: "when", about: "How long does the permit take, and what does it cost?", says: [
        { text: "One week, €30. Or two days for €50.", by: "CBT Naryn", link: "https://www.cbt-naryn.com/permits.html" },
        { text: "About 7 working days, $35.", by: "Too.kg", link: "https://tours.too.kg/border-permits-kel-suu-lake" },
        { text: "10 to 12 working days, 14 to 16 in July and August, $48.", by: "MyWay, December 2026", link: "https://myway.kg/en/border-permits" },
        { text: "Ask at least a month ahead. About $20 through an agency in Naryn.", by: "Caravanistan, November 2026", link: "https://caravanistan.com/visa/kyrgyzstan/inylchek-permit/" } ], so: "Send your passport copy as soon as you know your dates." },
      { part: "when", about: "Is the permit on paper or on your phone?", says: [
        { text: "Only the stamped paper counts.", by: "MyWay, December 2026", link: "https://myway.kg/en/border-permits" },
        { text: "It's electronic, with a QR code.", by: "Too.kg", link: "https://tours.too.kg/border-permits-kel-suu-lake" } ], so: "Ask which one you'll get, and carry a printed copy with your passport. Check that it names Kel-Suu, because since July 2026 it has to list the exact places." },
      { part: "ways", about: "Do you need a 4x4?", says: [
        { text: "Yes, always.", by: "Kyrgyz Nature, November 2026", link: "https://kyrgyznature.com/blog/kel-suu-lake-border-permit-guide/" },
        { text: "Not on the newer road through Ak-Muz. Normal cars were there too. The road on the Torugart side is much worse, with rivers to cross.", by: "A traveler on the Caravanistan forum, September 2025", link: "https://caravanistan.com/forum/viewtopic.php?t=11469&start=10" },
        { text: "Better with one, but not a must.", by: "OunTravela, December 2026", link: "https://www.ountravela.com/en/overlanding-off-road-trip/kyrgyzstan/lake-kol-suu/" } ], so: "Take a 4x4. If you rent a car, read the contract first, because many firms don't allow this road." } ],
    know: [
      "Ask if there's water in the lake before you go in May or June. It was also empty in spring 2019.",
      "A boat was 1,500 som for 20 minutes and 3,000 som for 2.5 hours in August 2025.",
      "A yurt bed with meals is about 1,500 to 3,500 som.",
      "Buy food, fuel and cash in Naryn. There's nothing after it.",
      "Phone signal ends at Ak-Muz village. Some yurt camps have wifi.",
      "Your papers are checked twice on the road, at the Kynda pass and again further down. Don't take photos there.",
      "There are a few old bridges on the road. Get out and look before you drive over one.",
      "Since 2025 cars may not drive up to the lake. You walk or ride the last part.",
      "Old videos of cars on the ice still go around, and one of the reels here shows it. Don't copy it. The police call it a danger to life." ],
    unknown: [ "If you can get the permit yourself through the new state service, Tunduk Travel. It was announced for September 2026, and we found no proof that it works.", "How strict they are about “organised tours only” in summer.", "Tour dates and prices for 2027, and how full the lake will be." ],
    sources: [
      { by: "24.kg", link: "https://24.kg/article/miliciya-napomnila-o-zaprete-vuezda-avtomobilej-na-ozero-kel-suu", for: "Police: no driving on the ice, 25 December 2026" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/516366_yjestochautsia_pravila_posesheniia_ozera_kel_syy.html", for: "The ministry's rules, 17 January 2025" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/kel-suu-lake/", for: "Water level, height and season, 28 December 2026" },
      { by: "CBT Naryn", link: "https://www.cbt-naryn.com/permits.html", for: "Permits" },
      { by: "CBT Naryn", link: "https://www.cbt-naryn.com/bus.html", for: "Minibus prices, May 2026" },
      { by: "Kyrgyz Nature", link: "https://kyrgyznature.com/blog/kel-suu-lake-border-permit-guide/", for: "The walk and the drive, 20 November 2026" },
      { by: "This is Kyrgyzstan", link: "https://thisis-kyrgyzstan.com/guides/kel-suu-lake-guide", for: "Car and driver from Naryn, 12 September 2026" },
      { by: "Caravanistan forum", link: "https://caravanistan.com/forum/viewtopic.php?t=11469&start=10", for: "Boat prices, the road and phone signal, trip in August 2025" },
      { by: "Caravanistan forum", link: "https://caravanistan.com/forum/viewtopic.php?f=9&t=25261", for: "Exact places on the permit, July 2026" },
      { by: "Economist.kg", link: "https://economist.kg/transport/2026/08/25/v-at-bashinskom-raione-vyravnivaiut-dorogu-k-ozeru-kel-suu/", for: "The road was levelled for the summer, 25 August 2026" },
      { by: "OunTravela", link: "https://www.ountravela.com/en/overlanding-off-road-trip/kyrgyzstan/lake-kol-suu/", for: "The bridges and the walk" },
      { by: "Eurasia.travel", link: "https://eurasia.travel/kyrgyzstan/naryn/kel-suu-lake/", for: "The two border posts" },
      { by: "Economist.kg", link: "https://economist.kg/technology/2026/09/08/v-seredine-sentiabria-v-kyrgyzstane-zapustiat-servis-tunduk-travel/", for: "Tunduk Travel, 8 September 2026" } ] },

  "tash-rabat": {
    what: "A stone building with a dome, alone in a valley at 3,200 m. Traders on the Silk Road probably slept here. It's being restored now, so you'll see a fence and a cover around it.",
    checked: READ, pic: { id: "irj4nDFDn3g", frame: "oar2", y: 75, alt: "Tash-Rabat in autumn, with the metal roof for the repairs over it" },
    glance: { best: "June to September, but wait for the restoration", cost: "150 som to get in when it's open", hard: "Easy, at 3,200 m" },
    year: [
      { m: [10], shut: true, text: "The road is usually still open, but the yurt camps are gone." },
      { m: [11,12,1,2,3,4], shut: true, text: "Down to about -20°C, and the camps are closed." },
      { m: [5], shut: true, text: "The road usually opens. No camps yet." },
      { m: [6,7,8,9], text: "The yurt camps are open. 15 to 20°C by day in July and August, but it can freeze in any month. The building itself is under repair." } ],
    permit: { need: "", text: "You don't need a border permit for Tash-Rabat, say three guides. You do if you go on to Chatyr-Kul lake or the Torugart pass." },
    ways: [
      { how: "Minibus to Naryn", text: "You find a taxi there for the rest of the way. A shared taxi to Naryn is 900 to 1,300 som a seat.", time: "5 to 6 hours", cost: "600 som", on: "May 2026" },
      { how: "Taxi from Naryn", text: "115 km each way. The driver waits for you.", time: "2 to 2.5 hours each way", cost: "4,000 to 7,000 som", on: "for the car, there and back, November 2026" },
      { how: "Minibus to At-Bashy, then a taxi", text: "At-Bashy is closer. The minibus from Bishkek is 700 som. No bus goes the last 20 km.", cost: "3,000 to 4,500 som", on: "for the taxi, there and back, October 2026" },
      { how: "Your own car", text: "The last 15 km are gravel. In dry summer weather a normal car can do it if you drive carefully.", time: "6 to 7 hours" } ],
    own: { ok: true, text: "A taxi from Naryn or At-Bashy gets you there. Ask CBT Naryn on WhatsApp, +996 559 567 685, what you can see before you pay for a car." },
    take: [
      { who: "CBT Naryn", what: "Day trip from Naryn with lunch in a yurt. You ask for the price. The page doesn't mention the restoration.", link: "https://www.cbt-naryn.com/tashrabat1day.html" },
      { who: "CBT Kyrgyzstan", what: "Three days from Naryn with Kel-Suu, June to September, from four people.", price: "$450", on: "the page doesn't say if that's each", link: "https://cbtkyrgyzstan.kg/summer-travel/express-trip-to-tash-rabat-and-kel-suu-lake/" } ],
    differ: [
      { part: "when", about: "Is it closed?", says: [
        { text: "Closed to visitors for now. The work goes in stages until 2027.", by: "Kaktus.media, August 2026", link: "https://kaktus.media/doc/551026_istoricheskiy_kompleks_tash_rabat_zakryt_na_rekonstrykciu.html" },
        { text: "The ministry asks people not to come for now.", by: "Time.kg, August 2026", link: "https://time.kg/todaynews/exclusive/353020-v-tash-rabate-nachalas-restavracija-turistov-prosjat-vremenno-vozderzhatsja-ot-poseschenija.html" },
        { text: "It's a request, and nobody closes the valley. The work may take three to four years.", by: "Kyrgyzstan Guides, October 2026", link: "https://kyrgyzstanguides.com/tash-rabat-caravanserai-guide/" } ], so: "Don't make the long trip only for the building. Ask in Naryn first." },
      { part: "know", about: "How old is it?", says: [
        { text: "From the 11th or 12th century.", by: "The file at UNESCO", link: "https://whc.unesco.org/en/tentativelists/5518/" },
        { text: "From the 15th century.", by: "CBT Kyrgyzstan", link: "https://cbtkyrgyzstan.kg/destinations/tash-rabat-karavansaraj/" } ], so: "Most scholars think it was an inn. Legends make it a church." } ],
    know: [
      "Bring cash, a torch and warm clothes. There's no phone signal in the valley.",
      "A yurt bed with meals is about 1,500 to 3,500 som.",
      "You can walk or ride to Panda pass, see Chatyr-Kul lake from there and come back the same day. You don't need a permit for that, but you do if you go down to the lake.",
      "There's a hill to the left of the building with a view over the valley. It takes about 20 minutes to walk up.",
      "At-Bashy has a big animal market on Sundays. It started at about 7:00 when we last read about it, in 2019.",
      "It's on UNESCO's waiting list. Some sites call it a World Heritage Site, but it isn't one yet." ],
    unknown: [ "When it opens again. The newest page we found is from November 2026.", "If you can go inside now, and if they still ask 150 som during the work." ],
    sources: [
      { by: "Kaktus.media", link: "https://kaktus.media/doc/551026_istoricheskiy_kompleks_tash_rabat_zakryt_na_rekonstrykciu.html", for: "The restoration, 6 August 2026" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/tash-rabat/", for: "Fence, entry and season, 17 November 2026" },
      { by: "Kyrgyzstan Guides", link: "https://kyrgyzstanguides.com/tash-rabat-caravanserai-guide/", for: "Taxi from At-Bashy, weather and the road, 7 October 2026" },
      { by: "Visit Ala-Too", link: "https://visitalatoo.com/destinations/naryn-tash-rabat/", for: "Taxi from Naryn and permits, 3 November 2026" },
      { by: "CBT Naryn", link: "https://www.cbt-naryn.com/bus.html", for: "Minibus prices, May 2026" },
      { by: "UNESCO", link: "https://whc.unesco.org/en/tentativelists/5518/", for: "Age and size" },
      { by: "Journal of Nomads", link: "https://www.journalofnomads.com/tash-rabat-caravanserai-kyrgyzstan/", for: "The hill and the walk to Panda pass" },
      { by: "IDN-InDepthNews", link: "https://indepthnews.net/animal-market-nerve-centre-of-local-economy-in-kyrgyzstan/", for: "The animal market, 29 April 2019" },
      { by: "Caravanistan", link: "https://caravanistan.com/visa/kyrgyzstan/inylchek-permit/", for: "Permits further on, 27 November 2026" } ] },

  arslanbob: {
    what: "A village at 1,600 m under a big walnut forest, with two waterfalls nearby. In autumn whole families go into the forest to pick walnuts.",
    checked: READ, pic: { id: "NW5ehnV7m28", frame: "oar1", y: 0, alt: "Walnut trees in the forest above Arslanbob" },
    glance: { best: "September and October", cost: "About 1,200 to 2,500 som a night with a family, with meals", hard: "Easy. The big waterfall is a longer walk" },
    year: [
      { m: [12,1,2,3], shut: true, text: "Snow. Families still take guests, and people ski with horses to carry them up. You may need a 4x4 for the last road." },
      { m: [4,5], shut: true, text: "Blossom and full waterfalls. April is muddy. Walking in May is fine." },
      { m: [6,7,8], text: "Cooler than the hot valley below, which passes 35°C." },
      { m: [9], text: "Good for walking. The walnut harvest starts at the end of the month." },
      { m: [10], text: "The harvest is busiest in the first half of the month and can go on until the end." },
      { m: [11], shut: true, text: "We found nothing about November." } ],
    permit: { need: "", text: "You don't need a permit, says one guide. We didn't find an official page about it." },
    ways: [
      { how: "By road from Bishkek", text: "A seat in a shared taxi. You may have to change in Jalal-Abad or Bazar-Korgon.", time: "9 to 12 hours", cost: "1,800 to 2,800 som", on: "a seat, November 2026" },
      { how: "GoBus towards Osh", text: "Leaves Bishkek at 06:30 and stops in Bazar-Korgon. A minibus from there takes about an hour.", time: "Most of a day", cost: "1,200 som", on: "June 2025" },
      { how: "Fly to Jalal-Abad, then a taxi", text: "The taxi from the airport takes about 2 hours and costs 2,500 to 4,000 som.", cost: "From 4,800 som", on: "for the flight in February 2027" },
      { how: "Fly to Osh, then a car", text: "190 km by private car, 4,000 to 6,000 som. Shared cars are 500 to 900 som.", time: "3.5 to 4 hours from Osh", cost: "From 4,800 som", on: "for the flight in January 2027" },
      { how: "Minibus from Jalal-Abad", text: "Change in Bazar-Korgon. A shared taxi all the way is 200 to 400 som.", time: "About 2 hours", cost: "About 120 som", on: "September 2026" } ],
    own: { ok: true, text: "You can walk to the forest and the waterfalls from the village. The local tourism office finds you a family to stay with." },
    take: [
      { who: "CBT Arstanbap", what: "The village tourism office, at 6 Rahim Palvan Street. Waterfalls, horses and beds with families. WhatsApp +996 773 342 476. No prices on the page.", link: "https://cbtkyrgyzstan.kg/cbt-groups/arstanbap/" },
      { who: "Advantour", what: "Three days from Osh with your own guide.", price: "$1,310 alone, $720 each for two, $450 each for four", on: "page from August 2025", link: "https://www.advantour.com/kyrgyzstan/tours/arslanbob-tour.htm" },
      { who: "Central Asia Guide", what: "Walnut harvest tour from Osh to Bishkek in September and October. You ask for the price.", link: "https://central-asia.guide/kyrgyzstan/kyrgyzstan-tours/walnut-harvest-tour/" } ],
    differ: [
      { part: "when", about: "When is the walnut harvest?", says: [
        { text: "End of September to early October.", by: "Journal of Nomads, April 2026", link: "https://www.journalofnomads.com/arslanbob-kyrgyzstan-travel-guide/" },
        { text: "Late September to the end of October.", by: "Kyrgyzstan Guides, September 2026", link: "https://kyrgyzstanguides.com/arslanbob-walnut-harvest/" } ], so: "The first half of October fits both." } ],
    know: [
      "This is a religious village. Cover your shoulders and knees, and don't drink alcohol where people see it.",
      "Bring cash. The nearest ATM is in Bazar-Korgon.",
      "The small waterfall is a 30 to 45 minute walk. The big one takes 3 to 4 hours there and back, with loose, steep stones at the end.",
      "Book a bed ahead for late September and October.",
      "A horse is about 1,000 to 3,000 som a day. A guide costs extra." ],
    unknown: [ "What the waterfall tickets cost now. The prices we found, 10 and 50 som, are old.", "The date of the walnut festival.", "If the direct minibus from Osh still runs. It used to leave once a day, around 13:30." ],
    sources: [
      { by: "Visit Ala-Too", link: "https://visitalatoo.com/destinations/arslanbob/", for: "The road, prices and season, 3 November 2026" },
      { by: "This is Kyrgyzstan", link: "https://thisis-kyrgyzstan.com/guides/arslanbob-guide", for: "Waterfalls, minibuses and customs, 12 September 2026" },
      { by: "Kyrgyzstan Guides", link: "https://kyrgyzstanguides.com/arslanbob-walnut-harvest/", for: "The harvest, 21 September 2026" },
      { by: "Kyrgyzstan Guides", link: "https://kyrgyzstanguides.com/arslanbob-winter/", for: "Winter, 7 October 2026" },
      { by: "24.kg", link: "https://24.kg/english/333051__GoBus_launches_new_routes_to_Talas_and_Osh", for: "GoBus, 17 June 2025" },
      { by: "Bookit.kg", link: "https://bookit.kg/en/flight/fru/jbd", for: "Flight prices, 29 December 2026" },
      { by: "CBT Kyrgyzstan", link: "https://cbtkyrgyzstan.kg/cbt-groups/arstanbap/", for: "The village office" } ] },

  osh: {
    what: "A holy mountain in the middle of Osh, the biggest city in the south. People have come here to pray for over 1,500 years. You walk up steps to small shrines and a view over the city.",
    checked: READ, pic: { id: "SLRrpxeiUcY", frame: "oardefault", y: 50, alt: "The steps up Sulaiman-Too in Osh" },
    glance: { best: "April, May, September and October", cost: "Reports go from free to 150 som", hard: "Easy to moderate, 20 to 40 minutes up" },
    year: [
      { m: [11,12,1,2], text: "About -5 to 10°C. The mountain normally stays open in winter." },
      { m: [3,4,5], text: "15 to 28°C. Good for walking up." },
      { m: [6,7,8], text: "30 to 38°C and no shade. Go early or after 16:00, and bring water." },
      { m: [9,10], text: "18 to 28°C. Good again." } ],
    permit: { need: "", text: "You don't need a permit for Osh or the mountain, only for the border areas far outside the city." },
    ways: [
      { how: "Fly from Bishkek", text: "Many flights a day. The mountain is in the middle of the city.", time: "About 40 minutes", cost: "About 4,100 to 6,500 som", on: "one way, Asman Airlines, August 2026" },
      { how: "Shared taxi", text: "A seat in a car over the mountains.", time: "9 to 11 hours", cost: "2,500 to 3,000 som", on: "October 2026" },
      { how: "Minibus", text: "Cheaper and slower than the shared taxi.", time: "11 to 13 hours", cost: "1,500 to 2,000 som", on: "October 2026" },
      { how: "GoBus", text: "Leaves Bishkek every day at 06:30.", time: "About 12 hours", cost: "1,200 som", on: "June 2025" } ],
    own: { ok: true, text: "You don't need a guide. The east side has steep steps and the west side is gentler. Crossing from one to the other takes a little over an hour." },
    take: [
      { who: "Best of Osh", what: "A 2-hour walk on the mountain. The page still has the cave museum in it, so ask what you'll see instead. They also do city walks from €15.", price: "€20 each", on: "April 2026", link: "https://bestofosh.com/sulaiman-too-tour/" },
      { who: "CBT Osh", what: "Tourism office on Aliev Street with English-speaking guides and beds with families. WhatsApp +996 555 077 621. No prices on the page.", link: "https://cbtkyrgyzstan.kg/cbt-groups/tos-osh/" } ],
    differ: [
      { part: "when", about: "What is closed?", says: [
        { text: "Two museums, with the cave museum. The exhibition hall in the main building stays open.", by: "Kaktus.media, from the ministry, November 2026", link: "https://kaktus.media/doc/557296_v_oshe_iz_za_rekonstrykcii_zakryvaut_myzei_sylayman_too.html" },
        { text: "The whole complex, for now.", by: "24.kg, from the museum's office, November 2026", link: "https://24.kg/article/kompleks-sulajman-too-v-oshe-vremenno-zakroyut-na-rekonstrukciyu" } ], so: "In March 2026 officials said the mountain would never close completely, and that they'd work part by part. Ask in Osh before you climb." },
      { part: "know", about: "What does it cost?", says: [
        { text: "70 som for the mountain.", by: "A Social Nomad, updated September 2026", link: "https://asocialnomad.com/kyrgyzstan/visit-sulaiman-too/" },
        { text: "Free.", by: "This is Kyrgyzstan, September 2026", link: "https://thisis-kyrgyzstan.com/guides/sulaiman-too-osh-guide" },
        { text: "150 som.", by: "Visit World Heritage", link: "https://visitworldheritage.com/en/silk-road/sulaiman-too-sacred-mountain/fadcda28-c5f4-43b2-93d2-13011dd7417a" } ], so: "Bring some small notes." } ],
    know: [
      "Cover your shoulders and knees. Women should bring a scarf for the mosque.",
      "Don't take pictures of people who are praying.",
      "Snow can close the road over the Too-Ashuu pass for a while between November and March.",
      "Osh's big bazaar moved out of the centre in 2025, says Caravanistan. Older guides still describe the old one." ],
    unknown: [ "Which paths are open during the work. We found no list.", "The official ticket price and opening hours.", "When the two museums open again. In 2026 the goal was to finish by 2028." ],
    sources: [
      { by: "Kaktus.media", link: "https://kaktus.media/doc/557296_v_oshe_iz_za_rekonstrykcii_zakryvaut_myzei_sylayman_too.html", for: "The closed museums, 22 November 2026" },
      { by: "24.kg", link: "https://24.kg/obschestvo/367421_rekonstruktsiya_spustya_chetvert_veka_chto_izmenitsya_nasulayman-too/", for: "The plan for the work, 25 March 2026" },
      { by: "Economist.kg", link: "https://economist.kg/society/2026/11/24/sulayman-too-rekonstruktsiya-muzei/", for: "The goal of 2028, 24 November 2026" },
      { by: "UNESCO", link: "https://whc.unesco.org/en/list/1230/", for: "History" },
      { by: "This is Kyrgyzstan", link: "https://thisis-kyrgyzstan.com/guides/sulaiman-too-osh-guide", for: "Best months, the climb and clothes, 12 September 2026" },
      { by: "Visit Ala-Too", link: "https://visitalatoo.com/guide/bishkek-to-osh/", for: "Flights and the road, 3 November 2026" },
      { by: "Kyrgyzstan Guides", link: "https://kyrgyzstanguides.com/bishkek-to-osh/", for: "Taxi and minibus, 7 October 2026" },
      { by: "Bookit.kg", link: "https://bookit.kg/en/flight/fru/oss", for: "Flight time, 30 December 2026" } ] },

  uzgen: {
    what: "A small old town above a river, about an hour from Osh. It has a brick minaret and three tombs that are about 900 years old, and a bazaar known for its red rice.",
    checked: READ, pic: { id: "G47Eu9Hk9O4", frame: "oar3", y: 40, alt: "The brick minaret of Uzgen above the trees" },
    glance: { best: "April, May, September and October", cost: "About 80 to 150 som from Osh. We found no firm price for the ticket", hard: "Easy. The stairs in the minaret are steep and dark" },
    year: [
      { m: [12,1,2], text: "About -9 to 2°C in January. Quiet and grey, but the old buildings stay open." },
      { m: [3,4,5], text: "About 8 to 18°C in April. May gets the most rain." },
      { m: [6,7,8], text: "Hot, about 18 to 32°C in July. Go early in the day." },
      { m: [9,10,11], text: "About 7 to 18°C in October. Good for walking around." } ],
    permit: { need: "", text: "We found nothing that says you need a permit for Uzgen. We didn't find an official page about it either." },
    ways: [
      { how: "Fly to Osh, then go by road", text: "Shared taxis and minibuses to Uzgen leave from the New Bus Station in Osh, about every 40 minutes.", time: "1 to 1.5 hours from Osh", cost: "About 80 to 150 som", on: "from Osh, July 2026" },
      { how: "Private taxi from Osh", text: "The driver waits while you look around and takes you back.", time: "Half a day", cost: "About $25 to $45", on: "July 2026" },
      { how: "Shared taxi from Bishkek", text: "The same cars that go to Osh. The road passes close to Uzgen, so ask the driver before you get in if they can let you out there.", time: "11 to 14 hours", cost: "2,000 to 2,500 som", on: "to Osh, December 2026" },
      { how: "From Jalal-Abad", text: "Shared taxis go this way. We don't know the price." } ],
    own: { ok: true, text: "You don't need a guide. The minaret and the tombs are in one park, and the bazaar is a short walk away." },
    take: [
      { who: "Best of Osh", what: "Minaret, tombs, bazaar, a rice mill and plov, from 9:00 to 15:00. WhatsApp +996 222 990 190.", price: "From $140 for the trip", on: "page from February 2026", link: "https://bestofosh.com/tour-to-uzgen/" },
      { who: "Eurasia Travel", what: "One day from Osh with a guide and a car.", price: "$190 alone, $115 each for two, $85 each for four", on: "no date on the page", link: "https://eurasia.travel/tour/uzgen-city-tour-from-osh/" },
      { who: "OrexCA", what: "One day from Osh with a guide and a driver.", price: "$230 alone, $140 each for two, $90 each for four", on: "no date on the page", link: "https://www.orexca.com/kyrgyzstan/tours/uzgen-tour.htm" } ],
    differ: [
      { part: "when", about: "When is the best time?", says: [
        { text: "March to May, and September to October.", by: "Visit Kyrgyzstan, July 2026", link: "https://visitkyrgyzstan.org/destinations/uzgen" },
        { text: "May to September.", by: "Where And When, December 2026", link: "https://www.whereandwhen.net/when/central-and-south-asia/kyrgyzstan/uzgen/" } ], so: "May and September fit both." },
      { part: "know", about: "Which day is the bazaar busiest?", says: [
        { text: "Sunday.", by: "Take Your Backpack", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-osh/" },
        { text: "Friday, after the noon prayer.", by: "Visit Kyrgyzstan, July 2026", link: "https://visitkyrgyzstan.org/destinations/uzgen" } ], so: "Both days should be lively." } ],
    know: [
      "You can usually climb the minaret, and reels from 2026 show the stairs and the view. Work on the old buildings is being planned, so ask at the gate if you can go up.",
      "Cover your shoulders and knees, and take off your shoes where people ask you to.",
      "Bring small notes. Hardly anyone takes cards.",
      "Most people sleep in Osh. There are a few simple guesthouses in Uzgen, for about $15 to $35 a night.",
      "The minaret is on the 50 som note, so bring one if you want to hold it up next to the real thing.",
      "Try plov with the local rice. It's called devzira and has a reddish colour.",
      "A new bazaar is being built outside the centre. We found no report that it has opened." ],
    unknown: [ "The ticket price and the opening hours. We found no page that is sure.", "When the new bazaar opens, and if the old one closes then.", "The exact spot of the new Manas statue on the central square." ],
    sources: [
      { by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/destinations/uzgen", for: "The way from Osh, the season and sleeping, July 2026" },
      { by: "Journey Beyond Horizon", link: "https://journeybeyondhorizon.com/uzgen-ferghana-valley-kyrgyzstan/", for: "Climbing the minaret and the plans for the work, 26 November 2026" },
      { by: "Eurasia Travel", link: "https://eurasia.travel/kyrgyzstan/uzgen/minaret/", for: "The height of the minaret and the 50 som note" },
      { by: "24.kg", link: "https://24.kg/obschestvo/370831_ssha_pomogli_otrestavrirovat_muzeynyiy_kompleks_vuzgene/", for: "The mausoleums, 17 April 2026" },
      { by: "24.kg", link: "https://24.kg/obschestvo/367246_bazar_perenosyat_vuzgene_nachali_stroit_novyiy_ryinok_bereke/", for: "The new bazaar, 24 March 2026" },
      { by: "24.kg", link: "https://24.kg/english/319464_Monument_to_Manas_erected_in_Uzgen_for_52_million_soms/", for: "The new Manas statue, 10 February 2025" },
      { by: "Eurasia Travel", link: "https://eurasia.travel/forum/transport-kyrgyzstan/how-to-travel-from-osh-to-uzgen/", for: "Where the minibuses leave, 11 January 2025" },
      { by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/bishkek-to-osh/", for: "The road from Bishkek, December 2026" },
      { by: "Where And When", link: "https://www.whereandwhen.net/when/central-and-south-asia/kyrgyzstan/uzgen/", for: "Temperatures, 15 December 2026" } ] },

  "jalal-abad": {
    what: "The third biggest city in the country, warm and quiet, with mineral springs on a hill and a big bazaar. Most travellers stop here on the way to Arslanbob. Since September 2025 its official name is Manas.",
    checked: READ, pic: { id: "OD1qCErLmfA", frame: "oar1", y: 30, alt: "The big white Manas letters on the hill above the city" },
    glance: { best: "April, May, September and October", cost: "About 1,500 som for a seat from Bishkek. Hotels are about $20 to $40 a night", hard: "Easy" },
    year: [
      { m: [12,1,2], text: "About -5 to 7°C. Quiet, and the resort on the hill stays open." },
      { m: [3,4,5], text: "About 4 to 26°C. Green and mild from April. Heavy rain can bring mud onto the roads, as it did in April and May 2026." },
      { m: [6,7,8], text: "Hot, about 18 to 34°C. Go to the bazaar early in the day." },
      { m: [9,10,11], text: "Warm in September with up to 29°C, and about 21°C in October. The walnut harvest in Arslanbob is at this time." } ],
    permit: { need: "", text: "We found nothing that says you need a permit for the city. For Sary-Chelek lake you pay about $10 to $15 at the entrance of the reserve." },
    ways: [
      { how: "Shared taxi from Bishkek", text: "About 580 km over the mountains. Most guides say 1,500 som, but it may be more, because a seat to Osh is 2,000 to 2,500 som.", time: "8 to 10 hours", cost: "About 1,500 som", on: "a seat, September 2026" },
      { how: "Fly from Bishkek", text: "There aren't many flights, so check the date you want.", time: "About 50 minutes", cost: "From 4,800 som", on: "for February 2027" },
      { how: "From Osh", text: "About 100 km by shared taxi, past Uzgen. More planes fly to Osh, so many people come this way.", time: "2 to 3 hours", cost: "About 500 som", on: "July 2026" },
      { how: "From Issyk-Kul or Naryn, through Kazarman", text: "A new road with a tunnel opened in June 2026 and closed again on 1 November. We don't know when it opens in 2027.", cost: "We don't know" } ],
    own: { ok: true, text: "You don't need a guide in the city. The bazaar, the theatre and the parks are close together. Take a taxi to the resort and to the letters on the hill." },
    take: [
      { who: "CBT Jalalabat", what: "Local tourism office at 3A Sovietskiy Lane, for beds with families and trips to Arslanbob and Sary-Chelek. WhatsApp +996 772 376602. No prices on the page.", link: "https://cbtkyrgyzstan.kg/cbt-groups/cbt-jalalabat/" },
      { who: "Central Asia Guide", what: "Private tours in the south. They can add a stop in Jalal-Abad if you ask.", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/jalalabad/" } ],
    differ: [
      { part: "know", about: "Can you count on the plane?", says: [
        { text: "One or two flights a day.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/jalalabad/" },
        { text: "Flights come and go. Most people fly to Osh instead.", by: "This is Kyrgyzstan, September 2026", link: "https://thisis-kyrgyzstan.com/guides/jalal-abad-travel-guide" } ], so: "Look for a flight first, and use Osh as your second choice." } ],
    know: [
      "Tickets, maps and signs can say Manas, Jalal-Abad or Jalalabad. It's the same city. Manas airport is the one in Bishkek.",
      "The old health resort is on a hill about 5 km from the centre. You can walk in, look around and taste the spring water.",
      "The animal market is on Saturday, north of the city across the Kugart river. Come early in the morning.",
      "The new bus station opened in August 2026, in the Kok-Art part of the city. Older guides still send you to the old one.",
      "The city museum has labels in Kyrgyz and Russian only.",
      "Manas Park was rebuilt in 2026 and has 27 rides.",
      "Cover your shoulders and knees at the mosques and the holy spring.",
      "One night is enough for the city. Arslanbob is about 1.5 to 2 hours away." ],
    unknown: [ "What the resort costs for a day or a night. We found no official price.", "The opening hours and the ticket price of the museum.", "If the old statues still stand in Manas Park after the work.", "When the road through Kazarman opens again." ],
    sources: [
      { by: "Central Asia Guide", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/jalalabad/", for: "The resort, the museum, the market and the road, 28 December 2026" },
      { by: "This is Kyrgyzstan", link: "https://thisis-kyrgyzstan.com/guides/jalal-abad-travel-guide", for: "The season, flights and the road from Osh, 12 September 2026" },
      { by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/destinations/jalal-abad", for: "Prices for the road and sleeping, July 2026" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/532326_djalal_abad_oficialno_stal_manasom.html", for: "The new name, 27 September 2025" },
      { by: "Kaktus.media", link: "https://kaktus.media/doc/533241_v_gorode_manas_otkryli_novyu_stely.html", for: "The letters on the hill, 11 October 2025" },
      { by: "24.kg", link: "https://24.kg/obschestvo/385454_vgorode_manase_zarabotal_novyiy_avtovokzal/", for: "The new bus station, 17 August 2026" },
      { by: "Akchabar", link: "https://www.akchabar.kg/en/news/v-dzhalal-abade-modernizirovali-park-manas-po-mekhanizmu-gchp", for: "Manas Park, 29 June 2026" },
      { by: "24.kg", link: "https://24.kg/en/article/tunnel-on-kyrgyzstans-north-south-road-to-be-closed-on-november-1", for: "The road through Kazarman" },
      { by: "Visit Silk Road", link: "https://visitsilkroad.org/destination/jalal-abad-sanatorium/", for: "The health resort, June 2024" },
      { by: "Bookit.kg", link: "https://bookit.kg/en/flight/fru/jbd", for: "Flight prices, 29 December 2026" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Manas_(city)", for: "Temperatures" } ] },
  naryn: {
    what: "A small town at about 2,040 m, in a narrow valley between red hills and rocky mountains. Most people sleep here on the way to Tash-Rabat, Kel-Suu or Song-Kul. There's a green gorge and a place where two rivers meet not far away.",
    checked: "1 January 2027", pic: { id: "0KTJlpRYYsQ", frame: "oar1", y: 55, alt: "Naryn and its brown river between red hills" },
    glance: { best: "June, July and August", cost: "600 som for the minibus from Bishkek. Family guest houses are about $12 to $25 a night", hard: "Easy" },
    year: [
      { m: [12,1,2], text: "Very cold. In January it's about -4°C by day, and nights often go below -20°C. The road over the Dolon pass can be icy." },
      { m: [3,4,5], text: "Still cold in March. May is green, and it's the wettest month." },
      { m: [6,7,8], text: "The warmest time, about 20 to 27°C by day and 5 to 10°C at night. Bring something warm for the evening." },
      { m: [9,10,11], text: "The trees in Salkyn-Tor are at their most colourful at the end of September. By the end of October they're bare." } ],
    permit: { need: "", text: "We found nothing that says you need a permit for the town, Salkyn-Tor or Eki-Naryn. The deer nursery is inside a nature reserve, so ask in Naryn before you go. You need a border permit for Kel-Suu and Chatyr-Kul, and CBT Naryn can help you get one." },
    ways: [
      { how: "Minibus from Bishkek", text: "From the new bus station. They start boarding at 7:00 and leave through the day. There are night buses too.", time: "5 to 7 hours", cost: "600 som", on: "a seat, May 2026" },
      { how: "Shared taxi from Bishkek", text: "It leaves when it's full.", time: "5 to 6 hours", cost: "900 to 1,300 som", on: "a seat, December 2026" },
      { how: "Fly from Bishkek", text: "Asman Airlines, once a week, on Saturdays. Check the day before you plan around it.", time: "About 45 minutes", cost: "About 2,100 som", on: "one way, December 2026" },
      { how: "Minibus from Kochkor", text: "Good if you come from Song-Kul.", cost: "250 som", on: "a seat, May 2026" },
      { how: "To Salkyn-Tor and Eki-Naryn", text: "We found no bus, so take a taxi. Salkyn-Tor is 18 to 20 km east. Eki-Naryn is about 44 km on a bad road, about an hour. Agree on the price first, with the waiting time.", cost: "We don't know" } ],
    own: { ok: true, text: "You don't need a guide in town. A taxi inside the town is about $1 to $2. For the lakes and Tash-Rabat, most people hire a driver here." },
    take: [
      { who: "CBT Naryn", what: "Local tourism office at Lenina street 8. Trips to Kel-Suu, Tash-Rabat, Kol-Tor lake and Song-Kul, border permits and beds with families. WhatsApp +996 559 567 685. No prices on the page.", link: "https://www.cbt-naryn.com/tours.html" } ],
    differ: [
      { part: "know", about: "When is the history museum open?", says: [
        { text: "Every day from 9:00 to 18:00.", by: "Nomad's Land, no date on their page", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/museum/kaken-mambetaliev-historical-and-ethnographic-museum" },
        { text: "Only on weekdays.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-naryn/" } ], so: "Go on a weekday, late in the morning." } ],
    know: [
      "Take out cash before you come. The bank machines can be empty at weekends.",
      "The bus station opened again in October 2025 after a full repair.",
      "The bridge on the way to Eki-Naryn fell down in August 2025. A new metal bridge opened in September 2025.",
      "You can see the deer up close at the nursery near Tash-Bashat. Since July 2026 they have 82 hectares behind a fence.",
      "There's a craft centre in the old art gallery since May 2026, with a shop for felt rugs.",
      "The rivers are fast and cold, so don't go into the water.",
      "Cover your shoulders and knees at the mosque.",
      "Parts of the town are being rebuilt, so a street or a park can look different from the reels." ],
    unknown: [ "Which hill the I love Naryn letters and the heart swing are on. We couldn't find them on any map.", "If the new Ferris wheel runs, and where exactly it stands.", "What Salkyn-Tor costs now. One page says $1 and an old one says 20 som.", "What a taxi to Eki-Naryn or Salkyn-Tor costs.", "The day of the animal market." ],
    sources: [
      { by: "Weproject", link: "https://weproject.media/articles/detail/iz-bishkeka-v-naryn-zimoy-kak-dobratsya-chto-posmotret-i-gde-ostanovitsya/", for: "The road, the flight, food and beds, 3 December 2026" },
      { by: "CBT Naryn", link: "https://www.cbt-naryn.com/bus.html", for: "Minibus prices, May 2026" },
      { by: "Visit Kyrgyzstan", link: "https://visitkyrgyzstan.org/destinations/naryn", for: "Prices for sleeping, and the bank machines" },
      { by: "Take Your Backpack", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-naryn/", for: "Temperatures in summer and winter, taxis and the museum" },
      { by: "Where And When", link: "https://www.whereandwhen.net/when/central-and-south-asia/kyrgyzstan/naryn/", for: "Temperatures and rain" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/?p=2189", for: "Salkyn-Tor" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/?p=5746", for: "Eki-Naryn" },
      { by: "KG Labs", link: "https://www.youtube.com/shorts/AhViWHxB3J8", for: "When the leaves turn in Salkyn-Tor, 4 November 2026" },
      { by: "24.kg", link: "https://24.kg/obschestvo/348229_vnaryine_posle_rekonstruktsii_otkryit_obnovlennyiy_avtovokzal/", for: "The bus station, 23 October 2025" },
      { by: "24.kg", link: "https://24.kg/english/343949__New_bridge_on_NarynOruktam_road_commissioned", for: "The new bridge" },
      { by: "24.kg", link: "https://24.kg/obschestvo/374041_naryin_ojivlyaet_traditsii_byivshuyu_galereyu_prevratili_vtsentr_remesel/", for: "The craft centre" },
      { by: "Economist.kg", link: "https://economist.kg/novosti/2026/07/15/naryn-pitomnik-blagorodnye-oleni-82-ga/", for: "The deer nursery, 15 July 2026" } ] },
  talas: {
    what: "A quiet farming town at about 1,250 m, in a wide green valley. People come for Manas Ordo, the park about the hero of the Kyrgyz epic. There are blue lakes in the mountains south of the town, and a dam with a huge head of Lenin to the west.",
    checked: "1 January 2027", pic: { id: "cYJOqwS_RKU", frame: "oar1", y: 50, alt: "Talas and its green river forest from the air" },
    glance: { best: "May, June and September", cost: "1,000 to 1,500 som for a shared taxi from Bishkek. Family guest houses are about $15 to $25 a night", hard: "Easy in town. Medium at Besh-Tash" },
    year: [
      { m: [12,1,2], text: "Cold. It's about 3 to 4°C by day and around -8 to -10°C at night. Heavy snow can shut the passes on the road from Bishkek." },
      { m: [3,4,5], text: "About 10°C by day in March and 22°C in May. April and May are the wettest months. There are tulips at Besh-Tash in May and June." },
      { m: [6,7,8], text: "Warm and dry, about 27 to 29°C by day and 12 to 14°C at night. This is the time for the high lakes and the yurt camps." },
      { m: [9,10,11], text: "Still about 23°C by day in September, and 17°C in October. Snow can already lie in the mountains in November." } ],
    permit: { need: "", text: "We found nothing that says you need a permit for the town, Manas Ordo, Besh-Tash or the dam. You need a passport on the GoBus coach, because it drives through Kazakhstan. If you want to go on over the Kara-Buura pass to Chatkal, ask about a border permit first." },
    ways: [
      { how: "Shared taxi from Bishkek", text: "Over the Too-Ashuu and Otmok passes. It leaves when it's full. The Western bus station closed in 2024, and the cars and buses to Talas moved to a temporary place by the Ak-Kula racecourse. Check where yours leaves.", time: "5 to 6 hours", cost: "1,000 to 1,500 som", on: "a seat, no date on the page" },
      { how: "Fly from Bishkek", text: "Asman Airlines, up to twice a week. The days change, so check first.", time: "About 40 minutes", cost: "From 2,100 som", on: "one way, December 2026" },
      { how: "GoBus coach from Bishkek", text: "It left Bishkek at 8:00 and Talas at 22:30 when it started. It goes through Kazakhstan, so check if you may enter. We don't know if it still runs.", time: "About 8 hours", cost: "500 som", on: "a seat, June 2025" },
      { how: "To Manas Ordo", text: "It's 10 to 15 km east of the town. Minibuses and taxis go often, most of all in summer. Talas also got 30 electric buses in September 2026, but we don't know their routes.", cost: "We don't know" },
      { how: "To Besh-Tash lake", text: "It's 47 km south. A normal road goes to the ranger post, then 20 to 25 km of gravel. A 4x4 is better for the last part.", cost: "See below" } ],
    own: { ok: true, text: "You don't need a guide in town or at Manas Ordo. For the walk over the Besh-Tash pass, go with somebody who knows the way." },
    take: [
      { who: "Community Based Tourism", what: "A trip of 3 days: Manas Ordo, a night with a family, then on foot or on a horse past Besh-Tash lake to the Chychkan gorge. From the end of May to the end of August. No price on the page.", link: "https://cbtkyrgyzstan.com/tour/besh-tash-land-of-legends/" } ],
    differ: [
      { part: "know", about: "What does a car to Besh-Tash cost?", says: [
        { text: "$25 to $40 for a car for the day.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-talas/" },
        { text: "2,000 som, only to the entrance of the park.", by: "Caravanistan, no date on their page", link: "https://caravanistan.com/kyrgyzstan/north/talas/" } ], so: "Ask two drivers, and say if you want to go all the way to the lake." } ],
    know: [
      "Manas Ordo was closed for work from August 2025 and opened again on 11 September 2026. The museum is bigger, and the road up the hill is new.",
      "The writing on the mausoleum says it's for a woman, Kenizek-Khatun. The legend says Manas lies there, and that his wife wrote another name to fool his enemies.",
      "Walk up the Karool hill behind the museum. You can see the whole valley from there.",
      "Besh-Tash is a nature park. One page says 250 som for a person and 400 som for a car, but it has no date.",
      "We found no bus to Kopuro-Bazar, the village in the mountains to the east. Ask CBT Talas about a car or a bed with a family.",
      "Bring cash with you. The bank machines in Talas don't always work, and the villages have none.",
      "Talas is known for beans and honey. You can buy both at the bazaar.",
      "The Kara-Buura pass to Chatkal is usually open from June to September or October.",
      "Cover your shoulders and knees at the mosque and at the mausoleum." ],
    unknown: [ "What Manas Ordo costs after the rebuild, and when it's open. An older page says 200 som for foreigners.", "Where exactly the new central mosque, the new park in the centre and the new Talas arch are. They aren't on the map we use yet.", "The opening hours of the new Aitmatov museum in Sheker, and what it costs.", "The routes and prices of the new electric buses.", "Our photos and most map points at Manas Ordo are from before the rebuild." ],
    sources: [
      { by: "Economist.kg", link: "https://economist.kg/vlast/2026/09/11/zhaparov-manas-ordo-100-sotsobektov/", for: "Manas Ordo, the mosque and the electric buses, 11 September 2026" },
      { by: "Economist.kg", link: "https://economist.kg/society/2026/09/12/sheker-aytmatov-aalamy-foto/", for: "The new museum in Sheker, 12 September 2026" },
      { by: "Knews", link: "https://knews.kg/2026/09/11/sadyr-zhaparov-otkryl-tsentralnuyu-mechet-goroda-talas", for: "The new mosque" },
      { by: "Central Asia Guide", link: "https://central-asia.guide/?p=1766", for: "The mausoleum and how to get to Manas Ordo" },
      { by: "Visit Kyrgyzstan", link: "https://www.visitkyrgyzstan.org/destinations/talas/", for: "The shared taxi, guest houses, bank machines and honey" },
      { by: "Asman Airways tickets", link: "https://asmanairways.com/bishkek-talas/", for: "The flight, December 2026" },
      { by: "24.kg", link: "https://24.kg/obschestvo/333023_GoBus_zapuskaet_novyie_marshrutyi_vtalas_iosh_tsenyi_imarshrutyi_/", for: "The coach through Kazakhstan, June 2025" },
      { by: "Nomad.kg", link: "https://nomad.kg/priroda-i-landshafty/12-v-glubine-talasskogo-hrebta-prirodnyj-park-besh-tash.html", for: "Besh-Tash park: the road, prices and tulips" },
      { by: "Too.kg", link: "https://too.kg/ozero-besh-tash/", for: "Besh-Tash lake" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Kirov_Reservoir", for: "The dam" },
      { by: "Wikipedia", link: "https://en.wikipedia.org/wiki/Kara-Buura_Pass", for: "When the pass is open" },
      { by: "Climates to Travel", link: "https://climatestotravel.com/climate/kyrgyzstan/talas", for: "Temperatures and rain, 1991 to 2020" },
      { by: "Take Your Backpack", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-talas/", for: "Cars and the bazaar, December 2026" } ] }
};

// The finished places: what a beginner should know, what to see, what it all costs, where to sleep and where to eat
const RATE = "We count 87 som for a dollar, the rate a guide gave for 2026.";
Object.assign(INFO.bishkek, {
  first: [
    "Yes. The centre is flat, and most sights are a walk from Ala-Too Square.",
    "With small children, look at the smog before you go in winter. Masks aren't made for them, so on bad days they should stay inside.",
    "Alone as a woman: one traveler writes that she felt safe walking at night. Guides still say to take a Yandex Go after dark, even for a few blocks, because most trouble happens near bars and parks." ],
  see: [
    { name: "National History Museum", cost: "200 som", text: "On Ala-Too Square. Count 60 to 90 minutes. The museum's older price list says 150 som, and free under 7.", hours: "Closed on Mondays and the last Friday of the month", by: "Advised Traveler, December 2026", link: "https://advised-traveler.com/en/visit-first-time-bichkek/" },
    { name: "Osh Bazaar", cost: "Free", text: "Food, spices, and felt hats and slippers in the part called Kyyal. Go in the morning and bring cash. The bazaar moves to a new place in March or April 2027.", hours: "Tuesday to Sunday, about 9:00 to 17:00", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/bazars-of-bishkek/" },
    { name: "Changing of the guard", cost: "Free", text: "By the big flag on Ala-Too Square. It takes five minutes. One guide says every hour, another says every two hours.", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" },
    { name: "Oak Park and Victory Square", cost: "Free", text: "Oak Park has about 90 sculptures between old trees. On Victory Square there's a granite arch like the top of a yurt, with a flame under it.", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" },
    { name: "Fine Arts Museum", cost: "160 som", text: "Paintings, sculpture and felt work, next to Oak Park. An hour is enough.", hours: "11:00 to 17:00, closed on Mondays", by: "Advised Traveler, December 2026", link: "https://advised-traveler.com/en/visit-first-time-bichkek/" },
    { name: "Opera or ballet", cost: "300 to 1,000 som", text: "The Nutcracker on 10 January 2027, for example. The shows right around New Year cost 2,000 to 2,500 som. The season is about September to June.", by: "Bishkek Events, January 2027", link: "https://bishkek.events/events/category/theatre/" },
    { name: "Cook your own noodles", cost: "About $37", text: "You pull the noodles for lagman yourself, for about two hours. Four people at most.", by: "byFood, January 2027", link: "https://www.byfood.com/experiences/central-asian-lagman-cooking-master-class-14171" },
    { name: "Food tour", cost: "$100 alone, $65 each for two", text: "Four hours with a guide, three stops to eat, Osh Bazaar and the main sights. The food is included.", on: NODATE, by: "Datka Travel", link: "https://datkatravel.com/food-tasting-tour" },
    { name: "Zhirgal bath house", cost: "500 to 1,000 som", text: "An old Soviet bath house with a big steam room and a pool, at 53 Toktogul. A visitor paid 1,000 som in 2024, and a guide from 2026 says 500.", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" },
    { name: "Dordoi Bazaar", cost: "Free", text: "A town of stacked shipping containers, more than a kilometre long. It's 20 to 30 minutes by taxi.", hours: "Every day, about 8:00 to 18:00", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/bazars-of-bishkek/" } ],
  money: { trips: [
    { how: "One day and one night on your own", parts: [["Airport bus, there and back", "244 som"], ["Bed in a dorm", "700 to 1,050 som"], ["Lunch in a cheap café", "300 som"], ["Dinner in a good tea house", "520 to 870 som"], ["History museum", "200 som"], ["Two city buses", "34 som"]], all: "About 2,000 to 2,700 som, or $23 to $31" },
    { how: "The same with a guide and a hotel", parts: [["Food tour, alone", "$100"], ["Hotel room", "from about $43"], ["Airport taxi, there and back", "About 1,600 som"]], all: "About $160" } ], note: `Added up by us from the prices on this page. ${RATE} Flights and breakfast aren't in it.` },
  sleep: [
    { name: "A bed in a dorm", cost: "$8 to $12", text: "Guesthouses are $25 to $40 and good hotels $50 to $80. You only have to book ahead in July and August. Between Ala-Too Square and Erkindik you can walk to nearly everything.", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" },
    { name: "Apple Hostel", cost: "Bed from about €8, room from €10", text: "Run by a family, about 2.5 km from the centre.", by: "Hostelworld, January 2027", link: "https://www.hostelworld.com/bed-and-breakfasts/asia/kyrgyzstan/bishkek/f/private-rooms/" },
    { name: "Compass Hostel", cost: "Bed from about €16, room from €22", text: "Close to the centre, with a kitchen. Breakfast is included.", by: "Hostelworld, January 2027", link: "https://www.hostelworld.com/bed-and-breakfasts/asia/kyrgyzstan/bishkek/f/private-rooms/" },
    { name: "Futuro Hotel", cost: "From about €44 for two", text: "A middle-priced hotel. Breakfast is included.", by: "Kayak, January 2027", link: "https://www.kayak.ie/Bishkek-Hotels-Hotel-Futuro-Bishkek.2075526.ksp" },
    { name: "Ramada by Wyndham", cost: "From about $72 for two", text: "One of the nicer hotels in the centre.", by: "Kayak, January 2027", link: "https://www.kayak.com/Bishkek-Hotels-Golden-Tulip-Bishkek-Hotel.741394.ksp" } ],
  eat: [
    { name: "Faiza", cost: "200 to 400 som a plate", text: "Simple Kyrgyz food, such as beshbarmak, manty and lagman. Come before 13:00 or you may have to queue. 555 Jibek Jolu.", hours: "9:00 to 21:00, Sundays from 10:00", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" },
    { name: "Navat", cost: "440 to 815 som a dish", text: "A chain of tea houses. The lagman without meat is 440 som.", by: "Discover YNN, menu from August 2026", link: "https://discoverynn.ru/blog/kirgiziya/chto-poprobovat-v-kirgizii-beshbarmak-kuurdak-kumys/" },
    { name: "Supara", text: "Kyrgyz food in a yurt, at the edge of the city in Kok-Jar. Book if you want a yurt. We found no prices.", hours: "11:00 to midnight", by: "Asia Mix Travel, September 2026", link: "https://asiamixtravel.com/blog/where-to-eat-bishkek" },
    { name: "InLavash", text: "Quick wraps all night, at 163 Moskovskaya. We found no prices.", hours: "Open 24 hours", by: "Asia Mix Travel, September 2026", link: "https://asiamixtravel.com/blog/where-to-eat-bishkek" } ],
});
INFO.bishkek.know.push("The price on the menu is what you pay. Since January 2026, cafés and restaurants can't add a service charge.", "Buses to Osh, Jalal-Abad, Batken and Talas moved to a temporary place by the Ak-Kula racecourse in 2024. Check where yours leaves.");
INFO.bishkek.unknown = ["If the 30 days become 60 again. The plan for 60 days in any 120 was still a draft in November 2026, and we found no sign it was approved.", "If the new Western Bus Station and the new Osh Bazaar really open in March or April 2027. The date has moved before.", "Which rides are open in Panfilov Park. Some were taken down in 2026."];

Object.assign(INFO.karakol, {
  first: [
    "Yes. You can see the town in a day on foot, and a minibus is 20 som.",
    "First time on skis: an instructor told 24.kg that you can learn to brake, turn and get down a practice slope in one day. The ski base has instructors and hire for children too.",
    "Alone as a woman: a guide from December 2026 says most report friendly treatment. It says to stay off the dark side streets after 22:00 and to watch out for stray dogs.",
    "The main sights have little information in English, so a local guide helps." ],
  see: [
    { name: "Dungan mosque", cost: "20 to 50 som", text: "Built of wood. Women cover arms, legs and head to go in, and you can borrow a coat with a hood. Bring 50 som in cash.", hours: "Every day, 8:00 to 18:00", by: "Destination Karakol, August 2025", link: "https://destinationkarakol.com/what-to-do/attractions-museums/" },
    { name: "Holy Trinity, the wooden church", cost: "Free", text: "Women cover their head. There are scarves at the door.", hours: "8:00 to 18:00, Sundays to 17:00", by: "Matt's Next Steps, March 2026", link: "https://mattsnextsteps.com/what-to-do-in-karakol-kyrgyzstan-complete-guide/" },
    { name: "Sunday animal market", cost: "Free", text: "Farmers sell sheep, horses and cows. Come early, because it's nearly over by 10:00. Take minibus 101.", hours: "Sundays from 7:00", by: "Destination Karakol, June 2025", link: "https://destinationkarakol.com/what-to-do/markets-souvenirs/" },
    { name: "A day of skiing", cost: "1,800 to 2,300 som", text: "The day pass at the Karakol ski base. The highest price is from 26 December to 12 January. Children up to 12 pay 1,400. Skis are 900 som a day, or 1,500 for new ones, and you need your passport.", hours: "9:00 to 16:00, 18 November to 31 March", by: "Karakol ski base, winter 2026/27", link: "https://karakol-ski.kg/price" },
    { name: "Dinner with a Dungan family", cost: "From 1,600 som", text: "Eight dishes in the village of Yrdyk. They want four people, and try to find others if you're alone. A car there is 1,000 som.", by: "Destination Karakol, April 2025", link: "https://destinationkarakol.com/tours/cultural-tours/dungan-village-family-dinner/" },
    { name: "Dungan cooking class", cost: "From 1,600 som", text: "Three hours. They ask for at least three people.", by: "Destination Karakol, June 2025", link: "https://destinationkarakol.com/tours/cultural-tours/dungan-cooking-class/" },
    { name: "Przhevalsky museum", cost: "From 100 som", text: "About a Russian explorer, 15 minutes outside town. Count about an hour and a half with the park.", hours: "Every day, 9:00 to 17:00", by: "Destination Karakol, August 2025", link: "https://destinationkarakol.com/what-to-do/attractions-museums/" },
    { name: "Hot pools in Ak-Suu", cost: "400 som an hour", text: "Indoor and outdoor pools, 25 minutes from town. A towel is 50 som.", hours: "Every day, 9:00 to 23:00", by: "Arashan Transfer, October 2026", link: "https://arashantransfer.com/guide/karakol-hot-springs/" },
    { name: "Town history museum", text: "It opened again in August 2026 after a full repair. We found no new price or hours.", by: "24.kg, August 2026", link: "https://24.kg/en/article/386232" } ],
  money: { trips: [
    { how: "Three days, two nights, on your own", parts: [["Minibus from Bishkek and back", "1,000 to 1,200 som"], ["Two nights in a simple guesthouse", "4,000 som"], ["Four meals in local cafés", "800 to 1,600 som"], ["Mosque and Przhevalsky museum", "150 som"]], all: "About 6,000 to 7,000 som, or $68 to $80" },
    { how: "One day of skiing on top", parts: [["Day pass and card", "2,100 to 2,600 som"], ["Skis and boots", "900 som"], ["Shuttle there and back", "1,500 som"]], all: "4,500 to 5,000 som, or $52 to $57" } ], note: `Added up by us from the prices on this page. ${RATE} The shuttle leaves the Kantis hire shop at 8:45 and needs three people.` },
  sleep: [
    { name: "Elita Guesthouse", cost: "2,000 som alone, 4,000 for two", text: "Simple rooms not far from the centre, with a kitchen you can use.", on: NODATE, by: "Nomad's Land", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/places-to-stay/guest-house/elita-guesthouse" },
    { name: "Riverside", cost: "From 2,000 som each", text: "A small family hotel. Breakfast is included, and they can take you to the ski base. 170 Shapak Batyr.", by: "Aviasales, December 2026", link: "https://www.aviasales.kz/demalys/article/gornolyzhnyj-kurort-karakol" },
    { name: "Hills Hotel", cost: "From 4,500 som each", text: "In town, 15 minutes from the ski base, with a sauna.", by: "Aviasales, December 2026", link: "https://www.aviasales.kz/demalys/article/gornolyzhnyj-kurort-karakol" },
    { name: "Matsunoki Hotel", cost: "From 5,250 som each", text: "One of the best places in town, says Caravanistan. 44 Koenkozov.", by: "Aviasales, December 2026", link: "https://www.aviasales.kz/demalys/article/gornolyzhnyj-kurort-karakol" },
    { name: "A room at the ski base", cost: "From 5,000 som for two", text: "The cheapest double room, outside the New Year weeks. Food and lifts aren't included.", by: "Karakol ski base, winter 2026/27", link: "https://karakol-ski.kg/price" } ],
  eat: [
    { name: "Ashlan-fu at Saida", cost: "90 som a bowl", text: "Cold, spicy noodles. With potato bread and a drink it was 170 som. Cash only.", hours: "8:00 to 19:30, closed on Mondays", by: "Megan Starr, November 2026", link: "https://www.meganstarr.com/?p=96089" },
    { name: "A normal meal in a café", cost: "200 to 400 som", text: "Most places make lagman without meat if you ask.", by: "Matt's Next Steps, March 2026", link: "https://mattsnextsteps.com/what-to-do-in-karakol-kyrgyzstan-complete-guide/" },
    { name: "Komuz", text: "Beshbarmak, plov and grilled meat, with live Kyrgyz music. We found no prices.", by: "Aviasales, December 2026", link: "https://www.aviasales.kz/demalys/article/gornolyzhnyj-kurort-karakol" },
    { name: "Karakolka", text: "A café by the river, known for its trout. We found no prices.", by: "Aviasales, December 2026", link: "https://www.aviasales.kz/demalys/article/gornolyzhnyj-kurort-karakol" } ],
});
INFO.karakol.unknown = ["The official bus fare. The last one we found was 450 som, from April 2024. Travelers pay more now.", "If the flight and the GoBus night bus run in January 2027. We found no timetable for either.", "What the town history museum costs since it opened again, and if the zoo is open. It was closed for repairs in 2025."];

Object.assign(INFO.arashan, {
  first: [
    "By 4x4, yes. It's about two hours on a bumpy track, so bring tablets if you get carsick. Then there's an easy walk of 45 minutes around the houses.",
    "On foot, yes, if you're reasonably fit. It's 15 to 17 km up, 5 to 6 hours for most people. You don't need a guide, because it's one track along the river.",
    "Don't walk up and down in one day. That's 25 to 30 km. Sleep there, or ride one way.",
    "First time on a horse: say so. You get a calm one, and usually somebody leads it. Children can often ride with an adult.",
    "Children under 12 go with an adult and pay the same for the 4x4. The pools are too hot for small children to stay in for long.",
    "There's no doctor and no pharmacy. The nearest help is in Karakol, two hours down." ],
  see: [
    { name: "A bath in the hot spring", cost: "200 to 300 som", text: "You get a wooden hut with a pool and close the door. If you sleep at that guesthouse, it's often included. The water is about 35 to 41°C. Bring a swimsuit.", on: NODATE, by: "Arashan Transfer", link: "https://arashantransfer.com/hot-springs/" },
    { name: "The free pools by the river", cost: "Free", text: "Swallow's Nest and Frog Princess. There's no sign, so ask on the way.", by: "Arashan Transfer", on: NODATE, link: "https://arashantransfer.com/free-hot-springs/" },
    { name: "A short walk", cost: "Free", text: "A flat loop of 2.8 km around the houses and past the river. It takes about 45 minutes.", on: NODATE, by: "Arashan Transfer", link: "https://arashantransfer.com/valley-walks/" },
    { name: "A horse for a day", cost: "3,000 som", text: "At Eco Yurt Camp. A guide is another 3,000 som. For an hour there's no fixed price, so agree before you get on.", by: "AdventuresKG, February 2026", link: "https://adventureskg.com/eco-yurt-camp-altyn-arashan/" },
    { name: "Up to Ala-Kul", text: "17 km and 1,400 m up to the pass. It doesn't fit in a day trip. In winter it's avalanche ground.", hours: "July to September", by: "Arashan Transfer", link: "https://arashantransfer.com/valley-walks/" } ],
  money: { trips: [
    { how: "A day trip by 4x4 from Karakol", parts: [["Seat there and back", "3,750 som"], ["Entry fee", "220 to 300 som"], ["Bath", "250 som"], ["Lunch", "700 som"]], all: "About 5,000 som, or $57" },
    { how: "Walk up, sleep there, walk down", parts: [["Minibus to Ak-Suu and back", "60 to 100 som"], ["Entry fee", "220 to 300 som"], ["Bed in a shared yurt", "2,500 to 3,350 som"], ["Lunch and dinner", "1,550 som"], ["Bath", "250 som"]], all: "About 4,600 to 5,600 som, or $53 to $64" } ], note: `For one person, added up by us from the prices on this page. ${RATE} You also have to get to Karakol: 1,000 to 1,200 som by minibus, there and back.` },
  sleep: [
    { name: "Eco Yurt Camp", cost: "3,350 som with breakfast", text: "The camp says it's open all year. Others say the yurt camps close for the winter, so ask first.", by: "AdventuresKG, February 2026", link: "https://adventureskg.com/eco-yurt-camp-altyn-arashan/" },
    { name: "Ala-Kol guesthouse and yurts", cost: "2,500 som a shared bed, 7,000 for two", text: "Less than 1 km from the springs. The page doesn't say if meals are included.", on: NODATE, by: "Nomad's Land", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/places-to-stay/guest-house/ala-kol-guesthouse-and-yurts" },
    { name: "Elza", cost: "2,500 som in a shared yurt, 8,000 for two", text: "Ten yurts and a guesthouse. The page doesn't say if meals are included.", on: NODATE, by: "Nomad's Land", link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/places-to-stay/yurt/yurt-camp-elza-altyn-arashan" },
    { name: "Kyrgyz Life yurt camp", cost: "3,100 som, 6,200 with three meals", text: "In the valley at 2,500 m. You can book it online before you go.", hours: "1 April to 15 October", by: "Kyrgyz Life", on: NODATE, link: "https://kyrgyzlife.com/yurt-camps/" } ],
  eat: [
    { name: "Meals at Eco Yurt Camp", cost: "Lunch 700, dinner 850 som", text: "Breakfast comes with the bed.", by: "AdventuresKG, February 2026", link: "https://adventureskg.com/eco-yurt-camp-altyn-arashan/" },
    { name: "Meals at Kyrgyz Life", cost: "Lunch or dinner 1,200 som", text: "Soup, lagman or a stew called dymdama. They can cook without meat.", on: NODATE, by: "Kyrgyz Life", link: "https://kyrgyzlife.com/yurt-camps/" },
    { name: "Bring your own lunch", text: "On a day trip you can't be sure of a meal, because the guesthouses cook for the people who sleep there. Don't count on a shop either.", on: NODATE, by: "Arashan Transfer", link: "https://arashantransfer.com/valley/" } ],
});
INFO.arashan.ways.find(w => w.how === "A whole 4x4").text = "Prices are far apart, see below. Ask if it's one way or return, and agree before you leave.";
INFO.arashan.ways.find(w => w.how === "A whole 4x4").cost = "4,000 to 25,000 som"; INFO.arashan.ways.find(w => w.how === "A whole 4x4").on = "for up to four people, 2026";
INFO.arashan.differ.push({ part: "ways", about: "What does a whole 4x4 cost?", says: [ { text: "4,000 to 6,000 som there and back, says a traveler.", by: "Matt's Next Steps, March 2026", link: "https://mattsnextsteps.com/what-to-do-in-karakol-kyrgyzstan-complete-guide/" }, { text: "25,000 som for four people, 31,000 for eight.", by: "Arashan Transfer, October 2026", link: "https://arashantransfer.com/guide/altyn-arashan-guesthouses/" } ], so: "Ask at two or three places in Karakol before you say yes. A seat in a shared car is the safest price." });
INFO.arashan.unknown = ["The official entry fee. We found 220 som and 300 som, but no official page.", "Which guesthouses are open this winter. Some are, with a wood stove, so call before you go up.", "A fixed price for an hour on a horse. There isn't one."];
Object.assign(INFO.arashan.take.find(t => t.who === "AdventuresKG"), { what: "Beds, meals and horses at Eco Yurt Camp, which says it's open all year.", price: "Bed and breakfast 3,350 som, a horse 3,000 som a day", on: "February 2026" });

Object.assign(INFO["song-kul"], {
  first: [
    "By car, yes. You don't have to ride at all. You can go up in a 4x4, sleep in a yurt and try a horse for an hour from the camp.",
    "On a horse for three days, also yes. You don't have to know how to ride, but it's 4 to 6 hours a day. Few guides bring a helmet, so ask before you pay.",
    "Children: one company takes them on the trek from about 8 years. Another guide says 10 for a ride with a night away. One guide says not to sleep above 3,000 m with children under five, and the lake is at 3,016 m.",
    "Sleep one night in Kochkor first, at 1,800 m. Headache, nausea and dizziness come from the height. If it gets worse, go down.",
    "Alone: CBT can often put you in a group that's leaving, and that's cheaper. Shared yurts can be mixed, so ask before you book." ],
  see: [
    { name: "A horse for an hour", cost: "800 to 1,200 som", text: "The horseman who rides with you costs about the same again. Up to a viewpoint takes about five hours.", by: "Kyrgyzstan Horse Riding, December 2026", link: "https://kyrgyzstanhorseriding.com/song-kul/" },
    { name: "The shore by Batai-Aral", cost: "Free", text: "Wet ground in the north-west where many water birds nest. Part of it has a fence, to keep it quiet.", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" },
    { name: "Felt carpets in Kochkor", cost: "Free or a small tip", text: "You can watch them being made, on the way to the lake.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-kochkor/" } ],
  money: { trips: [
    { how: "Three days on your own, by car", parts: [["Minibus to Kochkor and back", "700 som"], ["A night in Kochkor with meals", "870 to 1,570 som"], ["Seat in a shared 4x4, up and down", "1,740 to 2,600 som"], ["A yurt with dinner and breakfast", "1,500 to 2,250 som"], ["One hour on a horse, with the horseman", "1,600 to 2,400 som"]], all: "About 6,400 to 9,500 som, or $74 to $109" },
    { how: "Three days on a horse with a company", parts: [["Minibus to Kyzart and back", "800 som"], ["The ride, if you're four", "$340 each"], ["The ride, if you're two", "$440 each"], ["The ride, if you're alone", "$680"]], all: "About $350 to $690 each" } ], note: `Added up by us from the prices on this page. ${RATE} The shared 4x4 is for four people in the car. Lunches on your own aren't in it.` },
  sleep: [
    { name: "A yurt with a local family", cost: "1,500 to 2,250 som", text: "With dinner and breakfast. The toilet is a small hut outside, and most simple camps have no shower. The local tourism office, CBT, can book one.", hours: "July and August, some from June to mid-September", by: "Central Asia Guide, December 2026", link: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" },
    { name: "A yurt with all meals", cost: "2,000 to 3,000 som", text: "In a simple camp. A yurt for just the two of you starts at about $60.", by: "Kyrgyzstan Horse Riding, December 2026", link: "https://kyrgyzstanhorseriding.com/yurt-stay/" },
    { name: "Ak-Sai camp", cost: "$100 alone with breakfast", text: "A bigger camp with showers and Wi-Fi. When two share it's $65, but the page doesn't say if that's each, so ask.", hours: "June to September", by: "Ak-Sai", on: NODATE, link: "https://ak-sai.com/camps/yurt-camps/son-kul-yurt-camp/" },
    { name: "A guesthouse in Kochkor", cost: "$10 to $18", text: "For the first night. That's with dinner and breakfast.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-kochkor/" } ],
  eat: [
    { name: "At your camp", text: "You eat where you sleep. It's eggs or porridge for breakfast, stew for lunch, and soup and plov for dinner. If you don't eat meat, say so before you come.", by: "Passport Nomads, November 2026", link: "https://passportnomads.com/song-kul-kyrgyzstan/" },
    { name: "Lunch or dinner at Ak-Sai", cost: "$25", text: "You can eat here without sleeping here.", hours: "June to September", by: "Ak-Sai", on: NODATE, link: "https://ak-sai.com/camps/yurt-camps/son-kul-yurt-camp/" },
    { name: "A café in Kochkor", cost: "$2 to $4 a meal", text: "Eat here before you go up. There's no shop at the lake.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-kochkor/" } ],
});
INFO["song-kul"].differ.push({ part: "ways", about: "What does the 4x4 from Kochkor cost?", says: [ { text: "2,500 to 3,500 som for the car.", by: "Kyrgyzstan Horse Riding, December 2026", link: "https://kyrgyzstanhorseriding.com/yurt-stay/" }, { text: "About 5,200 som for the car.", by: "Visit Kyrgyzstan, July 2026", link: "https://visitkyrgyzstan.org/where-to-stay-song-kul/" }, { text: "$80 to $120 for the car, one way.", by: "Take Your Backpack, December 2026", link: "https://www.takeyourbackpack.com/backpacking-in-kyrgyzstan/visit-kochkor/" } ], so: "Ask CBT in Kochkor, and ask if the price is one way." });
INFO["song-kul"].know = INFO["song-kul"].know.map(k => k.startsWith("There's no phone signal") ? "Most guides say there's no phone signal, and there's very little electricity. Bring a power bank, and tell people at home that you'll be offline." : k.startsWith("Stay on the tracks") ? "Stay on the tracks. The fine for driving on the grass goes up to 20,000 som, and 12 drivers were fined in July 2026." : k);

Object.assign(INFO["issyk-kul"], {
  first: [
    "Yes. The minibus takes you there, and there's nothing hard about it.",
    "With children, take the north shore. The city beach in Cholpon-Ata and the one in Tamchy are sandy and get deep slowly. Tamchy is quieter.",
    "Swim in the morning. The wind comes up in the afternoon, and only the big resorts have lifeguards. Don't leave children alone by the water.",
    "If you don't walk much, the first waterfall in Barskoon is 15 to 20 minutes from the start, and it's an easy path." ],
  see: [
    { name: "Rukh Ordo", cost: "500 som", text: "A park by the lake in Cholpon-Ata about the world's religions. A local guide says 500 to 1,000 som, so ask at the door.", hours: "9:00 to 19:00, in winter to 17:00", by: "Eurasia Travel", on: NODATE, link: "https://eurasia.travel/kyrgyzstan/museums/rukh-ordo/" },
    { name: "Old drawings on the rocks", cost: "80 to 200 som", text: "An open field in Cholpon-Ata with thousands of stones. There's no shade, so go before 11:00.", hours: "Every day, 8:00 to 20:00", by: "Eurasia Travel", on: NODATE, link: "https://eurasia.travel/kyrgyzstan/museums/petroglyph-museum-cholpon-ata/" },
    { name: "Fairytale Canyon", cost: "About 50 som", text: "Red and yellow clay hills on the south shore. You need one to two hours. Bring cash and water, because there's no shop or toilet.", by: "This is Kyrgyzstan, September 2026", link: "https://thisis-kyrgyzstan.com/guides/skazka-canyon-guide" },
    { name: "Barskoon waterfalls", cost: "Free", text: "The second one is another 45 to 60 minutes up, and steeper. A horse there is 1,000 to 1,500 som.", by: "Asia Mix Travel, 2026", link: "https://asiamixtravel.com/blog/barskoon-gorge" },
    { name: "An eagle show", cost: "2,000 to 5,000 som each", text: "In Bokonbayevo, one to two hours. Ask first if they use a live animal.", by: "Dook International, November 2026", link: "https://www.dookinternational.com/blog/eagle-hunting-kyrgyzstan-issyk-kul/" },
    { name: "Hot pools in Kara-Oy", cost: "400 som for an hour", text: "Seven pools at Ak-Bermet, 37 to 44°C, a few kilometres from Cholpon-Ata. Children under 6 are free.", hours: "Open all year", by: "Meiman, December 2026", link: "https://meiman.kg/en/journal/hot-springs-kyrgyzstan--28" },
    { name: "A boat trip", cost: "From 900 som each", text: "From the beach in Bosteri. A boat of your own starts at 8,000 som.", by: "Stay Issyk-Kul", on: NODATE, link: "https://stayissykkul.com/issyk-kul-north-shore/bosteri/" },
    { name: "A horse in Cholpon-Ata", cost: "500 to 1,200 som an hour", text: "Someone stays next to you, so you don't have to know how to ride.", by: "Visit Cholpon-Ata", on: NODATE, link: "https://visitcholponata.com/" },
    { name: "The salt lake, Tuz-Kol", cost: "100 som each, 150 for the car", text: "So salty that you float. The road there is bad.", by: "Too.kg", on: NODATE, link: "https://too.kg/en/salt-lake-tuz-kol/" } ],
  money: { trips: [
    { how: "Two nights in Cholpon-Ata on your own", parts: [["Minibus from Bishkek and back", "800 to 1,200 som"], ["Two nights with breakfast", "from 3,000 som"], ["Four meals in cafés", "1,600 to 2,800 som"], ["Rukh Ordo", "500 som"], ["The rock drawings", "80 to 200 som"]], all: "About 6,000 to 7,700 som, or $69 to $89" },
    { how: "One long day with a group from Bishkek", parts: [["Tour to Fairytale Canyon and a beach", "2,300 som"], ["Lunch in a café", "400 to 700 som"]], all: "About 2,700 to 3,000 som, or $31 to $34" } ], note: `For one person, added up by us from the prices on this page and on Meiman, a booking site. ${RATE} The city beach is free.` },
  sleep: [
    { name: "A bed with breakfast on the north shore", cost: "From 1,500 som each", text: "In Cholpon-Ata or Bosteri in summer 2026. A simple bed without breakfast started at 500 to 600 som.", by: "Economist.kg, September 2026", link: "https://economist.kg/exclusive/2026/09/01/vik-2026-poezdka-iz-bishkeka/" },
    { name: "Bel-Tam yurt camp", cost: "2,500 som a bed, 6,000 for two", text: "On the beach near Tong on the south shore. Children up to 6 are free, and up to 12 they pay half.", hours: "Open all year", by: "Nomad's Land", on: NODATE, link: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/places-to-stay/yurt/bel-tam-yurt-camp" },
    { name: "Goluboy Issyk-Kul", cost: "From 3,000 som for two", text: "An older health resort in Cholpon-Ata. The price is from July to 9 September 2026.", by: "Economist.kg, July 2026", link: "https://economist.kg/society/2026/07/14/stoimost-otdyha-issyk-kul-iyul-2026/" },
    { name: "A guesthouse in Bokonbayevo", cost: "From 1,200 som", text: "Kyrgyz Horizons, in the village with the eagle hunters.", by: "Meiman, January 2027", link: "https://meiman.kg/en/kyrgyzstan/issyk-kul/bokonbaevo" },
    { name: "Feel Nomad yurt camp", cost: "6,000 to 6,500 som for two", text: "Near Tong. One person pays 3,500 to 4,000. Lunch and dinner are 1,000 som each.", hours: "25 March to 30 October", by: "Feel Nomad", on: NODATE, link: "https://feelnomad.com/yurt-camp/" },
    { name: "Baytur Resort", cost: "$158 to $198 for two", text: "A bigger resort on the north shore, price from July 2026.", by: "Economist.kg, July 2026", link: "https://economist.kg/society/2026/07/14/stoimost-otdyha-issyk-kul-iyul-2026/" } ],
  eat: [
    { name: "Lagmankhana, Cholpon-Ata", cost: "Lagman 200 to 350 som", text: "Long noodles with meat, next to Rukh Ordo.", by: "Visit Cholpon-Ata", on: NODATE, link: "https://visitcholponata.com/" },
    { name: "Shashlik Park, Cholpon-Ata", cost: "350 to 600 som", text: "Meat grilled on a stick.", by: "Visit Cholpon-Ata", on: NODATE, link: "https://visitcholponata.com/" },
    { name: "Trout from the lake", cost: "About 1,400 som a kilo", text: "Ask for forel, fried or smoked. Don't buy it by the road from people without a fridge.", by: "Stay Issyk-Kul", on: NODATE, link: "https://stayissykkul.com/issyk-kul-north-shore/bosteri/" },
    { name: "Dinner in a guesthouse in Tamchy", cost: "300 to 500 som", text: "Home-cooked.", by: "Stay Issyk-Kul", on: NODATE, link: "https://stayissykkul.com/issyk-kul-north-shore/tamchy/" },
    { name: "Uncle Misha, Bosteri", cost: "About 250 som", text: "Also cooks without meat.", by: "Stay Issyk-Kul", on: NODATE, link: "https://stayissykkul.com/issyk-kul-north-shore/bosteri/" } ],
});
INFO["issyk-kul"].know.push("You're allowed to walk to the shore, also past the resorts. The president's envoy in the region said so again in July 2025.", "Bring cash for the south shore. Guesthouses, yurt camps and village cafés there don't take cards.", "Most hotels on the north shore close from October to April. A few health resorts stay open.");
INFO["issyk-kul"].sources.push({ by: "Economist.kg", link: "https://economist.kg/society/2025/07/17/polpried-priezidienta-na-issyk-kulie-otdykhaiushchii-nie-prosto-kliient-on-khoziain-etoi-ziemli/", for: "Walking to the shore, July 2025" }, { by: "Asia Mix Travel", link: "https://asiamixtravel.com/blog/issyk-kul-lake", for: "Meals in cafés and hotels in winter, April 2026" }, { by: "Meiman", link: "https://meiman.kg/en/journal/kyrgyzstan-travel-costs--27", for: "The day tour, December 2026" });
INFO["issyk-kul"].unknown = ["The train's dates for 2027.", "Exactly which hotels are open this winter. We found no official list, so call before you go."];

INFO.bishkek.differ.push({ part: "ways", about: "What does a taxi across the city cost?", says: [ { text: "300 to 600 som for up to 10 km.", by: "Reporter.kg, October 2026", link: "https://reporter.kg/ru/transport-bishkeka-na-chem-segodnya-mozhno-ezdit-v-stolitse-kyrgyzstana/" }, { text: "100 to 250 som.", by: "Kyrgyzstan Guides, 2026", link: "https://kyrgyzstanguides.com/things-to-do-in-bishkek/" } ], so: "The app shows the price before you order." });
