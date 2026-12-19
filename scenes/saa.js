/* Colt Single Action Army, cavalry model, sliced lengthways, muzzle left. Millimetres. Outside sizes true, inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.c45;
function st(s) { var cock = s.ph === 'pull' ? L.ease(Math.min(1, s.k / 0.7)) : 0; return { cock: cock, hm: s.ph === 'pull' ? cock : s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.2) : 0, tr: s.ph === 'pull' ? L.clamp((s.k - 0.78) / 0.22, 0, 1) : s.ph === 'fire' ? 1 : s.ph === 'reset' ? 1 - s.k : 0 }; }
G.make({
  id: 'saa', title: 'Colt Single Action Army', maker: 'Colt', model: 'Model 1873', year: '1873', cart: 'c45', cap: 6, revolver: true, hud: 5,
  view: 'SECTION \u00b7 MUZZLE \u2190', fireLabel: 'Cock and fire', times: { pull: 0.9, fire: 0.25, reload: 2.2 }, words: { pull: 'COCKING \u00b7 CYLINDER TURNS', reload: 'LOADING GATE OPEN' },
  blurb: 'The Peacemaker. Thumbing the hammer back does three jobs at once: it turns the cylinder one sixth of a turn, locks it in line with the barrel, and sets the trigger. The trigger only lets the hammer fall.',
  specs: [['View', 'Lengthways section'], ['Length', '330 mm'], ['Barrel', '190 mm (7\u00bd in)'], ['Weight', '1,048 g'], ['Cylinder', '6 chambers, .45 Colt']],
  bounds: { x: -60, y: -62, w: 420, h: 232 },
  draw: function (d, s, rl) {
    var q = st(s), top = s.mag > 0 && q.cock > 0.5 ? true : (6 - s.mag === 0 && s.ph !== 'fire'), fired = !top;
    /* grip, frame, trigger guard */
    d.shape(function (c) {
      G.rp(c, [[173, -1], [240, -2], [252, 0, 3], [258, 8, 4], [261, 30, 6], [266, 44, 4], [272, 46, 6], [283, 51, 10], [293, 60, 12], [302, 71, 14], [310, 84, 16], [331, 127, 1.5], [330, 129, 1], [274, 129, 1.5], [277, 116, 14], [279.5, 101, 12], [277, 88, 10], [269, 77, 10], [258, 71, 5], [250, 69, 3], [249, 78, 8], [239, 89, 8], [221, 89, 9], [210, 74, 8], [208, 60, 3], [196, 55, 4], [183, 49, 6], [176, 34, 4], [173, 20]]);
      G.rp(c, [[189, 3.4], [234, 3.4], [234, 45.6], [189, 45.6]]);
      G.rp(c, [[215, 63, 3], [244, 65, 3], [244, 75, 7], [236, 85, 8], [223, 85, 8], [214, 74, 7]]);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    /* barrel, front sight, ejector housing */
    d.rect(0, 2, 184, 17, { tone: 0.62, line: 0.5 }); d.rect(0, 4.8, 190, 11.4, { tone: 0.04, fill: 'paper', line: 0 }); d.line(0, 4.8, 184, 4.8, { line: 0.3 }).line(0, 16.2, 184, 16.2, { line: 0.3 });
    d.shape(function (c) { G.rp(c, [[9, 2], [11, -6, 3], [18, -9, 4], [24, -6, 3], [25, 2]]); }, { fill: 'ink', line: 0 }); d.rr(70, 20, 106, 9, 4.5, { tone: 0.5, line: 0.45 }); d.rect(78, 23.8, 94, 1.4, { fill: 'ink', line: 0 }); G.zig(d, 90, 24.5, 170, 24.5, 28, 2.2); d.rect(84, 19, 4, 9, { fill: 'ink', line: 0 });
    /* cylinder: top and bottom chambers cut open */
    d.rect(190, 3.6, 43, 42, { tone: 0.5, line: 0.5 }); d.rect(190, 4.6, 43, 12, { tone: 0.04, fill: 'paper', line: 0.3 }).rect(190, 32.6, 43, 12, { tone: 0.04, fill: 'paper', line: 0.3 });
    d.rect(176, 23, 68, 2.4, { fill: 'ink', line: 0 });
    G.cart(d, 233, 10.6, 0, C, !fired); G.cart(d, 233, 38.6, 0, C, s.mag > 2);
    G.shot(d, s, 198, 0, 10.6, C);
    /* lockwork: hammer, hand, bolt, trigger, mainspring */
    d.push(256, 38, -0.95 * q.hm);
    d.shape(function (c) { G.rp(c, [[-6, 6, 2], [-5, -10, 2], [-13, -24, 1], [-10, -29, 1.5], [-1, -27, 2], [16, -44, 2], [19, -40, 2], [6, -22, 4], [6, 6, 2]]); }, { tone: 0.92, line: 0.5 });
    d.line(-9, 2, -14, -16 - q.hm * 4, { line: 1.6 }); d.pop();
    d.circ(256, 38, 1.5, { fill: 'paper', stroke: 'ink', line: 0.4 });
    d.rect(208, 46.4 + (q.cock > 0.08 && q.cock < 0.8 ? 2.2 : 0), 6, 4, { fill: 'red', line: 0 });
    d.push(238, 60, -q.tr * 0.22); d.poly([[-2, -8], [10, -12], [11, -9], [2, -3], [1, 20], [-2, 20]], { fill: 'ink', line: 0 }); d.pop();
    d.shape(function (c) { c.moveTo(260, 44); c.quadraticCurveTo(284 + q.hm * 5, 70, 300, 116); }, { stroke: 'ink', line: 1.4 });
    /* loading gate, open while reloading */
    if (rl > 0) { d.rect(234, 6 - Math.sin(rl * Math.PI) * 0, 10, 12, { tone: 0.2, line: 0.4 }); G.cart(d, 248 + (1 - Math.sin(rl * Math.PI)) * 0 + 24 * (1 - (rl * 6 % 1)), 10.6, 0, C); }
    /* cylinder from behind */
    d.text('CYLINDER, FROM BEHIND', 30, 54, 4.2); G.cyl(d, s, 62, 110, 34, 9, 6, q.cock - (s.ph === 'pull' ? 0 : 0), 1);
    d.text(s.ph === 'pull' && q.cock < 1 ? 'TURNING' : 'LOCKED', 104, 112, 4.2);
  },
  labels: [
    { x: 262, y: 8, zoom: 2.2, title: 'Hammer', text: 'Pulled back with the thumb until it clicks. A pointed nose on its face reaches through the frame to hit the primer. Careful owners kept it resting on an empty chamber, which made the six-shooter a five-shooter.' },
    { x: 244, y: 30, zoom: 3, title: 'Hand', text: 'A thin finger hinged to the hammer. As the hammer goes back the hand rises, catches a tooth on the back of the cylinder and pushes it round one sixth of a turn.' },
    { x: 211, y: 50, zoom: 3, title: 'Cylinder bolt', text: 'Shown red. It drops out of its notch to let the cylinder turn, then springs back up into the next notch to hold the new chamber exactly in line with the barrel.' },
    { x: 211, y: 24.5, zoom: 2.2, title: 'Cylinder', text: 'Six chambers bored in one block of steel, turning on a pin through its middle. The slice shows the chamber in line with the barrel and the one opposite it.', stats: [['Chambers', '6'], ['Cartridge', '.45 Colt']] },
    { x: 130, y: 24, zoom: 2.2, title: 'Ejector rod', text: 'The cylinder does not swing out. Fired cases are poked out one at a time with this spring-loaded rod, through a gate on the right of the frame, and fresh rounds go in the same way.' },
    { x: 239, y: 72, zoom: 3, title: 'Trigger', text: 'Its tip sits in a notch on the hammer and holds it back. Pulling the trigger does nothing else. That is what single action means.' },
    { x: 96, y: 10.5, zoom: 1.8, title: 'Barrel', text: 'The cavalry model carried a seven and a half inch barrel. Shorter ones went to the artillery and to civilians.', stats: [['Length', '190 mm']] }
  ]
});
})();
