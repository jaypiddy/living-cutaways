/* VHS video cassette recorder, plan with the lid off. Front of the machine is at the bottom. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, SX = 147.5, TX = 240.5, RY = 226, HUB = 13, FULL = 41, K2 = HUB * HUB + FULL * FULL;
var DX = 194, DY = 108, DR = 31, A0 = 2.75, A1 = TAU + 0.39;
function radii(p) { var rs = Math.sqrt(FULL * FULL - p * (FULL * FULL - HUB * HUB)); return [rs, Math.sqrt(K2 - rs * rs)]; }
function tangent(cx, cy, r, px, py, sgn) { var a = Math.atan2(py - cy, px - cx), b = Math.acos(Math.min(1, r / Math.hypot(px - cx, py - cy))); return [cx + Math.cos(a + sgn * b) * r, cy + Math.sin(a + sgn * b) * r]; }
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
/* way points of the tape: [parked inside the cassette mouth, threaded round the drum] */
var WP = { b: [[134, 177], [110, 140]], c: [[170, 178], [DX + Math.cos(A0) * (DR + 4), DY + Math.sin(A0) * (DR + 4)]], d: [[218, 178], [DX + Math.cos(A1) * (DR + 4), DY + Math.sin(A1) * (DR + 4)]], e: [[254, 177], [276, 146]] };
function path(s) {
  var e = L.ease(s.ld), w = L.clamp((s.ld - 0.55) / 0.45, 0, 1), r = radii(s.p), pts = [], i;
  var b = mix(WP.b[0], WP.b[1], e), c = mix(WP.c[0], WP.c[1], e), d = mix(WP.d[0], WP.d[1], e), ee = mix(WP.e[0], WP.e[1], e);
  pts.push(tangent(SX, RY, r[0], 118, 176, 1), [118, 176], b, c);
  for (i = 1; i < 16; i++) { var a = A0 + (A1 - A0) * i / 16; pts.push(mix(mix(c, d, i / 16), [DX + Math.cos(a) * DR, DY + Math.sin(a) * DR], w)); }
  pts.push(d, ee, [270, 176], tangent(TX, RY, r[1], 270, 176, -1));
  return { pts: pts, c: c, d: d, b: b, e: ee, r: r };
}
function press(s, m) { s.mode = s.mode === m ? 'stop' : m; s.pause = false; }
L.scene({
  id: 'vhs', title: 'VHS video deck', maker: 'JVC', model: 'HR-3300', year: '1976',
  blurb: 'Two posts pull the tape out of the cassette and wrap it round a spinning drum. The drum is shown slowed about 25 times.',
  specs: [['View', 'Plan, lid off'], ['Tape', '12.7 mm, 3.335 cm/s'], ['Head drum', '62 mm, 1800 rpm'], ['Cassette', '188 \u00d7 104 \u00d7 25 mm']],
  bounds: { x: -12, y: -24, w: 672, h: 364 }, lw: 0.6, thumbT: 5,
  init: function () { return { mode: 'play', pause: false, ld: 0, p: 0.3, as: 0, at: 0, drum: 0, dw: 0, mv: 0, mot: 0 }; },
  update: function (s, dt) {
    var want = s.mode === 'play' ? 1 : 0;
    s.ld = L.clamp(s.ld + (want ? 1 : -1) * dt / 1.6, 0, 1);
    s.dw = L.approach(s.dw, s.mode === 'play' ? 1 : 0, 2.5, dt); s.drum += s.dw * dt * 7.5;
    var v = 0; if (s.mode === 'play' && s.ld >= 1 && !s.pause) v = 1; else if (s.ld <= 0) v = s.mode === 'ff' ? 26 : s.mode === 'rew' ? -26 : 0;
    var r = radii(s.p), mm = v * 33.35 * dt; s.as += mm / r[0] * 1.6; s.at += mm / r[1] * 1.6; s.mv += mm * 1.6; s.p += mm / 9000; s.mot += v * dt * 6;
    if (s.p >= 1) { s.p = 1; s.mode = 'rew'; } if (s.p <= 0) { s.p = 0; if (s.mode === 'rew') s.mode = 'play'; }
  },
  draw: function (d, s) {
    var i, P = path(s), playing = s.mode === 'play' && s.ld >= 1, eng = L.clamp((s.ld - 0.8) / 0.2, 0, 1);
    d.wall(0, 0, 453, 314, 5, 4, 0.3);
    /* power transformer, tuner, boards */
    d.cylV(22, 22, 62, 58, { line: 0.7 }); d.text('MAINS', 53, 51, 7, { align: 'center', bg: true });
    d.rect(340, 20, 92, 70, { tone: 0.6, line: 0.7 }); d.gear(386, 55, 20, 12, 0, { tone: 0.85, line: 0.7 }); d.text('TUNER', 386, 98, 7, { align: 'center', bg: true });
    d.rect(330, 120, 104, 160, { tone: 0.5, line: 0.6 });
    for (i = 0; i < 12; i++) d.cylH(340 + (i % 3) * 31, 130 + Math.floor(i / 3) * 37, 20, 11 + (i % 2) * 5, { line: 0.4 });
    /* slots the loading posts travel in */
    d.poly([WP.c[0], [160, 150], WP.c[1]], { open: true, line: 3.2, alpha: 0.18 }); d.poly([WP.d[0], [228, 150], WP.d[1]], { open: true, line: 3.2, alpha: 0.18 });
    /* capstan flywheel underneath, motor and belt */
    d.circ(288, 158, 30, { line: 0.5, dash: [2, 2] });
    d.line(258.5, 163, 302, 246, { line: 0.7 }).line(317, 150, 334, 240, { line: 0.7 });
    d.ball(318, 250, 17, { line: 0.7 }); d.spokes(318, 250, 4, 14, 4, s.mot + s.drum * 0.3, { line: 0.8 }); d.circ(318, 250, 3, { fill: 'ink', line: 0 });
    /* cassette */
    d.rr(100, 170, 188, 104, 4, { tone: 0.1, line: 1 });
    d.rr(128, 198, 132, 56, 3, { tone: 0.22, line: 0.5 });
    [[SX, P.r[0], s.as], [TX, P.r[1], s.at]].forEach(function (q) {
      d.circ(q[0], RY, q[1], { fill: 'ink', line: 0 }); d.circ(q[0], RY, HUB, { fill: 'paper', line: 0 });
      d.circ(q[0], RY, 6, { line: 0.7 }); d.spokes(q[0], RY, 6, 10, 6, q[2], { line: 1.3 });
    });
    d.circ(194, 262, 5, { tone: 0.7, line: 0.5 });
    /* head drum */
    d.ball(DX, DY, DR, { line: 1 }); d.circ(DX, DY, 9, { tone: 0.8, line: 0.6 });
    d.push(DX, DY, -s.drum);
    d.rect(DR - 5, -2.2, 6.5, 4.4, { fill: 'red', line: 0 }).rect(-DR - 1.5, -2.2, 6.5, 4.4, { fill: 'red', line: 0 }); d.line(-DR + 5, 0, DR - 5, 0, { line: 0.5 });
    d.pop();
    /* fixed heads, capstan, pinch roller */
    d.rect(96, 128, 11, 16, { tone: 0.85, line: 0.5 });
    d.rect(279, 132, 12, 16, { tone: 0.85, line: 0.5 });
    d.circ(288, 158, 2.6, { fill: 'ink', line: 0 });
    d.circ(300 - eng * 4.4, 170 - eng * 9, 9, { tone: 0.9, line: 0.6 }); d.circ(300 - eng * 4.4, 170 - eng * 9, 2, { fill: 'paper', line: 0 });
    /* tape, with a moving stripe when it runs */
    d.poly(P.pts, { open: true, line: 1.5 });
    if (Math.abs(s.mv) > 0) d.poly(P.pts, { open: true, stroke: 'paper', line: 0.5, dash: [4, 10], off: -s.mv });
    d.circ(118, 176, 3, { tone: 0.6, line: 0.5 }).circ(270, 176, 3, { tone: 0.6, line: 0.5 });
    [[P.c, -1], [P.d, 1]].forEach(function (q) { var a = Math.atan2(q[0][1] - DY, q[0][0] - DX); d.circ(q[0][0] + Math.cos(a) * 3.4, q[0][1] + Math.sin(a) * 3.4, 3.4, { fill: 'red', line: 0 }); });
    d.circ(P.b[0] - 3, P.b[1], 3, { tone: 0.7, line: 0.5 }); 
    /* signal from the drum */
    if (playing) d.flow([[DX, DY], [DX, 40], [330, 40], [330, 120]], s.t, { speed: 40, line: 0.7 });
    /* piano keys along the front */
    [['EJECT', ''], ['REW', 'rew'], ['PLAY', 'play'], ['FF', 'ff'], ['STOP', 'stop'], ['PAUSE', 'pause']].forEach(function (k, n) {
      var dn = k[1] === 'pause' ? s.pause : (k[1] && k[1] !== 'stop' && s.mode === k[1]), x = 104 + n * 31;
      d.rect(x, 284 + (dn ? 6 : 0), 27, 26, { tone: 0.2, fill: dn ? 'red' : null, line: 0.8 }); d.text(k[0], x + 13.5, 324, 5.4, { align: 'center' });
    });
    d.rect(22, 284, 60, 22, { fill: 'ink', line: 0 }); d.text('12:00', 52, 295, 10, { align: 'center', fill: 'paper' });
    d.text('BACK', 2, -10, 7); d.text(s.mode === 'stop' ? 'STOP' : s.mode === 'play' ? (s.ld < 1 ? 'THREADING' : s.pause ? 'STILL PICTURE' : 'PLAY') : s.ld > 0 ? 'UNTHREADING' : s.mode === 'ff' ? 'FAST FORWARD' : 'REWIND', 451, -10, 7, { align: 'right' });
    /* ---- detail: what is on the tape ---- */
    var bx = 480, by = 28, bw = 168, bh = 50;
    d.text('ON THE TAPE', bx, by - 12, 7);
    d.rect(bx, by, bw, bh, { fill: 'ink', line: 0 });
    d.push(); d.clip(function (c) { c.rect(bx, by + 8, bw, bh - 14); });
    var sh = (s.mv * 0.25) % 9;
    for (i = -6; i < 26; i++) d.line(bx + i * 9 - sh, by + bh - 6, bx + i * 9 - sh + 20, by + 8, { stroke: 'paper', line: 1.6, alpha: 0.75 });
    if (playing) { var f = (s.drum / Math.PI) % 1; d.circ(bx + 70 + f * 20, by + bh - 6 - f * (bh - 14), 3, { fill: 'red', line: 0 }); }
    d.pop();
    d.line(bx, by + 8, bx + bw, by + 8, { stroke: 'paper', line: 0.4 }).line(bx, by + bh - 6, bx + bw, by + bh - 6, { stroke: 'paper', line: 0.4 });
    for (i = 0; i < 19; i++) d.rect(bx + i * 9 - sh + 9, by + bh - 4.5, 2, 3, { fill: 'paper', line: 0 });
    d.text('SOUND', bx + bw + 3, by + 4, 4.6, { min: 5 }).text('PICTURE', bx + bw + 3, by + 26, 4.6, { min: 5 }).text('TIMING', bx + bw + 3, by + bh - 3, 4.6, { min: 5 });
    /* ---- detail: the drum from the side ---- */
    var gx = 564, gy = 190;
    d.text('DRUM, FROM THE SIDE', bx, 118, 7);
    d.poly([[bx, gy - 6], [bx + bw, gy - 30], [bx + bw, gy - 4], [bx, gy + 20]], { tone: 0.9, fill: 'ink', line: 0 });
    d.cylV(gx - 44, gy - 50, 88, 46, { line: 0.8 }); d.cylV(gx - 44, gy - 1, 88, 46, { line: 0.8, k: 0.8 });
    d.poly([[gx - 44, gy - 12.5], [gx + 44, gy - 25], [gx + 44, gy - 0], [gx - 44, gy + 12.5]], { fill: 'ink', line: 0, alpha: 0.82 });
    var hc = Math.cos(s.drum), hs = Math.sin(s.drum); if (hs > 0) d.rect(gx + hc * 44 - 3, gy - 5, 6, 3.6, { fill: 'red', line: 0 }); if (hs < 0) d.rect(gx - hc * 44 - 3, gy - 5, 6, 3.6, { fill: 'red', line: 0 });
    d.line(gx - 52, gy - 3.2, gx + 52, gy - 3.2, { stroke: 'red', line: 0.4, dash: [3, 2] });
    d.text('TAPE CROSSES AT A SLANT', bx, gy + 60, 4.6, { min: 5 });
  },
  labels: [
    { x: 194, y: 204, title: 'Cassette', text: 'Two reels side by side in a plastic shell. A flap at the back opens when the cassette drops into the machine, so the mechanism can reach the tape.', stats: [['Tape width', '12.7 mm'], ['Shell', '188 \u00d7 104 mm']] },
    { at: function (s) { var p = path(s); return [p.c[0] - 14, p.c[1] + 4]; }, title: 'Loading posts', text: 'Shown in red. When you press PLAY, two posts hook the tape inside the cassette, travel up their slots and wrap the tape round the drum. Press STOP and they carry it back.' },
    { x: DX, y: DY - 10, zoom: 2.6, title: 'Head drum', text: 'A polished drum, tilted a few degrees, with two tiny video heads on its rim. It spins 30 times a second while the tape crawls past. The red marks are the heads.', stats: [['Diameter', '62 mm'], ['Speed', '1800 rpm']] },
    { x: 101, y: 122, title: 'Erase head', text: 'A fixed head that wipes the full width of the tape just before a new recording is laid down.' },
    { x: 285, y: 126, title: 'Sound and timing head', text: 'A fixed head, like the one in an audio cassette deck. It reads the sound track along one edge and a row of timing pulses along the other.' },
    { x: 300, y: 172, title: 'Capstan and pinch roller', text: 'A spinning shaft and a rubber roller grip the tape and pull it through at a steady 3.3 cm a second. A heavy flywheel underneath keeps the speed even.', stats: [['Tape speed', '3.335 cm/s']] },
    { x: 197, y: 296, title: 'Piano keys', text: 'Big mechanical keys, like a tape recorder of the time. Each one moves levers inside the machine.' },
    { x: 564, y: 53, title: 'Slanted tracks', text: 'The trick that makes video fit on slow tape. Because the drum is tilted, each head writes a long diagonal stripe. The head moves across the tape far faster than the tape itself moves.' }
  ],
  tour: [
    { view: [-12, -24, 672, 364], title: 'From above, lid off', text: 'The cassette sits at the front. The silver drum is behind it. Everything between them exists to get the tape from one to the other.', run: function (s) { s.mode = 'stop'; s.pause = false; } },
    { view: [80, 50, 230, 150], title: 'Threading', text: 'Press PLAY and watch the red posts. They draw a loop of tape out of the cassette and lay it round more than half of the drum.', run: function (s) { s.mode = 'play'; s.pause = false; } },
    { view: [140, 54, 110, 110], title: 'The drum', text: 'Two heads on the rim take turns. Each one sweeps the tape once per turn and draws one field of the picture.' },
    { view: [470, 4, 190, 86], title: 'Slanted tracks', text: 'Picture stripes run diagonally. Sound runs along the top edge. Timing pulses along the bottom keep the heads on their stripes.' },
    { view: [470, 104, 190, 160], title: 'Why slanted', text: 'From the side: the tape climbs the tilted drum, while the head stays level. Their paths cross at an angle.' },
    { view: [250, 110, 110, 160], title: 'Steady pull', text: 'Capstan, pinch roller and flywheel. Any wobble here would show as a shaking picture.' }
  ],
  actions: [
    { label: 'Play', state: function (s) { return s.mode === 'play' ? (s.ld < 1 ? 'Threading' : 'Playing') : ''; }, on: function (s) { return s.mode === 'play'; }, run: function (s) { press(s, 'play'); } },
    { label: 'Pause', desc: 'Tape stops, drum keeps spinning', state: function (s) { return s.pause ? 'Still picture' : ''; }, on: function (s) { return s.pause; }, disabled: function (s) { return s.mode !== 'play'; }, run: function (s) { s.pause = !s.pause; } },
    { label: 'Fast forward', state: function (s) { return s.mode === 'ff' ? (s.ld > 0 ? 'Unthreading' : 'Winding') : ''; }, on: function (s) { return s.mode === 'ff'; }, run: function (s) { press(s, 'ff'); } },
    { label: 'Rewind', state: function (s) { return s.mode === 'rew' ? (s.ld > 0 ? 'Unthreading' : 'Winding') : ''; }, on: function (s) { return s.mode === 'rew'; }, run: function (s) { press(s, 'rew'); } }
  ]
});
})();
