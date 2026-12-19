/* Remington 870, 28 inch barrel. Top: whole gun at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.g12, OX = 330, OY = 330, S = 2.2, TR = 92;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function up(s) { return s.ph === 'open' ? 0 : s.ph === 'close' ? L.clamp((1 - s.b) / 0.45, 0, 1) * (s.b > 0.15 ? 1 : s.b / 0.15) : 0; }
G.make({
  id: 'rem870', title: 'Remington 870', maker: 'Remington', model: 'Model 870', year: '1950', cart: 'g12', cap: 5, hud: 12, caseScale: S, grav: 900, caseStop: 800,
  view: 'WHOLE GUN \u00b7 MUZZLE \u2190', cycleLabel: 'Pump', times: { open: 0.5, close: 0.55, reload: 2 }, words: { open: 'PUMP BACK \u00b7 SHELL OUT', close: 'PUMP FORWARD \u00b7 NEXT SHELL IN' },
  blurb: 'The best-selling shotgun ever made, more than eleven million of them. The wooden grip under the barrel is the handle of the mechanism. Pull it back and the spent shell flies out. Push it forward and a fresh one is lifted and chambered.',
  specs: [['Views', 'Whole gun, action enlarged 2.2\u00d7'], ['Length', 'About 1,230 mm'], ['Barrel', '711 mm (28 in)'], ['Weight', '3.2 to 3.6 kg'], ['Magazine', '4 shells in a tube, 12 gauge']],
  bounds: { x: -150, y: -100, w: 1440, h: 710 }, port: function () { var p = A(60, 2); return [p[0], p[1], 150, -420, 6]; }, ejectAt: 0.75,
  draw: function (d, s, rl) {
    var i, xb = s.b * TR, cu = up(s), n = rl > 0.5 ? 4 : s.mag, hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 3) : (s.spent && s.b <= 0.001) ? 0 : 1, fp = hm < 0.05 ? 2.2 : 0;
    /* ---- whole gun ---- */
    /* profile set out against a gridded photo: pistol-grip stock with a recoil pad, long fore-end, magazine cap ahead of it */
    G.out(d, [[902, 22], [925, 30, 10], [951, 41, 14], [962, 43.5, 8], [985, 38.5, 8], [998, 38, 6], [1212, 60, 2], [1232, 62, 3], [1232, 178, 4], [1225, 181, 3], [1208, 177, 2], [978, 104, 6], [964, 115, 7], [950, 102, 12], [937, 83, 14], [918, 66, 10], [891, 57]], { tone: 0.55, line: 1 });
    d.poly([[1212, 60], [1232, 62], [1232, 178], [1225, 181], [1208, 177]], { fill: 'ink', line: 0 });
    d.rect(0, 0, 706, 21, { tone: 0.7, line: 1 }); d.circ(8, -3, 3, { fill: 'ink', line: 0 }); d.rect(416, 33, 290, 22, { tone: 0.5, line: 0.9 }); d.rr(404, 31, 24, 26, 5, { fill: 'ink', line: 0 }); d.circ(400, 44, 3, { stroke: 'ink', line: 1.2 });
    G.out(d, [[704, 1], [866, 2, 10], [886, 12, 14], [902, 22, 3], [891, 57, 3], [704, 57]], { tone: 0.82, line: 1.1 }); d.rr(724, 9, 63, 20, 9, { tone: 0.3, line: 0.6 }); d.rect(793, 57, 98, 4, { fill: 'ink', line: 0 });
    d.push(xb, 0); G.out(d, [[433, 18, 6], [596, 21, 3], [653, 32, 3], [656, 66, 3], [433, 68, 8], [427, 43, 8]], { tone: 0.55, line: 1 }); for (i = 0; i < 9; i++) d.line(452 + i * 16, 50, 452 + i * 16, 64, { line: 0.6 }); d.rect(656, 40, 60, 4, { fill: 'ink', line: 0 }); d.pop();
    G.out(d, [[838, 61, 2], [887, 61, 3], [888, 74, 8], [874, 88, 10], [852, 88, 12], [838, 72, 8]], { stroke: 'ink', line: 2.4 });
    d.shape(function (c) { c.moveTo(871, 61); c.quadraticCurveTo(878, 72, 873, 83); }, { stroke: 'ink', line: 3, cap: 'round' });
    G.shot(d, s, 694, 0, 10.5, C);
    d.poly([[704, 64], [OX - 110 * S, OY - 38 * S], [OX + 232 * S, OY - 38 * S], [902, 64]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.2 TIMES', OX - 108 * S, OY - 22 * S - 12, 12);
    G.block(d, OX, OY, S, function () {
      /* barrel and chamber above, magazine tube below */
      d.rect(-108, 2, 128, 26, { tone: 0.7, line: 0.4 }); d.rect(-108, 5.5, 128, 19, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(-52, 4.6, 72, 20.8, { tone: 0.04, fill: 'paper', line: 0.15 });
      d.rect(-108, 32, 112, 25, { tone: 0.5, line: 0.35 }); d.rect(-108, 34, 112, 21, { tone: 0.04, fill: 'paper', line: 0 });
      d.shape(function (c) { c.rect(18, -3, 216, 74); c.rect(20, 0, 212, 68); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(4, 30, 16, 28, { fill: 'paper', tone: 0.04, line: 0 }); d.rect(40, -4, 84, 5, { fill: 'paper', tone: 0.04, line: 0 });
      var nt = Math.min(2, n); for (i = 0; i < nt; i++) G.cart(d, 2 - i * 62, 44.5, 0, C); G.zig(d, -108, 44.5, -60 - (nt - 1) * 62 - (nt ? 0 : -60), 44.5, 12, 8, { open: true, stroke: 'ink', line: 0.2 });
      /* action bars from the fore-end to the slide block under the bolt */
      d.rect(-108 + xb, 28.6, 176, 2.6, { fill: 'ink', line: 0 }); d.rect(40 + xb, 26, 70, 9, { tone: 0.6, line: 0.35 });
      /* bolt, with a locking block that rises into the barrel extension */
      d.rect(20 + xb, 5, 96, 20, { tone: 0.9, line: 0.4 }); d.rect(36 + xb, 1 + Math.min(1, s.b * 8) * 4, 16, 6, { fill: 'red', line: 0 });
      /* firing pin: a rod through the bolt, held back from the bolt face by a spring until the hammer hits its rear end */
      d.rect(20 + xb, 13.4, 96, 3.2, { fill: 'paper', line: 0 }); d.rect(86 + xb, 11.6, 24, 6.8, { fill: 'paper', line: 0.2 }); G.zig(d, 87 + xb, 15, 105 + xb - fp, 15, 7, 2.6, { open: true, stroke: 'ink', line: 0.2 });
      d.rect(21.8 + xb - fp, 14.3, 97, 1.4, { fill: 'ink', line: 0 }); d.rect(105 + xb - fp, 12.2, 2.2, 5.6, { fill: 'ink', line: 0 });
      /* shell lifter */
      d.push(118, 58, cu * 0.42); d.rect(-98, -3, 100, 4, { fill: 'ink', line: 0 }); d.pop();
      if (s.ph === 'close' && s.feed) G.cart(d, Math.min(82, 20 + xb), L.lerp(44.5, 15, cu), cu < 1 ? cu * 0.12 : 0, C);
      if (s.ch && s.b <= 0) G.cart(d, 20, 15, 0, C); if (s.spent) G.cart(d, 20 + xb, 15, 0, C, false); if (s.live) G.cart(d, 20 + xb, 15, 0, C);
      G.shot(d, s, -40, -108, 15, C, 1, false);
      /* hammer: pivots under the bolt, swings up and forward onto the rear of the firing pin; the bolt rides back over it to cock it */
      d.push(130, 56, -0.2 + 1.42 * hm); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-5, -34, 1], [-9, -37, 1], [-9, -45, 1], [3, -45, 3], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop(); d.circ(130, 56, 1.6, { fill: 'paper', line: 0 });
      d.push(178, 66, -s.p * 0.2); d.poly([[-14, -5], [4, -5], [4, -2], [1, 0], [3, 18], [-1, 18], [-3, 0]], { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { at: function (s) { return [575 + s.b * TR, 35]; }, zoom: 1.4, title: 'Fore-end', text: 'The pump. It slides back and forth along the magazine tube. Everything else in the gun is driven by this one movement of the supporting hand.' },
    { at: function (s) { return A(-30 + s.b * TR, 30); }, zoom: 2, title: 'Action bars', text: 'Two steel bars, one each side, join the fore-end to the bolt. Earlier pump guns used one. Two stop the mechanism twisting and binding when it is worked hard.' },
    { at: function (s) { return A(44 + s.b * TR, 4); }, zoom: 2.4, title: 'Locking block', text: 'Shown red. When the bolt is fully forward the block is pushed up into a notch in the rear of the barrel, so the barrel and bolt are locked directly to each other. The first movement of the pump pulls it down.' },
    { at: function () { return A(70, 58); }, zoom: 2.2, title: 'Shell lifter', text: 'A hinged tray in the floor of the receiver. A shell released from the magazine lands on it, and as the bolt comes forward the tray swings up and presents the shell to the chamber. Fresh shells are loaded past it, from underneath.' },
    { at: function () { return A(-60, 44.5); }, zoom: 2, title: 'Tube magazine', text: 'Shells lie nose to tail under the barrel, pushed rearward by a spring. Four fit in the standard tube, and a fifth in the chamber.', stats: [['Shells', '4 + 1'], ['Gauge', '12']] },
    { at: function (s) { return A(62 + s.b * TR, 15); }, zoom: 2.4, title: 'Firing pin', text: 'A steel rod running through the bolt. A small spring holds its tip back inside the bolt face, so it cannot touch the shell while the action is being worked. When the trigger releases the hammer, the hammer swings up, hits the back of the pin and drives the tip into the primer.' },
    { at: function () { return A(80, -2); }, zoom: 2, title: 'Ejection port', text: 'The empty shell is thrown out of the right side of the receiver. Loading is from below, so nothing spent crosses the shooter\u2019s line of sight.' }
  ]
});
})();
