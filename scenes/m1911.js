/* Colt M1911, sliced lengthways, muzzle left. Millimetres. Outside sizes true, inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.a45, TR = 50, AX = 0.3;
G.make({
  id: 'm1911', title: 'Colt M1911', maker: 'Colt', model: 'M1911', year: '1911', cart: 'a45', cap: 8, lockOpen: true,
  blurb: 'John Browning\u2019s army pistol, carried by American forces for 74 years. A hammer does the firing and a small swinging link unlocks the barrel. Nearly every modern pistol, the Glock included, descends from it.',
  specs: [['View', 'Lengthways section'], ['Length', '216 mm'], ['Barrel', '127 mm'], ['Weight, empty', '1,100 g'], ['Magazine', '7 rounds, .45 ACP']],
  bounds: { x: -50, y: -40, w: 310, h: 205 }, port: function (s) { return [118 + s.b * TR, 2, 80, -160]; },
  draw: function (d, s, rl) {
    var i, dx = s.b * TR, bx = Math.min(dx, 3), tilt = L.clamp((dx - 1) / 2, 0, 1) * 0.035, mo = Math.sin(Math.min(1, rl) * Math.PI) * 80;
    var hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 4) : s.ph === 'click' ? 0 : 1;
    /* frame */
    d.shape(function (c) {
      G.rp(c, [[46, 22], [198, 22], [206, 25, 2], [217, 34, 2], [214, 39, 2], [204, 42, 5], [203, 52, 6], [213, 90, 30], [222, 130, 2], [221, 134, 1], [168, 133, 2], [158, 96, 40], [150, 68, 10], [141, 58, 4], [136, 64, 6], [112, 66, 12], [100, 54, 8], [99, 42, 3], [90, 34, 2], [46, 34, 2]]);
      G.rp(c, [[104, 41, 3], [135, 41, 2], [136, 52, 3], [131, 61, 5], [112, 62, 9], [103, 52, 8]]);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    d.poly([[139, 24], [178, 24], [210, 131.5], [169.5, 131.5]], { tone: 0.12, fill: 'paper', line: 0.3 });
    /* magazine */
    d.push(mo * AX, mo);
    d.poly([[140, 28], [177, 28], [207, 129], [170, 129]], { tone: 0.2, line: 0.5 }); d.rect(168, 129, 42, 3.4, { fill: 'ink', line: 0 });
    var n = rl > 0.5 ? 7 : s.mag, fy = 30 + n * 12.3, hx = 175.5 + (fy - 28) * AX;
    G.zig(d, hx - 17, fy + 4, 172 + (127 - 28) * AX, 127, 7, 12);
    d.rect(hx - 34, fy, 34, 2.4, { fill: 'red', line: 0 });
    for (i = n - 1; i >= 0; i--) G.cart(d, 175 + (36 + i * 12.3 - 28) * AX, 36 + i * 12.3, 0.1, C);
    d.pop();
    /* trigger, its bow, sear and hammer */
    d.rect(126 + s.p * 2.6, 41, 5, 18, { tone: 0.9, line: 0.4 }); d.rect(121 + s.p * 2.6, 44, 62, 1.6, { fill: 'ink', line: 0 });
    d.push(184, 38, -s.p * 0.25); d.poly([[-2, 8], [2, 8], [3, -6], [0, -9]], { fill: 'ink', line: 0 }); d.pop();
    d.push(193, 31, -1.0 * hm); d.shape(function (c) { G.rp(c, [[-4, 4, 2], [-4.5, -8, 1], [-8, -17, 1.5], [-2, -22, 2], [6, -19, 2], [4, -8, 2], [5, 4, 2]]); }, { tone: 0.92, line: 0.45 }); d.pop();
    d.circ(193, 31, 1.3, { fill: 'paper', stroke: 'ink', line: 0.35 });
    G.zig(d, 206, 62, 216, 124, 14, 2.2); d.rect(205, 46, 2, 13, { fill: 'ink', line: 0 });
    /* recoil spring under the barrel */
    d.rect(40, 26.4, 58, 1.2, { fill: 'ink', line: 0 }); G.zig(d, 8 + dx, 27, 97, 27, 24, 2.6);
    /* barrel: two ribs on top lock into the slide; the link underneath pulls the rear down */
    d.push(20 + bx, 10.5, tilt); d.push(-20, -10.5);
    d.rect(1, 3, 100, 15, { tone: 0.62, line: 0.45 }); d.rect(100, 2.2, 28, 17, { tone: 0.62, line: 0.45 });
    d.rect(101, 0.6, 4, 2.2, { fill: 'ink', line: 0 }).rect(108, 0.6, 4, 2.2, { fill: 'ink', line: 0 });
    d.poly([[108, 19.2], [124, 19.2], [121, 26], [111, 26]], { tone: 0.62, line: 0.45 });
    d.rect(1, 4.8, 104, 11.4, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(104, 4.2, 24, 12.6, { tone: 0.04, fill: 'paper', line: 0 });
    d.line(1, 4.8, 104, 4.8, { line: 0.3 }).line(1, 16.2, 104, 16.2, { line: 0.3 });
    if (s.ch && dx <= 0) G.cart(d, 127.5, 10.5, 0, C); if (s.spent && dx < 3) G.cart(d, 127.5, 10.5, 0, C, false);
    G.shot(d, s, 104, 1, 10.5, C);
    d.pop(); d.pop();
    d.line(116 + bx, 26, 117, 30.5, { line: 1.3 }); d.circ(117, 30.5, 1.5, { fill: 'ink', line: 0 });
    /* slide */
    d.push(dx, 0);
    d.rect(0, 0, 100, 2.6, { fill: 'ink', line: 0 }).rect(0, 0, 5, 31, { fill: 'ink', line: 0 }).rect(0, 29.4, 38, 1.6, { fill: 'ink', line: 0 }).rect(38, 20.6, 62, 1.4, { fill: 'ink', line: 0 }).rect(36.5, 20.6, 1.6, 10.4, { fill: 'ink', line: 0 });
    d.rect(128, 0, 62, 22, { tone: 0.78, line: 0.5 }); d.rect(130, 8.2, 60, 4.6, { tone: 0.04, fill: 'paper', line: 0.3 });
    var fp = s.ph === 'fire' && s.k < 0.3 ? 2 : 0; d.rect(129 - fp, 9.6, 14, 1.6, { fill: 'ink', line: 0 }).rect(143 - fp, 8.8, 46, 3.4, { fill: 'ink', line: 0 }); G.zig(d, 145 - fp, 10.5, 172, 10.5, 14, 2.2, { open: true, stroke: 'paper', line: 0.35 });
    for (i = 0; i < 9; i++) d.rect(160 + i * 3, 13.5, 1.1, 8.5, { fill: 'ink', line: 0 });
    d.rect(7, -3, 4, 3, { fill: 'ink', line: 0 }).rect(176, -3.5, 8, 3.5, { fill: 'ink', line: 0 }); d.rect(124, 3.4, 6, 1.5, { fill: 'ink', line: 0 });
    if (s.spent && dx >= 3) G.cart(d, 127.5, 10.5, 0, C, false); if (s.live) G.cart(d, 127.5, 10.5, 0, C);
    d.pop();
    if (s.feed) { var f = L.ease(L.clamp(1 - dx / 36, 0, 1)); G.cart(d, L.lerp(177.4, 127.5, f), L.lerp(36, 10.5, f * f), 0.1 * (1 - f) + 0.3 * Math.sin(f * Math.PI), C); }
    G.shot(d, s, 1, 1, 10.5, C, 1);
  },
  labels: [
    { at: function (s) { return [50 + s.b * TR, 1.3]; }, zoom: 2, title: 'Slide', text: 'The steel top half. It rides back on rails after each shot, throws out the empty case, cocks the hammer and brings the next round forward.' },
    { at: function (s) { return [106 + Math.min(s.b * TR, 3), 1.5]; }, zoom: 3, title: 'Locking ribs', text: 'Two ribs on top of the barrel sit in matching grooves inside the slide. While they are engaged, barrel and slide are one piece and the breech cannot open.' },
    { at: function (s) { return [116.5, 28]; }, zoom: 3.5, title: 'Barrel link', text: 'A small link hangs under the chamber on a pin through the frame. As barrel and slide move back together, the link swings and pulls the rear of the barrel down, out of the slide. The Glock replaced it with a fixed ramp.' },
    { x: 196, y: 16, zoom: 2.5, title: 'Hammer', text: 'The pistol is single action. The hammer must already be cocked, by hand or by the slide, and the trigger only lets it go. It strikes a firing pin that runs through the slide.' },
    { x: 128.5, y: 50, zoom: 2.5, title: 'Trigger', text: 'It does not pivot. It slides straight back in the frame, and a loop of steel that passes either side of the magazine carries the push to the sear.' },
    { x: 207, y: 34, zoom: 2.5, title: 'Grip safety', text: 'The curved plate at the top of the backstrap blocks the trigger until a hand squeezes the grip. A separate thumb lever on the side locks the slide and sear.' },
    { at: function () { return [192, 90]; }, zoom: 2, title: 'Magazine', text: 'Seven .45 rounds in a single column, pushed up by a spring. With one more in the chamber the pistol holds eight.', stats: [['Cartridge', '.45 ACP'], ['Rounds', '7']] }
  ]
});
})();
