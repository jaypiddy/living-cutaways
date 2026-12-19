/* M1 Garand. Top: whole rifle at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.s30, OX = 250, OY = 330, S = 2.4, TR = 92;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function mv(s) { return { rot: L.clamp(s.b / 0.15, 0, 1), xb: L.clamp((s.b - 0.12) / 0.88, 0, 1) * TR }; }
G.make({
  id: 'garand', title: 'M1 Garand', maker: 'Springfield Armory', model: 'Rifle, Caliber .30, M1', year: '1936', cart: 's30', cap: 8, lockOpen: true, hud: 11, caseScale: S, grav: 900, caseStop: 800,
  view: 'WHOLE RIFLE \u00b7 MUZZLE \u2190', cycleLabel: 'Pull operating rod', times: { reload: 2 }, words: { empty: 'EMPTY \u00b7 CLIP OUT, BOLT OPEN', reload: 'NEW CLIP IN' },
  blurb: 'The first self-loading rifle issued as standard to an army. Gas bled from the barrel near the muzzle pushes a long rod, the rod turns and opens the bolt, and eight rounds ride in a steel clip that flies out with a ping when the last one is fired.',
  specs: [['Views', 'Whole rifle, action enlarged 2.4\u00d7'], ['Length', '1,100 mm'], ['Barrel', '610 mm'], ['Weight', '4.31 kg and up'], ['Clip', '8 rounds, .30-06']],
  bounds: { x: -60, y: -100, w: 1220, h: 700 }, port: function () { var p = A(80, -4); return [p[0], p[1], 120, -540, 8]; }, ejectAt: 0.85,
  draw: function (d, s, rl) {
    var i, m = mv(s), xb = m.xb, n = rl > 0.55 ? 8 : s.mag, gas = s.f >= 0.85 && s.f < 1.6, hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 3) : s.ph === 'click' || s.ph === 'empty' ? 1 : 1;
    /* ---- whole rifle ---- */
    /* profile set out against a photo: bore line y 7 */
    G.out(d, [[346, -6, 3], [612, -8, 2], [640, 14], [790, 14, 6], [830, 36, 16], [1094, 52, 4], [1100, 110, 20], [1092, 166, 4], [1072, 168, 4], [860, 118, 30], [810, 100, 12], [790, 76, 6], [640, 68, 4], [346, 38, 3]], { tone: 0.55, line: 1 });
    d.rect(40, 0, 310, 14, { tone: 0.6, line: 0.8 }); /* front handguard, wood over the barrel from the gas cylinder back to the lower band */ G.out(d, [[149, -8, 3], [334, -8, 2], [334, 37, 3], [149, 34, 3]], { tone: 0.55, line: 1 }); d.rect(334, -9, 12, 50, { fill: 'ink', line: 0 }); d.rect(143, -9, 7, 44, { fill: 'ink', line: 0 }); d.rect(0, 2, 60, 10, { tone: 0.7, line: 0.9 }); d.rect(12, 14, 134, 20, { tone: 0.8, line: 0.8 }); d.rect(22, -22, 14, 24, { fill: 'ink', line: 0 }); d.rect(612, -8, 180, 24, { tone: 0.82, line: 1 }); d.rect(722, -22, 28, 16, { fill: 'ink', line: 0 });
    d.rect(136 + xb, 16, 520, 4.5, { fill: gas ? 'red' : 'ink', line: 0 }); d.rect(652 + xb, 4, 16, 9, { fill: 'ink', line: 0 });
    G.out(d, [[722, 72, 2], [786, 76, 3], [788, 86, 6], [776, 96, 6], [734, 94, 6], [722, 84, 4]], { stroke: 'ink', line: 2.4 });
    G.shot(d, s, 600, 0, 7, C);
    d.poly([[640, 72], [OX - 60 * S, OY - 38 * S], [OX + 250 * S, OY - 38 * S], [800, 104]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.4 TIMES', OX - 58 * S, OY - 22 * S - 10, 11);
    G.block(d, OX, OY, S, function () {
      d.rect(-58, 4, 78, 20, { tone: 0.7, line: 0.4 }); d.shape(function (c) { c.moveTo(-58, 10); c.lineTo(-44, 10); c.lineTo(-34, 8); c.lineTo(20, 8); c.lineTo(20, 20); c.lineTo(-34, 20); c.lineTo(-44, 18); c.lineTo(-58, 18); c.closePath(); }, { tone: 0.04, fill: 'paper', line: 0 });
      d.shape(function (c) { c.rect(18, 0, 200, 28); c.rect(20, 5, 198, 18); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(30, -1, 100, 7, { fill: 'paper', tone: 0.04, line: 0 });
      /* operating rod under the barrel, its handle hooked to the bolt */
      d.rect(-58 + xb, 27, 190, 4, { fill: gas ? 'red' : 'ink', line: 0 }); d.rect(118 + xb, 2, 14, 29, { fill: 'ink', line: 0 }); G.zig(d, -50, 34, 100 + xb, 34, 34, 1.8, { open: true, stroke: 'ink', line: 0.2 });
      /* clip of eight in the magazine well, lifted by the follower */
      d.rect(22, 31, 92, 52, { tone: 0.12, fill: 'paper', line: 0.4 }); var nv = Math.ceil(n / 2), fy = 38 + nv * 10.6, cu = s.ph === 'empty' ? Math.min(1, s.pt / 0.35) : 0;
      if (rl <= 0 || rl > 0.55) { d.push(0, -cu * 150); if (s.ph !== 'empty' || s.pt < 0.6) { d.rect(100, 34, 14, 46, { tone: 0.8, line: 0.4 }); d.rect(72, 34, 28, 2, { fill: 'ink', line: 0 }).rect(72, 78, 28, 2, { fill: 'ink', line: 0 }); } d.pop(); }
      if (rl > 0 && rl <= 0.55) { d.push(0, -150 + rl / 0.55 * 150); d.rect(100, 34, 14, 46, { tone: 0.8, line: 0.4 }); for (i = 0; i < 4; i++) G.cart(d, 110, 40 + i * 10.6, 0, C); d.pop(); }
      d.rect(26, fy - 3, 84, 2.2, { fill: 'red', line: 0 }); d.line(30, 82, 70, fy - 1, { line: 1 });
      if (rl <= 0 || rl > 0.55) for (i = nv - 1; i >= 0; i--) G.cart(d, 110, 40 + i * 10.6, 0.03, C);
      /* bolt: turns to unlock, then slides */
      d.rect(20 + xb, 7, 92, 14, { tone: 0.9, line: 0.4 }); d.rect(20 + xb, 7 - 2.4 * (1 - m.rot), 9, 2.4 * (1 - m.rot) + 0.01, { fill: 'red', line: 0 }).rect(20 + xb, 21, 9, 2.4 * (1 - m.rot) + 0.01, { fill: 'red', line: 0 });
      d.rect(21 + xb + (s.ph === 'fire' && s.k < 0.3 ? -2 : 0), 13.2, 90, 1.6, { fill: 'paper', line: 0 });
      if (s.ch && s.b <= 0) G.cart(d, 20, 14, 0, C); if (s.spent) G.cart(d, 20 + xb, 14, 0, C, false); if (s.live) G.cart(d, 20 + xb, 14, 0, C);
      if (s.feed) { var f = L.clamp(1 - xb / TR, 0, 1); G.cart(d, L.lerp(110, 20, f), L.lerp(40, 14, Math.min(1, f * 2.2)), 0, C); }
      G.shot(d, s, -34, -58, 14, C, 1, false);
      /* hammer and trigger */
      d.push(150, 52, -1.3 * (1 - hm) + 0.2); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-5, -20, 2], [0, -26, 2], [7, -22, 2], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop();
      d.push(178, 60, -s.p * 0.2); d.poly([[-12, -6], [4, -6], [4, -2], [1, 0], [3, 18], [-1, 18], [-3, 0]], { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { x: 80, y: 24, zoom: 1.4, title: 'Gas cylinder', text: 'A small hole under the barrel, close to the muzzle. As the bullet passes it, gas at high pressure rushes through and shoves a piston back. The piston is the front end of the operating rod.' },
    { at: function (s) { return A(125 + mv(s).xb, 16); }, zoom: 2, title: 'Operating rod', text: 'One long piece of steel from the gas cylinder to the bolt, shown red while gas is driving it. A slot in its handle catches a lug on the bolt, first turning the bolt to unlock it and then carrying it back.' },
    { at: function (s) { return A(24 + mv(s).xb, 5); }, zoom: 2.4, title: 'Rotating bolt', text: 'Two lugs at the front, shown red, turn into recesses in the receiver to lock. The same idea as a bolt-action rifle, with the gas doing the turning.' },
    { at: function () { return A(104, 58); }, zoom: 2, title: 'En bloc clip', text: 'Eight rounds held in a springy steel clip. The whole clip goes into the rifle from the top and stays there. When the eighth round has fired, the clip is thrown out and the bolt stays open for the next one.', stats: [['Rounds', '8'], ['Cartridge', '.30-06 Springfield']] },
    { at: function (s) { return A(66, 36 + Math.ceil(s.mag / 2) * 10.6); }, zoom: 2.2, title: 'Follower', text: 'A sprung plate under the rounds, shown red. It keeps pushing the stack up so the returning bolt always finds a cartridge in its path.' },
    { at: function () { return A(152, 40); }, zoom: 2, title: 'Hammer', text: 'Hidden inside the trigger housing. The bolt pushes it down and cocks it on the way back. The trigger lets it swing up to hit the firing pin.' }
  ]
});
})();
