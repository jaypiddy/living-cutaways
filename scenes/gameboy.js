/* 05 Game Boy handheld. Left: front, shell cut away. Right: side section. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, SH = ['#D8D6C8', '#9C9A8C', '#55544C', '#141412'];
function resetBricks(s) { s.br = []; for (var i = 0; i < 30; i++) s.br.push(1); }
function serve(s) { s.bx = 80; s.by = 100; s.vx = 46 * (Math.random() < 0.5 ? -1 : 1); s.vy = -62; }
function game(s, dt) {
  s.bx += s.vx * dt; s.by += s.vy * dt;
  if (s.bx < 3) { s.bx = 3; s.vx = Math.abs(s.vx); s.snd = 0.5; } if (s.bx > 157) { s.bx = 157; s.vx = -Math.abs(s.vx); s.snd = 0.5; }
  if (s.by < 12) { s.by = 12; s.vy = Math.abs(s.vy); s.snd = 0.5; }
  s.pad = L.approach(s.pad, L.clamp(s.bx, 14, 146), 9, dt);
  if (s.vy > 0 && s.by > 128 && s.by < 134 && Math.abs(s.bx - s.pad) < 15) { s.vy = -Math.abs(s.vy); s.vx += (s.bx - s.pad) * 2.2; s.snd = 1; s.sig = 0.3; }
  s.vx = L.clamp(s.vx, -120, 120); s.vy = L.clamp(s.vy, -150, 150);
  if (s.by > 150) serve(s);
  if (s.by > 18 && s.by < 48) { var c = Math.floor(s.bx / 16), r = Math.floor((s.by - 18) / 10), k = r * 10 + c; if (c >= 0 && c < 10 && r >= 0 && r < 3 && s.br[k]) { s.br[k] = 0; s.vy = -s.vy; s.snd = 1; s.score++; if (s.br.indexOf(1) < 0) resetBricks(s); } }
}
function paint(s) {
  var c = s.x; c.fillStyle = SH[0]; c.fillRect(0, 0, 160, 144);
  if (!s.power || !s.cart) { if (s.power) { c.fillStyle = SH[1]; for (var y = 0; y < 144; y += 4) c.fillRect(0, y, 160, 1); } return; }
  if (s.boot < 1) { c.fillStyle = SH[3]; c.fillRect(40, Math.round(s.boot * 64), 80, 10); c.fillStyle = SH[0]; c.fillRect(44, Math.round(s.boot * 64) + 3, 72, 4); return; }
  c.fillStyle = SH[3]; c.fillRect(0, 0, 160, 9); c.fillStyle = SH[0]; for (var i = 0; i < Math.min(s.score, 30); i++) c.fillRect(4 + i * 5, 3, 3, 3);
  for (var k = 0; k < 30; k++) if (s.br[k]) { c.fillStyle = SH[1 + Math.floor(k / 10)]; c.fillRect((k % 10) * 16 + 1, 18 + Math.floor(k / 10) * 10 + 1, 14, 8); }
  c.fillStyle = SH[3]; c.fillRect(Math.round(s.pad) - 14, 132, 28, 5); c.fillRect(Math.round(s.bx) - 2, Math.round(s.by) - 2, 5, 5);
  c.fillStyle = SH[2]; c.fillRect(0, 142, 160, 2);
}
L.scene({
  id: 'gameboy', no: '05', title: 'Game Boy', maker: 'Nintendo', model: 'DMG-01', year: '1989',
  blurb: 'Four AA cells, one small processor and a grey screen with no backlight. The game shown is an invented one.',
  specs: [['Views', 'Front and side section'], ['Size', '90 × 148 × 32 mm'], ['Screen', '160 × 144, 4 greys'], ['Power', '4 × AA']],
  bounds: { x: -10, y: -16, w: 176, h: 178 }, lw: 0.35, thumbT: 3,
  init: function () {
    var cv = document.createElement('canvas'); cv.width = 160; cv.height = 144;
    var s = { power: true, cart: true, ej: 0, boot: 1, pad: 80, snd: 0, sig: 0, vol: 2, a: 0, score: 0, cv: cv, x: cv.getContext('2d') };
    resetBricks(s); serve(s); return s;
  },
  update: function (s, dt) {
    s.ej = L.approach(s.ej, s.cart ? 0 : 1, 7, dt); s.a = Math.max(0, s.a - dt * 3); s.snd = Math.max(0, s.snd - dt * 4); s.sig = Math.max(0, s.sig - dt);
    if (s.power && s.cart) { if (s.boot < 1) s.boot = Math.min(1, s.boot + dt * 0.8); else game(s, dt); }
  },
  draw: function (d, s) {
    var i, on = s.power && s.cart, press = s.a > 0;
    paint(s);
    /* ---- front ---- */
    d.wall(0, 0, 90, 148, 4, 1.8, 0.3);
    d.rr(7, 9, 76, 60, 2.5, { tone: 0.9, line: 0.5 });
    d.img(s.cv, 21.5, 16, 47, 42.3); d.rect(21.5, 16, 47, 42.3, { line: 0.4 });
    d.circ(12.5, 30, 1.4, { fill: s.power ? 'red' : 'ink', line: 0 }); d.text('BATTERY', 9, 34, 1.6);
    /* board and chips, seen through the cut shell */
    d.rect(6, 72, 78, 14, { tone: 0.55, line: 0.35 });
    d.rect(36, 73.5, 15, 11, { fill: 'ink', line: 0 }); d.text('CPU', 43.5, 79, 2.6, { align: 'center', fill: 'paper' });
    d.rect(56, 74.5, 11, 7, { fill: 'ink', line: 0 }); d.rect(70, 74.5, 11, 7, { fill: 'ink', line: 0 }); d.text('RAM', 61.5, 78, 2, { align: 'center', fill: 'paper' }); d.text('RAM', 75.5, 78, 2, { align: 'center', fill: 'paper' });
    d.rr(14, 75, 9, 4.5, 2, { tone: 0.15, line: 0.4 }); d.text('4.19 MHZ', 9, 83, 1.7);
    /* controls */
    d.rr(13, 95, 20, 7, 1, { tone: 0.85, line: 0.4 }); d.rr(19.5, 88.5, 7, 20, 1, { tone: 0.85, line: 0.4 });
    d.circ(75, 93, 5.5, { tone: 0.8, fill: press ? 'red' : null, line: 0.5 }); d.circ(61, 99.5, 5.5, { tone: 0.8, line: 0.5 });
    d.text('A', 75, 102.5, 3, { align: 'center' }).text('B', 61, 109, 3, { align: 'center' });
    d.push(38, 121, -0.45); d.rr(-5, -1.6, 10, 3.2, 1.6, { tone: 0.75, line: 0.35 }); d.pop();
    d.push(51, 121, -0.45); d.rr(-5, -1.6, 10, 3.2, 1.6, { tone: 0.75, line: 0.35 }); d.pop();
    for (i = 0; i < 6; i++) d.line(63 + i * 3.4, 141, 70 + i * 3.4, 128, { line: 1 });
    /* signals */
    if (on) d.flow([[43.5, 73.5], [43.5, 58.3]], s.t, { speed: 12, line: 0.5, dl: 1.2 });
    if (s.sig > 0 || press) d.flow([[75, 93], [75, 88], [51, 88], [51, 84.5]], s.t, { speed: 30, line: 0.5, dl: 1.2 });
    if (on && s.snd > 0.05 && s.vol) d.flow([[47, 84.5], [47, 114], [72, 114], [72, 128]], s.t, { speed: 30, line: 0.5, dl: 1.2 });
    d.text('FRONT', 0, -6, 3.2);
    /* ---- side section, front of the case on the left ---- */
    var X = 122;
    d.wall(X, 0, 32, 148, 3.5, 1.7, 0.3);
    d.rect(X + 17, -0.2, 11, 2.2, { fill: 'paper', tone: 0, line: 0 });
    d.rect(X + 2.4, 16, 1.2, 42.3, { tone: 0.3, line: 0.3 }); d.rect(X + 3.8, 14, 2.6, 46, { tone: 0.75, line: 0.3 });
    d.rect(X + 8, 8, 1.5, 132, { fill: 'ink', line: 0 });
    d.rect(X + 9.5, 73.5, 2.4, 11, { tone: 0.9, line: 0.3 });
    /* A key, rubber dome */
    var pz = press ? 1.3 : 0;
    d.rect(X - 1.6 + pz, 90, 5, 6, { fill: press ? 'red' : 'ink', line: 0 });
    d.shape(function (c) { c.moveTo(X + 3.4 + pz, 89); c.quadraticCurveTo(X + 8 , 93, X + 3.4 + pz, 97); }, { line: 0.6, stroke: press ? 'red' : 'ink' });
    d.rect(X - 1.2, 96.5, 4.4, 9, { fill: 'ink', line: 0 });
    /* cartridge */
    var cy = 2.5 - s.ej * 36;
    d.rr(X + 18, cy, 9, 65, 1, { tone: 0.45, line: 0.5 }); d.rect(X + 20.5, cy + 22, 4, 30, { fill: 'ink', line: 0 });
    d.rect(X + 21, cy + 62, 3, 5.5, { fill: 'ink', line: 0 });
    d.rect(X + 16.5, 66, 12, 5, { tone: 0.9, line: 0.4 }); d.rect(X + 9.5, 67.5, 7, 1.6, { fill: 'ink', line: 0 });
    /* battery, one of four */
    d.cylV(X + 15.5, 91, 13.5, 50, { line: 0.4, r: 2 }); d.rect(X + 20.2, 89.4, 4, 1.8, { fill: 'ink', line: 0 }); d.text('× 4', X + 34, 116, 3);
    /* speaker */
    d.poly([[X + 2.2, 127], [X + 6.5, 131], [X + 6.5, 137], [X + 2.2, 141]], { tone: 0.7, line: 0.4 }); d.rect(X + 6.5, 131, 2, 6, { fill: 'ink', line: 0 });
    if (on && s.snd > 0.05 && s.vol) for (i = 0; i < 3; i++) d.arc(X + 1, 134, 5 + i * 4 + (1 - s.snd) * 5, TAU * 0.38, TAU * 0.62, { stroke: 'red', line: 0.5 * s.vol, alpha: s.snd });
    d.text('SIDE', X, -6, 3.2).text('FRONT ←', X - 3, 152, 2.4, { align: 'right' });
  },
  labels: [
    { x: 45, y: 24, title: 'Screen', text: 'A liquid crystal panel, 160 dots wide and 144 high. Each dot can be one of four greys. It makes no light of its own and uses very little power.', stats: [['Dots', '160 × 144'], ['Shades', '4']] },
    { x: 43.5, y: 79, zoom: 3.5, title: 'Processor', text: 'One 8-bit chip runs the game, reads the buttons, draws the screen and makes the sound. A quartz crystal beside it sets the beat.', stats: [['Clock', '4.19 MHz']] },
    { x: 75, y: 93, zoom: 3.5, title: 'A button', text: 'Under each key is a rubber dome with a carbon pad. Press and the pad bridges two tracks on the board. The side view shows the dome squash.' },
    { at: function (s) { return [144.5, 20 - s.ej * 36]; }, title: 'Cartridge', text: 'The game lives on a chip inside the cartridge. It plugs into a row of contacts at the back of the case. No cartridge, no game.' },
    { x: 144.2, y: 128, title: 'Batteries', text: 'Four AA cells stand in the back of the case behind the controls. The side view shows one of them.', stats: [['Cells', '4 × AA']] },
    { x: 126, y: 134, zoom: 3.5, title: 'Speaker', text: 'One small speaker behind the slots at the bottom right. Red arcs appear when the game makes a sound.' },
    { x: 130.7, y: 44, title: 'Circuit board', text: 'A single board carries the screen in front and the chips behind. The cartridge contacts hang off the back.' }
  ],
  tour: [
    { view: [-10, -16, 176, 178], title: 'Front and side', text: 'Left: the front with the shell cut open below the screen. Right: a slice through the case from front to back.' },
    { view: [4, 6, 82, 84], title: 'Screen and brain', text: 'The processor sits just under the screen. The red dashes are picture data on the way up.' },
    { view: [52, 80, 100, 40], title: 'Pressing A', text: 'The key squashes its rubber dome and closes a contact. A signal runs to the processor.', run: function (s) { s.a = 1; } },
    { view: [116, -40, 50, 120], title: 'The cartridge', text: 'It slides in from the top and seats on the contacts. Use the Cartridge control to pull it out.' },
    { view: [112, 80, 56, 76], title: 'Power and sound', text: 'Batteries at the back, speaker at the front. Together they take up the whole lower half.' }
  ],
  actions: [
    { label: 'Power', state: function (s) { return s.power ? 'On' : 'Off'; }, on: function (s) { return s.power; }, run: function (s) { s.power = !s.power; if (s.power) { s.boot = 0; s.score = 0; resetBricks(s); serve(s); } } },
    { label: 'Press A', desc: 'Speed up the ball', state: function (s) { return s.a > 0 ? 'Pressed' : ''; }, run: function (s) { s.a = 1; s.sig = 0.5; if (s.power && s.cart) { s.vy *= 1.15; s.vx *= 1.15; s.snd = 1; } } },
    { label: 'Cartridge', state: function (s) { return s.cart ? 'In' : 'Out'; }, on: function (s) { return s.cart; }, run: function (s) { s.cart = !s.cart; if (s.cart) { s.boot = 0; s.score = 0; resetBricks(s); serve(s); } } },
    { label: 'Volume', state: function (s) { return ['Mute', 'Low', 'High'][s.vol]; }, run: function (s) { s.vol = (s.vol + 1) % 3; } }
  ]
});
})();
