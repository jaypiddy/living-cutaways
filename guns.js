/* Shared parts for the firearms series: outline helper, springs, cartridges, and one firing-cycle state machine that every scene drives its drawing from. */
(function () {
var L = LC, G = window.LG = {};
/* closed outline through points [x, y, corner radius] */
G.rp = function (c, p) { var n = p.length, i, a = p[n - 1], b = p[0]; c.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; c.arcTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] || 0); } c.closePath(); };
G.out = function (d, p, o) { return d.shape(function (c) { G.rp(c, p); }, o); };
G.zig = function (d, x0, y0, x1, y1, n, w, o) { var p = [], i, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w; for (i = 0; i <= n; i++) p.push([x0 + dx * i / n + (i % 2 ? nx : -nx), y0 + dy * i / n + (i % 2 ? ny : -ny)]); d.poly(p, o || { open: true, stroke: 'ink', line: 0.4 }); };
/* cartridges, nose to the left, origin at the middle of the case head. cl case length, cd diameter, bl bullet length, neck = neck diameter as a share of the body */
G.C = { p9: { cl: 19, cd: 9.9, bl: 10.5 }, a45: { cl: 22.8, cd: 12, bl: 9.6 }, c45: { cl: 32.6, cd: 12.2, bl: 8, rim: 0.7 }, m44: { cl: 32.6, cd: 11.6, bl: 8.4, rim: 0.7 }, w44: { cl: 33, cd: 11.9, bl: 7.6, rim: 0.7, neck: 0.93 }, m8: { cl: 57, cd: 11.9, bl: 24, neck: 0.76 }, s30: { cl: 63.3, cd: 12, bl: 21.5, neck: 0.72 }, b303: { cl: 56, cd: 11.6, bl: 21, neck: 0.74, rim: 0.9 }, r762: { cl: 38.7, cd: 11.3, bl: 17.3, neck: 0.76 }, r556: { cl: 44.7, cd: 9.6, bl: 12.7, neck: 0.67 }, g12: { cl: 60, cd: 20.3, shell: 1 } };
G.cart = function (d, x, y, r, o, live, tone, sc) {
  var cl = o.cl, h = o.cd / 2, nk = o.neck ? h * o.neck : h, sh = o.neck ? cl * 0.78 : cl, rim = o.rim || 0;
  d.push(x, y, r, sc || 1, sc || 1);
  d.shape(function (c) { c.moveTo(0, -h); c.lineTo(-sh, -h); if (o.neck) { c.lineTo(-sh - cl * 0.07, -nk); c.lineTo(-cl, -nk); c.lineTo(-cl, nk); c.lineTo(-sh - cl * 0.07, nk); } c.lineTo(-sh, h); c.lineTo(0, h); c.closePath(); }, { tone: tone == null ? 0.25 : tone, line: 0.3 });
  d.rect(-(o.shell ? 9 : 1.3), -h - rim, o.shell ? 9 : 1.3, 2 * (h + rim), { fill: 'ink', line: 0 });
  if (live !== false && !o.shell) d.shape(function (c) { c.moveTo(-cl, -nk); c.quadraticCurveTo(-cl - o.bl * 0.85, -nk, -cl - o.bl, 0); c.quadraticCurveTo(-cl - o.bl * 0.85, nk, -cl, nk); c.closePath(); }, { fill: 'ink', line: 0 });
  if (o.shell && live === false) d.rect(-cl - 6, -h, 6, 2 * h, { tone: 0.25, line: 0.3 });
  d.pop();
};
/* the shot: gas and bullet down a bore from x0 to x1 (muzzle) at height y, then flash and flight. sc scales the bullet */
G.shot = function (d, s, x0, x1, y, o, sc, flash) {
  if (s.f < 0) return; sc = sc || 1; var h = o.cd * (o.neck || 1) / 2 * sc * 0.92, bl = (o.bl || 8) * sc;
  if (s.f < 1) { var x = L.lerp(x0, x1, s.f); d.rect(x, y - h, x0 - x, 2 * h, { fill: 'red', line: 0, alpha: 0.55 }); if (!o.shell) d.shape(function (c) { c.moveTo(x, -h + y); c.quadraticCurveTo(x - bl * 0.85, -h + y, x - bl, y); c.quadraticCurveTo(x - bl * 0.85, h + y, x, h + y); c.closePath(); }, { fill: 'ink', line: 0 }); }
  else if (flash !== false) { var g = (s.f - 1) / 1.4, m = x1 - (s.f - 1) * 70 * sc, q = sc * 1.2; if (!o.shell) d.shape(function (c) { c.moveTo(m, -h + y); c.quadraticCurveTo(m - bl * 0.85, -h + y, m - bl, y); c.quadraticCurveTo(m - bl * 0.85, h + y, m, h + y); c.closePath(); }, { fill: 'ink', line: 0 });
    d.poly([[x1, y - 4 * q], [x1 - (8 + g * 14) * q, y - (9 + g * 8) * q], [x1 - (5 + g * 10) * q, y - 2 * q], [x1 - (12 + g * 20) * q, y], [x1 - (5 + g * 10) * q, y + 2 * q], [x1 - (8 + g * 14) * q, y + (9 + g * 8) * q], [x1, y + 4 * q]], { fill: 'red', line: 0, alpha: L.clamp(1 - g, 0, 1) * 0.8 }); }
  /* a shell throws a charge of buckshot: nine pellets packed three by three in the bore, opening into a cone once they leave it, with the wad trailing */
  if (o.shell && (s.f < 1 || flash !== false)) { var t = Math.max(0, s.f - 1), xf = s.f < 1 ? L.lerp(x0, x1, s.f) : x1 - t * 110 * sc, pr = h / 3.3, J = [0.2, -0.5, 0.7, -0.3, 0.9, -0.8, 0.4, -0.1, 0.6], i, al = L.clamp(1.25 - t / 1.4, 0, 1);
    for (i = 0; i < 9; i++) { var row = i % 3 - 1, cl = Math.floor(i / 3); d.circ(xf + pr + cl * pr * 2.05 + t * (cl * 9 + J[i] * 6) * sc, y + row * pr * 2.1 + t * (row * 18 + J[8 - i] * 9) * sc, pr, { fill: 'ink', line: 0, alpha: al }); }
    d.rect(xf + pr * 6.6 + t * 34 * sc, y - h * 0.9, pr * 2.2, h * 1.8, { tone: 0.3, line: 0.3 * sc, alpha: al }); }
};
function go(s, ph) { s.ph = ph; s.pt = 0; s.k = 0; }
function fire(s) { s.f = 0; s.spent = true; s.ej = false; s.shots++; go(s, 'fire'); }
G.trigger = function (s, def) { if (s.ph !== 'idle') return; s.burst = (def.burst || 1) - 1; go(s, 'pull'); };
G.cycle = function (s, def) { if (s.ph !== 'idle' || def.revolver || def.openBolt) return; s.live = s.ch; s.ch = false; s.spent = false; s.ej = false; go(s, 'open'); };
G.reload = function (s) { if (s.ph === 'idle' || s.ph === 'empty') go(s, 'reload'); };
G.make = function (def) {
  var T = { pull: 0.45, fire: 0.2, open: 0.4, close: 0.45, reset: 0.3, reload: 1.8, click: 0.3 }, k; for (k in def.times || {}) T[k] = def.times[k];
  var rounds = function (s) { return s.mag + (s.ch ? 1 : 0); };
  LC.scene({
    id: def.id, title: def.title, maker: def.maker, model: def.model, year: def.year, blurb: def.blurb, specs: def.specs, bounds: def.bounds, fine: true, dot: def.dot || (def.bounds.w > 600 ? 3.5 : 4.5), lw: def.lw || 0.35, thumbT: def.thumbT || 1.6, labels: def.labels, tour: [],
    init: function () { return { ph: 'idle', pt: 0, k: 0, p: 0, b: def.openBolt ? 1 : 0, f: -1, r: 0, ch: !def.openBolt && !def.revolver, spent: false, live: false, ej: false, feed: false, mag: def.cap - (def.openBolt || def.revolver ? 0 : 1), idx: 0, burst: 0, shots: 0, demo: true, wait: 0.8, cases: [] }; },
    update: function (s, dt) {
      var i, c, d = T[s.ph] || 1; s.pt += dt; s.k = Math.min(1, s.pt / d); var end = s.pt >= d;
      if (s.ph === 'idle') { s.p = L.approach(s.p, 0, 10, dt); if (s.demo) { s.wait -= dt; if (s.wait <= 0) { if (def.revolver || def.openBolt ? s.mag > 0 : s.ch) G.trigger(s, def); else go(s, 'reload'); } } }
      else if (s.ph === 'pull') { s.p = L.ease(s.k); if (end) { if (def.revolver) { s.idx++; if (s.mag > 0) { s.mag--; fire(s); } else go(s, 'click'); } else if (def.openBolt) { s.feed = s.mag > 0; if (s.feed) s.mag--; go(s, 'close'); } else if (s.ch) { s.ch = false; fire(s); } else go(s, 'click'); } }
      else if (s.ph === 'fire') { if (end) go(s, def.revolver ? 'reset' : 'open'); }
      else if (s.ph === 'click') { if (end) go(s, 'reset'); }
      else if (s.ph === 'open') {
        s.b = 1 - (1 - s.k) * (1 - s.k);
        if (s.b > (def.ejectAt || 0.7) && !s.ej && (s.spent || s.live)) { s.ej = true; var q = def.port(s); s.cases.push({ x: q[0], y: q[1], vx: q[2], vy: q[3], r: 0, vr: q[4] == null ? 9 : q[4], live: s.live }); s.spent = false; s.live = false; if (def.onEject) def.onEject(s); }
        if (end) { s.b = 1;
          if (def.openBolt) { if (s.burst > 0 && s.mag > 0) { s.burst--; s.feed = true; s.mag--; go(s, 'close'); } else go(s, 'reset'); }
          else if (s.mag === 0 && def.lockOpen) go(s, 'empty'); else { s.feed = s.mag > 0; if (s.feed) s.mag--; go(s, 'close'); } }
      }
      else if (s.ph === 'close') { s.b = 1 - L.ease(s.k); if (end) { s.b = 0; var fed = s.feed; s.feed = false;
          if (def.openBolt) { if (fed) fire(s); else go(s, 'reset'); }
          else { if (fed) s.ch = true; if (s.burst > 0 && s.ch) { s.burst--; s.ch = false; fire(s); } else go(s, 'reset'); } } }
      else if (s.ph === 'reset') { s.p = 1 - s.k; if (def.openBolt) s.b = L.approach(s.b, 1, 12, dt); if (end) { s.p = 0; s.wait = def.pause || 0.9; go(s, 'idle'); } }
      else if (s.ph === 'empty') { s.p = L.approach(s.p, 0, 6, dt); if (s.demo && s.pt > 1) go(s, 'reload'); }
      else if (s.ph === 'reload') { s.r = s.k; if (end) { s.r = 0; s.mag = def.cap; s.idx = 0;
          if (def.revolver || def.openBolt) { s.wait = 0.6; go(s, 'idle'); } else if (s.b >= 1) { s.feed = true; s.mag--; go(s, 'close'); } else if (!s.ch) { s.ej = true; go(s, 'open'); } else { s.wait = 0.6; go(s, 'idle'); } } }
      if (s.f >= 0) { s.f += dt / T.fire; if (s.f > 2.4) s.f = -1; }
      var gy = def.caseStop || 1e4;
      for (i = s.cases.length - 1; i >= 0; i--) { c = s.cases[i]; c.vy += (def.grav || 420) * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > gy) s.cases.splice(i, 1); }
    },
    draw: function (d, s) {
      def.draw(d, s, L.ease(s.r));
      for (var i = 0; i < s.cases.length; i++) G.cart(d, s.cases[i].x, s.cases[i].y, s.cases[i].r, G.C[def.cart], s.cases[i].live, null, def.caseScale || 1);
      var b = def.bounds, z = def.hud || 4, y = b.y + z * 1.9, x1 = b.x + b.w - z * 1.6;
      d.text(def.view || 'SECTION \u00b7 MUZZLE \u2190', b.x + z * 1.6, y, z);
      d.text(s.ph === 'reload' ? 'RELOADING' : def.revolver ? s.mag + ' OF ' + def.cap + ' CHAMBERS LIVE' : def.openBolt || def.belt ? rounds(s) + ' ROUNDS LEFT' : s.mag + (s.ch ? ' + 1 IN THE CHAMBER' : ' \u00b7 CHAMBER EMPTY'), x1, y, z, { align: 'right' });
      d.text(((def.words || {})[s.ph]) || { idle: 'READY', pull: 'TRIGGER', fire: 'FIRED', click: 'CLICK', open: 'OPENING \u00b7 CASE OUT', close: 'CLOSING \u00b7 NEXT ROUND IN', reset: 'RESET', empty: 'EMPTY', reload: 'RELOADING' }[s.ph], x1, y + z * 1.75, z * 0.75, { align: 'right' });
    },
    actions: [
      { label: def.fireLabel || 'Pull trigger', state: function (s) { return s.ph === 'idle' ? 'Ready' : ''; }, disabled: function (s) { return s.ph !== 'idle'; }, run: function (s) { s.demo = false; G.trigger(s, def); } },
      { label: def.cycleLabel || 'Rack slide', desc: 'Work the action by hand', state: function () { return ''; }, disabled: function (s) { return s.ph !== 'idle' || !!def.revolver || !!def.openBolt; }, run: function (s) { s.demo = false; G.cycle(s, def); } },
      { label: 'Reload', state: function (s) { return (def.revolver || def.openBolt ? s.mag : rounds(s)) + ' rounds'; }, disabled: function (s) { return s.ph !== 'idle' && s.ph !== 'empty'; }, run: function (s) { s.demo = false; G.reload(s); } },
      { label: 'Demonstration', desc: 'Fire, reload and repeat', state: function (s) { return s.demo ? 'Running' : 'Off'; }, on: function (s) { return s.demo; }, run: function (s) { s.demo = !s.demo; } }
    ]
  });
};
/* an enlarged view: everything drawn inside fn is in millimetres from (ox, oy), shown S times life size */
G.block = function (d, ox, oy, S, fn) { d.push(ox, oy, 0, S, S); fn(); d.pop(); };
})();
/* revolver cylinder seen from behind: six chambers, the one under the hammer at the top. fired chambers are solid */
LG.cyl = function (d, s, cx, cy, R, rc, cap, prog, dir) {
  var L = LC, i, rot = s.idx + prog, fc = cap - s.mag;
  d.circ(cx, cy, R, { tone: 0.55, line: 0.6 }); d.circ(cx, cy, R * 0.16, { fill: 'ink', line: 0 });
  for (i = 0; i < cap; i++) { var a = -Math.PI / 2 + (dir || 1) * (i - rot) * L.TAU / cap, x = cx + Math.cos(a) * R * 0.63, y = cy + Math.sin(a) * R * 0.63, fired = (((s.idx - i) % cap) + cap) % cap < fc;
    d.circ(x, y, rc, { fill: fired ? 'ink' : 'paper', stroke: 'ink', line: 0.4 }); if (!fired) d.circ(x, y, rc * 0.3, { fill: 'ink', line: 0 }); }
  d.poly([[cx - 3, cy - R - 7], [cx + 3, cy - R - 7], [cx, cy - R - 1.5]], { fill: 'red', line: 0 });
};
