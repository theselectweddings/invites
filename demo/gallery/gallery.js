// Wedding photo galleries for the Our Celebrations page.
// Photos live in demo/gallery/<slug>/ (large) and <slug>/t/ (small); the list is gallery.json.
(function () {
  var NAMES = {
    'Arvin & Incia': 'arvin-incia', 'Kaveri & Nitin': 'kaveri-nitin', 'Pranav & Alisha': 'pranav-alisha',
    'Mehak & Ayush': 'mehak-ayush', 'Sabrina & Joshua': 'sabrina-joshua', 'Gurbir & Upinder': 'gurbir-upinder',
    'Asmir & Sandy': 'asmir-sandy', 'Raghav & Charvi': 'raghav-charvi', 'Abhishek & Parasha': 'abhishek-parasha',
    'Shubhangana & Yatharth': 'shubhangana-yatharth', 'Karan V Grover & Poppy Jabbal': 'karan-poppy', 'Sarah & Ashu': 'sarah-ashu', 'Divya & Madhav': 'divya-madhav',
    'Manpreet & Bianca': 'manpreet-bianca', 'Nikita & Karan': 'nikita-karan', 'Rahul & Aarushi': 'rahul-aarushi',
    'Aatish & Shveta': 'aatish-shveta', 'Kanav & Vaini': 'kanav-vaini', 'Govinda & Sukhvinder': 'govinda-sukhvinder',
    'Chirag & Vani': 'chirag-vani', 'Mudit & Malika': 'mudit-malika', 'Abhinav & Mehak': 'abhinav-mehak'
  };
  var BASE = 'gallery/';
  var css = document.createElement('style');
  css.textContent =
    '#gal{position:fixed;inset:0;z-index:10000;background:#F8F5F0;overflow-y:auto;display:none;-webkit-overflow-scrolling:touch}' +
    '#gal.show{display:block}' +
    '#gal .gh{position:sticky;top:0;z-index:2;background:rgba(248,245,240,.96);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:space-between;padding:18px 40px;border-bottom:1px solid #E6DED3}' +
    '#gal .gh p{margin:0;font:400 11px Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#7A5F36}' +
    '#gal .gh h2{margin:2px 0 0;font:400 34px/1.1 "Cormorant Garamond",Georgia,serif;color:#1F1B18}' +
    '#gal .gx{width:44px;height:44px;border:1px solid #D9CFC2;border-radius:50%;background:transparent;font:300 24px/1 Jost,sans-serif;color:#1F1B18;cursor:pointer}' +
    '#gal .gb{max-width:1240px;margin:0 auto;padding:36px 40px 80px}' +
    '#gal h4{margin:34px 0 16px;font:400 12px Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#7A5F36}' +
    '#gal h4:first-child{margin-top:0}' +
    '#gal .gg{columns:3 300px;column-gap:14px}' +
    '#gal .gg img{width:100%;display:block;margin:0 0 14px;border-radius:3px;cursor:zoom-in;break-inside:avoid;background:#E6DED3;opacity:0;transition:opacity .4s}' +
    '#gal .gg img.in{opacity:1}' +
    '#lb{position:fixed;inset:0;z-index:10003;background:rgba(20,17,15,.97);display:none;align-items:center;justify-content:center;touch-action:pan-y}' +
    '#lb.show{display:flex}#lb img{max-width:92vw;max-height:86vh;object-fit:contain;border-radius:2px;user-select:none}' +
    '#lb button{position:absolute;background:transparent;border:0;color:#F8F5F0;cursor:pointer;font:300 40px/1 Jost,sans-serif;padding:16px}' +
    '#lb .lx{top:10px;right:14px;font-size:34px}#lb .lp{left:8px;top:50%;transform:translateY(-50%)}#lb .ln{right:8px;top:50%;transform:translateY(-50%)}' +
    '#lb .lc{position:absolute;bottom:18px;left:0;right:0;text-align:center;font:400 12px Jost,sans-serif;letter-spacing:.2em;color:#CDBFA8}' +
    '@media(max-width:700px){#gal .gh{padding:14px 18px}#gal .gh h2{font-size:26px}#gal .gb{padding:22px 14px 60px}#gal .gg{columns:2;column-gap:8px}#gal .gg img{margin-bottom:8px}#lb .lp,#lb .ln{display:none}}';
  var REVIEW = /[?&]review\b/.test(location.search);
  var RKEY = 'selectGalleryRemove';
  var marked = {}, covers = {}; try { marked = JSON.parse(localStorage.getItem(RKEY) || '{}'); covers = JSON.parse(localStorage.getItem(RKEY + 'Cover') || '{}'); } catch (e) {}
  function saveMarks() { try { localStorage.setItem(RKEY, JSON.stringify(marked)); localStorage.setItem(RKEY + 'Cover', JSON.stringify(covers)); } catch (e) {} updBar(); }
  if (REVIEW) css.textContent +=
    '#gal .gw{position:relative;break-inside:avoid;margin:0 0 14px}#gal .gw img{margin:0}' +
    '#gal .rx{position:absolute;top:8px;right:8px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(31,27,24,.78);color:#fff;font:300 22px/1 Jost,sans-serif;cursor:pointer;z-index:1}' +
    '#gal .cv{position:absolute;top:8px;left:8px;height:38px;padding:0 12px;border-radius:99px;border:0;background:rgba(31,27,24,.78);color:#E2C894;font:500 12px Jost,sans-serif;letter-spacing:.06em;cursor:pointer;z-index:1}' +
    '#gal .gw.cov img{outline:4px solid #C9A86A;outline-offset:-4px}#gal .gw.cov .cv{background:#C9A86A;color:#1F1B18}' +
    '#gal .gw.off img{opacity:.18!important;filter:grayscale(1)}#gal .gw.off .rx{background:#B3261E}' +
    '#gal .gw.off::after{content:"Will be removed · tap ↺ to keep";position:absolute;left:0;right:0;top:50%;text-align:center;font:500 12px Jost,sans-serif;letter-spacing:.08em;color:#B3261E}' +
    '#rbar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:10002;background:#1F1B18;color:#F8F5F0;border-radius:99px;padding:8px 8px 8px 20px;display:flex;gap:10px;align-items:center;font:14px Jost,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);white-space:nowrap}#rbar *{white-space:nowrap}' +
    '#rbar button{border:0;border-radius:99px;padding:10px 16px;background:#E2C894;color:#1F1B18;font:500 13px Jost,sans-serif;cursor:pointer}#rbar .rc{background:transparent;color:#CDBFA8;padding:10px 8px}' +
    '#lb .lr{bottom:46px;left:50%;transform:translateX(-50%);font:500 13px Jost,sans-serif;letter-spacing:.1em;border:1px solid #E2C894!important;border-radius:99px;padding:10px 18px;color:#E2C894}';
  document.head.appendChild(css);

  var gal = document.createElement('div'); gal.id = 'gal'; gal.setAttribute('role', 'dialog'); gal.setAttribute('aria-modal', 'true');
  gal.innerHTML = '<div class="gh"><div><p></p><h2></h2></div><button class="gx" aria-label="Close">×</button></div><div class="gb"></div>';
  var lb = document.createElement('div'); lb.id = 'lb';
  lb.innerHTML = '<img alt=""><button class="lx" aria-label="Close">×</button><button class="lp" aria-label="Previous">‹</button><button class="ln" aria-label="Next">›</button><div class="lc"></div>' + (REVIEW ? '<button class="lr">Remove this photo</button>' : '');
  document.body.appendChild(gal); document.body.appendChild(lb);

  var data = null, list = [], idx = 0, cur = null;
  function load() { return data ? Promise.resolve(data) : fetch(BASE + 'gallery.json?v=5').then(function (r) { return r.json(); }).then(function (d) { data = d; var have = {}; Object.keys(d).forEach(function (sl) { d[sl].forEach(function (x) { x.photos.forEach(function (f) { have[sl + '/' + f] = 1; }); }); }); var ch = false; Object.keys(marked).forEach(function (k) { if (!have[k]) { delete marked[k]; ch = true; } }); if (ch && REVIEW) saveMarks(); return d; }); }

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { var im = e.target; im.src = im.dataset.src; io.unobserve(im); } });
  }, {rootMargin: '600px'}) : null;

  function open(slug, title, place, push) {
    load().then(function (d) {
      var secs = d[slug]; if (!secs) return;
      cur = slug; list = [];
      gal.querySelector('.gh p').textContent = place || '';
      gal.querySelector('.gh h2').textContent = title;
      var body = gal.querySelector('.gb'); body.innerHTML = '';
      secs.forEach(function (s) {
        if (s.title && secs.length > 1) { var h = document.createElement('h4'); h.textContent = s.title; body.appendChild(h); }
        var g = document.createElement('div'); g.className = 'gg';
        s.photos.forEach(function (p) {
          var im = document.createElement('img'), n = list.length;
          im.alt = title + ' – photo ' + (n + 1); im.loading = 'lazy';
          im.dataset.src = BASE + slug + '/t/' + p;
          im.onload = function () { im.classList.add('in'); };
          im.onclick = function () { show(n); };
          if (io) io.observe(im); else im.src = im.dataset.src;
          var key = slug + '/' + p;
          if (REVIEW) {
            var w = document.createElement('div'); w.className = 'gw' + (marked[key] ? ' off' : ''); w.dataset.key = key;
            var x = document.createElement('button'); x.className = 'rx'; x.textContent = marked[key] ? '↺' : '×'; x.title = 'Remove this photo';
            x.onclick = function (e) { e.stopPropagation(); toggle(key); };
            var cv = document.createElement('button'); cv.className = 'cv'; cv.textContent = covers[slug] === key ? '★ Cover' : '☆ Cover';
            if (covers[slug] === key) w.classList.add('cov');
            cv.onclick = function (e) { e.stopPropagation(); setCover(slug, key); };
            w.appendChild(im); w.appendChild(cv); w.appendChild(x); g.appendChild(w);
          } else g.appendChild(im);
          list.push(BASE + slug + '/' + p);
        });
        body.appendChild(g);
      });
      gal.scrollTop = 0; gal.classList.add('show'); document.documentElement.style.overflow = 'hidden';
      if (push !== false) history.pushState({gal: slug}, '', '#' + slug);
    });
  }
  function close(fromPop) {
    lb.classList.remove('show'); gal.classList.remove('show'); document.documentElement.style.overflow = ''; cur = null;
    if (!fromPop && history.state && history.state.gal) history.back();
  }
  function show(n) {
    idx = (n + list.length) % list.length;
    lb.querySelector('img').src = list[idx];
    lb.querySelector('.lc').textContent = (idx + 1) + ' / ' + list.length;
    lb.classList.add('show');
    [1, -1].forEach(function (k) { var pre = new Image(); pre.src = list[(idx + k + list.length) % list.length]; });
  }
  function toggle(key) {
    if (marked[key]) delete marked[key]; else marked[key] = 1;
    saveMarks();
    var w = gal.querySelector('.gw[data-key="' + key + '"]');
    if (w) { w.classList.toggle('off', !!marked[key]); w.querySelector('.rx').textContent = marked[key] ? '↺' : '×'; }
  }
  function setCover(slug, key) {
    if (covers[slug] === key) delete covers[slug]; else covers[slug] = key;
    saveMarks();
    gal.querySelectorAll('.gw').forEach(function (w) { var on = covers[slug] === w.dataset.key; w.classList.toggle('cov', on); w.querySelector('.cv').textContent = on ? '★ Cover' : '☆ Cover'; });
  }
  var rbar = null;
  function updBar() {
    if (!REVIEW) return;
    var n = Object.keys(marked).length, nc = Object.keys(covers).length;
    if (!rbar) {
      rbar = document.createElement('div'); rbar.id = 'rbar';
      rbar.innerHTML = '<span></span><button class="rs">Copy list</button><button class="rc">Clear</button>';
      document.body.appendChild(rbar);
      rbar.querySelector('.rs').onclick = function () {
        var keys = Object.keys(marked).sort(), cks = Object.keys(covers).sort(), txt = '';
        if (keys.length) txt += 'Please remove these ' + keys.length + ' photos from the demo website:\n' + keys.join('\n');
        if (cks.length) txt += (txt ? '\n\n' : '') + 'Please use these cover photos:\n' + cks.map(function (k) { return covers[k]; }).join('\n');
        var done = function () { rbar.querySelector('.rs').textContent = 'Copied ✓'; setTimeout(function () { rbar.querySelector('.rs').textContent = 'Copy list'; }, 4000); };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { prompt('Copy this list:', txt); });
        else prompt('Copy this list:', txt);
      };
      rbar.querySelector('.rc').onclick = function () { if (confirm('Clear all your marks and cover choices?')) { marked = {}; covers = {}; saveMarks(); gal.querySelectorAll('.gw.cov').forEach(function (w) { w.classList.remove('cov'); w.querySelector('.cv').textContent = '☆ Cover'; }); gal.querySelectorAll('.gw.off').forEach(function (w) { w.classList.remove('off'); w.querySelector('.rx').textContent = '×'; }); } };
    }
    rbar.style.display = (n || nc) ? 'flex' : 'none';
    rbar.querySelector('span').textContent = [n ? n + ' to remove' : '', nc ? nc + (nc === 1 ? ' cover' : ' covers') : ''].filter(Boolean).join(' · ');
  }
  if (REVIEW) {
    updBar();
    var tag = document.createElement('div'); tag.textContent = 'Review mode · × removes a photo · ☆ makes it the cover';
    tag.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;background:#7A5F36;color:#fff;text-align:center;font:500 12px Jost,sans-serif;letter-spacing:.08em;padding:6px';
    document.body.appendChild(tag);
    lb.querySelector('.lr').onclick = function (e) {
      e.stopPropagation(); var key = list[idx].replace(BASE, '');
      if (!marked[key]) toggle(key);
      if (Object.keys(marked).length && list.length > 1) show(idx + 1);
    };
  }
  gal.querySelector('.gx').onclick = function () { close(); };
  lb.querySelector('.lx').onclick = function () { lb.classList.remove('show'); };
  lb.querySelector('.lp').onclick = function (e) { e.stopPropagation(); show(idx - 1); };
  lb.querySelector('.ln').onclick = function (e) { e.stopPropagation(); show(idx + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('show'); });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, {passive: true});
  lb.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('show')) { if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'Escape') lb.classList.remove('show'); }
    else if (gal.classList.contains('show') && e.key === 'Escape') close();
  });
  window.addEventListener('popstate', function () { if (gal.classList.contains('show')) close(true); });

  var cards = {};
  document.querySelectorAll('a').forEach(function (a) {
    var h = a.querySelector('h3'); if (!h) return;
    var name = h.textContent.replace(/\s+/g, ' ').trim(), slug = NAMES[name]; if (!slug) return;
    var p = a.querySelector('p'), place = p ? p.textContent.trim() : '';
    cards[slug] = [name, place];
    a.href = '#' + slug; a.style.cursor = 'pointer';
    a.addEventListener('click', function (e) { e.preventDefault(); open(slug, name, place); });
  });
  var hs = location.hash.slice(1);
  if (cards[hs]) open(hs, cards[hs][0], cards[hs][1], false);
})();
