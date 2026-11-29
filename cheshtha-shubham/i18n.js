/* The Select · Hindi version of the invite.
   A small "EN | हिं" switch at the top right. Hindi = the standard words below + the wedding's own
   sentences from wedding.js → hi: { "English sentence": "हिंदी वाक्य", ... }. Names stay as written.
   The choice is remembered on the guest's phone; ?lang=hi opens the invite straight in Hindi.
   You should not need to edit this file (add wedding-specific sentences in wedding.js). */
(function () {
  'use strict';
  var W = window.WEDDING || {};
  if ((W.show || {}).hindi === false) return;

  var DICT = {
    // opening, menu, headings
    'Tap the seal to open': 'खोलने के लिए मुहर पर टैप करें', 'Our wedding': 'हमारी शादी', 'Events': 'कार्यक्रम', 'Wardrobe': 'परिधान',
    'Weather': 'मौसम', 'Venue': 'स्थान', 'RSVP': 'आर.एस.वी.पी.', 'Photos': 'तस्वीरें', 'Gallery': 'गैलरी',
    'Together with their families': 'अपने परिवारों के साथ', 'Save the date': 'तारीख़ याद रखें', 'Scratch the card to reveal': 'कार्ड खुरचकर तारीख़ देखें',
    'Countdown to our wedding': 'हमारी शादी में बस इतना समय बाक़ी', 'Days': 'दिन', 'Hours': 'घंटे', 'Minutes': 'मिनट', 'Seconds': 'सेकंड',
    'The celebrations have begun': 'उत्सव शुरू हो चुका है', 'With love from our families': 'हमारे परिवारों के प्यार के साथ',
    'Wedding events': 'शादी के कार्यक्रम', 'Wardrobe planner': 'परिधान योजना', '+ Add to calendar': '+ कैलेंडर में जोड़ें',
    '📍 Get directions': '📍 रास्ता देखें', 'Get directions': 'रास्ता देखें', 'Add all events to calendar': 'सभी कार्यक्रम कैलेंडर में जोड़ें',
    'Not sure what to bring?': 'क्या साथ लाना है, पता नहीं?', 'Download the packing list': 'पैकिंग सूची डाउनलोड करें',
    'Kindly RSVP': 'कृपया अपनी उपस्थिति की पुष्टि करें', 'Confirm on WhatsApp': 'व्हाट्सऐप पर पुष्टि करें',
    'Opens the WhatsApp chat with the RSVP team': 'आर.एस.वी.पी. टीम से व्हाट्सऐप पर बात होगी',
    'Need anything?': 'कुछ चाहिए?', 'Planned with love by': 'प्यार से आयोजित', 'Thank you': 'धन्यवाद',
    'Thank you for celebrating with us': 'हमारे साथ उत्सव मनाने के लिए धन्यवाद',
    // weather widget
    'Typical for these dates': 'इन तारीख़ों का सामान्य मौसम', 'Live forecast': 'ताज़ा पूर्वानुमान',
    'Keep an umbrella handy': 'छाता साथ रखें', 'Snow likely, so dress warmly': 'बर्फ़ की संभावना, गर्म कपड़े पहनें',
    'Cold night, so bring a warm shawl or jacket': 'ठंडी रात, गर्म शॉल या जैकेट साथ रखें', 'Chilly, so bring a warm layer': 'ठंड है, एक गर्म परत साथ रखें',
    'Cool evening, so bring a shawl': 'शाम ठंडी होगी, शॉल साथ रखें', 'Mild and fresh, so bring a light layer': 'हल्की ठंडक, एक हल्की परत साथ रखें',
    'Pleasant evening, light layers are perfect': 'सुहानी शाम, हल्के कपड़े बढ़िया रहेंगे', 'Bright and pleasant, light fabrics are perfect': 'धूप और सुहाना मौसम, हल्के कपड़े बढ़िया रहेंगे',
    'Pleasant, light fabrics are perfect': 'सुहाना मौसम, हल्के कपड़े बढ़िया रहेंगे', 'Warm evening, breathable fabrics': 'गर्म शाम, हवादार कपड़े पहनें',
    'Warm, so choose breathable fabrics': 'गर्मी है, हवादार कपड़े पहनें', 'Hot, so light cottons, sunglasses and water': 'तेज़ गर्मी, सूती कपड़े, धूप का चश्मा और पानी साथ रखें',
    // happening now, help, photos
    'The Select · On-Site Hospitality': 'द सिलेक्ट · ऑन-साइट आतिथ्य', 'For anything you need during your stay or the celebrations, our on-site team is just a message away.': 'ठहरने या उत्सव के दौरान आपको जो भी चाहिए, हमारी ऑन-साइट टीम बस एक संदेश की दूरी पर है।', 'Message our concierge': 'हमारे कंसीयर्ज को संदेश भेजें', 'Opens a WhatsApp chat with The Select concierge': 'द सिलेक्ट कंसीयर्ज से व्हाट्सऐप पर बात होगी', 'Concierge': 'कंसीयर्ज', 'Keep our invitation handy': 'हमारा निमंत्रण हमेशा पास रखें', 'Add it to your home screen: events, venues, weather and live updates, one tap away.': 'इसे अपनी होम स्क्रीन पर जोड़ें: कार्यक्रम, स्थान, मौसम और ताज़ा जानकारी, बस एक टैप पर।', 'Add to home screen': 'होम स्क्रीन पर जोड़ें', 'Not now': 'अभी नहीं', 'Now': 'अभी', 'Next': 'अगला', 'Need help?': 'मदद चाहिए?', 'The Select team is here for you, all through the celebrations.': 'पूरे उत्सव के दौरान द सिलेक्ट टीम आपकी सेवा में है।',
    'WhatsApp the help desk': 'हेल्प डेस्क से व्हाट्सऐप पर बात करें', 'Travel, rooms, timings, anything at all': 'यात्रा, कमरे, समय — कुछ भी पूछें',
    'Nearest hospital': 'नज़दीकी अस्पताल', 'Nearest pharmacy': 'नज़दीकी दवा की दुकान', 'Opens in Google Maps': 'गूगल मैप्स में खुलेगा',
    'Police, fire and ambulance': 'पुलिस, दमकल और एम्बुलेंस', 'Share your photos': 'अपनी तस्वीरें साझा करें', 'Our photos': 'हमारी तस्वीरें',
    'Scan the code, or tap below': 'कोड स्कैन करें, या नीचे टैप करें', 'Open the shared album': 'साझा एल्बम खोलें',
    'Captured a lovely moment? Add your photos and videos to our shared album, so we can all relive the celebrations together.': 'कोई प्यारा पल कैद किया? अपनी तस्वीरें और वीडियो हमारे साझा एल्बम में जोड़ें, ताकि हम सब इन यादों को फिर से जी सकें।',
    'Relive the celebrations, and add any photos you took.': 'उत्सव की यादें ताज़ा करें, और अपनी खींची तस्वीरें भी जोड़ें।',
    // wardrobe colours
    'Red': 'लाल', 'Marigold': 'गेंदा', 'Coral': 'मूंगा', 'Maroon': 'मैरून', 'Black': 'काला', 'Navy': 'गहरा नीला', 'Emerald': 'पन्ना हरा',
    'Gold': 'सुनहरा', 'Silver': 'चाँदी', 'Powder Blue': 'हल्का नीला', 'Blush': 'हल्का गुलाबी', 'Lemon': 'नींबू पीला', 'Mint': 'पुदीना हरा',
    'Lilac': 'हल्का बैंगनी', 'Bottle Green': 'गहरा हरा', 'Ivory': 'हाथीदांत सफ़ेद', 'Peach': 'आड़ू', 'Pistachio': 'पिस्ता हरा', 'Rani Pink': 'रानी गुलाबी',
    'Turmeric': 'हल्दी पीला', 'Royal Blue': 'शाही नीला', 'Purple': 'बैंगनी', 'Wine': 'वाइन', 'Champagne': 'शैम्पेन', 'Rose': 'गुलाबी',
    // common event names
    'Mehndi': 'मेहंदी', 'Mehndi Lunch': 'मेहंदी लंच', 'Sangeet': 'संगीत', 'Engagement & Sangeet': 'सगाई और संगीत', 'Haldi': 'हल्दी',
    'Haldi Brunch': 'हल्दी ब्रंच', 'Wedding': 'शादी', 'Wedding Ceremony': 'विवाह समारोह', 'Cocktail': 'कॉकटेल', 'Reception': 'रिसेप्शन',
    'After Party': 'आफ़्टर पार्टी', 'Engagement': 'सगाई', 'Pheras': 'फेरे', 'Welcome Lunch': 'स्वागत लंच', 'Welcome Dinner': 'स्वागत डिनर',
    // dates
    'January': 'जनवरी', 'February': 'फ़रवरी', 'March': 'मार्च', 'April': 'अप्रैल', 'May': 'मई', 'June': 'जून', 'July': 'जुलाई', 'August': 'अगस्त',
    'September': 'सितंबर', 'October': 'अक्टूबर', 'November': 'नवंबर', 'December': 'दिसंबर', 'Monday': 'सोमवार', 'Tuesday': 'मंगलवार',
    'Wednesday': 'बुधवार', 'Thursday': 'गुरुवार', 'Friday': 'शुक्रवार', 'Saturday': 'शनिवार', 'Sunday': 'रविवार',
    'st': '', 'nd': '', 'rd': '', 'th': ''
  };
  var WORD = { Jan: 'जनवरी', Feb: 'फ़रवरी', Mar: 'मार्च', Apr: 'अप्रैल', Jun: 'जून', Jul: 'जुलाई', Aug: 'अगस्त', Sep: 'सितंबर', Oct: 'अक्टूबर', Nov: 'नवंबर', Dec: 'दिसंबर',
    January: 'जनवरी', February: 'फ़रवरी', March: 'मार्च', April: 'अप्रैल', June: 'जून', July: 'जुलाई', August: 'अगस्त', September: 'सितंबर', October: 'अक्टूबर', November: 'नवंबर', December: 'दिसंबर',
    Monday: 'सोमवार', Tuesday: 'मंगलवार', Wednesday: 'बुधवार', Thursday: 'गुरुवार', Friday: 'शुक्रवार', Saturday: 'शनिवार', Sunday: 'रविवार',
    onwards: 'से', AM: 'सुबह', PM: 'शाम', Now: 'अभी', Next: 'अगला', updated: 'अपडेट', live: 'ताज़ा', from: 'से' };
  var own = W.hi || {};
  Object.keys(own).forEach(function (k) { DICT[k] = own[k]; });

  var KEY = 'sel-lang', lang = 'en';
  try { lang = (new URLSearchParams(location.search).get('lang')) || localStorage.getItem(KEY) || 'en'; } catch (e) {}
  if (lang !== 'hi') lang = 'en';

  function tr(s) {
    var t = s.trim(); if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, t)) return s.replace(t, DICT[t]);
    // short mixed strings (dates, times, "Next: …"): translate word by word
    if (t.length < 90) {
      var out = t.replace(/\b(\d{1,2})(:\d{2})?\s?(AM|PM)\b/g, function (m, h, mm, ap) {
          var H = (+h % 12) + (ap === 'PM' ? 12 : 0), part = H < 12 ? 'सुबह' : H < 16 ? 'दोपहर' : H < 19 ? 'शाम' : 'रात';
          return part + ' ' + h + (mm || '') + ' बजे'; })
        .replace(/[A-Za-z][A-Za-z ]*[A-Za-z]|[A-Za-z]/g, function (w) { return DICT[w] != null ? DICT[w] : (WORD[w] || w); })
        .replace(/(\d)(st|nd|rd|th)\b/g, '$1');
      if (out !== t) return s.replace(t, out);
    }
    return null;
  }
  var ATTR = ['aria-label', 'title', 'alt'];
  function apply(root) {
    if (lang !== 'hi' || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.closest('script,style,#studio,.gf-name,.names,.foot__names,[data-k="couple.first"],[data-k="couple.second"],.no-tr')) continue;
      list.push(n);
    }
    list.forEach(function (n) { if (n._tr === n.textContent) return; var r = tr(n.textContent); if (r != null) { n.textContent = r; } n._tr = n.textContent; });
    if (root.querySelectorAll) [].slice.call(root.querySelectorAll('[aria-label],[title],[alt]')).forEach(function (e) {
      ATTR.forEach(function (a) { var v = e.getAttribute(a); if (v && DICT[v]) e.setAttribute(a, DICT[v]); });
    });
  }
  window.SELECT_I18N = { apply: apply, lang: lang };

  // the switch
  var sw = document.createElement('div'); sw.className = 'lang no-tr'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Language');
  sw.innerHTML = '<button type="button" data-l="en" lang="en">EN</button><button type="button" data-l="hi" lang="hi">हिं</button>';
  [].slice.call(sw.querySelectorAll('button')).forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === lang));
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-l'); if (l === lang) return;
      try { localStorage.setItem(KEY, l); } catch (e) {}
      var u = new URL(location.href); u.searchParams.delete('lang'); if (l === 'hi') u.searchParams.set('lang', 'hi');
      location.replace(u.toString());
    });
  });
  document.body.appendChild(sw);

  if (lang === 'hi') {
    document.documentElement.lang = 'hi'; document.documentElement.classList.add('lang-hi');
    var f = document.createElement('link'); f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi:ital@0;1&family=Noto+Sans+Devanagari:wght@400;500&display=swap';
    document.head.appendChild(f);
    apply(document.body);
    var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { [].slice.call(m.addedNodes).forEach(function (n) { apply(n.nodeType === 3 ? n.parentNode : n); }); if (m.type === 'characterData') apply(m.target.parentNode); }); });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
})();
