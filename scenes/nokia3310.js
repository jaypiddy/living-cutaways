/* 06 Nokia 3310 handset. Left: front. Right: the layers, seen from the side and pulled apart. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, BG = '#C9CDB4', FG = '#1b1d14';
/* 3 x 5 digits, one row per character, bits left to right */
var G = { '0': [7, 5, 5, 5, 7], '1': [2, 6, 2, 2, 7], '2': [7, 1, 7, 4, 7], '3': [7, 1, 7, 1, 7], '4': [5, 5, 7, 1, 1], '5': [7, 4, 7, 1, 7], '6': [7, 4, 7, 5, 7], '7': [7, 1, 1, 1, 1], '8': [7, 5, 7, 5, 7], '9': [7, 5, 7, 1, 7], ':': [0, 2, 0, 2, 0], ' ': [0, 0, 0, 0, 0] };
function glyphs(c, str, x, y, k) { for (var i = 0; i < str.length; i++) { var g = G[str[i]] || G[' ']; for (var r = 0; r < 5; r++) for (var b = 0; b < 3; b++) if (g[r] & (4 >> b)) c.fillRect(x + (i * 4 + b) * k, y + r * k, k, k); } }
function paint(s) {
  var c = s.x, i; c.fillStyle = BG; c.fillRect(0, 0, 84, 48); c.fillStyle = FG;
  for (i = 0; i < 4; i++) c.fillRect(2 + i * 3, 9 - i * 2, 2, 2 + i * 2);
  for (i = 0; i < 4; i++) c.fillRect(72 + i * 3, 9 - i * 2, 2, 2 + i * 2);
  c.fillRect(0, 13, 84, 1);
  if (s.ring > 0) {
    if (Math.floor(s.t * 2) % 2) { c.fillRect(0, 16, 84, 22); c.fillStyle = BG; }
    glyphs(c, '555 0100', 11, 20, 2); c.fillStyle = FG; for (i = 0; i < 3; i++) c.fillRect(30 + i * 9, 42, 6, 2);
  } else if (s.typed) glyphs(c, s.typed, 4, 22, 2);
  else { var m = Math.floor(s.t / 60) % 60; glyphs(c, '12' + (Math.floor(s.t * 2) % 2 ? ':' : ' ') + (m < 10 ? '0' : '') + m, 15, 19, 3); }
}
var TH = [2.2, 2, 3, 1.2, 5, 6.5, 2], X0 = 72;
function lx(s, i) { var x = X0; for (var k = 0; k < i; k++) x += TH[k]; return x + i * 9 * s.e; }
L.scene({
  id: 'nokia3310', no: '06', title: '3310 handset', maker: 'Nokia', model: '3310', year: '2000',
  blurb: 'Seven layers held together by clips and a few screws. Cover, keys, screen, board, frame, battery, back.',
  specs: [['Views', 'Front and exploded side'], ['Size', '113 × 48 × 22 mm'], ['Mass', '133 g'], ['Screen', '84 × 48 dots']],
  bounds: { x: -10, y: -14, w: 172, h: 146 }, lw: 0.3, thumbT: 1,
  init: function () { var cv = document.createElement('canvas'); cv.width = 84; cv.height = 48; return { apart: true, e: 1, ring: 0, vib: 0, key: 0, typed: '', cv: cv, x: cv.getContext('2d') }; },
  update: function (s, dt) {
    s.e = L.approach(s.e, s.apart ? 1 : 0, 5, dt); s.ring = Math.max(0, s.ring - dt); s.key = Math.max(0, s.key - dt * 3);
    if (s.ring > 0) s.vib += dt * 60;
  },
  draw: function (d, s) {
    var i, j, ringing = s.ring > 0, shake = ringing && !s.still, jx = shake ? Math.sin(s.t * 38) * 0.3 : 0, jy = shake ? Math.cos(s.t * 31) * 0.22 : 0;
    paint(s);
    /* ---- front ---- */
    d.push(jx, jy);
    d.wall(0, 0, 48, 113, 12, 1.5, 0.3);
    for (i = 0; i < 3; i++) d.rr(19 + i * 4, 7, 2.2, 5, 1, { fill: 'ink', line: 0 });
    d.rr(7, 18.5, 34, 22.5, 3, { tone: 0.9, line: 0.5 });
    d.img(s.cv, 10.5, 22, 27, 15.43); d.rect(10.5, 22, 27, 15.43, { line: 0.3 });
    d.rr(16, 47, 16, 6.5, 3, { tone: 0.75, line: 0.45 }); d.rr(5.5, 50, 8, 5, 2.4, { tone: 0.6, line: 0.4 }); d.rr(34.5, 50, 8, 5, 2.4, { tone: 0.6, line: 0.4 });
    var keys = '123456789*0#';
    for (j = 0; j < 4; j++) for (i = 0; i < 3; i++) {
      var n = j * 3 + i, kx = 10 + i * 14, ky = 64 + j * 11, hit = n === 4 && s.key > 0;
      d.ell(kx, ky, 5.6, 3.7, { tone: 0.55, fill: hit ? 'red' : null, line: 0.45 }); d.text(keys[n], kx, ky + 0.2, 3.2, { align: 'center', fill: hit ? 'paper' : 'ink' });
    }
    d.pop(); d.text('FRONT', 0, -6, 3);
    /* ---- side, layers pulled apart ---- */
    var x, e = s.e;
    d.text(e > 0.5 ? 'SIDE · PULLED APART' : 'SIDE · ASSEMBLED', X0, -6, 3); d.text('FRONT ←', X0 - 3, 118, 2.4, { align: 'right' });
    d.push(jx, jy);
    /* 0 front cover */
    x = lx(s, 0); d.shape(function (c) { c.moveTo(x + 2.2, 0); c.quadraticCurveTo(x - 0.6, 2, x, 12); c.lineTo(x, 104); c.quadraticCurveTo(x - 0.4, 111, x + 2.2, 113); c.lineTo(x + 2.2, 108); c.lineTo(x + 1.2, 104); c.lineTo(x + 1.2, 12); c.lineTo(x + 2.2, 6); c.closePath(); }, { fill: 'ink', line: 0 });
    d.rect(x - 0.1, 22, 1.4, 15.4, { fill: 'paper', stroke: 'ink', line: 0.25 });
    /* 1 key mat */
    x = lx(s, 1); d.rect(x + 0.9, 46, 1.1, 58, { tone: 0.6, line: 0.3 });
    for (j = 0; j < 5; j++) { var py = j === 0 ? 48 : 61.5 + (j - 1) * 11, dn = j === 2 && s.key > 0; d.rr(x - 0.9 + (dn ? 0.8 : 0), py, 2.2, 5, 0.8, { fill: dn ? 'red' : 'ink', line: 0 }); }
    /* 2 screen and switch domes */
    x = lx(s, 2); d.rect(x, 20, 1.1, 19.5, { tone: 0.3, line: 0.3 }); d.rect(x + 1.1, 19, 1.9, 21.5, { tone: 0.8, line: 0.3 });
    d.rect(x + 2.4, 46, 0.6, 58, { fill: 'ink', line: 0 });
    for (j = 0; j < 5; j++) { var qy = j === 0 ? 50.5 : 64 + (j - 1) * 11, flat = j === 2 && s.key > 0; d.shape(function (c) { c.moveTo(x + 2.4, qy - 2.4); c.quadraticCurveTo(x + (flat ? 2.2 : 0.5), qy, x + 2.4, qy + 2.4); }, { line: 0.4, stroke: flat ? 'red' : 'ink' }); }
    /* 3 circuit board with shield cans */
    x = lx(s, 3); d.rect(x, 4, 1.2, 104, { fill: 'ink', line: 0 });
    d.rect(x + 1.2, 24, 2.6, 26, { tone: 0.5, line: 0.3 }); d.rect(x + 1.2, 56, 2.6, 22, { tone: 0.5, line: 0.3 });
    if (s.key > 0) d.flow([[x - 0.4, 75], [x - 0.4, 40]], s.t, { speed: 30, line: 0.4, dl: 1 });
    /* 4 frame: antenna, buzzer, vibration motor */
    x = lx(s, 4); d.rect(x + 3.9, 2, 1.1, 109, { tone: 0.6, line: 0.3 });
    d.rect(x + 0.6, 3, 2.6, 20, { fill: 'red', line: 0 });
    d.rr(x, 28, 3.4, 11, 1, { tone: 0.85, line: 0.35 });
    var wv = 1.6 + 1.3 * Math.sin(s.vib);
    d.cylV(x - 0.2, 86, 4, 9, { line: 0.3 }); d.rect(x + 1.8 - wv / 2 - 0.2, 95, wv, 4, { fill: 'ink', line: 0 });
    if (ringing) { for (i = 0; i < 3; i++) d.arc(x + 1.9, 3, 4 + i * 3.5 + (s.t * 9 % 3.5), TAU * 0.58, TAU * 0.92, { stroke: 'red', line: 0.4 }); for (i = 0; i < 2; i++) d.arc(x + 1.7, 33.5, 7 + i * 3 + (s.t * 11 % 3), TAU * 0.4, TAU * 0.6, { stroke: 'red', line: 0.4 }); }
    /* 5 battery */
    x = lx(s, 5); d.cylV(x, 34, 6.5, 62, { line: 0.4, r: 1, k: 0.9 }); d.rect(x + 1.5, 31.6, 3.5, 2.4, { fill: 'ink', line: 0 });
    /* 6 back cover */
    x = lx(s, 6); d.shape(function (c) { c.moveTo(x - 0.2, 0); c.quadraticCurveTo(x + 2.6, 2, x + 2, 12); c.lineTo(x + 2, 104); c.quadraticCurveTo(x + 2.4, 111, x - 0.2, 113); c.lineTo(x - 0.2, 108); c.lineTo(x + 0.8, 104); c.lineTo(x + 0.8, 12); c.lineTo(x - 0.2, 6); c.closePath(); }, { fill: 'ink', line: 0 });
    d.pop();
    /* end view of the spinning weight */
    if (e > 0.6) { var ex = lx(s, 4) + 2, ey = 122; d.line(ex, 99.5, ex, ey - 5.6, { line: 0.25, dash: [1, 1] }); d.circ(ex, ey, 5, { tone: 0.15, line: 0.4 }); d.shape(function (c) { c.moveTo(ex, ey); c.arc(ex, ey, 4.2, s.vib, s.vib + Math.PI); c.closePath(); }, { fill: 'ink', line: 0 }); d.circ(ex, ey, 0.8, { fill: 'paper', line: 0 }); d.text('WEIGHT, END ON', ex + 7, ey, 2.2); }
  },
  labels: [
    { at: function (s) { return [lx(s, 0) + 1, 60]; }, title: 'Front cover', text: 'A plastic shell that unclips without tools. Owners swapped it for other colours, which made the phone feel personal and hid the scratches.' },
    { at: function (s) { return [lx(s, 1) + 1, 90]; }, title: 'Key mat', text: 'One sheet of rubber with all the keys moulded into it. Under each key is a small metal dome that clicks and closes a contact on the board.' },
    { x: 24, y: 29.5, zoom: 3, title: 'Screen', text: 'A small liquid crystal panel, 84 dots wide and 48 high, with no colour. Simple, tough and easy on the battery.', stats: [['Dots', '84 × 48']] },
    { at: function (s) { return [lx(s, 3) + 0.6, 14]; }, title: 'Circuit board', text: 'One board holds the radio, the processor and the memory. Metal cans cover the radio parts so they do not disturb each other.' },
    { at: function (s) { return [lx(s, 4) + 1.9, 86]; }, zoom: 4, title: 'Vibration motor', text: 'A tiny motor with a lopsided weight on its shaft. When it spins, the off-centre weight shakes the whole phone. Press Incoming call to see it.' },
    { at: function (s) { return [lx(s, 5) + 3.2, 60]; }, title: 'Battery', text: 'A flat rechargeable pack that fills most of the back. It ran the phone for days between charges.', stats: [['Capacity', '900 mAh'], ['Type', 'NiMH']] },
    { at: function (s) { return [lx(s, 4) + 1.9, 13]; }, zoom: 4, title: 'Internal antenna', text: 'Shown in red. The antenna is a shaped metal plate hidden at the top of the back. Earlier phones had a stub sticking out.' }
  ],
  tour: [
    { view: [-10, -14, 172, 140], title: 'A stack of layers', text: 'Left: the phone from the front. Right: the same phone from the side, with its seven layers pulled apart in order.', run: function (s) { s.apart = true; } },
    { view: [66, 40, 40, 70], title: 'A key press', text: 'Rubber key, metal dome, contact on the board. The dome gives the click you feel.', run: function (s) { s.apart = true; s.key = 1; } },
    { view: [96, -8, 40, 60], title: 'Radio', text: 'The red plate is the antenna. During a call, signals leave from here.', run: function (s) { s.apart = true; s.ring = 4; } },
    { view: [96, 70, 44, 64], title: 'The shake', text: 'The weight on the motor shaft is off centre. The round inset shows it end on while it spins.', run: function (s) { s.apart = true; s.ring = 5; } },
    { view: [-10, -14, 172, 140], title: 'Back together', text: 'Closed up, the whole stack is 22 mm thick.', run: function (s) { s.apart = false; } }
  ],
  actions: [
    { label: 'Layers', state: function (s) { return s.apart ? 'Pulled apart' : 'Assembled'; }, on: function (s) { return s.apart; }, run: function (s) { s.apart = !s.apart; } },
    { label: 'Incoming call', desc: 'Ring and vibrate for 4 seconds', state: function (s) { return s.ring > 0 ? 'Ringing' : ''; }, on: function (s) { return s.ring > 0; }, run: function (s) { s.ring = 4; } },
    { label: 'Press 5', state: function (s) { return s.typed || ''; }, run: function (s) { s.key = 1; s.typed = s.typed.length >= 9 ? '5' : s.typed + '5'; } },
    { label: 'Clear', state: function () { return ''; }, run: function (s) { s.typed = ''; } }
  ]
});
})();
