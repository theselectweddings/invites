/* The Select · wedding invitation — builds the page from wedding.js.
   You should not need to edit this file. */
(function () {
  'use strict';
  var W = window.WEDDING;
  if (!W) { document.body.classList.remove('locked'); return; }

  /* =================== PALETTES =================== */
  var PALETTES = {
    lotus:     { label: 'Lotus Pink & Ivory', paper: '#FEF6F3', paper2: '#F9E3E4', gold: '#C2456A', line: '#E8B4C0', sage: '#8FAE5A', ink: '#2B2324', muted: '#7D6668', btnInk: '#FFF5F6' },
    champagne: { label: 'Champagne & Sage', paper: '#F8EBD8', paper2: '#F2E2C9', gold: '#A7843E', line: '#C9AE78', sage: '#7C8455', ink: '#5A4A30', muted: '#8A7A5E', btnInk: '#FFF8EC' },
    select:    { label: 'Sage & Copper (The Select)', paper: '#FBF1EA', paper2: '#F1DBD0', gold: '#B0692D', line: '#D7A57A', sage: '#8A9468', ink: '#4F4535', muted: '#84776A', btnInk: '#FFF6EF' },
    royal:     { label: 'Royal Maroon & Gold', paper: '#FBF1E6', paper2: '#F1DCCB', gold: '#7E2230', line: '#C6A263', sage: '#9C7A3C', ink: '#4A2A2A', muted: '#86685F', btnInk: '#FCEFD9' },
    rose:      { label: 'Rose & Blush', paper: '#FCEFEA', paper2: '#F5DCD6', gold: '#A35E6B', line: '#D9AFA6', sage: '#8F8A6A', ink: '#5A3A40', muted: '#8E7177', btnInk: '#FFF4F1' },
    ocean:     { label: 'Ocean & Sand', paper: '#F5F1E8', paper2: '#E4E9E4', gold: '#2E6070', line: '#C2A66E', sage: '#6F8C88', ink: '#2C3D42', muted: '#6B7A7D', btnInk: '#F4F0E4' },
    navyBlush:     { label: 'Navy & Blush', paper: '#FBF5F2', paper2: '#EDD2CA', gold: '#1E3145', line: '#D7ADA8', sage: '#C98F89', ink: '#1E3145', muted: '#6B6F7D', btnInk: '#FBF5F2' },
    sageChampagne: { label: 'Sage & Champagne', paper: '#FAF6EE', paper2: '#ECDEC8', gold: '#6E7A5C', line: '#CFD0BC', sage: '#9DA78D', ink: '#3D4234', muted: '#7A7D6E', btnInk: '#FAF6EE' },
    dustyBlue:     { label: 'Dusty Blue & Ivory', paper: '#FAF7F1', paper2: '#E4DBCF', gold: '#4F6A80', line: '#C5D0D8', sage: '#8399AB', ink: '#2E3A45', muted: '#6F7A84', btnInk: '#FAF7F1' },
    burgundyGold:  { label: 'Burgundy & Gold', paper: '#FBF6EE', paper2: '#F0E2CC', gold: '#6E1F27', line: '#E2C387', sage: '#B08A3E', ink: '#3A1518', muted: '#7E5F5A', btnInk: '#FBF6EE' },
    terracotta:    { label: 'Terracotta & Cream', paper: '#FCF7F0', paper2: '#F4E6D0', gold: '#A9623A', line: '#E0B48F', sage: '#D4966B', ink: '#4A2E1F', muted: '#8A6E5C', btnInk: '#FCF7F0' },
    emerald:       { label: 'Emerald & Gold', paper: '#FAF6EE', paper2: '#EFE2CC', gold: '#365642', line: '#DFC084', sage: '#6C886D', ink: '#26362B', muted: '#6B7566', btnInk: '#FAF6EE' },
    lavenderSage:  { label: 'Lavender & Sage', paper: '#FBF7F2', paper2: '#F4E7D3', gold: '#7A6A8A', line: '#D3C6D4', sage: '#9FA98A', ink: '#3E3548', muted: '#7E7684', btnInk: '#FBF7F2' },
    mocha:         { label: 'Mocha & Cream', paper: '#FBF7F0', paper2: '#F3E5CF', gold: '#7E6650', line: '#CDB499', sage: '#9A8066', ink: '#3E3126', muted: '#85735F', btnInk: '#FBF7F0' },
    butterBlue:    { label: 'Butter Yellow & Blue', paper: '#FFFBF2', paper2: '#F9E6B5', gold: '#5E7895', line: '#F2D98E', sage: '#A0B1C2', ink: '#2F3D4C', muted: '#6D7A88', btnInk: '#FFFBF2' },
    blackWhite:    { label: 'Black & White', paper: '#FBFAF8', paper2: '#EFEDE9', gold: '#111111', line: '#CFCCC6', sage: '#3E3E3E', ink: '#111111', muted: '#6E6C69', btnInk: '#FBFAF8' },
    peachCoral:    { label: 'Peach & Coral', paper: '#FFF8F3', paper2: '#F5DCCA', gold: '#CF7656', line: '#EDB8AA', sage: '#E7AA88', ink: '#4A3029', muted: '#8E7068', btnInk: '#FFF8F3' },
    mauveTaupe:    { label: 'Mauve & Taupe', paper: '#FAF6F3', paper2: '#EADFD6', gold: '#956876', line: '#CAACAE', sage: '#B7AA9E', ink: '#43353A', muted: '#85777A', btnInk: '#FAF6F3' },
    forestRust:    { label: 'Forest Green & Rust', paper: '#FAF6EF', paper2: '#E9DAC4', gold: '#4F5E48', line: '#DEC8AC', sage: '#A15F33', ink: '#2E3729', muted: '#75705F', btnInk: '#FAF6EF' },
    cherryBlush:   { label: 'Cherry Red & Blush', paper: '#FDF7F4', paper2: '#EFDCD1', gold: '#962F2F', line: '#EDCEC5', sage: '#C46A62', ink: '#3E1F1F', muted: '#87696A', btnInk: '#FDF7F4' },
    champagnePearl:{ label: 'Champagne & Pearl', paper: '#FCFAF6', paper2: '#EDE6DB', gold: '#9C7F57', line: '#E0CBAF', sage: '#C9B08C', ink: '#4A3F33', muted: '#857A6C', btnInk: '#FCFAF6' }
  };

  /* Background colours: the whole invite takes this colour and the text, lines and buttons adapt to it.
     theme.background: one of these names (or any colour code). Leave "" to use the palette. */
  var BACKGROUNDS = {
    'Ivory': ['#FBF6EC', '#A8843E'], 'Beige': ['#EFE4D2', '#9C7642'], 'Champagne': ['#F2E4CC', '#A87F3C'],
    'Blush': ['#FBEAE6', '#B85C6E'], 'Pastel Pink': ['#F8DCE2', '#B04A68'], 'Peach': ['#FADFCF', '#B9603F'],
    'Lemon': ['#FAF1CC', '#9A7A1E'], 'Mint': ['#DFF1E6', '#3E8063'], 'Sage': ['#E2E9D8', '#5F7A45'],
    'Powder Blue': ['#DFEAF4', '#3F6A96'], 'Lavender': ['#EAE3F4', '#6E58A0'], 'Lilac': ['#EEDDEC', '#8E4F86'],
    'Dove Grey': ['#EAE7E2', '#6E665D'],
    'Terracotta': ['#8E4330', '#F1D29A'], 'Maroon': ['#5A1520', '#DDBB72'], 'Wine': ['#46122A', '#D9B26E'],
    'Plum': ['#3F1F3C', '#DAB878'], 'Emerald': ['#0E4A38', '#D7B76A'], 'Bottle Green': ['#1D3A2A', '#D2B46C'],
    'Teal': ['#11464A', '#D9BE7A'], 'Royal Blue': ['#22336A', '#E0C17E'], 'Navy': ['#18263F', '#D9BC7A'],
    'Chocolate': ['#3A2820', '#D8B676'], 'Charcoal': ['#262423', '#D3B170'], 'Black': ['#121112', '#D4B068']
  };
  function mixHex(a, b, t) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    var c = [16, 8, 0].map(function (sh) { var u = (x >> sh) & 255, v = (y >> sh) & 255; return Math.round(u + (v - u) * t); });
    return '#' + c.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('').toUpperCase();
  }
  function lumOf(h) { var n = parseInt(h.slice(1), 16); return (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255; }
  function bgScheme(name) {
    var e = BACKGROUNDS[name] || (/^#[0-9a-f]{6}$/i.test(name || '') ? [name, lumOf(name) < .45 ? '#D8B56A' : '#9C7642'] : null);
    if (!e) return null;
    var bg = e[0].toUpperCase(), ac = ((W.theme || {}).accent) || e[1], dark = lumOf(bg) < .45;
    if (dark) return { label: name, dark: true, paper: bg, paper2: mixHex(bg, ac, .07), gold: ac, line: mixHex(bg, ac, .42), sage: '#A9BF86',
      ink: '#F7EEDF', muted: mixHex('#F7EEDF', bg, .3), btnInk: bg, hi: mixHex(bg, '#FFFFFF', .07) };
    var ink = mixHex('#211A18', ac, .18);
    return { label: name, dark: false, paper: bg, paper2: mixHex(bg, ac, .1), gold: ac, line: mixHex(bg, ac, .35), sage: '#7E9A5A',
      ink: ink, muted: mixHex(ink, bg, .42), btnInk: '#FFFDF8', hi: '#FFFFFF' };
  }
  var bgName = (W.theme || {}).background || '';
  var doorName = (W.theme || {}).doorColor || '';
  function setDoor() { var c = doorColour(); document.documentElement.style.setProperty('--door-paper', c); document.documentElement.classList.toggle('door-dark', lumOf(c) < .45); }
  function doorColour() { var d = doorName && bgScheme(doorName); if (d) return d.paper; var b = bgScheme(bgName); return b ? b.paper : '#F2E9DC'; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var afterOpen = [];   // things that start once the guest has opened the invite
  var show = W.show || {};
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, W); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  // "28th February 2027" -> 28<sup>th</sup> February 2027, built safely
  function withOrdinals(node, text) {
    String(text).split(/(\d+(?:st|nd|rd|th)\b)/).forEach(function (part) {
      var m = /^(\d+)(st|nd|rd|th)$/.exec(part);
      if (m) { node.appendChild(document.createTextNode(m[1])); node.appendChild(el('sup', '', m[2])); }
      else if (part) node.appendChild(document.createTextNode(part));
    });
    return node;
  }

  /* theme pack: lotus | palace | beach | hillside | arabian (themes.js) */
  var TH = window.SELECT_THEMES;
  var packName = (W.theme || {}).pack || 'lotus';
  try { var qp = new URLSearchParams(location.search).get('theme'); if (W.preview && qp) packName = qp; } catch (e) {}
  if (!TH || !TH.packs[packName]) packName = 'lotus';
  var PACK = TH ? TH.packs[packName] : { palette: 'lotus', door: 'lotus' };
  var pal = PALETTES[(W.theme || {}).palette] && packName === ((W.theme || {}).pack || 'lotus') ? W.theme.palette : (PALETTES[PACK.palette] ? PACK.palette : 'lotus');
  var tintSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  tintSvg.setAttribute('width', '0'); tintSvg.setAttribute('height', '0'); tintSvg.style.position = 'absolute';
  tintSvg.innerHTML = '<filter id="artTint" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="m"><feFuncR type="table"/><feFuncG type="table"/><feFuncB type="table"/></feComponentTransfer><feComposite in="m" in2="SourceGraphic" operator="arithmetic" k2=".75" k3=".25"/></filter>';
  document.body.appendChild(tintSvg);
  function hexRGB(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }
  function tintFromPalette(p) {
    var stops = [p.ink, p.gold, p.line, p.dark ? p.paper : '#FFFDFA'].map(hexRGB);
    ['R', 'G', 'B'].forEach(function (c, i) { tintSvg.querySelector('feFunc' + c).setAttribute('tableValues', stops.map(function (s) { return s[i].toFixed(3); }).join(' ')); });
  }
  function applyPalette() {
    var p = bgScheme(bgName) || PALETTES[pal], r = document.documentElement.style;
    tintFromPalette(p);
    ['paper', 'paper2', 'gold', 'line', 'sage', 'ink', 'muted'].forEach(function (k) { r.setProperty('--' + k, p[k]); });
    r.setProperty('--btn-ink', p.btnInk);
    r.setProperty('--hi', p.hi || '#FFFFFF');
    document.documentElement.classList.toggle('bg-dark', !!p.dark);
    setDoor();
  }
  applyPalette();
  var ICON_COLOURS = { ink: ['Ink', 'var(--ink)'], theme: ['Theme colour', 'var(--gold)'], gold: ['Gold', '#B08A3E'], sage: ['Sage', '#6F8A4A'], rose: ['Rose', '#C2456A'] };
  function applyIconColour(k) { var c = ICON_COLOURS[k] ? ICON_COLOURS[k][1] : (k || 'var(--ink)'); document.documentElement.style.setProperty('--icon', c); }
  var iconCol = (W.theme || {}).iconColor || 'ink';
  var artCol = (W.theme || {}).artColor || 'theme';
  function applyArtColour(k) { document.documentElement.classList.toggle('art-original', k === 'original'); }
  applyArtColour(artCol);
  applyIconColour(iconCol);

  /* ---------- artwork ---------- */
  var art = W.art || {};
  // side decoration: the pack's growing border unless the wedding chooses "lotus" / "sage" itself
  var decor = art.decor && (art.decor === 'sage' || packName === 'lotus' || art.decor !== 'lotus') ? art.decor : packName;
  var decorPath = art.floralPath || (decor === 'sage' ? 'images/floral-' : 'images/lotus-');
  var growing = art.florals !== false && decor !== 'sage' && window.SELECT_FX;
  var gd = null, lastH = 0, buildGarden = function () {};
  if (growing) {
    document.documentElement.classList.add('decor-lotus');
    gd = document.createElement('div'); gd.className = 'garden'; document.body.appendChild(gd);
    buildGarden = function (force) {
      var wpx = parseFloat(getComputedStyle(gd).getPropertyValue('--lgw')) || 0;
      var probe = document.createElement('div'); probe.style.cssText = 'position:fixed;width:var(--lgw);height:0'; document.body.appendChild(probe);
      wpx = probe.getBoundingClientRect().width || 160; probe.remove();
      var H = Math.round(190 * (window.innerHeight + 4) / wpx);
      if (!force && Math.abs(H - lastH) < 40) return; lastH = H;
      gd.innerHTML = TH && TH.hasGarden(decor) ? TH.garden(decor, 'l', H) + TH.garden(decor, 'r', H)
        : window.SELECT_FX.garden('l', H) + window.SELECT_FX.garden('r', H);
    };
    buildGarden();
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(buildGarden, 250); });
  }
  /* cover: the couple's printed cover as the opening card (split down the middle into the two doors) */
  if (art.cover) { document.documentElement.classList.add('gf--cover'); document.documentElement.style.setProperty('--cover', 'url("' + art.cover + '")'); if (art.coverRatio) document.documentElement.style.setProperty('--cover-ratio', art.coverRatio); }
  /* sides: plants that gently wave on both sides of the page — { left: { leaves, base, origin }, right: { … } }
     leaves = the moving part, base = an optional still part in front (e.g. a dome), origin = where the stem bends ("20% 62%") */
  if (art.sidesScale) document.documentElement.style.setProperty('--sway-k', art.sidesScale);
  if (art.sidesScaleMobile) document.documentElement.style.setProperty('--sway-k-m', art.sidesScaleMobile);
  if (art.sides) ['left', 'right'].forEach(function (k) {
    var sd = art.sides[k]; if (!sd || !sd.leaves) return;
    var box = el('div', 'sway sway--' + k); box.setAttribute('aria-hidden', 'true');
    var lv = el('img', 'sway__leaves'); lv.src = sd.leaves; lv.alt = ''; if (sd.origin) lv.style.transformOrigin = sd.origin; box.appendChild(lv);
    if (sd.base) { var bs = el('img', 'sway__base'); bs.src = sd.base; bs.alt = ''; box.appendChild(bs); } else lv.classList.add('sway__leaves--solo');
    document.body.insertBefore(box, document.body.firstChild); document.documentElement.classList.add('has-sway');
  });
  /* flyers: birds from the couple's artwork that now and then fly across the screen
     [{ src, width: "90px", dir: "ltr" | "rtl", every: 22, delay: 4, top: "18%" }] */
  if (art.flyers && !reduce) art.flyers.forEach(function (f, i) {
    var b = el('div', 'flyer flyer--' + (f.dir || 'ltr')); b.setAttribute('aria-hidden', 'true');
    b.style.top = f.top || (14 + i * 22) + '%'; b.style.width = f.width || '90px';
    b.style.animationDuration = (f.every || 24) + 's'; b.style.animationDelay = (f.delay != null ? f.delay : 3 + i * 9) + 's';
    if (f.parts) b.appendChild(makeParts(f.parts, 'flyer__parts'));
    else { var im = el('img', 'flyer__b'); im.src = f.src; im.alt = ''; b.appendChild(im); }
    document.body.appendChild(b);
  });
  /* topBloom: the same kind of border hanging from the top of the page, edge to edge; it grows down once the invite opens.
     flip: true (default) turns a ground border upside down so it hangs */
  if (art.topBloom) { var tb = makeBloom(art.topBloom, 'bloom--top' + (art.topBloomFlip === false ? '' : ' bloom--flip'), true); var inv = $('#invite'); inv.insertBefore(tb, inv.firstChild); }
  if (art.footerBloom) { var ft = $('.foot'); ft.classList.add('foot--bloom'); ft.appendChild(makeBloom(art.footerBloom, 'bloom--foot')); }
  if (art.logo) { var hl = $('#heroLogo'); hl.src = art.logo; hl.alt = W.couple.first + ' & ' + W.couple.second; hl.hidden = false; }
  if (art.venue && art.venueMax) { $('#art').style.maxWidth = art.venueMax; $('#art').classList.add('art--fit'); }
  if (art.venue) { $('#artImg').src = art.venue; $('#artImg').alt = 'Watercolour of ' + (W.venue && W.venue.name || 'the venue'); }
  else $('#art').hidden = true;
  $$('[data-floral]').forEach(function (img) {
    if (art.florals === false) { img.remove(); return; }
    img.src = decorPath + img.getAttribute('data-floral') + '.png';
  });
  if (art.florals !== false && art.sides !== false) document.documentElement.style.setProperty('--side-floral', 'url("' + decorPath + 'side.png")');

  /* ---------- guest name from link: ?to=Sharma%20Family ---------- */
  var guest = '';
  try { guest = (new URLSearchParams(location.search).get('to') || '').slice(0, 60); } catch (e) {}
  W.guestLine = guest ? 'Dear ' + guest + ',' : '';

  /* ---------- text ---------- */
  $$('[data-k]').forEach(function (n) {
    var v = get(n.getAttribute('data-k'));
    if (typeof v === 'string' && v) { n.textContent = v; n.hidden = false; }
    else if (n.matches('.blessing,.opening__dear,.welcome,.rsvp__intro,.venue__addr,.caps--lede')) n.hidden = true;
  });
  // the couple's names on the ribbon, either side of the seal (standard on every invite)
  (function () {
    if (W.ribbonNames === false) return;
    [['.gf-ribbon--l', W.couple.first], ['.gf-ribbon--r', W.couple.second]].forEach(function (x) {
      var rb = $(x[0]); if (!rb || !x[1]) return;
      var n = el('span', 'gf-name', x[1]); rb.appendChild(n);
    });
    // shrink a long name so it always fits between the screen edge and the seal
    function fit() {
      $$('.gf-name').forEach(function (n) {
        n.style.fontSize = ''; var cs = getComputedStyle(n), rb = n.parentNode;
        var room = rb.getBoundingClientRect().width - parseFloat(n.parentNode.classList.contains('gf-ribbon--l') ? cs.right : cs.left) - 12;
        var fs = parseFloat(cs.fontSize);
        while (n.getBoundingClientRect().width > room && fs > 14) { fs -= 1; n.style.fontSize = fs + 'px'; }
      });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); else setTimeout(fit, 500);
    window.addEventListener('resize', fit);
  })();
  // packing list for guests (PDF made with tools/make_packing.py)
  (function () {
    var pk = W.packing === undefined ? 'images/packing-list.pdf' : W.packing, sec = $('#packing');
    if (!sec || !pk || show.packing === false) return;
    $$('.pack__link').forEach(function (a) { a.href = pk; a.setAttribute('download', 'Wedding packing list - ' + W.couple.first + ' & ' + W.couple.second + '.pdf'); });
    fetch(pk, { method: 'HEAD' }).then(function (r) { if (r.ok) { sec.hidden = false; var f = $('#footPack'); if (f) f.hidden = false; } }, function () {});
  })();
  document.title = W.couple.first + ' & ' + W.couple.second + (W.dates && W.dates.display ? ' · ' + W.dates.display : '');
  Object.keys(show).forEach(function (k) { if (show[k] === false) { var s = document.getElementById(k); if (s) s.hidden = true; } });

  /* ---------- opening ---------- */
  var opening = $('#opening'), audio = $('#music'), mbtn = $('#musicBtn');
  /* handmade paper texture for the gatefold, drawn once */
  (function () {
    var cv = document.createElement('canvas'); cv.width = cv.height = 512; var x = cv.getContext('2d');
    x.fillStyle = '#808080'; x.fillRect(0, 0, 512, 512);
    var img = x.getImageData(0, 0, 512, 512), d = img.data;
    for (var i = 0; i < d.length; i += 4) { var n = (Math.random() - .5) * 16; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    x.putImageData(img, 0, 0);
    for (var k = 0; k < 420; k++) {
      var px = Math.random() * 512, py = Math.random() * 512, len = 4 + Math.random() * 16, ang = Math.random() * Math.PI * 2;
      x.strokeStyle = Math.random() < .55 ? 'rgba(40,40,40,' + (.12 + Math.random() * .2) + ')' : 'rgba(255,255,255,' + (.3 + Math.random() * .35) + ')';
      x.lineWidth = .5 + Math.random() * .7; x.beginPath(); x.moveTo(px, py);
      x.quadraticCurveTo(px + Math.cos(ang + 1) * len * .5, py + Math.sin(ang + 1) * len * .5, px + Math.cos(ang) * len, py + Math.sin(ang) * len); x.stroke();
    }
    for (var s = 0; s < 260; s++) { x.fillStyle = 'rgba(40,40,40,' + (.14 + Math.random() * .24) + ')'; x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, .4 + Math.random() * 1.1, 0, 7); x.fill(); }
    var r = document.documentElement.style;
    r.setProperty('--paper-tex', 'url(' + cv.toDataURL('image/png') + ')');
  })();
  // opening card print: the pack's print, or "lotus" | "sage" | "plain" | "palace" | "beach" | "hillside" | "arabian"
  function applyPack(fromSwitch) {
    var r = document.documentElement.style;
    // the opening card is clean coloured paper (no lotus or pattern) unless a wedding asks for a print
    var dp = (!fromSwitch && W.art && W.art.doorPrint) || 'plain';
    setDoor();
    if (TH && TH.hasTile(dp)) {
      var t = TH.tile(dp, PACK.doorInk || '#8A6A3A', .5);
      r.setProperty('--door-l', t); r.setProperty('--door-r', t); r.setProperty('--door-size', dp === 'arabian' ? '64px' : dp === 'palace' ? '90px' : '130px');
    } else {
      var pre = dp === 'plain' ? '' : dp === 'sage' ? 'images/door-sage-' : dp === 'lotus' ? 'images/door-lotus-' : dp;
      r.setProperty('--door-l', pre ? 'url("' + pre + 'l.png")' : 'none');
      r.setProperty('--door-r', pre ? 'url("' + pre + 'r.png")' : 'none');
      r.removeProperty('--door-size');
    }
    // faint background pattern and the ornament between rules
    var bt = TH && TH.hasTile(packName) && art.pattern !== false ? TH.tile(packName, PACK.patInk || '#888', .9) : '';
    if (art.patternImage && art.pattern !== false) { bt = 'url("' + art.patternImage + '")'; if (art.patternOpacity) r.setProperty('--pat-op', art.patternOpacity); }
    r.setProperty('--bg-pat', bt || 'none');
    document.documentElement.classList.toggle('has-pat', !!bt);
    var orn = document.getElementById('orn');
    if (orn) { if (!orn._def) orn._def = orn.innerHTML; orn.innerHTML = (TH && TH.ornament(packName)) || orn._def; }
  }
  applyPack(false);
  var FX = window.SELECT_FX;
  var sealImg = (W.theme || {}).sealImage;
  if (sealImg) { var si = el('img', 'seal__img'); si.src = sealImg; si.alt = ''; $('#sealArt').appendChild(si); }
  function drawSeal() { if (!sealImg && FX) $('#sealArt').innerHTML = FX.waxSeal(W.couple.monogram || '', (fromPackSwitch ? '' : (W.theme || {}).wax) || PACK.wax); }
  var fromPackSwitch = false;
  drawSeal();
  $('#seal').addEventListener('click', function () {
    if (opening.classList.contains('open')) return;
    setTimeout(function () { afterOpen.forEach(function (f) { f(); }); }, reduce ? 0 : 1500);
    if (FX && W.petals !== false) setTimeout(function () { FX.petalShower(W.petals && W.petals.colors ? W.petals : TH ? TH.petals(packName) : {}); }, reduce ? 0 : 1100);
    var gdn = document.querySelector('.garden'); if (gdn) setTimeout(function () { gdn.classList.add('grow'); }, reduce ? 0 : 1600);
    opening.classList.add('open');
    document.body.classList.remove('locked');
    if (W.music) { mbtn.hidden = false; var p = audio.play(); if (p && p.catch) p.catch(function () { mbtn.classList.add('off'); }); }
    setTimeout(function () { opening.classList.add('gone'); }, reduce ? 0 : 2900);
  });
  var song = (W.music === undefined || W.music === '' || W.music === 'default') ? 'images/music.mp3' : (W.music === 'none' ? '' : W.music);
  W.music = song;
  if (song) audio.src = song;
  mbtn.addEventListener('click', function () {
    if (audio.paused) { audio.play().catch(function () {}); mbtn.classList.remove('off'); mbtn.setAttribute('aria-label', 'Pause music'); }
    else { audio.pause(); mbtn.classList.add('off'); mbtn.setAttribute('aria-label', 'Play music'); }
  });


  /* ---------- scratch card: reveal the date ---------- */
  (function () {
    var box = $('#scratch'), cv = $('#scratchCanvas'), dateBox = $('#scratchDate');
    var rv = (W.dates && W.dates.reveal) || [];
    if (!rv.length || show.reveal === false) { $('#reveal').hidden = true; return; }
    rv.forEach(function (t, i) { dateBox.appendChild(i === 1 ? el('strong', '', t) : el('span', '', t)); });
    var ctx = cv.getContext('2d'), drawing = false, done = false, last = null;
    var oval = art.scratch === 'oval';   // oval = upright oval in a carved floral frame
    if (oval) { box.classList.add('scratch--oval'); var fr = el('img', 'scratch__frame'); fr.src = 'images/scratch-frame.webp'; fr.alt = ''; fr.width = 800; fr.height = 1020; box.appendChild(fr); }
    var foil = (W.theme && W.theme.foil) || ['#F3DC9A', '#C99A3E', '#E9C979', '#A87A2C'];
    function paint() {
      if (done) return;
      var w = box.clientWidth, h = box.clientHeight, d = window.devicePixelRatio || 1;
      if (!w) return;
      cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, foil[0]); g.addColorStop(.35, foil[1]); g.addColorStop(.6, foil[2]); g.addColorStop(1, foil[3]);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      var sh = ctx.createLinearGradient(0, h, w, 0);
      sh.addColorStop(.3, 'rgba(255,255,255,0)'); sh.addColorStop(.5, 'rgba(255,250,230,.45)'); sh.addColorStop(.7, 'rgba(255,255,255,0)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, w, h);
      for (var k = 0; k < 1400; k++) { ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * .16) + ')'; ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4); }
      ctx.strokeStyle = 'rgba(255,248,225,.75)'; ctx.lineWidth = 1; if (oval) { ctx.beginPath(); ctx.ellipse(w / 2, h / 2, w / 2 - 14, h / 2 - 14, 0, 0, Math.PI * 2); ctx.stroke(); } else ctx.strokeRect(9, 9, w - 18, h - 18);
      ctx.fillStyle = 'rgba(255,252,240,.97)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '400 46px "Pinyon Script", cursive'; ctx.fillText(W.couple.monogram || '', w / 2, h / 2 - 10);
      ctx.font = '500 11px "Cormorant Garamond", serif';
      var label = 'SCRATCH TO REVEAL'; ctx.letterSpacing = '3px';
      if (oval) { ctx.fillText('SCRATCH', w / 2 + 1.5, h / 2 + 34); ctx.fillText('TO REVEAL', w / 2 + 1.5, h / 2 + 51); } else ctx.fillText(label, w / 2, h / 2 + 34);
    }
    function pos(e) { var b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    function scratch(p) {
      ctx.globalCompositeOperation = 'destination-out'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 44;
      ctx.beginPath(); ctx.moveTo((last || p).x, (last || p).y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p;
    }
    function check() {
      var data = ctx.getImageData(0, 0, cv.width, cv.height).data, clear = 0, n = 0;
      for (var j = 3; j < data.length; j += 64) {
        if (oval) { var q = (j - 3) / 4, ex = (q % cv.width) / cv.width * 2 - 1, ey = Math.floor(q / cv.width) / cv.height * 2 - 1; if (ex * ex + ey * ey > 1) continue; }   // only the visible oval counts
        n++; if (data[j] < 128) clear++; }
      if (clear / n > .5) finish();
    }
    function finish() {
      if (done) return; done = true; box.classList.add('done');
      if (reduce) return;
      var cols = [PALETTES[pal].gold, foil[1], '#E5698E', foil[0]];
      for (var i = 0; i < 28; i++) {
        var s = el('i', 'spark'); s.style.background = cols[i % 4]; box.appendChild(s);
        (function (s) {
          requestAnimationFrame(function () { requestAnimationFrame(function () {
            var an = Math.random() * Math.PI * 2, ds = 70 + Math.random() * 110;
            s.style.transform = 'translate(' + Math.cos(an) * ds + 'px,' + Math.sin(an) * ds + 'px) scale(' + (.4 + Math.random()) + ')'; s.style.opacity = '0';
          }); });
          setTimeout(function () { s.remove(); }, 1400);
        })(s);
      }
    }
    cv.addEventListener('pointerdown', function (e) { if (done) return; drawing = true; last = null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} scratch(pos(e)); });
    cv.addEventListener('pointermove', function (e) { if (drawing) scratch(pos(e)); });
    cv.addEventListener('pointerup', function () { if (drawing) { drawing = false; check(); } });
    cv.addEventListener('pointercancel', function () { drawing = false; });
    cv.tabIndex = 0;
    cv.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } });
    var ro = new ResizeObserver(paint); ro.observe(box);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
  })();

  /* ---------- countdown ---------- */
  (function () {
    var target = new Date(W.dates.countdownTo).getTime();
    if (isNaN(target)) { $('#countdown').hidden = true; return; }
    if (art.countdown === 'plaque') $('#count').classList.add('count--plaque');   // numbers inside the carved plaque
    var u = {}; $$('#count b').forEach(function (b) { u[b.getAttribute('data-u')] = b; });
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    var iv;
    function tick() {
      var t = target - Date.now();
      if (t <= 0) { $('#count').hidden = true; $('#countDone').hidden = false; clearInterval(iv); return; }
      u.d.textContent = Math.floor(t / 864e5); u.h.textContent = pad(Math.floor(t / 36e5) % 24);
      u.m.textContent = pad(Math.floor(t / 6e4) % 60); u.s.textContent = pad(Math.floor(t / 1e3) % 60);
    }
    iv = setInterval(tick, 1000); tick();
  })();

  /* ---------- families ---------- */
  var anyFam = false;
  ((W.families && W.families.sides) || []).forEach(function (side) {
    if (!side.lines || !side.lines.length) return;
    anyFam = true;
    var c = el('div', 'fam');
    c.appendChild(el('h3', '', side.heading));
    side.lines.forEach(function (l) { c.appendChild(el('p', '', l)); });
    $('#familiesGrid').appendChild(c);
  });
  if (!anyFam) $('#families').hidden = true;

  /* ---------- events ---------- */
  function gcal(ev) {
    if (!ev.start || !ev.end) return '';
    function f(s) { var d = new Date(s); return isNaN(d) ? '' : d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
    var a = f(ev.start), b = f(ev.end); if (!a || !b) return '';
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.name + ' · ' + W.couple.first + ' & ' + W.couple.second) +
      '&dates=' + a + '/' + b + '&location=' + encodeURIComponent(ev.address || ((ev.venue || W.venue.name) + ', ' + W.venue.city));
  }
  /* An event drawn as its own illustrated card (artwork from the couple's printed invite):
     card: { image, top: "30%" (where the text starts), width: "70%", ink, accent, title: "script title (default: the event name)", kicker: "line above the title", line: "line under the date", foot: "closing line" } */
  function posterCard(ev) {
    var c = ev.card, e = el('div', 'ev--card');
    e.style.backgroundImage = 'url("' + c.image + '")';
    if (c.ink) e.style.setProperty('--card-ink', c.ink);
    if (c.accent) e.style.setProperty('--card-accent', c.accent);
    if (c.bg) e.style.backgroundColor = c.bg;
    var inn = el('div', 'ev__in'); inn.style.top = c.top || '30%'; if (c.width) inn.style.width = c.width;
    if (c.kicker) inn.appendChild(el('p', 'ev__kick', c.kicker));
    inn.appendChild(el('h3', 'ev__script', c.title || ev.name));
    var d = ev.start ? new Date(ev.start.slice(0, 19)) : null;
    if (d && !isNaN(d)) {
      var bar = el('div', 'ev__datebar');
      bar.appendChild(el('span', 'ev__wd', d.toLocaleDateString('en-GB', { weekday: 'long' })));
      var mid = el('span', 'ev__dmid');
      mid.appendChild(el('small', '', d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()));
      mid.appendChild(el('b', '', String(d.getDate())));
      mid.appendChild(el('small', '', String(d.getFullYear())));
      bar.appendChild(mid);
      bar.appendChild(el('span', 'ev__tm', ev.time));
      inn.appendChild(bar);
    } else inn.appendChild(el('p', 'ev__time', ev.time));
    if (c.line) inn.appendChild(el('p', 'ev__line', c.line));
    if (c.foot) inn.appendChild(el('p', 'ev__line ev__foot', c.foot));
    (ev.moments || []).forEach(function (m) { inn.appendChild(el('p', 'ev__mom', m[0] + ' · ' + m[1])); });
    if (ev.venue && ev.venue !== W.venue.name) inn.appendChild(el('p', 'ev__ven', ev.venue));
    if (ev.dress) inn.appendChild(el('p', 'ev__ven', 'Dress code · ' + ev.dress));
    var links = el('div', 'ev__links'), link = gcal(ev);
    if (ev.map) { var m = el('a', 'cal', '📍 Get directions'); m.href = ev.map; m.target = '_blank'; m.rel = 'noopener'; links.appendChild(m); }
    if (link) { var a = el('a', 'cal', '+ Add to calendar'); a.href = link; a.target = '_blank'; a.rel = 'noopener'; links.appendChild(a); }
    e.appendChild(inn);
    var wrap = el('div', 'ev ev--cardwrap'); wrap.appendChild(e);
    if (links.children.length) wrap.appendChild(links);
    return wrap;
  }
  /* the wardrobe figures dance a little: each person is a soft-edged slice of the picture that sways on its own beat.
     FIGURES = where one person ends and the next begins (fraction of the picture width). Off by default; set danceWardrobe: true to turn it on. */
  var FIGURES = {
    'wardrobe-mehndi.png': [.15, .262, .386, .514, .622, .735, .853],
    'wardrobe-sangeet.png': [.148, .261, .38, .489, .593, .709, .828],
    'wardrobe-haldi.png': [.142, .252, .364, .473, .578, .673, .762, .856]
  };
  function dancers(pic, src) {
    var cuts = FIGURES[(src || '').split('/').pop()];
    if (!cuts || reduce) return pic;
    var box = el('div', 'dance'); box.setAttribute('role', 'img'); box.setAttribute('aria-label', pic.alt); pic.classList.add('dance__ghost'); box.appendChild(pic);
    var edges = [0].concat(cuts, [1]), f = 1.6;   // feather, % of width
    for (var i = 0; i < edges.length - 1; i++) {
      var a = edges[i] * 100, b = edges[i + 1] * 100, im = el('img', 'dance__f'); im.src = pic.src; im.alt = '';
      var m = 'linear-gradient(90deg,transparent ' + (i ? a - f : 0) + '%,#000 ' + (i ? a + f : 0) + '%,#000 ' + (i < edges.length - 2 ? b - f : 100) + '%,transparent ' + (i < edges.length - 2 ? b + f : 100) + '%)';
      im.style.webkitMaskImage = m; im.style.maskImage = m;
      im.style.transformOrigin = ((a + b) / 2) + '% 100%';
      im.style.animationDelay = (-(i * .53) % 1.9).toFixed(2) + 's';
      im.style.animationDuration = (1.7 + (i % 3) * .25) + 's';
      if (i % 2) im.style.animationDirection = 'alternate-reverse';
      box.appendChild(im);
    }
    return box;
  }
  /* a strip of greenery that grows and blooms each time it comes into view */
  function makeBloom(src, cls, manual) {
    var bl = el('div', 'bloom' + (cls ? ' ' + cls : '')), N = 9; bl.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < N; i++) {
      var sl = el('span', 'bloom__s'); sl.style.backgroundImage = 'url("' + src + '")';
      sl.style.clipPath = 'inset(0 ' + (100 - (i + 1) * 100 / N - (i < N - 1 ? .6 : 0)) + '% 0 ' + (i * 100 / N) + '%)';
      sl.style.transformOrigin = ((i + .5) * 100 / N) + '% 100%';
      sl.style.animationDelay = (Math.abs(i - (N - 1) / 2) * .16 + (i % 2) * .07) + 's';
      bl.appendChild(sl);
    }
    var full = el('span', 'bloom__full'); full.style.backgroundImage = 'url("' + src + '")'; bl.appendChild(full);
    var tm;
    if (manual) { afterOpen.push(function () { bl.classList.add('in'); setTimeout(function () { bl.classList.add('done'); }, 2700); }); return bl; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en.forEach(function (x) {
      clearTimeout(tm); x.target.classList.toggle('in', x.isIntersecting);
      if (x.isIntersecting) tm = setTimeout(function () { x.target.classList.add('done'); }, 2700); else x.target.classList.remove('done');
    }); }, { threshold: .2 }).observe(bl);
    else bl.classList.add('in', 'done');
    return bl;
  }
  /* an event scene built from pieces of the couple's own artwork, each with a gentle movement:
     scene: { ratio: "2/1", width: "340px", lights: true, petals: true,
              layers: [{ src, at: "left:0;bottom:0;width:46%", anim: "bob" | "nod" | "sway" | "swing" | "breathe" | "glow", delay: 0.4, cls: "vignette" }] } */
  /* a figure made of layered parts (body, wings, head…), each with its own movement:
     parts: [{ src, anim: "flap" | "flap-slow" | "head" | "breathe", origin: "50% 42%", swing: 50 }] */
  function makeParts(parts, cls) {
    var box = el('div', 'parts' + (cls ? ' ' + cls : ''));
    parts.forEach(function (pt, i) {
      var im = el('img', 'parts__p' + (i ? ' parts__p--abs' : '') + (pt.anim ? ' p-' + pt.anim : '')); im.src = pt.src; im.alt = ''; im.loading = 'lazy';
      if (pt.origin) im.style.transformOrigin = pt.origin;
      if (pt.swing != null) im.style.setProperty('--fa', pt.swing + 'deg');
      if (pt.delay) im.style.animationDelay = pt.delay + 's';
      box.appendChild(im);
    });
    return box;
  }
  function makeScene(sc) {
    var box = el('div', 'scene'); box.setAttribute('aria-hidden', 'true');
    if (sc.style) box.style.cssText = sc.style;
    if (sc.ratio) box.style.aspectRatio = sc.ratio; if (sc.width) box.style.width = 'min(' + sc.width + ',100%)';
    if (sc.lights) {
      var n = 11, svg = '<svg class="scene__lights" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 6 Q100 52 200 14 Q300 52 400 6" fill="none" stroke="currentColor" stroke-width="1.4"/>';
      for (var i = 0; i < n; i++) {
        var t = (i + .5) / n, x = t * 400, seg = t < .5 ? t * 2 : (t - .5) * 2, x0 = t < .5 ? 0 : 200;
        var y = (1 - seg) * (1 - seg) * (t < .5 ? 6 : 14) + 2 * (1 - seg) * seg * 52 + seg * seg * (t < .5 ? 14 : 6);
        svg += '<circle class="scene__bulb" cx="' + x.toFixed(1) + '" cy="' + (y + 5).toFixed(1) + '" r="6" style="animation-delay:' + ((i * .37) % 2.2).toFixed(2) + 's"/>';
      }
      box.insertAdjacentHTML('beforeend', svg + '</svg>');
    }
    (sc.layers || []).forEach(function (L) {
      var im = L.parts ? makeParts(L.parts, 'scene__l' + (L.anim ? ' an-' + L.anim : '') + (L.cls ? ' ' + L.cls : '')) : el('img', 'scene__l' + (L.anim ? ' an-' + L.anim : '') + (L.cls ? ' ' + L.cls : ''));
      if (!L.parts) { im.src = L.src; im.alt = ''; im.loading = 'lazy'; }
      im.setAttribute('style', (L.at || '') + (L.delay ? ';animation-delay:' + L.delay + 's' : '')); box.appendChild(im);
    });
    if (sc.petals) for (var k = 0; k < 9; k++) { var pt = el('span', 'scene__petal'); pt.style.left = (8 + k * 10.5) + '%'; pt.style.animationDelay = (k * .83 % 5).toFixed(2) + 's'; pt.style.animationDuration = (5.5 + (k % 3)) + 's'; box.appendChild(pt); }
    return box;
  }
  (W.days || []).forEach(function (day) {
    var col = el('div', 'day');
    col.appendChild(withOrdinals(el('p', 'day__date'), day.date));
    if (day.scene) col.appendChild(makeScene(day.scene));
    (day.events || []).forEach(function (ev) {
      var e = el('div', 'ev');
      if (ev.card && ev.card.image) { col.appendChild(posterCard(ev)); return; }
      var sc = ev.scene || {};
      if (sc.cheers) {   // two glasses that clink, with a little splash
        var ch = el('div', 'cheers'); ch.setAttribute('role', 'img'); ch.setAttribute('aria-label', 'Two glasses raised in a toast');
        ['l', 'r', 'pop'].forEach(function (k) { var g = el('span', 'cheers__' + k); g.style.backgroundImage = 'url("' + sc.cheers + '")'; ch.appendChild(g); });
        e.appendChild(ch);
      }
      if (sc.layers) e.appendChild(makeScene(sc));
      var artSrc = FX && art.events !== false && !sc.cheers && !sc.layers ? FX.eventArt(ev) : '';
      if (sc.cheers || sc.layers) {} else if (artSrc) { var ai = el('img', 'ev__art'); ai.src = artSrc; ai.alt = ''; e.appendChild(ai); }
      else if (FX && art.eventIcons !== false) { var ic = el('div', 'ev__icon'); ic.innerHTML = FX.eventIcon(ev); e.appendChild(ic); }
      e.appendChild(el('h3', '', ev.name));
      e.appendChild(el('p', 'ev__time', ev.time));
      if (ev.venue && ev.venue !== W.venue.name) e.appendChild(el('p', 'ev__dress', ev.venue));
      if (ev.dress) e.appendChild(el('p', 'ev__dress', 'Dress code · ' + ev.dress));
      if (ev.note) e.appendChild(el('p', 'ev__note', ev.note));
      /* timeline: an event made of several moments (e.g. Baraat 10 AM, Anand Karaj 11 AM) shows them in one list
         and keeps a single "Add to calendar" for the whole event */
      if ((ev.moments || []).length) {
        var tl = el('ol', 'tl');
        ev.moments.forEach(function (m) { var li = el('li'); li.appendChild(el('b', 'tl__t', m[0])); li.appendChild(el('span', 'tl__w', m[1])); tl.appendChild(li); });
        e.appendChild(tl);
      }
      var link = gcal(ev);
      var links = el('div', 'ev__links');
      // directions for events at a different venue: map = a Google Maps link to the exact place
      if (ev.map) { var m = el('a', 'cal', '📍 Get directions'); m.href = ev.map; m.target = '_blank'; m.rel = 'noopener'; links.appendChild(m); }
      if (link) { var a = el('a', 'cal', '+ Add to calendar'); a.href = link; a.target = '_blank'; a.rel = 'noopener'; links.appendChild(a); }
      if (links.children.length) e.appendChild(links);
      if (sc.bloom) e.appendChild(makeBloom(sc.bloom));
      col.appendChild(e);
    });
    $('#dayCols').appendChild(col);
  });


  /* ---------- wardrobe planner ----------
     One illustration, dressed in the colours of the featured event (the wedding by default);
     every other event shows its colour palette. */
  (function () {
    var list = W.wardrobe || [];
    if (!list.length || show.wardrobe === false || !FX || !FX.dressUp) { $('#wardrobe').hidden = true; return; }
    var dir = (art.wardrobePath || 'images/');
    var featured = list.findIndex(function (w) { return w.feature; }); if (featured < 0) featured = list.length - 1;
    var pals = list.map(function (w) { return (w.palette || []).slice(0, 5); });
    var wrap = $('#wardList'); wrap.classList.add('ward--v2');
    var figCard = el('div', 'wfeature'), figBox = el('div', 'wcard__img'), cvs = el('canvas'); cvs.setAttribute('role', 'img');
    figBox.appendChild(cvs);
    var figTitle = el('div', 'wfeature__txt');
    figCard.appendChild(figBox); figCard.appendChild(figTitle);
    // every event has its own picture: show them all in event order, no separate big picture on top
    var artMode = list.every(function (w) { return w.image; });
    var rows = el('div', 'wpals' + (artMode ? ' wpals--art' : ''));
    if (!artMode) wrap.appendChild(figCard); wrap.appendChild(rows);
    function outfitsFor(p) { return { lehenga: p[0], gown: p[1] || p[0], sherwani: p[2] || p[0], blazer: p[3] || p[1] || p[0] }; }
    function swatchList(p) {
      var ul = el('ul', 'wcard__sw');
      p.forEach(function (c) { if (!c) return; var li = el('li'), dot = el('i'); dot.style.background = FX.hexOf(c); li.appendChild(dot); li.appendChild(document.createTextNode(c.charAt(0) === '#' ? c.toUpperCase() : c)); ul.appendChild(li); });
      return ul;
    }
    var tm;
    function drawFeature() {
      var wd = list[featured];
      figTitle.innerHTML = '';
      figTitle.appendChild(el('p', 'wcard__event', [wd.event, wd.when].filter(Boolean).join(' · ')));
      if (wd.theme) figTitle.appendChild(el('h3', 'wcard__theme', wd.theme));
      figTitle.appendChild(swatchList(pals[featured]));
      if (wd.note) figTitle.appendChild(el('p', 'wcard__note', wd.note));
      cvs.setAttribute('aria-label', 'Outfit inspiration for ' + (wd.event || 'the wedding'));
      clearTimeout(tm); figBox.classList.add('busy');
      tm = setTimeout(function () {
        if (wd.image) { // a finished illustration for this event: shown as it is, no recolouring
          var im = new Image();
          im.onload = function () {
            cvs.width = im.naturalWidth; cvs.height = im.naturalHeight; var cx = cvs.getContext('2d'); cx.drawImage(im, 0, 0);
            if (!/\.png($|\?)/i.test(wd.image)) try { // a JPG: let the white paper background melt into the page (PNGs already have it cut out)
              var d = cx.getImageData(0, 0, cvs.width, cvs.height), px = d.data;
              for (var q = 0; q < px.length; q += 4) { var m = Math.min(px[q], px[q + 1], px[q + 2]); if (m > 228) px[q + 3] = Math.round(255 * Math.max(0, (255 - m) / 27)); }
              cx.putImageData(d, 0, 0);
            } catch (e) {}
            figBox.classList.remove('busy');
          };
          im.onerror = function () { figBox.classList.remove('busy'); };
          im.src = wd.image; return;
        }
        FX.dressUp(dir, outfitsFor(pals[featured])).then(function (d) { cvs.width = d.width; cvs.height = d.height; cvs.getContext('2d').putImageData(d, 0, 0); figBox.classList.remove('busy'); }).catch(function () { figBox.classList.remove('busy'); });
      }, 60);
    }
    function drawRows() {
      rows.innerHTML = '';
      list.forEach(function (wd, idx) {
        if (idx === featured && !W.preview && !artMode) return;
        var r = el('div', 'wpal' + (idx === featured && !artMode ? ' wpal--feat' : ''));
        r.appendChild(el('p', 'wcard__event', [wd.event, wd.when].filter(Boolean).join(' · ')));
        if (wd.theme) r.appendChild(el('h3', 'wcard__theme', wd.theme));
        if (wd.image && (idx !== featured || artMode)) { var pic = el('img', 'wpal__img'); pic.src = wd.image; pic.alt = 'Outfit inspiration for ' + (wd.event || 'this event'); pic.loading = 'lazy'; r.appendChild(W.danceWardrobe === true ? dancers(pic, wd.image) : pic); }
        var big = el('div', 'wpal__dots');
        pals[idx].forEach(function (c) { if (!c) return; var d = el('span'); d.style.background = FX.hexOf(c); d.title = c; big.appendChild(d); });
        if (pals[idx].length) { r.appendChild(big); r.appendChild(swatchList(pals[idx])); }   // no palette = picture and words only
        if (wd.note) r.appendChild(el('p', 'wcard__note', wd.note));
        if (W.preview && pals[idx].length) r.appendChild(editor(idx));
        rows.appendChild(r);
      });
    }
    function editor(idx) {
      var ed = el('div', 'wcard__edit');
      ed.appendChild(el('p', 'wcard__edit-h', 'Colour palette (preview only)'));
      for (var k = 0; k < 4; k++) (function (k) {
        var row = el('label', 'wrow'); row.appendChild(el('span', '', 'Colour ' + (k + 1)));
        var sel = el('select'), none = el('option', '', k ? '—' : 'Choose'); none.value = ''; sel.appendChild(none);
        Object.keys(FX.WARDROBE_COLOURS).forEach(function (n) { var op = el('option', '', n); op.value = n; sel.appendChild(op); });
        var custom = el('option', '', 'Custom colour'); custom.value = '#custom'; sel.appendChild(custom);
        var pick = el('input'); pick.type = 'color'; pick.value = '#C2185B';
        var cur = pals[idx][k] || '';
        if (cur.charAt(0) === '#') { sel.value = '#custom'; pick.value = cur; } else sel.value = cur;
        pick.hidden = sel.value !== '#custom';
        function set(v) { pals[idx][k] = v; pals[idx] = pals[idx].filter(function (x, i) { return x || i < k; }); update(idx); }
        sel.addEventListener('change', function () { pick.hidden = sel.value !== '#custom'; set(sel.value === '#custom' ? pick.value : sel.value); });
        pick.addEventListener('change', function () { set(pick.value); });
        row.appendChild(sel); row.appendChild(pick); ed.appendChild(row);
      })(k);
      var feat = el('label', 'wfeat'), rb = el('input'); rb.type = 'radio'; rb.name = 'wfeat'; rb.checked = idx === featured;
      rb.addEventListener('change', function () { featured = idx; drawFeature(); drawRows(); });
      feat.appendChild(rb); feat.appendChild(document.createTextNode(' Dress the models in this palette')); ed.appendChild(feat);
      var copy = el('button', 'wcopy', 'Copy these choices'); copy.type = 'button';
      copy.addEventListener('click', function () {
        var txt = list.map(function (w, i) { return (w.event || 'Event') + ': ' + (pals[i].filter(Boolean).join(', ') || '—') + (i === featured ? ' (models)' : ''); }).join(' | ');
        try { navigator.clipboard.writeText(txt).then(function () { copy.textContent = 'Copied — paste it to Claude'; setTimeout(function () { copy.textContent = 'Copy these choices'; }, 2500); }, function () { copy.textContent = txt; }); } catch (x) { copy.textContent = txt; }
      });
      ed.appendChild(copy);
      return ed;
    }
    function update(idx) {
      if (idx === featured) drawFeature();
      var rowsEls = rows.children, pos = 0;
      for (var i = 0; i < list.length; i++) { if (i === featured && !W.preview && !artMode) continue; if (i === idx) break; pos++; }
      var r = rowsEls[pos]; if (!r) return;
      var big = r.querySelector('.wpal__dots'); big.innerHTML = '';
      pals[idx].forEach(function (c) { if (!c) return; var d = el('span'); d.style.background = FX.hexOf(c); d.title = c; big.appendChild(d); });
      var old = r.querySelector('.wcard__sw'); old.replaceWith(swatchList(pals[idx]));
    }
    drawFeature(); drawRows();
  })();

  /* ---------- venue ---------- */
  var V = W.venue || {};
  (V.notes || []).forEach(function (n) { $('#venueNotes').appendChild(el('li', '', n)); });
  if (V.mapLink) $('#mapBtn').href = V.mapLink; else $('#mapBtn').hidden = true;

  /* ---------- gallery ---------- */
  var photos = V.photos || [];
  if (!photos.length) $('#gallery').hidden = true;
  else {
    var tr = $('#galTrack');
    photos.forEach(function (src, k) { var im = el('img'); im.src = src; im.alt = (V.name || 'Venue') + ' — photo ' + (k + 1); im.loading = 'lazy'; tr.appendChild(im); });
    function go(dir) { var w = tr.clientWidth, i = Math.round(tr.scrollLeft / Math.max(1, w)) + dir; i = (i + photos.length) % photos.length; tr.scrollTo({ left: i * w, behavior: reduce ? 'auto' : 'smooth' }); }
    $('#galPrev').addEventListener('click', function () { go(-1); });
    $('#galNext').addEventListener('click', function () { go(1); });
    if (photos.length < 2) { $('#galPrev').hidden = true; $('#galNext').hidden = true; }
    tr.tabIndex = 0;
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  }

  /* ---------- childhood photo carousel (W.childhood) ---------- */
  (function () {
    var list = (W.childhood || {}).photos || [], sec = $('#childhood');
    if (!sec || !list.length || show.childhood === false) return;
    sec.hidden = false;
    var tr = $('#kidsTrack'), dots = $('#kidsDots'), cur = 0, timer, seen = false, stopped = false;
    list.forEach(function (src, k) {
      var f = el('figure', 'kids__card'), im = el('img');
      im.src = src; im.width = 960; im.height = 1200; im.loading = 'lazy'; im.alt = 'Childhood photo ' + (k + 1) + ' of ' + list.length;
      f.appendChild(im); tr.appendChild(f);
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (k + 1));
      b.addEventListener('click', function () { stop(); go(k); }); dots.appendChild(b);
    });
    var cards = $$('#kidsTrack .kids__card');
    function mark(k) { cur = k; cards.forEach(function (c, i) { c.classList.toggle('on', i === k); }); $$('#kidsDots button').forEach(function (b, i) { b.setAttribute('aria-current', String(i === k)); }); }
    function go(k) { k = (k + list.length) % list.length; var c = cards[k]; tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); }
    tr.addEventListener('scroll', function () {
      var mid = tr.scrollLeft + tr.clientWidth / 2, best = 0, d = 1e9;
      cards.forEach(function (c, i) { var x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (x < d) { d = x; best = i; } });
      if (best !== cur) mark(best);
    }, { passive: true });
    function stop() { stopped = true; clearInterval(timer); }   // the guest takes over: no more moving by itself
    ['pointerdown', 'wheel', 'touchstart', 'focusin'].forEach(function (e) { tr.addEventListener(e, stop, { passive: true }); });
    $('#kidsPrev').addEventListener('click', function () { stop(); go(cur - 1); });
    $('#kidsNext').addEventListener('click', function () { stop(); go(cur + 1); });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(cur - 1); } });
    mark(0);
    if (!reduce && 'IntersectionObserver' in window) new IntersectionObserver(function (en) {
      seen = en[0].isIntersecting; clearInterval(timer);
      if (seen && !stopped) timer = setInterval(function () { go(cur + 1); }, 4000);
    }, { threshold: .4 }).observe(tr);
  })();

  /* ---------- RSVP on WhatsApp ---------- */
  (function () {
    var R = W.rsvp || {}, num = String(R.number || '').replace(/\D/g, ''), btn = $('#waBtn'), alt = $('#waAlt');
    var msg = String(R.message || 'Hello! I would like to confirm my presence for the wedding.').replace('{name}', guest || '___');
    if (num) {
      btn.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
      alt.textContent = 'Opens the WhatsApp chat with ' + (R.name || 'the RSVP team');
    } else {
      btn.removeAttribute('href'); btn.setAttribute('aria-disabled', 'true'); btn.style.opacity = '.5'; btn.style.pointerEvents = 'none';
      alt.textContent = W.preview ? 'Preview: the RSVP WhatsApp number is still to be added.' : 'RSVP details coming soon.';
    }
  })();

  /* ---------- contacts ---------- */
  (W.contacts || []).forEach(function (c) {
    var d = el('div', 'person');
    d.appendChild(el('h3', '', c.name)); d.appendChild(el('p', '', c.role || ''));
    if (c.whatsapp) { var a = el('a', 'btn', 'WhatsApp'); a.href = 'https://wa.me/' + String(c.whatsapp).replace(/\D/g, ''); a.target = '_blank'; a.rel = 'noopener'; d.appendChild(a); }
    $('#contactList').appendChild(d);
  });
  if (!(W.contacts || []).length) $('#contacts').hidden = true;

  /* ---------- top navigation (only sections that are shown) ---------- */
  [['top', 'Our wedding'], ['events', 'Events'], ['wardrobe', 'Wardrobe'], ['venue', 'Venue'], ['gallery', 'Gallery'], ['rsvp', 'RSVP']].forEach(function (n) {
    var s = document.getElementById(n[0]); if (!s || s.hidden) return;
    var a = el('a', '', n[1]); a.href = '#' + n[0]; $('#nav').appendChild(a);
  });

  /* ---------- preview colour switcher ---------- */
  if (W.preview) {
    var pnl = $('#studioPanel'), tg = $('#studioToggle');
    $('#studio').hidden = false;
    if (TH) Object.keys(TH.packs).forEach(function (k) {
      var b = el('button', '', TH.packs[k].label); b.type = 'button'; b.setAttribute('aria-pressed', String(k === packName));
      b.addEventListener('click', function () {
        packName = k; PACK = TH.packs[k]; fromPackSwitch = true;
        $$('#packList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (PALETTES[PACK.palette]) { pal = PACK.palette; $$('#palList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-pal') === pal)); }); applyPalette(); }
        applyPack(true); drawSeal();
        if (gd) { decor = k; buildGarden(true); gd.classList.remove('grow'); void gd.offsetWidth; gd.classList.add('grow'); }
        if (FX && !reduce) FX.petalShower(TH.petals(k));
        try { var u = new URL(location.href); u.searchParams.set('theme', k); history.replaceState(null, '', u); } catch (e) {}
      });
      $('#packList').appendChild(b);
    });
    $('#replayBtn').addEventListener('click', function () {
      window.scrollTo(0, 0); opening.classList.remove('open', 'gone'); document.body.classList.add('locked');
      if (gd) gd.classList.remove('grow'); audio.pause(); pnl.hidden = true; tg.setAttribute('aria-expanded', 'false');
    });
    tg.addEventListener('click', function () { var o = pnl.hidden; pnl.hidden = !o; tg.setAttribute('aria-expanded', String(o)); });
    Object.keys(PALETTES).forEach(function (k) {
      var p = PALETTES[k], b = el('button'); b.type = 'button';
      var sw = el('span', 'studio__sw');
      [p.paper, p.gold, p.sage].forEach(function (c) { var i = el('i'); i.style.background = c; sw.appendChild(i); });
      b.appendChild(sw); b.appendChild(document.createTextNode(p.label));
      b.setAttribute('aria-pressed', String(k === pal)); b.setAttribute('data-pal', k);
      b.addEventListener('click', function () { pal = k; bgName = ''; $$('#bgList button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); $$('#palList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); applyPalette(); });
      $('#palList').appendChild(b);
    });
    Object.keys(BACKGROUNDS).forEach(function (k) {
      var b = el('button', 'studio__bg'); b.type = 'button'; b.title = k;
      var sw = el('i'); sw.style.background = BACKGROUNDS[k][0]; sw.style.boxShadow = 'inset 0 0 0 3px ' + BACKGROUNDS[k][0] + ', inset 0 0 0 5px ' + BACKGROUNDS[k][1];
      b.appendChild(sw); b.appendChild(document.createTextNode(k));
      b.setAttribute('aria-pressed', String(k === bgName));
      b.addEventListener('click', function () { bgName = k; $$('#bgList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); $$('#palList button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); applyPalette(); });
      $('#bgList').appendChild(b);
    });
    ['Same as background'].concat(Object.keys(BACKGROUNDS)).forEach(function (k, i) {
      var b = el('button', 'studio__bg'); b.type = 'button'; b.title = k;
      var sw = el('i'); sw.style.background = i ? BACKGROUNDS[k][0] : 'linear-gradient(135deg,#F2E9DC 50%,#5A1520 50%)';
      b.appendChild(sw); b.appendChild(document.createTextNode(k));
      b.setAttribute('aria-pressed', String(i ? k === doorName : !doorName));
      b.addEventListener('click', function () { doorName = i ? k : ''; $$('#doorList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); setDoor(); if (!opening.classList.contains('open')) return; $('#replayBtn').click(); });
      $('#doorList').appendChild(b);
    });
    [['theme', 'Match the theme'], ['original', 'Original colours']].forEach(function (o) {
      var b = el('button', '', o[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(o[0] === artCol));
      b.addEventListener('click', function () { artCol = o[0]; $$('#artList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); applyArtColour(o[0]); });
      $('#artList').appendChild(b);
    });
    Object.keys(ICON_COLOURS).forEach(function (k) {
      var b = el('button'); b.type = 'button';
      var dot = el('span', 'studio__dot'); dot.style.background = ICON_COLOURS[k][1]; b.appendChild(dot); b.appendChild(document.createTextNode(ICON_COLOURS[k][0]));
      b.setAttribute('aria-pressed', String(k === iconCol));
      b.addEventListener('click', function () { iconCol = k; $$('#iconList button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); applyIconColour(k); });
      $('#iconList').appendChild(b);
    });
  }

  /* ---------- gentle scroll-in ---------- */
  $$('.sec').forEach(function (n) { n.classList.add('rise'); });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .08 });
    $$('.rise').forEach(function (n) { io.observe(n); });
  } else { $$('.rise').forEach(function (n) { n.classList.add('in'); }); }
})();
