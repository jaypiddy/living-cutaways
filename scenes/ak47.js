/* AK-47. Top: whole rifle at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.r762, OX = 190, OY = 330, S = 2.4, TR = 78;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function mv(s) { return { rot: L.clamp(s.b / 0.12, 0, 1), xb: s.b * TR }; }
G.make({
  id: 'ak47', title: 'AK-47', maker: 'Izhmash', model: 'Avtomat Kalashnikova', year: '1947', cart: 'r762', cap: 31, hud: 9, caseScale: S, grav: 900, caseStop: 760,
  view: 'WHOLE RIFLE \u00b7 MUZZLE \u2190', cycleLabel: 'Pull charging handle', times: { reload: 1.8 },
  blurb: 'The most widely made rifle there is. A piston above the barrel is fixed to the heavy bolt carrier, so gas throws both back together. The parts have room to rattle, and that is why it keeps working when it is filthy.',
  specs: [['Views', 'Whole rifle, action enlarged 2.4\u00d7'], ['Length', '880 mm'], ['Barrel', '415 mm'], ['Weight, no magazine', '3.47 kg'], ['Magazine', '30 rounds, 7.62 \u00d7 39 mm']],
  bounds: { x: -60, y: -110, w: 1000, h: 700 }, port: function () { var p = A(60, -2); return [p[0], p[1], 130, -520, 8]; }, ejectAt: 0.8,
  draw: function (d, s, rl) {
    var i, m = mv(s), xb = m.xb, n = rl > 0.5 ? 30 : s.mag, gas = s.f >= 0.6 && s.f < 1.5, mo = Math.sin(Math.min(1, rl) * Math.PI) * 60, hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 3) : 1;
    /* ---- whole rifle ---- */
    /* profile set out against a photo: bore line y 13 */
    G.out(d, [[636, 10], [656, 14, 3], [881, 42, 4], [868, 148, 6], [850, 150, 4], [652, 60, 6], [636, 46]], { tone: 0.55, line: 1 }); d.rect(636, 6, 18, 44, { tone: 0.4, line: 0.8 });
    G.out(d, [[213, -28, 5], [325, -28, 4], [327, -5], [213, -5]], { tone: 0.55, line: 0.9 }); G.out(d, [[200, 6, 2], [369, 4], [369, 46, 6], [206, 40, 6]], { tone: 0.55, line: 0.9 });
    d.rect(0, 6, 372, 14, { tone: 0.7, line: 0.9 }); d.rect(126, -15, 90, 9, { tone: 0.75, line: 0.7 }); d.rect(102, -17, 40, 38, { tone: 0.3, line: 0.8 }); d.poly([[11, 6], [40, 6], [37, -36], [20, -36]], { fill: 'ink', line: 0 }); d.rect(0, 4, 12, 18, { fill: 'ink', line: 0 }); d.rect(327, -32, 68, 14, { tone: 0.3, line: 0.8 });
    d.rect(369, -6, 267, 51, { tone: 0.8, line: 1.1 }); d.rr(376, -21, 262, 17, 7, { tone: 0.6, line: 0.8 }); d.rect(486 + xb, 2, 24, 8, { fill: 'ink', line: 0 }); d.rr(376, 14, 78, 16, 3, { tone: 0.6, line: 0.5 });
    G.out(d, [[561, 45, 2], [623, 45, 2], [638, 152, 7], [596, 158, 7]], { tone: 0.55, line: 1 }); d.poly([[485, 45], [490, 78], [500, 84], [560, 84], [563, 46]], { stroke: 'ink', line: 2.2, open: true }); d.poly([[536, 46], [532, 70]], { stroke: 'ink', line: 2.6, open: true });
    d.push(mo * -0.2, mo); d.shape(function (c) { c.moveTo(421, 45); c.lineTo(483, 45); c.quadraticCurveTo(476, 130, 372, 217); c.lineTo(340, 174); c.quadraticCurveTo(410, 120, 421, 45); c.closePath(); }, { tone: 0.72, line: 1 }); d.pop();
    G.shot(d, s, 400, 0, 13, C);
    d.poly([[369, 52], [OX - 70 * S, OY - 40 * S], [OX + 232 * S, OY - 40 * S], [636, 52]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.4 TIMES', OX - 68 * S, OY - 24 * S - 12, 9);
    G.block(d, OX, OY, S, function () {
      /* barrel, chamber, gas port and gas tube */
      d.rect(-68, 10, 88, 20, { tone: 0.7, line: 0.4 }); d.shape(function (c) { c.moveTo(-68, 16.5); c.lineTo(-40, 16.5); c.lineTo(-30, 14.4); c.lineTo(20, 14.4); c.lineTo(20, 25.6); c.lineTo(-30, 25.6); c.lineTo(-40, 23.5); c.lineTo(-68, 23.5); c.closePath(); }, { tone: 0.04, fill: 'paper', line: 0 });
      d.rect(-68, -2, 96, 10, { tone: 0.5, line: 0.35 }); d.rect(-68, 0, 96, 6, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(-62, 6, 3, 10.5, { fill: gas ? 'red' : 'paper', stroke: 'ink', line: 0.2 });
      if (gas) d.rect(-66, 0, 14 + xb, 6, { fill: 'red', line: 0, alpha: 0.6 });
      d.shape(function (c) { c.rect(18, -6, 216, 58); c.rect(20, -3, 212, 52); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(40, -7, 70, 5, { fill: 'paper', tone: 0.04, line: 0 });
      /* piston and bolt carrier are one piece */
      d.rect(-50 + xb, 0.6, 96, 4.8, { fill: 'ink', line: 0 }); d.shape(function (c) { G.rp(c, [[40 + xb, -2, 1], [128 + xb, -2, 1], [128 + xb, 12, 1], [96 + xb, 12, 1], [96 + xb, 28, 1], [84 + xb, 28, 1], [84 + xb, 10, 1], [40 + xb, 10, 1]]); }, { tone: 0.92, line: 0.4 });
      G.zig(d, 130 + xb, 5, 226, 5, 24 , 2.4, { open: true, stroke: 'ink', line: 0.2 }); d.rect(128 + xb, 4.3, 100 - xb, 1.4, { fill: 'ink', line: 0 });
      /* bolt: turned by a cam slot in the carrier */
      d.rect(20 + xb, 13, 64, 14, { tone: 0.75, line: 0.4 }); d.rect(20 + xb, 13 - 2.2 * (1 - m.rot), 8, 2.2 * (1 - m.rot) + 0.01, { fill: 'red', line: 0 }).rect(20 + xb, 27, 8, 2.2 * (1 - m.rot) + 0.01, { fill: 'red', line: 0 }); d.rect(21 + xb + (s.ph === 'fire' && s.k < 0.3 ? -2 : 0), 19.2, 62, 1.6, { fill: 'paper', line: 0 });
      /* magazine top, curved because the cartridge is tapered */
      d.push(mo * -0.2 / S * 2, mo / S * 2);
      d.shape(function (c) { c.moveTo(24, 30); c.lineTo(88, 30); c.quadraticCurveTo(84, 62, 70, 86); c.lineTo(6, 78); c.quadraticCurveTo(20, 56, 24, 30); c.closePath(); }, { tone: 0.15, line: 0.45 });
      var nv = Math.min(4, Math.ceil(n / 2)); for (i = nv - 1; i >= 0; i--) G.cart(d, 86 - i * 2.6, 36 + i * 11.6, 0.06 + i * 0.05, C);
      d.pop();
      if (s.ch && s.b <= 0) G.cart(d, 20, 20, 0, C); if (s.spent) G.cart(d, 20 + xb, 20, 0, C, false); if (s.live) G.cart(d, 20 + xb, 20, 0, C);
      if (s.feed) { var f = L.clamp(1 - xb / TR, 0, 1); G.cart(d, L.lerp(86, 20, f), L.lerp(36, 20, Math.min(1, f * 2.2)), 0.06 * (1 - f), C); }
      G.shot(d, s, -30, -68, 20, C, 1, false);
      d.push(150, 40, -1.35 * (1 - hm) + 0.15); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-5, -22, 2], [0, -28, 2], [7, -24, 2], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop();
      d.push(176, 46, -s.p * 0.2); d.poly([[-14, -6], [4, -6], [4, -2], [1, 0], [3, 18], [-1, 18], [-3, 0]], { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { at: function () { return A(-60, 11); }, zoom: 2.2, title: 'Gas port', text: 'A hole drilled up through the barrel wall into the tube above it. For an instant after the bullet passes, gas at very high pressure floods the tube. The port and tube turn red while it does.' },
    { at: function (s) { return A(0 + s.b * TR, 3); }, zoom: 2, title: 'Piston', text: 'A long rod in the gas tube, fixed solidly to the bolt carrier. Gas hits its face and the whole assembly travels the full length of the stroke. This is the long-stroke system.' },
    { at: function (s) { return A(110 + s.b * TR, 4); }, zoom: 2, title: 'Bolt carrier', text: 'A heavy block riding on rails in the receiver. A slot cut in it turns the bolt to unlock as the carrier starts back, then carries the bolt with it. Its weight keeps it going through dirt and ice.' },
    { at: function (s) { return A(24 + s.b * TR, 12); }, zoom: 2.4, title: 'Rotating bolt', text: 'Two lugs, shown red, turn into the front of the receiver to lock. The parts are made with generous clearance between them, so grit has somewhere to go.' },
    { at: function () { return A(50, 60); }, zoom: 2, title: 'Magazine', text: 'Thirty rounds in two columns. It is curved because the cartridge case is tapered, and thirty tapered cases stacked together make an arc.', stats: [['Rounds', '30'], ['Cartridge', '7.62 \u00d7 39 mm']] },
    { at: function (s) { return A(180, 5); }, zoom: 2, title: 'Return spring', text: 'Squeezed as the carrier comes back, it then sends everything forward again. The bolt strips the next round from the magazine and turns to lock.' }
  ]
});
})();
