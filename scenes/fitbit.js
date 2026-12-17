/* The first Fitbit tracker. Left, top to bottom: front, the board with cover and display off, and a slice seen from above. Right: base station, and what the motion sensor feels. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, GX = 72, GY = 38, N = 192;
function fmt(n) { n = '' + Math.round(n); return n.length > 3 ? n.slice(0, n.length - 3) + ',' + n.slice(n.length - 3) : n; }
/* one sixtieth of a second of walking: advance the stride, read the sensor, count a step at each peak */
function sample(s, dt) {
  var cad = [0, 1.8, 2.8][s.pace], amp = [0, 0.8, 1.25][s.pace], prev = s.ph, st = 0;
  s.ph += cad * dt; if (Math.floor(s.ph - 0.25) > Math.floor(prev - 0.25)) { s.steps++; st = 1; }
  s.n++; s.a = amp * (Math.pow(Math.max(0, Math.sin(TAU * s.ph)), 3) * 1.5 + 0.12 * Math.sin(2 * TAU * s.ph)) + 0.05 * (L.hash(s.n) - 0.5);
  s.hist.push([s.a, st]); if (s.hist.length > N) s.hist.shift();
}
function button(s) { s.btn = 0.25; if (s.disp > 0) s.mode = (s.mode + 1) % 4; s.disp = 8; }
L.scene({
  id: 'fitbit', title: 'Fitbit', maker: 'Fitbit', model: 'Tracker', year: '2009',
  blurb: 'A clip the size of a clothes peg that counts your steps with one motion sensor and sends them to a computer by radio. The wrist came later.',
  specs: [['Views', 'Front, board, slice, base station'], ['Size', '55 \u00d7 19.5 \u00d7 14 mm'], ['Weight', '11 g'], ['Sensor', '3-axis accelerometer'], ['Battery', '5 to 7 days']],
  bounds: { x: -8, y: -12, w: 190, h: 98 }, lw: 0.3, thumbT: 3,
  init: function () { var s = { pace: 1, ph: 0, steps: 0, act: 0.5, mode: 0, disp: 20, btn: 0, sync: 0, n: 0, hist: [], a: 0, acc: 0 }; for (var i = 0; i < N; i++) sample(s, 1 / 60); s.steps = 4213; return s; },
  update: function (s, dt) {
    var k = 0; s.acc += dt; while (s.acc >= 1 / 60 && k++ < 12) { s.acc -= 1 / 60; sample(s, 1 / 60); } if (k >= 12) s.acc = 0;
    s.act = L.approach(s.act, s.pace / 2, 0.4, dt);
    s.disp = Math.max(0, s.disp - dt); s.btn = Math.max(0, s.btn - dt); s.sync = Math.max(0, s.sync - dt);
  },
  draw: function (d, s) {
    var i, bob = [0, 0.5, 1][s.pace] * Math.sin(TAU * s.ph), tx = s.sync > 0;

    /* ---- front ---- */
    d.text('FRONT', 0, -7, 3);
    d.push(0, bob);
    d.rr(0, 0, 55, 19.5, 9.7, { fill: 'ink', line: 0 });
    d.circ(46.5, 9.75, 3, { fill: s.btn > 0 ? 'red' : null, stroke: 'paper', line: 0.25, alpha: s.btn > 0 ? 1 : 0.5 });
    if (s.disp <= 0) d.rect(12, 5.2, 26, 9.2, { stroke: 'paper', line: 0.15, alpha: 0.25, dash: [0.8, 0.8] });
    else if (s.mode < 3) {
      d.text(s.mode === 0 ? fmt(s.steps) : s.mode === 1 ? (s.steps * 0.00075).toFixed(2) : fmt(1100 + s.steps * 0.045), 25, 8.6, 5, { align: 'center', fill: 'paper' });
      d.text(['STEPS', 'KILOMETRES', 'CALORIES, ESTIMATED'][s.mode], 25, 12.9, 1.5, { align: 'center', fill: 'paper' });
    } else {
      var nl = 1 + Math.round(s.act * 5), ex = 15 + nl * 3.4;
      d.rect(14, 10.2, ex - 14, 0.6, { fill: 'paper', line: 0 });
      for (i = 0; i < nl; i++) d.ell(16.5 + i * 3.4, i % 2 ? 12 : 9, 1.3, 0.7, { fill: 'paper', line: 0 });
      d.circ(ex + 1.2, 10.5, 1.9, { fill: 'paper', line: 0 }).circ(ex + 1.2, 10.5, 0.7, { fill: 'ink', line: 0 });
    }
    d.pop();
    if (tx) for (i = 0; i < 4; i++) { var r = 5 + ((s.t * 22 + i * 15) % 60); d.arc(56, 9.75, r, -0.45, 0.45, { stroke: 'red', line: 0.3, alpha: L.clamp(1.2 - r / 60, 0, 1) }); }

    /* ---- the board, cover and display lifted off ---- */
    d.text('COVER AND DISPLAY OFF', 0, 25, 3);
    d.rr(0, 30, 55, 19.5, 9.7, { tone: 0.3, line: 0.5 }); d.rr(3, 32.5, 49, 14.5, 6, { tone: 0.6, line: 0.3 });
    for (i = 0; i < 3; i++) d.rect(4.8, 36.5 + i * 2.4, 1.6, 1.4, { fill: 'ink', line: 0 });
    d.rect(9.5, 37.7, 4, 4, { fill: s.a > 0.6 ? 'red' : 'ink', line: 0 }); d.rect(17, 36.4, 6.5, 6.5, { fill: 'ink', line: 0 }); d.rect(27, 37.2, 5, 5, { fill: 'ink', line: 0 });
    d.poly([[32, 39.7], [34.5, 39.7], [34.5, 34.6], [36.5, 34.6], [36.5, 44.9], [38.5, 44.9], [38.5, 34.6], [40.5, 34.6], [40.5, 44.9]], { open: true, stroke: tx ? 'red' : 'ink', line: 0.45 });
    d.circ(46.5, 39.75, 2.7, { tone: 0.12, line: 0.3 }).circ(46.5, 39.75, 0.8, { fill: 'ink', line: 0 });
    if (s.pace) d.flow([[13.5, 39.7], [17, 39.7]], s.t, { speed: 8, line: 0.3, dl: 0.6 });
    if (tx) d.flow([[23.5, 39.7], [27, 39.7]], s.t, { speed: 8, line: 0.3, dl: 0.6 });

    /* ---- sliced, seen from above: the clip ---- */
    d.text('SLICED, FROM ABOVE', 0, 56.5, 3);
    d.push(0, bob * 0.6);
    d.rect(9, 70.3, 58, 2.9, { tone: 0.22, line: 0.25, dash: [1, 1] });
    d.wall(0, 62, 55, 8, 4, 0.7, 0.3); d.rect(0, 66, 4.6, 10, { fill: 'ink', line: 0 }); d.rr(0, 73.5, 55, 2.5, 1.2, { fill: 'ink', line: 0 });
    d.rect(44.8, 61.3, 3.4, 0.9, { fill: 'ink', line: 0 });
    d.rect(12, 63, 26, 1.1, { tone: 0.08, line: 0.25 }); d.rect(5, 64.5, 46, 0.45, { fill: 'ink', line: 0 }); d.rect(9.5, 64.95, 4, 0.9, { fill: 'ink', line: 0 });
    d.cylH(15, 65.6, 26, 3.3, { line: 0.25 });
    d.pop();
    d.text('FRONT \u2191   CLOTH GOES IN THE GAP', 0, 81, 1.9);

    /* ---- base station ---- */
    d.text('BASE STATION', 118, -7, 3);
    d.rr(118, 0, 44, 26, 5, { tone: 0.4, line: 0.5 }); d.rr(126, 8, 28, 10, 3, { tone: 0.82, line: 0.3 });
    for (i = 0; i < 3; i++) d.rect(128, 10.2 + i * 2.2, 1.6, 1.3, { fill: 'ink', line: 0 });
    d.poly([[162, 13], [180, 13]], { open: true, stroke: 'ink', line: 0.7 }); d.text('TO THE COMPUTER', 180, 17, 1.9, { align: 'right' });
    if (tx) d.flow([[162, 13], [180, 13]], s.t, { speed: 14, line: 0.35, dl: 0.8 });

    /* ---- what the sensor feels ---- */
    d.text('WHAT THE SENSOR FEELS', GX, GY - 5, 3); d.text(fmt(s.steps) + ' STEPS', GX + 96, GY - 5, 3, { align: 'right' });
    d.rect(GX, GY, 96, 38, { tone: 0.05, line: 0.3 });
    d.line(GX, GY + 20, GX + 96, GY + 20, { line: 0.2, dash: [1, 1] }); d.text('A JOLT ABOVE THIS LINE COUNTS AS A STEP', GX + 2, GY + 36, 1.7);
    var pts = [], h = s.hist;
    for (i = 0; i < h.length; i++) { var x = GX + 96 - (h.length - 1 - i) * 0.5; pts.push([x, GY + 26 - h[i][0] * 10]); if (h[i][1]) d.rect(x - 0.3, GY + 1.5, 0.6, 3, { fill: 'red', line: 0 }); }
    d.poly(pts, { open: true, stroke: 'ink', line: 0.35 });
  },
  labels: [
    { x: 14.5, y: 4, zoom: 3, title: 'Hidden display', text: 'A small glowing display sits behind the black cover and lights only when you press the button. Dark most of the day, it barely touches the battery.' },
    { x: 51, y: 5.5, zoom: 3, title: 'One button', text: 'The only control. Each press shows the next number: steps, distance, calories, then a flower that grows as you move more.' },
    { x: 11.5, y: 44, zoom: 3.5, title: 'Motion sensor', text: 'A chip that measures push and pull in three directions. Every footfall sends a jolt through the body, and the chip feels it. Software picks the steps out of everything else: a bumpy car ride, a dropped clip.', stats: [['Type', '3-axis accelerometer']] },
    { x: 38.5, y: 47.4, zoom: 3.5, title: 'Radio and aerial', text: 'The team chose a low-power radio standard called ANT over Bluetooth, which used far more power at the time. The zigzag printed on the board is the aerial. The cost was that a computer could not hear it directly.' },
    { at: function () { return [28, 67.2]; }, zoom: 3, title: 'Battery', text: 'A small rechargeable cell behind the board. It recharges through three metal pads when the tracker sits in the base station.', stats: [['Life', '5 to 7 days']] },
    { at: function () { return [30, 74.7]; }, zoom: 3, title: 'Clip', text: 'The body folds back on itself like a clothes peg and grips a pocket or waistband. Company literature also suggested wearing it at night to track sleep.' },
    { x: 140, y: 22, zoom: 2, title: 'Base station', text: 'A dock on a USB cable. It charges the tracker and listens for its radio. Walk past and your steps upload without touching anything.' },
    { x: GX + 5, y: GY + 4, zoom: 2, title: 'Counting steps', text: 'The trace is the jolt the sensor feels, scrolling right to left. Each spike that clears the dotted line is counted once, marked by a red tick. Distance and calories are worked out from the step count and what you told it about yourself.' }
  ],
  tour: [
    { view: [-8, -12, 190, 98], title: 'A pedometer that phones home', text: 'Left: the tracker, front, opened and sliced. Right: its base station, and the signal from its one sensor.', run: function (s) { s.pace = 1; s.disp = 30; s.mode = 0; } },
    { view: [-8, -12, 76, 38], title: 'Dark until asked', text: 'Press the button and the number appears through the cover. Press again for distance, calories and the flower.', run: function (s) { s.disp = 30; s.mode = 3; s.btn = 0.25; } },
    { view: [-6, 20, 180, 62], title: 'One sensor', text: 'The small square turning red is the motion sensor. Each flash is a footfall, and each footfall is a spike on the right.', run: function (s) { s.pace = 1; s.disp = 30; s.mode = 0; } },
    { view: [60, 26, 116, 56], title: 'Break into a run', text: 'The spikes come faster and taller. The count at the top keeps up.', run: function (s) { s.pace = 2; } },
    { view: [-8, -14, 190, 70], title: 'No cable, no Bluetooth', text: 'The radio sends the day\u2019s numbers to the base station, which passes them to the computer.', run: function (s) { s.pace = 1; s.sync = 8; } },
    { view: [-8, 50, 84, 36], title: 'Clipped on', text: 'Sliced from above, it is a peg. The thick side holds everything. The thin side holds on to you.', run: function (s) { s.pace = 1; } }
  ],
  actions: [
    { label: 'Pace', desc: 'Stand, walk or run', state: function (s) { return ['Standing still', 'Walking', 'Running'][s.pace]; }, on: function (s) { return s.pace > 0; }, run: function (s) { s.pace = (s.pace + 1) % 3; } },
    { label: 'Button', desc: 'Wake the display, then step through it', state: function (s) { return s.disp > 0 ? ['Steps', 'Distance', 'Calories', 'Flower'][s.mode] : 'Display off'; }, on: function (s) { return s.disp > 0; }, run: button },
    { label: 'Sync', desc: 'Send to the base station', state: function (s) { return s.sync > 0 ? 'Sending' : 'Idle'; }, on: function (s) { return s.sync > 0; }, run: function (s) { s.sync = 5; } }
  ]
});
})();
