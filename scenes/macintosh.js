/* Macintosh, 1984. Left: front. Middle: side section, front of the case on the left. Right: the mouse from above. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, SW = 180.6, SH = 120.6, FX = 33.2, FY = 42, X = 300, MX = 650, MY = 304;
function paint(s) {
  var c = s.x, i; c.fillStyle = '#fff'; c.fillRect(0, 0, 512, 342);
  if (!s.power) { c.fillStyle = '#0A0A0A'; c.fillRect(0, 0, 512, 342); return; }
  if (s.boot < 1) { c.fillStyle = s.pat; c.fillRect(0, 0, 512, 342); return; }
  c.fillStyle = s.pat; c.fillRect(0, 0, 512, 342); c.fillStyle = '#fff'; c.fillRect(24, 24, 464, 294); c.strokeStyle = '#000'; c.lineWidth = 2; c.strokeRect(24, 24, 464, 294);
  c.lineWidth = 1; c.beginPath();
  for (i = 0; i < 46; i++) { var a = s.art * 0.5 + i * 0.07; c.moveTo(256 + 200 * Math.cos(a), 171 + 122 * Math.sin(a * 1.3)); c.lineTo(256 + 200 * Math.cos(a * 1.7 + 1), 171 + 122 * Math.sin(a * 0.9 + 2)); }
  c.stroke();
  if (s.read > 0) { c.fillStyle = '#000'; c.fillRect(196, 150, 120, 42); c.fillStyle = '#fff'; c.fillRect(200, 154, 112, 34); c.fillStyle = '#000'; c.fillRect(206, 166, Math.round(100 * (1 - s.read / 1.6)), 10); }
  var px = Math.round(s.px), py = Math.round(s.py);
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(px - 2, py - 3); c.lineTo(px - 2, py + 19); c.lineTo(px + 4, py + 14); c.lineTo(px + 8, py + 22); c.lineTo(px + 13, py + 20); c.lineTo(px + 9, py + 12); c.lineTo(px + 16, py + 12); c.closePath(); c.fill();
  c.fillStyle = '#000'; c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + 15); c.lineTo(px + 4, py + 11); c.lineTo(px + 8, py + 19); c.lineTo(px + 10, py + 18); c.lineTo(px + 6, py + 10); c.lineTo(px + 11, py + 10); c.closePath(); c.fill();
}
function tube(c) { c.moveTo(X + 13, 44); c.quadraticCurveTo(X + 4, 104, X + 13, 164); c.lineTo(X + 24, 168); c.quadraticCurveTo(X + 110, 160, X + 176, 113); c.lineTo(X + 244, 113); c.lineTo(X + 244, 95); c.lineTo(X + 176, 95); c.quadraticCurveTo(X + 110, 48, X + 24, 40); c.closePath(); }
L.scene({
  id: 'macintosh', title: 'Macintosh', maker: 'Apple', model: 'Macintosh 128K', year: '1984',
  blurb: 'Screen, disk drive, power supply and computer in one small case with a handle. No fan. The picture on screen is an invented one.',
  specs: [['Views', 'Front, side section, mouse'], ['Size', '247 \u00d7 277 \u00d7 344 mm'], ['Screen', '9 in, 512 \u00d7 342'], ['Processor', '68000, 8 MHz'], ['Memory', '128 KB']],
  bounds: { x: -12, y: -26, w: 712, h: 394 }, lw: 0.6, thumbT: 3,
  init: function () {
    var cv = document.createElement('canvas'); cv.width = 512; cv.height = 342; var x = cv.getContext('2d');
    var pc = document.createElement('canvas'); pc.width = 2; pc.height = 2; var px = pc.getContext('2d'); px.fillStyle = '#fff'; px.fillRect(0, 0, 2, 2); px.fillStyle = '#000'; px.fillRect(0, 0, 1, 1); px.fillRect(1, 1, 1, 1);
    return { power: true, boot: 1, disk: true, dz: 0, spin: 0, trk: 0.3, trkT: 0.3, read: 0, auto: 3, row: 0, mouse: true, px: 256, py: 171, bx: 0, by: 0, art: 0, cv: cv, x: x, pat: x.createPattern(pc, 'repeat') };
  },
  update: function (s, dt) {
    s.dz = L.approach(s.dz, s.disk ? 0 : 1, 5, dt); s.row = (s.row + dt * 0.7) % 1;
    if (s.power && s.boot < 1) s.boot = Math.min(1, s.boot + dt * 0.6);
    var live = s.power && s.boot >= 1;
    if (live) s.art += dt;
    if (live && s.disk && s.dz < 0.05) { s.auto -= dt; if (s.auto <= 0) { s.auto = 7; s.read = 1.6; s.trkT = Math.random(); } }
    if (s.read > 0) { s.read = Math.max(0, s.read - dt); s.spin += dt * (8 + s.trk * 5); }
    s.trk = L.approach(s.trk, s.trkT, 6, dt);
    if (s.mouse && live) { var ox = s.px, oy = s.py; s.px = 256 + 150 * Math.cos(s.t * 1.1); s.py = 171 + 92 * Math.sin(s.t * 1.7); s.bx += (s.px - ox) * 0.06; s.by += (s.py - oy) * 0.06; }
  },
  draw: function (d, s) {
    var i, on = s.power, live = on && s.boot >= 1, ry = s.row * SH;
    paint(s);
    d.line(-12, 348.6, 700, 348.6, { line: 1.2 });
    /* ---- front ---- */
    d.wall(0, 0, 247, 344, 9, 3, 0.3);
    d.rr(20, 28, 207, 150, 8, { tone: 0.55, line: 0.7 });
    d.img(s.cv, FX, FY, SW, SH); d.rr(FX, FY, SW, SH, 2, { line: 0.9 });
    if (on) d.line(FX, FY + ry, FX + SW, FY + ry, { stroke: 'red', line: 0.5 });
    d.rect(122, 236, 98, 7, { fill: 'ink', line: 0 }); d.rect(126 , 237.6, 90, 3.4, { fill: s.disk ? 'paper' : 'ink', line: 0, alpha: 1 - s.dz });
    d.shape(function (c) { c.moveTo(196, 243); c.quadraticCurveTo(206, 250, 216, 243); }, { line: 0.6 });
    d.circ(34, 312, 6, { tone: 0.8, line: 0.6 }); d.line(0, 268, 247, 268, { line: 0.5 });
    d.rect(18, 344, 30, 4, { fill: 'ink', line: 0 }).rect(199, 344, 30, 4, { fill: 'ink', line: 0 });
    d.text('FRONT', 2, -10, 7);
    /* ---- side section ---- */
    d.wall(X, 0, 277, 344, 9, 3, 0.3);
    d.rect(X + 190, -0.5, 60, 3.8, { fill: 'paper', tone: 0, line: 0 }); d.rect(X + 186, 12, 68, 3, { fill: 'ink', line: 0 });
    for (i = 0; i < 6; i++) d.rect(X + 96 + i * 12, -0.5, 6, 3.8, { fill: 'paper', tone: 0, line: 0 });
    d.rect(X + 18, 344, 30, 4, { fill: 'ink', line: 0 }).rect(X + 229, 344, 30, 4, { fill: 'ink', line: 0 });
    /* warm air rises, there is no fan */
    if (on) [150, 196, 262].forEach(function (ax, n) { d.flow([[X + ax, 300], [X + ax + 6, 200], [X + ax - 4, 120], [X + 112 + n * 12, 6]], s.t, { speed: 14, line: 0.5, dl: 3, alpha: 0.7 }); });
    /* picture tube */
    d.shape(tube, { tone: 0.08, line: 2.2 });
    d.rect(X + 196, 98.5, 40, 11, { tone: 0.6, line: 0.5 }); d.rect(X + 244, 99, 10, 10, { fill: 'ink', line: 0 });
    d.poly([[X + 166, 93], [X + 180, 93], [X + 156, 64], [X + 142, 72]], { fill: 'ink', line: 0 }); d.poly([[X + 166, 115], [X + 180, 115], [X + 156, 144], [X + 142, 136]], { fill: 'ink', line: 0 });
    if (on) d.poly([[X + 200, 104], [X + 170, 104], [X + 11.5, 46 + s.row * 116]], { open: true, stroke: 'red', line: 0.5 });
    /* analogue board at the back: flyback, power */
    d.cylV(X + 212, 150, 44, 50, { line: 0.7 }); d.text('HIGH VOLTAGE', X + 234, 208, 4.6, { align: 'center', bg: true, min: 5 });
    d.shape(function (c) { c.moveTo(X + 222, 150); c.quadraticCurveTo(X + 200, 60, X + 112, 58); }, { line: 1, stroke: on ? 'red' : 'ink' }); d.circ(X + 112, 58, 3.4, { fill: 'ink', line: 0 });
    d.cylV(X + 204, 226, 56, 62, { line: 0.7 }); d.text('POWER', X + 232, 296, 4.6, { align: 'center', bg: true, min: 5 });
    for (i = 0; i < 3; i++) d.cylV(X + 166 + i * 0, 232 + i * 22, 26, 16, { line: 0.4, r: 2 });
    /* floppy drive */
    d.rect(X + 10, 212, 146, 44, { tone: 0.5, line: 0.8 });
    d.rect(X - 0.5, 230, 4, 9, { fill: 'paper', tone: 0, line: 0 });
    var dx = X + 16 - s.dz * 62;
    d.rect(dx, 232.4, 90, 3.6, { fill: 'ink', line: 0 }); d.rect(dx + 8, 233.2, 30, 2, { fill: 'red', line: 0 });
    d.cylV(X + 50, 238, 22, 14, { line: 0.5 }); d.line(X + 61 + Math.cos(s.spin) * 10, 236.6, X + 61 - Math.cos(s.spin) * 10, 236.6, { stroke: 'paper', line: 0.9 });
    var hx = X + 78 + s.trk * 22;
    d.rect(hx, 226.5, 9, 5, { fill: 'ink', line: 0 }).rect(hx, 236.8, 9, 5, { fill: 'ink', line: 0 }); d.line(hx + 9, 240, X + 138, 240, { line: 0.6 }); d.cylH(X + 128, 232, 20, 16, { line: 0.5 });
    d.gear(X + 136, 220, 5, 8, s.dz * 9, { tone: 0.8, line: 0.5 });
    if (s.read > 0) d.flow([[hx + 4, 242], [hx + 4, 262], [X + 110, 262], [X + 110, 306]], s.t, { speed: 30, line: 0.6, dl: 2 });
    /* logic board along the bottom */
    d.rect(X + 10, 318, 252, 3.4, { fill: 'ink', line: 0 });
    d.rect(X + 78, 306, 62, 12, { fill: 'ink', line: 0 }); d.text('68000', X + 109, 312, 6.4, { align: 'center', fill: 'paper', min: 5 });
    for (i = 0; i < 8; i++) d.rect(X + 150 + i * 13, 309, 9, 9, { fill: 'ink', line: 0 });
    d.rect(X + 44, 309, 24, 9, { fill: 'ink', line: 0 }); d.text('RAM', X + 200, 302, 4.6, { align: 'center', min: 5 }).text('ROM', X + 56, 302, 4.6, { align: 'center', min: 5 });
    if (live) d.flow([[X + 109, 306], [X + 109, 284], [X + 190, 284], [X + 190, 113]], s.t, { speed: 26, line: 0.6, dl: 2 });
    /* speaker */
    d.poly([[X + 6, 280], [X + 20, 287], [X + 20, 299], [X + 6, 306]], { tone: 0.7, line: 0.5 }); d.rect(X + 20, 287, 6, 12, { fill: 'ink', line: 0 });
    d.text('SIDE SECTION', X + 2, -10, 7); d.text('FRONT \u2190', X - 6, 360, 5.5, { align: 'right', min: 5 });
    /* ---- mouse, from above, lid off ---- */
    d.wall(MX - 30, 250, 60, 96, 6, 2, 0.3);
    d.line(MX - 28, 280, MX + 28, 280, { line: 0.8 }); d.rr(MX - 22, 256, 44, 20, 2, { tone: 0.12, line: 0.6 });
    d.ball(MX, MY + 8, 12.5, { line: 0.8 });
    d.push(MX, MY + 8); d.clip(function (c) { c.arc(0, 0, 12, 0, TAU); });
    for (i = -3; i <= 3; i++) { var ox = ((s.bx * 6 + i * 8) % 28 + 42) % 28 - 14, oy = ((s.by * 6 + i * 8) % 28 + 42) % 28 - 14; d.circ(ox, oy * 0.5 + i * 2.5, 1, { fill: 'ink', line: 0 }); }
    d.pop();
    d.rect(MX - 10, MY - 8.4, 20, 3.4, { fill: 'ink', line: 0 }); d.gear(MX + 17, MY - 6.7, 6, 10, s.by * 1.2, { tone: 0.6, line: 0.5 });
    d.rect(MX - 17.4, MY - 2, 3.4, 20, { fill: 'ink', line: 0 }); d.gear(MX - 15.7, MY + 25, 6, 10, s.bx * 1.2, { tone: 0.6, line: 0.5 });
    d.shape(function (c) { c.moveTo(MX, 250); c.quadraticCurveTo(MX + 4, 200, MX - 40, 190); c.quadraticCurveTo(MX - 70, 184, X + 280, 300); }, { line: 1.2 });
    if (s.mouse && live) d.flow([[MX, 250], [MX + 1, 215], [MX - 30, 192], [X + 290, 270]], s.t, { speed: 30, line: 0.5, dl: 2 });
    d.text('MOUSE, FROM ABOVE', MX, 240, 5.5, { align: 'center', bg: true, min: 5 });
  },
  labels: [
    { x: 123, y: 58, title: 'Screen', text: 'A nine-inch black and white picture tube. Every dot is either on or off, 512 across and 342 down. The red line shows where the beam is drawing, slowed about a hundred times.', stats: [['Dots', '512 \u00d7 342'], ['Shades', '2']] },
    { x: X + 216, y: 86, title: 'Electron gun and yoke', text: 'The gun at the back of the tube fires one beam of electrons. The black coils bend it to sweep the glass line by line, sixty pictures a second.' },
    { x: X + 34, y: 220, title: 'Disk drive', text: 'A 3.5 inch drive holding 400 kilobytes on one side of a disk. It spins the disk slower when the head is near the edge, to pack more on the outer tracks.', stats: [['Disk', '3.5 in, 400 KB']] },
    { x: X + 136, y: 220, zoom: 3, title: 'Eject motor', text: 'There is no eject button. The computer decides when the disk comes out and a small motor pushes it. Use the Disk control to see it.' },
    { x: X + 109, y: 326, zoom: 2.6, title: 'Logic board', text: 'The whole computer on one small board: processor, memory, and the chips that draw the screen and run the disk and the mouse.', stats: [['Processor', '68000'], ['Memory', '128 KB']] },
    { x: X + 234, y: 172, title: 'Power and high voltage', text: 'A second board stands on edge at the side. It powers everything and makes the very high voltage the picture tube needs. That voltage lingers after switch-off, so the case was not meant to be opened at home.' },
    { x: X + 126, y: 22, title: 'No fan', text: 'Slots at the bottom and the top let warm air rise through the case by itself. The red dashes show the path. It made the machine silent.' },
    { x: MX, y: MY + 8, zoom: 3.2, title: 'Mouse', text: 'A rubber-coated ball rolls on the desk. It turns two small shafts, one for left and right, one for up and down. Slotted wheels on the shafts interrupt beams of light, and the computer counts the flickers.' }
  ],
  tour: [
    { view: [-12, -26, 712, 394], title: 'Three views', text: 'Left: the front. Middle: the case sliced from front to back. Right: the mouse with its lid off.' },
    { view: [X - 10, 20, 280, 170], title: 'The picture tube', text: 'The tube fills the top half of the case. The red beam swings down the glass as the picture is drawn.' },
    { view: [X - 70, 196, 250, 80], title: 'The disk drive', text: 'Head, spindle and eject motor. Watch the head move when the computer reads the disk.', run: function (s) { if (s.disk) { s.read = 1.6; s.trkT = Math.random(); } } },
    { view: [X, 270, 280, 80], title: 'One board', text: 'The computer itself is the thin black board along the bottom. Red dashes carry the picture up to the tube.' },
    { view: [X + 80, -20, 200, 330], title: 'Quiet by design', text: 'Power board at the back, vents at the top, a carrying handle moulded into the case. No fan anywhere.' },
    { view: [MX - 50, 180, 100, 180], title: 'The mouse', text: 'Ball, two shafts, two slotted wheels. As the ball rolls, the arrow on the screen moves.', run: function (s) { s.mouse = true; } }
  ],
  actions: [
    { label: 'Power', state: function (s) { return s.power ? 'On' : 'Off'; }, on: function (s) { return s.power; }, run: function (s) { s.power = !s.power; if (s.power) s.boot = 0; } },
    { label: 'Disk', desc: 'Eject or insert the disk', state: function (s) { return s.disk ? 'In' : 'Ejected'; }, on: function (s) { return s.disk; }, run: function (s) { s.disk = !s.disk; s.read = 0; } },
    { label: 'Read disk', state: function (s) { return s.read > 0 ? 'Reading' : ''; }, on: function (s) { return s.read > 0; }, disabled: function (s) { return !s.disk || !s.power || s.boot < 1; }, run: function (s) { s.read = 1.6; s.trkT = Math.random(); } },
    { label: 'Mouse', desc: 'Roll the mouse', state: function (s) { return s.mouse ? 'Rolling' : 'Still'; }, on: function (s) { return s.mouse; }, run: function (s) { s.mouse = !s.mouse; } }
  ]
});
})();
