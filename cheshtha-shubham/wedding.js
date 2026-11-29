/* =====================================================================
   THE SELECT · WEDDING INVITATION — CONTENT FILE
   Cheshtha & Shubham · Hyatt Regency Chandigarh · 28 Feb – 1 Mar 2027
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
  theme: { background: "", doorColor: "", pack: "lotus", palette: "", wax: "", sealImage: "images/seal.png", iconColor: "theme", artColor: "theme" },   // background: the colour of the whole invite — "Ivory" | "Beige" | "Champagne" | "Blush" | "Pastel Pink" | "Peach" | "Lemon" | "Mint" | "Sage" | "Powder Blue" | "Lavender" | "Lilac" | "Dove Grey" | "Terracotta" | "Maroon" | "Wine" | "Plum" | "Emerald" | "Bottle Green" | "Teal" | "Royal Blue" | "Navy" | "Chocolate" | "Charcoal" | "Black" (text adapts automatically; "" = use the palette) · doorColor: colour of the opening card, same names ("" = same as background, or handmade ivory) · pack: the design theme — "lotus" | "palace" | "beach" | "hillside" | "arabian" (sets the graphics, patterns, petals and a matching palette) · palette: leave "" to use the theme's own · sealImage: the gold seal with the couple's initials — always "images/seal.png", made with tools/make_seal.py (the seal design never changes, only the initials) · iconColor: event emblem colour — "ink", "theme", "gold", "sage", "rose" or a colour code
  art: { venue: "", florals: true, decor: "", events: true, doorPrint: "" },   // doorPrint: leave "" for the theme's own print, or "lotus" | "plain" | "sage" | "palace" | "beach" | "hillside" | "arabian" · decor: leave "" for the theme's growing border, or "sage" (florals: false = none) · pattern: false hides the faint background pattern

  /* true = shows the colour switcher (for The Select only). Set false before sharing with guests. */
  preview: false,

  /* ---------- The couple ---------- */
  couple: {
    first: "Cheshtha",
    second: "Shubham",
    monogram: "CS",
    hashtag: ""
  },

  blessing: "|| Shree Ganeshaya Namah ||",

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
    revealHint: "Scratch the card to reveal",
    countdownTitle: "Countdown to our wedding",
    eventsTitle: "Wedding events",
    wardrobeTitle: "Wardrobe planner",
    wardrobeIntro: "A little colour guide for each celebration — dress up, have fun, and match the mood.",
    rsvpTitle: "Kindly RSVP"
  },

  /* ---------- Families (empty lists hide the section) ---------- */
  families: {
    title: "With love from our families",
    sides: [
      { heading: "The bride's family", lines: [] },
      { heading: "The groom's family", lines: [] }
    ]
  },

  /* ---------- Events (from the wedding tracker's Event Flow) ---------- */
  days: [
    {
      label: "Day 1",
      date: "28th February, 2027",
      events: [
        {
          name: "Mehndi Lunch", time: "12 PM onwards", venue: "Hyatt Regency Chandigarh", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-02-28T12:00:00+05:30", end: "2027-02-28T15:30:00+05:30"
        },
        {
          name: "Engagement & Sangeet", time: "7 PM onwards", venue: "The Palms Banquet Resort, Zirakpur", map: "https://www.google.com/maps/search/?api=1&query=The+Palms+Banquet+Resort+Zirakpur", address: "The Palms Banquet Resort, Chandigarh–Ambala Highway, Zirakpur, Punjab 140603", dress: "", colour: "",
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
          name: "Haldi Brunch", time: "11 AM onwards", venue: "Hyatt Regency Chandigarh", dress: "", colour: "",
          note: "",
          moments: [],
          image: "", start: "2027-03-01T11:00:00+05:30", end: "2027-03-01T14:45:00+05:30"
        },
        {
          name: "Wedding Ceremony", time: "5 PM onwards", venue: "Garden Escape by La Palacio, Zirakpur", map: "https://www.google.com/maps/search/?api=1&query=Garden+Escape+La+Palacio+Zirakpur", address: "La Palacio, 1 Patiala Road, Utrathiya, Zirakpur, Punjab", dress: "", colour: "",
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
    { event: "Mehndi Lunch", when: "28th February", theme: "Shades of orange and red", note: "Warm reds, rust and marigold.",
      palette: ["Red", "Marigold", "Coral", "Maroon"], image: "images/wardrobe-mehndi.png" },
    { event: "Engagement & Sangeet", when: "28th February", theme: "Shimmer all the way", note: "Sequins, shine and midnight tones.",
      palette: ["Black", "Navy", "Emerald", "Gold"], image: "images/wardrobe-sangeet.png" },
    { event: "Haldi Brunch", when: "1st March", theme: "Pastels", note: "Soft pastels: powder blue, blush, lemon, mint and lilac.",
      palette: ["Powder Blue", "Blush", "Lemon", "Mint", "Lilac"], image: "images/wardrobe-haldi.png" },
    { event: "Wedding Ceremony", when: "1st March", theme: "Wine, blush & emerald", note: "Rich wine and soft blush with a touch of deep green.",
      palette: ["Maroon", "Blush", "Bottle Green", "Ivory"], image: "images/wardrobe-wedding.png", feature: true }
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
    number: "919888278120",
    name: "the RSVP team",
    deadline: "31 January 2027",
    intro: "Please confirm your presence on WhatsApp by 31 January 2027, so we can plan your stay with care.",
    message: "Hello! This is {name}. We'd love to confirm our presence for Cheshtha & Shubham's wedding (28 Feb – 1 Mar 2027). Number of guests: "
  },

  /* ---------- Optional extra contacts (WhatsApp) ---------- */
  contacts: [],

  music: "default",   // "default" = Na Tum Jano Na Hum · or your own MP3, e.g. "images/our-song.mp3" · or "none" for no music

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

  /* HINDI · the EN | हिं switch. Standard words are built in; add this wedding's own sentences here:
     "English sentence exactly as on the invite": "हिंदी" */
  hi: {
      "|| Shree Ganeshaya Namah ||": "|| श्री गणेशाय नमः ||",
      "Request the pleasure of your company as they celebrate their wedding": "आपको सादर आमंत्रित करते हैं, उनके विवाह समारोह में पधारकर इस शुभ अवसर की शोभा बढ़ाएँ",
      "February 28 & March 1, 2027": "28 फ़रवरी और 1 मार्च, 2027",
      "In the City Beautiful, we begin our forever — with mehndi in the sunshine, a night of music and dance, and vows around the sacred fire. Your blessings and your presence would make it complete.": "सिटी ब्यूटीफ़ुल चंडीगढ़ में हम अपने हमेशा के सफ़र की शुरुआत कर रहे हैं — धूप में मेहंदी, संगीत और नृत्य से भरी एक रात, और पवित्र अग्नि के सामने लिए गए वचन। आपका आशीर्वाद और आपकी उपस्थिति इसे पूर्ण बनाएगी।",
      "A little colour guide for each celebration — dress up, have fun, and match the mood.": "हर उत्सव के लिए एक छोटी-सी रंग मार्गदर्शिका — सजिए, आनंद लीजिए और माहौल के रंग में रंग जाइए।",
      "Shades of orange and red": "नारंगी और लाल के रंग",
      "Warm reds, rust and marigold.": "गहरे लाल, ज़ंग-भूरा और गेंदा रंग।",
      "Shimmer all the way": "चमक ही चमक",
      "Sequins, shine and midnight tones.": "सितारे, चमक और गहरे रात्रि रंग।",
      "Pastels": "हल्के पेस्टल रंग",
      "Soft pastels: powder blue, blush, lemon, mint and lilac.": "हल्के पेस्टल: हल्का नीला, हल्का गुलाबी, नींबू पीला, पुदीना हरा और हल्का बैंगनी।",
      "Wine, blush & emerald": "वाइन, हल्का गुलाबी और पन्ना हरा",
      "Rich wine and soft blush with a touch of deep green.": "गहरा वाइन रंग और हल्का गुलाबी, साथ में गहरे हरे की झलक।",
      "In the heart of the tri-city, right next to Elante Mall.": "ट्राइसिटी के बीचों-बीच, एलांटे मॉल के ठीक पास।",
      "Nearest airport: Chandigarh International (IXC), about 20 minutes by road · Chandigarh railway station is about 3 km away.": "नज़दीकी हवाई अड्डा: चंडीगढ़ अंतरराष्ट्रीय (IXC), सड़क से लगभग 20 मिनट · चंडीगढ़ रेलवे स्टेशन लगभग 3 किमी दूर है।",
      "Guests stay from 28 February to 2 March 2027.": "मेहमानों का ठहराव 28 फ़रवरी से 2 मार्च 2027 तक।",
      "Please confirm your presence on WhatsApp by 31 January 2027, so we can plan your stay with care.": "कृपया 31 जनवरी 2027 तक व्हाट्सऐप पर अपनी उपस्थिति की पुष्टि करें, ताकि हम आपके ठहरने की व्यवस्था अच्छे से कर सकें।",
      "Hyatt Regency Chandigarh": "हयात रीजेंसी चंडीगढ़",
      "Chandigarh": "चंडीगढ़",
      "The Palms Banquet Resort, Zirakpur": "द पाम्स बैंक्वेट रिज़ॉर्ट, ज़ीरकपुर",
      "Garden Escape by La Palacio, Zirakpur": "गार्डन एस्केप बाय ला पलासियो, ज़ीरकपुर",
      "Chandigarh & Zirakpur": "चंडीगढ़ और ज़ीरकपुर",
      "1st March": "1 मार्च",
      "Monday": "सोमवार"
  },

  weather: { place: "Chandigarh & Zirakpur", lat: 30.7333, lon: 76.7794 },

  show: {
    weather: true, addAll: true, happening: true, help: true, concierge: true, photos: true, hindi: true, homescreen: true, welcome: true, reveal: true, families: true, countdown: true,
    events: true, wardrobe: true, venue: true, gallery: true, rsvp: true, contacts: true
  }
};
