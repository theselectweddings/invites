/* =====================================================================
   THE SELECT · WEDDING INVITATION — CONTENT FILE
   Bani & Navi · The Taj Corbett, Uttarakhand · 16–18 February 2027
   ---------------------------------------------------------------------
   This is the ONLY file that changes per wedding.
   • Keep the quotes "..." and the commas at line ends.
   • Leave a value "" (or a list []) to hide it.
   ===================================================================== */

window.WEDDING = {

  /* ---------- Look & feel ----------
     palette: "lotus" | "champagne" | "select" | "royal" | "rose" | "ocean" |
              "navyBlush" | "sageChampagne" | "dustyBlue" | "burgundyGold" | "terracotta" | "emerald" | "lavenderSage" | "mocha" |
              "butterBlue" | "blackWhite" | "peachCoral" | "mauveTaupe" | "forestRust" | "cherryBlush" | "champagnePearl"
     art.venue: a watercolour of the venue (wide image, about 3:1) in the images folder, e.g. "images/venue-art.jpg"
     art.florals: true shows the sage floral corners and side borders
     Each event gets a small drawn emblem chosen from its name (mandap, mehndi hand, haldi bowl, rings, dhol, cocktail, diya, dinner).
     To choose one yourself, add icon: "mandap" | "mehndi" | "haldi" | "rings" | "dhol" | "cocktail" | "diya" | "dinner" | "lotus" to the event.                                   */
  theme: { background: "#BEC7B6", accent: "#821D30", doorColor: "", pack: "hillside", palette: "", wax: "", sealImage: "images/seal.webp", iconColor: "theme", artColor: "theme" },   // background: the colour of the whole invite — "Ivory" | "Beige" | "Champagne" | "Blush" | "Pastel Pink" | "Peach" | "Lemon" | "Mint" | "Sage" | "Powder Blue" | "Lavender" | "Lilac" | "Dove Grey" | "Terracotta" | "Maroon" | "Wine" | "Plum" | "Emerald" | "Bottle Green" | "Teal" | "Royal Blue" | "Navy" | "Chocolate" | "Charcoal" | "Black" (text adapts automatically; "" = use the palette) · accent: optional colour code for headings, script names and buttons (e.g. "#821D30" wine); "" = matched to the background · doorColor: colour of the opening card, same names ("" = same as background, or handmade ivory) · pack: the design theme — "lotus" | "palace" | "beach" | "hillside" | "arabian" (sets the graphics, patterns, petals and a matching palette) · palette: leave "" to use the theme's own · sealImage: the gold seal with the couple's initials — always "images/seal.png", made with tools/make_seal.py (the seal design never changes, only the initials) · iconColor: event emblem colour — "ink", "theme", "gold", "sage", "rose" or a colour code
  art: { venue: "", florals: true, decor: "", events: true, doorPrint: "plain" },   // doorPrint: leave "" for the theme's own print, or "lotus" | "plain" | "sage" | "palace" | "beach" | "hillside" | "arabian" · decor: leave "" for the theme's growing border, or "sage" (florals: false = none) · pattern: false hides the faint background pattern

  /* true = shows the colour switcher (for The Select only). Set false before sharing with guests. */
  preview: false,

  /* ---------- The couple ---------- */
  couple: { first: "Bani", second: "Navi", monogram: "BN", hashtag: "" },

  blessing: "|| ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ||\nਨਾਨਕ ਸਤਿਗੁਰੂ ਤਿੰਨਾ ਮਿਲਾਇਆ ਜਿਨ੍ਹਾਂ ਧੁਰ ਪਿਆ ਸੰਜੋਗ",

  /* ---------- Dates ---------- */
  dates: {
    display: "February 16 – 18, 2027",
    reveal: ["Wednesday", "17th February", "2027"],   // shown on the scratch card
    countdownTo: "2027-02-17T09:00:00+05:30"
  },

  text: {
    request: "Request the honour of your presence at their wedding",
    welcomeBody: "Thank you for being part of our story. Your love, support, and presence mean the world to us. We are so excited to celebrate with our favourite people, among the sal forests of Corbett.",
    revealTitle: "Save the date",
    revealHint: "Scratch the card to reveal",
    countdownTitle: "Countdown to our wedding",
    eventsTitle: "Wedding events",
    wardrobeTitle: "Wardrobe planner",
    wardrobeIntro: "All celebrations will take place outdoors. Expect warm days and cool evenings — a light shawl or jacket is recommended.",
    rsvpTitle: "Kindly RSVP"
  },

  families: {
    title: "With love from our families",
    sides: [
      { heading: "The bride's family", lines: ["Mr Gursharan Singh & Mrs Simmi Singh", "Granddaughter of the Late Sardar Man Singh & the Late Sardarni Raj Kaur"] },
      { heading: "The groom's family", lines: ["Mr Sudarshan Bhandal & Mrs Gurpreet Bhandal", "Grandson of the Late Major Jiwan Bhandal & the Late Sardarni Jaswinder Bhandal"] }
    ]
  },

  /* ---------- Events, one column per day ----------
     date: "14th February, 2027" (st/nd/rd/th become small superscripts)
     moments: optional ["time", "what happens"] list shown under "View programme"
     venue / map / address: for an event at another venue, venue: "The Palm", map: "<Google Maps link>" (shows a 📍 Get directions button), address: "…" (used in the calendar invite)
     art: optional illustration — "mehndi" | "sangeet" | "haldi" | "pheras" | "anandkaraj" | "afterparty" | "none" (otherwise chosen from the event name)
     dress: optional dress code · start/end: for the "Add to calendar" link          */
  days: [
    {
      date: "16th February, 2027",
      events: [
        { name: "Sangeet & Jaggo", time: "6 PM – 10 PM", venue: "Woods Courtyard", dress: "Festive Indian or Indo-western", note: "", moments: [], art: "sangeet",
          start: "2027-02-16T18:00:00+05:30", end: "2027-02-16T22:00:00+05:30" }
      ]
    },
    {
      date: "17th February, 2027",
      events: [
        { name: "Anand Karaj", time: "9 AM – 2 PM", venue: "Kosi Riverside Lawn", dress: "Traditional Indian", note: "", moments: [], art: "anandkaraj",
          start: "2027-02-17T09:00:00+05:30", end: "2027-02-17T14:00:00+05:30" },
        { name: "Sufi Night", time: "6 PM – 10 PM", venue: "Reception Lawn", dress: "Indian or Western semi-formal", note: "", moments: [],
          start: "2027-02-17T18:00:00+05:30", end: "2027-02-17T22:00:00+05:30" }
      ]
    },
    {
      date: "18th February, 2027",
      events: [
        { name: "Reception", time: "6 PM – 10 PM", venue: "Kosi Riverside Lawn", dress: "Indian or Western black tie", note: "", moments: [],
          start: "2027-02-18T18:00:00+05:30", end: "2027-02-18T22:00:00+05:30" },
        { name: "After Party", time: "10 PM onwards", venue: "Woods Banquet Hall", dress: "", note: "", moments: [], art: "afterparty",
          start: "2027-02-18T22:00:00+05:30", end: "2027-02-19T02:00:00+05:30" }
      ]
    }
  ],

  /* ---------- Wardrobe planner ----------
     palette: 2–4 colours per event, by name (Ivory, Champagne, Gold, Silver, Blush, Rose, Rani Pink, Peach, Coral,
     Marigold, Turmeric, Lemon, Mint, Pistachio, Emerald, Bottle Green, Powder Blue, Royal Blue, Navy, Lilac, Purple,
     Wine, Maroon, Red, Black) or any colour code like "#C2185B".
     feature: true = the illustrated models wear this event's palette (colour 1 lehenga, 2 gown, 3 sherwani, 4 blazer & turban).
     image: "images/wardrobe-glam.webp" | "images/wardrobe-festive.webp" | "images/wardrobe-classic.webp" = the standard wardrobe pictures (evening / Haldi & Mehndi / wedding); palette: [] = no colour dots, picture and words only.
     Every other event shows its palette as colour swatches.                                                   */
  wardrobe: [
    { event: "Sangeet & Jaggo", when: "16th February", theme: "Festive Indian or Indo-western", note: "Sequins, velvet and a touch of sparkle. Think midnight blue, wine and gold, with sharp tuxedos and velvet bandhgalas.",
      palette: [], image: "images/wardrobe-glam.webp" },
    { event: "Anand Karaj", when: "17th February", theme: "Traditional Indian", note: "Rich embroidery in soft pastels, ivory and regal red. Classic Indian elegance for the vows.",
      palette: [], image: "images/wardrobe-classic.webp" },
    { event: "Sufi Night", when: "17th February", theme: "Indian or Western semi-formal", note: "Black tie with an Indian twist: embellished gowns, bold jewels and polished shoes for a night to remember.",
      palette: [], image: "images/wardrobe-glam.webp" },
    { event: "Reception", when: "18th February", theme: "Indian or Western black tie", note: "Rich jewel tones and soft shimmer for an evening of music, dinner and dancing.",
      palette: [], image: "images/wardrobe-glam.webp" }
  ],

  /* ---------- Venue ----------
     photos: optional venue photos for the Gallery, e.g. ["images/venue-1.jpg", "images/venue-2.jpg"] */
  venue: {
    name: "The Taj Corbett Resort & Spa",
    city: "Jim Corbett National Park, Uttarakhand",
    address: "Zero Garjiya, Dhikuli, Ramnagar, Uttarakhand 244715",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Taj+Corbett+Resort+%26+Spa+Uttarakhand",
    photos: [],
    notes: [
      "Among the sal forests of the Kumaon foothills, beside the Kosi river.",
      "Nearest airport: Pantnagar (PGH), about 96 km · Delhi airport is about 278 km (5 hours by road) · Ramnagar railway station is about 10 km away."
    ]
  },

  /* ---------- RSVP on WhatsApp ----------
     number: country code + number, no + or spaces, e.g. "919876543210"
     message: what opens in the guest's WhatsApp; {name} = guest name from a personal link */
  rsvp: {
    number: "",
    name: "the RSVP team",
    deadline: "15 January 2027",
    intro: "Please confirm your presence on WhatsApp by 15 January 2027, so we can plan your stay with care.",
    message: "Hello! This is {name}. We'd love to confirm our presence for Bani & Navi's wedding (16–18 February 2027, The Taj Corbett). Number of guests: "
  },

  contacts: [],   // e.g. [{ name: "Shikha Sharma", role: "Event adviser · The Select", whatsapp: "91XXXXXXXXXX" }]
  music: "default",   // "default" = Na Tum Jano Na Hum · or your own MP3, e.g. "images/our-song.mp3" · or "none" for no music

  /* WEATHER · "weather and what to wear" above the wardrobe planner.
     Typical weather for the dates until 10 days before, then the live forecast (automatic, free: Open-Meteo).
     place: shown under the list · lat / lon: the venue city (an event at another town can have its own lat / lon). */
  /* PACKING LIST · the guests' packing list PDF (make it with tools/make_packing.py). "" hides it. */
  packing: "images/packing-list.pdf",

  /* NEED HELP? · button during the wedding week (from daysBefore days before the first event until the end).
     number: The Select's on-site WhatsApp (blank = the RSVP number) · emergency: local emergency number */
  help: { number: "919888278120", emergency: "112", daysBefore: 7 },

  /* CONCIERGE · from 'from' (venue time) on the first event day until the end, the RSVP section becomes
     "The Select · On-Site Hospitality" with a WhatsApp button to the concierge. number "" = help / RSVP number. */
  concierge: { number: "", from: "05:00" },

  /* SHARE YOUR PHOTOS · shared album link (Google Photos) + QR made with tools/make_photo_qr.py. Hidden while album is "". */
  photos: { album: "", hashtag: "" },

  /* THANK-YOU MODE · after the last event the invite becomes a thank-you note. message "" = the standard one. */
  thanks: { message: "" },

  weather: { place: "Jim Corbett, Uttarakhand", lat: 29.4722, lon: 79.1569 },

  show: { weather: true, addAll: true, happening: true, help: true, concierge: true, photos: true, hindi: false, homescreen: true, packing: true, welcome: true, reveal: true, families: true, countdown: true, events: true, wardrobe: true, venue: true, gallery: true, rsvp: true, contacts: true }
};
