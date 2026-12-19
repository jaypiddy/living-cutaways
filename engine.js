/* Brutalist Cutaways, Swiss halftone engine. World units are millimetres, y down.
   Two canvases per view: T (tone, greys, turned into a halftone screen by CSS) and K (crisp ink and red). */
(function () {
'use strict';
var LC = window.LC = { scenes: {}, order: [] };
var INK = '#0A0A0A', RED = '#D0021B', PAPER = '#ECE9E6', TAU = Math.PI * 2;
LC.TAU = TAU; LC.INK = INK; LC.RED = RED; LC.PAPER = PAPER;
var clamp = LC.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
LC.lerp = function (a, b, t) { return a + (b - a) * t; };
LC.ease = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
LC.approach = function (v, target, rate, dt) { return v + (target - v) * (1 - Math.exp(-rate * dt)); };
LC.hash = function (n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
LC.lin = function (x0, y0, x1, y1, stops) { return { k: 'l', a: [x0, y0, x1, y1], s: stops }; };
LC.rad = function (x, y, r0, r1, stops) { return { k: 'r', a: [x, y, r0, r1], s: stops }; };
LC.scene = function (def) { LC.scenes[def.id] = def; LC.order.push(def.id); def.no = (LC.order.length < 10 ? '0' : '') + LC.order.length; };
function grey(t) { var v = Math.round(255 * (1 - clamp(t, 0, 1))); return 'rgb(' + v + ',' + v + ',' + v + ')'; }
function col(c) { return c === 'ink' ? INK : c === 'red' ? RED : c === 'paper' ? PAPER : c; }

/* ---------- drawing wrapper ---------- */
function D(T, K, z, dpr) { this.T = T; this.K = K; this.z = z; this.px = 1 / z; this.dpr = dpr; this.lw = 0.5; }
var P = D.prototype;
P.push = function (x, y, r, sx, sy) {
  var a = [this.T, this.K];
  for (var i = 0; i < 2; i++) { var c = a[i]; c.save(); c.translate(x || 0, y || 0); if (r) c.rotate(r); if (sx != null) c.scale(sx, sy == null ? sx : sy); }
  return this;
};
P.pop = function () { this.T.restore(); this.K.restore(); return this; };
P.clip = function (build) { var a = [this.T, this.K]; for (var i = 0; i < 2; i++) { a[i].beginPath(); build(a[i]); a[i].clip(); } return this; };
P.gradOf = function (g) {
  var T = this.T, a = g.a, G = g.k === 'l' ? T.createLinearGradient(a[0], a[1], a[2], a[3]) : T.createRadialGradient(a[0], a[1], a[2], a[0], a[1], a[3]);
  for (var i = 0; i < g.s.length; i++) G.addColorStop(g.s[i][0], grey(g.s[i][1]));
  return G;
};
P.shape = function (build, o) {
  o = o || {}; var T = this.T, K = this.K;
  if (o.tone != null || o.grad) { T.beginPath(); build(T); T.fillStyle = o.grad ? this.gradOf(o.grad) : grey(o.tone); T.fill(o.rule || 'nonzero'); }
  if (o.fill) { K.beginPath(); build(K); K.fillStyle = col(o.fill); if (o.alpha != null) K.globalAlpha = o.alpha; K.fill(o.rule || 'nonzero'); K.globalAlpha = 1; }
  var lw = o.line == null ? this.lw : o.line;
  if (lw > 0) {
    /* a line never drops below about a pixel; scenes marked fine keep thin lines thinner than thick ones when the drawing is small */
    K.beginPath(); build(K); K.lineWidth = Math.max(lw, (this.fine ? 0.45 + 0.55 * Math.min(1, lw * this.z / 1.1) : 1.1) * this.px); K.strokeStyle = col(o.stroke || 'ink');
    K.lineJoin = 'round'; K.lineCap = o.cap || 'butt';
    if (o.dash) { K.setLineDash(o.dash); K.lineDashOffset = o.off || 0; }
    if (o.alpha != null) K.globalAlpha = o.alpha;
    K.stroke(); K.globalAlpha = 1; if (o.dash) K.setLineDash([]);
  }
  return this;
};
P.rect = function (x, y, w, h, o) { return this.shape(function (c) { c.rect(x, y, w, h); }, o); };
function rrPath(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
LC.rrPath = rrPath;
P.rr = function (x, y, w, h, r, o) { return this.shape(function (c) { rrPath(c, x, y, w, h, r); }, o); };
P.circ = function (x, y, r, o) { return this.shape(function (c) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }, o); };
P.ell = function (x, y, rx, ry, o) { return this.shape(function (c) { c.moveTo(x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, TAU); }, o); };
P.poly = function (pts, o) { return this.shape(function (c) { c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); if (!(o && o.open)) c.closePath(); }, o); };
P.line = function (x1, y1, x2, y2, o) { return this.shape(function (c) { c.moveTo(x1, y1); c.lineTo(x2, y2); }, o); };
P.arc = function (x, y, r, a0, a1, o) { return this.shape(function (c) { c.arc(x, y, r, a0, a1); }, o); };
/* a wall: outer shape solid black (the cut), inner shape back to paper with an optional tone */
P.wall = function (x, y, w, h, r, th, tone) {
  this.rr(x + th, y + th, w - 2 * th, h - 2 * th, Math.max(0, r - th), { tone: tone == null ? 0.16 : tone, line: 0 });
  return this.shape(function (c) { rrPath(c, x, y, w, h, r); rrPath(c, x + th, y + th, w - 2 * th, h - 2 * th, Math.max(0, r - th)); }, { fill: 'ink', line: 0, rule: 'evenodd' });
};
/* cylinders seen from the side */
P.cylH = function (x, y, w, h, o) { o = o || {}; var k = o.k == null ? 1 : o.k; o.grad = LC.lin(0, y, 0, y + h, [[0, 0.75 * k], [0.3, 0.08 * k], [0.62, 0.4 * k], [1, 0.9 * k]]); return this.rr(x, y, w, h, o.r || 0, o); };
P.cylV = function (x, y, w, h, o) { o = o || {}; var k = o.k == null ? 1 : o.k; o.grad = LC.lin(x, 0, x + w, 0, [[0, 0.75 * k], [0.3, 0.08 * k], [0.62, 0.4 * k], [1, 0.9 * k]]); return this.rr(x, y, w, h, o.r || 0, o); };
P.ball = function (x, y, r, o) { o = o || {}; var k = o.k == null ? 1 : o.k; o.grad = LC.rad(x - r * 0.3, y - r * 0.3, 0, r * 1.25, [[0, 0.05 * k], [0.6, 0.45 * k], [1, 0.9 * k]]); return this.circ(x, y, r, o); };
P.gear = function (x, y, r, n, rot, o) {
  return this.shape(function (c) {
    var d = r * 0.16;
    for (var i = 0; i < n * 4; i++) { var a = rot + i * TAU / (n * 4), rr = (i % 4 < 2) ? r + d : r - d; if (i) c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath();
  }, o);
};
P.spokes = function (x, y, r0, r1, n, rot, o) { return this.shape(function (c) { for (var i = 0; i < n; i++) { var a = rot + i * TAU / n; c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); } }, o); };
P.arrow = function (x1, y1, x2, y2, o) {
  o = o || {}; var s = o.stroke || 'red', lw = o.line || 0.7, a = Math.atan2(y2 - y1, x2 - x1), h = o.head || lw * 4;
  this.line(x1, y1, x2 - Math.cos(a) * h * 0.6, y2 - Math.sin(a) * h * 0.6, { stroke: s, line: lw });
  return this.poly([[x2, y2], [x2 - Math.cos(a - 0.45) * h, y2 - Math.sin(a - 0.45) * h], [x2 - Math.cos(a + 0.45) * h, y2 - Math.sin(a + 0.45) * h]], { fill: s, line: 0 });
};
/* moving dashes along a polyline: a signal, a current, an air stream */
P.flow = function (pts, t, o) { o = o || {}; var dl = o.dl || 3; return this.poly(pts, { open: true, stroke: o.stroke || 'red', line: o.line || 0.6, dash: [dl, dl], off: -t * (o.speed || 20), cap: 'butt', alpha: o.alpha }); };
P.hatch = function (x, y, w, h, sp, o) {
  this.push(); this.K.beginPath(); this.K.rect(x, y, w, h); this.K.clip();
  var self = this; this.shape(function (c) { for (var i = -h; i < w; i += sp) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } }, o || { line: 0.25 });
  self.pop(); return this;
};
P.text = function (str, x, y, size, o) {
  o = o || {}; var K = this.K, px = size * this.z; if (px < (o.min || 6)) return this;
  var m = K.getTransform(), X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f;
  K.save(); K.setTransform(1, 0, 0, 1, 0, 0);
  K.font = (o.weight || 700) + ' ' + (px * this.dpr) + 'px ' + (o.sans ? 'Archivo, "Helvetica Neue", Helvetica, Arial, sans-serif' : '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace');
  K.textAlign = o.align || 'left'; K.textBaseline = o.base || 'middle';
  if (o.bg) { var w = K.measureText(str).width, h = px * this.dpr * 1.35, bx = o.align === 'center' ? X - w / 2 : o.align === 'right' ? X - w : X; K.fillStyle = col(o.bg === true ? 'paper' : o.bg); K.fillRect(bx - h * 0.25, Y - h / 2, w + h * 0.5, h); }
  K.fillStyle = col(o.fill || 'ink'); K.fillText(str, X, Y); K.restore(); return this;
};
P.img = function (cv, x, y, w, h) { var K = this.K; K.imageSmoothingEnabled = w * this.z * this.dpr < cv.width; K.drawImage(cv, x, y, w, h); return this; };

/* ---------- render one frame of a scene into a pair of canvases ---------- */
function render(def, st, T, K, W, H, cam, dprT, dprK, opt) {
  T.setTransform(dprT, 0, 0, dprT, 0, 0); T.fillStyle = '#fff'; T.fillRect(0, 0, W, H);
  K.setTransform(dprK, 0, 0, dprK, 0, 0); K.clearRect(0, 0, W, H);
  T.translate(W / 2, H / 2); T.scale(cam.z, cam.z); T.translate(-cam.cx, -cam.cy);
  K.translate(W / 2, H / 2); K.scale(cam.z, cam.z); K.translate(-cam.cx, -cam.cy);
  var d = new D(T, K, cam.z, dprK); d.lw = def.lw || 0.5; d.fine = !!def.fine;
  def.draw(d, st);
  K.setTransform(dprK, 0, 0, dprK, 0, 0);
  var hits = [];
  if (opt && opt.labels && def.labels) {
    K.font = '700 12px "IBM Plex Mono", ui-monospace, Menlo, monospace'; K.textAlign = 'center'; K.textBaseline = 'middle';
    for (var i = 0; i < def.labels.length; i++) {
      var L = def.labels[i], p = L.at ? L.at(st) : [L.x, L.y];
      var sx = (p[0] - cam.cx) * cam.z + W / 2, sy = (p[1] - cam.cy) * cam.z + H / 2, on = opt.sel === i;
      K.fillStyle = on ? INK : RED; K.fillRect(Math.round(sx) - 12, Math.round(sy) - 12, 24, 24);
      if (on) { K.strokeStyle = RED; K.lineWidth = 3; K.strokeRect(Math.round(sx) - 13.5, Math.round(sy) - 13.5, 27, 27); }
      K.fillStyle = '#fff'; K.fillText((i < 9 ? '0' : '') + (i + 1), Math.round(sx), Math.round(sy) + 1);
      hits.push([sx, sy]);
    }
  }
  return hits;
}
function fitCam(b, W, H, padX, padT, padB) {
  var z = Math.min((W - 2 * padX) / b.w, (H - padT - padB) / b.h);
  return { cx: b.x + b.w / 2, cy: b.y + b.h / 2 + (padB - padT) / (2 * z), z: z };
}
/* Lock the dot screen to the drawing: dots pan with it and grow with zoom (capped so they stay readable).
   The dot layer is a box 2.2 times the stage, centred on it and rotated 22 degrees. */
var DOT_A = 22 * Math.PI / 180;
function dotStyle(node, cam, zRef, W, H, base) {
  var k = clamp(cam.z / zRef, 0.5, 4), d = base * k, z = zRef * k, c = Math.cos(DOT_A), n = Math.sin(DOT_A);
  var u = cam.cx * c + cam.cy * n, v = -cam.cx * n + cam.cy * c;
  node.style.backgroundSize = d + 'px ' + d + 'px';
  node.style.backgroundPosition = (1.1 * W - z * u) + 'px ' + (1.1 * H - z * v) + 'px';
}
LC.dotStyle = dotStyle;
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function $(id) { return document.getElementById(id); }

/* ---------- gallery ---------- */
var thumbs = [], baseTitle = document.title;
function buildGallery() {
  var grid = $('lc-grid'); grid.textContent = '';
  LC.order.forEach(function (id, i) {
    var def = LC.scenes[id], a = el('a', 'lc-card'); a.href = '#' + id;
    var top = el('div', 'lc-card-top'); top.appendChild(el('span', null, def.no)); top.appendChild(el('span', null, def.maker + ' · ' + def.year)); a.appendChild(top);
    var fig = el('div', 'lc-thumb'), ht = el('div', 'lc-ht'), ct = el('canvas'), dots = el('div', 'lc-dots'), ck = el('canvas', 'lc-k');
    if (def.dot) dots.style.backgroundSize = def.dot + 'px ' + def.dot + 'px'; ht.appendChild(ct); ht.appendChild(dots); fig.appendChild(ht); fig.appendChild(ck); a.appendChild(fig);
    a.appendChild(el('h2', null, def.title)); a.appendChild(el('p', null, def.blurb));
    a.style.setProperty('--i', Math.min(i, 9)); grid.appendChild(a);
    var st = def.init(); st.t = 0; var n = Math.round((def.thumbT == null ? 2 : def.thumbT) / 0.04);
    for (var k = 0; k < n; k++) { def.update(st, 0.04); st.t += 0.04; }
    var th = { def: def, st: st, fig: fig, ct: ct, ck: ck }; thumbs.push(th);
    a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') playThumb(th); }); a.addEventListener('pointerleave', function () { if (live === th) live = null; });
  });
  $('lc-count').textContent = (LC.order.length < 10 ? '0' : '') + LC.order.length;
  drawThumbs();
}
/* the card under the mouse runs; the rest hold their frame */
var live = null, liveT = 0;
function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
function playThumb(th) {
  if (reduced() || live === th) return; var was = live; live = th; liveT = performance.now(); if (was) return;
  requestAnimationFrame(function tick(now) {
    var t = live; if (!t || V.def) { live = null; return; }
    var dt = Math.min(0.05, (now - liveT) / 1000), W = t.fig.clientWidth, H = t.fig.clientHeight; liveT = now;
    t.def.update(t.st, dt); t.st.t += dt;
    if (W && H) render(t.def, t.st, t.ct.getContext('2d'), t.ck.getContext('2d'), W, H, fitCam(t.def.bounds, W, H, 10, 8, 8), 1, Math.min(window.devicePixelRatio || 1, 2), null);
    requestAnimationFrame(tick);
  });
}
function drawThumbs() {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  thumbs.forEach(function (th) {
    var W = th.fig.clientWidth, H = th.fig.clientHeight; if (!W || !H) return;
    th.ct.width = W; th.ct.height = H; th.ck.width = W * dpr; th.ck.height = H * dpr;
    render(th.def, th.st, th.ct.getContext('2d'), th.ck.getContext('2d'), W, H, fitCam(th.def.bounds, W, H, 10, 8, 8), 1, dpr, null);
  });
}

/* ---------- viewer ---------- */
var V = { def: null, st: null, cam: { cx: 0, cy: 0, z: 1 }, tgt: null, speed: 1, labels: true, sel: -1, tour: -1, W: 0, H: 0, hits: [], raf: 0, last: 0, fitZ: 1, uiT: 0 };
var cT, cK, xT, xK, dprK = 1;
function stageSize() {
  var s = $('lc-stage'); V.W = s.clientWidth; V.H = s.clientHeight; dprK = Math.min(window.devicePixelRatio || 1, 2);
  cT.width = V.W; cT.height = V.H; cK.width = Math.round(V.W * dprK); cK.height = Math.round(V.H * dprK);
}
function fitNow(b) { var narrow = V.W < 560; return fitCam(b || V.def.bounds, V.W, V.H, narrow ? 16 : 44, narrow ? 16 : 36, narrow ? 64 : 84); }
function open(id) {
  var def = LC.scenes[id]; if (!def) return close();
  if (!V.def) V.scrollY = window.scrollY; live = null; V.id = id; V.vel = null;
  V.def = def; V.st = def.init(); V.st.t = 0; V.sel = -1; V.tour = -1; V.tgt = null;
  document.documentElement.classList.add('lc-viewing'); $('lc-gallery').hidden = true; $('lc-viewer').hidden = false;
  buildPanel(); stageSize(); V.cam = fitNow(); V.fitZ = V.cam.z; showTour();
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSpeed(0); else setSpeed(V.speed || 1);
  document.querySelector('.lc-panel').scrollTop = 0; document.title = def.title + ' \u00b7 ' + baseTitle; if (V.started) cK.focus({ preventScroll: true });
  V.last = performance.now(); cancelAnimationFrame(V.raf); V.raf = requestAnimationFrame(frame);
}
function close() {
  cancelAnimationFrame(V.raf); V.def = null;
  document.documentElement.classList.remove('lc-viewing'); $('lc-viewer').hidden = true; $('lc-gallery').hidden = false; drawThumbs();
  document.title = baseTitle;
  if (V.id) { window.scrollTo(0, V.scrollY || 0); var card = document.querySelector('.lc-card[href="#' + V.id + '"]'); if (card) card.focus({ preventScroll: true }); V.id = null; }
}
/* panning: the middle of the view stays on the drawing. Past the edge it drags heavy, then eases back. */
function lim() { var b = V.def.bounds, mx = Math.min(b.w / 2, 0.2 * V.W / V.cam.z), my = Math.min(b.h / 2, 0.2 * V.H / V.cam.z); return [b.x + mx, b.x + b.w - mx, b.y + my, b.y + b.h - my]; }
function outside(c) { var l = lim(); return c.cx < l[0] - 0.01 || c.cx > l[1] + 0.01 || c.cy < l[2] - 0.01 || c.cy > l[3] + 0.01; }
function inside(c) { var l = lim(); return { cx: clamp(c.cx, l[0], l[1]), cy: clamp(c.cy, l[2], l[3]), z: c.z }; }
function pan(dx, dy) {
  var l = lim(), c = V.cam, mx = -dx / c.z, my = -dy / c.z;
  if ((c.cx + mx < l[0] && mx < 0) || (c.cx + mx > l[1] && mx > 0)) mx *= 0.3;
  if ((c.cy + my < l[2] && my < 0) || (c.cy + my > l[3] && my > 0)) my *= 0.3;
  c.cx += mx; c.cy += my;
}
function settle() { V.vel = null; if (outside(V.cam)) V.tgt = inside(V.cam); }
function route() { var id = (location.hash || '').slice(1); if (LC.scenes[id]) open(id); else close(); }
function frame(now) {
  if (!V.def) return;
  var rdt = Math.min(0.05, (now - V.last) / 1000); V.last = now;
  var dt = rdt * V.speed, steps = V.speed > 1 ? V.speed : 1;
  if (dt > 0) for (var i = 0; i < steps; i++) { V.def.update(V.st, dt / steps); V.st.t += dt / steps; }
  if (V.vel && !V.tgt) {
    pan(V.vel.x * rdt * 1000, V.vel.y * rdt * 1000); var f = Math.exp(-rdt * 5); V.vel.x *= f; V.vel.y *= f;
    if (outside(V.cam) || Math.hypot(V.vel.x, V.vel.y) < 0.02) settle();
  }
  if (V.tgt) {
    V.vel = null;
    var k = 1 - Math.exp(-rdt * 7), c = V.cam, g = V.tgt;
    c.cx += (g.cx - c.cx) * k; c.cy += (g.cy - c.cy) * k; c.z *= Math.pow(g.z / c.z, k);
    if (Math.abs(g.cx - c.cx) * c.z < 0.5 && Math.abs(g.cy - c.cy) * c.z < 0.5 && Math.abs(g.z / c.z - 1) < 0.004) { V.cam = { cx: g.cx, cy: g.cy, z: g.z }; V.tgt = null; }
  }
  dotStyle(V.dots, V.cam, V.fitZ, V.W, V.H, V.def.dot || 7);
  V.hits = render(V.def, V.st, xT, xK, V.W, V.H, V.cam, 1, dprK, { labels: V.labels, sel: V.sel });
  V.uiT += rdt; if (V.uiT > 0.15) { V.uiT = 0; syncUi(); }
  V.raf = requestAnimationFrame(frame);
}
function setSpeed(s) { V.speed = s; [0, 1, 4].forEach(function (n) { $('lc-sp-' + n).setAttribute('aria-pressed', String(n === s)); }); }
function zoomAt(f, sx, sy) {
  var c = V.tgt || V.cam, z = clamp(c.z * f, V.fitZ * 0.5, V.fitZ * 40); f = z / c.z;
  if (sx == null) { sx = V.W / 2; sy = V.H / 2; }
  var wx = (sx - V.W / 2) / c.z + c.cx, wy = (sy - V.H / 2) / c.z + c.cy;
  return { cx: wx - (sx - V.W / 2) / z, cy: wy - (sy - V.H / 2) / z, z: z };
}
function select(i, fly) {
  V.sel = i; var items = document.querySelectorAll('.lc-leg');
  for (var k = 0; k < items.length; k++) { var on = k === i; items[k].classList.toggle('lc-on', on); items[k].querySelector('button').setAttribute('aria-expanded', String(on)); items[k].querySelector('.lc-leg-body').hidden = !on; }
  if (i >= 0 && fly) { var L = V.def.labels[i], p = L.at ? L.at(V.st) : [L.x, L.y]; V.tgt = { cx: p[0], cy: p[1], z: Math.max(V.cam.z, V.fitZ * (L.zoom || 2.2)) }; }
  if (i >= 0 && items[i] && items[i].scrollIntoView) items[i].scrollIntoView({ block: 'nearest' });
}
function showTour() {
  var card = $('lc-tour'), t = V.def.tour || [];
  $('lc-btn-tour').setAttribute('aria-pressed', String(V.tour >= 0)); card.classList.toggle('lc-instant', !!V.kb); card.hidden = V.tour < 0; $('lc-foot').hidden = V.tour >= 0;
  if (V.tour < 0) return;
  var s = t[V.tour]; $('lc-tour-n').textContent = 'STOP ' + (V.tour + 1) + ' / ' + t.length; $('lc-tour-title').textContent = s.title; $('lc-tour-text').textContent = s.text;
  $('lc-tour-prev').disabled = V.tour === 0; $('lc-tour-next').textContent = V.tour === t.length - 1 ? 'Finish' : 'Next →';
  V.tgt = fitNow({ x: s.view[0], y: s.view[1], w: s.view[2], h: s.view[3] });
  if (s.run) s.run(V.st);
}
function tourGo(d) { var n = (V.def.tour || []).length; V.tour += d; if (V.tour >= n || V.tour < 0) { V.tour = -1; V.tgt = fitNow(); } showTour(); }
function buildPanel() {
  var d = V.def;
  $('lc-title').textContent = d.title; $('lc-no').textContent = 'SCENE ' + d.no + ' / ' + (LC.order.length < 10 ? '0' : '') + LC.order.length; $('lc-year').textContent = d.year;
  $('lc-blurb').textContent = d.maker + ' ' + d.model + '. ' + d.blurb;
  var sp = $('lc-specs'); sp.textContent = '';
  d.specs.forEach(function (r) { var row = el('div', 'lc-spec'); row.appendChild(el('span', null, r[0])); row.appendChild(el('b', null, r[1])); sp.appendChild(row); });
  var ac = $('lc-actions'); ac.textContent = '';
  (d.actions || []).forEach(function (a) {
    var b = el('button', 'lc-act'); b.type = 'button'; b.appendChild(el('span', 'lc-act-l', a.label)); var s = el('span', 'lc-act-s', ''); b.appendChild(s);
    b.title = a.desc || ''; b.addEventListener('click', function () { a.run(V.st); if (V.speed === 0) setSpeed(1); syncUi(); }); a._s = s; a._b = b; ac.appendChild(b);
  });
  var lg = $('lc-legend'); lg.textContent = '';
  (d.labels || []).forEach(function (L, i) {
    var it = el('div', 'lc-leg'), b = el('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
    b.appendChild(el('span', 'lc-num', (i < 9 ? '0' : '') + (i + 1))); b.appendChild(el('span', 'lc-leg-t', L.title));
    b.addEventListener('click', function () { select(V.sel === i ? -1 : i, true); });
    var body = el('div', 'lc-leg-body'); body.hidden = true; body.appendChild(el('p', null, L.text));
    (L.stats || []).forEach(function (r) { var row = el('div', 'lc-spec'); row.appendChild(el('span', null, r[0])); row.appendChild(el('b', null, r[1])); body.appendChild(row); });
    it.appendChild(b); it.appendChild(body); lg.appendChild(it);
  });
  $('lc-btn-tour').hidden = !(d.tour && d.tour.length);
  syncUi();
}
function syncUi() {
  if (!V.def) return;
  (V.def.actions || []).forEach(function (a) {
    var s = a.state ? a.state(V.st) : '', on = a.on ? !!a.on(V.st) : false, dis = a.disabled ? !!a.disabled(V.st) : false;
    if (a._s.textContent !== s) a._s.textContent = s;
    if (a._b.getAttribute('aria-pressed') !== String(on)) a._b.setAttribute('aria-pressed', String(on));
    if (a._b.disabled !== dis) a._b.disabled = dis;
  });
  /* scale bar */
  var z = V.cam.z, nice = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500], mm = nice[0];
  for (var i = 0; i < nice.length; i++) if (nice[i] * z <= 170) mm = nice[i];
  $('lc-bar').style.width = Math.round(mm * z) + 'px'; $('lc-bar-l').textContent = mm + ' MM';
  var r = z / (96 / 25.4), txt = r >= 1 ? (r >= 10 ? Math.round(r) : Math.round(r * 10) / 10) + ' : 1' : '1 : ' + (1 / r >= 10 ? Math.round(1 / r) : Math.round(10 / r) / 10);
  $('lc-scale').textContent = 'SCALE ' + txt;
}
function init() {
  V.dots = document.querySelector('#lc-stage .lc-dots');
  cT = $('lc-tone'); cK = $('lc-ink'); xT = cT.getContext('2d'); xK = cK.getContext('2d');
  buildGallery();
  window.addEventListener('hashchange', route);
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (V.def) { var f0 = V.fitZ; stageSize(); V.fitZ = fitNow().z; V.cam.z *= V.fitZ / f0; } else drawThumbs(); }, 80); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!V.def) drawThumbs(); });
  $('lc-btn-labels').addEventListener('click', function () { V.labels = !V.labels; this.setAttribute('aria-pressed', String(V.labels)); });
  $('lc-btn-tour').addEventListener('click', function () { if (V.tour >= 0) { V.tour = -1; V.tgt = fitNow(); } else V.tour = 0; showTour(); });
  $('lc-tour-prev').addEventListener('click', function () { tourGo(-1); }); $('lc-tour-next').addEventListener('click', function () { tourGo(1); });
  $('lc-tour-close').addEventListener('click', function () { V.tour = -1; V.tgt = fitNow(); showTour(); });
  [0, 1, 4].forEach(function (n) { $('lc-sp-' + n).addEventListener('click', function () { setSpeed(n); }); });
  $('lc-zoom-in').addEventListener('click', function () { V.tgt = zoomAt(1.6); }); $('lc-zoom-out').addEventListener('click', function () { V.tgt = zoomAt(1 / 1.6); });
  $('lc-zoom-fit').addEventListener('click', function () { V.tgt = fitNow(); });
  /* pointer: drag to pan, pinch to zoom, click a number */
  var pts = {}, moved = 0, pinch = 0, vx = 0, vy = 0, lastT = 0;
  function pos(e) { var r = cK.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  cK.addEventListener('pointerdown', function (e) { cK.setPointerCapture(e.pointerId); pts[e.pointerId] = pos(e); moved = 0; pinch = 0; V.tgt = null; V.vel = null; vx = 0; vy = 0; lastT = e.timeStamp; });
  cK.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId]) return; var p = pos(e), q = pts[e.pointerId], ids = Object.keys(pts);
    if (ids.length === 1) { var dx = p[0] - q[0], dy = p[1] - q[1], ms = Math.max(1, e.timeStamp - lastT); pan(dx, dy); moved += Math.abs(dx) + Math.abs(dy); vx += (dx / ms - vx) * 0.5; vy += (dy / ms - vy) * 0.5; lastT = e.timeStamp; }
    pts[e.pointerId] = p;
    if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]], dd = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) V.cam = zoomAt(dd / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = dd; moved = 99; }
  });
  function up(e) {
    if (!pts[e.pointerId]) return; var p = pts[e.pointerId]; delete pts[e.pointerId]; pinch = 0;
    if (!Object.keys(pts).length && moved >= 6) { if (moved < 99 && e.type === 'pointerup' && e.timeStamp - lastT < 80 && Math.hypot(vx, vy) > 0.15 && !reduced()) V.vel = { x: vx, y: vy }; else settle(); }
    if (moved < 6 && e.type === 'pointerup') { var hit = -1; for (var i = 0; i < V.hits.length; i++) if (Math.abs(V.hits[i][0] - p[0]) < 18 && Math.abs(V.hits[i][1] - p[1]) < 18) hit = i; select(hit === V.sel ? -1 : hit, false); }
  }
  cK.addEventListener('pointerup', up); cK.addEventListener('pointercancel', up);
  cK.addEventListener('wheel', function (e) { e.preventDefault(); var p = pos(e); V.tgt = null; V.vel = null; V.cam = zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), p[0], p[1]); }, { passive: false });
  cK.addEventListener('dblclick', function (e) { var p = pos(e); V.tgt = zoomAt(1.8, p[0], p[1]); });
  window.addEventListener('keydown', function (e) {
    if (!V.def || e.metaKey || e.ctrlKey || e.altKey) return;
    var s = 60 / V.cam.z, k = e.key, tag = e.target && e.target.tagName;
    if ((tag === 'BUTTON' || tag === 'A') && (k === ' ' || k === 'Enter')) return;
    V.vel = null;
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') { V.tgt = null; V.cam.cx += k === 'ArrowLeft' ? -s : k === 'ArrowRight' ? s : 0; V.cam.cy += k === 'ArrowUp' ? -s : k === 'ArrowDown' ? s : 0; V.cam = inside(V.cam); }
    else if (k === '+' || k === '=') { V.cam = zoomAt(1.5); V.tgt = null; } else if (k === '-') { V.cam = zoomAt(1 / 1.5); V.tgt = null; } else if (k === '0') { V.cam = fitNow(); V.tgt = null; }
    else if (k === ' ') setSpeed(V.speed ? 0 : 1); else if (k === 'l' || k === 'L') $('lc-btn-labels').click(); else if (k === 't' || k === 'T') { V.kb = true; $('lc-btn-tour').click(); V.kb = false; }
    else if (k === 'Escape') { if (V.tour >= 0) $('lc-tour-close').click(); else select(-1, false); } else return;
    e.preventDefault();
  });
  /* the entrance plays once, and only when the page opens on the index */
  if (!LC.scenes[(location.hash || '').slice(1)] && !reduced()) { var g = $('lc-grid'); g.classList.add('lc-enter'); setTimeout(function () { g.classList.remove('lc-enter'); }, 1400); }
  route(); V.started = true;
}
LC.init = init; LC.render = render; LC.fitCam = fitCam;
})();
