/* The Select · weather and what to wear.
   Shows each event with its weather icon, temperature at the start time and a dressing tip.
   - More than 10 days before: "typical weather" = the average of the same dates over the last 5 years.
   - From 10 days before: the live forecast, fetched fresh every time a guest opens the invite.
   - After the last event the section hides itself. If nothing can be loaded, it stays hidden.
   Data: Open-Meteo (free, no key). Settings in wedding.js → weather: { place, lat, lon }  (show.weather: false hides it).
   You should not need to edit this file. */
(function () {
  'use strict';
  var W = window.WEDDING || {}, cfg = W.weather || {};
  if ((W.show || {}).weather === false || cfg.lat == null || cfg.lon == null) return;

  /* ---------- events with a start time ---------- */
  var evs = [];
  (W.days || []).forEach(function (d) {
    (d.events || []).forEach(function (e) {
      if (!e.start) return;
      var t = new Date(e.start);
      if (isNaN(t)) return;
      evs.push({ name: e.name, start: e.start, t: t, end: e.end ? new Date(e.end) : new Date(t.getTime() + 4 * 36e5),
        lat: e.lat != null ? e.lat : cfg.lat, lon: e.lon != null ? e.lon : cfg.lon });
    });
  });
  if (!evs.length) return;
  evs.sort(function (a, b) { return a.t - b.t; });
  var now = new Date();
  if (now > evs[evs.length - 1].end) return;   // wedding is over

  // local date and hour at the venue, read straight from the ISO text (e.g. 2027-02-28T19:00:00+05:30)
  function localDate(iso) { return iso.slice(0, 10); }
  function localHour(iso) { return parseInt(iso.slice(11, 13), 10) || 0; }
  var firstDay = localDate(evs[0].start), lastDay = localDate(evs[evs.length - 1].start);
  var daysAway = (evs[0].t - now) / 864e5;
  var live = daysAway <= 10;

  /* ---------- icons (fine line, follow the text colour) ---------- */
  var S = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var sunRays = '<path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>';
  var cloud = '<path d="M7 18.5h10a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 10.3 4.1 4.1 0 0 0 7 18.5Z"/>';
  var ICON = {
    sun: S + '<circle cx="12" cy="12" r="4.2"/>' + sunRays + '</svg>',
    moon: S + '<path d="M19.5 14.6A8 8 0 1 1 9.4 4.5a6.4 6.4 0 0 0 10.1 10.1Z"/></svg>',
    sunCloud: S + '<path d="M9.5 3v1.4M4 8.5h1.4M5.6 4.6l1 1M13.4 4.6l-1 1"/><path d="M6.6 10.5a3.2 3.2 0 0 1 5.9-1.7"/>' + '<path d="M9 19.5h8.5a3 3 0 0 0 .3-6 4.3 4.3 0 0 0-8.1-1A3.5 3.5 0 0 0 9 19.5Z"/></svg>',
    moonCloud: S + '<path d="M12.8 7.6A4.2 4.2 0 0 1 7.5 3.4a4.6 4.6 0 0 0 .3 8.6"/><path d="M9 19.5h8.5a3 3 0 0 0 .3-6 4.3 4.3 0 0 0-8.1-1A3.5 3.5 0 0 0 9 19.5Z"/></svg>',
    cloud: S + cloud + '</svg>',
    fog: S + '<path d="M4 9h16M6 13h12M4 17h16"/></svg>',
    rain: S + '<path d="M7 15.5h10a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 7.3 4.1 4.1 0 0 0 7 15.5Z"/><path d="M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5"/></svg>',
    storm: S + '<path d="M7 15.5h10a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 7.3 4.1 4.1 0 0 0 7 15.5Z"/><path d="m12.5 16.5-2 3h3l-2 3"/></svg>',
    snow: S + cloud.replace('18.5', '15.5') + '<path d="M9 19.5h.01M12 21h.01M15 19.5h.01"/></svg>'
  };
  // WMO weather code → kind
  function kind(code) {
    if (code == null) return 'clear';
    if (code <= 1) return 'clear';
    if (code === 2) return 'partly';
    if (code === 3) return 'cloudy';
    if (code === 45 || code === 48) return 'fog';
    if (code >= 95) return 'storm';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    return 'rain';
  }
  var RANK = { clear: 0, partly: 1, cloudy: 2, fog: 3, rain: 4, storm: 5, snow: 6 };
  function iconFor(k, night) {
    if (k === 'clear') return night ? ICON.moon : ICON.sun;
    if (k === 'partly') return night ? ICON.moonCloud : ICON.sunCloud;
    return ICON[k] || ICON.cloud;
  }
  function words(k, night) {
    return { clear: night ? 'Clear night' : 'Sunny', partly: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Misty',
      rain: 'Chance of rain', storm: 'Chance of thunderstorms', snow: 'Chance of snow' }[k];
  }
  function tip(temp, k, night) {
    if (k === 'rain' || k === 'storm') return 'Keep an umbrella handy';
    if (k === 'snow') return 'Snow likely, so dress warmly';
    if (temp <= 12) return night ? 'Cold night, so bring a warm shawl or jacket' : 'Chilly, so bring a warm layer';
    if (temp <= 17) return night ? 'Cool evening, so bring a shawl' : 'Mild and fresh, so bring a light layer';
    if (temp <= 26) return night ? 'Pleasant evening, light layers are perfect' : (k === 'clear' ? 'Bright and pleasant, light fabrics are perfect' : 'Pleasant, light fabrics are perfect');
    if (temp <= 32) return night ? 'Warm evening, breathable fabrics' : 'Warm, so choose breathable fabrics';
    return 'Hot, so light cottons, sunglasses and water';
  }

  /* ---------- data ---------- */
  function j(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function q(o) { return Object.keys(o).map(function (k) { return k + '=' + encodeURIComponent(o[k]); }).join('&'); }
  function shiftYear(d, dy) { // "2027-02-28" → same day dy years earlier (29 Feb → 28 Feb)
    var y = +d.slice(0, 4) - dy, md = d.slice(5) === '02-29' ? '02-28' : d.slice(5);
    return y + '-' + md;
  }
  function groups() { // events grouped by place (most weddings: one place)
    var g = {};
    evs.forEach(function (e) { var key = (+e.lat).toFixed(2) + ',' + (+e.lon).toFixed(2); (g[key] = g[key] || []).push(e); });
    return g;
  }
  function liveFor(list) {
    var e0 = list[0];
    return j('https://api.open-meteo.com/v1/forecast?' + q({ latitude: e0.lat, longitude: e0.lon, hourly: 'temperature_2m,weather_code,precipitation_probability',
      timezone: 'auto', start_date: firstDay, end_date: lastDay })).then(function (d) {
      var times = d.hourly.time;
      list.forEach(function (e) {
        var key = localDate(e.start) + 'T' + ('0' + localHour(e.start)).slice(-2) + ':00', i = times.indexOf(key);
        if (i < 0) return;
        var k = kind(d.hourly.weather_code[i]), pp = (d.hourly.precipitation_probability || [])[i];
        if (pp != null && pp >= 40 && RANK[k] < RANK.rain) k = 'rain';
        e.temp = Math.round(d.hourly.temperature_2m[i]); e.k = k;
        var day = times.map(function (t, n) { return t.slice(0, 10) === localDate(e.start) ? d.hourly.temperature_2m[n] : null; }).filter(function (v) { return v != null; });
        if (day.length) { e.hi = Math.round(Math.max.apply(null, day)); e.lo = Math.round(Math.min.apply(null, day)); }
      });
    });
  }
  function typicalFor(list) {
    var e0 = list[0], years = [1, 2, 3, 4, 5];
    var cacheKey = 'sel-wx-' + e0.lat + ',' + e0.lon + ',' + firstDay + ',' + lastDay, cached = null;
    try { cached = JSON.parse(localStorage.getItem(cacheKey) || 'null'); } catch (e) {}
    var get = cached ? Promise.resolve(cached) : Promise.all(years.map(function (dy) {
      return j('https://archive-api.open-meteo.com/v1/archive?' + q({ latitude: e0.lat, longitude: e0.lon, hourly: 'temperature_2m,weather_code',
        timezone: 'auto', start_date: shiftYear(firstDay, dy), end_date: shiftYear(lastDay, dy) }))
        .then(function (d) { return { dy: dy, h: d.hourly }; }, function () { return null; });
    })).then(function (res) {
      res = res.filter(Boolean);
      if (!res.length) throw new Error('no history');
      try { localStorage.setItem(cacheKey, JSON.stringify(res)); } catch (e) {}
      return res;
    });
    return get.then(function (res) {
      list.forEach(function (e) {
        var temps = [], counts = {}, his = [], los = [];
        res.forEach(function (r) {
          var dd = shiftYear(localDate(e.start), r.dy), day = [];
          r.h.time.forEach(function (t, n) { if (t.slice(0, 10) === dd && r.h.temperature_2m[n] != null) day.push(r.h.temperature_2m[n]); });
          if (day.length) { his.push(Math.max.apply(null, day)); los.push(Math.min.apply(null, day)); }
          var key = shiftYear(localDate(e.start), r.dy) + 'T' + ('0' + localHour(e.start)).slice(-2) + ':00', i = r.h.time.indexOf(key);
          if (i < 0 || r.h.temperature_2m[i] == null) return;
          temps.push(r.h.temperature_2m[i]);
          var k = kind(r.h.weather_code[i]); counts[k] = (counts[k] || 0) + 1;
        });
        if (!temps.length) return;
        var avg = function (a) { return Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length); };
        e.temp = avg(temps); if (his.length) { e.hi = avg(his); e.lo = avg(los); }
        // the usual sky: rain only if it happened in at least 2 of the years
        var wet = (counts.rain || 0) + (counts.storm || 0) + (counts.snow || 0);
        if (wet >= 2) e.k = (counts.storm || 0) > (counts.rain || 0) ? 'storm' : 'rain';
        else { var best = 'clear', n = -1; ['clear', 'partly', 'cloudy', 'fog'].forEach(function (k) { if ((counts[k] || 0) > n) { n = counts[k] || 0; best = k; } }); e.k = best; }
      });
    });
  }

  /* ---------- draw ---------- */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function when(e) {
    var d = localDate(e.start), h = localHour(e.start), m = parseInt(e.start.slice(14, 16), 10) || 0;
    var hh = h % 12 || 12, ap = h < 12 ? 'AM' : 'PM';
    return (+d.slice(8, 10)) + ' ' + MON[+d.slice(5, 7) - 1] + ', ' + hh + (m ? ':' + ('0' + m).slice(-2) : '') + ' ' + ap;
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shortName(n) {
    n = String(n || '');
    if (n.indexOf('&') > -1) n = n.split('&').pop();
    return n.replace(/\b(lunch|brunch|ceremony|dinner|night|evening|party|function|celebration)\b/ig, '').replace(/\s+/g, ' ').trim() || n;
  }
  function hourTxt(iso) { var h = localHour(iso), m = parseInt(iso.slice(14, 16), 10) || 0; return (h % 12 || 12) + (m ? ':' + ('0' + m).slice(-2) : '') + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function draw() {
    var rows = evs.filter(function (e) { return e.temp != null && e.end > now; });
    if (!rows.length) return;
    // the headline is the wedding itself (or the last event)
    var main = rows.filter(function (e) { return /wedding|shaadi|phera|anand|nikah|vivah/i.test(e.name); }).pop() || rows[rows.length - 1];
    var mh = localHour(main.start), mNight = mh >= 18 || mh < 6;
    var coolest = rows.reduce(function (a, e) { return e.temp < a.temp ? e : a; }, rows[0]);
    var ch = localHour(coolest.start);
    var tipLine = tip(coolest.temp, coolest.k || 'clear', ch >= 18 || ch < 6);
    var md = localDate(main.start);
    var box = document.createElement('div');
    box.className = 'wxm'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Weather');
    box.innerHTML = '<div class="wxm__card">' +
      '<button class="wxm__x" type="button" aria-label="Close">&times;</button>' +
      '<div class="wxm__top"><div><p class="wxm__place">' + esc(cfg.place || W.venue && W.venue.city || '') +
        ' <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M21 3 3 10.5l7.6 2.9L13.5 21z"/></svg></p>' +
        '<p class="wxm__big">' + main.temp + '°</p><p class="wxm__for">' + esc(shortName(main.name)) + ' · ' + (+md.slice(8, 10)) + ' ' + MON[+md.slice(5, 7) - 1] + ', ' + hourTxt(main.start) + '</p></div>' +
        '<div class="wxm__side"><span class="wxm__sic">' + iconFor(main.k || 'clear', mNight) + '</span>' +
        (main.hi != null ? '<p class="wxm__hl">↑' + main.hi + '°</p><p class="wxm__hl wxm__hl--lo">↓' + main.lo + '°</p>' : '') + '</div></div>' +
      '<div class="wxm__rows">' + rows.map(function (e) {
        var h = localHour(e.start), night = h >= 18 || h < 6, k = e.k || 'clear';
        return '<div class="wxm__row"><span class="wxm__ev">' + esc(shortName(e.name)) + '</span><span class="wxm__tm">' + hourTxt(e.start) + '</span>' +
          '<span class="wxm__ic" title="' + words(k, night) + '">' + iconFor(k, night) + '</span><span class="wxm__t">' + e.temp + '°</span></div>';
      }).join('') + '</div>' +
      '<p class="wxm__tip">' + tipLine + '</p>' +
      '<p class="wxm__note">' + (live ? 'Live forecast · updated ' + now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        : 'Typical for these dates · live from ' + (function (f) { return f.getDate() + ' ' + MON[f.getMonth()]; })(new Date(evs[0].t.getTime() - 10 * 864e5))) + '</p>' +
      '</div>';
    document.body.appendChild(box);
    function open(ev) { if (ev) ev.preventDefault(); box.hidden = false; requestAnimationFrame(function () { box.classList.add('on'); }); box.querySelector('.wxm__x').focus(); }
    function close() { box.classList.remove('on'); setTimeout(function () { box.hidden = true; }, 250); }
    box.addEventListener('click', function (ev) { if (ev.target === box || ev.target.closest('.wxm__x')) close(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !box.hidden) close(); });
    // "Weather" in the top menu, just before Venue
    var nav = document.getElementById('nav');
    if (nav) {
      var a = document.createElement('a'); a.href = '#weather'; a.textContent = 'Weather'; a.addEventListener('click', open);
      var ven = nav.querySelector('a[href="#venue"]'); nav.insertBefore(a, ven || null);
    }
    window.SELECT_WEATHER = { open: open };
  }

  var g = groups(), jobs = Object.keys(g).map(function (k) {
    return (live ? liveFor(g[k]).catch(function () { return typicalFor(g[k]); }) : typicalFor(g[k])).catch(function () {});
  });
  Promise.all(jobs).then(draw, function () {});
})();
