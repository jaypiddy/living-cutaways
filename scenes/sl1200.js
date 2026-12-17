/* 03 SL-1200 direct-drive turntable. Top: plan with a wedge of platter cut away. Bottom: front section. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, CX = 178, CY = 176, R = 166, PX = 396, PY = 96, ARM = 230;
var DSP = Math.hypot(CX - PX, CY - PY), TH0 = Math.atan2(CY - PY, CX - PX), REST = 195;
function armAngle(r) { return TH0 - Math.acos(L.clamp((ARM * ARM + DSP * DSP - r * r) / (2 * ARM * DSP), -1, 1)); }
function stylus(s) { var a = armAngle(s.r); return [PX + Math.cos(a) * ARM, PY + Math.sin(a) * ARM, a]; }
L.scene({
  id: 'sl1200', no: '03', title: 'SL-1200 turntable', maker: 'Technics', model: 'SL-1200', year: '1972',
  blurb: 'The platter is the motor. Magnets under the platter, coils in the base, no belt and no idler wheel.',
  specs: [['Views', 'Plan and front section'], ['Drive', 'Direct'], ['Speeds', '33⅓ and 45 rpm'], ['Width', '453 mm']],
  bounds: { x: -12, y: -22, w: 590, h: 556 }, lw: 0.7, thumbT: 3,
  init: function () { return { on: true, sel: 33.333, w: 0, ang: 0, pitch: 0, r: 146, cue: 0, phase: 'play', pt: 0 }; },
  update: function (s, dt) {
    var target = s.on ? s.sel / 60 * (1 + s.pitch * 0.04) : 0;
    s.w = L.approach(s.w, target, s.on ? 5 : 1.1, dt); s.ang += s.w * TAU * dt;
    if (s.phase === 'play') { if (s.w > 0.1) s.r -= dt * 2.4 * s.w / 0.555; if (s.r <= 62) { s.r = 62; s.phase = 'hold'; s.pt = 0; } }
    else if (s.phase === 'hold') { s.pt += dt; if (s.pt > 4) { s.phase = 'lift'; s.pt = 0; } }
    else if (s.phase === 'lift') { s.pt += dt / 0.5; s.cue = L.ease(s.pt); if (s.pt >= 1) { s.phase = 'back'; s.pt = 0; s.r0 = s.r; } }
    else if (s.phase === 'back') { s.pt += dt / 1.3; s.r = L.lerp(s.r0, s.to == null ? 146 : s.to, L.ease(s.pt)); if (s.pt >= 1) { s.phase = (s.to === REST) ? 'rest' : 'drop'; s.pt = 0; } }
    else if (s.phase === 'drop') { s.pt += dt / 0.6; s.cue = 1 - L.ease(s.pt); if (s.pt >= 1) { s.cue = 0; s.phase = 'play'; s.to = null; } }
  },
  draw: function (d, s) {
    var i, a, st = stylus(s), rpm = s.w * 60, A0 = -1.95, A1 = -0.45;
    /* ---- plan ---- */
    d.rr(0, 0, 453, 353, 10, { tone: 0.32, line: 1.6 });
    /* motor under the platter: fixed coils, rotating magnet ring */
    d.circ(CX, CY, 96, { tone: 0.1, line: 0.5 });
    for (i = 0; i < 16; i++) { a = s.ang + i * TAU / 16; d.shape(function (c) { c.arc(CX, CY, 84, a, a + TAU / 16 - 0.03); c.arc(CX, CY, 70, a + TAU / 16 - 0.03, a, true); c.closePath(); }, { tone: i % 2 ? 0.95 : 0.3, line: 0.4 }); }
    var step = Math.floor(s.ang / TAU * 24);
    for (i = 0; i < 12; i++) { a = i * TAU / 12; var hot = s.w > 0.05 && ((i + step) % 3 === 0); d.circ(CX + Math.cos(a) * 52, CY + Math.sin(a) * 52, 9, { tone: 0.75, line: hot ? 1.4 : 0.5, stroke: hot ? 'red' : 'ink', fill: hot ? 'red' : null, alpha: 0.9 }); }
    d.circ(CX, CY, 20, { tone: 0.6, line: 0.6 });
    /* platter, mat, record: everything except the wedge */
    d.push(); d.clip(function (c) { c.moveTo(CX, CY); c.arc(CX, CY, R + 2, A1, A0 + TAU); c.closePath(); });
    d.circ(CX, CY, R, { grad: L.rad(CX, CY, 150, R, [[0, 0.5], [0.6, 0.15], [1, 0.8]]), line: 1.4 });
    for (i = 0; i < 60; i++) { a = s.ang + i * TAU / 60; d.circ(CX + Math.cos(a) * 161.5, CY + Math.sin(a) * 161.5, 1.5, { fill: 'ink', line: 0 }); }
    d.circ(CX, CY, 156, { tone: 0.7, line: 0.6 });
    d.circ(CX, CY, 151, { fill: 'ink', line: 0 });
    for (i = 0; i < 5; i++) d.circ(CX, CY, 136 - i * 17 + (i % 2) * 4, { stroke: 'paper', line: 0.35, alpha: 0.55 });
    d.circ(CX, CY, 50, { fill: 'red', line: 0 });
    d.push(CX, CY, s.ang); d.rect(14, -2.5, 28, 5, { fill: 'paper', line: 0 }); d.rect(-40, -1, 18, 2, { fill: 'paper', line: 0, alpha: 0.7 }); d.pop();
    d.pop();
    d.line(CX, CY, CX + Math.cos(A0) * R, CY + Math.sin(A0) * R, { line: 1.2 }).line(CX, CY, CX + Math.cos(A1) * R, CY + Math.sin(A1) * R, { line: 1.2 });
    d.circ(CX, CY, 3.6, { fill: 'paper', stroke: 'ink', line: 0.8 });
    /* controls */
    d.rr(14, 296, 46, 44, 3, { tone: 0.15, fill: s.on ? 'ink' : null, line: 1.2 }); d.text('START', 37, 313, 5, { align: 'center', fill: s.on ? 'paper' : 'ink' }).text('STOP', 37, 325, 5, { align: 'center', fill: s.on ? 'paper' : 'ink' });
    d.rr(68, 318, 22, 22, 2, { fill: s.sel < 40 ? 'red' : null, tone: 0.15, line: 1 }).text('33', 79, 329, 6, { align: 'center', fill: s.sel < 40 ? 'paper' : 'ink' });
    d.rr(94, 318, 22, 22, 2, { fill: s.sel > 40 ? 'red' : null, tone: 0.15, line: 1 }).text('45', 105, 329, 6, { align: 'center', fill: s.sel > 40 ? 'paper' : 'ink' });
    d.circ(26, 276, 9, { tone: 0.8, line: 0.8 }); if (s.on) d.circ(26, 276, 3.5, { fill: 'red', line: 0 });
    d.rr(410, 214, 26, 112, 3, { tone: 0.12, line: 1 }); d.line(423, 224, 423, 316, { line: 0.6 }); d.rect(413, 264 - s.pitch * 30, 20, 12, { fill: 'ink', line: 0 });
    d.text('PITCH', 423, 336, 6, { align: 'center', bg: true }); d.text(rpm.toFixed(1) + ' RPM', 2, -11, 10);
    /* tonearm */
    d.circ(PX, PY, 24, { tone: 0.55, line: 1 }); d.rr(304, 300, 16, 26, 3, { tone: 0.8, line: 0.8 });
    d.push(PX, PY, st[2]);
    d.rect(-62, -9, 30, 18, { tone: 0.9, fill: 'ink', line: 0 }); d.rect(-34, -2.2, ARM - 14, 4.4, { fill: 'paper', stroke: 'ink', line: 0.9 });
    d.poly([[ARM - 48, -8], [ARM + 4, -8], [ARM + 4, 8], [ARM - 48, 8]], { fill: s.cue > 0.5 ? 'red' : 'ink', line: 0 });
    d.pop(); d.circ(PX, PY, 7, { fill: 'ink', line: 0 });
    d.text('PLAN', 2, 364, 8);
    /* ---- front section ---- */
    var y0 = 400;
    d.wall(0, y0 + 56, 453, 56, 4, 3, 0.3); d.rect(22, y0 + 112, 44, 12, { fill: 'ink', line: 0 }).rect(387, y0 + 112, 44, 12, { fill: 'ink', line: 0 });
    d.line(-12, y0 + 124.6, 578, y0 + 124.6, { line: 1.2 });
    d.rr(92, y0 + 56, 172, 34, 2, { tone: 0.12, line: 0.9 });
    d.cylV(173, y0 + 30, 10, 52, { line: 0.6 });
    /* coils in the base */
    var hot2 = s.w > 0.05 && step % 2 === 0;
    d.rect(104, y0 + 58, 28, 12, { tone: 0.75, line: hot2 ? 1.3 : 0.6, stroke: hot2 ? 'red' : 'ink' }).rect(224, y0 + 58, 28, 12, { tone: 0.75, line: !hot2 && s.w > 0.05 ? 1.3 : 0.6, stroke: !hot2 && s.w > 0.05 ? 'red' : 'ink' });
    d.hatch(104, y0 + 58, 28, 12, 2.4).hatch(224, y0 + 58, 28, 12, 2.4);
    /* platter in section: solid metal, black */
    d.poly([[12, y0 + 32], [344, y0 + 32], [344, y0 + 54], [334, y0 + 54], [334, y0 + 42], [22, y0 + 42], [22, y0 + 54], [12, y0 + 54]], { fill: 'ink', line: 0 });
    for (i = 0; i < 60; i++) { a = s.ang + i * TAU / 60; if (Math.cos(a) > 0.15) d.rect(CX + Math.sin(a) * R - 0.9, y0 + 36, 1.8, 3.2, { fill: 'paper', line: 0 }); }
    /* magnets on the platter, they pass over the coils */
    for (i = 0; i < 16; i++) { a = s.ang + i * TAU / 16; if (Math.cos(a) > 0) { var mx = CX + Math.sin(a) * 77; d.rect(mx - 6 * Math.cos(a), y0 + 43.5, 12 * Math.cos(a), 10, { tone: i % 2 ? 0.95 : 0.25, line: 0.4 }); } }
    d.rect(18, y0 + 28.4, 320, 3.6, { tone: 0.65, line: 0.5 }); d.rect(27, y0 + 26, 302, 2.4, { fill: 'ink', line: 0 }); d.rect(175.5, y0 + 16, 5, 12, { fill: 'ink', line: 0 });
    d.rect(34, y0 + 96, 150, 3, { fill: 'ink', line: 0 }); for (i = 0; i < 6; i++) d.cylH(42 + i * 23, y0 + 86, 13, 10, { line: 0.4 });
    d.cylV(320, y0 + 70, 56, 38, { line: 0.7 });
    /* arm in section */
    var ay = y0 + 20 - s.cue * 7;
    d.rect(388, y0 + 30, 16, 26, { tone: 0.7, line: 0.8 }); d.rect(st[0], ay - 2, 440 - st[0], 4, { fill: 'paper', stroke: 'ink', line: 0.8 });
    d.rect(st[0] - 6, ay - 4, 26, 8, { fill: 'ink', line: 0 }); d.poly([[st[0], ay + 4], [st[0] + 3, ay + 4], [st[0] + 1.5, ay + 6.2]], { fill: 'red', line: 0 });
    d.rect(424, ay - 9, 26, 18, { fill: 'ink', line: 0 });
    d.text('FRONT SECTION', 2, y0 + 6, 8);
    /* stylus detail */
    var gx = 520, gy = y0 + 62, gr = 44;
    d.line(st[0] + 1.5, ay + 6, gx - gr * 0.72, gy - gr * 0.7, { line: 0.4, dash: [2, 2] });
    d.circ(gx, gy, gr, { tone: 0.92, line: 1.4 });
    d.push(); d.clip(function (c) { c.arc(gx, gy, gr - 0.7, 0, TAU); });
    var ph = s.ang * 9, wob = function (x) { return (Math.sin(x * 0.21 + ph) * 5 + Math.sin(x * 0.53 + ph * 1.7) * 2.2) * (s.w > 0.02 ? 1 : 1); };
    for (var side = -1; side <= 1; side += 2) d.shape(function (c) { for (var x = -gr; x <= gr; x += 3) { var y = gy + side * 9 + wob(x); if (x === -gr) c.moveTo(gx + x, y); else c.lineTo(gx + x, y); } }, { stroke: 'paper', line: 1.1 });
    d.circ(gx, gy + wob(0) * (1 - s.cue), 6.5, { fill: 'red', line: 0 });
    d.pop();
    d.text('GROOVE · 500 : 1', gx, gy + gr + 9, 7, { align: 'center' });
  },
  labels: [
    { x: 110, y: 246, title: 'Platter', text: 'A heavy aluminium disc. Its weight smooths the speed. The dots round the rim are lit by a flashing lamp: when they seem to stand still, the speed is exact.' },
    { x: 230, y: 106, title: 'Magnet ring', text: 'A ring of magnets is fixed to the underside of the platter. That makes the platter itself the spinning part of the motor.', stats: [['Moving parts', 'One']] },
    { x: 205, y: 132, zoom: 3, title: 'Drive coils', text: 'Coils fixed in the base are switched on in turn, shown in red. Each one pulls the next magnet round. There is no belt to stretch and no wheel to wear.' },
    { at: function (s) { var p = stylus(s); return [p[0] - 12, p[1] - 14]; }, title: 'Stylus', text: 'A diamond tip rides in the groove. The groove walls wiggle with the music and the tip follows every wiggle. The round inset shows it enlarged.' },
    { x: PX, y: PY, title: 'Tonearm', text: 'The arm pivots almost without friction. A counterweight at the back balances it so the stylus presses on the record with only a gram or two.' },
    { x: 37, y: 300, title: 'Start and speed', text: 'With the motor built into the platter, it reaches full speed within a fraction of a turn. That fast start is why DJs adopted this deck.', stats: [['Speeds', '33⅓, 45 rpm']] },
    { x: 423, y: 250, title: 'Pitch', text: 'A fine speed adjustment. Nudge it and watch the rpm figure and the strobe dots.' }
  ],
  tour: [
    { view: [-12, -22, 590, 556], title: 'Two views', text: 'Top: the deck from above with a wedge of the platter cut away. Bottom: the same deck sliced through the middle and seen from the front.' },
    { view: [80, 20, 240, 190], title: 'The motor is the platter', text: 'Through the cut you can see the magnet ring turning with the platter and the coils fixed beneath. Red coils are switched on.' },
    { view: [0, 404, 360, 100], title: 'In section', text: 'The black shape is the platter, cut through. Magnets hang under it. The coils sit in the base just below, never touching.' },
    { view: [440, 400, 150, 130], title: 'The groove', text: 'Enlarged about 500 times. The red tip is dragged from side to side by the groove. That motion becomes the signal.' },
    { view: [250, 40, 220, 300], title: 'The arm', text: 'The arm creeps inward as the record plays. At the end it is lifted and returned by hand. Here it is done for you.' }
  ],
  actions: [
    { label: 'Start / stop', state: function (s) { return s.on ? 'Running' : 'Stopped'; }, on: function (s) { return s.on; }, run: function (s) { s.on = !s.on; } },
    { label: 'Speed', state: function (s) { return s.sel < 40 ? '33⅓ rpm' : '45 rpm'; }, run: function (s) { s.sel = s.sel < 40 ? 45 : 33.333; } },
    { label: 'Pitch', state: function (s) { return ['− 4 %', '0', '+ 4 %'][s.pitch + 1]; }, run: function (s) { s.pitch = s.pitch === 1 ? -1 : s.pitch + 1; } },
    { label: 'Cue arm', desc: 'Lift the arm and put it back at the start', state: function (s) { return s.phase === 'play' ? 'In the groove' : s.phase === 'rest' ? 'On the rest' : 'Moving'; }, run: function (s) { if (s.phase === 'rest') { s.phase = 'back'; s.pt = 0; s.r0 = s.r; s.to = 146; } else if (s.phase === 'play' || s.phase === 'hold') { s.phase = 'lift'; s.pt = 0; s.to = REST; } } }
  ]
});
})();
