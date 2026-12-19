/* Mauser Gewehr 98. Top: whole rifle at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.m8, OX = 300, OY = 330, S = 2.6, TR = 88;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function mv(s) { return { lift: L.clamp(s.b / 0.25, 0, 1), xb: L.clamp((s.b - 0.25) / 0.75, 0, 1) * TR }; }
G.make({
  id: 'mauser98', title: 'Mauser Gewehr 98', maker: 'Mauser', model: 'Gewehr 98', year: '1898', cart: 'm8', cap: 5, hud: 12, caseScale: S, grav: 900, caseStop: 800,
  view: 'WHOLE RIFLE \u00b7 MUZZLE \u2190', cycleLabel: 'Work the bolt', times: { open: 0.7, close: 0.7, reload: 2 }, words: { open: 'BOLT UP AND BACK \u00b7 CASE OUT', close: 'BOLT FORWARD AND DOWN' },
  blurb: 'The bolt action that most later ones copied. Lift the handle, pull, push, turn down. Two lugs at the front of the bolt lock into the receiver, and a long claw grips each cartridge from the moment it leaves the magazine.',
  specs: [['Views', 'Whole rifle, action enlarged 2.6\u00d7'], ['Length', '1,250 mm'], ['Barrel', '740 mm'], ['Weight', '4.09 kg'], ['Magazine', '5 rounds, 7.92 \u00d7 57 mm']],
  bounds: { x: -60, y: -100, w: 1370, h: 720 }, port: function () { var p = A(70, -2); return [p[0], p[1], 90, -560, 8]; }, ejectAt: 0.9,
  draw: function (d, s, rl) {
    var i, m = mv(s), xb = m.xb, ck = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? m.lift : s.ph === 'click' ? 0 : s.spent ? 0 : 1, n = rl > 0.6 ? 5 : s.mag;
    /* ---- whole rifle ---- */
    /* profile set out against a photo: deeper through the action, butt dropped below the line of the barrel */
    G.out(d, [[150, 3, 2], [725, -2, 2], [735, 16], [935, 16, 6], [975, 26, 14], [1244, 60, 4], [1250, 120, 20], [1240, 180, 4], [1220, 182, 4], [1000, 104, 30], [950, 92, 10], [930, 70, 6], [770, 60, 4], [150, 36, 3]], { tone: 0.55, line: 1 });
    d.rect(0, 5, 152, 11, { tone: 0.7, line: 0.9 }); d.rect(8, -4, 6, 9, { fill: 'ink', line: 0 }); d.rect(735, 2, 202, 17, { tone: 0.82, line: 1 }); d.rect(620, -8, 60, 8, { fill: 'ink', line: 0 });
    d.rect(120, 2, 14, 30, { fill: 'ink', line: 0 }).rect(430, 0, 12, 34, { fill: 'ink', line: 0 });
    G.out(d, [[858, 62, 2], [928, 68, 3], [930, 82, 6], [916, 96, 6], [872, 94, 6], [858, 80, 4]], { stroke: 'ink', line: 2.4 });
    d.rect(790 + xb, 6, 130, 10, { tone: 0.3, line: 0.7 }); d.line(912 + xb, 11, 912 + xb, 23 - m.lift * 30, { line: 4 }); d.circ(912 + xb, 23 - m.lift * 30, 9, { tone: 0.9, line: 0.9 });
    G.shot(d, s, 730, 0, 10.5, C);
    d.poly([[735, 66], [OX - 78 * S, OY - 36 * S], [OX + 268 * S, OY - 36 * S], [940, 100]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.6 TIMES', OX - 76 * S, OY - 20 * S - 10, 12);
    /* ---- the action ---- */
    G.block(d, OX, OY, S, function () {
      d.rect(-76, 4, 96, 20, { tone: 0.7, line: 0.4 }); d.rect(-76, 10, 36, 8, { tone: 0.04, fill: 'paper', line: 0 }); d.shape(function (c) { c.moveTo(-40, 10); c.lineTo(-30, 8); c.lineTo(20, 8); c.lineTo(20, 20); c.lineTo(-30, 20); c.lineTo(-40, 18); c.closePath(); }, { tone: 0.04, fill: 'paper', line: 0 });
      d.shape(function (c) { c.rect(18, 0, 186, 28); c.rect(20, 5, 184, 18); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(40, -1, 96, 7, { fill: 'paper', tone: 0.04, line: 0 });
      /* magazine: two staggered columns in a box inside the stock; the slice shows the nearer one */
      d.rect(22, 24, 88, 46, { tone: 0.12, fill: 'paper', line: 0.4 }); var nv = Math.ceil(n / 2), fy = 30 + nv * 12.4;
      G.zig(d, 30, 68, 30 + 70, fy + 4, 1, 0, { open: true, stroke: 'ink', line: 0.3 }); G.zig(d, 34, fy + 5, 100, 66, 5, 5, { open: true, stroke: 'ink', line: 0.3 }); d.rect(24, fy, 84, 2.2, { fill: 'red', line: 0 });
      for (i = nv - 1; i >= 0; i--) G.cart(d, 106, 30.5 + i * 12.4, 0.03, C);
      if (rl > 0 && rl < 0.6) for (i = 0; i < 5; i++) G.cart(d, 106, -70 + rl * 110 + i * 12.4, 0, C);
      /* bolt: lugs at the front, claw extractor along the top, striker inside, handle at the rear */
      d.rect(20 + xb, 7, 132, 14, { tone: 0.9, line: 0.4 }); d.rect(20 + xb, 7 - 2.4 * (1 - m.lift), 9, 2.4 * (1 - m.lift) + 0.01, { fill: 'red', line: 0 }).rect(20 + xb, 21, 9, 2.4 * (1 - m.lift) + 0.01, { fill: 'red', line: 0 });
      d.rect(17 + xb, 5.2, 80, 1.8, { fill: 'ink', line: 0 }); d.rect(22 + xb + (ck ? 0 : -2), 13.2, 118, 1.6, { fill: 'paper', line: 0 }); G.zig(d, 60 + xb, 14, 138 + xb + ck * 10, 14, 22, 2.4, { open: true, stroke: 'paper', line: 0.25 });
      d.rect(152 + xb + ck * 10, 8, 22, 12, { fill: 'ink', line: 0 }); d.circ(140 + xb, 14 + 12 - m.lift * 30, 6.5, { tone: 0.5, line: 0.4 }); d.rect(138.5 + xb, 14 - m.lift * 16, 3, 12, { fill: 'ink', line: 0 });
      if (s.ch && s.b <= 0) G.cart(d, 20, 14, 0, C); if (s.spent) G.cart(d, 20 + xb, 14, 0, C, false); if (s.live) G.cart(d, 20 + xb, 14, 0, C);
      if (s.feed) { var f = L.clamp(1 - xb / TR, 0, 1); G.cart(d, L.lerp(106, 20, f), L.lerp(30.5, 14, Math.min(1, f * 2.2)), 0, C); }
      G.shot(d, s, -40, -76, 14, C, 1, false);
      /* trigger and sear under the rear of the bolt */
      d.push(168, 36, -s.p * 0.2); d.poly([[-10, -10], [6, -10], [6, -6], [1, -4], [2, 16], [-2, 16], [-3, -4]], { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { at: function (s) { return A(24 + mv(s).xb, 5); }, zoom: 2.4, title: 'Locking lugs', text: 'Two lugs at the very front of the bolt, shown red. Turning the handle down swings them into recesses in the receiver, right behind the cartridge, where they take the full force of the shot. Lifting the handle turns them clear.' },
    { at: function (s) { return A(140 + mv(s).xb, 26 - mv(s).lift * 30); }, zoom: 2, title: 'Bolt handle', text: 'Four movements work the rifle: up, back, forward, down. The first quarter turn also pulls the striker back against its spring, so the rifle cocks as it opens.' },
    { at: function (s) { return A(60 + mv(s).xb, 5.5); }, zoom: 2.4, title: 'Claw extractor', text: 'A long spring-steel claw on the side of the bolt that does not turn with it. It takes hold of each cartridge rim as the round rises from the magazine and keeps hold until the empty case is thrown clear. This is controlled feed.' },
    { at: function (s) { return A(100 + mv(s).xb, 14); }, zoom: 2.2, title: 'Striker', text: 'A spring-driven firing pin inside the hollow bolt. The trigger releases it. Its rear end sticks out when cocked, so the shooter can see and feel the state of the rifle.' },
    { at: function () { return A(60, 52); }, zoom: 2, title: 'Magazine', text: 'Five rounds in two staggered columns, hidden inside the stock. They are pressed in from the top, all five at once, off a strip of spring steel called a charger.', stats: [['Rounds', '5'], ['Cartridge', '7.92 \u00d7 57 mm']] },
    { x: 370, y: 10, zoom: 1, title: 'Barrel', text: 'Nearly three quarters of the rifle\u2019s length. Infantry rifles of the 1890s were built long, for volley fire at great range and for reach with a bayonet.', stats: [['Length', '740 mm']] }
  ]
});
})();
