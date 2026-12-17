/* CDP-101 compact disc player. Top: plan, lid off, front at the bottom. Below: side section, front on the left. Right: the disc surface enlarged. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, CX = 110, CY = 205, Y0 = 442, SX = 120, R0 = 25, R1 = 58, TRAVEL = 128, TRACKS = 12;
function rad(s) { return R0 + s.sled * (R1 - R0); }
function rpm(s) { return 1.3 / (TAU * rad(s) / 1000) * 60; }          /* constant 1.3 m/s under the laser */
function toggleTray(s) { s.open = !s.open; if (s.open) s.play = false; else s.wait = 1.2; }
function skip(s, dir) { if (s.open) return; var k = Math.floor(s.p * TRACKS + 0.001) + dir; s.p = L.clamp(k, 0, TRACKS - 1) / TRACKS; }
L.scene({
  id: 'cdp101', title: 'CDP-101 CD player', maker: 'Sony', model: 'CDP-101', year: '1982',
  blurb: 'The first compact disc player. Nothing touches the music: a laser reads it from below while the disc spins. The spin is shown slowed 20 times.',
  specs: [['Views', 'Plan, side section, disc surface'], ['Size', '355 \u00d7 105 \u00d7 325 mm'], ['Disc', '120 mm, 1.2 mm thick'], ['Disc speed', '500 to 200 rpm'], ['Sound', '16 bit, 44.1 kHz']],
  bounds: { x: -14, y: -28, w: 606, h: 592 }, lw: 0.6, thumbT: 4,
  init: function () { return { open: false, tray: 0, play: true, wait: 0, p: 0.3, sled: 0.3, ang: 0, w: 0, clamp: 0, scroll: 0 }; },
  update: function (s, dt) {
    s.tray = L.clamp(s.tray + (s.open ? 1 : -1) * dt / 0.9, 0, 1);
    var seated = s.tray <= 0;
    if (s.wait > 0 && seated) { s.wait -= dt; if (s.wait <= 0) { s.play = true; s.p = 0; } }
    s.clamp = L.approach(s.clamp, seated ? 1 : 0, 8, dt);
    var spin = s.play && seated;
    s.w = L.approach(s.w, spin ? rpm(s) / 60 : 0, 3, dt); s.ang += s.w * TAU * dt / 20;
    if (spin) { s.p += dt / 70; s.scroll += dt * 30; if (s.p >= 1) { s.p = 1; s.play = false; } }
    s.sled = L.approach(s.sled, seated ? s.p : 0, 5, dt);
  },
  draw: function (d, s) {
    var i, r = rad(s), ty = L.ease(s.tray) * TRAVEL, seated = s.tray <= 0, reading = s.play && seated && s.w > 1, dy = CY + ty;
    var track = Math.min(TRACKS, Math.floor(s.p * TRACKS + 0.001) + 1), secs = Math.floor(s.p * 60 * 60);

    /* ---- plan ---- */
    d.wall(0, 0, 355, 325, 4, 3, 0.3);
    d.rect(40, 322, 140, 3.6, { fill: 'paper', tone: 0.3, line: 0 });                    /* tray opening in the front panel */
    /* boards, DAC, transformer, output sockets at the back */
    d.rect(196, 18, 144, 176, { tone: 0.5, line: 0.6 });
    for (i = 0; i < 12; i++) d.rect(206 + (i % 3) * 44, 30 + Math.floor(i / 3) * 40, 30, 12, { fill: 'ink', line: 0 });
    d.rect(250, 150, 40, 22, { fill: 'ink', line: 0 }); d.text('DAC', 270, 161, 8, { align: 'center', fill: 'paper' });
    d.cylV(214, 214, 66, 70, { line: 0.7 }); d.text('MAINS', 247, 249, 7, { align: 'center', bg: true });
    d.rect(300, -3, 9, 7, { fill: 'ink', line: 0 }).rect(316, -3, 9, 7, { fill: 'ink', line: 0 }); d.text('L  R', 312, -10, 6, { align: 'center' });
    /* fixed mechanism: rail toward the back, sled, sled motor */
    d.rect(CX - 14, CY - 78, 2, 62, { fill: 'ink', line: 0 }).rect(CX + 12, CY - 78, 2, 62, { fill: 'ink', line: 0 });
    d.cylH(CX - 12, CY - 96, 24, 16, { line: 0.5 });
    d.rect(CX - 11, CY - r - 9, 22, 18, { tone: 0.8, line: 0.6 }); d.circ(CX, CY - r, 3.4, { tone: 0.1, line: 0.5 });
    if (seated) d.circ(CX, CY - r, 1.5, { fill: reading ? 'red' : 'ink', line: 0 });
    d.circ(CX, CY, 9, { tone: 0.7, line: 0.6 });
    /* tray and disc, which travel together */
    d.shape(function (c) { c.rect(40, 135 + ty, 140, 140); c.moveTo(CX + 14, dy - 80); c.rect(CX - 14, dy - 80, 28, 94); }, { tone: 0.12, line: 1, rule: 'evenodd' });
    d.push(); d.clip(function (c) { c.moveTo(CX, dy); c.arc(CX, dy, 62, -TAU / 4 + 0.42, -TAU / 4 - 0.42 + TAU); c.closePath(); });
    d.circ(CX, dy, 60, { grad: L.rad(CX - 20, dy - 20, 0, 90, [[0, 0.1], [0.5, 0.5], [1, 0.2]]), line: 0.9 });
    d.circ(CX, dy, 58, { line: 0.3 }).circ(CX, dy, 23, { tone: 0.05, line: 0.4 });
    d.push(CX, dy, s.ang); d.rect(30, -1.2, 24, 2.4, { fill: 'ink', line: 0 }); d.rect(-52, -0.8, 14, 1.6, { fill: 'ink', line: 0, alpha: 0.6 }); d.pop();
    d.circ(CX, dy, 7.5, { fill: 'paper', stroke: 'ink', line: 0.6 });
    d.pop();
    d.line(CX, dy, CX + Math.sin(0.42) * 60, dy - Math.cos(0.42) * 60, { line: 0.8 }).line(CX, dy, CX - Math.sin(0.42) * 60, dy - Math.cos(0.42) * 60, { line: 0.8 });
    /* signal: pickup to the converter to the sockets */
    if (reading) { d.flow([[CX + 11, CY - r], [150, CY - r], [150, 161], [250, 161]], s.t, { speed: 40, line: 0.7 }); d.flow([[290, 161], [312, 161], [312, 4]], s.t, { speed: 40, line: 0.7 }); }
    d.text('PLAN', 2, -12, 7); d.text('FRONT \u2193', 353, 336, 5.5, { align: 'right' });
    d.text(!seated ? (s.open ? 'TRAY OPEN' : 'LOADING') : s.play ? 'TRACK ' + (track < 10 ? '0' : '') + track + ' \u00b7 ' + Math.floor(secs / 60) + ':' + (secs % 60 < 10 ? '0' : '') + (secs % 60) + ' \u00b7 ' + Math.round(s.w * 60) + ' RPM' : 'STOPPED', 284, -12, 7, { align: 'right' });

    /* ---- side section ---- */
    var dx = SX - ty, sy = Y0 + 38;
    d.wall(0, Y0, 325, 105, 3, 3, 0.3);
    d.rect(-0.5, Y0 + 30, 4, 20, { fill: 'paper', tone: 0.3, line: 0 });
    d.rect(22, Y0 + 105, 30, 6, { fill: 'ink', line: 0 }).rect(273, Y0 + 105, 30, 6, { fill: 'ink', line: 0 });
    d.line(-14, Y0 + 111.6, 420, Y0 + 111.6, { line: 1.2 });
    /* spindle motor, sled on its rail, sled motor and screw */
    d.cylV(SX - 11, Y0 + 54, 22, 30, { line: 0.6 }); d.rect(SX - 1.5, Y0 + 42, 3, 12, { fill: 'ink', line: 0 }); d.rect(SX - 8, Y0 + 40.6, 16, 2.4, { fill: 'ink', line: 0 });
    d.line(SX + 14, Y0 + 74, SX + 84, Y0 + 74, { line: 1.2 }); d.line(SX + 14, Y0 + 66, SX + 84, Y0 + 66, { line: 0.5, dash: [1.5, 1.5], off: -s.sled * 60 });
    d.cylH(SX + 84, Y0 + 60, 24, 16, { line: 0.5 });
    d.rect(SX + r - 10, Y0 + 50, 20, 26, { tone: 0.8, line: 0.6 }); d.ell(SX + r, Y0 + 49, 4.5, 1.8, { tone: 0.2, line: 0.5 });
    if (seated) d.poly([[SX + r - 3.4, Y0 + 47.6], [SX + r + 3.4, Y0 + 47.6], [SX + r, sy + 1.4]], { fill: reading ? 'red' : 'ink', alpha: reading ? 0.9 : 0.25, line: 0 });
    /* tray, disc, clamp */
    d.rect(dx - 70, Y0 + 41, 16, 5, { tone: 0.6, line: 0.5 }).rect(dx + 54, Y0 + 41, 16, 5, { tone: 0.6, line: 0.5 });
    d.rect(dx - 60, sy, 51, 1.6, { fill: 'ink', line: 0 }).rect(dx + 9, sy, 51, 1.6, { fill: 'ink', line: 0 });
    var cl = (1 - s.clamp) * 12;
    d.rect(SX - 9, Y0 + 31 - cl, 18, 5, { tone: 0.85, line: 0.5 }); d.line(SX, Y0 + 31 - cl, SX + 40, Y0 + 14, { line: 1.2 }); d.circ(SX + 40, Y0 + 14, 2.4, { fill: 'ink', line: 0 });
    /* boards and sockets at the back */
    d.rect(214, Y0 + 82, 100, 2.4, { fill: 'ink', line: 0 }); for (i = 0; i < 6; i++) d.rect(220 + i * 15, Y0 + 72 - (i % 2) * 4, 10, 10 + (i % 2) * 4, { tone: 0.75, line: 0.4 });
    d.rect(250, Y0 + 20, 50, 2.4, { fill: 'ink', line: 0 }); d.rect(262, Y0 + 22.4, 22, 9, { fill: 'ink', line: 0 });
    d.rect(322, Y0 + 50, 8, 6, { fill: 'ink', line: 0 });
    if (reading) d.flow([[SX + r + 10, Y0 + 62], [SX + r + 24, Y0 + 62], [230, Y0 + 62], [273, Y0 + 31], [322, Y0 + 53]], s.t, { speed: 40, line: 0.7 });
    d.text('SIDE SECTION', 2, Y0 - 10, 7); d.text('FRONT \u2190', -4, Y0 + 122, 5.5, { align: 'right', min: 5 });

    /* ---- the disc surface, hugely enlarged ---- */
    var bx = 392, by = 40, bw = 196, bh = 96, off = s.scroll % 14;
    d.text('ON THE DISC \u00b7 20,000 : 1', bx, by - 12, 7);
    d.rect(bx, by, bw, bh, { tone: 0.85, fill: 'ink', line: 0 });
    d.push(); d.clip(function (c) { c.rect(bx, by, bw, bh); });
    for (var tr = 0; tr < 5; tr++) {
      var ty2 = by + 12 + tr * 18, base = Math.floor(s.scroll / 14) * 14 + tr * 1000;
      for (var n = -1; n < 16; n++) { var len = 4 + 8 * L.hash(Math.floor(base / 14) + n); d.rr(bx + n * 14 - off, ty2 - 3, len, 6, 3, { fill: 'paper', line: 0, alpha: tr === 2 ? 1 : 0.55 }); }
    }
    d.circ(bx + bw / 2, by + 48, 8, { stroke: 'red', line: 1.2 }); d.circ(bx + bw / 2, by + 48, 2, { fill: reading ? 'red' : 'paper', line: 0 });
    d.pop();
    /* what the pickup sees: bright or dark, turned into ones and zeros */
    var wy = by + bh + 26, pts = [], last = null;
    var k0 = Math.floor(s.scroll / 14) + 142;
    for (var x = 0; x <= bw; x += 1) { var nn = Math.floor((x + off) / 14), hi = (x + off - nn * 14) < 4 + 8 * L.hash(k0 + nn), yy = hi ? wy - 9 : wy + 9; if (last !== null && last !== yy) pts.push([bx + x, last]); pts.push([bx + x, yy]); last = yy; }
    if (reading) d.poly(pts, { open: true, stroke: 'red', line: 0.8 }); else d.line(bx, wy + 9, bx + bw, wy + 9, { line: 0.6 });
    d.text('SIGNAL FROM THE PICKUP', bx, wy + 22, 5, { min: 5 });
    d.text('PITS 0.5 \u00b5M WIDE \u00b7 TRACKS 1.6 \u00b5M APART', bx, wy + 32, 5, { min: 5 });
  },
  labels: [
    { at: function (s) { return [CX - 36, CY + 30 + L.ease(s.tray) * TRAVEL]; }, title: 'Compact disc', text: 'A 120 mm disc of clear plastic with a thin mirror layer inside. The music is a spiral of tiny pits pressed into that layer, read from the centre outward. A wedge is cut away here to show the pickup beneath.', stats: [['Diameter', '120 mm'], ['Thickness', '1.2 mm']] },
    { at: function (s) { return [58, 262 + L.ease(s.tray) * TRAVEL]; }, title: 'Tray', text: 'A motor-driven drawer carries the disc in and out through the front panel. Earlier prototypes stood the disc upright behind a window. This machine laid it flat.' },
    { at: function (s) { return [SX + rad(s), Y0 + 64]; }, zoom: 3, title: 'Laser pickup', text: 'A small laser shines up through a lens and focuses on the mirror layer. A pit scatters the light, flat mirror sends it straight back, and a sensor reads the difference. The light is infrared; it is drawn red here so you can see it.', stats: [['Laser', '780 nm, infrared']] },
    { x: SX, y: Y0 + 70, zoom: 3, title: 'Spindle motor', text: 'Spins the disc, and keeps changing its speed. The track must pass the laser at a steady 1.3 metres a second, so the disc turns fast when reading near the centre and slows as the pickup moves out.', stats: [['Inner tracks', '500 rpm'], ['Outer tracks', '200 rpm']] },
    { x: SX + 96, y: Y0 + 68, zoom: 3, title: 'Sled motor', text: 'A second motor moves the pickup along a rail from the centre of the disc to the edge. Skipping to another track is just this motor running fast.' },
    { x: 270, y: 161, title: 'Converter', text: 'The pickup delivers a stream of ones and zeros. This chip turns each 16-bit number back into a voltage, 44,100 times a second for each channel, and the result goes out of the sockets at the back as ordinary sound.', stats: [['Sample size', '16 bit'], ['Rate', '44.1 kHz']] },
    { x: 490, y: 88, title: 'Pits', text: 'The track seen from below, enlarged about twenty thousand times. The red ring is the laser spot. Each edge of a pit flips the signal, and the pattern of flips is the music.', stats: [['Track spacing', '1.6 \u00b5m']] }
  ],
  tour: [
    { view: [-14, -28, 606, 592], title: 'Light instead of a needle', text: 'Top: the player from above with the lid off. Below: sliced from front to back. Right: the disc surface, hugely enlarged.', run: function (s) { if (s.open) toggleTray(s); else s.play = true; } },
    { view: [-10, 110, 240, 310], title: 'Loading', text: 'The tray slides out through the front, takes the disc, and carries it back over the spindle.', run: function (s) { if (!s.open) toggleTray(s); } },
    { view: [60, Y0 + 4, 200, 100], title: 'Clamp, spin, focus', text: 'A clamp presses the disc onto the spindle. The motor spins it, and the lens focuses the laser on the mirror layer from below.', run: function (s) { if (s.open) toggleTray(s); } },
    { view: [380, 14, 220, 190], title: 'Reading pits', text: 'Pits stream past the laser spot. The square red line is what the sensor sees, already a string of ones and zeros.', run: function (s) { if (s.open) toggleTray(s); else s.play = true; } },
    { view: [40, 100, 160, 130], title: 'Next track', text: 'Watch the pickup jump outward. The speed shown at the top drops, because the outer tracks are longer.', run: function (s) { if (s.open) toggleTray(s); else { s.play = true; skip(s, 3); } } },
    { view: [140, -20, 220, 220], title: 'Numbers into sound', text: 'The red dashes run from the pickup to the converter and out to the amplifier.', run: function (s) { if (!s.open) s.play = true; } }
  ],
  actions: [
    { label: 'Play / stop', state: function (s) { return s.open ? '' : s.play ? 'Playing' : 'Stopped'; }, on: function (s) { return s.play && !s.open; }, disabled: function (s) { return s.open || s.tray > 0; }, run: function (s) { s.play = !s.play; if (s.play && s.p >= 1) s.p = 0; } },
    { label: 'Open / close', desc: 'Slide the tray out or in', state: function (s) { return s.open ? 'Open' : s.tray > 0 ? 'Loading' : 'Closed'; }, on: function (s) { return s.open; }, run: toggleTray },
    { label: 'Next track', state: function (s) { return 'Track ' + Math.min(TRACKS, Math.floor(s.p * TRACKS + 0.001) + 1); }, disabled: function (s) { return s.open || s.tray > 0; }, run: function (s) { skip(s, 1); } },
    { label: 'Previous track', state: function () { return ''; }, disabled: function (s) { return s.open || s.tray > 0; }, run: function (s) { skip(s, -1); } }
  ]
});
})();
