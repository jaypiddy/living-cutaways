/* 02 Trinitron colour television. Left: plan section from above. Right: the screen from the front. Millimetres. */
(function () {
var L = LC, N = 30, M = 40, SX = 396, SY = 22, SW = 268, SH = 201, CW = SW / M, CH = SH / N;
function lum(p, c, r) {
  if (p === 0) return [1, 0.82, 0.66, 0.5, 0.36, 0.22, 0.1, 0][Math.floor(c * 8 / M)];
  if (p === 1) { var dx = (c + 0.5 - M / 2) * CW, dy = (r + 0.5 - N / 2) * CH, q = Math.hypot(dx, dy); return q < 62 ? (q < 38 ? 0.25 : 1) : ((c % 8 === 0 || r % 6 === 0) ? 0.9 : 0.08); }
  return ((Math.floor(c / 5) + Math.floor(r / 5)) % 2) ? 0.95 : 0.1;
}
function tubePath(c) { c.moveTo(30, 138); c.lineTo(108, 138); c.quadraticCurveTo(150, 60, 282, 18); c.lineTo(296, 18); c.quadraticCurveTo(312, 150, 296, 282); c.lineTo(282, 282); c.quadraticCurveTo(150, 240, 108, 162); c.lineTo(30, 162); c.closePath(); }
L.scene({
  id: 'trinitron', no: '02', title: 'Trinitron television', maker: 'Sony', model: 'KV-1310', year: '1968',
  blurb: 'One gun fires three beams through a grille of vertical wires. The scan is slowed about 14,000 times here.',
  specs: [['Section', 'Plan, from above'], ['Gun', '1 gun, 3 beams'], ['Mask', 'Aperture grille'], ['Scan shown', 'Slowed 14,000 ×']],
  bounds: { x: -10, y: -18, w: 724, h: 356 }, lw: 0.6, thumbT: 9,
  init: function () { var a = []; for (var i = 0; i < N * M; i++) a.push(-(N - Math.floor(i / M)) / 1.1); return { power: true, fast: false, pat: 1, sweep: 0, row: 0, paint: a, glow: 1 }; },
  update: function (s, dt) {
    s.glow = L.approach(s.glow, s.power ? 1 : 0, 3, dt);
    if (!s.power) return;
    var rate = s.fast ? 9 : 1.1, c0 = Math.floor(s.sweep * M); s.sweep += dt * rate;
    var c1 = Math.min(M - 1, Math.floor(s.sweep * M));
    for (var c = c0; c <= c1; c++) s.paint[s.row * M + c] = s.t;
    if (s.sweep >= 1) { s.sweep = 0; s.row = (s.row + 1) % N; }
  },
  draw: function (d, s) {
    var i, yT = 26 + s.sweep * 248, on = s.power, k;
    /* cabinet from above */
    d.wall(0, 0, 330, 300, 4, 4, 0.3);
    d.rect(325, 22, 6, 256, { fill: 'paper', tone: 0, line: 0 });
    /* high voltage block, chassis board */
    d.cylV(38, 24, 58, 56, { line: 0.7 }); d.text('HV', 67, 52, 8, { align: 'center', bg: true });
    d.poly([[96, 40], [150, 40], [206, 52]], { open: true, line: 1.2 }); if (on) d.flow([[96, 40], [150, 40], [206, 52]], s.t, { speed: 30, line: 0.7 });
    d.rect(20, 272, 172, 5, { fill: 'ink', line: 0 });
    for (i = 0; i < 7; i++) d.cylH(28 + i * 23, 279, 14, 10 + (i % 3) * 3, { line: 0.5 });
    /* the tube: glass black, vacuum pale */
    d.shape(tubePath, { tone: 0.08, line: 2.2 });
    d.circ(206, 52, 4, { fill: 'ink', line: 0 });
    /* gun: three cathodes in a row */
    d.rect(22, 144, 10, 12, { fill: 'ink', line: 0 });
    d.rect(40, 142.5, 52, 15, { tone: 0.55, line: 0.6 });
    for (i = -1; i <= 1; i++) d.rect(42, 149 + i * 4, 6, 2, { fill: on ? 'red' : 'ink', line: 0 });
    d.line(60, 142.5, 60, 157.5, { line: 0.5 }).line(74, 142.5, 74, 157.5, { line: 0.5 });
    /* yoke */
    d.poly([[103, 136], [116, 136], [140, 100], [126, 92]], { fill: 'ink', line: 0 }); d.poly([[103, 164], [116, 164], [140, 200], [126, 208]], { fill: 'ink', line: 0 });
    /* grille and phosphor */
    d.line(288, 24, 288, 276, { line: 1.3, dash: [1.3, 1.3] });
    d.shape(function (c) { c.moveTo(294.5, 22); c.quadraticCurveTo(308.5, 150, 294.5, 278); }, { line: 0.9, stroke: on ? 'red' : 'ink', dash: [0.8, 0.8] });
    /* three beams */
    if (on) for (k = -1; k <= 1; k++) d.poly([[48, 150 + k * 4], [92, 150 + k * 1.3], [118, 150], [288, yT], [296, yT - k * 1.5]], { open: true, stroke: 'red', line: 0.45 });
    d.text('BACK', 2, -8, 7).text('FRONT', 328, -8, 7, { align: 'right' });
    /* front view */
    d.wall(384, 10, 292, 252, 6, 4, 0.3);
    d.rr(SX - 3, SY - 3, SW + 6, SH + 6, 5, { tone: 0.97, line: 1.6 });
    var frameT = N / (s.fast ? 9 : 1.1) * 1.15;
    for (var r = 0; r < N; r++) for (var c = 0; c < M; c++) {
      var age = s.t - s.paint[r * M + c], b = lum(s.pat, c, r) * Math.exp(-age / frameT * 1.6) * (0.25 + 0.75 * s.glow); if (age > 90) b = 0;
      if (b > 0.03) d.rect(SX + c * CW, SY + r * CH, CW + 0.15, CH + 0.15, { tone: 0.97 - b * 0.97, line: 0 });
    }
    if (on) d.circ(SX + s.sweep * SW, SY + (s.row + 0.5) * CH, 2.6, { fill: 'red', line: 0 });
    d.circ(408, 244, 7, { tone: 0.8, line: 0.7 }).circ(430, 244, 7, { tone: 0.8, line: 0.7 });
    for (i = 0; i < 14; i++) d.line(560 + i * 7, 236, 560 + i * 7, 252, { line: 1.2 });
    d.text('FRONT VIEW', 386, 1, 7); d.arrow(336, 150, 378, 150, { stroke: 'ink', line: 0.8 });
    /* detail: beams, wires, stripes */
    d.rect(384, 276, 292, 56, { tone: 0.08, line: 0.9 });
    d.text('DETAIL · FROM ABOVE', 386, 269, 5.5);
    var xs = 404 + s.sweep * 250, ph = ((xs - 410) % 18 + 27) % 18 - 9, slit = xs - ph, pass = Math.abs(ph) < 3.6;
    for (i = 0; i < 16; i++) { var wx = 388 + 18 * i; if (wx + 10 < 676) d.rect(wx + 0, 298, 10, 5, { fill: 'ink', line: 0 }); }
    for (i = 0; i < 47; i++) { var px = 389 + i * 6, hit = on && pass && Math.abs(px + 3 - slit) < 9.5; if (px + 6 < 675) d.rect(px + 0.6, 318, 4.8, 5, { fill: hit ? 'red' : 'ink', alpha: hit ? 1 : (i % 3 === 0 ? 0.85 : i % 3 === 1 ? 0.45 : 0.2), line: 0 }); }
    d.rect(384, 325, 292, 7, { tone: 0.6, line: 0.6 });
    if (on) for (k = -1; k <= 1; k++) { var x0 = xs + k * 16; if (pass) d.poly([[x0, 278], [xs, 300.5], [xs - k * 6, 318]], { open: true, stroke: 'red', line: 0.5 }); else d.line(x0, 278, xs + k * 2, 298, { stroke: 'red', line: 0.5 }); }
    d.text('WIRES', 681, 300.5, 5).text('R G B', 681, 320.5, 5).text('GLASS', 681, 329.5, 5);
  },
  labels: [
    { x: 66, y: 150, title: 'Electron gun', text: 'One gun with three cathodes side by side. Each cathode makes its own beam: one for red, one for green, one for blue. All three share one large lens, which keeps the spots small and the picture sharp.', stats: [['Beams', '3 from 1 gun']] },
    { x: 126, y: 114, title: 'Deflection yoke', text: 'Coils wrapped round the neck. Their magnetic field bends all three beams together, left to right and top to bottom, to draw the picture one line at a time.' },
    { x: 288, y: 76, title: 'Aperture grille', text: 'Hundreds of fine vertical wires held tight in a frame. Beams pass only through the slits between them. The wires are unbroken from top to bottom, so more of each beam gets through than with a mask of holes, and the picture is brighter.' },
    { x: 304, y: 214, title: 'Phosphor stripes', text: 'Vertical stripes of red, green and blue phosphor printed inside the glass. Each beam arrives at its own angle, so through any slit it can land only on its own colour.' },
    { x: 67, y: 30, title: 'High voltage', text: 'A transformer builds the very high voltage that pulls the electrons down the tube. It reaches the inside of the glass through a button on the side of the funnel.' },
    { at: function (s) { return [SX + SW * 0.5, SY + SH + 12]; }, title: 'The raster', text: 'The red dot is where the beams are right now. The line just drawn is brightest and the glow fades behind it. A real set draws every line in about 64 millionths of a second, so the eye sees one steady picture.', stats: [['Lines', '525'], ['Pictures', '30 a second']] },
    { x: 530, y: 290, title: 'Why colours stay apart', text: 'Seen from above: three beams cross at a slit and separate again before they hit the glass. Where a wire is in the way, nothing gets through.' }
  ],
  tour: [
    { view: [-10, -16, 696, 352], title: 'From the back to the glass', text: 'Left: the set from above, cut through the tube. Right: what the viewer sees. Electrons leave the gun at the back and end as light at the front.' },
    { view: [10, 70, 160, 160], title: 'One gun', text: 'Three cathodes in a row, one for each colour. The black coils round the neck steer all three beams at once.' },
    { view: [150, 0, 190, 300], title: 'The sweep', text: 'Watch the beams swing across the tube. Each pass draws one line of the picture. Then they snap back and start the next line.' },
    { view: [380, 266, 310, 72], title: 'Wires and stripes', text: 'The grille is the invention. Each beam passes a slit at a slightly different angle and can reach only its own stripe of phosphor.' },
    { view: [376, -4, 308, 272], title: 'The picture', text: 'The glow fades behind the beam. At real speed the fade is hidden and the lines blend into a picture.' }
  ],
  actions: [
    { label: 'Power', state: function (s) { return s.power ? 'On' : 'Off'; }, on: function (s) { return s.power; }, run: function (s) { s.power = !s.power; } },
    { label: 'Scan speed', state: function (s) { return s.fast ? 'Faster' : 'Slow'; }, on: function (s) { return s.fast; }, run: function (s) { s.fast = !s.fast; } },
    { label: 'Picture', desc: 'Change the test picture', state: function (s) { return ['Grey bars', 'Circle', 'Checks'][s.pat]; }, run: function (s) { s.pat = (s.pat + 1) % 3; } }
  ]
});
})();
