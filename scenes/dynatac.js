/* DynaTAC prototype handheld cellular phone. Left: front. Middle: side section, front of the phone on the left. Right: a cell site. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, X = 100, W = 44.5, D = 127, B = 105, FX = 44, AX = 88, NUM = '2125550173', KEYS = '123456789*0#';
var TALK = 20 * 60, CHARGE = 10 * 3600, FAST = 60;     /* shown 60 times faster than real time */
function keyPos(n) { return [5.5 + (n % 3) * 12, 74 + Math.floor(n / 3) * 16.5]; }   /* 9.5 mm keys inside the 44.5 mm face */
/* side outline of the body without its battery, front on the left: a foot at the bottom front brings the depth to 127 mm with the pack on */
function profile(c, x) {
  c.moveTo(x + FX + 6, 0); c.lineTo(x + B, 0); c.lineTo(x + B, 230);
  c.lineTo(x + 7, 230); c.quadraticCurveTo(x, 230, x, 223); c.lineTo(x, 207); c.quadraticCurveTo(x, 200, x + 8, 198);
  c.quadraticCurveTo(x + FX, 190, x + FX, 164); c.lineTo(x + FX, 6); c.quadraticCurveTo(x + FX, 0, x + FX + 6, 0); c.closePath();
}
function call(s) {
  if (s.mode === 'idle' && s.batt > 0.02 && !s.off) { s.mode = 'dial'; s.dt = 0; s.typed = ''; s.charging = false; }
  else if (s.mode !== 'idle') { s.mode = 'idle'; }
}
L.scene({
  id: 'dynatac', title: 'DynaTAC prototype', maker: 'Motorola', model: 'DynaTAC prototype', year: '1973',
  blurb: 'The first handheld cellular phone. Its team called it the shoe. Circuit boards fill the body, and the battery slides down the back to form the spine.',
  specs: [['Views', 'Front, side section, cell site'], ['Size', '229 \u00d7 127 \u00d7 44 mm'], ['Mass', '1.1 kg'], ['Talk time', 'About 20 min'], ['Charge', 'About 10 h']],
  bounds: { x: -14, y: -160, w: 440, h: 416 }, lw: 0.6, thumbT: 3.2,
  init: function () { return { mode: 'dial', dt: 0, typed: '', key: -1, batt: 0.85, charging: false, ct: 0, off: false, bp: 0 }; },
  update: function (s, dt) {
    s.key = -1; s.bp = L.approach(s.bp, s.off ? 1 : 0, 5, dt);
    if (s.off) { s.mode = 'idle'; s.charging = false; }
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
    var i, live = s.mode === 'call', dialing = s.mode === 'dial', talkLeft = Math.round(s.batt * 20), off = s.bp * 120;
    d.line(-14, 236.6, 414, 236.6, { line: 1.2 });

    /* ---- front: a tall, narrow face, 44 mm wide ---- */
    d.rr(0, 0, W, 229, 5, { tone: 0.3, line: 2.2 });
    d.rect(W / 2 - 3.5, -14, 7, 15, { fill: 'ink', line: 0 }); d.rr(W / 2 - 1.8, -118, 3.6, 106, 1.8, { tone: 0.6, line: 0.5 });
    for (i = 0; i < 16; i++) d.circ(W / 2 - 6 + (i % 4) * 4, 18 + Math.floor(i / 4) * 4, 1, { fill: 'ink', line: 0 });
    for (i = 0; i < 12; i++) {
      var p = keyPos(i), hit = s.key === i;
      d.rr(p[0], p[1], 9.5, 12, 1.6, { tone: 0.15, fill: hit ? 'red' : null, line: 0.6 });
      d.text(KEYS[i], p[0] + 4.75, p[1] + 6.3, 5, { align: 'center', fill: hit ? 'paper' : 'ink', sans: true });
    }
    d.rr(5.5, 140, 15.5, 10, 1.6, { tone: live ? 0.9 : 0.5, line: 0.6 }); d.rr(23.5, 140, 15.5, 10, 1.6, { tone: 0.5, line: 0.6 });
    d.text('SND', 13.25, 145.3, 3.4, { align: 'center', bg: true, min: 7 }); d.text('END', 31.25, 145.3, 3.4, { align: 'center', bg: true, min: 7 });
    /* the foot, seen from the front: a sloping lip with the microphone in it */
    d.line(1, 172, W - 1, 172, { line: 0.6 }).line(1, 200, W - 1, 200, { line: 0.6 }); d.hatch(1.2, 172, W - 2.4, 28, 3, { line: 0.25 });
    for (i = 0; i < 3; i++) d.circ(W / 2 - 5 + i * 5, 214, 1.3, { fill: 'ink', line: 0 });
    d.text('FRONT', 0, -136, 7);
    if (s.typed) d.text(s.typed.replace(/^(\d{3})(\d{0,3})(\d*)$/, function (m, a, b, c) { return a + (b ? ' ' + b : '') + (c ? ' ' + c : ''); }), 0, -126, 5, { bg: true });

    /* ---- side section: a deep brick with a foot at the bottom front, the shape that got it called the shoe ---- */
    d.shape(function (c) { profile(c, X); }, { tone: 0.3, line: 3 });
    /* whip antenna on a ferrule */
    d.rect(X + AX - 3.5, -14, 7, 16, { fill: 'ink', line: 0 }); d.rr(X + AX - 1.8, -118, 3.6, 106, 1.8, { tone: 0.6, line: 0.5 });
    /* earpiece */
    d.poly([[X + FX + 3, 14], [X + FX + 13, 19], [X + FX + 13, 35], [X + FX + 3, 40]], { tone: 0.7, line: 0.5 }); d.rect(X + FX + 13, 22, 5, 10, { fill: 'ink', line: 0 });
    /* keys through the front face, each over a contact */
    for (i = 0; i < 5; i++) {
      var ky = 74 + i * 16.5, pressed = dialing && s.key >= 0 && Math.floor(s.key / 3) === i;
      d.rect(X + FX - 4 + (pressed ? 2 : 0), ky + 1, 6.5, 10, { fill: pressed ? 'red' : 'ink', line: 0 });
      d.rect(X + FX + 3.5, ky + 4.5, 4.5, 3, { tone: 0.8, line: 0.3 });
    }
    /* about thirty circuit boards, standing edge on in four tiers of seven */
    for (var tier = 0; tier < 4; tier++) for (i = 0; i < 7; i++) {
      var bx = X + FX + 14 + i * 6.3, by = 46 + tier * 43;
      d.rect(bx, by, 1.4, 38, { fill: 'ink', line: 0 });
      d.rect(bx + 1.4, by + 4 + ((i * 7 + tier * 3) % 4) * 7, 3.4, 6 + (i % 3) * 2, { tone: 0.75, line: 0.3 });
    }
    d.rect(X + FX + 11, 43, 46, 2, { fill: 'ink', line: 0 }); d.rect(X + FX + 11, 217, 46, 2, { fill: 'ink', line: 0 });
    /* rail and contacts the battery pack slides onto */
    d.rect(X + B - 1.5, 4, 1.5, 222, { fill: 'ink', line: 0 }); d.rect(X + B - 6, 206, 5, 4, { tone: 0.8, line: 0.3 }).rect(X + B - 6, 214, 5, 4, { tone: 0.8, line: 0.3 });
    /* battery pack: slides down the back and forms the spine of the phone */
    d.push(0, -off);
    d.shape(function (c) { c.moveTo(X + B, 0); c.lineTo(X + D - 8, 0); c.quadraticCurveTo(X + D, 0, X + D, 8); c.lineTo(X + D, 224); c.quadraticCurveTo(X + D, 230, X + D - 6, 230); c.lineTo(X + B, 230); c.closePath(); }, { tone: 0.15, line: 2.2 });
    for (i = 0; i < 5; i++) d.cylV(X + B + 4, 6 + i * 44.4, 15, 40.4, { line: 0.4, r: 2 });
    d.rect(X + B + 1, 227 - 224 * s.batt, 2.2, 224 * s.batt, { fill: s.batt < 0.2 ? 'red' : 'ink', line: 0 });
    d.text((s.charging ? 'CHARGING ' : 'TALK LEFT ') + talkLeft + ' MIN', X + D + 8, 130, 4.6, { bg: true });
    if (s.charging) d.flow([[X + D, 210], [X + D + 12, 210], [X + D + 12, 228 + off]], s.t, { speed: 16, line: 0.7 });
    d.pop();
    if (s.bp > 0.05) d.arrow(X + D + 12, 60, X + D + 12, 60 - (s.off ? 1 : -1) * 28, { line: 1, head: 6 });
    /* microphone in the toe of the foot */
    d.rect(X + 5, 206, 9, 12, { tone: 0.85, line: 0.4 }); d.circ(X + 3, 212, 1.5, { fill: 'paper', line: 0 });
    /* signal paths during a call */
    if (live) {
      d.flow([[X + 10, 206], [X + 16, 192], [X + FX + 8, 170], [X + FX + 30, 120], [X + AX, 40], [X + AX, -116]], s.t, { speed: 24, line: 0.7 });
      d.flow([[X + AX + 3, -116], [X + AX + 3, 26], [X + FX + 34, 36], [X + FX + 18, 27]], s.t, { speed: 24, line: 0.7, alpha: 0.6 });
    }
    if (dialing && s.key >= 0) d.flow([[X + FX + 8, 80], [X + FX + 22, 96]], s.t, { speed: 24, line: 0.7 });
    d.text('SIDE SECTION', X, -136, 7); d.text('FRONT \u2190', X - 6, 246, 5, { align: 'right' });

    /* ---- radio waves and a cell site ---- */
    var tx = 350, top = -86, seg = (236 - top) / 10;
    if (live) for (i = 0; i < 5; i++) { var r = ((s.t * 40 + i * 24) % 120) + 6; d.arc(X + AX, -112, r, -0.5, 0.5, { stroke: 'red', line: 1, alpha: Math.max(0, 1 - r / 126) }); }
    d.poly([[tx - 30, 236], [tx - 4, top], [tx + 4, top], [tx + 30, 236]], { open: true, line: 1.6 });
    for (i = 0; i < 10; i++) { var y1 = 236 - i * seg, y2 = y1 - seg, w1 = 30 - i * 2.6, w2 = 30 - (i + 1) * 2.6; d.line(tx - w1, y1, tx + w2, y2, { line: 0.6 }).line(tx + w1, y1, tx - w2, y2, { line: 0.6 }); }
    d.rect(tx - 4, top - 30, 8, 34, { tone: 0.7, line: 0.6 }); d.rect(tx + 6, top - 26, 5, 26, { tone: 0.7, line: 0.5 }); d.rect(tx - 11, top - 26, 5, 26, { tone: 0.7, line: 0.5 });
    if (live) d.circ(tx, top - 34, 3.4, { fill: 'red', line: 0 });
    d.text('CELL SITE', tx, -136, 7, { align: 'center' }); d.text('NOT TO SCALE', tx, 246, 5, { align: 'center' });
    d.text(live ? 'ON A CALL \u00b7 ' + Math.floor(s.ct * FAST / 60) + ' MIN' : dialing ? 'DIALLING' : s.off ? 'NO BATTERY' : s.charging ? 'CHARGING' : 'IDLE', 412, -150, 6, { align: 'right' });
  },
  labels: [
    { x: X + AX, y: -60, title: 'Antenna', text: 'A thin whip on top of the case, about half as long as the phone is tall. During a call it sends the voice to the nearest cell site and picks up the other side of the conversation.' },
    { x: X + FX + 8, y: 27, zoom: 3.2, title: 'Earpiece', text: 'A small speaker at the top front, where the ear goes when the phone is held like an ordinary handset.' },
    { x: 22, y: 112, title: 'Push buttons', text: 'A full telephone keypad on the narrow front face. There is no screen, so you dial, check nothing, and press send.' },
    { x: X + FX + 36, y: 108, title: 'Circuit boards', text: 'About thirty small boards packed side by side, shown here in four rows. Together they hold the radio, the dialling logic and the audio circuits that a car phone of the time spread across a whole trunk.', stats: [['Boards', 'About 30']] },
    { at: function (s) { return [X + B + 11, 150 - s.bp * 120]; }, title: 'Battery pack', text: 'A rechargeable pack exactly as tall as the body. It slides down the back and, once locked in place, is the spine of the phone. A flat pack can be swapped for a fresh one. It gave about 20 minutes of talk and took about 10 hours to recharge. The bar on its inner edge shows what is left.', stats: [['Talk time', 'About 20 min'], ['Charge', 'About 10 h']] },
    { x: X + 10, y: 212, zoom: 3.2, title: 'Microphone', text: 'In the toe of the foot, which sticks out toward the mouth. Watch the red signal leave it, climb through the boards and go out of the antenna.' },
    { x: 350, y: 110, title: 'Cell site', text: 'A tower that covers one small area, or cell. Because each cell is small, the same radio channels can be used again a few cells away. That idea is what let millions of phones share the air.' }
  ],
  tour: [
    { view: [-14, -160, 440, 416], title: 'The first handheld', text: 'Left: the front, with a keypad and no screen. Middle: the case sliced from front to back. Right: the tower it talks to.', run: function (s) { s.mode = 'idle'; s.charging = false; s.off = false; } },
    { view: [-12, 56, 190, 110], title: 'Dialling', text: 'Each press closes a contact behind the key. The number builds up above the phone because the phone itself had nowhere to show it.', run: function (s) { s.off = false; s.mode = 'dial'; s.dt = 0; s.typed = ''; s.charging = false; } },
    { view: [130, 30, 90, 200], title: 'Thirty boards', text: 'The radio and the logic are split across rows of small boards. Shrinking these into a few chips took the next ten years.' },
    { view: [90, -150, 320, 400], title: 'A call', text: 'Voice goes from the microphone, through the boards, out of the antenna and on to the cell site. The reply comes back down the same way to the earpiece.', run: function (s) { s.off = false; if (s.mode !== 'call') { s.mode = 'call'; s.ct = 0; s.charging = false; } } },
    { view: [150, -110, 150, 350], title: 'Twenty minutes', text: 'The pack runs the whole height of the back and still goes flat fast. It slides up and off, so a fresh one can go on.', run: function (s) { s.off = true; } }, { view: [150, -110, 150, 350], title: 'Back on', text: 'The pack slides down its rail onto two contacts. Here time runs 60 times faster than real life.', run: function (s) { s.off = false; } }
  ],
  actions: [
    { label: 'Call', desc: 'Dial a number and talk', state: function (s) { return s.mode === 'dial' ? 'Dialling' : s.mode === 'call' ? 'Talking' : ''; }, on: function (s) { return s.mode !== 'idle'; }, disabled: function (s) { return s.off || (s.mode === 'idle' && s.batt <= 0.02); }, run: call },
    { label: 'Charge', desc: 'Put it on the charger', state: function (s) { return s.charging ? 'Charging' : Math.round(s.batt * 100) + ' %'; }, on: function (s) { return s.charging; }, disabled: function (s) { return s.off || s.mode !== 'idle'; }, run: function (s) { s.charging = !s.charging; } },
    { label: 'Battery pack', desc: 'Slide the pack off the back, or back on', state: function (s) { return s.off ? 'Off' : 'On'; }, on: function (s) { return !s.off; }, run: function (s) { s.off = !s.off; } }
  ]
});
})();
