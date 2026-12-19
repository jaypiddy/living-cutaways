/* Winchester Model 1873 rifle. Top: whole rifle at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.w44, OX = 330, OY = 300, S = 2.6, TR = 46, LK = 25;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function up(s) { return s.ph === 'open' ? L.clamp((s.b - 0.75) / 0.25, 0, 1) : s.ph === 'close' ? L.clamp(s.b / 0.3, 0, 1) : 0; }
G.make({
  id: 'win1873', title: 'Winchester 1873', maker: 'Winchester', model: 'Model 1873 rifle', year: '1873', cart: 'w44', cap: 16, hud: 11, caseScale: S, grav: 900, caseStop: 760,
  view: 'WHOLE RIFLE \u00b7 MUZZLE \u2190', cycleLabel: 'Work the lever', times: { open: 0.6, close: 0.6, reload: 2 }, words: { open: 'LEVER DOWN \u00b7 CASE OUT', close: 'LEVER UP \u00b7 NEXT ROUND IN' },
  blurb: 'The lever-action repeater sold as the gun that won the West. Fifteen rounds wait nose to tail in a tube under the barrel. One swing of the lever throws out the empty case, lifts the next round and cocks the hammer.',
  specs: [['Views', 'Whole rifle, action enlarged 2.6\u00d7'], ['Length', 'About 1,090 mm'], ['Barrel', '610 mm (24 in)'], ['Magazine', '15 rounds in a tube'], ['Cartridge', '.44-40 Winchester']],
  bounds: { x: -60, y: -90, w: 1215, h: 740 }, port: function (s) { var p = A(24, -4); return [p[0], p[1], 60, -520, 7]; }, ejectAt: 0.8,
  draw: function (d, s, rl) {
    var i, b = s.b, la = b * 0.85, xb = b * TR, th = Math.acos(L.clamp((2 * LK - xb) / (2 * LK), -1, 1)), cu = up(s), cy = L.lerp(36, 12, cu);
    var hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.2) : s.ph === 'open' ? Math.min(1, b * 2.5) : s.ph === 'pull' || s.ph === 'idle' || s.ph === 'close' || s.ph === 'reset' ? 1 : 0;
    /* ---- whole rifle ---- */
    /* profile set out against a photo: the butt drops well below the line of the barrel */
    G.out(d, [[786, 30], [858, 55, 14], [880, 46.5, 8], [890, 46, 6], [1086, 71, 4], [1090, 76, 3], [1080, 142, 40], [1073, 181, 3], [1069, 183, 3], [850, 99, 6], [778, 69.6]], { tone: 0.55, line: 1 });
    G.out(d, [[420, 14], [597, 12], [597, 45], [424, 41, 4]], { tone: 0.55, line: 1 }); d.rect(412, -2, 9, 45, { fill: 'ink', line: 0 });
    d.rect(0, 1, 599, 18, { tone: 0.7, line: 1 }); d.rr(16, 22, 583, 13, 5, { tone: 0.5, line: 0.9 }); d.rect(8, -7, 8, 8, { fill: 'ink', line: 0 }); d.poly([[512, 1], [520, -6], [570, -8], [576, 1]], { fill: 'ink', line: 0 });
    /* receiver: flat top, rounded down at the back into the upper tang, with the lower tang running under the wrist */
    G.out(d, [[597, -3], [722, -3, 6], [742, 3, 10], [766, 19, 10], [786, 30, 3], [778, 69.6, 2], [705, 57, 4], [697, 53, 3], [597, 45]], { tone: 0.8, line: 1.1 }); d.rr(652, 6, 80, 38, 12, { tone: 0.45, line: 0.6 });
    /* lever: an arm under the receiver, a round guard for the trigger, then the long loop for the hand */
    d.push(680, 54, la);
    G.out(d, [[-8, -3], [36, 0, 3], [40, 8, 2], [-8, 5]], { tone: 0.45, line: 1 });
    d.shape(function (c) { c.arc(55, 22.4, 23, 0, L.TAU); c.moveTo(73, 22.4); c.arc(55, 22.4, 18, 0, L.TAU); }, { tone: 0.45, line: 1, rule: 'evenodd' });
    d.shape(function (c) { G.rp(c, [[75, 15, 4], [155, 42, 6], [142, 68, 8], [127, 67.5, 6], [78, 47, 6], [73, 36, 4]]); G.rp(c, [[84, 24.5, 4], [147, 45.5, 5], [139, 61, 6], [129, 61, 5], [84, 41, 5]]); }, { tone: 0.45, line: 1, rule: 'evenodd' });
    d.pop();
    d.shape(function (c) { c.moveTo(741, 55); c.quadraticCurveTo(749, 70, 744, 85); }, { stroke: 'ink', line: 3, cap: 'round' });
    d.push(745, 12, 0.6 * hm); d.poly([[-6, 4], [-5, -10], [2, -22], [9, -27], [12, -24], [5, -12], [6, 4]], { fill: 'ink', line: 0 }); d.pop();
    G.shot(d, s, 590, 0, 10, C);
    d.poly([[597, 50], [OX - 130 * S, OY - 34 * S], [OX + 172 * S, OY - 34 * S], [786, 66]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.6 TIMES', OX - 128 * S, OY - 20 * S - 6, 11);
    /* ---- the action ---- */
    G.block(d, OX, OY, S, function () {
      d.rect(-130, 4, 130, 16, { tone: 0.7, line: 0.4 }); d.rect(-130, 6.3, 130, 11.4, { tone: 0.04, fill: 'paper', line: 0 }); d.line(-130, 6.3, -34, 6.3, { line: 0.15 }).line(-130, 17.7, -34, 17.7, { line: 0.15 });
      d.rect(-130, 29, 130, 14, { tone: 0.5, line: 0.35 }); d.rect(-130, 30, 130, 12, { tone: 0.04, fill: 'paper', line: 0 });
      d.shape(function (c) { c.rect(0, -2, 160, 60); c.rect(3, 2, 150, 52); }, { tone: 0.8, line: 0.4, rule: 'evenodd' });
      /* rounds in the tube, pushed rearward by the magazine spring */
      var nt = Math.min(3, s.mag - 1); for (i = 0; i < nt; i++) G.cart(d, -1 - i * 41, 36, 0, C); if (nt < 3) { G.zig(d, -130, 36, -3 - Math.max(0, nt) * 41, 36, 14, 4, { open: true, stroke: 'ink', line: 0.2 }); d.rect(-4 - Math.max(0, nt) * 41, 30.5, 2, 11, { fill: 'red', line: 0 }); }
      /* carrier: a brass block that lifts one round from tube level to barrel level */
      d.rect(2, cy - 9, 43, 18, { tone: 0.3, line: 0.35 }); d.rect(2, cy - 6.4, 43, 12.8, { tone: 0.04, fill: 'paper', line: 0.2 });
      var pushing = s.ph === 'close' && s.feed; if (s.mag > 0 && !pushing) G.cart(d, 43.5, cy, 0, C); if (pushing) G.cart(d, Math.min(43.5, xb), 12, 0, C);
      /* bolt, toggle links, firing pin */
      d.rect(xb, 7, 90, 10, { tone: 0.9, line: 0.35 }); d.rect(xb + 1, 11.2, 88, 1.6, { fill: 'paper', line: 0 });
      var jx = (90 + xb + 140) / 2, jy = 12 + Math.sin(th) * LK;
      d.line(90 + xb, 12, jx, jy, { line: 3.2, cap: 'round' }).line(jx, jy, 140, 12, { line: 3.2, cap: 'round' }); d.circ(jx, jy, 2.4, { fill: 'red', line: 0 }).circ(90 + xb, 12, 1.6, { fill: 'paper', stroke: 'ink', line: 0.25 }).circ(140, 12, 1.6, { fill: 'paper', stroke: 'ink', line: 0.25 });
      if (s.ch && b <= 0) G.cart(d, 0, 12, 0, C); if (s.spent) G.cart(d, xb, 12, 0, C, false); if (s.live) G.cart(d, xb, 12, 0, C);
      G.shot(d, s, -8, -130, 12, C, 1, false);
      /* lever, hammer, trigger */
      /* same lever as the whole-rifle view: arm, round trigger guard, hand loop */
      d.push(62, 50, la);
      G.out(d, [[-8, -3], [36, 0, 3], [40, 8, 2], [-8, 5]], { tone: 0.45, line: 0.35 });
      d.shape(function (c) { c.arc(55, 22.4, 23, 0, L.TAU); c.moveTo(73, 22.4); c.arc(55, 22.4, 18, 0, L.TAU); }, { tone: 0.45, line: 0.35, rule: 'evenodd' });
      d.shape(function (c) { G.rp(c, [[75, 15, 4], [155, 42, 6], [142, 68, 8], [127, 67.5, 6], [78, 47, 6], [73, 36, 4]]); G.rp(c, [[84, 24.5, 4], [147, 45.5, 5], [139, 61, 6], [129, 61, 5], [84, 41, 5]]); }, { tone: 0.45, line: 0.35, rule: 'evenodd' });
      d.pop();
      d.line(62 + Math.cos(la) * 30, 50 + Math.sin(la) * 30, jx, jy, { line: 1.4 });
      d.push(134, 40, 0.6 * hm); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-6, -14, 2], [-4, -30, 1], [4, -36, 2], [12, -40, 2], [14, -35, 2], [6, -24, 3], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop();
      d.push(114, 52, -s.p * 0.25); d.shape(function (c) { G.rp(c, [[-3, -3, 1], [8, -5, 1], [8, -2, 1], [2, 1, 2], [4, 12, 5], [1, 27, 1], [-2, 26, 1], [0, 12, 5]]); }, { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { at: function (s) { return A(100, 52 + s.b * 26); }, zoom: 1.6, title: 'Lever', text: 'The trigger guard is the handle. Swinging it down and forward pulls the toggle joint out of line and drags the bolt back. Swinging it up again closes everything. A practised hand does it without leaving the shoulder.' },
    { at: function (s) { return A((90 + s.b * TR + 140) / 2, 12 + Math.sin(Math.acos(L.clamp((2 * LK - s.b * TR) / (2 * LK), -1, 1))) * LK); }, zoom: 2.2, title: 'Toggle links', text: 'Two short links behind the bolt, joined at the red pin. Straight, they prop the bolt shut. Folded, they let it slide back. The arrangement is quick but not strong, which is why the rifle fired pistol-sized cartridges.' },
    { at: function (s) { return A(24, L.lerp(36, 12, up(s))); }, zoom: 2.2, title: 'Carrier', text: 'A brass block with a cartridge-sized hole through it. The magazine spring pushes one round into it. At the bottom of the lever stroke it is lifted straight up to the barrel, and the returning bolt pushes the round out of it into the chamber.' },
    { at: function () { return A(-70, 36); }, zoom: 2, title: 'Tube magazine', text: 'Fifteen rounds lie nose to tail under the barrel with a spring behind them. They are loaded one at a time through a gate in the side of the receiver, a feature added in 1866.', stats: [['Rounds', '15']] },
    { at: function (s) { return A(50 + s.b * TR, 9); }, zoom: 2, title: 'Bolt', text: 'A plain steel rod with the firing pin through its centre. As it goes back it pulls the empty case out and pushes the hammer down to full cock.' },
    { at: function () { return A(138, 18); }, zoom: 2, title: 'Hammer', text: 'Cocked by the bolt on every stroke of the lever, and visible to the shooter. It strikes the rear of the firing pin.' },
    { x: 300, y: 10, zoom: 1, title: 'Barrel', text: 'Twenty-four inches and usually octagonal on the standard rifle. The same .44-40 cartridge fitted Colt revolvers, so one belt of ammunition served both.', stats: [['Length', '610 mm']] }
  ]
});
})();
