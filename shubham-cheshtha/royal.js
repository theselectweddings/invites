/* The Select · "royal" skin: navy, gold and ruby palace design (theme.skin: "royal").
   Runs after app.js; dresses the finished page. You should not need to edit this file. */
(function () {
  'use strict';
  var W = window.WEDDING || {}; if ((W.theme || {}).skin !== 'royal') return;
  var root = document.documentElement; root.classList.add('royal');
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function $(s) { return document.querySelector(s); }
  /* the palace frame: top, stretching middle and base, with flickering candles (x, y in % of the base picture) */
  var CANDLES = { a: [[5.6, 31.5, 9], [17, 47.5, 8], [27.5, 49.5, 6]], b: [[8.8, 24, 7], [20.2, 43.5, 7], [41.3, 46.3, 5]] };
  function frame(kind) {
    var f = el('div', 'pf pf--' + kind); f.setAttribute('aria-hidden', 'true');
    f.appendChild(el('i', 'pf__mid')); f.appendChild(el('i', 'pf__top'));
    var b = el('i', 'pf__base');
    CANDLES[kind].forEach(function (c, k) { [c[0], 100 - c[0]].forEach(function (x, m) {
      var g = el('b', 'pf__glow'); g.style.cssText = 'left:' + x + '%;top:' + c[1] + '%;width:' + c[2] * 2 + '%;animation-delay:-' + (k * .7 + m * 1.1) + 's;animation-duration:' + (2.3 + k * .5 + m * .3) + 's'; b.appendChild(g);
    }); });
    f.appendChild(b); return f;
  }
  function corners(host) { ['tl', 'tr'].forEach(function (k) { host.insertBefore(el('i', 'rc rc--' + k), host.firstChild); }); }

  /* first page: border on each door, the ribbon runs from top to bottom behind the seal */
  ['l', 'r'].forEach(function (s) {
    var face = $('.gf-door--' + s + ' .gf-face'); if (!face) return;
    face.appendChild(el('i', 'rv-vine')); face.appendChild(el('i', 'rc rc--t')); face.appendChild(el('i', 'rc rc--b'));
  });

  /* hero */
  var hero = $('.hero'), nav = $('#nav');
  hero.insertBefore(frame('b'), hero.firstChild);
  var stage = el('div', 'hero__in'); [].slice.call(hero.children).forEach(function (c) { if (!c.matches('.pf,.nav,.art')) stage.appendChild(c); });
  // parents under each name
  [['couple.first', 'firstParents'], ['couple.second', 'secondParents']].forEach(function (x) {
    var nm = stage.querySelector('.names [data-k="' + x[0] + '"]'), ls = (W.couple || {})[x[1]] || []; if (!nm || !ls.length) return;
    var p = el('small', 'names__par'); ls.forEach(function (l, i) { if (i) p.appendChild(document.createTextNode(' ')); p.appendChild(el('span', '', l)); }); nm.insertAdjacentElement('afterend', p);
  });
  hero.appendChild(stage); hero.classList.add('band-blue');
  if (nav) hero.parentNode.insertBefore(nav, hero.nextSibling);

  /* the frame alone: arch, pillars and corners with plain navy inside */
  function plainFrame() {
    var f = el('div', 'pf pf--a pf--plain'); f.setAttribute('aria-hidden', 'true');
    ['pf__mid', 'pf__top', 'pf__c pf__c--l', 'pf__c pf__c--r'].forEach(function (c) { f.appendChild(el('i', c)); }); return f;
  }
  /* the card turns over slowly: event in front, that event's wardrobe on the back (art.eventFlip: false switches it off).
     It turns once by itself when a guest reaches it, then back again; a tap turns it at any time. */
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function wardrobeFor(ev) {
    var nm = (ev.name || '').toLowerCase();
    return (W.wardrobe || []).filter(function (w) { return w.image && nm.indexOf((w.event || '').toLowerCase()) > -1; })[0];
  }
  function flip(front, ev, k) {
    var w = (W.art || {}).eventFlip === false ? null : wardrobeFor(ev); if (!w) return front;
    var card = el('div', 'fcard'), inner = el('div', 'fcard__in'), back = el('article', 'evp evp--back');
    corners(back); ['bl', 'br'].forEach(function (c) { back.appendChild(el('i', 'rc rc--' + c)); });
    var t = el('div', 'evb');
    t.appendChild(el('p', 'evb__k', 'What to wear')); t.appendChild(el('p', 'evb__ev', ev.name)); t.appendChild(el('h3', 'evb__th', w.theme || w.event));
    var im = el('img', 'evb__img'); im.src = w.image; im.alt = 'Outfit inspiration for ' + ev.name; im.loading = 'lazy'; t.appendChild(im);
    if (w.note) t.appendChild(el('p', 'evb__note', w.note));
    function btn(x) { var b = el('button', 'evp__turn', x); b.type = 'button'; return b; }
    t.appendChild(btn('Back to event')); back.appendChild(t); front.querySelector('.evp__in').appendChild(btn('See what to wear'));
    inner.appendChild(front); inner.appendChild(back); card.appendChild(inner);
    var on = false, timer, done = still;
    function turn(v) { on = v; card.classList.toggle('on', v); front.inert = v; back.inert = !v; }
    turn(false);
    card.addEventListener('click', function (e) { if (e.target.closest('a')) { done = true; clearTimeout(timer); return; } done = true; clearTimeout(timer); turn(!on); });
    if ('IntersectionObserver' in window && !still) new IntersectionObserver(function (en) {
      clearTimeout(timer); if (done) return;
      if (en[en.length - 1].isIntersecting) timer = setTimeout(function () { turn(true); timer = setTimeout(function () { done = true; turn(false); }, 7500); }, 3600 + (k % 2 ? 0 : 1200));
      else if (on) { done = true; turn(false); }
    }, { threshold: .7 }).observe(card);
    return card;
  }
  /* one framed page per event · art.eventScenes: true brings back the palace scene and the event icons */
  var scenes = (W.art || {}).eventScenes === true;
  var cols = $('#dayCols'), pages = el('div', 'evps'), n = 0;
  function date(s) { var d = new Date(s.slice(0, 10) + 'T12:00:00'); return d.toLocaleDateString('en-GB', { weekday: 'long' }) + ', ' + d.getDate() + ' ' + d.toLocaleDateString('en-GB', { month: 'long' }); }
  var built = [].slice.call(cols.querySelectorAll('.ev'));
  (W.days || []).forEach(function (day) { (day.events || []).forEach(function (ev) {
    var old = built[n], p = el('article', 'evp band-blue'); p.appendChild(scenes ? frame(n % 2 ? 'b' : 'a') : plainFrame()); if (!scenes) p.classList.add('evp--plain'); n++;
    var t = el('div', 'evp__in');
    t.appendChild(el('p', 'evp__date', ev.start ? date(ev.start) : day.date));
    t.appendChild(el('h3', 'evp__name', ev.name));
    t.appendChild(el('p', 'evp__time', ev.time));
    var vn = el('p', 'evp__venue'), place = ev.venue || (W.venue || {}).name;
    function mapLink(c, x) { var a = el('a', c, x); a.href = ev.map; a.target = '_blank'; a.rel = 'noopener'; return a; }
    if (ev.map) { var va = mapLink('evp__vlink', place); va.setAttribute('aria-label', place + ', open in Google Maps'); vn.appendChild(va); } else vn.textContent = place;
    t.appendChild(vn);
    if (ev.dress) t.appendChild(el('p', 'evp__dress', 'Dress code · ' + ev.dress));
    if (ev.map) t.appendChild(mapLink('evp__turn evp__go', 'View venue'));   // opens the venue in Google Maps: photos and directions
    p.appendChild(t);
    if (scenes && ev.picture) { var im = el('img', 'evp__pic'); im.src = ev.picture; im.alt = ''; im.loading = 'lazy'; p.appendChild(im); }
    var links = old && old.querySelector('.ev__links'); if (links) { links.classList.add('evp__links'); if (ev.map) [].slice.call(links.querySelectorAll('a')).forEach(function (a) { if (a.href.indexOf('google.com/maps') > -1) a.remove(); }); p.appendChild(links); }
    pages.appendChild(flip(p, ev, n));
  }); });
  cols.parentNode.replaceChild(pages, cols); pages.id = 'dayCols';

  /* childhood photos: one framed picture that turns by itself to the next (tap, swipe or use the dots as well) */
  (function () {
    var list = (W.childhood || {}).photos || [], old = $('#childhood .kids'), dots = $('#kidsDots'); if (!old || !list.length) return;
    var box = el('div', 'turner'), inn = el('div', 'turner__in'), faces = [0, 1].map(function (k) { var f = el('div', 'turner__f' + (k ? ' turner__f--b' : '')), im = el('img'); im.width = 960; im.height = 1200; im.alt = ''; f.appendChild(im); inn.appendChild(f); return im; });
    box.appendChild(inn); box.tabIndex = 0; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'Childhood photos of the couple, show the next photo');
    old.parentNode.replaceChild(box, old); dots.innerHTML = '';
    var cur = 0, ang = 0, side = 0, timer, busy = false, seen = false;
    faces[0].src = list[0]; list.forEach(function (s) { new Image().src = s; });
    var ds = list.map(function (s, k) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (k + 1)); b.addEventListener('click', function () { if (k !== cur) go(k, k > cur ? 1 : -1); }); dots.appendChild(b); return b; });
    function mark() { ds.forEach(function (b, k) { b.setAttribute('aria-current', String(k === cur)); }); }
    function plan() { clearTimeout(timer); if (seen && !still && list.length > 1) timer = setTimeout(function () { go(cur + 1, 1); }, 4200); }
    function go(k, dir) {
      if (busy) return; busy = true; cur = (k + list.length) % list.length; mark();
      var im = faces[1 - side]; im.src = list[cur];
      var start = function () { side = 1 - side; ang -= 180 * dir; inn.style.transform = 'rotateY(' + ang + 'deg)'; setTimeout(function () { busy = false; plan(); }, still ? 0 : 1700); };
      if (im.decode) im.decode().then(start, start); else start();
    }
    mark();
    var x0 = null, moved = false;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
    box.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 36) { moved = true; go(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); } }, { passive: true });
    box.addEventListener('click', function () { if (moved) { moved = false; return; } go(cur + 1, 1); });
    box.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(cur + 1, 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, -1); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { seen = en[en.length - 1].isIntersecting; plan(); }, { threshold: .4 }).observe(box);
  })();

  /* footer: the palace walk */
  var foot = $('.foot'); foot.classList.add('band-blue'); var sc = frame('a'); sc.classList.add('pf--foot'); foot.appendChild(sc); corners(foot);

  /* sections in turn: beige, blue, beige … ; some belong together */
  var WITH_PREVIOUS = { reveal: 1, wardrobe: 1, packing: 1, rsvp: 1, contacts: 1 };
  function bands() {
    var blue = true, first = true, last = '';
    [].slice.call(document.querySelectorAll('main > .sec')).forEach(function (s) {
      if (s.hidden) return;
      if (first || !WITH_PREVIOUS[s.id] || ((s.id === 'wardrobe' || s.id === 'packing') && last === 'events')) blue = !blue; first = false; last = s.id;
      var was = s.classList.contains('band-blue');
      s.classList.toggle('band-blue', blue); s.classList.toggle('band-beige', !blue);
      if (blue && !s.querySelector(':scope > .rc') && s.id !== 'events') corners(s);
      if (!blue && was) [].slice.call(s.querySelectorAll(':scope > .rc')).forEach(function (c) { c.remove(); });
    });
  }
  bands();
  new MutationObserver(bands).observe($('#invite'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
