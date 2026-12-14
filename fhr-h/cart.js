// Build-your-package cart for The Hills Edition pages (fhr-h, fhr-s).
(function () {
  var CAT = window.CAT || {};
  var KEY = 'select-cart-' + location.pathname;
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
  // A shared "My package" link (#p=...) reopens that exact selection.
  var m = location.hash.match(/[#&]p=([^&]+)/);
  if (m) { try { cart = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1]))))) || {}; } catch (e) {} }
  // Toggles that start ticked (décor, DJ) unless the couple has changed them.
  Object.keys(CAT).forEach(function (id) {
    var c = CAT[id];
    if (c.toggle && c.on && !(id in cart)) cart[id] = { q: 1, o: 0 };
  });

  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  var minOf = function (c) { return c.min || 1; };
  var unitPrice = function (c, line) { return c.opts ? c.opts[line.o || 0][1] : c.price; };
  var lineTotal = function (c, line) {
    if (!line || (c.toggle && line.q === 0)) return 0;
    var p = unitPrice(c, line);
    return p == null ? 0 : p * line.q;
  };
  var FX = ['pyro', 'dryice', 'cbomb', 'flower', 'sky', 'fire', 'confetti', 'carriage', 'bubbles', 'vcar', 'caudi', 'cmustang', 'cporsche'];
  var COUNTERS = ['richtaste', 'chaatnation', 'anil', 'chdchaat', 'sagar', 'wadera', 'samual', 'shahtoot', 'fun', 'tea', 'gourmet'];
  var plural = function (u, n) { return n === 1 ? u : (u.slice(-1) === 'y' ? u.slice(0, -1) + 'ies' : u + 's'); };

  function render(el) {
    var id = el.getAttribute('data-id'), c = CAT[id], line = cart[id];
    if (c.toggle) {
      el.className = 'tog' + (line && line.q ? ' checked' : '');
      el.innerHTML = '<span class="box">' + (line && line.q ? '✓' : '') + '</span><b>' + c.label + '</b><em>' + c.shown +
        '</em><small>' + (line && line.q ? 'Added to your package · tap to remove' : 'Tap to add') + '</small>';
      return;
    }
    if (c.requires && !cart[c.requires]) {
      el.className = 'ctl';
      el.innerHTML = '<small style="display:block;color:#8a8076;font-size:13px;line-height:1.4">' + (c.reqText || 'Add the main service first') + '</small>';
      return;
    }
    el.className = 'ctl' + (line ? ' in' : '');
    var h = '<button class="add" type="button">Add</button><div class="on">';
    if (c.opts) {
      h += '<select>' + c.opts.map(function (o, i) {
        return '<option value="' + i + '"' + (line && line.o == i ? ' selected' : '') + '>' + o[0] + ' · ' + inr(o[1]) + '</option>';
      }).join('') + '</select>';
    }
    if (c.max !== 1) {
      var q = line ? line.q : minOf(c);
      var mid = c.big ? '<input type="number" inputmode="numeric" min="' + minOf(c) + '" value="' + q + '" aria-label="Number of ' + plural(c.unit, 2) + '">'
                      : '<span>' + q + ' ' + plural(c.unit, q) + '</span>';
      h += '<div class="step"><button type="button" class="dn" aria-label="Fewer">−</button>' + mid +
        '<button type="button" class="up" aria-label="More">+</button></div>';
    }
    var sub = line ? lineTotal(c, line) : 0;
    h += '<span class="sub">' + (unitPrice(c, line || { o: 0 }) == null ? 'Price on request' : inr(sub)) + '</span>';
    h += '<button type="button" class="rm">Remove</button></div>';
    el.innerHTML = h;
  }

  function refresh() {
    Object.keys(cart).forEach(function (id) { var c = CAT[id]; if (c && c.requires && !cart[c.requires]) delete cart[id]; });
    document.querySelectorAll('[data-id]').forEach(render);
    var total = 325000, n = 1, lines = ['<div class="cl"><span>Wedding planning<small>Team of 10 · always included</small></span><b>' + inr(325000) + '</b></div>'],
        msg = ['Wedding planning: ' + inr(325000)];
    Object.keys(cart).forEach(function (id) {
      var c = CAT[id], line = cart[id];
      if (!c || !line || (c.toggle && !line.q)) return;
      var p = unitPrice(c, line), t = lineTotal(c, line);
      var opt = c.opts ? ' · ' + c.opts[line.o || 0][0] : '';
      var qty = (c.toggle || c.max === 1) ? '' : line.q + ' ' + plural(c.unit, line.q);
      var detail = [qty, opt.replace(' · ', '')].filter(Boolean).join(' · ');
      var price = p == null ? 'On request' : inr(t);
      total += t; n++;
      lines.push('<div class="cl"><span>' + c.name + (detail ? '<small>' + detail + '</small>' : '') + '</span><b>' + price + '</b></div>');
      msg.push(c.name.replace(/&amp;/g, '&') + (detail ? ' (' + detail + ')' : '') + ': ' + price);
    });
    // Automatic charges
    var auto = [];
    if (cart.safa) { auto.push(['Groom’s safa', 2100, 'Added with safa tying']); auto.push(['Turban team travel', 4000, 'Added with safa tying']); }
    if (FX.some(function (id) { return cart[id]; })) auto.push(['Special effects travel', 4000, 'Once, for all special effects']);
    COUNTERS.forEach(function (id) { if (cart[id] && CAT[id].price != null) { var tr = {anil: [15000, 'Per day'], chdchaat: [10000, 'Per day']}[id] || [10000, 'Per counter']; auto.push(['Transport · ' + CAT[id].name, tr[0], tr[1]]); } });
    auto.forEach(function (a) {
      total += a[1];
      lines.push('<div class="cl auto"><span>' + a[0] + '<small>' + a[2] + '</small></span><b>' + inr(a[1]) + '</b></div>');
      msg.push(a[0] + ': ' + inr(a[1]));
    });
    document.getElementById('ctotal').textContent = inr(total);
    document.getElementById('ctotal2').textContent = inr(total);
    document.getElementById('ccount').textContent = '(' + n + ')';
    document.getElementById('clist').innerHTML = lines.join('');
    var code = btoa(unescape(encodeURIComponent(JSON.stringify(cart))));
    var link = location.origin + location.pathname + '#p=' + encodeURIComponent(code);
    var text = 'Hello The Select, we would love to discuss ' + window.PKG + '. Here is our selection:\n\n• ' + msg.join('\n• ') +
      '\n\nEstimated total: ' + inr(total) + '\n(GST and travel to Kasauli extra)\n\nOur package: ' + link;
    document.getElementById('csend').href = 'https://wa.me/919888292868?text=' + encodeURIComponent(text);
    save();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-id]');
    if (!el) return;
    var id = el.getAttribute('data-id'), c = CAT[id], line = cart[id];
    if (c.toggle) { cart[id] = { q: line && line.q ? 0 : 1, o: 0 }; refresh(); return; }
    if (e.target.closest('.add')) cart[id] = { q: c.start || minOf(c), o: 0 };
    else if (e.target.closest('.up')) line.q += 1;
    else if (e.target.closest('.dn')) { if (line.q > minOf(c)) line.q -= 1; else delete cart[id]; }
    else if (e.target.closest('.rm')) delete cart[id];
    else return;
    refresh();
  });
  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-id]');
    if (!el) return;
    var id = el.getAttribute('data-id'), c = CAT[id];
    if (!cart[id]) return;
    if (e.target.tagName === 'SELECT') cart[id].o = +e.target.value;
    else if (e.target.tagName === 'INPUT') cart[id].q = Math.max(minOf(c), parseInt(e.target.value, 10) || minOf(c));
    else return;
    refresh();
  });
  document.getElementById('copen').onclick = function () { document.getElementById('cpanel').hidden = false; };
  document.getElementById('cclose').onclick = function () { document.getElementById('cpanel').hidden = true; };
  document.getElementById('cpanel').onclick = function (e) { if (e.target.id === 'cpanel') e.target.hidden = true; };
  refresh();
})();
