/* 04 Walkman portable cassette player, front section. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, RX = 40, SYc = 32, TYc = 74.5, HUB = 11, FULL = 26, K2 = HUB * HUB + FULL * FULL, TX = 69.5;
function radii(p) { var rs = Math.sqrt(FULL * FULL - p * (FULL * FULL - HUB * HUB)); return [rs, Math.sqrt(K2 - rs * rs)]; }
function tangent(cx, cy, r, px, py, sgn) { var a = Math.atan2(py - cy, px - cx), b = Math.acos(Math.min(1, r / Math.hypot(px - cx, py - cy))); return [cx + Math.cos(a + sgn * b) * r, cy + Math.sin(a + sgn * b) * r]; }
function setMode(s, m) { s.mode = s.mode === m ? 'stop' : m; }
L.scene({
  id: 'walkman', no: '04', title: 'Walkman', maker: 'Sony', model: 'TPS-L2', year: '1979',
  blurb: 'A tape transport shrunk to fit a coat pocket. One small motor, one belt, two reels.',
  specs: [['Section', 'A–A, front'], ['Size', '88 × 133.5 × 29 mm'], ['Power', '2 × AA, 3 V'], ['Tape speed', '4.76 cm/s']],
  bounds: { x: -30, y: -20, w: 132, h: 160 }, lw: 0.35, thumbT: 2,
  init: function () { return { mode: 'play', p: 0.3, as: 0, at: 0, fly: 0, mot: 0, eng: 1, hot: false, lvl: 0 }; },
  update: function (s, dt) {
    var v = s.mode === 'play' ? 1 : s.mode === 'ff' ? 22 : s.mode === 'rew' ? -22 : 0, r = radii(s.p), mm = v * 47.6 * dt;
    s.as += mm / r[0] * 0.5; s.at += mm / r[1] * 0.5; s.p += mm / 5200;
    if (s.p >= 1) { s.p = 1; s.mode = 'rew'; } if (s.p <= 0) { s.p = 0; if (s.mode === 'rew') s.mode = 'play'; }
    if (v) { s.fly += dt * 9 * (v > 0 ? 1 : -1) * (Math.abs(v) > 1 ? 3 : 1); s.mot += dt * 30 * (v > 0 ? 1 : -1); }
    s.eng = L.approach(s.eng, s.mode === 'play' ? 1 : 0, 14, dt);
    s.lvl = L.approach(s.lvl, s.mode === 'play' ? (s.hot ? 0.25 : 1) : 0, 8, dt);
  },
  draw: function (d, s) {
    var i, r = radii(s.p), hx = 70.4 + (1 - s.eng) * 3, play = s.mode === 'play';
    d.wall(0, 0, 88, 133.5, 4, 1.7, 0.3);
    /* side keys */
    [['STOP', 'stop'], ['FF', 'ff'], ['REW', 'rew'], ['PLAY', 'play']].forEach(function (b, n) {
      var y = 22 + n * 15, dn = s.mode === b[1] && b[1] !== 'stop';
      d.rect(dn ? -1.2 : -3.4, y, 4, 10, { fill: dn ? 'red' : 'ink', line: 0 }); d.text(b[0], -6, y + 5, 2.6, { align: 'right' });
    });
    /* top: two headphone sockets, hot line key */
    d.rect(13, 1.7, 8, 9, { tone: 0.85, line: 0.3 }).rect(25, 1.7, 8, 9, { tone: 0.85, line: 0.3 });
    d.rect(15.5, -5, 3, 7, { fill: 'ink', line: 0 }).rect(27.5, -5, 3, 7, { fill: 'ink', line: 0 });
    d.rect(58, s.hot ? -1 : -2.8, 13, 3, { fill: 'red', line: 0 }); d.text('HOT LINE', 64.5, -6.5, 2.4, { align: 'center' });
    d.circ(79, 7.5, 2.6, { tone: 0.9, line: 0.3 });
    /* cassette */
    d.rr(8, 3.4, 64, 100.4, 2, { tone: 0.08, line: 0.6 });
    d.rr(22, 20, 32, 66, 2, { tone: 0.2, line: 0.35 });
    /* flywheel behind, belt, motor */
    d.circ(68, 66, 13, { line: 0.35, dash: [1.2, 1] });
    for (i = 0; i < 3; i++) d.circ(68 + Math.cos(s.fly + i * TAU / 3) * 9.5, 66 + Math.sin(s.fly + i * TAU / 3) * 9.5, 1.1, { fill: 'ink', line: 0 });
    d.line(55.2, 68, 70.2, 118.5, { line: 0.5 }).line(80.8, 68, 73.8, 118.5, { line: 0.5 });
    d.ball(72, 119, 9, { line: 0.5 }); d.circ(72, 119, 2, { fill: 'ink', line: 0 }); d.spokes(72, 119, 3, 8, 3, s.mot, { line: 0.5 });
    /* tape */
    var g1 = [64, 9.5], g2 = [64, 97.5], t1 = tangent(RX, SYc, r[0], g1[0], g1[1], -1), t2 = tangent(RX, TYc, r[1], g2[0], g2[1], 1);
    d.poly([t1, [g1[0] + 1.6, g1[1] - 1], [TX, 14], [TX, 93], [g2[0] + 1.6, g2[1] + 1], t2], { open: true, line: 0.55 });
    d.circ(g1[0], g1[1], 1.8, { tone: 0.6, line: 0.3 }).circ(g2[0], g2[1], 1.8, { tone: 0.6, line: 0.3 });
    /* reels */
    [[SYc, r[0], s.as], [TYc, r[1], s.at]].forEach(function (q) {
      d.circ(RX, q[0], q[1], { fill: 'ink', line: 0 }); d.circ(RX, q[0], HUB, { fill: 'paper', tone: 0.05, line: 0 });
      d.circ(RX, q[0], 4.6, { line: 0.5 }); d.spokes(RX, q[0], 4.6, 7.2, 6, q[2], { line: 0.9 });
    });
    /* head, capstan, pinch roller */
    d.circ(68.2, 66, 1.2, { fill: 'ink', line: 0 });
    d.rect(hx, 47, 8, 11, { tone: 0.8, line: 0.4 }); d.poly([[hx, 49.5], [hx - 1.1, 51], [hx - 1.1, 54], [hx, 55.5]], { fill: 'ink', line: 0 });
    d.circ(74.6 + (1 - s.eng) * 3, 66, 4.2, { tone: 0.9, line: 0.4 }); d.circ(74.6 + (1 - s.eng) * 3, 66, 1, { fill: 'paper', line: 0 });
    d.rect(79.5, 44, 3, 28, { tone: 0.5, line: 0.3 });
    /* batteries */
    for (i = 0; i < 2; i++) { d.cylH(5, 105.2 + i * 13.6, 49, 12.6, { line: 0.4, r: 1.5 }); d.rect(54, 109.2 + i * 13.6, 1.6, 4.6, { fill: 'ink', line: 0 }); d.text('AA  1.5 V', 29.5, 111.6 + i * 13.6, 2.8, { align: 'center', bg: true }); }
    /* amplifier and the signal */
    d.rect(58, 102.5, 9, 5, { fill: 'ink', line: 0 }); d.text('AMP', 62.5, 105.1, 2.1, { align: 'center', fill: 'paper' });
    if (s.lvl > 0.05) { d.flow([[hx + 8, 52.5], [84.4, 52.5], [84.4, 101], [67, 105]], s.t, { speed: 16, line: 0.45, dl: 1.6, alpha: 0.35 + 0.65 * s.lvl }); }
    if (s.hot) d.flow([[79, 10], [79, 40], [83.2, 44], [83.2, 100], [67, 104]], s.t, { speed: 16, line: 0.45, dl: 1.6 });
    if (s.lvl > 0.05 || s.hot) d.flow([[58, 104], [5.2, 104], [5.2, 14], [17, 12]], s.t, { speed: 16, line: 0.45, dl: 1.6 });
    /* what the listener hears */
    for (i = 0; i < 12; i++) { var h = (0.15 + 0.85 * Math.abs(Math.sin(s.t * (3 + i * 0.7) + i * 1.9))) * 9 * Math.max(s.lvl, s.hot ? 0.8 : 0); if (h > 0.3) d.rect(12 + i * 1.9, -8 - h, 1.2, h, { fill: 'red', line: 0 }); }
    d.text(s.mode === 'stop' ? 'STOP' : play ? 'PLAY' : s.mode === 'ff' ? 'FAST FORWARD' : 'REWIND', 88, -14, 3, { align: 'right' });
  },
  labels: [
    { x: 30, y: 30, title: 'Supply reel', text: 'The black disc is wound tape. As it plays, this pack shrinks and the lower one grows. A 60-minute cassette holds about 90 metres of tape.', stats: [['Tape width', '3.81 mm']] },
    { x: 78, y: 48, zoom: 4, title: 'Playback head', text: 'A tiny electromagnet in reverse. Magnetic patterns on the passing tape make a faint current in its coil. Press PLAY and the head slides in to touch the tape.' },
    { x: 76, y: 71, zoom: 4, title: 'Capstan and pinch roller', text: 'This pair sets the speed. The tape is squeezed between a thin spinning shaft and a rubber roller, and pulled past the head at exactly 4.76 cm a second.', stats: [['Speed', '4.76 cm/s']] },
    { x: 58, y: 62, title: 'Flywheel', text: 'A heavy wheel on the capstan shaft, behind the cassette. Its weight irons out tiny speed changes that the ear would hear as a wobble in pitch.' },
    { x: 72, y: 124, title: 'Motor and belt', text: 'One small electric motor turns the flywheel through a rubber belt. The same motor winds the tape fast in either direction.' },
    { x: 20, y: 118, title: 'Two AA cells', text: 'Three volts run the motor and the amplifier for hours, because both are tiny and the player only has to play, never record.', stats: [['Supply', '3 V']] },
    { x: 23, y: 12, title: 'Twin headphone jacks', text: 'Two sockets so two people can listen. The red key on top is the hot line: it turns the music down and a small microphone on, so they can talk without taking the headphones off.' }
  ],
  tour: [
    { view: [-30, -20, 132, 160], title: 'Tape in a pocket', text: 'The cassette stands on end and fills most of the case. Everything else is packed around it: motor, belt, batteries and a small amplifier.', run: function (s) { s.mode = 'play'; } },
    { view: [4, 0, 72, 108], title: 'Two reels', text: 'Tape leaves the top reel, runs down the right-hand edge past the head, and winds onto the bottom reel. Both packs change size as you watch.' },
    { view: [56, 38, 32, 40], title: 'Where the sound is read', text: 'Head against the tape, roller against the capstan. The red dashes are the signal on its way to the amplifier.' },
    { view: [44, 52, 46, 80], title: 'Steady speed', text: 'Motor, belt, flywheel. The flywheel is the reason music on a moving, shaking player still holds its pitch.' },
    { view: [-8, -18, 96, 40], title: 'Two listeners', text: 'Two jacks and the hot line key. The bars above the case show what reaches the headphones.' }
  ],
  actions: [
    { label: 'Play', state: function (s) { return s.mode === 'play' ? 'Playing' : ''; }, on: function (s) { return s.mode === 'play'; }, run: function (s) { setMode(s, 'play'); } },
    { label: 'Fast forward', state: function (s) { return s.mode === 'ff' ? 'Winding' : ''; }, on: function (s) { return s.mode === 'ff'; }, run: function (s) { setMode(s, 'ff'); } },
    { label: 'Rewind', state: function (s) { return s.mode === 'rew' ? 'Winding' : ''; }, on: function (s) { return s.mode === 'rew'; }, run: function (s) { setMode(s, 'rew'); } },
    { label: 'Hot line', desc: 'Music down, microphone on', state: function (s) { return s.hot ? 'Mic on' : 'Off'; }, on: function (s) { return s.hot; }, run: function (s) { s.hot = !s.hot; } }
  ]
});
})();
