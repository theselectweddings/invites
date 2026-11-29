/* The Select · guest extras (standard on every invite)
   1. "Add all events to your calendar" – one tap, uses events.ics (tools/make_ics.js)
   2. "Happening now" strip during the wedding + team announcements from news.json
   3. "Need help?" button during the wedding week – WhatsApp help desk, nearest hospital and pharmacy, emergency number
   4. "Share your photos" – shared album link + QR (images/photos-qr.png, tools/make_photo_qr.py); hidden until photos.album is set
   5. Thank-you mode – after the wedding the invite becomes a thank-you note from the couple
   You should not need to edit this file. */
(function () {
  'use strict';
  var W = window.WEDDING || {}, show = W.show || {};
  function $(s, r) { return (r || document).querySelector(s); }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  var now = new Date(), MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* events in time order */
  var evs = [];
  (W.days || []).forEach(function (d) { (d.events || []).forEach(function (e) {
    if (!e.start) return; var t = new Date(e.start); if (isNaN(t)) return;
    evs.push({ e: e, t: t, end: e.end ? new Date(e.end) : new Date(t.getTime() + 4 * 36e5) });
  }); });
  evs.sort(function (a, b) { return a.t - b.t; });
  var first = evs[0], last = evs[evs.length - 1];
  function hourTxt(iso) { var h = parseInt(iso.slice(11, 13), 10) || 0, m = parseInt(iso.slice(14, 16), 10) || 0; return (h % 12 || 12) + (m ? ':' + ('0' + m).slice(-2) : '') + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function dayTxt(iso) { var d = new Date(iso.slice(0, 10) + 'T12:00:00'); return DAY[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  var venueName = (W.venue || {}).name || '';
  var ICON = {
    cal: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>',
    help: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.8h.01"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="#wa"/></svg>',
    hosp: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
    pill: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="m9.5 8.5 5 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    mega: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15 9a3 3 0 0 1 0 6M18 6.5a7 7 0 0 1 0 11"/></svg>',
    dot: '<span class="now__dot" aria-hidden="true"></span>',
    x: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ---------- 5. thank-you mode (after the wedding) ---------- */
  var TH = W.thanks || {};
  var after = !!last && now > new Date(last.end.getTime() + (TH.afterHours != null ? TH.afterHours : 12) * 36e5);
  if (/[?&]thanks=1/.test(location.search) && W.preview) after = true;   // preview it
  if (after && TH.enabled !== false) {
    document.documentElement.classList.add('after');
    var msg = TH.message || ('Thank you for being part of our celebrations. Your love, blessings and laughter made these days unforgettable, and we will carry them with us always.');
    var sec = el('section', 'sec thanks'); sec.id = 'thanks';
    sec.innerHTML = '<h2 class="head"><span>Thank you</span></h2><p class="thanks__msg"></p><p class="thanks__sig"></p>';
    $('.thanks__msg', sec).textContent = msg;
    $('.thanks__sig', sec).textContent = 'With love, ' + W.couple.first + ' & ' + W.couple.second;
    var welcome = document.getElementById('welcome') || document.getElementById('events');
    if (welcome && welcome.parentNode) welcome.parentNode.insertBefore(sec, welcome);
    var req = $('[data-k="text.request"]'); if (req) req.textContent = 'Thank you for celebrating with us';
    ['reveal', 'countdown', 'rsvp', 'packing', 'wardrobe'].forEach(function (id) { var s = document.getElementById(id); if (s) s.hidden = true; });
    var fp = document.getElementById('footPack'); if (fp) fp.hidden = true;
    var nav = document.getElementById('nav');
    if (nav) [].slice.call(nav.querySelectorAll('a')).forEach(function (a) { if (/#(rsvp|wardrobe|weather)$/.test(a.getAttribute('href'))) a.remove(); });
  }

  /* ---------- 6. concierge mode: from 5 AM (venue time) on the first event day, RSVP becomes the on-site concierge ---------- */
  var concierge = false;
  (function () {
    if (after || !first || show.concierge === false) return;
    var C = W.concierge || {}, iso = first.e.start, tz = (iso.match(/([+-]\d{2}:\d{2}|Z)$/) || ['+05:30'])[0];
    var startAt = new Date(iso.slice(0, 10) + 'T' + (C.from || '05:00') + ':00' + (tz === 'Z' ? 'Z' : tz));
    var forced = /[?&]live=1/.test(location.search) && W.preview;
    if (!forced && (now < startAt || now > last.end)) return;
    concierge = true;
    var num = String(C.number || (W.help || {}).number || (W.rsvp || {}).number || '').replace(/\D/g, '');
    var sec = document.getElementById('rsvp'); if (!sec || !num) return;
    var msg = C.message || ('Hello! This is ___, a guest at ' + W.couple.first + ' & ' + W.couple.second + "'s wedding (room no. ___). I'd like help with: ");
    var h = $('.head span', sec); if (h) h.textContent = C.title || 'The Select · On-Site Hospitality';
    var intro = $('.rsvp__intro', sec); if (intro) intro.textContent = C.intro || 'For anything you need during your stay or the celebrations, our on-site team is just a message away.';
    var b = document.getElementById('waBtn');
    if (b) {
      b.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17h16M5.5 17a6.5 6.5 0 0 1 13 0M12 10.5V9M10.5 9h3M3 20h18"/></svg><span>' + (C.button || 'Message our concierge') + '</span>';
    }
    var alt = document.getElementById('waAlt'); if (alt) alt.textContent = 'Opens a WhatsApp chat with The Select concierge';
    sec.classList.add('rsvp--concierge');
    var nav = document.getElementById('nav'), na = nav && nav.querySelector('a[href="#rsvp"]'); if (na) na.textContent = 'Concierge';
  })();

  /* ---------- 1. add all events to calendar ---------- */
  (function () {
    var ev = document.getElementById('events');
    if (!ev || after || show.addAll === false || !evs.length) return;
    var wrap = el('p', 'addall');
    var a = el('a', 'pack__link addall__link'); a.href = W.icsFile || 'events.ics';
    a.setAttribute('download', W.couple.first + ' & ' + W.couple.second + ' - wedding events.ics');
    a.innerHTML = ICON.cal + ' <span>Add all events to calendar</span>';
    wrap.appendChild(a);
    fetch(a.href, { method: 'HEAD' }).then(function (r) { if (r.ok) ev.appendChild(wrap); }, function () {});
  })();

  /* ---------- 2. happening now + announcements ---------- */
  (function () {
    if (after || !evs.length || show.happening === false) return;
    var from = new Date(first.t.getTime() - 12 * 36e5), to = last.end;
    var forced = /[?&]live=1/.test(location.search) && W.preview;
    if (!forced && (now < from || now > to)) return;
    var bar = el('div', 'now'); bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite'); bar.hidden = true;
    bar.innerHTML = '<div class="now__in"><span class="now__txt"></span><button type="button" class="now__x" aria-label="Hide">' + ICON.x + '</button></div>';
    document.body.appendChild(bar);
    var closedKey = 'sel-now-closed', news = [];
    $('.now__x', bar).addEventListener('click', function () { bar.hidden = true; document.documentElement.classList.remove('has-now'); try { sessionStorage.setItem(closedKey, $('.now__txt', bar).textContent); } catch (e) {} });
    function venueOf(e) { return e.venue || venueName; }
    function render() {
      var t = new Date(), cur = null, nxt = null;
      evs.forEach(function (x) { if (x.t <= t && t < x.end) cur = x; if (x.t > t && !nxt) nxt = x; });
      var live = news.filter(function (n) { return n && n.text && (!n.until || new Date(n.until) > t) && (!n.from || new Date(n.from) <= t); });
      var html = '';
      if (live.length) html = '<span class="now__tag now__tag--news">' + ICON.mega + '</span><span class="now__msg"></span>';
      else if (cur) html = '<span class="now__tag">' + ICON.dot + 'Now</span><span class="now__msg"></span>';
      else if (nxt) html = '<span class="now__tag">Next</span><span class="now__msg"></span>';
      if (!html) { bar.hidden = true; return; }
      var txt = $('.now__txt', bar); txt.innerHTML = html;
      var m = $('.now__msg', txt);
      if (live.length) m.textContent = live[live.length - 1].text;
      else if (cur) m.textContent = cur.e.name + ' · ' + venueOf(cur.e) + (nxt ? '  ·  Next: ' + nxt.e.name + ', ' + hourTxt(nxt.e.start) : '');
      else m.textContent = nxt.e.name + ' · ' + dayTxt(nxt.e.start) + ', ' + hourTxt(nxt.e.start) + ' · ' + venueOf(nxt.e);
      var closed = null; try { closed = sessionStorage.getItem(closedKey); } catch (e) {}
      var show = closed !== txt.textContent;
      bar.hidden = !show || document.body.classList.contains('locked');
      document.documentElement.classList.toggle('has-now', !bar.hidden);
      if (window.SELECT_I18N) window.SELECT_I18N.apply(bar);
    }
    function load() {
      fetch((W.newsFile || 'news.json') + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : []; })
        .then(function (d) { news = Array.isArray(d) ? d : (d.announcements || []); render(); }, function () { render(); });
    }
    load(); setInterval(load, 120000); setInterval(render, 30000);
    // show once the opening card is gone
    var mo = new MutationObserver(render); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  })();

  /* ---------- 3. need help? ---------- */
  (function () {
    if (after || show.help === false || !evs.length) return;
    var H = W.help || {}, forced = /[?&]live=1/.test(location.search) && W.preview;
    var from = new Date(first.t.getTime() - (H.daysBefore != null ? H.daysBefore : 7) * 864e5);
    if (!forced && (now < from || now > last.end)) return;
    var num = String((concierge && (W.concierge || {}).number) || H.number || (W.rsvp || {}).number || '').replace(/\D/g, '');
    var wx = W.weather || {}, lat = H.lat != null ? H.lat : wx.lat, lon = H.lon != null ? H.lon : wx.lon;
    var near = function (what) { return lat != null ? 'https://www.google.com/maps/search/' + encodeURIComponent(what) + '/@' + lat + ',' + lon + ',14z' : 'https://www.google.com/maps/search/' + encodeURIComponent(what + ' near ' + venueName); };
    var emerg = H.emergency || '112';
    var btn = el('button', 'help'); btn.type = 'button'; btn.innerHTML = ICON.help + '<span>Need help?</span>';
    var box = el('div', 'helpbox'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Need help?');
    var msg = encodeURIComponent((concierge && (W.concierge || {}).message) || ('Hello! This is ___, a guest at ' + W.couple.first + ' & ' + W.couple.second + "'s wedding (room no. ___). I'd like help with: "));
    box.innerHTML = '<div class="helpbox__card"><button type="button" class="helpbox__x" aria-label="Close">' + ICON.x + '</button>' +
      '<p class="helpbox__h">Need help?</p><p class="helpbox__s">The Select team is here for you, all through the celebrations.</p>' +
      (num ? '<a class="helpbox__row helpbox__row--main" target="_blank" rel="noopener" href="https://wa.me/' + num + '?text=' + msg + '">' + ICON.wa + '<span><b>' + (concierge ? 'Message our concierge' : 'WhatsApp the help desk') + '</b><i>Travel, rooms, timings, anything at all</i></span></a>' : '') +
      '<a class="helpbox__row" target="_blank" rel="noopener" href="' + near('hospital') + '">' + ICON.hosp + '<span><b>Nearest hospital</b><i>Opens in Google Maps</i></span></a>' +
      '<a class="helpbox__row" target="_blank" rel="noopener" href="' + near('pharmacy') + '">' + ICON.pill + '<span><b>Nearest pharmacy</b><i>Opens in Google Maps</i></span></a>' +
      '<a class="helpbox__row" href="tel:' + emerg + '">' + ICON.phone + '<span><b>Emergency: ' + emerg + '</b><i>Police, fire and ambulance</i></span></a>' +
      '</div>';
    document.body.appendChild(btn); document.body.appendChild(box);
    function open() { box.hidden = false; requestAnimationFrame(function () { box.classList.add('on'); }); if (window.SELECT_I18N) window.SELECT_I18N.apply(box); }
    function close() { box.classList.remove('on'); setTimeout(function () { box.hidden = true; }, 220); }
    btn.addEventListener('click', open);
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.helpbox__x')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  })();

  /* ---------- 4. share your photos ---------- */
  (function () {
    var P = W.photos || {};
    if (!P.album || show.photos === false) return;
    var sec = el('section', 'sec photos'); sec.id = 'photos';
    sec.innerHTML = '<h2 class="head"><span>' + (after ? 'Our photos' : 'Share your photos') + '</span></h2>' +
      '<p class="photos__lede"></p>' +
      '<div class="photos__box">' + (P.qr === false ? '' : '<img class="photos__qr" alt="QR code for the shared album" src="' + (P.qr || 'images/photos-qr.png') + '" width="180" height="180">') +
      '<div class="photos__side"><p class="photos__how">Scan the code, or tap below</p><a class="pack__link photos__link" target="_blank" rel="noopener">Open the shared album</a>' +
      (P.hashtag ? '<p class="photos__tag"></p>' : '') + '</div></div>';
    $('.photos__lede', sec).textContent = after ? 'Relive the celebrations, and add any photos you took.' : 'Captured a lovely moment? Add your photos and videos to our shared album, so we can all relive the celebrations together.';
    $('.photos__link', sec).href = P.album;
    if (P.hashtag) $('.photos__tag', sec).textContent = P.hashtag;
    var anchor = document.getElementById('gallery');
    var rsvp = document.getElementById('rsvp');
    var target = after ? document.getElementById('thanks') : (rsvp || anchor);
    if (target && target.parentNode) { if (after) target.parentNode.insertBefore(sec, target.nextSibling); else target.parentNode.insertBefore(sec, target); }
    var nav = document.getElementById('nav');
    if (nav) { var a = el('a', '', 'Photos'); a.href = '#photos'; var r = nav.querySelector('a[href="#rsvp"]'); nav.insertBefore(a, r || null); }
  })();

  /* ---------- 7. add to home screen (phones only) ---------- */
  (function () {
    if (show.homescreen === false) return;
    var hasManifest = document.querySelector('link[rel="manifest"]');
    if (!hasManifest) return;
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
    var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua), standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var forced = /[?&]a2hs=(ios|android)/.exec(location.search); if (forced && W.preview) { ios = forced[1] === 'ios'; android = !ios; standalone = false; }
    if (standalone || (!ios && !android)) return;
    var KEY = 'sel-a2hs-' + location.pathname, until = 0;
    try { until = +localStorage.getItem(KEY) || 0; } catch (e) {}
    if (!forced && Date.now() < until) return;
    var deferred = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
    var inApp = /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(ua) || (ios && !/Safari/.test(ua));
    var share = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 15V3m-4 4 4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
    var dots = '<b style="font-size:20px;line-height:0;vertical-align:-2px">⋮</b>';
    function steps() {
      if (ios && inApp) return '<li>Open this invite in <b>Safari</b> (tap ⋯ or the compass, then “Open in Safari”)</li><li>Tap ' + share + ' <b>Share</b>, then <b>Add to Home Screen</b></li>';
      if (ios) return '<li>Tap ' + share + ' <b>Share</b> at the bottom of Safari</li><li>Scroll down and tap <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li>';
      return '<li>Tap ' + dots + ' <b>menu</b> at the top right of Chrome</li><li>Tap <b>Add to Home screen</b> (or <b>Install app</b>)</li><li>Tap <b>Add</b></li>';
    }
    function showBox() {
      if (document.body.classList.contains('locked')) return;
      var box = el('div', 'helpbox a2hs'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Add to home screen');
      var icon = (document.querySelector('link[rel="apple-touch-icon"]') || {}).href || '';
      box.innerHTML = '<div class="helpbox__card"><button type="button" class="helpbox__x" aria-label="Close">' + ICON.x + '</button>' +
        '<div class="a2hs__top">' + (icon ? '<img class="a2hs__icon" alt="" src="' + icon + '">' : '') +
        '<div><p class="helpbox__h a2hs__h">Keep our invitation handy</p><p class="helpbox__s a2hs__s">Add it to your home screen: events, venues, weather and live updates, one tap away.</p></div></div>' +
        '<div class="a2hs__do"></div><button type="button" class="a2hs__later">Not now</button></div>';
      var doBox = $('.a2hs__do', box);
      if (deferred) {
        var b = el('button', 'pack__link a2hs__btn'); b.type = 'button'; b.textContent = 'Add to home screen';
        b.addEventListener('click', function () { deferred.prompt(); deferred.userChoice.then(function () { close(30); }); });
        doBox.appendChild(b);
      } else doBox.innerHTML = '<ol class="a2hs__steps">' + steps() + '</ol>';
      document.body.appendChild(box);
      requestAnimationFrame(function () { box.classList.add('on'); });
      if (window.SELECT_I18N) window.SELECT_I18N.apply(box);
      function close(days) { try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) {} box.classList.remove('on'); setTimeout(function () { box.remove(); }, 220); }
      box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.helpbox__x') || e.target.closest('.a2hs__later')) close(14); });
    }
    // offer it once the guest has opened the card and looked around a little
    var shown = false;
    function maybe() { if (shown || document.body.classList.contains('locked')) return; if (window.scrollY > window.innerHeight * 1.2) { shown = true; setTimeout(showBox, 1200); window.removeEventListener('scroll', maybe); } }
    window.addEventListener('scroll', maybe, { passive: true });
    if (forced) setTimeout(function () { var t = setInterval(function () { if (!document.body.classList.contains('locked')) { clearInterval(t); shown = true; showBox(); } }, 300); }, 500);
  })();
})();
