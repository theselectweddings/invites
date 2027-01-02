/* =====================================================================
   THE SELECT · WEDDING INVITATION — CONTENT FILE
   Shubham & Cheshtha · Hyatt Regency Chandigarh · 28 Feb – 1 Mar 2027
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
     art.venue: a watercolour of the venue (wide image, about 3:1) in the images folder
     art.florals: true shows the sage floral corners and side borders
     Each event gets a small drawn emblem chosen from its name (mandap, mehndi hand, haldi bowl, rings, dhol, cocktail, diya, dinner).
     To choose one yourself, add icon: "mandap" | "mehndi" | "haldi" | "rings" | "dhol" | "cocktail" | "diya" | "dinner" | "lotus" to the event.                                   */
  theme: { skin: "royal", background: "#F6EFE0", accent: "#9A7430", doorColor: "#04183E", pack: "palace", palette: "", wax: "", sealImage: "images/seal.webp", iconColor: "theme", artColor: "original" },   // skin "royal" = navy, gold and ruby palace design (royal.css + royal.js): bordered first page, blue and beige sections, one framed page per event
  art: { eventScenes: false, eventFlip: true, scratch: "oval", countdown: "plaque", venue: "", florals: false, decor: "", events: true, doorPrint: "plain", pattern: false },

  /* true = shows the colour switcher (for The Select only). Set false before sharing with guests. */
  preview: false,

  /* ---------- The couple ---------- */
  couple: {
    first: "Shubham",
    second: "Cheshtha",
    firstParents: ["S/o Jitendra Singh &", "Shalini Singh"],      // shown under each name, one line per entry
    secondParents: ["D/o Saloni &", "Rajesh Kumar Khurana"],
    monogram: "SC",
    hashtag: ""
  },

  blessing: "|| Om Namah Shivaya ||",

  /* ---------- Dates ---------- */
  dates: {
    display: "February 28 & March 1, 2027",
    reveal: ["Monday", "1st March", "2027"],     // shown on the scratch card
    countdownTo: "2027-03-01T17:00:00+05:30"
  },

  /* ---------- Text ---------- */
  text: {
    request: "Request the pleasure of your company as they celebrate their wedding",
    welcomeBody: "In the City Beautiful, we begin our forever — with mehndi in the sunshine, a night of music and dance, and vows around the sacred fire. Your blessings and your presence would make it complete.",
    revealTitle: "Save the date",
    revealHint: "Scratch the gold to reveal",
    countdownTitle: "Countdown to our wedding",
    eventsTitle: "Wedding events",
    wardrobeTitle: "Wardrobe planner",
    wardrobeIntro: "A little style guide for each celebration — dress up, have fun, and match the mood.",
    rsvpTitle: "Kindly RSVP"
  },

  /* ---------- Families (empty lists hide the section) ---------- */
  families: {
    title: "With Best Compliments From",
    sides: [
      { heading: "", lines: [
        "Shri Dilip Kumar Singh Bhadoriya",
        "Shri Vinod Kumar Singh Bhadoriya",
        "Shri Manoj Kumar Singh Bhadoriya",
        "Smt. Aruna Singh & Shri Rajveer Singh Bhadoriya",
        "Smt. Jyoti Singh & Shri Nemishraj Singh Bhadoriya",
        "Shri Sonu Singh Bhadoriya, Shri Ashutosh Singh",
        "Shri Abhinav Singh, Shri Apurva Singh",
        "Smt. Manju Singh & Shri Bare Singh Chauhan (Bua–Fufaji)",
        "Smt. Renu Singh & Shri Ramnaresh Singh Chauhan"
      ] }
    ]
  },

  /* ---------- Childhood photo carousel ----------
     photos: portrait 4:5 pictures (960 × 1200) in the images folder. An empty list hides the section.   */
  childhood: {
    title: "Once upon a time",
    intro: "Before the big day, a little look back at Shubham and Cheshtha as children.",
    photos: ["images/childhood-1.webp", "images/childhood-2.webp", "images/childhood-3.webp", "images/childhood-4.webp", "images/childhood-5.webp", "images/childhood-6.webp"]
  },

  /* ---------- Events (from the wedding tracker's Event Flow) ---------- */
  days: [
    {
      label: "Day 1",
      date: "28th February, 2027",
      events: [
        {
          name: "Mehndi Lunch", picture: "images/royal-ev-mehndi.webp", time: "12 PM onwards", venue: "Hyatt Regency Chandigarh", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-02-28T12:00:00+05:30", end: "2027-02-28T15:30:00+05:30"
        },
        {
          name: "Engagement & Sangeet", picture: "images/royal-ev-sangeet.webp", time: "7 PM onwards", venue: "The Palms Banquet Resort, Zirakpur", map: "https://www.google.com/maps/search/?api=1&query=The+Palms+Banquet+Resort+Zirakpur", address: "The Palms Banquet Resort, Chandigarh–Ambala Highway, Zirakpur, Punjab 140603", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-02-28T19:00:00+05:30", end: "2027-03-01T01:00:00+05:30"
        }
      ]
    },
    {
      label: "Day 2",
      date: "1st March, 2027",
      events: [
        {
          name: "Haldi Brunch", picture: "images/royal-ev-haldi.webp", time: "11 AM onwards", venue: "Hyatt Regency Chandigarh", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-03-01T11:00:00+05:30", end: "2027-03-01T14:45:00+05:30"
        },
        {
          name: "Wedding Ceremony", picture: "images/royal-ev-wedding.webp", time: "5 PM onwards", venue: "Garden Escape by La Palacio, Zirakpur", map: "https://www.google.com/maps/search/?api=1&query=Garden+Escape+La+Palacio+Zirakpur", address: "La Palacio, 1 Patiala Road, Utrathiya, Zirakpur, Punjab", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-03-01T17:00:00+05:30", end: "2027-03-02T01:00:00+05:30"
        }
      ]
    }
  ],

  /* ---------- Wardrobe planner ----------
     palette: 2–4 colours per event, by name (Ivory, Champagne, Gold, Silver, Blush, Rose, Rani Pink, Peach, Coral,
     Marigold, Turmeric, Lemon, Mint, Pistachio, Emerald, Bottle Green, Powder Blue, Royal Blue, Navy, Lilac, Purple,
     Wine, Maroon, Red, Black) or any colour code like "#C2185B".
     feature: true = the illustrated models wear this event's palette (colour 1 lehenga, 2 gown, 3 sherwani, 4 blazer & turban).
     Every other event shows its palette as colour swatches.                                                   */
  wardrobe: [
    { event: "Mehndi", when: "", theme: "Sunshine & colour", note: "Bright florals in marigold, fuchsia and leaf green. Light, festive and easy to dance in.",
      palette: [], image: "images/wardrobe-festive.webp" },
    { event: "Engagement & Sangeet", when: "", theme: "Evening glamour", note: "Sequins, velvet and a touch of sparkle. Think midnight blue, wine and gold, with sharp tuxedos and velvet bandhgalas.",
      palette: [], image: "images/wardrobe-glam.webp" },
    { event: "Haldi", when: "", theme: "Shades of pink", note: "From soft blush to bright fuchsia and deep magenta. Light, playful and full of colour.",
      palette: [], image: "images/wardrobe-pink.webp" },
    { event: "Wedding", when: "", theme: "Timeless tradition", note: "Rich embroidery in soft pastels, ivory and regal red. Classic Indian elegance for the vows.",
      palette: [], image: "images/wardrobe-classic.webp" }
  ],

  /* ---------- Venue ----------
     photos: add 2–4 venue photos to the images folder, e.g. ["images/venue-1.jpg", "images/venue-2.jpg"]
     With no photos, a drawing of the setting is shown instead.                */
  venue: {
    name: "Hyatt Regency Chandigarh",
    city: "Chandigarh",
    address: "178 Industrial & Business Park, Phase 1, Chandigarh 160002 (adjoining Elante Mall)",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Hyatt+Regency+Chandigarh",
    photos: [],
    notes: [
      "In the heart of the tri-city, right next to Elante Mall.",
      "Nearest airport: Chandigarh International (IXC), about 20 minutes by road · Chandigarh railway station is about 3 km away.",
      "Guests stay from 28 February to 2 March 2027."
    ]
  },

  /* ---------- RSVP on WhatsApp ----------
     number: country code + number, no + or spaces, e.g. "919876543210"           */
  rsvp: {
    number: "917889241951",
    name: "the RSVP team",
    deadline: "31 January 2027",
    intro: "Please confirm your presence on WhatsApp by 31 January 2027, so we can plan your stay with care.",
    message: "Hello! This is {name}. We'd love to confirm our presence for Shubham & Cheshtha's wedding (28 Feb – 1 Mar 2027). Number of guests: "
  },

  /* ---------- Optional extra contacts (WhatsApp) ---------- */
  contacts: [],

  petals: { colors: [["#F3C9CF", "#A8182E", "#5E0A18"], ["#FFF9EE", "#F4E6CC", "#D9C196"], ["#D8485A", "#8F1226", "#4A0712"]] },   // ruby and ivory petals when the invite opens

  music: "images/sunehra.mp3",   // "default" = Na Tum Jano Na Hum · or your own MP3, e.g. "images/our-song.mp3" · or "none" for no music

  /* NEED HELP? · button during the wedding week (from daysBefore days before the first event until the end).
     number: The Select's on-site WhatsApp (blank = the RSVP number) · emergency: local emergency number */
  help: { number: "", emergency: "112", daysBefore: 7 },

  /* CONCIERGE · from 'from' (venue time) on the first event day until the end, the RSVP section becomes
     "The Select · On-Site Hospitality" with a WhatsApp button to the concierge. number "" = help / RSVP number. */
  concierge: { number: "", from: "05:00" },

  /* SHARE YOUR PHOTOS · shared album link (Google Photos) + QR made with tools/make_photo_qr.py. Hidden while album is "". */
  photos: { album: "", hashtag: "" },

  /* THANK-YOU MODE · after the last event the invite becomes a thank-you note. message "" = the standard one. */
  thanks: { message: "" },

  weather: { place: "Chandigarh & Zirakpur", lat: 30.7333, lon: 76.7794 },

  show: {
    weather: true, addAll: true, happening: true, help: true, concierge: true, photos: true, hindi: false, homescreen: true, welcome: true, reveal: true, families: true, countdown: true,
    events: true, wardrobe: false, venue: true, gallery: true, rsvp: true, contacts: true
  }
};
