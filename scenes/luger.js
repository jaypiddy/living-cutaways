/* Luger P08, sliced lengthways, muzzle left. Millimetres. Outside sizes true, inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.p9, AX = 0.62, LK = 28;
G.make({
  id: 'luger', title: 'Luger P08', maker: 'DWM', model: 'Pistole 08', year: '1908', cart: 'p9', cap: 9, lockOpen: true, grav: 380,
  blurb: 'The pistol with a knee. Instead of a slide, a jointed arm locks the breech. Recoil drives it into a ramp, the joint snaps upward, and the breech opens.',
  specs: [['View', 'Lengthways section'], ['Length', '222 mm'], ['Barrel', '100 mm'], ['Weight', '871 g'], ['Magazine', '8 rounds, 9 \u00d7 19 mm']],
  bounds: { x: -50, y: -70, w: 320, h: 225 }, port: function (s) { return [112, -4, 30, -190]; }, ejectAt: 0.6,
  draw: function (d, s, rl) {
    var i, rx = Math.min(s.b * 5, 1) * 13, th = L.clamp((s.b - 0.18) / 0.82, 0, 1) * 1.25, back = 2 * LK * (1 - Math.cos(th)), mo = Math.sin(Math.min(1, rl) * Math.PI) * 70;
    var jx = 200 - LK * Math.cos(th), jy = 9 - LK * Math.sin(th), bxk = 144 + back;
    /* frame and raked grip, set out against a photo: thin frame under the receiver, round trigger guard, ears at the rear, backstrap swept in under them */
    d.shape(function (c) {
      G.rp(c, [[79, 19], [186, 19], [196, 6, 3], [203, -5, 2], [212, -6, 3], [217, 0, 3], [218, 24, 2], [214, 28, 2], [200, 30, 4], [191, 36, 6], [189, 44, 8], [200, 60, 30], [218, 90, 40], [222, 108, 6], [216, 122, 6], [206, 127, 3], [182, 130, 4], [178, 124, 3], [166, 97, 40], [151, 70, 40], [137, 57, 8], [128, 54, 3], [122, 58.5, 8], [110, 60.5, 12], [98, 57, 12], [93, 46, 12], [95, 36, 6], [86, 33, 3], [80, 30, 3]]);
      c.moveTo(121.5, 47); c.arc(109.5, 47, 12, 0, Math.PI * 2);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    d.circ(203, 128, 6.5, { tone: 0.85, line: 0.5 });
    d.poly([[129, 22], [161, 22], [217, 112], [185, 124]], { tone: 0.12, fill: 'paper', line: 0.3 });
    d.push(mo * AX, mo);
    d.poly([[130, 24], [160, 24], [215, 112], [186, 122]], { tone: 0.2, line: 0.5 }); d.poly([[183, 122.5], [217, 111], [219, 116], [185, 127.5]], { fill: 'ink', line: 0 });
    var n = rl > 0.5 ? 8 : s.mag, fy = 31 + n * 10.4, hx = 160.5 + (fy - 24) * AX;
    G.zig(d, hx - 15, fy + 4, 199, 114, 6, 9); d.rect(hx - 30, fy, 30, 2.4, { fill: 'red', line: 0 });
    for (i = n - 1; i >= 0; i--) G.cart(d, 159.5 + (36 + i * 10.4 - 24) * AX, 36 + i * 10.4, 0.2, C);
    d.pop();
    d.push(111, 34, -s.p * 0.25); d.shape(function (c) { G.rp(c, [[-3, -4], [3, -4], [3, 4, 2], [5, 12, 5], [2, 19, 1.2], [-1.5, 18, 1.2], [-1, 10, 5], [-3, 4, 2]]); }, { tone: 0.9, line: 0.45 }); d.pop();
    G.zig(d, 198, 64, 216, 110, 12, 2); d.line(204 + rx, 12, 198, 64, { line: 1 });
    /* ramps on the frame that break the toggle */
    d.poly([[188, 19], [197, 5], [203, -5], [207, -5], [207, 19]], { tone: 0.85, line: 0.4 });
    /* barrel and receiver fork: these recoil together 13 mm */
    d.push(rx, 0);
    d.shape(function (c) { G.rp(c, [[0, 1, 1], [13, 1, 1], [15, 2.6], [76, 1.4], [78, -1.5, 1], [100, -1.5], [100, 19], [78, 19, 1], [76, 16.6], [15, 15.4], [13, 17, 1], [0, 17, 1]]); }, { tone: 0.62, line: 0.45 });
    d.rect(0, 4.5, 82, 9, { tone: 0.04, fill: 'paper', line: 0 }); d.rect(81, 4, 19, 10, { tone: 0.04, fill: 'paper', line: 0 });
    d.rect(100, 15, 104, 4, { tone: 0.75, line: 0.45 }); d.rect(192, 2, 12, 14, { tone: 0.75, line: 0.45 }); d.poly([[2, 1], [5, -5], [10, -6.5], [15, 1]], { fill: 'ink', line: 0 });
    if (s.ch && s.b <= 0) G.cart(d, 100, 9, 0, C); if (s.spent && back < 2) G.cart(d, 100, 9, 0, C, false);
    G.shot(d, s, 81, 0, 9, C, 1, false);
    /* breechblock and the two links of the toggle */
    d.rect(100 + back, 3, 44, 12, { tone: 0.85, line: 0.5 }); d.rect(101 + back + (s.ph === 'fire' && s.k < 0.3 ? -2 : 0), 8.2, 36, 1.6, { fill: 'ink', line: 0 });
    d.line(bxk, 9, jx, jy, { line: 4.2, cap: 'round' }).line(jx, jy, 200, 9, { line: 4.2, cap: 'round' });
    d.circ(jx + 1.5, jy - 5, 10, { tone: 0.9, line: 0.5 }).circ(jx + 1.5, jy - 5, 7.6, { line: 0.3, dash: [0.8, 0.8] }).circ(jx + 1.5, jy - 5, 3.6, { fill: 'ink', line: 0 }); d.circ(jx, jy, 1.8, { fill: 'paper', stroke: 'ink', line: 0.3 }); d.circ(bxk, 9, 1.8, { fill: 'paper', stroke: 'ink', line: 0.3 }).circ(200, 9, 1.8, { fill: 'paper', stroke: 'ink', line: 0.3 });
    if (s.spent && back >= 2) G.cart(d, 100 + back, 9, 0, C, false); if (s.live) G.cart(d, 100 + back, 9, 0, C);
    d.pop();
    if (s.feed) { var f = L.ease(L.clamp(1 - back / 38, 0, 1)); G.cart(d, L.lerp(167, 100, f), L.lerp(36, 9, f * f), 0.2 * (1 - f) + 0.25 * Math.sin(f * Math.PI), C); }
    G.shot(d, s, 0, 0, 9, C, 1);
  },
  labels: [
    { at: function (s) { return [200 - LK * Math.cos(L.clamp((s.b - 0.18) / 0.82, 0, 1) * 1.25) + Math.min(s.b * 5, 1) * 13, 9 - LK * Math.sin(L.clamp((s.b - 0.18) / 0.82, 0, 1) * 1.25)]; }, zoom: 2.5, title: 'Toggle joint', text: 'Two links hinged like a knee. Lying flat, slightly past straight, they brace the breechblock against the barrel and nothing can push it open. Hiram Maxim used the same idea in his machine gun.' },
    { x: 199, y: 4, zoom: 3, title: 'Ramp', text: 'Barrel, breech and toggle slide back together about 13 mm. Then the round knobs on the joint ride up these ramps on the frame. Once the knee is bent, the breech is free to open.' },
    { at: function (s) { return [121 + Math.min(s.b * 5, 1) * 13 + 2 * LK * (1 - Math.cos(L.clamp((s.b - 0.18) / 0.82, 0, 1) * 1.25)), 6]; }, zoom: 3, title: 'Breechblock', text: 'Slides in the forked receiver behind the barrel. It holds the striker and the extractor. The empty case is thrown straight up through the open top.' },
    { at: function (s) { return [45 + Math.min(s.b * 5, 1) * 13, 9]; }, zoom: 2, title: 'Barrel', text: 'A slim tapered barrel screwed into the receiver. The army model is 100 mm. Navy and artillery versions were longer.', stats: [['Length', '100 mm']] },
    { x: 211, y: 84, zoom: 2.5, title: 'Recoil spring', text: 'Housed in the back of the grip and joined to the rear of the toggle by a small link. It pulls the knee flat again and drives the next round home.' },
    { at: function () { return [179, 76]; }, zoom: 2, title: 'Magazine', text: 'Eight rounds in a single column. The grip is raked hard, about 55 degrees to the barrel, which is why the pistol points so naturally.', stats: [['Rounds', '8']] }
  ]
});
})();
