/* Atari Video Computer System, 1977 six-switch model. Top: plan, lid mostly off, front at the bottom. Below: side section, front on the left. Right: the television it draws on, and the joystick. Millimetres. */
(function () {
var L = LC, Y0 = 360, TX = 408, TY = 10, JX = 448, JY = 290, CW = 6, CH = 3.75;
var FONT = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];
var SW = [40, 73, 106, 250, 283, 316], SWN = ['POWER', 'TV TYPE', 'LEVEL', 'LEVEL', 'SELECT', 'RESET'];
function bat(s) { return s.hard ? 3 : 6; }
function serve(s, dir) { s.bx = 20; s.by = 10 + 28 * L.hash(s.frame + 3); s.vx = 0.28 * dir; s.vy = (L.hash(s.frame + 11) - 0.5) * 0.5; }
function reset(s) { s.sl = 0; s.sr = 0; s.ly = 21; s.ry = 21; s.want = 21; s.manT = 0; serve(s, 1); }
function digit(a, n, x, fr) { for (var c = 0; c < 3; c++) if (FONT[n].charAt(fr * 3 + c) === '1') a.push([x + c, x + c + 1]); }
/* what the chip is told to draw on one row of the picture: 40 columns by 48 rows */
function row(s, r) {
  if (r === 0 || r === 47) return [[0, 40]];
  var a = [], ly = Math.floor(s.ly), ry = Math.floor(s.ry);
  if (r % 4 < 2) a.push([19.75, 20.25]);
  if (r >= 3 && r < 13) { digit(a, s.sl, 13, (r - 3) >> 1); digit(a, s.sr, 24, (r - 3) >> 1); }
  if (r >= ly && r < ly + bat(s)) a.push([3, 4]);
  if (r >= ry && r < ry + 6) a.push([36, 37]);
  if (r === Math.floor(s.by)) a.push([s.bx, s.bx + 0.7]);
  return a;
}
/* one step of the game. The real machine does this once a picture, while the beam is off the screen */
function tick(s) {
  var h = bat(s), tl = s.manT > 0 ? s.want : s.vx < 0 ? s.by - h / 2 : s.ly;
  s.ly = L.clamp(s.ly + L.clamp(tl - s.ly, -0.4, 0.4), 1, 47 - h);
  s.ry = L.clamp(s.ry + L.clamp(s.by - 3 - s.ry, -0.33, 0.33), 1, 41);
  s.bx += s.vx; s.by += s.vy;
  if (s.by < 1) { s.by = 1; s.vy = -s.vy; } else if (s.by > 46) { s.by = 46; s.vy = -s.vy; }
  if (s.vx < 0 && s.bx <= 4 && s.bx > 2.6 && s.by >= s.ly - 0.5 && s.by < s.ly + h + 0.5) { s.vx = -s.vx; s.bx = 4; s.vy = ((s.by - s.ly) / h - 0.5) * 0.7 + (L.hash(s.frame) - 0.5) * 0.1; }
  if (s.vx > 0 && s.bx >= 35.3 && s.bx < 37.4 && s.by >= s.ry - 0.5 && s.by < s.ry + 6.5) { s.vx = -s.vx; s.bx = 35.3; s.vy = ((s.by - s.ry) / 6 - 0.5) * 0.7 + (L.hash(s.frame) - 0.5) * 0.1; }
  if (s.bx < 0) { s.sr++; serve(s, 1); } else if (s.bx > 40) { s.sl++; serve(s, -1); }
  if (s.sl > 9 || s.sr > 9) { s.sl = 0; s.sr = 0; }
}
function stick(s, dir) { if (s.manT <= 0) s.want = s.ly; s.want = L.clamp(s.want + dir * 6, 1, 47 - bat(s)); s.manT = 8; s.dir = dir; s.hold = 0.6; }
L.scene({
  id: 'atari2600', title: 'Atari 2600', maker: 'Atari', model: 'Video Computer System', year: '1977',
  blurb: 'The console that put the game in a cartridge. It has no memory for the picture, so the program rebuilds every line while the television beam is crossing the screen.',
  specs: [['Views', 'Plan, side section, television'], ['Size', '356 \u00d7 92 \u00d7 238 mm'], ['Processor', '6507, 1.19 MHz'], ['Memory', '128 bytes'], ['Picture', '262 lines, 60 a second']],
  bounds: { x: -14, y: -34, w: 686, h: 510 }, lw: 0.6, thumbT: 4,
  init: function () { var s = { out: false, cart: 0, boot: 0, slow: false, hard: false, clock: 0, frame: 0, beam: 0, dir: 0, hold: 0, tilt: 0, rst: 0 }; reset(s); return s; },
  update: function (s, dt) {
    s.cart = L.clamp(s.cart + (s.out ? 1 : -1) * dt / 0.6, 0, 1);
    s.hold = Math.max(0, s.hold - dt); if (s.hold <= 0) s.dir = 0;
    s.tilt = L.approach(s.tilt, s.dir, 12, dt); s.manT = Math.max(0, s.manT - dt); s.rst = Math.max(0, s.rst - dt);
    if (s.cart > 0) { s.boot = 1; return; }
    if (s.boot) { s.boot = 0; reset(s); }
    s.clock += dt * (s.slow ? 1 / 150 : 1);
    var f = Math.floor(s.clock * 60), n = Math.min(4, f - s.frame); s.frame = f; s.beam = s.clock * 60 - f;
    while (n-- > 0) tick(s);
  },
  draw: function (d, s) {
    var i, r, k, a, on = s.cart <= 0, lift = L.ease(s.cart) * 48, br = Math.floor(s.beam * 48);

    /* ---- plan ---- */
    d.wall(0, 0, 356, 238, 6, 3, 0.3);
    d.rect(294, -3, 12, 7, { fill: 'ink', line: 0 }).rect(326, -3, 16, 7, { fill: 'ink', line: 0 }).rect(14, -3, 16, 7, { fill: 'ink', line: 0 });
    d.rect(22, 44, 312, 92, { tone: 0.5, line: 0.6 });
    for (i = 0; i < 6; i++) {
      var up = i === 0 || (i === 2 && s.hard) || (i === 5 && s.rst > 0);
      d.rect(SW[i] - 8, 60, 16, 20, { tone: 0.8, line: 0.5 }); d.rect(SW[i] - 3, up ? 62 : 70, 6, 8, { fill: 'ink', line: 0 });
      d.text(SWN[i], SW[i], 85, 4.2, { align: 'center', bg: true });
    }
    d.rect(137, 60, 82, 19, { tone: 0.12, line: 0.8 }); for (i = 0; i < 12; i++) d.rect(143 + i * 6, 67, 3, 5, { fill: 'ink', line: 0 });
    if (s.cart < 0.5) { d.rect(135, 58, 86, 23, { tone: 0.7, line: 1 }); d.rect(145, 66, 66, 2.4, { fill: 'ink', line: 0 }).rect(156, 68.4, 44, 6, { fill: 'ink', line: 0 }); }
    d.rect(100, 90, 156, 42, { tone: 0.72, line: 0.9 });
    d.rect(105, 102, 52, 14, { fill: 'ink', line: 0 }).rect(163, 102, 36, 14, { fill: 'ink', line: 0 }).rect(205, 102, 46, 14, { fill: 'ink', line: 0 });
    d.text('RIOT', 131, 109, 6, { align: 'center', fill: 'paper' }); d.text('6507', 181, 109, 6, { align: 'center', fill: 'paper' }); d.text('TIA', 228, 109, 6, { align: 'center', fill: 'paper' });
    d.rect(272, 96, 34, 30, { tone: 0.85, line: 0.6 }); d.text('RF', 289, 111, 6, { align: 'center', bg: true });
    /* the corner of the lid left on: ribbed top, wood-effect front */
    d.rect(206, 150, 146, 70, { tone: 0.55, line: 0.8 }); for (i = 0; i < 8; i++) d.line(210, 157 + i * 8, 348, 157 + i * 8, { line: 0.5 });
    d.rect(206, 220, 146, 14, { tone: 0.85, line: 0.8 });
    if (on) {
      d.flow([[178, 79], [178, 102]], s.t, { speed: 30, line: 0.7 }); d.flow([[251, 109], [272, 109]], s.t, { speed: 30, line: 0.7 });
      d.flow([[300, 96], [300, -3]], s.t, { speed: 40, line: 0.7 });
    }
    d.text('PLAN', 2, -12, 7); d.text('FRONT \u2193', 354, 249, 5.5, { align: 'right' });

    /* ---- cables: joystick to the console, console to the television ---- */
    var jc = [[JX + 46, JY], [JX + 46, JY - 20], [372, JY - 20], [372, -12], [334, -12], [334, -3]], rf = [[300, -3], [300, -22], [386, -22], [386, 100], [398, 100]];
    d.poly(jc, { open: true, stroke: 'ink', line: 0.9 }); d.poly(rf, { open: true, stroke: 'ink', line: 0.9 });
    if (on) d.flow(rf, s.t, { speed: 40, line: 0.7 });
    if (s.hold > 0) { d.flow(jc, s.t, { speed: 90, line: 0.7 }); if (on) d.flow([[334, 4], [334, 40], [131, 40], [131, 102]], s.t, { speed: 90, line: 0.7 }); }

    /* ---- side section ---- */
    d.poly([[0, Y0 + 88], [0, Y0 + 54], [10, Y0 + 46], [140, Y0 + 21], [190, Y0 + 10], [238, Y0 + 6], [238, Y0 + 88]], { tone: 0.3, line: 3 });
    for (i = 0; i < 11; i++) d.rect(22 + i * 10, Y0 + 40.4 - i * 1.92, 5, 2, { fill: 'ink', line: 0 });
    d.rect(158, Y0 + 9, 21, 9, { fill: 'paper', tone: 0.3, line: 0 });
    d.rect(20, Y0 + 88, 24, 5, { fill: 'ink', line: 0 }).rect(194, Y0 + 88, 24, 5, { fill: 'ink', line: 0 });
    d.line(-14, Y0 + 93.6, 300, Y0 + 93.6, { line: 1.2 });
    d.rect(102, Y0 + 60, 92, 2.4, { fill: 'ink', line: 0 }); d.rect(161, Y0 + 40, 15, 20, { tone: 0.85, line: 0.5 });
    d.rect(106, Y0 + 44, 44, 16, { tone: 0.72, line: 0.8 }); d.rect(112, Y0 + 52, 32, 6, { fill: 'ink', line: 0 });
    d.rect(236, Y0 + 52, 8, 8, { fill: 'ink', line: 0 });
    d.rect(159, Y0 - 48 - lift, 19, 86, { tone: 0.65, line: 0.9 }); d.rect(167, Y0 - 24 - lift, 2.4, 62, { fill: 'ink', line: 0 }).rect(169.4, Y0 - 10 - lift, 5, 30, { fill: 'ink', line: 0 });
    d.text('SIDE SECTION', 2, Y0 + 18, 7); d.text('FRONT \u2190', 2, Y0 + 106, 5.5);

    /* ---- television ---- */
    d.rr(398, 0, 260, 200, 10, { tone: 0.3, line: 1.2 }); d.rr(TX - 4, TY - 4, 248, 188, 8, { tone: 0.9, fill: 'ink', line: 0 });
    d.text('TELEVISION', 398, -12, 7);
    d.text(!on ? 'NO CARTRIDGE, NO PROGRAM' : s.slow ? 'LINE ' + (Math.floor(s.beam * 262) + 1) + ' OF 262 \u00b7 SLOWED 150 TIMES' : '60 PICTURES A SECOND', 658, -12, 7, { align: 'right' });
    if (on) {
      for (r = 0; r < 48; r++) {
        a = row(s, r); var al = !s.slow ? 1 : r <= br ? L.clamp(1 - (br - r) / 60, 0.25, 1) : 0.2;
        for (k = 0; k < a.length; k++) d.rect(TX + a[k][0] * CW, TY + r * CH, (a[k][1] - a[k][0]) * CW, CH - 0.6, { fill: 'paper', line: 0, alpha: al });
      }
      if (s.slow) { d.poly([[TX, TY + s.beam * 180], [TX + 240, TY + s.beam * 180]], { open: true, stroke: 'red', line: 0.9 }); d.poly([[TX - 9, TY + s.beam * 180 - 3], [TX - 9, TY + s.beam * 180 + 3], [TX - 3, TY + s.beam * 180]], { fill: 'red', line: 0 }); }
    }
    /* the one line the video chip is holding right now */
    d.text('THE LINE BEING DRAWN, ENLARGED', 398, 212, 5, { min: 5 });
    d.rect(TX, 218, 240, 11, { tone: 0.9, fill: 'ink', line: 0 });
    if (on && s.slow) { a = row(s, br); for (k = 0; k < a.length; k++) d.rect(TX + a[k][0] * CW, 220, (a[k][1] - a[k][0]) * CW, 7, { fill: 'paper', line: 0 }); }
    else d.text(on ? 'SLOW THE BEAM TO SEE IT' : 'NOTHING', TX + 120, 223.5, 5, { align: 'center', fill: 'paper', min: 5 });
    d.text('THE VIDEO CHIP HOLDS ONE LINE AND NO MORE', 398, 240, 5, { min: 5 });
    d.text('THE PROGRAM REFILLS IT 262 TIMES A PICTURE', 398, 250, 5, { min: 5 });

    /* ---- joystick, top off ---- */
    d.rr(JX, JY, 92, 96, 8, { tone: 0.45, line: 1 }); d.rr(JX + 8, JY + 8, 76, 80, 4, { tone: 0.6, line: 0.5 });
    var cx = JX + 46, cy = JY + 52, dots = [[0, -17], [0, 17], [-17, 0], [17, 0]];
    for (i = 0; i < 4; i++) d.circ(cx + dots[i][0], cy + dots[i][1], 3.4, { fill: (i === 0 && s.dir < 0) || (i === 1 && s.dir > 0) ? 'red' : 'ink', line: 0 });
    d.circ(cx, cy, 11, { tone: 0.2, line: 0.6 }); d.circ(cx, cy + s.tilt * 6, 7, { fill: 'ink', line: 0 });
    d.circ(JX + 19, JY + 19, 7, { fill: 'red', line: 0 });
    d.text('JOYSTICK, TOP OFF', JX, JY + 106, 5.5);
  },
  labels: [
    { at: function (s) { return [168, Y0 - 34 - L.ease(s.cart) * 48]; }, zoom: 2.5, title: 'Game cartridge', text: 'A plastic shell around one small circuit board with one memory chip on it. The chip holds the whole game. The first cartridges held 2 kilobytes, about one page of typed text.', stats: [['First games', '2 KB'], ['Limit without tricks', '4 KB']] },
    { x: 181, y: 124, zoom: 3, title: 'Processor', text: 'A cut-price version of the 6502, the chip in the Apple II. It was sold in a smaller, cheaper package with fewer pins. It runs the game and, for most of every picture, does nothing but feed the video chip.', stats: [['Chip', 'MOS 6507'], ['Speed', '1.19 MHz'], ['Pins', '28, not 40']] },
    { x: 131, y: 124, zoom: 3, title: 'Memory, ports and timer', text: 'One chip does three jobs. It holds all the working memory the console has, 128 bytes. It reads the joysticks and the front switches. And it keeps a timer the program uses to stay in step with the television.', stats: [['Chip', '6532 "RIOT"'], ['Memory', '128 bytes']] },
    { x: 228, y: 124, zoom: 3, title: 'Video chip', text: 'Atari designed this one itself. It makes the picture and the sound. It can draw a background, two players, two missiles and a ball, and it only knows about the line it is drawing now.', stats: [['Chip', 'Television Interface Adaptor'], ['Sound', '2 channels']] },
    { x: 289, y: 100, zoom: 3, title: 'RF modulator', text: 'Turns the picture and sound into a broadcast signal, so the console can plug into the aerial socket of an ordinary television and appear as a channel.' },
    { x: 89, y: 54, zoom: 2.5, title: 'Six switches', text: 'Power, colour or black-and-white, a difficulty switch for each player, game select and game reset. Later models moved two of them to the back. The first version is known by its switch count.' },
    { x: JX + 70, y: JY + 20, zoom: 2.5, title: 'Joystick', text: 'Five simple switches: one for each direction and one under the red button. Push the stick and a plastic finger presses a contact. Nothing in it measures how far you push.' },
    { x: 646, y: 192, title: 'Racing the beam', text: 'A television draws its picture one line at a time, top to bottom, sixty times a second. With nowhere to store a picture, the program must hand the video chip each line just before the beam gets there. Programmers called it racing the beam.', stats: [['Lines a picture', '262'], ['Pictures a second', '60']] }
  ],
  tour: [
    { view: [-14, -34, 686, 510], title: 'A computer under the television', text: 'Left: the console from above, and sliced front to back. Right: the television it draws on, and the joystick with its top off.', run: function (s) { s.out = false; s.slow = false; } },
    { view: [70, Y0 - 112, 230, 222], title: 'The game is in the cartridge', text: 'Pull it out and the picture dies. The console has no game of its own, only the parts to run one.', run: function (s) { s.out = true; s.slow = false; } },
    { view: [90, 30, 240, 115], title: 'Three chips', text: 'Memory and ports on the left, the processor in the middle, the video chip on the right. That is the whole computer.', run: function (s) { s.out = false; s.slow = false; } },
    { view: [388, -34, 285, 296], title: 'Racing the beam', text: 'Time is slowed 150 times. The red line is the beam. The strip below shows the single line the video chip is holding.', run: function (s) { s.out = false; s.slow = true; } },
    { view: [360, -34, 312, 440], title: 'Your move', text: 'Back at full speed. The joystick moves the left bat. The red dashes are the signal on its way to the console.', run: function (s) { s.out = false; s.slow = false; stick(s, -1); } },
    { view: [-14, -34, 686, 510], title: 'Thirty million sold', text: 'On sale from 1977 to 1992. The parts stayed this simple the whole time. The games got cleverer.', run: function (s) { s.out = false; s.slow = false; } }
  ],
  actions: [
    { label: 'Joystick up', state: function () { return ''; }, on: function (s) { return s.dir < 0; }, disabled: function (s) { return s.cart > 0; }, run: function (s) { stick(s, -1); } },
    { label: 'Joystick down', state: function () { return ''; }, on: function (s) { return s.dir > 0; }, disabled: function (s) { return s.cart > 0; }, run: function (s) { stick(s, 1); } },
    { label: 'Slow the beam', desc: 'Watch one picture being drawn', state: function (s) { return s.slow ? 'Slowed 150\u00d7' : 'Full speed'; }, on: function (s) { return s.slow; }, disabled: function (s) { return s.cart > 0; }, run: function (s) { s.slow = !s.slow; } },
    { label: 'Cartridge', desc: 'Pull it out or push it in', state: function (s) { return s.out ? 'Out' : s.cart > 0 ? 'Loading' : 'In'; }, on: function (s) { return !s.out; }, run: function (s) { s.out = !s.out; } },
    { label: 'Level switch', desc: 'Halve the size of your bat', state: function (s) { return s.hard ? 'A, small bat' : 'B, large bat'; }, on: function (s) { return s.hard; }, run: function (s) { s.hard = !s.hard; s.ly = L.clamp(s.ly, 1, 47 - bat(s)); } },
    { label: 'Game reset', state: function () { return ''; }, disabled: function (s) { return s.cart > 0; }, run: function (s) { s.rst = 0.4; reset(s); } }
  ]
});
})();
