/* =====================================================================
   THE SELECT · WEDDING INVITATION — CONTENT FILE
   Mehak & Ayush · JW Marriott Mussoorie Walnut Grove Resort & Spa · 14–15 November 2027 (TEST: real wedding was Nov 2026)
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
  theme: { background: "#F8F1E3", accent: "#A27B32", doorColor: "#F7F1E2", pack: "palace", palette: "", wax: "", sealImage: "images/seal.png", iconColor: "theme", artColor: "theme" },   // background: the colour of the whole invite — "Ivory" | "Beige" | "Champagne" | "Blush" | "Pastel Pink" | "Peach" | "Lemon" | "Mint" | "Sage" | "Powder Blue" | "Lavender" | "Lilac" | "Dove Grey" | "Terracotta" | "Maroon" | "Wine" | "Plum" | "Emerald" | "Bottle Green" | "Teal" | "Royal Blue" | "Navy" | "Chocolate" | "Charcoal" | "Black" (text adapts automatically; "" = use the palette) · accent: optional colour code for headings, script names and buttons (e.g. "#821D30" wine); "" = matched to the background · doorColor: colour of the opening card, same names ("" = same as background, or handmade ivory) · pack: the design theme — "lotus" | "palace" | "beach" | "hillside" | "arabian" (sets the graphics, patterns, petals and a matching palette) · palette: leave "" to use the theme's own · sealImage: the gold seal with the couple's initials — always "images/seal.png", made with tools/make_seal.py (the seal design never changes, only the initials) · iconColor: event emblem colour — "ink", "theme", "gold", "sage", "rose" or a colour code
  art: { venue: "", logo: "images/logo.png", cover: "images/cover.jpg", footerBloom: "images/toast-greens.webp",
    sides: { left: { leaves: "images/side-l-leaves.webp", base: "images/side-l-base.webp", origin: "22% 62%" },
             right: { leaves: "images/side-r-leaves.webp", base: "images/side-r-base.webp", origin: "72% 62%" } }, florals: false, decor: "", events: true, doorPrint: "plain" },   // doorPrint: leave "" for the theme's own print, or "lotus" | "plain" | "sage" | "palace" | "beach" | "hillside" | "arabian" · decor: leave "" for the theme's growing border, or "sage" (florals: false = none) · pattern: false hides the faint background pattern

  /* true = shows the colour switcher (for The Select only). Set false before sharing with guests. */
  preview: false,

  /* ---------- The couple ---------- */
  couple: { first: "Mehak", second: "Ayush", monogram: "MA", hashtag: "" },

  blessing: "ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ॥\nਨਾਨਕ ਸਤਿਗੁਰੁ ਤਿਨਾ ਮਿਲਾਇਆ\nਜਿਨਾ ਧੁਰੇ ਪਇਆ ਸੰਜੋਗੁ",

  /* ---------- Dates ---------- */
  dates: {
    display: "14th & 15th November, 2027",
    reveal: ["Monday", "15th November", "2027"],   // shown on the scratch card
    countdownTo: "2027-11-15T16:00:00+05:30"
  },

  text: {
    request: "Request the pleasure of your presence at their wedding",
    welcomeBody: "With the blessings of our grandparents and our families, we begin our forever in the hills of Mussoorie — and it would mean the world to celebrate it with you.",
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
      { heading: "The bride's family", lines: ["Binny & D.P.S. Kharbanda IAS", "With the blessings of Late Sardarni Ranjit Kaur & Sardar Sukhdev Singh Kharbanda", "and Late Sardarni Manjit Kaur & Late Sardar JPS Puri"] },
      { heading: "The groom's family", lines: ["Mrs. Priya & Mr. Pramod Vijay"] }
    ]
  },

  /* ---------- Events, one column per day ----------
     date: "14th February, 2027" (st/nd/rd/th become small superscripts)
     moments: optional ["time", "what happens"] list shown under "View programme"
     venue / map / address: for an event at another venue, venue: "The Palm", map: "<Google Maps link>" (shows a 📍 Get directions button), address: "…" (used in the calendar invite)
     art: optional illustration — "mehndi" | "sangeet" | "haldi" | "pheras" | "anandkaraj" | "afterparty" | "none" (otherwise chosen from the event name)
     dress: optional dress code · start/end: for the "Add to calendar" link          */
  /* scene on The Final Toast: the glasses from their printed invite clink, and the greenery blooms */
  days: [
    {
      date: "14th November, 2027",
      events: [
        { name: "Meet & Greet Lunch", time: "12 Noon – 4 PM", venue: "", dress: "", note: "A welcome luncheon: a delightful meal and joyful company before the wedding ceremony.", moments: [],
          scene: { ratio: "2/1.12", width: "360px", layers: [{ src: "images/el-elephant.webp", at: "left:2%;bottom:0;width:44%", anim: "bob" }, { src: "images/el-camel.webp", at: "right:0;bottom:0;width:50%", anim: "nod", delay: 0.6 }] },
          start: "2027-11-14T12:00:00+05:30", end: "2027-11-14T16:00:00+05:30" },
        { name: "Cocktail & After Party", time: "6:30 PM onwards", venue: "", dress: "", note: "Cocktail 6:30 – 10 PM · After Party from 10 PM", moments: [],
          scene: { ratio: "2/1", width: "360px", lights: true, layers: [{ src: "images/el-flower-l.webp", at: "left:8%;bottom:0;width:34%", anim: "sway" }, { src: "images/el-flower-r.webp", at: "right:6%;bottom:0;width:40%", anim: "sway", delay: 1.1 }] },
          start: "2027-11-14T18:30:00+05:30", end: "2027-11-15T01:00:00+05:30" }
      ]
    },
    {
      date: "15th November, 2027",
      events: [
        { name: "Haldi", time: "10:00 AM", venue: "", dress: "", note: "A Touch of Turmeric: a splash of yellow, a pinch of joy & endless smiles.", moments: [],
          scene: { ratio: "16/10", width: "360px", layers: [{ src: "images/el-garland.webp", at: "left:0;top:0;width:19%", anim: "swing" }, { src: "images/el-couple.webp", at: "left:25%;bottom:4%;width:46%", anim: "glow" }, { src: "images/el-lemons.webp", at: "right:2%;top:0;width:20%", anim: "swing", delay: 0.5 }, { src: "images/el-bowl.webp", at: "right:1%;bottom:2%;width:24%" }] },
          start: "2027-11-15T10:00:00+05:30", end: "2027-11-15T13:00:00+05:30" },
        { name: "Sundowner Pheras", time: "4:00 PM", venue: "", dress: "", note: "As the sun dips, the vibes rise! In the golden hour magic.", moments: [],
          scene: { ratio: "5/4", width: "340px", petals: true, style: "--fall:76cqw", layers: [{ src: "images/el-pheras.jpg", at: "left:0;top:0;width:100%", anim: "breathe", cls: "vignette" }] },
          start: "2027-11-15T16:00:00+05:30", end: "2027-11-15T20:00:00+05:30" },
        { name: "The Final Toast", time: "9:00 PM onwards", venue: "", dress: "", note: "A final toast in honour of Mehak & Ayush, as we conclude a wonderful evening of celebration.", moments: [],
          scene: { cheers: "images/toast-glasses.png", bloom: "images/toast-greens.webp" },
          start: "2027-11-15T21:00:00+05:30", end: "2027-11-16T01:00:00+05:30" }
      ]
    }
  ],

  /* ---------- Wardrobe planner ----------
     palette: 2–4 colours per event, by name (Ivory, Champagne, Gold, Silver, Blush, Rose, Rani Pink, Peach, Coral,
     Marigold, Turmeric, Lemon, Mint, Pistachio, Emerald, Bottle Green, Powder Blue, Royal Blue, Navy, Lilac, Purple,
     Wine, Maroon, Red, Black) or any colour code like "#C2185B".
     feature: true = the illustrated models wear this event's palette (colour 1 lehenga, 2 gown, 3 sherwani, 4 blazer & turban).
     image: "images/wardrobe-wedding.png" = use a finished illustration for this event as it is (no recolouring).
     Every other event shows its palette as colour swatches.                                                   */
  wardrobe: [
    { event: "Meet & Greet Lunch", when: "14th November", theme: "Soft pastels", note: "Light, easy pastels for a sunny afternoon.",
      palette: ["Powder Blue", "Blush", "Lemon", "Mint", "Lilac"], image: "images/wardrobe-haldi.png" },
    { event: "Cocktail & After Party", when: "14th November", theme: "Shimmer all the way", note: "Sequins, shine and midnight tones.",
      palette: ["Black", "Navy", "Emerald", "Gold"], image: "images/wardrobe-sangeet.png" },
    { event: "Haldi", when: "15th November", theme: "A splash of yellow", note: "Sunny yellows and marigold.",
      palette: ["Lemon", "Turmeric", "Marigold", "Coral"], image: "images/wardrobe-mehndi.png" },
    { event: "Sundowner Pheras & The Final Toast", when: "15th November", theme: "Golden hour", note: "Rich wine and soft blush with a touch of deep green.",
      palette: ["Wine", "Blush", "Bottle Green", "Ivory"], image: "images/wardrobe-wedding.png", feature: true }
  ],

  /* ---------- Venue ----------
     photos: optional venue photos for the Gallery, e.g. ["images/venue-1.jpg", "images/venue-2.jpg"] */
  venue: {
    name: "JW Marriott Mussoorie Walnut Grove Resort & Spa",
    city: "Mussoorie, Uttarakhand",
    address: "Village Siya, Kempty Fall Road, Tehri Garhwal, Mussoorie, Uttarakhand 248179",
    mapLink: "https://www.google.com/maps/search/?api=1&query=JW+Marriott+Mussoorie+Walnut+Grove+Resort+%26+Spa",
    photos: [],
    notes: [
      "In the hills near Kempty Falls, looking out over the Himalayan foothills.",
      "Nearest airport: Dehradun (Jolly Grant, DED), about 61 km · a scenic two-hour drive."
    ]
  },

  /* ---------- RSVP on WhatsApp ----------
     number: country code + number, no + or spaces, e.g. "919876543210"
     message: what opens in the guest's WhatsApp; {name} = guest name from a personal link */
  rsvp: {
    number: "",
    name: "Tuhina & Aarish",
    deadline: "",
    intro: "Please confirm your presence with Tuhina & Aarish on WhatsApp, so we can plan your stay with care.",
    message: "Hello! This is {name}. We'd love to confirm our presence for Mehak & Ayush's wedding (14–15 November, JW Marriott Mussoorie). Number of guests: "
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

  weather: { place: "Mussoorie", lat: 30.47, lon: 78.05 },

  show: { weather: true, addAll: true, happening: true, help: true, concierge: true, photos: true, hindi: false, homescreen: true, packing: true, welcome: true, reveal: true, families: true, countdown: true, events: true, wardrobe: true, venue: true, gallery: true, rsvp: true, contacts: true }
};
