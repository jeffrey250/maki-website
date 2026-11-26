// Page 2 of the Fonterra booklet: a replay of one monitoring visit on the
// estuary map. The USV follows the drawn route, stops at each of the eight
// sites to measure and sample, and the readout beside the map follows it.
// Readings are illustrative. Runs only while page 2 is open (profile.js sends
// 'pg-vis'); the PDF (?print=1) shows the static map.
(function () {
  'use strict';
  var pg = document.getElementById('maungaturoto');
  var svg = pg && pg.querySelector('.mm-svg');
  if (!svg || /[?&]print=1/.test(location.search)) return;
  var path = svg.querySelector('.mm-done'), boat = svg.querySelector('.mm-usv');
  if (!path || !boat || !path.getTotalLength) return;

  var ORDER = ['NL', 'GU', 'KW', 'NC', 'NR', 'SR', 'SC', 'SL'];
  var NAME = { SR: 'SR', SC: 'SC', SL: 'SL', NL: 'NL', NC: 'NC', NR: 'NR', KW: 'Kaiwaka', GU: 'Gundries' };
  var READ = { // temp °C, pH, DO mg/L, salinity PSU, turbidity NTU (illustrative)
    START: [17.5, 7.8, 7.7, 26.6, 12],
    SR: [17.2, 7.9, 8.0, 28.1, 9], SC: [17.3, 7.9, 7.9, 27.8, 10], SL: [17.4, 7.9, 7.8, 27.4, 11],
    NL: [17.6, 7.8, 7.6, 25.9, 13], NC: [17.6, 7.8, 7.5, 25.6, 14], NR: [17.5, 7.8, 7.6, 25.8, 13],
    KW: [18.1, 7.6, 7.2, 18.4, 21], GU: [18.4, 7.5, 7.0, 16.2, 24]
  };
  var hud = {};
  pg.querySelectorAll('[data-mm]').forEach(function (el) { hud[el.dataset.mm] = el; });
  var markers = {};
  svg.querySelectorAll('.mm-site').forEach(function (g) { markers[g.dataset.site] = g; });

  // Where along the route each site is: search forwards, so a site the route
  // passes again later (on the way home) keeps its first visit.
  var L = path.getTotalLength(), stops = [], from = 0;
  ORDER.forEach(function (id) {
    var t = markers[id].transform.baseVal.consolidate().matrix, best = from, bd = 1e9;
    for (var l = from; l <= L; l += 2) {
      var p = path.getPointAtLength(l), d = (p.x - t.e) * (p.x - t.e) + (p.y - t.f) * (p.y - t.f);
      if (d < bd) { bd = d; best = l; }
      if (bd < 4 && d > 400) break;
    }
    stops.push({ id: id, l: best }); from = best + 10;
  });

  // Timeline: travel at an even pace, then measure + sample at each stop.
  // Real-world figures shown in the readout: the owner runs the boat at a
  // cautious 1 m/s (top speed 1.5 m/s) and holds 30–60 s at each site.
  var M_PER_UNIT = 2.3, BOAT_MS = 1.0, HOLD_S = 45;
  var SPEED = L / 30000, MEASURE = 1100, SAMPLE = 1100, HOLD = 3500;
  var plan = [], t = 0, last = 0;
  stops.forEach(function (s, i) {
    var d = (s.l - last) / SPEED;
    plan.push({ t0: t, t1: t + d, l0: last, l1: s.l, prev: i ? stops[i - 1].id : 'START', next: s.id }); t += d;
    plan.push({ t0: t, t1: t + MEASURE, stop: i, phase: 'Measuring' }); t += MEASURE;
    plan.push({ t0: t, t1: t + SAMPLE, stop: i, phase: 'Sampling' }); t += SAMPLE;
    last = s.l;
  });
  plan.push({ t0: t, t1: t + (L - last) / SPEED, l0: last, l1: L, prev: stops[stops.length - 1].id, next: 'START', home: true });
  t += (L - last) / SPEED;
  var TOTAL = t + HOLD;

  function mixR(a, b, k) { return a.map(function (v, i) { return v + (b[i] - v) * k; }); }
  function show(r, wobble) {
    var w = wobble || 0;
    hud.t.textContent = (r[0] + w * 0.05).toFixed(1);
    hud.ph.textContent = r[1].toFixed(1);
    hud['do'].textContent = (r[2] + w * 0.04).toFixed(1);
    hud.sal.textContent = (r[3] + w * 0.1).toFixed(1);
    hud.tu.textContent = Math.round(r[4] + w * 0.6);
  }
  function draw(ms) {
    var seg = null;
    for (var i = 0; i < plan.length; i++) if (ms < plan[i].t1) { seg = plan[i]; break; }
    var l, done = 0, status, siteName, sampling = false, now = null;
    if (!seg) { l = L; done = 8; status = 'Visit complete'; siteName = 'Back on shore'; show(READ.START); }
    else if (seg.stop != null) {
      l = stops[seg.stop].l; now = stops[seg.stop].id; done = seg.stop + (seg.phase === 'Sampling' ? 0.5 : 0);
      status = seg.phase; siteName = 'Site ' + NAME[now]; sampling = true;
      show(READ[now], Math.sin(ms / 300));
    } else {
      var k = (ms - seg.t0) / (seg.t1 - seg.t0);
      l = seg.l0 + (seg.l1 - seg.l0) * k;
      done = seg.home ? 8 : ORDER.indexOf(seg.next);
      status = seg.home ? 'Returning' : 'In transit';
      siteName = seg.home ? 'To shore' : 'To ' + NAME[seg.next];
      show(mixR(READ[seg.prev], READ[seg.next], k), Math.sin(ms / 500));
    }
    var p = path.getPointAtLength(l), q = path.getPointAtLength(Math.min(L, l + 3));
    if (l >= L - 3) q = { x: p.x + (p.x - path.getPointAtLength(L - 3).x), y: p.y + (p.y - path.getPointAtLength(L - 3).y) };
    var ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    boat.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
    boat.classList.toggle('is-sampling', sampling);
    path.style.strokeDasharray = l.toFixed(1) + ' ' + L.toFixed(1);
    ORDER.forEach(function (id, i) {
      markers[id].classList.toggle('is-done', i < Math.floor(done));
      markers[id].classList.toggle('is-now', id === now);
    });
    hud.site.textContent = siteName;
    hud.status.textContent = status;
    hud.done.textContent = Math.floor(done);
    // mission clock: travel at 1 m/s plus a 45 s hold per site visited so far
    var held = 0;
    if (seg && seg.stop != null) held = seg.stop * HOLD_S + HOLD_S * (ms - seg.t0 + (seg.phase === 'Sampling' ? MEASURE : 0)) / (MEASURE + SAMPLE);
    else held = Math.min(8, Math.ceil(done)) * HOLD_S;
    var secs = l * M_PER_UNIT / BOAT_MS + held;
    hud.clock.textContent = Math.floor(secs / 3600) + ':' + ('0' + Math.floor(secs / 60) % 60).slice(-2);
    hud.dist.textContent = (l * M_PER_UNIT / 1000).toFixed(1);
    hud.spd.textContent = (seg && seg.stop == null) ? BOAT_MS.toFixed(1) : '0.0';
    hud.bar.style.width = (l / L * 100).toFixed(1) + '%';
  }

  var on = false, raf = 0, t0 = null, at = 0;
  function frame(now) {
    raf = 0; if (!on) return;
    if (t0 == null) t0 = now - at;
    at = (now - t0) % TOTAL;
    draw(at);
    raf = requestAnimationFrame(frame);
  }
  pg.addEventListener('pg-vis', function (e) {
    on = e.detail;
    if (on) { t0 = null; svg.classList.add('is-mm'); if (!raf) raf = requestAnimationFrame(frame); }
  });
  draw(0);
  // If the book opened straight onto page 2, its first pg-vis fired before this script loaded.
  if (pg.classList.contains('is-in')) { on = true; svg.classList.add('is-mm'); raf = requestAnimationFrame(frame); }
})();
