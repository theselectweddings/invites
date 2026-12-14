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
      var it = {chap: ci, title: title, name: name, price: price, note: note, menu: menu, box: box};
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
  function update() {
    var picked = items.filter(function (i) { return i.box.checked; });
    bar.classList.toggle('show', picked.length > 0);
    document.getElementById('shcount').textContent = picked.length + (picked.length === 1 ? ' item selected' : ' items selected');
    var link = location.origin + location.pathname;
    var pkg = (window.PKG || 'The Hills Edition').replace(/&amp;/g, '&');
    var body = '', last = -1;
    picked.forEach(function (i) {
      if (i.chap !== last) { body += (last === -1 ? '' : '\n') + '*' + i.title + '*\n'; last = i.chap; }
      if (i.whole && i.name === i.title) { body += '• ' + (i.price || 'Included in your package') + '\n'; return; }
      body += '• ' + i.name + (i.price ? ' – ' + i.price : '') + (i.note ? ' (' + i.note + ')' : '') + '\n';
      if (i.menu) body += '   Menu: ' + i.menu + '\n';
    });
    var text = greet() + '\n\nAs discussed, here are the options from ' + pkg + ':\n\n' + body +
      '\nYou can see everything, with photos, and build your own package here:\n' + link +
      '\n\nWarm regards,\nMichael & Shikha\nThe Select – Destination Weddings';
    document.getElementById('shwa').href = 'https://wa.me/?text=' + encodeURIComponent(text);
  }
  document.getElementById('shwa').addEventListener('click', update);
  document.getElementById('shclr').onclick = function () {
    document.querySelectorAll('.shk').forEach(function (b) { b.checked = false; }); update();
  };
  update();
})();
