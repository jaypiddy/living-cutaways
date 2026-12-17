/* 01 Carousel slide projector, section along the optical axis. Millimetres. */
(function () {
var L = LC, TAU = L.TAU;
var GX = 150, AX = 115, PITCH = 6.3;
function advance(s, dir) { if (s.phase === 'show') { s.phase = 'lift'; s.pt = 0; s.dir = dir; } }
L.scene({
  id: 'carousel', no: '01', title: 'Carousel projector', maker: 'Kodak', model: 'Carousel', year: '1961',
  blurb: 'Gravity drops each slide into the gate. Lamp, condenser, slide and lens sit on one line.',
  specs: [['Section', 'Along the optical axis'], ['Tray', '80 slides'], ['Slide mount', '50 × 50 mm'], ['Feed', 'Gravity']],
  bounds: { x: -14, y: -8, w: 372, h: 190 }, lw: 0.6, thumbT: 1,
  init: function () { return { lamp: true, auto: true, phase: 'show', pt: 0, dir: 1, timer: 0, rot: 0, base: 0, drop: 1, fan: 0, cam: 0 }; },
  update: function (s, dt) {
    s.fan += dt * 8;
    if (s.phase === 'show') { s.timer += dt; if (s.auto && s.timer > 4) advance(s, 1); }
    else if (s.phase === 'lift') { s.pt += dt / 0.4; s.drop = 1 - L.ease(s.pt); s.cam += dt * 5; if (s.pt >= 1) { s.phase = 'turn'; s.pt = 0; s.drop = 0; } }
    else if (s.phase === 'turn') { s.pt += dt / 0.45; s.rot = s.base + s.dir * L.ease(s.pt); s.cam += dt * 5; if (s.pt >= 1) { s.base += s.dir; s.rot = s.base; s.phase = 'drop'; s.pt = 0; } }
    else if (s.phase === 'drop') { s.pt += dt / 0.32; s.drop = Math.min(1, s.pt * s.pt); if (s.pt >= 1) { s.drop = 1; s.phase = 'show'; s.timer = 0; } }
  },
  draw: function (d, s) {
    var open = s.phase === 'show', lit = s.lamp, i;
    /* table */
    d.line(-14, 172.3, 358, 172.3, { line: 1.2 });
    /* body: cut walls black */
    d.wall(0, 62, 300, 106, 5, 3, 0.2);
    /* light, a clear path through the grey interior */
    if (lit) {
      d.poly([[62, 115], [88, 94], [146, 92], [146, 138], [88, 136]], { tone: 0, line: 0 });
      if (open) d.poly([[320, 101], [358, 84], [358, 146], [320, 129]], { tone: 0.24, line: 0 });
      if (open) d.poly([[154, 92], [186, 100], [252, 113], [320, 101], [320, 129], [252, 117], [186, 130], [154, 138]], { tone: 0, line: 0 });
    }
    d.rect(18, 168, 26, 4, { fill: 'ink', line: 0 }).rect(250, 168, 26, 4, { fill: 'ink', line: 0 });
    d.rect(145, 61, 10, 5, { fill: 'paper', line: 0 });           /* slot in the roof over the gate */
    for (i = 0; i < 5; i++) d.rect(50 + i * 6, 61, 3, 5, { fill: 'paper', line: 0 }); /* roof vents */
    /* tray */
    d.rect(20, 2, 260, 58, { tone: 0.3, line: 0.8 });
    d.rect(20, 54, 260, 6, { fill: 'ink', line: 0 }); d.rect(146, 53, 8, 8, { fill: 'paper', line: 0 });
    var fr = s.rot - Math.floor(s.rot), n0 = Math.floor(s.rot);
    for (i = -20; i <= 21; i++) {
      var x = GX + (i - fr) * PITCH, idx = n0 + i; if (x < 24 || x > 276) continue;
      var atGate = Math.abs(x - GX) < 0.01 * PITCH + 0.05;
      if (atGate && s.phase !== 'turn') continue;
      d.rect(x - 0.9, 5, 1.8, 48, { tone: 0.35 + 0.5 * L.hash(idx), fill: 'ink', line: 0 });
      d.line(x + PITCH / 2, 3, x + PITCH / 2, 9, { line: 0.35 });
    }
    d.text('SLIDE ' + ((((s.base % 80) + 80) % 80) + 1) + ' / 80', 24, -3.5, 3.4);
    /* the slide on the move */
    if (s.phase !== 'turn') { var sy = 5 + s.drop * 86; d.rect(GX - 0.9, sy, 1.8, 48, { fill: 'red', line: 0 }); }
    /* gate guides and shutter */
    d.rect(143.5, 84, 2.2, 8, { fill: 'ink', line: 0 }).rect(154.3, 84, 2.2, 8, { fill: 'ink', line: 0 });
    d.rect(143.5, 139, 13, 2.4, { fill: 'ink', line: 0 });
    if (open) d.rect(159, 76, 2, 14, { fill: 'ink', line: 0 }); else d.rect(159, 92, 2, 46, { fill: 'ink', line: 0 });
    /* lamp and mirror */
    d.arc(62, 115, 19, TAU * 0.3, TAU * 0.7, { line: 2 });
    d.circ(62, 115, 12, { grad: L.rad(62, 115, 0, 12, lit ? [[0, 0], [0.5, 0.08], [1, 0.5]] : [[0, 0.5], [1, 0.8]]), line: 0.7 });
    d.poly([[58, 119], [60, 111], [62, 119], [64, 111], [66, 119]], { open: true, stroke: lit ? 'red' : 'ink', line: 0.6 });
    d.rect(55, 127, 14, 9, { tone: 0.85, fill: 'ink', line: 0 }); d.rect(58, 136, 8, 26, { tone: 0.5, line: 0.5 });
    /* condensers, heat glass */
    d.shape(function (c) { c.moveTo(86, 93); c.quadraticCurveTo(97, 115, 86, 137); c.closePath(); }, { tone: 0.6, line: 0.7 });
    d.shape(function (c) { c.moveTo(108, 93); c.quadraticCurveTo(97, 115, 108, 137); c.closePath(); }, { tone: 0.6, line: 0.7 });
    d.rect(118, 92, 2.5, 46, { tone: 0.55, line: 0.5 });
    d.rect(84, 88, 38, 3, { fill: 'ink', line: 0 }).rect(84, 139, 38, 3, { fill: 'ink', line: 0 });
    /* lens barrel */
    d.rect(170, 96, 150, 3.5, { fill: 'ink', line: 0 }).rect(170, 130.5, 150, 3.5, { fill: 'ink', line: 0 });
    [[183, 4, 14], [214, 3, 12], [246, 2.6, 9], [276, 3.4, 12], [306, 4.6, 15]].forEach(function (e) { d.ell(e[0], AX, e[1], e[2], { tone: 0.6, line: 0.7 }); });
    d.gear(205, 141, 5.5, 9, Math.sin(s.fan * 0.03) * 0.8, { tone: 0.7, line: 0.5 }); d.rect(180, 135, 110, 2, { fill: 'ink', line: 0 });
    /* fan, motor, air */
    d.circ(28, 138, 19, { tone: 0.5, line: 0.8 });
    for (i = 0; i < 9; i++) { var a = s.fan + i * TAU / 9; d.shape(function (c) { c.moveTo(28 + Math.cos(a) * 5, 138 + Math.sin(a) * 5); c.quadraticCurveTo(28 + Math.cos(a + 0.5) * 12, 138 + Math.sin(a + 0.5) * 12, 28 + Math.cos(a + 0.35) * 17, 138 + Math.sin(a + 0.35) * 17); }, { line: 1 }); }
    d.circ(28, 138, 5, { fill: 'ink', line: 0 });
    d.cylH(84, 146, 34, 17, { line: 0.6 }); d.line(47, 154, 84, 154, { line: 1 });
    d.flow([[30, 116], [40, 100], [58, 92], [62, 80], [62, 58]], s.fan * 0.05, { speed: 22, line: 0.7 });
    /* lift arm and cam */
    var tipY = 5 + s.drop * 86 + 48;
    d.line(244, 156, GX, tipY + 1.5, { line: 1.4 }); d.circ(244, 156, 3, { fill: 'ink', line: 0 });
    d.circ(228, 156, 7, { tone: 0.6, line: 0.6 }); d.circ(228 + Math.cos(s.cam) * 3.4, 156 + Math.sin(s.cam) * 3.4, 2, { fill: 'ink', line: 0 });
    /* optical axis */
    d.line(34, AX, 358, AX, { stroke: 'red', line: 0.4, dash: [5, 2, 1, 2] });
    d.text('SCREEN →', 356, 80, 3.4, { align: 'right' });
  },
  labels: [
    { x: 86, y: 28, title: 'Slide tray', text: 'A ring of 80 slots, seen here edge on. The tray turns one slot at a time. Each slide stands upright in its own slot until it is over the gate.', stats: [['Capacity', '80 slides']] },
    { at: function (s) { return [GX, 100 + 0 * s.drop]; }, title: 'Gate', text: 'The slide falls through a slot in the roof and stops in the light. Nothing pushes it down. Its own weight does the work. To change slides, a lift arm pushes it back up into the tray.', stats: [['Feed', 'Gravity']] },
    { x: 62, y: 100, title: 'Lamp and mirror', text: 'A small, very hot filament lamp. The curved mirror behind it sends the light that would be wasted back toward the slide.' },
    { x: 97, y: 115, title: 'Condenser lenses', text: 'Two thick lenses gather the light and spread it evenly across the slide. The plate after them is heat-absorbing glass that stops the film from cooking.' },
    { x: 246, y: 104, title: 'Projection lens', text: 'A stack of glass elements turns the small lit slide into a sharp picture on a far screen. The picture is upside down in the lens, so slides are loaded upside down.' },
    { x: 28, y: 138, title: 'Fan', text: 'The lamp turns most of its power into heat. The fan pulls air across the lamp and the slide and pushes it out through the roof.' },
    { x: 236, y: 156, title: 'Lift arm and cam', text: 'A motor turns a cam once per change. The cam closes the shutter, raises the lift arm, steps the tray one slot and lets the next slide fall.', stats: [['Cycle', 'About 1 second']] }
  ],
  tour: [
    { view: [-14, -8, 372, 190], title: 'One straight line', text: 'Everything that matters sits on the red line: lamp, condensers, slide, lens. The tray rides on top and feeds slides down into that line.' },
    { view: [100, -6, 110, 160], title: 'The drop', text: 'Watch the red slide. The arm lifts it into the tray, the tray steps one slot, and the next slide falls into the gate by its own weight.', run: function (s) { advance(s, 1); } },
    { view: [10, 70, 130, 100], title: 'Light and heat', text: 'The lamp is tiny and fierce. Mirror and condensers collect its light. The fan carries the heat up and out before it can warp a slide.' },
    { view: [150, 80, 210, 80], title: 'The lens', text: 'Light crosses over inside the barrel and leaves as a widening cone. Turning the focus gear slides the barrel a few millimetres in or out.' }
  ],
  actions: [
    { label: 'Forward', desc: 'Change to the next slide', state: function (s) { return s.phase === 'show' ? 'Ready' : s.phase; }, run: function (s) { advance(s, 1); } },
    { label: 'Reverse', desc: 'Go back one slide', state: function (s) { return s.phase === 'show' ? 'Ready' : s.phase; }, run: function (s) { advance(s, -1); } },
    { label: 'Lamp', state: function (s) { return s.lamp ? 'On' : 'Off'; }, on: function (s) { return s.lamp; }, run: function (s) { s.lamp = !s.lamp; } },
    { label: 'Timer', desc: 'Change slides every 4 seconds', state: function (s) { return s.auto ? 'Every 4 s' : 'Off'; }, on: function (s) { return s.auto; }, run: function (s) { s.auto = !s.auto; s.timer = 0; } }
  ]
});
})();
