/* Beretta 92, sliced lengthways, muzzle left. Millimetres. Outside sizes true, inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.p9, TR = 46, AX = 0.27, P = 4.9;
G.make({
  id: 'beretta92', title: 'Beretta 92', maker: 'Beretta', model: '92', year: '1975', cart: 'p9', cap: 16, lockOpen: true,
  blurb: 'The open-topped Italian pistol that replaced the M1911 in American service. Its barrel never tilts. A wedge under the chamber drops to let the slide go, so the barrel only moves straight back and forth.',
  specs: [['View', 'Lengthways section'], ['Length', '217 mm'], ['Barrel', '125 mm'], ['Weight, empty', '950 g'], ['Magazine', '15 rounds, 9 \u00d7 19 mm']],
  bounds: { x: -50, y: -40, w: 310, h: 205 }, port: function (s) { return [112 + s.b * TR, 0, 60, -170]; },
  draw: function (d, s, rl) {
    var i, dx = s.b * TR, bx = Math.min(dx, 7), drop = L.clamp((dx - 4) / 3, 0, 1) * 3.2, mo = Math.sin(Math.min(1, rl) * Math.PI) * 84;
    var da = s.shots === 0 && s.ph === 'pull', hm = da ? s.p * 0.8 : s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 4) : s.shots === 0 || s.ph === 'click' ? 0 : 1;
    d.shape(function (c) {
      G.rp(c, [[10, 22], [196, 22], [204, 25, 2], [217, 31, 1.5], [215, 37, 1.5], [200, 42, 6], [198, 56, 8], [206, 96, 40], [217, 126, 4], [212, 134, 2], [161, 134, 2], [141, 84, 12], [134, 70, 5], [126, 77, 6], [104, 77, 10], [95, 64, 8], [94, 42, 2], [88, 38, 1], [12, 38, 2], [10, 34]]);
      G.rp(c, [[99, 43, 3], [127, 43, 2], [128.5, 60, 4], [124, 73, 6], [106, 73, 8], [99, 62, 6]]);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    d.poly([[134, 24], [168, 24], [197.5, 133], [163.5, 133]], { tone: 0.12, fill: 'paper', line: 0.3 });
    d.push(mo * AX, mo);
    d.poly([[135, 27], [167, 27], [195, 131], [163, 131]], { tone: 0.2, line: 0.5 }); d.rect(160, 131, 40, 3.6, { fill: 'ink', line: 0 });
    var n = rl > 0.5 ? 15 : s.mag, fy = 32.6 + n * P, hx = 166 + (fy - 27) * AX;
    G.zig(d, hx - 15, fy + 4, 164 + 101 * AX - 14, 128, 7, 11); d.rect(hx - 30, fy, 30, 2.4, { fill: 'red', line: 0 });
    for (i = n - 1; i >= 0; i--) if ((n - 1 - i) % 2 === 0) G.cart(d, 165.5 + (33 + i * P - 27) * AX, 33 + i * P, 0.12, C);
    d.pop();
    /* double-action trigger, the bar to the hammer, and the hammer */
    d.push(116, 41, -s.p * 0.3); d.shape(function (c) { G.rp(c, [[-3, -6], [3, -6], [3.4, 4, 2], [5, 13, 5], [1.5, 22, 1.2], [-2, 21, 1.2], [-1, 12, 5], [-3.4, 4, 2]]); }, { tone: 0.9, line: 0.45 }); d.pop();
    d.rect(117 + s.p * 4, 33, 67, 1.8, { fill: 'ink', line: 0 }).rect(182 + s.p * 4, 28.5, 3, 6.5, { fill: 'ink', line: 0 }); d.circ(116, 41, 1.3, { fill: 'paper', stroke: 'ink', line: 0.35 });
    d.push(191, 31, -1.0 * hm); d.shape(function (c) { G.rp(c, [[-4, 5, 2], [-4.5, -8, 1], [-7, -18, 3], [0, -23, 3], [6, -18, 3], [4, -8, 2], [5, 5, 2]]); }, { tone: 0.92, line: 0.45 }); d.circ(-0.5, -17, 2.2, { fill: 'paper', stroke: 'ink', line: 0.3 }); d.pop();
    d.circ(191, 31, 1.3, { fill: 'paper', stroke: 'ink', line: 0.35 }); G.zig(d, 197, 62, 207, 124, 14, 2.2);
    /* recoil spring */
    d.rect(8 + dx, 23.4, 84 - dx, 1.2, { fill: 'ink', line: 0 }); G.zig(d, 9 + dx, 24, 91, 24, 24, 2.4);
    /* barrel, straight-line travel, with the locking wedge underneath */
    d.push(bx, 0);
    d.rect(1, 3.2, 97, 13.6, { tone: 0.62, line: 0.45 }); d.rect(98, 2, 28, 16.5, { tone: 0.62, line: 0.45 });
    d.rect(1, 5.5, 105, 9, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(105, 5, 21, 10, { tone: 0.04, fill: 'paper', line: 0 });
    d.line(1, 5.5, 105, 5.5, { line: 0.3 }).line(1, 14.5, 105, 14.5, { line: 0.3 });
    d.poly([[96, 18.5 + drop], [114, 18.5 + drop], [112, 24.5 + drop], [99, 24.5 + drop]], { fill: drop > 1 ? 'ink' : 'red', line: 0 });
    if (s.ch && dx <= 0) G.cart(d, 125.5, 10, 0, C); if (s.spent && dx < 7) G.cart(d, 125.5, 10, 0, C, false);
    G.shot(d, s, 105, 1, 10, C, 1, false);
    d.pop();
    /* slide: a bridge at the muzzle, open over the barrel, solid behind the breech */
    d.push(dx, 0);
    d.rect(0, 0, 14, 22, { tone: 0.78, line: 0.5 }); d.rect(1, 3.2, 13, 13.6, { tone: 0.04, fill: 'paper', line: 0 });
    d.rect(14, 19.4, 112, 2.6, { fill: 'ink', line: 0 });
    d.rect(126, 0, 68, 22, { tone: 0.78, line: 0.5 }); d.rect(128, 8, 66, 4.4, { tone: 0.04, fill: 'paper', line: 0.3 });
    var fp = s.ph === 'fire' && s.k < 0.3 ? 2 : 0; d.rect(127 - fp, 9.4, 14, 1.6, { fill: 'ink', line: 0 }).rect(141 - fp, 8.6, 52, 3.2, { fill: 'ink', line: 0 });
    for (i = 0; i < 9; i++) d.rect(162 + i * 3, 13.5, 1.1, 8.5, { fill: 'ink', line: 0 });
    d.rect(5, -3, 4, 3, { fill: 'ink', line: 0 }).rect(178, -3.5, 8, 3.5, { fill: 'ink', line: 0 }); d.rect(122, 3.2, 6, 1.5, { fill: 'ink', line: 0 });
    if (s.spent && dx >= 7) G.cart(d, 125.5, 10, 0, C, false); if (s.live) G.cart(d, 125.5, 10, 0, C);
    d.pop();
    if (s.feed) { var f = L.ease(L.clamp(1 - dx / 34, 0, 1)); G.cart(d, L.lerp(167.2, 125.5, f), L.lerp(33, 10, f * f), 0.12 * (1 - f) + 0.3 * Math.sin(f * Math.PI), C); }
    G.shot(d, s, 1, 1, 10, C, 1);
  },
  labels: [
    { at: function (s) { return [60 + Math.min(s.b * TR, 7), 4]; }, zoom: 2, title: 'Exposed barrel', text: 'The slide has no roof over the barrel. Empty cases have a clear way out, and less metal moves with each shot.', stats: [['Length', '125 mm']] },
    { at: function (s) { return [105 + Math.min(s.b * TR, 7), 21.5]; }, zoom: 3.5, title: 'Locking block', text: 'A wedge under the chamber, shown red while it is locked. Its two wings sit in slots in the slide. After a few millimetres of travel a pin knocks it down and the slide is free. The barrel only ever moves in a straight line.' },
    { at: function (s) { return [160 + s.b * TR, 4]; }, zoom: 2, title: 'Slide', text: 'A short bridge at the muzzle, two side rails, and a solid block behind the breech that carries the firing pin and extractor.' },
    { x: 195, y: 14, zoom: 2.5, title: 'Hammer', text: 'Double action for the first shot: a long pull cocks the hammer and then drops it. After that the slide leaves it cocked, and the pull is short and light.' },
    { x: 150, y: 34, zoom: 2.5, title: 'Trigger bar', text: 'A strip along the side of the frame links the trigger to the hammer. Watch the first shot of each magazine: the bar draws the hammer back before letting it go.' },
    { at: function () { return [179, 96]; }, zoom: 2, title: 'Magazine', text: 'Fifteen rounds in two staggered columns. The slice shows the nearer column, so you see every second round.', stats: [['Rounds', '15']] }
  ]
});
})();
