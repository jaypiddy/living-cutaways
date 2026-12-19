/* IMI Uzi, stock folded. Top: whole gun at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.p9, OX = 10, OY = 262, S = 1.8, TR = 80;
function A(x, y) { return [OX + S * x, OY + S * y]; }
G.make({
  id: 'uzi', title: 'Uzi', maker: 'Israel Military Industries', model: 'Uzi', year: '1954', cart: 'p9', cap: 25, openBolt: true, burst: 4, hud: 9, caseScale: S, grav: 900, caseStop: 720, pause: 1.3,
  view: 'WHOLE GUN \u00b7 STOCK FOLDED \u00b7 MUZZLE \u2190', times: { pull: 0.3, fire: 0.12, open: 0.3, close: 0.3, reload: 2 }, words: { idle: 'READY \u00b7 BOLT HELD OPEN', close: 'BOLT FORWARD', open: 'BLOWN BACK \u00b7 CASE OUT' },
  blurb: 'A submachine gun short enough to carry like a pistol. The trick is the bolt: most of it rides forward over the barrel instead of sitting behind it, so the barrel can reach far back into the body and the magazine can go up through the grip.',
  specs: [['Views', 'Whole gun, action enlarged 1.8\u00d7'], ['Length', '470 mm folded, 640 mm open'], ['Barrel', '260 mm'], ['Weight', '3.5 kg'], ['Magazine', '25 or 32 rounds, 9 \u00d7 19 mm'], ['Rate of fire', '600 a minute']],
  bounds: { x: -100, y: -84, w: 830, h: 610 }, port: function () { var p = A(205, 2); return [p[0], p[1], 130, -430, 8]; }, ejectAt: 0.6,
  draw: function (d, s, rl) {
    var i, xb = s.b * TR, mo = Math.sin(Math.min(1, rl) * Math.PI) * 60;
    /* ---- whole gun ---- */
    d.rect(0, 2, 66, 16, { tone: 0.7, line: 0.9 }); d.rect(64, -5, 26, 30, { fill: 'ink', line: 0 });
    /* receiver, sights in round guards, cocking knob */
    d.rect(90, -23, 350, 63, { tone: 0.82, line: 1.1 }); d.rect(90, -13, 350, 1.2, { fill: 'ink', line: 0 }); d.rect(252, -8, 40, 15, { fill: 'ink', line: 0 }); d.rr(330, -7, 92, 6, 3, { tone: 0.6, line: 0.5 }); d.rr(330, 5, 92, 6, 3, { tone: 0.6, line: 0.5 });
    G.out(d, [[94, -23], [94, -34, 8], [110, -45, 10], [126, -34, 8], [126, -23]], { tone: 0.82, line: 1 }); d.circ(110, -32, 6, { fill: 'paper', line: 0.6 }); d.rect(108.8, -37, 2.4, 10, { fill: 'ink', line: 0 });
    G.out(d, [[398, -23], [398, -36, 8], [416, -48, 12], [434, -36, 8], [434, -23]], { tone: 0.82, line: 1 }); d.circ(416, -34, 7, { fill: 'paper', line: 0.6 }); d.rect(414.5, -38, 3, 8, { fill: 'ink', line: 0 });
    d.rect(183, -28, 8, 6, { fill: 'ink', line: 0 }); d.rr(177, -41, 20, 14, 3, { tone: 0.9, line: 0.8 });
    /* ribbed handguard wrapped round the lower front of the receiver */
    G.out(d, [[92, -3, 3], [217, -3, 3], [217, 40, 4], [92, 40, 4]], { tone: 0.5, line: 1 }); for (i = 0; i < 14; i++) d.line(102 + i * 8, 2, 102 + i * 8, 35, { line: 0.5 });
    /* trigger housing, guard and trigger */
    d.rect(221, 16, 116, 24, { tone: 0.7, line: 0.8 });
    d.poly([[220, 40], [220, 70], [226, 76], [269, 76]], { stroke: 'ink', line: 2.2, open: true }); d.push(254, 42, -s.p * 0.25); d.poly([[-3, 0], [3, 0], [1, 20], [-3, 18]], { fill: 'ink', line: 0 }); d.pop();
    /* folded stock: strut plate along the rear of the receiver, brace, butt plate hanging down behind */
    d.rr(338, 12, 122, 34, 4, { tone: 0.6, line: 0.9 }); d.rr(350, 22, 70, 8, 4, { tone: 0.82, line: 0.5 }); d.poly([[452, 108], [404, 46]], { stroke: 'ink', line: 3.4, open: true });
    G.out(d, [[446, 30, 3], [470, 26, 4], [470, 126, 5], [455, 133, 4], [448, 62, 4]], { tone: 0.6, line: 0.9 });
    /* magazine and grip */
    d.push(0, mo); d.rect(274, 96, 32, 84, { tone: 0.8, line: 0.9 }); d.rect(272, 178, 36, 4, { fill: 'ink', line: 0 }); d.pop();
    G.out(d, [[268, 40, 2], [328, 40, 2], [328, 128, 6], [272, 133, 5]], { tone: 0.55, line: 1 }); d.rect(328, 56, 4, 50, { fill: 'ink', line: 0 }); for (i = 0; i < 6; i++) d.line(284, 84 + i * 7, 318, 84 + i * 7, { line: 0.5 });
    G.shot(d, s, 258, 0, 10, C);
    d.poly([[90, 44], [OX - 40 * S, OY - 16 * S]], { stroke: 'ink', line: 0.6, dash: [4, 4], open: true }); d.poly([[440, 44], [OX + 370 * S, OY - 16 * S]], { stroke: 'ink', line: 0.6, dash: [4, 4], open: true });
    d.text('THE ACTION \u00b7 ENLARGED 1.8 TIMES', OX + 250 * S, OY - 16 * S, 9);
    G.block(d, OX, OY, S, function () {
      /* body shell, open underneath for the magazine and the sear */
      d.shape(function (c) { c.rect(0, -4, 370, 56); c.rect(3, -1, 364, 50); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(186, 46, 38, 8, { fill: 'paper', tone: 0.04, line: 0 }); d.rect(246, 46, 30, 8, { fill: 'paper', tone: 0.04, line: 0 }); d.rect(-1, 8, 6, 20, { fill: 'paper', tone: 0.04, line: 0 });
      /* barrel, reaching halfway back through the body */
      d.rect(-40, 10, 225, 16, { tone: 0.7, line: 0.4 }); d.rect(-40, 13.5, 196, 9, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(156, 12.8, 29, 10.4, { tone: 0.04, fill: 'paper', line: 0.15 }); d.rect(-12, 5, 16, 26, { fill: 'ink', line: 0 });
      /* telescoping bolt: a long hood over the barrel and a block behind the breech */
      d.shape(function (c) { c.rect(120 + xb, 0.5, 130, 8.5); c.rect(185 + xb, 9, 65, 29); }, { tone: 0.92, line: 0.45 });
      d.rect(185 + xb - 1.6, 17.2, 3, 1.6, { fill: 'ink', line: 0 }); d.rect(206 + xb, 32, 10, 6, { fill: 'paper', line: 0.3 });
      /* return spring and its rod, running into the back of the bolt */
      d.rect(214 + xb, 3, 36, 12, { fill: 'paper', line: 0.3 }); G.zig(d, 216 + xb, 9, 366, 9, 22, 4, { open: true, stroke: 'ink', line: 0.22 }); d.rect(216 + xb, 8.3, 150 - xb, 1.4, { fill: 'ink', line: 0 }); d.rect(362, 1, 6, 30, { tone: 0.5, line: 0.3 });
      /* cocking knob on the top cover: it stays forward while the gun fires */
      d.rect(118, -7, 16, 3, { fill: 'ink', line: 0 }); d.circ(126, -9, 4.5, { tone: 0.9, line: 0.35 });
      /* sear behind the magazine, trigger ahead of it */
      d.push(262, 47, s.p * 0.32); d.poly([[-6, -9], [-1, -9], [2, -3], [14, -2], [14, 2], [-6, 2]], { fill: 'ink', line: 0 }); d.pop();
      d.line(178, 60, 262, 50, { stroke: 'ink', line: 0.5, dash: [2, 2] });
      d.push(174, 54, -s.p * 0.22); d.poly([[-4, -2], [4, -2], [2, 22], [-3, 20]], { fill: 'ink', line: 0 }); d.pop();
      d.poly([[140, 52], [140, 78], [146, 84], [184, 84]], { stroke: 'ink', line: 0.9, open: true });
      /* grip, cut open, with the magazine inside it */
      d.shape(function (c) { c.rect(182, 52, 46, 66); c.rect(186, 52, 38, 66); }, { tone: 0.55, line: 0.4, rule: 'evenodd' }); d.rect(228, 62, 4, 40, { fill: 'ink', line: 0 });
      d.push(0, mo / S * 1.6);
      d.rect(187, 38, 36, 84, { tone: 0.12, fill: 'paper', line: 0.35 });
      var n = Math.min(6, s.mag - (s.ph === 'close' && s.feed ? 1 : 0));
      for (i = 0; i < n; i++) G.cart(d, 220, 44 + i * 10.6, 0.04, C);
      if (n > 0) { d.rect(189, 44 + n * 10.6 - 4, 32, 2, { fill: 'red', line: 0 }); G.zig(d, 205, 44 + n * 10.6 - 1, 205, 121, 7, 12, { open: true, stroke: 'ink', line: 0.25 }); }
      d.pop();
      if (s.spent) G.cart(d, 185 + xb, 18, 0, C, false);
      if (s.ph === 'close' && s.feed) { var f = L.clamp(1 - s.b, 0, 1); G.cart(d, L.lerp(220, 185, f), L.lerp(44, 18, Math.min(1, f * 2.2)), 0.04 * (1 - f), C); }
      G.shot(d, s, 180, -40, 18, C, 1, false);
    });
  },
  labels: [
    { at: function (s) { return A(150 + s.b * TR, 5); }, zoom: 1.7, title: 'Telescoping bolt', text: 'The bolt is hollowed out so that its front slides over the back of the barrel like a sleeve. A good part of its weight sits ahead of the breech, around the barrel. That is what makes the whole gun so short.' },
    { at: function () { return A(60, 18); }, zoom: 1.6, title: 'Barrel', text: 'It runs far back into the body, so more than half of it is hidden. The cartridge is chambered directly above the hand that holds the gun, which keeps the weight balanced over the grip.', stats: [['Length', '260 mm']] },
    { at: function (s) { return A(218 + s.b * TR, 26); }, zoom: 2, title: 'Breech block', text: 'The solid part of the bolt behind the cartridge. Nothing locks it to the barrel. Its weight and the spring hold the breech shut for the instant that matters, and the recoil of the shot then throws it back. This is blowback.' },
    { at: function () { return A(264, 44); }, zoom: 2.2, title: 'Sear', text: 'The catch that holds the bolt back when the gun is ready. The chamber stays empty until the trigger is pulled. The trigger drops the catch, the bolt runs forward, picks up a round and fires it as it closes.' },
    { at: function () { return A(310, 9); }, zoom: 1.8, title: 'Return spring', text: 'Squeezed as the bolt is blown back, it throws the bolt forward again. With the trigger held, nothing catches the bolt and the cycle repeats ten times a second.', stats: [['Rate of fire', '600 a minute']] },
    { at: function () { return A(205, 76); }, zoom: 1.7, title: 'Magazine in the grip', text: 'The magazine goes up through the pistol grip, so one hand finds the other in the dark when reloading. The rounds wait just behind the breech and the bolt pushes the top one forward into the barrel.', stats: [['Rounds', '25 or 32'], ['Cartridge', '9 \u00d7 19 mm']] },
    { at: function () { return A(126, -9); }, zoom: 2, title: 'Cocking knob', text: 'Pulled back once to draw the bolt onto the sear. It rides in a slot in the top cover and does not move back and forth with the bolt while the gun fires.' }
  ]
});
})();
