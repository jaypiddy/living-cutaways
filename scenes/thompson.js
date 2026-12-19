/* Thompson M1928A1 with 50-round drum. Top: whole gun at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.a45, OX = 200, OY = 380, S = 2.4, TR = 62;
function A(x, y) { return [OX + S * x, OY + S * y]; }
G.make({
  id: 'thompson', title: 'Thompson', maker: 'Auto-Ordnance', model: 'M1928A1', year: '1921', cart: 'a45', cap: 50, openBolt: true, burst: 4, hud: 9, caseScale: S, grav: 900, caseStop: 760, pause: 1.3,
  view: 'WHOLE GUN \u00b7 MUZZLE \u2190', times: { pull: 0.3, fire: 0.12, open: 0.3, close: 0.3, reload: 2 }, words: { idle: 'READY \u00b7 BOLT HELD OPEN', close: 'BOLT FORWARD', open: 'BLOWN BACK \u00b7 CASE OUT' },
  blurb: 'The Tommy gun. It waits with its bolt held open and the chamber empty. Pulling the trigger lets the heavy bolt run forward, and the round fires as the bolt arrives. Recoil throws it back, and as long as the trigger is held it runs forward again.',
  specs: [['Views', 'Whole gun, action enlarged 2.4\u00d7'], ['Length', '860 mm'], ['Barrel', '267 mm'], ['Weight, empty', '4.9 kg'], ['Drum', '50 rounds, .45 ACP']],
  bounds: { x: -60, y: -110, w: 990, h: 740 }, port: function () { var p = A(50, 0); return [p[0], p[1], 150, -460, 8]; }, ejectAt: 0.6,
  draw: function (d, s, rl) {
    var i, xb = s.b * TR, mo = Math.sin(Math.min(1, rl) * Math.PI) * 70, drum = s.shots * (L.TAU / 25) + (s.ph === 'close' ? (1 - s.b) * 0.25 : 0);
    /* ---- whole gun ---- */
    /* profile set out against a gridded photo of a 1921 gun without the drum: bore line y 7 */
    G.out(d, [[554, 31, 4], [672, 31, 2], [680, 38, 3], [849, 73, 4], [860, 82, 4], [860, 184, 5], [850, 191, 4], [788, 173, 10], [757, 162, 12], [726, 135, 14], [696, 104, 14], [665, 85, 14], [603, 70, 10], [565, 61, 6], [554, 52, 5]], { tone: 0.55, line: 1 });
    /* compensator, plain barrel, cooling fins, and the bar under the barrel that carries the front grip */
    d.rect(52, 0, 256, 14.5, { tone: 0.7, line: 0.9 }); for (i = 0; i < 22; i++) d.rect(174 + i * 6, -6.5, 2.6, 28, { fill: 'ink', line: 0 });
    d.rect(0, -1, 52, 16, { tone: 0.8, line: 0.8 }); d.poly([[38, -1], [40, -13], [48, -13], [50, -1]], { fill: 'ink', line: 0 }); d.rect(157, 16, 150, 9, { fill: 'ink', line: 0 });
    /* receiver, with the slot the drum slides into, rear sight, stock catch and cocking knob */
    G.out(d, [[308, -8.5], [631, -8.5], [631, 28.5], [397, 28.5], [397, 9], [354, 9], [354, 28.5], [308, 28.5]], { tone: 0.82, line: 1.1 });
    d.rect(397, 28.5, 117, 13.5, { tone: 0.82, line: 1 }); d.rect(631, 0, 8, 18, { fill: 'ink', line: 0 });
    d.poly([[566, -8.5], [568, -22], [620, -24], [633, -18], [633, -8.5]], { fill: 'ink', line: 0 });
    d.line(441 + xb, -8.5, 441 + xb, -15, { line: 4 }); d.circ(441 + xb, -18, 7, { tone: 0.9, line: 0.8 });
    /* front grip, raked back with finger grooves, and the rear grip */
    G.out(d, [[157, 25, 2], [307, 25, 2], [307, 54, 3], [247, 40, 6], [267, 88, 10], [271, 120, 10], [257, 146, 6], [231, 146, 6], [218, 112, 8], [206, 92, 6], [188, 73, 6], [175, 69, 4]], { tone: 0.55, line: 1 });
    G.out(d, [[465, 42, 2], [514, 42, 2], [529, 80, 8], [542, 106, 10], [541, 130, 10], [526, 148, 8], [505, 155, 6], [495, 112, 10], [480, 74, 8]], { tone: 0.55, line: 1 });
    d.poly([[399, 42], [399, 80], [450, 82], [463, 46]], { stroke: 'ink', line: 2.2, open: true }); d.poly([[438, 42], [434, 68]], { stroke: 'ink', line: 2.6, open: true });
    /* the drum is shown dropped clear of the gun, under the slot it slides into, so it does not hide the trigger frame */
    d.line(375, 30, 375, 92 + mo, { line: 0.6, dash: [4, 4] });
    d.push(0, mo); d.circ(356, 178, 86, { tone: 0.7, line: 1.1 }); d.circ(356, 178, 72, { line: 0.6 }); d.spokes(356, 178, 14, 72, 6, drum, { line: 0.7 }); d.circ(356, 178, 12, { fill: 'ink', line: 0 }); d.rect(362, 90, 26, 6, { fill: 'ink', line: 0 }); d.pop();
    G.shot(d, s, 318, 0, 7, C);
    d.poly([[308, 30], [OX - 50 * S, OY - 40 * S], [OX + 250 * S, OY - 40 * S], [631, 30]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.4 TIMES', OX - 48 * S, OY - 24 * S - 12, 9);
    G.block(d, OX, OY, S, function () {
      d.rect(-48, 6, 68, 24, { tone: 0.7, line: 0.4 }); for (i = 0; i < 4; i++) d.rect(-46 + i * 9, 3, 3, 30, { fill: 'ink', line: 0 }); d.rect(-48, 12.3, 44, 11.4, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(-4, 11.7, 24, 12.6, { tone: 0.04, fill: 'paper', line: 0.15 });
      d.shape(function (c) { c.rect(18, -4, 232, 56); c.rect(20, -1, 228, 50); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(30, -5, 50, 5, { fill: 'paper', tone: 0.04, line: 0 }); d.rect(36, 44, 60, 9, { fill: 'paper', tone: 0.04, line: 0 });
      /* bolt, the bronze lock piece set in it at an angle, and the cocking knob on top */
      d.rect(20 + xb, 4, 96, 28, { tone: 0.92, line: 0.45 }); d.poly([[70 + xb, 2], [80 + xb, 2], [92 + xb, 34], [82 + xb, 34]], { fill: 'red', line: 0 }); d.rect(84 + xb, -10, 8, 12, { fill: 'ink', line: 0 }); d.circ(88 + xb, -12, 5, { tone: 0.9, line: 0.35 });
      d.rect(20 + xb - 1.6, 17.2, 3, 1.6, { fill: 'ink', line: 0 }); d.rect(22 + xb, 26, 40, 6, { fill: 'paper', line: 0 }); d.rect(60 + xb, 28, 6, 4, { fill: 'ink', line: 0 });
      G.zig(d, 116 + xb, 12, 242, 12, 26, 5, { open: true, stroke: 'ink', line: 0.22 }); d.rect(116 + xb, 11.3, 126 - xb, 1.4, { fill: 'ink', line: 0 }); d.rect(240, 2, 8, 30, { tone: 0.5, line: 0.3 });
      /* sear: the hook that holds the bolt back until the trigger drops it */
      d.push(150, 40, s.p * 0.3); d.poly([[-28, -3], [-24, -9], [-20, -3], [10, -2], [10, 2], [-28, 2]], { fill: 'ink', line: 0 }); d.pop();
      d.push(176, 46, -s.p * 0.2); d.poly([[-14, -6], [4, -6], [4, -2], [1, 0], [3, 18], [-1, 18], [-3, 0]], { fill: 'ink', line: 0 }); d.pop();
      /* drum: the top of it, with the round in the feed lips */
      d.push(0, mo / S * 2);
      d.shape(function (c) { c.arc(66, 122, 74, Math.PI * 1.18, Math.PI * 1.82); c.lineTo(66, 122); c.closePath(); }, { tone: 0.3, line: 0.45 });
      for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.26 + (drum % 0.26); d.circ(66 + Math.cos(a) * 60, 122 + Math.sin(a) * 60, 5.6, { fill: 'paper', stroke: 'ink', line: 0.3 }); }
      if (s.mag > 0 && !(s.ph === 'close' && s.feed)) G.cart(d, 84, 40, 0.05, C);
      d.pop();
      if (s.spent) G.cart(d, 20 + xb, 18, 0, C, false);
      if (s.ph === 'close' && s.feed) { var f = L.clamp(1 - s.b, 0, 1); G.cart(d, L.lerp(84, 20, f), L.lerp(40, 18, Math.min(1, f * 2.2)), 0.05 * (1 - f), C); }
      G.shot(d, s, -4, -48, 18, C, 1, false);
    });
  },
  labels: [
    { at: function (s) { return A(46 + s.b * TR, 18); }, zoom: 2, title: 'Bolt', text: 'A heavy block of steel. Nothing locks it shut in the usual sense. Its own weight, and the spring behind it, are most of what holds the breech closed for the instant the bullet is in the barrel. This is blowback.' },
    { at: function (s) { return A(81 + s.b * TR, 30); }, zoom: 2.4, title: 'Blish lock', text: 'A bronze wedge set at an angle through the bolt, shown red. The inventor believed it gripped under pressure and delayed the opening. Later wartime models left it out and worked without it.' },
    { at: function () { return A(128, 38); }, zoom: 2.2, title: 'Sear', text: 'The hook that holds the bolt back when the gun is ready. This is the open-bolt system: the chamber stays empty and cool between bursts, and the trigger simply drops the hook out of the way.' },
    { at: function (s) { return A(190, 12); }, zoom: 2, title: 'Recoil spring', text: 'Compressed as the bolt is blown back, it throws the bolt forward again. If the trigger is still held, nothing catches the bolt and the cycle repeats, ten or twelve times a second.', stats: [['Rate of fire', '600 to 725 a minute']] },
    { x: 356, y: 178, zoom: 1.3, title: 'Drum magazine', text: 'Drawn here dropped clear of the gun. It slides sideways into the slot in the receiver above it. Fifty rounds in a spiral, driven round by a clockwork spring wound with a key. Heavy, noisy and slow to load, it was later dropped in favour of plain box magazines of twenty or thirty.', stats: [['Rounds', '50'], ['Cartridge', '.45 ACP']] },
    { x: 210, y: 7, zoom: 1.4, title: 'Finned barrel', text: 'Cooling fins are cut around the barrel, and a slotted compensator at the muzzle vents gas upward to push against the climb of the gun in a burst.', stats: [['Length', '267 mm']] }
  ]
});
})();
