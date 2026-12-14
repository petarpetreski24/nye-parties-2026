/*
 * NYE 2026 day parties around Silbo (Debar Maalo, Skopje).
 *
 * HOW TO EDIT
 *  - status: "confirmed" (has a 31 Dec event) or "tba" (placeholder, nothing announced yet).
 *    To confirm a TBA place, switch status to "confirmed" and fill in the fields.
 *  - lat / lon: where the pin goes. Copy them from Google Maps (right-click the place,
 *    the first line is "lat, lon"). Coordinates here were checked on Google Maps / OpenStreetMap
 *    in December 2026.
 *  - distance: straight-line metres from Silbo. walk: minutes on foot (about 62 m a minute).
 *  - Leave a text field as "" when it is unknown; the page hides empty fields.
 *  - Add a new place by copying any block below.
 */
window.HOME = {
  name: "Silbo",
  area: "Debar Maalo",
  lat: 42.00011, lon: 21.41743, // Pekarnica Silbo, Majakovski 2
  note: "Starting point. Every distance and walk time is measured from here."
};

window.PARTIES = [
  {
    name: "Kino Karposh", area: "Debar Maalo", distance: 110, walk: 2, lat: 42.00115, lon: 21.41754, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "",
    notes: "Placeholder: no 31 Dec event confirmed. Taking (pre-)New Year party bookings on 070 361 232",
    source: "https://www.instagram.com/kinokarpos.bar/"
  },
  {
    name: "Che", area: "Kapishtec / Debar Maalo", distance: 115, walk: 2, lat: 41.99912, lon: 21.41723, status: "confirmed",
    starts: "Daytime, hour TBA", ends: "", performers: "Dr. Brick, Janko Petel Javashe", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "",
    notes: "Starts easy, breaks, picks up in the evening. happens.mk lists 20:30",
    source: "https://www.instagram.com/p/DgfTRWtgM5d/"
  },
  {
    name: "Cresha Bar", area: "Bunjakovec", distance: 194, walk: 3, lat: 41.99868, lon: 21.41880, status: "confirmed",
    starts: "10:00", ends: "", performers: "DJ Pejchi", music: "DJ party",
    price: "", priceDetails: "Not listed", reservations: "075 490 825", notes: "",
    source: "https://happens.mk/en/nastan/ig-d4902c64d333"
  },
  {
    name: "Casa Bar", area: "Debar Maalo", distance: 201, walk: 3, lat: 42.00086, lon: 21.41961, status: "confirmed",
    starts: "21:00", ends: "", performers: "None announced", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "",
    notes: "Unconfirmed: the Instagram post shows no programme",
    source: "https://www.instagram.com/p/Dg5lbjStLfX/"
  },
  {
    name: "Kafanche", area: "Debar Maalo", distance: 790, walk: 13, lat: 42.00073, lon: 21.42684, status: "confirmed",
    starts: "14:30", ends: "20:00", performers: "None announced", music: "Not stated",
    price: "1700", priceDetails: "Holiday menu", reservations: "",
    notes: "KafanChe is at Bul. Ilinden 38a, about 790 m from Silbo (the original list said 309 m)",
    source: "https://www.instagram.com/p/DgPhf5vEXcD/"
  },
  {
    name: "Lobby", area: "Debar Maalo", distance: 310, walk: 5, lat: 42.00283, lon: 21.41814, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed. Instagram needs login",
    source: "https://www.instagram.com/lobby.mk/"
  },
  {
    name: "Gluvo Kuche", area: "Debar Maalo", distance: 317, walk: 5, lat: 42.00049, lon: 21.42120, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed. No recent posts seen",
    source: "https://www.instagram.com/gluvokuche/"
  },
  {
    name: "Chillin'", area: "Debar Maalo", distance: 361, walk: 6, lat: 42.00337, lon: 21.41644, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed. Instagram needs login",
    source: "https://www.instagram.com/chillinmk/"
  },
  {
    name: "Bafo", area: "Debar Maalo", distance: 390, walk: 6, lat: 42.00139, lon: 21.42180, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed",
    source: "https://www.instagram.com/bafo.bar/"
  },
  {
    name: "Konak", area: "Bunjakovec", distance: 395, walk: 6, lat: 41.99701, lon: 21.41500, status: "confirmed",
    starts: "12:00", ends: "", performers: "Deni, Rizinski", music: "DJ / selector",
    price: "", priceDetails: "Not listed", reservations: "",
    notes: "Rizinski is also listed at Kultura from noon",
    source: "https://happens.mk/en/nastan/ig-a6bf86afd6f4"
  },
  {
    name: "Van Gogh", area: "Debar Maalo", distance: 425, walk: 7, lat: 42.00228, lon: 21.42178, status: "confirmed",
    starts: "13:30", ends: "18:00", performers: "Day Off", music: "Live band, likely rock",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://www.instagram.com/vangogh.bar/"
  },
  {
    name: "Fela", area: "Debar Maalo", distance: 435, walk: 7, lat: 42.00227, lon: 21.42194, // really at 21.42179, nudged 12 m so it does not hide Van Gogh
    status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed",
    source: "https://www.instagram.com/fela_bar/"
  },
  {
    name: "Sindikat", area: "Debar Maalo", distance: 440, walk: 7, lat: 42.00135, lon: 21.42241, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed",
    source: "https://www.instagram.com/kafebarsindikat/"
  },
  {
    name: "El Cabrón", area: "Karposh 1", distance: 448, walk: 7, lat: 42.00364, lon: 21.41482, status: "confirmed",
    starts: "13:00", ends: "", performers: "Flat Tire", music: "Live band",
    price: "6000 MKD per table", priceDetails: "", reservations: "077 611 502", notes: "",
    source: "https://happens.mk/en/nastan/ig-f1c4a8fbf8a5"
  },
  {
    name: "Radiobar", area: "Centar", distance: 500, walk: 8, lat: 42.00023, lon: 21.42345, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed",
    source: "https://www.instagram.com/radiobarskopje/"
  },
  {
    name: "Kultura", area: "Debar Maalo", distance: 611, walk: 10, lat: 42.00496, lon: 21.41398, status: "confirmed",
    starts: "12:00", ends: "20:00",
    performers: "Rizinski 12:00-14:30, Mario & Luka 14:30-18:00, Marko 18:00-20:00", music: "DJ / selector",
    price: "", priceDetails: "Not listed", reservations: "072 207 744", notes: "Limited reservations",
    source: "https://www.instagram.com/kultura160/"
  },
  {
    name: "Brooklynski", area: "Debar Maalo", distance: 640, walk: 10, lat: 42.00016, lon: 21.42526, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed",
    source: "https://www.instagram.com/brooklynskijazzbistro/"
  },
  {
    name: "Intermezzo Music Bar", area: "Kapishtec", distance: 655, walk: 11, lat: 41.99474, lon: 21.41407, status: "confirmed",
    starts: "11:00", ends: "", performers: "Nikifor, Mickey Dastinz, Masaka, Marko Logout Band, Marija Mikić",
    music: "DJs and live", price: "4000", priceDetails: "2000 entry + 2000 voucher", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-558ad2458997"
  },
  {
    name: "Crash Bar", area: "Centar", distance: 804, walk: 13, lat: 42.00075, lon: 21.42710, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed. No posts visible on Instagram",
    source: "https://www.instagram.com/crashbar.mk/"
  },
  {
    name: "Ria's Restaurant & Bar", area: "Karposh 1", distance: 806, walk: 13, lat: 42.00711, lon: 21.41391, status: "confirmed",
    starts: "12:00", ends: "", performers: "DJ Martin, Filip Pesevski, DJ Fico, live band", music: "DJs and live",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-c4c93ab52def"
  },
  {
    name: "La Fé", area: "Centar", distance: 823, walk: 13, lat: 41.99494, lon: 21.42457, status: "confirmed",
    starts: "12:00", ends: "", performers: "Acoustic Division", music: "Likely acoustic",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-1e684a8c71ea"
  },
  {
    name: "Franz", area: "Centar", distance: 865, walk: 14, lat: 41.99848, lon: 21.42768, status: "confirmed",
    starts: "21:00", ends: "", performers: "Soul Case, Andrej Savic, LuiG", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "",
    notes: "Time is from happens.mk, likely not a day party",
    source: "https://www.instagram.com/p/DgZm63NgPBC/"
  },
  {
    name: "Park", area: "Kej 13 Noemvri", distance: 952, walk: 15, lat: 42.00359, lon: 21.42798, status: "confirmed",
    starts: "12:00", ends: "", performers: "Duper, Slatkaristika", music: "Macedonian",
    price: "1200", priceDetails: "Ticket on kupikarta.com", reservations: "075 507 455", notes: "",
    source: "https://kupikarta.com/event-details.nspx?eventid=5838"
  },
  {
    name: "StreetPub", area: "Centar", distance: 970, walk: 16, lat: 41.99674, lon: 21.42824, status: "confirmed",
    starts: "12:00", ends: "", performers: "Live Wire", music: "Live",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en"
  },
  {
    name: "Centar Bar", area: "Centar", distance: 1106, walk: 18, lat: 41.99476, lon: 21.42904, status: "confirmed",
    starts: "12:00", ends: "", performers: "Nenad Vrzalski & His 90 Strings", music: "Live",
    price: "", priceDetails: "Not listed", reservations: "070 390 300", notes: "",
    source: "https://happens.mk/en/nastan/ig-64086a4dd353"
  },
  {
    name: "Roosty", area: "Taftalidze", distance: 1160, walk: 19, lat: 42.00157, lon: 21.40352, status: "confirmed",
    starts: "13:00", ends: "", performers: "Audioskopie", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "", notes: "Distance is approximate",
    source: "https://happens.mk/en/nastan/ig-187a6735d9f5"
  },
  {
    name: "Marriott Hotel", area: "Centar", distance: 1164, walk: 19, lat: 41.99612, lon: 21.43048, status: "confirmed",
    starts: "12:00", ends: "", performers: "Not found", music: "Not stated",
    price: "", priceDetails: "Not found", reservations: "", notes: "",
    source: "https://happens.mk/en"
  },
  {
    name: "Three", area: "Centar", distance: 1233, walk: 20, lat: 41.99067, lon: 21.42529, status: "confirmed",
    starts: "14:00", ends: "", performers: "Stojanovich, Maci, Dzale, Andrea Kovacheva", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "", notes: "23+ only",
    source: "https://happens.mk/en/nastan/ig-a9d58551cb26"
  },
  {
    name: "Public Room", area: "Centar", distance: 1331, walk: 22, lat: 41.98990, lon: 21.42596, status: "confirmed",
    starts: "12:00", ends: "18:00", performers: "Cafe De Anatolia", music: "Organic / Afro house",
    price: "700", priceDetails: "Tickets on tix.mk", reservations: "", notes: "May run past 18:00",
    source: "https://tix.mk/event/501/cafe-de-anatolia-novogodisna-denska-zabava?lang=mk"
  },
  {
    name: "Cuban Cocktail Bar", area: "Centar", distance: 1498, walk: 24, lat: 41.99548, lon: 21.43438, status: "confirmed",
    starts: "13:00", ends: "", performers: "Brass Brothers", music: "Likely brass band",
    price: "800", priceDetails: "Only 250 tickets", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-e4689b161059"
  },
  {
    name: "Pivnica Star Grad", area: "Old Bazaar", distance: 1505, walk: 24, lat: 42.00032, lon: 21.43563, status: "confirmed",
    starts: "12:00", ends: "", performers: "DJ Stefan", music: "DJ",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en"
  },
  {
    name: "T Arena", area: "Karposh 3", distance: 1525, walk: 25, lat: 42.00953, lon: 21.40402, status: "confirmed",
    starts: "15:00", ends: "", performers: "Many DJs", music: "Techno / house",
    price: "", priceDetails: "Not found", reservations: "", notes: "14 hour event",
    source: "https://happens.mk/en/nastan/ig-94fab9cf0f8d"
  },
  {
    name: "Bonobo", area: "Centar", distance: 1555, walk: 25, lat: 41.98945, lon: 21.42963, status: "confirmed",
    starts: "13:00", ends: "", performers: "Not announced", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-54762acef8aa"
  },
  {
    name: "Kasha", area: "Karposh 3", distance: 1601, walk: 26, lat: 42.00370, lon: 21.39865, status: "confirmed",
    starts: "12:00", ends: "", performers: "Not found", music: "Not stated",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en"
  },
  {
    name: "Castello by Alikas", area: "Samoilova", distance: 1626, walk: 26, lat: 42.01266, lon: 21.42739, status: "confirmed",
    starts: "12:00", ends: "",
    performers: "DJ Babura J, then Ivana Karayan & Filip Karajanovski Passio Band", music: "Disco, Balkan",
    price: "400", priceDetails: "Tickets on mktickets.mk", reservations: "073 800 380 / 071 399 765", notes: "",
    source: "https://mktickets.mk/event/passio-band/"
  },
  {
    name: "Pogon Bar", area: "Kozle", distance: 1648, walk: 27, lat: 41.99636, lon: 21.39809, status: "confirmed",
    starts: "12:30", ends: "", performers: "Slavski inside, Pogon selection outside", music: "Selectors",
    price: "", priceDetails: "Not listed", reservations: "", notes: "Inside tables by DM, outside open to all",
    source: "https://happens.mk/en/nastan/ig-61e43eaabe5c"
  },
  {
    name: "JUUL Bar", area: "Taftalidze", distance: 1674, walk: 27, lat: 42.00252, lon: 21.39741, status: "confirmed",
    starts: "12:00", ends: "", performers: "DJ Gorjan, DJ Spirov, Mirjana Mitreva & Kolektiv Band",
    music: "DJs and live", price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-fd6668bc8374"
  },
  {
    name: "Paviljon 36", area: "Pajko Maalo", distance: 1837, walk: 30, lat: 41.99699, lon: 21.43925, status: "confirmed",
    starts: "13:00", ends: "", performers: "Emi & Ex Yu Trio", music: "Likely ex-Yu",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-14ef377ee2dc"
  },
  {
    name: "The Quorum Pub", area: "Madzhir Maalo", distance: 2297, walk: 37, lat: 41.99358, lon: 21.44379, status: "confirmed",
    starts: "14:00", ends: "", performers: "Not named", music: "Live",
    price: "", priceDetails: "Not listed", reservations: "", notes: "",
    source: "https://happens.mk/en/nastan/ig-1a5ba691c029"
  },
  {
    name: "Badu", area: "Vlae", distance: 3802, walk: 62, lat: 42.00716, lon: 21.37230, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "", notes: "Placeholder: no 31 Dec event confirmed. Not in Debar Maalo",
    source: "https://www.instagram.com/_badu_bar/"
  },
  {
    name: "Rock Bar Krug", area: "Aerodrom", distance: 4360, walk: 71, lat: 41.98475, lon: 21.46593, status: "tba",
    starts: "", ends: "", performers: "TBA", music: "TBA", price: "", priceDetails: "TBA",
    reservations: "",
    notes: "Placeholder: no 31 Dec event confirmed. Address found is TC Biser, not Debar Maalo",
    source: "https://www.instagram.com/rockbarkrug/"
  }
];
