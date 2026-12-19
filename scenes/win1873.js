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
  bounds: { x: -60, y: -90, w: 1215, h: 660 }, port: function (s) { var p = A(24, -4); return [p[0], p[1], 60, -520, 7]; }, ejectAt: 0.8,
  draw: function (d, s, rl) {
    var i, b = s.b, la = b * 0.85, xb = b * TR, th = Math.acos(L.clamp((2 * LK - xb) / (2 * LK), -1, 1)), cu = up(s), cy = L.lerp(36, 12, cu);
    var hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.2) : s.ph === 'open' ? Math.min(1, b * 2.5) : s.ph === 'pull' || s.ph === 'idle' || s.ph === 'close' || s.ph === 'reset' ? 1 : 0;
    /* ---- whole rifle ---- */
    /* profile set out against a photo: the butt drops well below the line of the barrel */
    G.out(d, [[760, 4], [790, 14, 10], [872, 48, 40], [1080, 82, 4], [1090, 182, 8], [1072, 184, 4], [836, 88, 16], [800, 60, 8], [760, 56]], { tone: 0.55, line: 1 });
    G.out(d, [[340, 12], [610, 10], [610, 46], [344, 42, 6]], { tone: 0.55, line: 1 }); d.rect(334, 8, 8, 36, { fill: 'ink', line: 0 });
    d.rect(0, 0, 612, 20, { tone: 0.7, line: 1 }); d.rr(16, 23, 596, 13, 5, { tone: 0.5, line: 0.9 }); d.rect(8, -8, 8, 8, { fill: 'ink', line: 0 }).rect(540, -10, 22, 10, { fill: 'ink', line: 0 });
    d.rect(610, -4, 152, 58, { tone: 0.8, line: 1.1 }); d.rect(628, 2, 50, 44, { tone: 0.45, line: 0.6 });
    d.push(680, 54, la); G.out(d, [[-10, -3], [84, -3, 3], [150, 8, 12], [156, 56, 14], [106, 64, 14], [82, 14, 8], [-10, 6]], { tone: 0.3, line: 1 }); G.out(d, [[94, 12, 5], [143, 17, 8], [146, 50, 10], [111, 56, 10]], { fill: 'paper', stroke: 'ink', line: 0.8 }); d.pop();
    d.push(752, 0, -0.7 * hm); d.poly([[-6, 4], [-4, -14], [8, -22], [12, -18], [4, -10], [6, 4]], { fill: 'ink', line: 0 }); d.pop();
    G.shot(d, s, 600, 0, 10, C);
    d.poly([[610, 60], [OX - 130 * S, OY - 34 * S], [OX + 172 * S, OY - 34 * S], [762, 60]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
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
      d.push(62, 50, la); d.shape(function (c) { G.rp(c, [[-6, -3], [40, -3, 2], [70, 8, 8], [112, 12, 10], [112, 34, 10], [70, 36, 10], [48, 10, 6], [-6, 5]]); G.rp(c, [[66, 14, 4], [104, 17, 6], [104, 29, 6], [74, 30, 6]]); }, { tone: 0.9, line: 0.35, rule: 'evenodd' }); d.line(20, 0, jx - 62 - (jx - 62) * 0, -6, { line: 0 }); d.pop();
      d.line(62 + Math.cos(la) * 30, 50 + Math.sin(la) * 30, jx, jy, { line: 1.4 });
      d.push(134, 40, -0.8 * hm); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-6, -14, 2], [-4, -30, 1], [4, -36, 2], [12, -40, 2], [14, -35, 2], [6, -24, 3], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop();
      d.push(112, 52, -s.p * 0.25); d.poly([[-2, -3], [8, -5], [8, -2], [2, 1], [3, 14], [-1, 14]], { fill: 'ink', line: 0 }); d.pop();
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
