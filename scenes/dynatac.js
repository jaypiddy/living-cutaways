/* DynaTAC prototype handheld cellular phone. Left: front. Middle: side section, front of the phone on the left. Right: a cell site. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, X = 100, NUM = '2125550173', KEYS = '123456789*0#';
var TALK = 20 * 60, CHARGE = 10 * 3600, FAST = 60;     /* shown 60 times faster than real time */
function keyPos(n) { return [4.75 + (n % 3) * 13.5, 74 + Math.floor(n / 3) * 17]; }   /* 11 mm keys, all inside the 48 mm case */
function call(s) {
  if (s.mode === 'idle' && s.batt > 0.02) { s.mode = 'dial'; s.dt = 0; s.typed = ''; s.charging = false; }
  else if (s.mode !== 'idle') { s.mode = 'idle'; }
}
L.scene({
  id: 'dynatac', title: 'DynaTAC prototype', maker: 'Motorola', model: 'DynaTAC prototype', year: '1973',
  blurb: 'The first handheld cellular phone. A shoe-sized case packed with circuit boards and a battery that lasted about 20 minutes.',
  specs: [['Views', 'Front, side section, cell site'], ['Size', '230 mm long, 127 mm deep'], ['Mass', '1.1 kg'], ['Talk time', 'About 20 min'], ['Charge', 'About 10 h']],
  bounds: { x: -14, y: -86, w: 428, h: 340 }, lw: 0.6, thumbT: 3.2,
  init: function () { return { mode: 'dial', dt: 0, typed: '', key: -1, batt: 0.85, charging: false, ct: 0 }; },
  update: function (s, dt) {
    s.key = -1;
    if (s.mode === 'dial') {
      s.dt += dt; var n = Math.floor(s.dt / 0.32);
      if (n < NUM.length) { s.typed = NUM.slice(0, n + 1); if (s.dt % 0.32 < 0.2) s.key = KEYS.indexOf(NUM[n]); }
      else if (s.dt > NUM.length * 0.32 + 0.4) { s.mode = 'call'; s.ct = 0; }
    } else if (s.mode === 'call') {
      s.ct += dt; s.batt -= dt * FAST / TALK;
      if (s.batt <= 0) { s.batt = 0; s.mode = 'idle'; }
    }
    if (s.charging) { s.batt += dt * FAST * 10 / CHARGE; if (s.batt >= 1) { s.batt = 1; s.charging = false; } }
  },
  draw: function (d, s) {
    var i, live = s.mode === 'call', dialing = s.mode === 'dial', talkLeft = Math.round(s.batt * 20);
    d.line(-14, 236.6, 414, 236.6, { line: 1.2 });

    /* ---- front ---- */
    d.wall(0, 0, 48, 230, 9, 2.2, 0.3);
    d.cylV(19, -44, 10, 46, { line: 0.6, r: 3 }); d.circ(24, -46, 5, { tone: 0.8, line: 0.6 });
    for (i = 0; i < 5; i++) d.rr(12, 16 + i * 4.2, 24, 1.8, 0.9, { fill: 'ink', line: 0 });
    for (i = 0; i < 12; i++) {
      var p = keyPos(i), hit = s.key === i;
      d.rr(p[0], p[1], 11, 13, 2, { tone: 0.2, fill: hit ? 'red' : null, line: 0.6 });
      d.text(KEYS[i], p[0] + 5.5, p[1] + 6.8, 5.5, { align: 'center', fill: hit ? 'paper' : 'ink', sans: true });
    }
    d.rr(4.75, 144, 22, 11, 2, { tone: live ? 0.9 : 0.55, line: 0.6 }); d.text('SND', 15.75, 149.8, 4, { align: 'center', fill: live ? 'paper' : 'ink' });
    d.rr(29.25, 144, 13.5, 11, 2, { tone: 0.55, line: 0.6 }); d.text('END', 36, 149.8, 4, { align: 'center' });
    for (i = 0; i < 3; i++) d.circ(18 + i * 6, 214, 1.4, { fill: 'ink', line: 0 });
    d.text('FRONT', 0, -62, 7);
    if (s.typed) d.text(s.typed.replace(/^(\d{3})(\d{0,3})(\d*)$/, function (m, a, b, c) { return a + (b ? ' ' + b : '') + (c ? ' ' + c : ''); }), 0, -54, 5, { bg: true });

    /* ---- side section ---- */
    d.wall(X, 0, 127, 230, 10, 3, 0.3);
    /* antenna at the top back */
    d.cylV(X + 98, -44, 10, 46, { line: 0.6, r: 3 }); d.circ(X + 103, -46, 5, { tone: 0.8, line: 0.6 });
    d.rect(X + 101.5, -2, 3, 8, { fill: 'ink', line: 0 });
    /* earpiece */
    d.poly([[X + 4, 14], [X + 16, 20], [X + 16, 38], [X + 4, 44]], { tone: 0.7, line: 0.5 }); d.rect(X + 16, 24, 6, 10, { fill: 'ink', line: 0 });
    /* keys poking out of the front, each over a contact */
    for (i = 0; i < 6; i++) {
      var ky = 74 + i * 14, pressed = dialing && s.key >= 0 && Math.floor(s.key / 3) === Math.min(i, 3) && i < 4;
      d.rect(X - 4 + (pressed ? 2 : 0), ky, 7, 10, { fill: pressed ? 'red' : 'ink', line: 0 });
      d.rect(X + 4, ky + 3.5, 5, 3, { tone: 0.8, line: 0.3 });
    }
    /* thirty circuit boards, standing edge on in two tiers */
    for (var tier = 0; tier < 2; tier++) for (i = 0; i < 15; i++) {
      var bx = X + 18 + i * 6.4, by = 46 + tier * 56;
      d.rect(bx, by, 1.4, 50, { fill: 'ink', line: 0 });
      d.rect(bx + 1.4, by + 8 + ((i * 7 + tier * 3) % 5) * 7, 3.6, 7 + (i % 3) * 2, { tone: 0.75, line: 0.3 });
    }
    d.rect(X + 14, 44, 102, 2, { fill: 'ink', line: 0 }); d.rect(X + 14, 156, 102, 2, { fill: 'ink', line: 0 });
    d.text('15 BOARDS', X + 66, 99.5, 4.4, { align: 'center', bg: true }); d.text('15 BOARDS', X + 66, 155.5, 4.4, { align: 'center', bg: true, min: 99 });
    /* battery: the bottom third */
    d.rect(X + 8, 166, 110, 54, { tone: 0.2, line: 0.8 });
    for (i = 0; i < 5; i++) d.cylV(X + 12 + i * 21, 170, 18, 46, { line: 0.4, r: 2 });
    d.rect(X + 8, 220 - 54 * s.batt, 3, 54 * s.batt, { fill: s.batt < 0.2 ? 'red' : 'ink', line: 0 });
    d.text((s.charging ? 'CHARGING ' : 'TALK LEFT ') + talkLeft + ' MIN', X + 63, 162, 4.6, { align: 'center', bg: true });
    /* microphone */
    d.rect(X + 3, 205, 10, 12, { tone: 0.85, line: 0.4 }); d.circ(X + 3, 211, 1.6, { fill: 'paper', line: 0 });
    /* signal paths during a call: voice out to the antenna, voice in to the earpiece */
    if (live) {
      d.flow([[X + 8, 205], [X + 8, 160], [X + 40, 140], [X + 103, 40], [X + 103, -40]], s.t, { speed: 24, line: 0.7 });
      d.flow([[X + 106, -40], [X + 106, 30], [X + 70, 52], [X + 22, 29]], s.t, { speed: 24, line: 0.7, alpha: 0.6 });
    }
    if (dialing && s.key >= 0) d.flow([[X + 9, 80], [X + 30, 100]], s.t, { speed: 24, line: 0.7 });
    if (s.charging) d.flow([[X + 127, 210], [X + 140, 210], [X + 140, 226]], s.t, { speed: 16, line: 0.7 });
    d.text('SIDE SECTION', X, -62, 7); d.text('FRONT \u2190', X - 6, 246, 5, { align: 'right' });

    /* ---- radio waves and a cell site ---- */
    var tx = 330;
    if (live) for (i = 0; i < 5; i++) { var r = ((s.t * 40 + i * 24) % 120) + 6; d.arc(X + 103, -46, r, -0.55, 0.55, { stroke: 'red', line: 1, alpha: Math.max(0, 1 - r / 126) }); }
    d.poly([[tx - 26, 236], [tx - 4, -10], [tx + 4, -10], [tx + 26, 236]], { open: true, line: 1.6 });
    for (i = 0; i < 8; i++) { var y1 = 236 - i * 30, y2 = y1 - 30, w1 = 26 - i * 2.75, w2 = 26 - (i + 1) * 2.75; d.line(tx - w1, y1, tx + w2, y2, { line: 0.6 }).line(tx + w1, y1, tx - w2, y2, { line: 0.6 }); }
    d.rect(tx - 4, -40, 8, 34, { tone: 0.7, line: 0.6 }); d.rect(tx + 6, -36, 5, 26, { tone: 0.7, line: 0.5 }); d.rect(tx - 11, -36, 5, 26, { tone: 0.7, line: 0.5 });
    if (live) d.circ(tx, -44, 3.4, { fill: 'red', line: 0 });
    d.text('CELL SITE', tx, -62, 7, { align: 'center' }); d.text('NOT TO SCALE', tx, 246, 5, { align: 'center' });
    d.text(live ? 'ON A CALL \u00b7 ' + Math.floor(s.ct * FAST / 60) + ' MIN' : dialing ? 'DIALLING' : s.charging ? 'CHARGING' : 'IDLE', 412, -78, 6, { align: 'right' });
  },
  labels: [
    { x: X + 103, y: -30, title: 'Antenna', text: 'A short, thick antenna on top of the case. During a call it sends the voice to the nearest cell site and picks up the other side of the conversation.' },
    { x: X + 12, y: 29, zoom: 3.2, title: 'Earpiece', text: 'A small speaker at the top front, where the ear goes when the phone is held like an ordinary handset.' },
    { x: 24, y: 104, title: 'Push buttons', text: 'A full telephone keypad on the narrow front face. There is no screen, so you dial, check nothing, and press send.' },
    { x: X + 66, y: 120, title: 'Circuit boards', text: 'About thirty small boards packed side by side, shown here as two rows of fifteen. Together they hold the radio, the dialling logic and the audio circuits that a car phone of the time spread across a whole trunk.', stats: [['Boards', 'About 30']] },
    { x: X + 63, y: 196, title: 'Battery', text: 'A rechargeable pack fills the bottom of the case. It gave about 20 minutes of talk and took about 10 hours to recharge. The bar on its left edge shows what is left.', stats: [['Talk time', 'About 20 min'], ['Charge', 'About 10 h']] },
    { x: X + 8, y: 211, zoom: 3.2, title: 'Microphone', text: 'At the bottom front, near the mouth. Watch the red signal leave it, climb through the boards and go out of the antenna.' },
    { x: 330, y: 110, title: 'Cell site', text: 'A tower that covers one small area, or cell. Because each cell is small, the same radio channels can be used again a few cells away. That idea is what let millions of phones share the air.' }
  ],
  tour: [
    { view: [-14, -86, 428, 340], title: 'The first handheld', text: 'Left: the front, with a keypad and no screen. Middle: the case sliced from front to back. Right: the tower it talks to.', run: function (s) { s.mode = 'idle'; s.charging = false; } },
    { view: [-12, 60, 140, 110], title: 'Dialling', text: 'Each press closes a contact behind the key. The number builds up above the phone because the phone itself had nowhere to show it.', run: function (s) { s.mode = 'dial'; s.dt = 0; s.typed = ''; s.charging = false; } },
    { view: [100, 30, 130, 140], title: 'Thirty boards', text: 'The radio and the logic are split across rows of small boards. Shrinking these into a few chips took the next ten years.' },
    { view: [90, -80, 320, 320], title: 'A call', text: 'Voice goes from the microphone, through the boards, out of the antenna and on to the cell site. The reply comes back down the same way to the earpiece.', run: function (s) { if (s.mode !== 'call') { s.mode = 'call'; s.ct = 0; s.charging = false; } } },
    { view: [100, 150, 130, 90], title: 'Twenty minutes', text: 'The battery takes up a third of the phone and still runs flat fast. Here time runs 60 times faster than real life, so watch the bar fall.' }
  ],
  actions: [
    { label: 'Call', desc: 'Dial a number and talk', state: function (s) { return s.mode === 'dial' ? 'Dialling' : s.mode === 'call' ? 'Talking' : ''; }, on: function (s) { return s.mode !== 'idle'; }, disabled: function (s) { return s.mode === 'idle' && s.batt <= 0.02; }, run: call },
    { label: 'Charge', desc: 'Put it on the charger', state: function (s) { return s.charging ? 'Charging' : Math.round(s.batt * 100) + ' %'; }, on: function (s) { return s.charging; }, disabled: function (s) { return s.mode !== 'idle'; }, run: function (s) { s.charging = !s.charging; } }
  ]
});
})();
