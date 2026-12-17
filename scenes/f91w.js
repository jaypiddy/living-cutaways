/* Casio F-91W. Left: front. Middle: section, pulled apart. Right: back with the cover off. Below: how a quartz crystal becomes one tick a second (not to scale). Millimetres. */
(function () {
var L = LC, X0 = 60, XB = 134, QY = 70;
var SEG = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011'];
var DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], NAMES = ['CASE AND RESIN GLASS', 'LCD', 'RUBBER CONTACTS', 'MODULE', 'BATTERY', 'BUZZER', 'STEEL BACK'];
function off(s, i) { return i * 5 * L.ease(s.ex); }
/* one seven-segment digit; n < 0 leaves it blank */
function seg(d, x, y, w, h, n) {
  var t = h * 0.13, hh = (h - 3 * t) / 2, m = n < 0 ? '0000000' : SEG[n];
  var r = [[x + t, y, w - 2 * t, t], [x + w - t, y + t, t, hh], [x + w - t, y + 2 * t + hh, t, hh], [x + t, y + h - t, w - 2 * t, t], [x, y + 2 * t + hh, t, hh], [x, y + t, t, hh], [x + t, y + t + hh, w - 2 * t, t]];
  for (var i = 0; i < 7; i++) d.rect(r[i][0], r[i][1], r[i][2], r[i][3], { fill: 'ink', line: 0, alpha: m.charAt(i) === '1' ? 1 : 0.07 });
}
function pair(d, x, y, w, h, gap, v, blank) { seg(d, x, y, w, h, blank && v < 10 ? -1 : Math.floor(v / 10)); seg(d, x + w + gap, y, w, h, v % 10); }
function press(s, i) { s.p[i] = 0.25; }
function straps(d, x) { d.rect(x + 7.6, -16, 20, 17, { tone: 0.7, line: 0.35 }).rect(x + 7.6, 37.2, 20, 17, { tone: 0.7, line: 0.35 }); d.circ(x + 17.6, 44, 0.9, { fill: 'paper', stroke: 'ink', line: 0.25 }).circ(x + 17.6, 49.5, 0.9, { fill: 'paper', stroke: 'ink', line: 0.25 }); }
L.scene({
  id: 'f91w', title: 'F-91W', maker: 'Casio', model: 'F-91W', year: '1989',
  blurb: 'A plastic watch that keeps better time than most mechanical ones, runs about seven years on one cell, and has not changed since it went on sale.',
  specs: [['Views', 'Front, section, back'], ['Size', '38.2 \u00d7 35.2 \u00d7 8.5 mm'], ['Weight', '21 g'], ['Battery', 'CR2016, about 7 years'], ['Accuracy', '\u00b130 seconds a month']],
  bounds: { x: -8, y: -24, w: 184, h: 120 }, lw: 0.3, thumbT: 2,
  init: function () { var n = new Date(); return { time: n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds(), dow: n.getDay(), date: n.getDate(), mode: 0, h24: false, al: false, sw: 0, run: false, light: 0, beep: 0, p: [0, 0, 0], exOn: true, ex: 1 }; },
  update: function (s, dt) {
    s.time += dt; if (s.time >= 86400) { s.time -= 86400; s.dow = (s.dow + 1) % 7; s.date = s.date % 31 + 1; }
    if (s.run) s.sw += dt;
    s.light = Math.max(0, s.light - dt); s.beep = Math.max(0, s.beep - dt);
    for (var i = 0; i < 3; i++) s.p[i] = Math.max(0, s.p[i] - dt);
    s.ex = L.clamp(s.ex + (s.exOn ? 1 : -1) * dt / 0.8, 0, 1);
  },
  draw: function (d, s) {
    var i, y, lit = s.light > 0, bz = s.beep > 0, h = Math.floor(s.time / 3600), m = Math.floor(s.time / 60) % 60, sec = Math.floor(s.time) % 60;

    /* ---- front ---- */
    straps(d, 0);
    d.rect(-1.4 + (s.p[0] > 0 ? 0.7 : 0), 9, 2.4, 4.2, { fill: 'ink', line: 0 }).rect(-1.4 + (s.p[1] > 0 ? 0.7 : 0), 25, 2.4, 4.2, { fill: 'ink', line: 0 }).rect(34.2 - (s.p[2] > 0 ? 0.7 : 0), 25, 2.4, 4.2, { fill: 'ink', line: 0 });
    d.rr(0, 0, 35.2, 38.2, 6, { tone: 0.78, line: 0.5 }); d.rr(3, 5.5, 29.2, 27.2, 2.5, { tone: 0.92, line: 0.3 });
    d.text('ALARM CHRONOGRAPH', 17.6, 9.4, 1.5, { align: 'center', fill: 'paper' }); d.text('WATER RESIST', 17.6, 28.6, 1.5, { align: 'center', fill: 'paper' });
    d.rect(6.5, 12, 22.2, 12.4, { tone: 0.12, fill: 'paper', line: 0.3 });
    d.text(s.mode === 0 ? DAYS[s.dow] : s.mode === 1 ? 'AL' : 'ST', 8, 14.5, 2.4);
    if (s.mode === 0) pair(d, 24.2, 13.1, 1.5, 2.8, 0.5, s.date, true); else if (s.mode === 1) d.text(s.al ? 'ON' : 'OFF', 27.6, 14.5, 2, { align: 'right' });
    var a = s.mode === 0 ? (s.h24 ? h : (h + 11) % 12 + 1) : s.mode === 1 ? 7 : Math.floor(s.sw / 60) % 60, b = s.mode === 0 ? m : s.mode === 1 ? 0 : Math.floor(s.sw) % 60;
    pair(d, 8.6, 17.3, 2.7, 5.6, 0.6, a, s.mode !== 2); pair(d, 16.4, 17.3, 2.7, 5.6, 0.6, b, false);
    d.rect(15.05, 18.8, 0.7, 0.7, { fill: 'ink', line: 0 }).rect(15.05, 21.2, 0.7, 0.7, { fill: 'ink', line: 0 });
    if (s.mode !== 1) pair(d, 23.6, 19.3, 1.8, 3.6, 0.5, s.mode === 0 ? sec : Math.floor(s.sw * 100) % 100, false);
    if (s.mode === 0 && !s.h24 && h >= 12) d.text('PM', 7, 18, 1.3);
    if (lit) d.poly([[6.5, 18.2], [20, 12], [20, 24.4]], { fill: 'red', line: 0, alpha: 0.22 });
    d.text('FRONT', 0, -20, 3);

    /* ---- section: the layers, top to bottom ---- */
    d.rect(X0, 0.3, 3.4, 7.4, { tone: 0.78, line: 0.3 }).rect(X0 + 31.8, 0.3, 3.4, 7.4, { tone: 0.78, line: 0.3 }); d.rect(X0 + 3.4, 0.3, 28.4, 1, { tone: 0.08, line: 0.3 });
    y = 1.6 + off(s, 1); d.rect(X0 + 5, y, 25.2, 0.5, { tone: 0.15, line: 0.25 }).rect(X0 + 5, y + 0.6, 25.2, 0.5, { tone: 0.15, line: 0.25 });
    y = 2.7 + off(s, 2); d.rect(X0 + 5.4, y, 1.2, 1.2, { tone: 0.6, line: 0.25 }).rect(X0 + 28.6, y, 1.2, 1.2, { tone: 0.6, line: 0.25 });
    y = 3.4 + off(s, 3); d.rect(X0 + 3.8, y + 0.5, 27.6, 2.6, { tone: 0.45, line: 0.3 }); d.rect(X0 + 4.6, y + 0.5, 26, 0.4, { fill: 'ink', line: 0 });
    d.ell(X0 + 14, y + 1.2, 2.4, 0.7, { fill: 'ink', line: 0 }); d.circ(X0 + 25.5, y + 1.9, 0.8, { tone: 0.2, line: 0.25 });
    d.rect(X0 + 4, y - 0.6, 1.1, 1, { fill: lit ? 'red' : 'ink', line: 0 }); if (lit) d.flow([[X0 + 5.1, y - 0.1], [X0 + 16, y - 0.1]], s.t, { speed: 12, line: 0.3, dl: 0.8 });
    d.cylH(X0 + 7.6, 6 + off(s, 4), 20, 1.6, { line: 0.3 });
    y = 7.45 + off(s, 5) + (bz ? 0.12 * Math.sin(s.t * 60) : 0); d.rect(X0 + 10.6, y, 14, 0.25, { fill: bz ? 'red' : 'ink', line: 0 });
    y = 7.7 + off(s, 6); d.rect(X0, y, 35.2, 0.8, { fill: 'ink', line: 0 });
    if (bz) for (i = 0; i < 3; i++) d.arc(X0 + 17.6, y + 0.8, 1.5 + ((s.t * 8 + i * 2) % 6), Math.PI * 0.25, Math.PI * 0.75, { stroke: 'red', line: 0.25 });
    if (s.ex > 0.6) for (i = 0; i < 7; i++) d.text(NAMES[i], X0 + 38, [0.8, 2.2, 3.3, 5.2, 6.8, 7.6, 8.1][i] + off(s, i), 1.9);
    d.text(s.ex > 0.5 ? 'SECTION \u00b7 PULLED APART' : 'SECTION \u00b7 ASSEMBLED', X0, -20, 3);

    /* ---- back, cover off ---- */
    straps(d, XB);
    d.rr(XB, 0, 35.2, 38.2, 6, { tone: 0.78, line: 0.5 }); d.rr(XB + 3.2, 4.7, 28.8, 28.8, 7, { tone: 0.45, line: 0.35 });
    d.circ(XB + 17.6, 19.1, 10, { tone: 0.16, line: 0.4 }).circ(XB + 17.6, 19.1, 8.6, { line: 0.2 }); d.text('+ CR2016', XB + 17.6, 19.1, 1.8, { align: 'center' });
    d.rect(XB + 14.6, 5.6, 6, 4.6, { tone: 0.7, line: 0.3 });
    d.cylH(XB + 5.2, 6.4, 5.6, 1.6, { line: 0.25 }); d.cylV(XB + 25.4, 27.4, 3.2, 3.6, { line: 0.25 });
    d.circ(XB + 7.6, 30.2, 1.4, { tone: 0.15, line: 0.25 }).circ(XB + 7.6, 30.2, 0.6, { fill: bz ? 'red' : 'ink', line: 0 });
    d.rect(XB + 29.6, 16.6, 1.4, 2.4, { fill: lit ? 'red' : 'ink', line: 0 });
    d.text('BACK \u00b7 COVER OFF', XB, -20, 3);

    /* ---- how it keeps time ---- */
    d.text('HOW IT KEEPS TIME \u00b7 NOT TO SCALE', 0, QY - 6, 3);
    var v = 0.45 * Math.sin(s.t * 14);
    d.rect(0, QY + 2, 3, 10, { fill: 'ink', line: 0 }).rect(3, QY + 3.2 + v, 17, 1.6, { fill: 'ink', line: 0 }).rect(3, QY + 9.2 - v, 17, 1.6, { fill: 'ink', line: 0 });
    d.text('QUARTZ FORK', 0, QY + 16, 1.9); d.text('32,768 SWINGS A SECOND', 0, QY + 19, 1.9);
    d.flow([[20.5, QY + 7], [30, QY + 7]], s.t, { speed: 12, line: 0.3, dl: 0.8 });
    d.text('FIFTEEN CIRCUITS, EACH ONE HALVES THE COUNT', 30, QY + 0.6, 1.9);
    for (i = 1; i <= 15; i++) {
      var f = 32768 >> i, x = 30 + (i - 1) * 9.2, fast = f > 8, onb = !fast && Math.floor(s.time * f * 2) % 2 === 0;
      d.rect(x, QY + 3.8, 6.4, 6.4, { tone: fast ? 0.5 : 0.02, fill: fast ? null : onb ? 'ink' : 'paper', line: 0.3 });
      d.text('' + f, x + 3.2, QY + 12.6, 1.5, { align: 'center' });
    }
    d.text('ONE TICK A SECOND', 165.2, QY + 16, 1.9, { align: 'right' });
  },
  labels: [
    { x: 30.6, y: 12.4, zoom: 3, title: 'Liquid crystal display', text: 'Each bar of each digit is a patch of liquid crystal that turns dark when a small voltage is applied. It makes no light of its own, so it uses almost no power and reads best in daylight.' },
    { at: function () { return [X0 + 19, 0.8]; }, zoom: 4, title: 'Case and resin glass', text: 'The case, the strap and even the window are plastic. That keeps the whole watch to 21 grams and is a large part of why it costs so little.', stats: [['Weight', '21 g'], ['Thickness', '8.5 mm']] },
    { at: function (s) { return [X0 + 29.2, 3.3 + off(s, 2)]; }, zoom: 4, title: 'Rubber contacts', text: 'Two strips of rubber with fine stripes of conducting material through them. Squeezed between the display and the circuit board, they connect dozens of lines without a single soldered joint.' },
    { at: function (s) { return [X0 + 14, 4.6 + off(s, 3)]; }, zoom: 4, title: 'The chip', text: 'One chip under a blob of black resin does everything: counts the crystal, keeps the calendar, runs the stopwatch and alarm, and drives the display.' },
    { at: function (s) { return [X0 + 17.6, 7.6 + off(s, 5)]; }, zoom: 4, title: 'Buzzer', text: 'A thin ceramic disc stuck to the inside of the steel back. A voltage makes it bend, and the back plate acts as the loudspeaker. A small coil boosts the 3 volts from the battery to drive it.' },
    { x: XB + 8, y: 7.2, zoom: 4, title: 'Quartz crystal', text: 'Inside this small can is a sliver of quartz cut into a tuning fork. Quartz bends when a voltage is applied and makes a voltage when it bends, so the circuit can keep it ringing and count the swings.', stats: [['Swings a second', '32,768']] },
    { x: XB + 23.5, y: 24.5, zoom: 3, title: 'Battery', text: 'One lithium coin cell. The watch draws so little that Casio rates the cell at about seven years, with light use of the light and alarm.', stats: [['Cell', 'CR2016, 3 V'], ['Life', 'About 7 years']] },
    { x: 25, y: QY + 7, zoom: 2.5, title: 'Halving down to a second', text: '32,768 is 2 multiplied by itself fifteen times. A circuit that halves a count is about the simplest there is, so fifteen in a row turn the crystal\u2019s swings into exactly one tick a second. The grey boxes switch too fast to see.' }
  ],
  tour: [
    { view: [-8, -24, 184, 120], title: 'Twenty dollars of precision', text: 'Left: the front. Middle: the layers, pulled apart. Right: the back with its cover off. Below: where the seconds come from.', run: function (s) { s.exOn = true; s.mode = 0; } },
    { view: [-12, -8, 62, 56], title: 'Three buttons', text: 'Light, mode and one more. Between them they set the time, the alarm and run a stopwatch that reads to a hundredth of a second.', run: function (s) { s.mode = 2; s.sw = 0; s.run = true; } },
    { view: [52, -6, 76, 48], title: 'A seven-layer sandwich', text: 'Nothing is screwed together. The steel back presses the stack tight, and the rubber strips carry the signals.', run: function (s) { s.exOn = true; s.run = false; s.mode = 0; } },
    { view: [XB - 8, -8, 52, 56], title: 'Seven years on one cell', text: 'Most of the back is battery. The crystal is the small can at the top.', run: function (s) { s.mode = 0; } },
    { view: [-6, QY - 10, 180, 34], title: 'Where a second comes from', text: 'The fork swings 32,768 times a second. Halve that fifteen times and you have one. The last three boxes are slow enough to watch.', run: function (s) { s.mode = 0; } },
    { view: [-8, -24, 184, 120], title: 'Never redesigned', text: 'On sale since 1989 and still made. Press the light and see how little of the display it reaches.', run: function (s) { s.light = 3; s.mode = 0; } }
  ],
  actions: [
    { label: 'Light', desc: 'Top left button', state: function (s) { return s.mode === 2 && !s.run ? 'Also resets' : ''; }, on: function (s) { return s.light > 0; }, run: function (s) { press(s, 0); s.light = 1.5; if (s.mode === 2 && !s.run) s.sw = 0; } },
    { label: 'Mode', desc: 'Bottom left button', state: function (s) { return ['Time', 'Alarm', 'Stopwatch'][s.mode]; }, run: function (s) { press(s, 1); s.mode = (s.mode + 1) % 3; } },
    { label: 'Right button', state: function (s) { return s.mode === 0 ? (s.h24 ? '24 hour' : '12 hour') : s.mode === 1 ? (s.al ? 'Alarm on' : 'Alarm off') : s.run ? 'Running' : 'Stopped'; }, on: function (s) { return s.mode === 2 && s.run; }, run: function (s) { press(s, 2); if (s.mode === 0) s.h24 = !s.h24; else if (s.mode === 1) { s.al = !s.al; s.beep = 1; } else s.run = !s.run; } },
    { label: 'Pull apart', desc: 'Separate the layers', state: function (s) { return s.exOn ? 'Apart' : 'Assembled'; }, on: function (s) { return s.exOn; }, run: function (s) { s.exOn = !s.exOn; } }
  ]
});
})();
