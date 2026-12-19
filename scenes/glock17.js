/* Glock 17, sliced lengthways, muzzle to the left. One view. Millimetres. Outside sizes are true; the inside is simplified to show the cycle. */
(function () {
var L = LC, T = 42, AX = 0.42, P = 4.85;
/* closed outline through points [x, y, corner radius] */
function rp(c, p) { var n = p.length, i, a = p[n - 1], b = p[0]; c.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; c.arcTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] || 0); } c.closePath(); }
function zig(d, x0, x1, y0, y1, n, o) { var p = [], i; for (i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, i % 2 ? y1 : y0]); d.poly(p, o); }
function round(d, x, y, r, live, tone) { d.push(x, y, r); d.rr(-4.5, -4.7, 19, 9.4, 1, { tone: tone == null ? 0.3 : tone, line: 0.3 }); d.rect(13.3, -4.7, 1.2, 9.4, { fill: 'ink', line: 0 }); if (live) d.shape(function (c) { c.moveTo(-4.5, -4.3); c.lineTo(-9, -3.8); c.quadraticCurveTo(-15, 0, -9, 3.8); c.lineTo(-4.5, 4.3); c.closePath(); }, { fill: 'ink', line: 0 }); d.pop(); }
function go(s, ph) { s.ph = ph; s.pt = 0; }
function pull(s) { if (s.ph === 'idle' && s.me <= 0) go(s, 'pull'); }
function rack(s) { if (s.ph === 'locked') { if (s.mag > 0 && s.me <= 0) { s.feed = true; s.mag--; go(s, 'fwd'); } } else if (s.ph === 'idle') { s.live = s.ch; s.spent = false; s.ch = false; s.ej = false; s.fired = false; go(s, 'back'); } }
function magBtn(s) { if (s.out) { s.out = false; s.refill = true; } else if (s.ph === 'idle' || s.ph === 'locked') s.out = true; }
L.scene({
  id: 'glock17', title: 'Glock 17', maker: 'Glock', model: '17', year: '1982',
  blurb: 'A pistol with a plastic frame, no hammer and no safety catch. Recoil from each shot throws the slide back, which clears the empty case and loads the next round. The cycle is shown about 40 times slower than life.',
  specs: [['View', 'Lengthways section'], ['Size', '204 \u00d7 139 \u00d7 32 mm'], ['Barrel', '114 mm'], ['Weight, empty', '625 g'], ['Magazine', '17 rounds, 9 \u00d7 19 mm']],
  bounds: { x: -46, y: -36, w: 296, h: 200 }, lw: 0.35, fine: true, dot: 4.5, thumbT: 1.9,
  init: function () { return { ph: 'idle', pt: 0, p: 0, dx: 0, cocked: true, ch: true, spent: false, live: false, ej: false, fired: false, feed: false, mag: 17, out: false, me: 0, refill: false, demo: true, wait: 0.8, lt: 0, bul: -1, cases: [] }; },
  update: function (s, dt) {
    var i, c;
    s.me = L.clamp(s.me + (s.out ? 1 : -1) * dt / 0.5, 0, 1);
    if (s.refill && s.me <= 0) { s.refill = false; s.mag = 17; if (s.ph === 'locked') rack(s); }
    s.pt += dt;
    if (s.ph === 'idle') { s.p = L.approach(s.p, 0, 10, dt); if (s.demo && s.me <= 0) { s.wait -= dt; if (s.wait <= 0) { if (s.ch) pull(s); else rack(s); } } }
    else if (s.ph === 'pull') { s.p = L.ease(Math.min(1, s.pt / 0.45)); if (s.pt >= 0.45) { if (!s.cocked) go(s, 'reset'); else { s.cocked = false; if (s.ch) { s.ch = false; s.spent = true; s.fired = true; s.ej = false; s.bul = 0; go(s, 'fire'); } else go(s, 'click'); } } }
    else if (s.ph === 'fire') { if (s.pt >= 0.2) go(s, 'back'); }
    else if (s.ph === 'click') { if (s.pt >= 0.3) go(s, 'reset'); }
    else if (s.ph === 'back') {
      var k = Math.min(1, s.pt / 0.4); s.dx = T * (1 - (1 - k) * (1 - k));
      if (s.dx > 30 && !s.ej && (s.spent || s.live)) { s.ej = true; s.cases.push({ x: 108 + s.dx, y: 4, vx: 70, vy: -150, r: 0, vr: 9, live: s.live }); s.spent = false; s.live = false; }
      if (s.pt >= 0.4) { if (s.mag === 0 && s.me <= 0) { s.dx = 40; s.lt = 0; go(s, 'locked'); } else { s.feed = s.mag > 0 && s.me <= 0; if (s.feed) s.mag--; go(s, 'fwd'); } }
    }
    else if (s.ph === 'fwd') { s.dx = T * (1 - L.ease(Math.min(1, s.pt / 0.45))); if (s.pt >= 0.45) { s.dx = 0; if (s.feed) { s.ch = true; s.feed = false; } s.cocked = true; s.fired = false; s.wait = 0.9; go(s, s.p > 0 ? 'reset' : 'idle'); } }
    else if (s.ph === 'reset') { s.p = 1 - Math.min(1, s.pt / 0.3); if (s.pt >= 0.3) { s.wait = 0.9; go(s, 'idle'); } }
    else if (s.ph === 'locked') { s.p = L.approach(s.p, 0, 6, dt); if (s.demo) { s.lt += dt; if (s.lt > 1.2 && !s.out && !s.refill && s.me <= 0 && s.mag === 0) s.out = true; if (s.out && s.me >= 1 && s.lt > 2.6) magBtn(s); } }
    if (s.bul >= 0) { s.bul += dt / 0.2; if (s.bul > 2.4) s.bul = -1; }
    for (i = s.cases.length - 1; i >= 0; i--) { c = s.cases[i]; c.vy += 420 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > 190) s.cases.splice(i, 1); }
  },
  draw: function (d, s) {
    var i, dx = s.dx, shut = dx <= 0, q = s.cocked ? 4 + 3.2 * s.p : s.ph === 'fire' ? 7.2 * (1 - Math.min(1, s.pt / 0.04)) : s.ph === 'fwd' ? (1 - dx / T) * (4 + 3.2 * s.p) : 0;
    var bd = s.p * 3.2, drop = !s.cocked && s.p > 0.5 ? 2.6 : 0, bx = Math.min(dx, 3), tilt = L.clamp((dx - 1) / 2, 0, 1) * 0.03, mo = L.ease(s.me) * 84;

    /* ---- frame: one piece of polymer ---- */
    d.shape(function (c) {
      rp(c, [[4, 24], [187, 24], [190.5, 25.5, 1], [189.5, 29.5, 1.5], [175, 37.5, 6], [172.5, 47, 8], [173, 60, 12], [179, 80, 25], [194, 99, 30], [204.6, 114.2, 6], [200.5, 118.4, 2.5], [149, 127.5, 2], [119, 59, 2], [115.5, 65.5, 1.5], [70, 65.5, 3], [70, 37, 1.5], [66.5, 33.5, 1], [6, 33.5, 2], [4, 31]]);
      rp(c, [[76, 37, 3], [113, 37, 2], [115.5, 45, 3], [115.5, 55, 4], [111, 60, 3], [80, 60, 4], [76, 56, 3]]);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    d.rect(90, 24.6, 18, 6.6, { tone: 0.85, line: 0.35 }); d.circ(99, 28, 1.3, { fill: 'ink', line: 0 }).circ(165, 43, 1.4, { fill: 'ink', line: 0 });
    d.rect(95, 31.2, 5, 2, { fill: 'ink', line: 0 }).rect(128, 24.9, 21, 1.7, { fill: 'ink', line: 0 }).rect(145, 24.9, 5, 3.4, { fill: 'ink', line: 0 });
    /* the hollow behind the magazine well */
    d.poly([[155, 53], [168.5, 53], [172.5, 71], [181.5, 95], [193.5, 110], [198, 114.5], [183.5, 117.5]], { tone: 0.1, fill: 'paper', line: 0.3 });
    d.rect(156, 19.5, 3.4, 5, { fill: 'ink', line: 0 });

    /* ---- magazine: well, body, spring, rounds ---- */
    d.poly([[108, 24.6], [143, 24.6], [183, 120.5], [151, 127]], { tone: 0.12, fill: 'paper', line: 0.3 });
    d.rect(117.3, 52, 4.2, 5, { fill: 'ink', line: 0 });
    d.push(mo * AX, mo);
    d.poly([[109, 27], [142, 27], [180.6, 119], [150.6, 126]], { tone: 0.2, line: 0.5 });
    d.poly([[146, 129.3], [199, 118.9], [200, 123.6], [147, 134.6]], { fill: 'ink', line: 0 });
    var fy = 32.6 + s.mag * P, fx = 125.5 + (fy - 27) * AX, zp = [];
    for (i = 0; i <= 12; i++) { var zy = fy + 3 + (120.5 - fy - 3) * i / 12; zp.push([111 + (zy - 27) * AX + (i % 2 ? 27 : 3), zy]); }
    d.poly(zp, { open: true, stroke: 'ink', line: 0.5 }); d.rect(fx - 15, fy, 30, 2.4, { fill: 'red', line: 0 });
    /* two staggered columns: the slice shows the nearer one, stacked; the other sits behind it */
    for (i = s.mag - 1; i >= 0; i--) if ((s.mag - 1 - i) % 2 === 0) round(d, 125.8 + (33 + i * P - 27) * AX, 33 + i * P, 0.12, true, 0.25);
    d.pop();

    /* ---- trigger, trigger bar, connector ---- */
    d.rect(176, 25.5, 2.2, 9, { tone: 0.9, line: 0.3 });
    d.rect(106 + bd, 28.4 + drop, 66, 2.2, { fill: 'ink', line: 0 }).rect(168 + bd, 24.6 + drop, 3.4, 4, { fill: 'ink', line: 0 }).rect(141.5 + bd, 26.2 + drop * 0.3, 3, 2.4, { fill: 'ink', line: 0 });
    d.push(104, 33, -s.p * 0.22);
    d.shape(function (c) { rp(c, [[-2.6, -8], [3.4, -8], [3.2, 2, 2], [4.4, 12, 6], [0.5, 22.5, 1.2], [-3, 21, 1.2], [-1.4, 12, 6], [-3.4, 3, 2]]); }, { tone: 0.9, line: 0.45 });
    if (s.p < 0.15) d.rect(-3.9, 8, 1.4, 11, { fill: 'red', line: 0 });
    d.pop(); d.circ(104, 33, 1.3, { fill: 'paper', stroke: 'ink', line: 0.35 });

    /* ---- recoil spring and guide rod: squeezed between the slide and the barrel lug ---- */
    d.rect(3 + dx, 19.3, 88 - dx, 1.2, { fill: 'ink', line: 0 }); zig(d, 5 + dx, 90, 17.6, 22.2, 26, { open: true, stroke: 'ink', line: 0.45 });

    /* ---- barrel: rides back 3 mm with the slide, then tips down and stops ---- */
    d.push(20 + bx, 9, tilt); d.push(-20, -9);
    d.rect(2, 2.8, 88, 12.4, { tone: 0.62, line: 0.45 }); d.rect(88, 1.4, 29, 16.2, { tone: 0.62, line: 0.45 }); d.poly([[91, 17.6], [109, 17.6], [107, 25], [94, 25]], { tone: 0.62, line: 0.45 });
    d.rect(2, 4.5, 96, 9, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(97, 4, 20, 10, { tone: 0.04, fill: 'paper', line: 0 });
    d.line(2, 4.5, 97, 4.5, { line: 0.3 }).line(2, 13.5, 97, 13.5, { line: 0.3 });
    if (s.ch && shut) round(d, 102.5, 9, 0, true);
    if (s.spent && dx < 3) round(d, 102.5, 9, 0, false);
    if (s.bul >= 0 && s.bul < 1) { var bxp = 93 - s.bul * 96; d.shape(function (c) { c.moveTo(bxp + 5, -4.3 + 9); c.lineTo(bxp, -3.8 + 9); c.quadraticCurveTo(bxp - 6, 9, bxp, 3.8 + 9); c.lineTo(bxp + 5, 4.3 + 9); c.closePath(); }, { fill: 'ink', line: 0 }); d.rect(bxp + 5, 5, 97 - bxp - 5, 8, { fill: 'red', line: 0, alpha: 0.55 }); }
    d.pop(); d.pop();

    /* ---- slide and everything that rides in it ---- */
    d.push(dx, 0);
    d.rect(0, 0, 88, 2.6, { fill: 'ink', line: 0 }).rect(0, 0, 2.6, 24, { fill: 'ink', line: 0 }).rect(0, 22.4, 84, 1.6, { fill: 'ink', line: 0 });
    d.rect(117, 0, 69, 24, { tone: 0.78, line: 0.5 }); d.rect(118.5, 6.2, 58, 5.6, { tone: 0.04, fill: 'paper', line: 0.3 }); d.rect(159, 11.8, 14, 12.2, { tone: 0.04, fill: 'paper', line: 0 });
    for (i = 0; i < 8; i++) d.rect(160.5 + i * 3, 13.5, 1.1, 8.5, { fill: 'ink', line: 0 });
    d.rect(5, -3, 4.5, 3, { fill: 'ink', line: 0 }).rect(170, -4, 9, 4, { fill: 'ink', line: 0 });
    d.rect(112.5, 3.4, 6, 1.5, { fill: 'ink', line: 0 });
    d.rect(142, 13 - (shut ? L.clamp(s.p * 2.6, 0, 2.2) : 0), 3, 9.4, { fill: shut && s.p > 0.6 ? 'ink' : 'red', line: 0 });
    zig(d, 127 + q, 158 + q * 0.3, 7, 11, 18, { open: true, stroke: 'ink', line: 0.35 });
    d.rect(116 + q, 8.2, 12, 1.6, { fill: 'ink', line: 0 }).rect(156 + q, 7, 14, 4, { fill: 'ink', line: 0 }).rect(160 + q, 11, 4, 15.4, { fill: 'ink', line: 0 });
    if (s.spent && dx >= 3) round(d, 102.5, 9, 0, false); if (s.live) round(d, 102.5, 9, 0, true);
    d.pop();

    /* ---- the next round, pushed out of the magazine and up the ramp ---- */
    if (s.feed) { var f = L.ease(L.clamp(1 - dx / 32, 0, 1)); round(d, L.lerp(128.3, 102.5, f), L.lerp(33, 9, f * f), 0.12 * (1 - f) + 0.3 * Math.sin(f * Math.PI), true); }
    /* ---- what leaves: gas and bullet at the muzzle, the case from the port ---- */
    if (s.bul >= 1) { var mx = -(s.bul - 1) * 70; d.shape(function (c) { c.moveTo(mx + 5, 4.7); c.lineTo(mx, 5.2); c.quadraticCurveTo(mx - 6, 9, mx, 12.8); c.lineTo(mx + 5, 13.3); c.closePath(); }, { fill: 'ink', line: 0 }); var g = (s.bul - 1) / 1.4; d.poly([[0, 4], [-8 - g * 14, -2 - g * 8], [-5 - g * 10, 6], [-12 - g * 20, 9], [-5 - g * 10, 12], [-8 - g * 14, 20 + g * 8], [0, 14]], { fill: 'red', line: 0, alpha: L.clamp(1 - g, 0, 1) * 0.8 }); }
    for (i = 0; i < s.cases.length; i++) round(d, s.cases[i].x, s.cases[i].y, s.cases[i].r, s.cases[i].live);

    d.text('SECTION \u00b7 MUZZLE \u2190', -40, -28, 4);
    d.text(s.ph === 'locked' ? 'EMPTY \u00b7 SLIDE LOCKED OPEN' : (s.mag + (s.ch ? ' + 1 IN THE CHAMBER' : ' IN THE MAGAZINE \u00b7 CHAMBER EMPTY')), 244, -28, 4, { align: 'right' });
    d.text({ idle: 'READY', pull: 'TRIGGER', fire: 'FIRED', click: 'CLICK \u00b7 NOTHING IN THE CHAMBER', back: 'SLIDE BACK \u00b7 CASE OUT', fwd: 'SLIDE FORWARD \u00b7 NEXT ROUND IN', reset: 'TRIGGER RESET', locked: s.out ? 'MAGAZINE OUT' : 'WAITING FOR A FULL MAGAZINE' }[s.ph], 244, -21, 3, { align: 'right' });
  },
  labels: [
    { at: function (s) { return [40 + s.dx, 1.3]; }, zoom: 2, title: 'Slide', text: 'The heavy steel top half. It rides on rails on the frame and carries the striker and the extractor. Its weight and the spring under the barrel are what keep the breech shut while the bullet is still in the barrel.' },
    { at: function (s) { return [60 + Math.min(s.dx, 3), 9]; }, zoom: 2, title: 'Barrel', text: 'The barrel is not fixed. For the first few millimetres it travels back locked to the slide. Then a ramp under the chamber pulls its rear end down, it stops, and the slide carries on alone. By then the bullet has gone and the pressure has dropped.', stats: [['Length', '114 mm'], ['Calibre', '9 \u00d7 19 mm']] },
    { at: function (s) { return [50 + s.dx / 2, 20]; }, zoom: 2.5, title: 'Recoil spring', text: 'Squeezed as the slide goes back, it then drives the slide forward again. On the way the slide strips the top round out of the magazine and pushes it into the chamber.' },
    { at: function (s) { return [150 + s.dx, 9]; }, zoom: 2.5, title: 'Striker', text: 'There is no hammer. A spring-loaded pin inside the slide does the job. At rest its spring is only partly compressed. Pulling the trigger finishes compressing it and then lets it go.' },
    { x: 101, y: 51, zoom: 2.5, title: 'Trigger and its safety', text: 'The small red lever in the face of the trigger is the first of three automatic safeties. Unless a finger presses it flat, the trigger cannot move back. It guards against a knock or a drop, not against a finger.' },
    { at: function (s) { return [150 + s.p * 3.2, 29.5]; }, zoom: 3, title: 'Trigger bar', text: 'A steel strip that links the trigger to the striker. Its rear end holds the striker back. At the end of the pull a ramp pushes that end down, and the striker is free.' },
    { at: function (s) { return [143.5 + s.dx, 17]; }, zoom: 3, title: 'Firing pin safety', text: 'A spring-loaded plug, shown red, that sits in the striker\u2019s path. Only the trigger bar can lift it clear, in the last part of the pull. The third safety is a shelf that stops the trigger bar dropping until then.' },
    { at: function (s) { return [158 + L.ease(s.me) * 84 * AX, 100 + L.ease(s.me) * 84]; }, zoom: 2, title: 'Magazine', text: 'A spring-loaded box in the grip holding 17 rounds in two staggered columns. The slice shows the nearer column, so you see every second round. The red plate is the follower. When it reaches the top with nothing on it, it lifts a lever that holds the slide open.', stats: [['Rounds', '17']] },
    { x: 26, y: 29, zoom: 2, title: 'Polymer frame', text: 'The lower half is moulded plastic with steel rails set into it. In 1982 that was the radical part. It made the pistol light, cheap to make and indifferent to rust.', stats: [['Weight, empty', '625 g']] }
  ],
  tour: [
    { view: [-46, -36, 296, 200], title: 'One shot, one cycle', text: 'The pistol sliced down the middle, muzzle to the left. Everything here is slowed about 40 times.', run: function (s) { s.demo = true; } },
    { view: [100, -6, 96, 62], title: 'The pull', text: 'The trigger pushes the bar back. The bar drags the striker back against its spring and lifts the red safety plug out of the way.', run: function (s) { s.demo = true; } },
    { view: [-40, -14, 190, 60], title: 'Locked, then not', text: 'Barrel and slide start back together. After about three millimetres the barrel tips down and stops. The slide keeps going.', run: function (s) { s.demo = true; } },
    { view: [70, -34, 160, 80], title: 'Out with the old', text: 'A claw on the slide drags the empty case back until it hits a fixed post, which flips it out of the port.', run: function (s) { s.demo = true; } },
    { view: [84, -8, 140, 160], title: 'In with the new', text: 'The spring sends the slide forward. It catches the top round in the magazine and runs it up the ramp into the chamber.', run: function (s) { s.demo = true; } },
    { view: [-46, -36, 296, 200], title: 'Seventeen, then stop', text: 'When the magazine is empty the slide stays open. Turn the demonstration off and work the controls yourself.', run: function (s) { s.demo = true; } }
  ],
  actions: [
    { label: 'Pull trigger', state: function (s) { return s.ph === 'idle' ? (s.ch ? 'Ready' : 'Chamber empty') : ''; }, disabled: function (s) { return s.ph !== 'idle' || s.me > 0 && s.me < 1; }, run: function (s) { s.demo = false; if (s.ph === 'idle') go(s, 'pull'); } },
    { label: 'Rack slide', desc: 'Pull the slide back by hand and let go', state: function (s) { return s.ph === 'locked' ? 'Locked open' : ''; }, disabled: function (s) { return s.ph !== 'idle' && s.ph !== 'locked'; }, run: function (s) { s.demo = false; rack(s); } },
    { label: 'Magazine', desc: 'Drop it, or push in a full one', state: function (s) { return s.out ? 'Out' : s.mag + ' rounds'; }, on: function (s) { return !s.out; }, disabled: function (s) { return !s.out && s.ph !== 'idle' && s.ph !== 'locked'; }, run: function (s) { s.demo = false; magBtn(s); } },
    { label: 'Demonstration', desc: 'Fire, reload and repeat', state: function (s) { return s.demo ? 'Running' : 'Off'; }, on: function (s) { return s.demo; }, run: function (s) { s.demo = !s.demo; } }
  ]
});
})();
