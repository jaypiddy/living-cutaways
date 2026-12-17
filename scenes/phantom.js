/* 07 Phantom quadcopter. Top: plan. Bottom: side elevation, cut through the hull. Nose to the right. Millimetres. */
(function () {
var L = LC, TAU = L.TAU, A = 124, PR = 101.6, GY = 462;
/* motors: [x, y, spin direction, front?] */
var MO = [[A, -A, 1, 1], [A, A, -1, 1], [-A, A, 1, 0], [-A, -A, -1, 0]];
function rot(s, x, y) { var c = Math.cos(s.head), n = Math.sin(s.head); return [x * c - y * n, x * n + y * c]; }
L.scene({
  id: 'phantom', no: '07', title: 'Phantom drone', maker: 'DJI', model: 'Phantom', year: '2013',
  blurb: 'Four motors and no other moving parts. It steers by running some propellers faster than others. Propellers are shown slowed.',
  specs: [['Views', 'Plan and side'], ['Motor to motor', '350 mm'], ['Propellers', '4 × 203 mm'], ['Battery', '11.1 V, 2200 mAh']],
  bounds: { x: -238, y: -238, w: 476, h: 716 }, lw: 0.8, thumbT: 4,
  init: function () { return { fly: true, alt: 0, pitch: false, yaw: false, tilt: 0, head: 0, travel: 0, m: [0, 0, 0, 0], ang: [0, 1, 2, 3], batt: true, bx: 0 }; },
  update: function (s, dt) {
    s.alt = L.approach(s.alt, s.fly ? 1 : 0, s.fly ? 1.4 : 1.1, dt);
    var spin = s.fly || s.alt > 0.03, base = spin ? (s.fly && s.alt < 0.9 ? 0.66 : s.fly ? 0.56 : 0.48) : 0, air = s.alt > 0.5;
    for (var i = 0; i < 4; i++) {
      var t = base; if (base && air) { if (s.pitch) t += MO[i][3] ? -0.1 : 0.1; if (s.yaw) t += MO[i][2] > 0 ? 0.09 : -0.09; }
      s.m[i] = L.approach(s.m[i], t, 5, dt); s.ang[i] += MO[i][2] * s.m[i] * 34 * dt;
    }
    s.tilt = L.approach(s.tilt, s.pitch && air ? 0.2 : 0, 3, dt); s.travel += s.tilt * 900 * dt;
    if (s.yaw && air) s.head += dt * 0.5;
    s.bx = L.approach(s.bx, s.batt ? 0 : 1, 6, dt);
    if (!s.fly) { s.pitch = false; s.yaw = false; }
  },
  draw: function (d, s) {
    var i, mo, a;
    /* ---- plan ---- */
    d.push(0, 0, s.head);
    for (i = 0; i < 4; i++) { mo = MO[i]; d.circ(mo[0], mo[1], PR, { tone: 0.08 + 0.3 * s.m[i], line: 0.4, dash: [3, 3] }); }
    /* arms */
    for (i = 0; i < 4; i++) {
      mo = MO[i]; a = Math.atan2(mo[1], mo[0]);
      d.push(0, 0, a); d.poly([[30, -19], [168, -13], [168, 13], [30, 19]], { tone: 0.3, line: 1 });
      if (mo[3]) { d.rect(96, -15.5, 9, 31, { fill: 'red', line: 0 }); d.rect(111, -15, 9, 30, { fill: 'red', line: 0 }); }
      d.rect(56, -9, 30, 18, { fill: 'ink', line: 0 }); if (s.m[i] > 0.05) d.flow([[86, 0], [150, 0]], s.t, { speed: 30 + 90 * s.m[i], line: 1, dl: 4 });
      d.pop();
    }
    /* hull, cut open on the near side */
    d.circ(0, 0, 66, { tone: 0.3, line: 1.4 });
    d.shape(function (c) { c.moveTo(0, 0); c.arc(0, 0, 60, 0.2, Math.PI - 0.2); c.closePath(); }, { tone: 0.06, line: 0.6 });
    d.rr(-58 - s.bx * 80, -19, 78, 38, 3, { tone: 0.85, line: 0.8 }); d.text('LIPO', -19 - s.bx * 80, 0, 9, { align: 'center', bg: true });
    d.rr(-12, 16, 30, 30, 2, { fill: 'ink', line: 0 }); d.circ(36, 30, 9, { fill: 'red', line: 0 });
    d.poly([[70, 0], [56, -8], [56, 8]], { fill: 'ink', line: 0 });
    /* motors and propellers */
    for (i = 0; i < 4; i++) {
      mo = MO[i];
      d.push(mo[0], mo[1], s.ang[i]);
      d.shape(function (c) { c.moveTo(0, -5); c.quadraticCurveTo(PR * 0.5, -13, PR, -3); c.lineTo(PR, 2); c.quadraticCurveTo(PR * 0.5, 6, 0, 5); c.quadraticCurveTo(-PR * 0.5, 13, -PR, 3); c.lineTo(-PR, -2); c.quadraticCurveTo(-PR * 0.5, -6, 0, -5); c.closePath(); }, { fill: 'ink', line: 0, alpha: s.m[i] > 0.2 ? 0.7 : 1 });
      d.pop();
      d.ball(mo[0], mo[1], 15, { line: 0.9 }); d.spokes(mo[0], mo[1], 5, 12, 12, s.ang[i] * 0.2, { line: 0.6 }); d.circ(mo[0], mo[1], 4, { fill: 'ink', line: 0 });
      d.arc(mo[0], mo[1], 24, -TAU / 4, -TAU / 4 + TAU * Math.min(1, s.m[i] / 0.8), { stroke: 'red', line: 2.2 });
      d.arc(mo[0], mo[1], 40, mo[2] > 0 ? 0.3 : -0.3, mo[2] > 0 ? 1.3 : -1.3, { line: 0.8 });
    }
    d.pop();
    for (i = 0; i < 4; i++) { var p = rot(s, MO[i][0], MO[i][1] + (MO[i][1] < 0 ? -52 : 52)); d.text('M' + (i + 1) + ' ' + Math.round(s.m[i] * 950) * 10 + ' RPM', p[0], p[1], 10, { align: 'center', min: 7, bg: true }); }
    d.text('PLAN · NOSE →', -236, -230, 11);
    /* ---- side ---- */
    d.line(-238, GY, 238, GY, { line: 1.6 });
    for (i = -6; i <= 6; i++) { var tx = ((i * 44 - s.travel) % 572 + 858) % 572 - 286; if (Math.abs(tx) < 236) d.line(tx, GY, tx - 10, GY + 10, { line: 0.8 }); }
    var lift = s.alt * 78 + (s.alt > 0.9 ? Math.sin(s.t * 1.7) * 3 : 0);
    d.ell(0, GY + 4, 120 - s.alt * 50, 3.2, { tone: 0.7 - s.alt * 0.35, line: 0 });
    d.push(0, GY - lift); d.push(0, -100, s.tilt); d.push(0, 100);
    /* downwash, thrust */
    [A, -A].forEach(function (mx, n) {
      var mm = (s.m[n ? 2 : 0] + s.m[n ? 3 : 1]) / 2;
      if (mm > 0.05) { for (var k = -2; k <= 2; k++) d.flow([[mx + k * 30, -118], [mx + k * 34, -40]], s.t, { stroke: 'ink', speed: 60 + 120 * mm, line: 0.7, dl: 6, alpha: 0.45 }); d.arrow(mx, -134, mx, -134 - 28 - mm * 80, { line: 2.2, head: 12 }); }
    });
    /* legs and skids */
    d.poly([[-38, -72], [-66, -4], [-74, -4]], { open: true, line: 2.4 }); d.poly([[38, -72], [66, -4], [74, -4]], { open: true, line: 2.4 });
    d.rr(-88, -5, 176, 5, 2.5, { fill: 'ink', line: 0 }); d.rect(-60, -36, 9, 14, { fill: 'red', line: 0 });
    /* camera mount under the nose */
    d.rect(22, -70, 5, 10, { fill: 'ink', line: 0 }); d.rr(12, -60, 30, 24, 2, { tone: 0.75, line: 0.9 }); d.circ(42, -48, 6, { fill: 'ink', line: 0 });
    /* arms, motors, propellers edge on */
    d.poly([[-40, -98], [-A - 14, -104], [-A - 14, -96], [-40, -80]], { tone: 0.3, line: 1 }); d.poly([[40, -98], [A + 14, -104], [A + 14, -96], [40, -80]], { tone: 0.3, line: 1 });
    d.rect(96, -102.5, 9, 9, { fill: 'red', line: 0 }).rect(111, -103, 9, 8, { fill: 'red', line: 0 });
    [[A, 0], [-A, 2]].forEach(function (q) {
      d.cylV(q[0] - 14, -122, 28, 18, { line: 0.8 }); d.rect(q[0] - 2, -128, 4, 6, { fill: 'ink', line: 0 });
      var w = PR * Math.abs(Math.cos(s.ang[q[1]])); d.rect(q[0] - PR, -129.4, PR * 2, 1, { fill: 'ink', line: 0, alpha: s.m[q[1]] > 0.2 ? 0.35 : 0 }); d.rect(q[0] - Math.max(w, 6), -131, Math.max(w, 6) * 2, 3.4, { fill: 'ink', line: 0 });
    });
    /* hull in section */
    d.shape(function (c) { c.moveTo(-64, -84); c.quadraticCurveTo(-58, -132, 0, -134); c.quadraticCurveTo(58, -132, 64, -84); c.quadraticCurveTo(40, -68, 0, -68); c.quadraticCurveTo(-40, -68, -64, -84); c.closePath(); }, { tone: 0.12, line: 2.4 });
    d.rr(-60 - s.bx * 80, -98, 78, 22, 2, { tone: 0.85, line: 0.8 }); d.text('LIPO', -21 - s.bx * 80, -87, 8, { align: 'center', bg: true });
    d.rr(-14, -116, 34, 13, 1.5, { fill: 'ink', line: 0 }); d.rr(26, -126, 22, 7, 3, { fill: 'red', line: 0 });
    d.pop().pop().pop();
    d.text('SIDE · NOSE →', -236, 252, 11); d.text(s.alt < 0.03 ? 'ON THE GROUND' : s.pitch ? 'FLYING FORWARD' : s.yaw ? 'TURNING' : s.alt < 0.9 && s.fly ? 'CLIMBING' : s.fly ? 'HOVERING' : 'LANDING', 236, 252, 11, { align: 'right' });
  },
  labels: [
    { at: function (s) { var p = rot(s, A + 20, A - 6); return p; }, title: 'Brushless motor', text: 'The outer shell of each motor spins and carries the propeller. There are no brushes to wear out. The red arc round each motor shows how hard it is working.', stats: [['Motors', '4']] },
    { at: function (s) { return rot(s, A - 60, -A - 60); }, title: 'Propeller', text: 'Two turn clockwise and two anticlockwise, so their twisting forces cancel and the body does not spin. They screw on by hand and tighten themselves as they turn.', stats: [['Diameter', '203 mm']] },
    { at: function (s) { return rot(s, 50, -50); }, title: 'Speed controller', text: 'A small board in each arm, drawn black. It turns battery power into timed pulses for its motor and changes the speed many times a second.' },
    { at: function (s) { return rot(s, 2, 31); }, title: 'Flight controller', text: 'The black box is the brain. Motion sensors tell it which way is up hundreds of times a second, and it trims the four motors to keep the craft level.' },
    { at: function (s) { return rot(s, 36, 30); }, title: 'GPS', text: 'Shown in red. With satellite positions it can hold a spot in the wind and fly back to where it took off.' },
    { at: function (s) { return rot(s, -30 - s.bx * 80, -10); }, title: 'Battery', text: 'A lithium polymer pack that slides in from the tail. It is the heaviest single part and gives around ten minutes in the air.', stats: [['Voltage', '11.1 V'], ['Capacity', '2200 mAh']] },
    { at: function (s) { return [-56 * 1, GY - s.alt * 78 - 30]; }, title: 'Landing gear and compass', text: 'Two skids keep the camera off the ground. The compass, in red, sits on a leg, well away from the motors and their magnets.' }
  ],
  tour: [
    { view: [-238, -238, 476, 716], title: 'Plan and side', text: 'Top: the craft from above, nose to the right, with the near half of the hull cut open. Bottom: from the side, cut through the hull.', run: function (s) { s.fly = true; s.pitch = false; s.yaw = false; } },
    { view: [-240, -240, 480, 480], title: 'Four motors', text: 'Diagonal pairs spin the same way. At hover all four run at the same speed, and the red arcs are equal.', run: function (s) { s.fly = true; s.pitch = false; s.yaw = false; } },
    { view: [-238, 240, 476, 240], title: 'Flying forward', text: 'The tail motors speed up and the nose motors slow down. The craft tips nose down and part of its thrust pushes it forward.', run: function (s) { s.fly = true; s.pitch = true; s.yaw = false; } },
    { view: [-240, -240, 480, 480], title: 'Turning', text: 'One diagonal pair speeds up and the other slows. Lift stays the same, but the twisting forces no longer cancel, so the body turns.', run: function (s) { s.fly = true; s.pitch = false; s.yaw = true; } },
    { view: [-90, -90, 180, 180], title: 'Inside the hull', text: 'Battery, flight controller and GPS. Every wire runs from here out along an arm to a motor.', run: function (s) { s.pitch = false; s.yaw = false; } }
  ],
  actions: [
    { label: 'Take off / land', state: function (s) { return s.fly ? (s.alt > 0.9 ? 'Flying' : 'Climbing') : (s.alt > 0.03 ? 'Landing' : 'Landed'); }, on: function (s) { return s.fly; }, disabled: function (s) { return !s.batt || s.bx > 0.05; }, run: function (s) { s.fly = !s.fly; } },
    { label: 'Forward', desc: 'Tail motors faster, nose motors slower', state: function (s) { return s.pitch ? 'Nose down' : ''; }, on: function (s) { return s.pitch; }, disabled: function (s) { return !s.fly; }, run: function (s) { s.pitch = !s.pitch; } },
    { label: 'Turn', desc: 'One diagonal pair faster', state: function (s) { return s.yaw ? 'Yawing' : ''; }, on: function (s) { return s.yaw; }, disabled: function (s) { return !s.fly; }, run: function (s) { s.yaw = !s.yaw; } },
    { label: 'Battery', state: function (s) { return s.batt ? 'In' : 'Out'; }, on: function (s) { return s.batt; }, disabled: function (s) { return s.fly || s.alt > 0.03; }, run: function (s) { s.batt = !s.batt; } }
  ]
});
})();
