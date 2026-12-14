// Share-on-WhatsApp tool for The Hills Edition pages: tick items or whole categories, then share.
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.shk{width:22px;height:22px;accent-color:#7A5F36;flex:none;cursor:pointer}' +
    '.card{position:relative}.card .shk{position:absolute;top:8px;right:8px;z-index:3;background:#fff}' +
    '.addrow .shk{margin-right:10px}.addrow{align-items:center}' +
    '.chap summary .shk{margin-left:8px}.shl{font-size:11px;color:#7A5F36;margin-left:4px;white-space:nowrap}' +
    '#shbar{position:fixed;top:0;left:0;right:0;z-index:99999;background:#1F1B18;color:#F8F5F0;padding:10px 14px;display:flex;gap:10px;align-items:center;font:14px Jost,system-ui,sans-serif;transform:translateY(-110%);transition:transform .2s}' +
    '#shbar.show{transform:none}#shbar span{flex:1}#shbar button,#shbar a{height:38px;padding:0 14px;border-radius:6px;border:1px solid #E2C894;background:transparent;color:#E2C894;font:inherit;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}' +
    '#shbar a{background:#E2C894;color:#1F1B18}#shtag{position:fixed;left:8px;bottom:8px;z-index:99998;background:#1F1B18;color:#E2C894;font:11px Jost,sans-serif;padding:3px 8px;border-radius:99px;opacity:.85}';
  document.head.appendChild(css);

  var txt = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var items = [];   // {chap, name, price, note, menu, boxes}
  var chaps = Array.prototype.slice.call(document.querySelectorAll('details.chap'));
  chaps.forEach(function (d, ci) {
    var title = txt(d.querySelector('summary b'));
    var sum = d.querySelector('summary .ct');
    var chapBox = document.createElement('input'); chapBox.type = 'checkbox'; chapBox.className = 'shk'; chapBox.title = 'Select the whole category';
    chapBox.addEventListener('click', function (e) { e.stopPropagation(); });
    var lab = document.createElement('span'); lab.className = 'shl'; lab.textContent = 'whole category';
    if (sum) { sum.appendChild(chapBox); sum.appendChild(lab); }
    var mine = [];
    d.querySelectorAll('.sched').forEach(function (sc) {   // molecular bar packages: one tick per package
      Array.prototype.slice.call(sc.querySelectorAll('b')).forEach(function (b) {
        var row = document.createElement('label'); row.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin:2px 0';
        var bx = document.createElement('input'); bx.type = 'checkbox'; bx.className = 'shk'; bx.title = 'Select to share';
        b.parentNode.insertBefore(bx, b);
        var it = {chap: ci, title: title, name: 'Molecular bar · ' + txt(b.nextElementSibling), price: txt(b), note: '', menu: '', box: bx};
        items.push(it); mine.push(it);
      });
    });
    d.querySelectorAll('.card, .addrow').forEach(function (el) {
      if (txt(el).indexOf('Choose your bar package') === 0) return;
      var name, price, note = '', menu = '';
      if (el.classList.contains('card')) {
        name = txt(el.querySelector('b')); price = txt(el.querySelector('em')); note = txt(el.querySelector(':scope > span'));
        var mb = el.querySelector('.menubtn'); if (mb) menu = new URL(mb.getAttribute('href'), location.href).href;
      } else {
        var sp = el.querySelector(':scope > span'); price = txt(sp && sp.querySelector('em'));
        name = txt(sp).replace(price, '').trim();
        if (!price && name === 'Coconut counters') { name = 'Fresh coconut counter'; price = '₹25,000 per event'; }
      }
      var box = document.createElement('input'); box.type = 'checkbox'; box.className = 'shk'; box.title = 'Select to share';
      box.addEventListener('click', function (e) { e.stopPropagation(); });
      el.classList.contains('card') ? el.appendChild(box) : el.insertBefore(box, el.firstChild);
      var ph = el.querySelector('.ph'), m = ph && /url\(["']?([^"')]+)/.exec(ph.getAttribute('style') || '');
      var it = {chap: ci, title: title, name: name, price: price, note: note, menu: menu, box: box, img: m ? new URL(m[1], location.href).href : ''};
      items.push(it); mine.push(it);
    });
    if (!mine.length) {   // e.g. the molecular bar: share the whole category
      var sched = Array.prototype.slice.call(d.querySelectorAll('.sched b')).map(function (b) { return txt(b) + ' ' + txt(b.nextElementSibling); });
      items.push({chap: ci, title: title, name: title, price: sched.join(' · '), note: '', menu: '', box: chapBox, whole: true});
    } else {
      chapBox.addEventListener('change', function () { mine.forEach(function (it) { it.box.checked = chapBox.checked; }); update(); });
      mine.forEach(function (it) { it.box.addEventListener('change', function () { chapBox.checked = mine.every(function (m) { return m.box.checked; }); update(); }); });
    }
    chapBox.addEventListener('change', update);
  });

  var bar = document.createElement('div'); bar.id = 'shbar';
  bar.innerHTML = '<span id="shcount"></span><button type="button" id="shclr">Clear</button><a id="shwa" href="#" target="_blank" rel="noopener">Share on WhatsApp</a>';
  document.body.appendChild(bar);

  function greet() {
    var h = new Date().getHours();
    try { h = +new Intl.DateTimeFormat('en-GB', {hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata'}).format(new Date()); } catch (e) {}
    return h >= 5 && h < 12 ? 'Good Morning,' : h >= 12 && h < 17 ? 'Good Afternoon,' : 'Good Evening,';
  }
  var ICON = [['effect', '🎆'], ['entertain', '🎶'], ['counter', '🍽️'], ['hamper', '🎁'], ['bar', '🍸'], ['pandit', '🪔'], ['karaj', '🙏'], ['dj', '🎧'], ['décor', '🌸'], ['decor', '🌸']];
  function icon(t) { t = t.toLowerCase(); for (var k = 0; k < ICON.length; k++) if (t.indexOf(ICON[k][0]) > -1) return ICON[k][1]; return '✨'; }
  var LINE = '──────────────';
  // Vendor Instagram pages, matched by the start of the item name. Add new vendors here.
  var INSTA = {
    'The Rich Taste': 'https://www.instagram.com/therichtaste_/',
    'The Chaat Nation': 'https://www.instagram.com/the_chaat_nation/',
    'Shahtoot': 'https://www.instagram.com/shahtoot.in/',
    'Gourmet culinary': 'https://www.instagram.com/kokobakers/',
    'Molecular bar': 'https://www.instagram.com/thedrinksmasters/',
    'Signature molecular bar': 'https://www.instagram.com/thedrinksmasters/'
  };
  function insta(name) { for (var k in INSTA) if (name.indexOf(k) === 0) return INSTA[k]; return ''; }
  var shareText = '', shareFile = null, renderId = 0, picked = [];
  function pkgName() { return (window.PKG || 'The Hills Edition').replace(/&amp;/g, '&').replace(/\s*\([HS]\)\s*$/, ''); }

  function update() {
    picked = items.filter(function (i) { return i.box.checked; });
    bar.classList.toggle('show', picked.length > 0);
    document.getElementById('shcount').textContent = picked.length + (picked.length === 1 ? ' item selected' : ' items selected');
    var body = '', last = -1, igSeen = {};
    picked.forEach(function (i) {
      if (i.chap !== last) { body += (last === -1 ? '\n' : '') + '*' + i.title.toUpperCase() + '*\n\n'; last = i.chap; }
      if (i.whole && i.name === i.title) { var wig = insta(i.name); body += '• ' + (i.price || 'Included in your package') + '\n' + (wig && !igSeen[wig] ? '   Instagram: ' + wig + '\n' : '') + '\n'; if (wig) igSeen[wig] = 1; return; }
      body += '• ' + i.name + (i.price ? ' – *' + i.price + '*' : '') + (i.note ? '\n   _' + i.note + '_' : '') + '\n';
      if (i.menu) body += '   ' + (/Safa/i.test(i.menu) ? 'Safa collection' : 'Menu') + ': ' + i.menu + '\n';
      var ig = insta(i.name); if (ig && !igSeen[ig]) { body += '   Instagram: ' + ig + '\n'; igSeen[ig] = 1; }
      body += '\n';
    });
    shareText = greet() + '\n\nAs discussed, here are your selected options from *' + pkgName() + '*\n' + LINE + '\n' + body +
      LINE + '\n\nWarm regards,\nMichael & Shikha\nThe Select™ – Destination Weddings';
    document.getElementById('shwa').href = 'https://wa.me/?text=' + encodeURIComponent(shareText);
    shareFile = null;
    clearTimeout(update.t);
    if (picked.length) update.t = setTimeout(render, 250);
  }

  // ---- Branded picture of the selection ----
  var fontsReady = null;
  function loadFonts() {
    if (fontsReady) return fontsReady;
    var base = new URL('../explore/img/', document.currentScript ? document.currentScript.src : location.href).href;
    try {
      var fs = [new FontFace('ShCor', 'url(' + new URL('/explore/img/cor.woff2', location.origin).href + ')'),
                new FontFace('ShJost', 'url(' + new URL('/explore/img/jost.woff2', location.origin).href + ')')];
      fontsReady = Promise.all(fs.map(function (f) { return f.load().then(function (x) { document.fonts.add(x); }); })).catch(function () {});
    } catch (e) { fontsReady = Promise.resolve(); }
    return fontsReady;
  }
  var imgCache = {};
  function loadImg(src) {
    if (!imgCache[src]) imgCache[src] = new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; });
    return imgCache[src];
  }
  function wrap(ctx, text, maxW) {
    var words = String(text).split(' '), lines = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur); return lines;
  }
  function cover(ctx, im, x, y, w, h) {
    var r = Math.max(w / im.width, h / im.height), sw = w / r, sh = h / r;
    ctx.drawImage(im, (im.width - sw) / 2, Math.min(im.height - sh, (im.height - sh) * 0.35), sw, sh, x, y, w, h);
  }
  function render() {
    var id = ++renderId, sel = picked.slice();
    var srcs = sel.map(function (i) { return i.img; }).filter(Boolean);
    Promise.all([loadFonts(), loadImg(new URL('/explore/img/logo-dark.png', location.origin).href)].concat(srcs.map(loadImg))).then(function (r) {
      if (id !== renderId) return;
      var logo = r[1], imgs = {};
      srcs.forEach(function (s, k) { imgs[s] = r[k + 2]; });
      var W = 1080, P = 64, CW = W - 2 * P, GOLD = '#8A6A3B', INK = '#1F1B18', SOFT = '#6f655c';
      var groups = [], last = -1;
      sel.forEach(function (i) { if (i.chap !== last) { groups.push({title: i.title, photo: [], rows: []}); last = i.chap; } var g = groups[groups.length - 1]; (i.img && imgs[i.img] ? g.photo : g.rows).push(i); });
      function draw(ctx) {
        var y = 0;
        ctx.textAlign = 'center';
        if (logo) { var lw = 250, lh = lw * logo.height / logo.width; if (ctx) ctx.drawImage(logo, (W - lw) / 2, 56, lw, lh); y = 56 + lh + 26; } else y = 80;
        ctx.fillStyle = INK; ctx.font = '500 70px ShCor, Georgia, serif'; ctx.fillText(pkgName(), W / 2, y + 56); y += 84;
        ctx.fillStyle = GOLD; ctx.font = '24px ShJost, sans-serif'; ctx.letterSpacing = '6px'; ctx.fillText('YOUR SELECTION', W / 2, y + 26); ctx.letterSpacing = '0px'; y += 56;
        ctx.fillRect(W / 2 - 40, y, 80, 2); y += 40;
        groups.forEach(function (g) {
          ctx.textAlign = 'left'; ctx.fillStyle = GOLD; ctx.font = '22px ShJost, sans-serif'; ctx.letterSpacing = '4px';
          ctx.fillText(g.title.toUpperCase(), P, y + 24); ctx.letterSpacing = '0px';
          ctx.fillStyle = '#E3D7C2'; ctx.fillRect(P, y + 40, CW, 1); y += 64;
          var cols = g.photo.length > 6 ? 4 : 3, gap = 22, tw = (CW - gap * (cols - 1)) / cols, th = tw * 1.15;
          for (var k = 0; k < g.photo.length; k += cols) {
            var rowH = 0;
            g.photo.slice(k, k + cols).forEach(function (it, c) {
              var x = P + c * (tw + gap), yy = y;
              ctx.save(); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, yy, tw, th, 10); else ctx.rect(x, yy, tw, th); ctx.clip(); cover(ctx, imgs[it.img], x, yy, tw, th); ctx.restore();
              yy += th + 40; ctx.fillStyle = INK; ctx.font = '500 ' + (cols === 4 ? 27 : 31) + 'px ShCor, Georgia, serif';
              wrap(ctx, it.name, tw).slice(0, 2).forEach(function (l) { ctx.fillText(l, x, yy); yy += cols === 4 ? 30 : 34; });
              if (it.price) { ctx.fillStyle = GOLD; ctx.font = '500 ' + (cols === 4 ? 21 : 24) + 'px ShJost, sans-serif'; wrap(ctx, it.price, tw).slice(0, 2).forEach(function (l) { ctx.fillText(l, x, yy + 2); yy += 28; }); }
              rowH = Math.max(rowH, yy - y);
            });
            y += rowH + 26;
          }
          g.rows.forEach(function (it) {
            ctx.fillStyle = INK; ctx.font = '500 32px ShCor, Georgia, serif';
            var nm = it.whole ? it.title : it.name, pr = it.whole ? (it.price || '') : it.price;
            wrap(ctx, nm, CW).forEach(function (l) { ctx.fillText(l, P, y + 30); y += 38; });
            if (pr) { ctx.fillStyle = GOLD; ctx.font = '500 24px ShJost, sans-serif'; wrap(ctx, pr, CW).forEach(function (l) { ctx.fillText(l, P, y + 22); y += 32; }); }
            y += 18;
          });
          y += 20;
        });
        ctx.textAlign = 'center'; ctx.fillStyle = GOLD; ctx.fillRect(W / 2 - 40, y, 80, 2); y += 46;
        ctx.fillStyle = SOFT; ctx.font = '22px ShJost, sans-serif'; ctx.letterSpacing = '3px';
        ctx.fillText('THE SELECT™ – DESTINATION WEDDINGS', W / 2, y); ctx.letterSpacing = '0px';
        return y + 60;
      }
      var probe = document.createElement('canvas').getContext('2d'); probe.canvas.width = W; probe.canvas.height = 10;
      var H = Math.ceil(draw(probe));
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var ctx = cv.getContext('2d'); ctx.fillStyle = '#F8F5F0'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#D9C7A5'; ctx.lineWidth = 2; ctx.strokeRect(22, 22, W - 44, H - 44);
      draw(ctx);
      cv.toBlob(function (b) { if (id !== renderId || !b) return; shareFile = new File([b], 'The-Hills-Edition-selection.jpg', {type: 'image/jpeg'}); window.__shareBlob = b; }, 'image/jpeg', 0.9);
    });
  }

  function toast(msg) {
    var t = document.getElementById('shtoast');
    if (!t) { t = document.createElement('div'); t.id = 'shtoast'; t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100000;background:#1F1B18;color:#F8F5F0;font:14px Jost,sans-serif;padding:12px 18px;border-radius:8px;max-width:90vw;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.25)'; document.body.appendChild(t); }
    t.textContent = msg; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.style.display = 'none'; }, 6000);
  }
  var touch = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  document.getElementById('shwa').addEventListener('click', function (e) {
    if (!shareFile) { toast('Preparing the picture… please tap again in a moment.'); e.preventDefault(); if (!update.t) render(); return; }
    if (touch && navigator.canShare && navigator.canShare({files: [shareFile]})) {
      e.preventDefault();
      navigator.share({files: [shareFile], text: shareText}).catch(function () {});
      return;
    }
    // Computer: copy the picture, open WhatsApp with the message (the link itself opens WhatsApp).
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        var png = new Promise(function (res) {
          var im = new Image(); im.onload = function () { var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); c.toBlob(res, 'image/png'); }; im.src = URL.createObjectURL(shareFile);
        });
        navigator.clipboard.write([new ClipboardItem({'image/png': png})]).then(function () {
          toast('Picture copied. In WhatsApp, choose the chat, then paste (⌘V) to add the picture above the message.');
        }, function () { download(); });
      } else download();
    } catch (err) { download(); }
  });
  function download() {
    var a = document.createElement('a'); a.href = URL.createObjectURL(shareFile); a.download = shareFile.name; document.body.appendChild(a); a.click(); a.remove();
    toast('Picture saved to Downloads. Attach it in WhatsApp above the message.');
  }
  document.getElementById('shclr').onclick = function () {
    document.querySelectorAll('.shk').forEach(function (b) { b.checked = false; }); update();
  };
  update();
})();
