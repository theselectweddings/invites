/* =====================================================================
   THE SELECT · WEDDING INVITATION — CONTENT FILE
   Ankit & Shiwangi · ITC Grand Bharat · 28 February – 1 March 2027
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
  theme: { background: "#F3E5CF", accent: "", doorColor: "", pack: "hillside", palette: "", wax: "", sealImage: "images/seal.webp", iconColor: "theme", artColor: "theme" },   // background: the colour of the whole invite — "Ivory" | "Beige" | "Champagne" | "Blush" | "Pastel Pink" | "Peach" | "Lemon" | "Mint" | "Sage" | "Powder Blue" | "Lavender" | "Lilac" | "Dove Grey" | "Terracotta" | "Maroon" | "Wine" | "Plum" | "Emerald" | "Bottle Green" | "Teal" | "Royal Blue" | "Navy" | "Chocolate" | "Charcoal" | "Black" (text adapts automatically; "" = use the palette) · accent: optional colour code for headings, script names and buttons (e.g. "#821D30" wine); "" = matched to the background · doorColor: colour of the opening card, same names ("" = same as background, or handmade ivory) · pack: the design theme — "lotus" | "palace" | "beach" | "hillside" | "arabian" (sets the graphics, patterns, petals and a matching palette) · palette: leave "" to use the theme's own · sealImage: the gold seal with the couple's initials — always "images/seal.png", made with tools/make_seal.py (the seal design never changes, only the initials) · iconColor: event emblem colour — "ink", "theme", "gold", "sage", "rose" or a colour code
  art: { venue: "images/venue-art.jpg", florals: false, decor: "", events: false, eventIcons: false, doorPrint: "plain",
    footerBloom: "images/gold-leaves.webp", topBloom: "images/gold-leaves.webp",
    patternImage: "images/paisley.png", patternOpacity: .06, sidesScale: .8, sidesScaleMobile: .72,
    sides: { left: { leaves: "images/side-l-leaves.webp", base: "images/side-l-base.webp", origin: "30% 55%" },
             right: { leaves: "images/side-r-leaves.webp", base: "images/side-r-base.webp", origin: "62% 88%" } },
    flyers: [{ parts: [{ src: "images/bird-coral-body.webp" }, { src: "images/bird-coral-wing1.webp", anim: "flap", origin: "48% 40%", swing: -70 }], dir: "ltr", width: "100px", top: "16%", every: 26, delay: 5 },
             { parts: [{ src: "images/bird-ruby-body.webp" }, { src: "images/bird-ruby-wing1.webp", anim: "flap", origin: "50% 44%", swing: 70 }], dir: "rtl", width: "92px", top: "42%", every: 26, delay: 18 }] },   // doorPrint: leave "" for the theme's own print, or "lotus" | "plain" | "sage" | "palace" | "beach" | "hillside" | "arabian" · decor: leave "" for the theme's growing border, or "sage" (florals: false = none) · pattern: false hides the faint background pattern

  /* true = shows the colour switcher (for The Select only). Set false before sharing with guests. */
  preview: false,

  /* ---------- The couple ---------- */
  couple: { first: "Ankit", second: "Shiwangi", monogram: "AS", hashtag: "" },

  blessing: "|| Shree Ganeshaya Namah ||",

  /* ---------- Dates ---------- */
  dates: {
    display: "February 28 & March 1, 2027",
    reveal: ["Monday", "1st March", "2027"],   // shown on the scratch card
    countdownTo: "2027-03-01T17:00:00+05:30"
  },

  text: {
    request: "Request the pleasure of your company as they celebrate their wedding",
    welcomeBody: "Amidst the Aravalli hills, we begin our forever — with mehndi in the sunshine, a night of music and dance, and vows around the sacred fire. Your blessings and your presence would make it complete.",
    revealTitle: "Save the date",
    revealHint: "Scratch the card to reveal",
    countdownTitle: "Countdown to our wedding",
    eventsTitle: "Wedding events",
    wardrobeTitle: "Wardrobe planner",
    wardrobeIntro: "A little colour guide for each celebration — dress up, have fun, and match the mood.",
    rsvpTitle: "Kindly RSVP"
  },

  families: {
    title: "With love from our families",
    sides: [
      { heading: "The bride's family", lines: [] },
      { heading: "The groom's family", lines: [] }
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
      date: "28th February, 2027",
      scene: { ratio: "2/1", width: "340px", layers: [{ src: "images/magnolia.webp", at: "left:6%;bottom:0;width:40%", anim: "bloom" }, { parts: [{ src: "images/bird-ruby-body.webp" }, { src: "images/bird-ruby-wing1.webp", anim: "flap", origin: "50% 44%", swing: 70 }], at: "right:6%;top:6%;width:46%", anim: "hover" }] },
      events: [
        { name: "Mehndi Lunch", time: "12 PM onwards", venue: "", dress: "", note: "", moments: [], start: "2027-02-28T12:00:00+05:30", end: "2027-02-28T15:30:00+05:30" },
        { name: "Engagement & Sangeet", time: "7 PM onwards", venue: "", dress: "", note: "", moments: [], start: "2027-02-28T19:00:00+05:30", end: "2027-03-01T01:00:00+05:30" }
      ]
    },
    {
      date: "1st March, 2027",
      scene: { ratio: "2/1", width: "340px", layers: [{ src: "images/branch.webp", at: "left:0;top:6%;width:78%", anim: "swing" }, { parts: [{ src: "images/bird-coral-body.webp" }, { src: "images/bird-coral-wing1.webp", anim: "flap", origin: "48% 40%", swing: -70 }], at: "right:4%;bottom:0;width:40%", anim: "hover", delay: 0.4 }] },
      events: [
        { name: "Haldi Brunch", time: "11 AM onwards", venue: "", dress: "", note: "", moments: [], start: "2027-03-01T11:00:00+05:30", end: "2027-03-01T14:45:00+05:30" },
        { name: "Wedding Ceremony", time: "5 PM onwards", venue: "", dress: "", note: "", moments: [], start: "2027-03-01T17:00:00+05:30", end: "2027-03-02T01:00:00+05:30" }
      ]
    }
  ],

  /* ---------- Wardrobe planner ----------
     palette: 2–4 colours per event, by name (Ivory, Champagne, Gold, Silver, Blush, Rose, Rani Pink, Peach, Coral,
     Marigold, Turmeric, Lemon, Mint, Pistachio, Emerald, Bottle Green, Powder Blue, Royal Blue, Navy, Lilac, Purple,
     Wine, Maroon, Red, Black) or any colour code like "#C2185B".
     feature: true = the illustrated models wear this event's palette (colour 1 lehenga, 2 gown, 3 sherwani, 4 blazer & turban).
     image: "images/wardrobe-wedding.webp" = use a finished illustration for this event as it is (no recolouring).
     Every other event shows its palette as colour swatches.                                                   */
  wardrobe: [
    { event: "Mehndi Lunch", when: "28th February", theme: "Garden greens", note: "Fresh greens with a pop of pink.",
      palette: ["Pistachio", "Mint", "Emerald", "Rani Pink"], image: "images/wardrobe-mehndi.webp" },
    { event: "Engagement & Sangeet", when: "28th February", theme: "Shimmer all the way", note: "Sequins, shine and midnight tones.",
      palette: ["Black", "Navy", "Emerald", "Silver"], image: "images/wardrobe-sangeet.webp" },
    { event: "Haldi Brunch", when: "1st March", theme: "Sunshine yellows", note: "Turmeric, marigold and soft peach.",
      palette: ["Turmeric", "Peach", "Ivory", "Marigold"], image: "images/wardrobe-haldi.webp" },
    { event: "Wedding Ceremony", when: "1st March", theme: "Royal jewel tones", note: "Rich jewel tones with gold.",
      palette: ["Maroon", "Royal Blue", "Emerald", "Purple"], image: "images/wardrobe-wedding.webp", feature: true }
  ],

  /* ---------- Venue ----------
     photos: optional venue photos for the Gallery, e.g. ["images/venue-1.jpg", "images/venue-2.jpg"] */
  venue: {
    name: "ITC Grand Bharat",
    city: "Gurugram, Haryana",
    address: "P.O. Hasanpur, Tauru, District Nuh (Mewat), Haryana 122105",
    mapLink: "https://www.google.com/maps/search/?api=1&query=ITC+Grand+Bharat+Gurugram",
    photos: [],
    notes: [
      "A 300-acre retreat set in the Aravalli hills, around 45 km from New Delhi.",
      "Nearest airport: Indira Gandhi International (DEL), about 40 km — roughly an hour by road.",
      "Guests stay from 28 February to 2 March 2027."
    ]
  },

  /* ---------- RSVP on WhatsApp ----------
     number: country code + number, no + or spaces, e.g. "919876543210"
     message: what opens in the guest's WhatsApp; {name} = guest name from a personal link */
  rsvp: {
    number: "919888278120",
    name: "the RSVP team",
    deadline: "31 January 2027",
    intro: "Please confirm your presence on WhatsApp by 31 January 2027, so we can plan your stay with care.",
    message: "Hello! This is {name}. We'd love to confirm our presence for Ankit & Shiwangi's wedding (28 Feb – 1 Mar 2027). Number of guests: "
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

  weather: { place: "ITC Grand Bharat, Gurugram", lat: 28.235, lon: 76.96 },

  show: { weather: true, addAll: true, happening: true, help: true, concierge: true, photos: true, hindi: false, homescreen: true, packing: true, welcome: true, reveal: true, families: true, countdown: true, events: true, wardrobe: true, venue: true, gallery: true, rsvp: true, contacts: true }
};
