/* Smith & Wesson Model 29, 6.5 inch barrel, sliced lengthways, muzzle left. Millimetres. Outside sizes true, inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.m44;
function st(s) { var cock = s.ph === 'pull' ? L.ease(Math.min(1, s.k / 0.85)) : 0; return { cock: cock, hm: s.ph === 'pull' ? cock * 0.75 : s.ph === 'fire' ? Math.max(0, 0.75 - s.k / 0.2) : 0, tr: s.ph === 'pull' ? L.ease(s.k) : s.ph === 'fire' ? 1 : s.ph === 'reset' ? 1 - s.k : 0 }; }
G.make({
  id: 'sw29', title: 'Smith & Wesson Model 29', maker: 'Smith & Wesson', model: 'Model 29', year: '1955', cart: 'm44', cap: 6, revolver: true, hud: 5,
  fireLabel: 'Pull trigger', times: { pull: 0.7, fire: 0.25, reload: 2.2 }, words: { pull: 'ONE PULL: COCK AND TURN', reload: 'CYLINDER SWUNG OUT' },
  blurb: 'The .44 Magnum, for a time the most powerful production handgun made. One long pull of the trigger turns the cylinder, cocks the hammer and drops it. The cylinder swings out sideways to reload.',
  specs: [['View', 'Lengthways section'], ['Length', '300 mm'], ['Barrel', '165 mm (6\u00bd in)'], ['Weight', '1,276 g with 6 in barrel'], ['Cylinder', '6 chambers, .44 Magnum']],
  bounds: { x: -60, y: -62, w: 400, h: 240 },
  draw: function (d, s, rl) {
    var q = st(s), sw = Math.sin(Math.min(1, rl) * Math.PI) * 34, fired = !(s.mag > 0 && q.cock > 0.5) && !(6 - s.mag === 0 && s.ph !== 'fire');
    d.shape(function (c) {
      G.rp(c, [[162, -3], [228, -3], [234, 2, 3], [238, 20, 4], [252, 30, 8], [268, 50, 14], [306, 120, 8], [302, 134, 5], [246, 138, 5], [241, 126, 5], [239, 84, 8], [224, 92, 6], [190, 93, 12], [175, 74, 8], [172, 59, 2], [158, 57, 2], [156, 46, 2], [162, 30]]);
      G.rp(c, [[170, 1], [214, 1], [214, 46], [170, 46]]);
      G.rp(c, [[183, 59, 3], [221, 59, 3], [223, 72, 8], [213, 87, 8], [193, 87, 10], [181, 72, 8]]);
    }, { tone: 0.6, line: 0.6, rule: 'evenodd' });
    /* barrel with top rib and the shroud under it for the ejector rod */
    d.rect(0, 2, 166, 17, { tone: 0.62, line: 0.5 }); d.rect(8, -2.4, 156, 4.4, { tone: 0.75, line: 0.4 }); d.rect(0, 5, 170, 11, { tone: 0.04, fill: 'paper', line: 0 }); d.line(0, 5, 166, 5, { line: 0.3 }).line(0, 16, 166, 16, { line: 0.3 });
    d.poly([[4, -2.4], [20, -2.4], [20, -8], [14, -8]], { fill: 'ink', line: 0 }); d.rr(112, 19, 54, 9, 3, { tone: 0.62, line: 0.45 }); d.rect(222, -6.5, 10, 4, { fill: 'ink', line: 0 });
    /* cylinder, which drops out of the frame to reload */
    d.push(0, sw);
    d.rect(171, 1.4, 42, 44, { tone: 0.5, line: 0.5 }); d.rect(171, 4.7, 42, 11.6, { tone: 0.04, fill: 'paper', line: 0.3 }).rect(171, 31.7, 42, 11.6, { tone: 0.04, fill: 'paper', line: 0.3 });
    d.rect(118 + (rl > 0.3 && rl < 0.7 ? 14 : 0), 22.6, 100, 1.8, { fill: 'ink', line: 0 });
    if (!(rl > 0.3 && rl < 0.75)) { G.cart(d, 213, 10.5, 0, C, rl > 0.5 || !fired); G.cart(d, 213, 37.5, 0, C, rl > 0.5 || s.mag > 2); }
    d.pop();
    G.shot(d, s, 178, 0, 10.5, C);
    /* lockwork */
    d.push(240, 40, -0.9 * q.hm);
    d.shape(function (c) { G.rp(c, [[-6, 8, 2], [-6, -12, 2], [-9, -24, 1.5], [-5, -30, 2], [3, -28, 2], [16, -38, 2], [19, -33, 2], [8, -20, 4], [7, 8, 2]]); }, { tone: 0.92, line: 0.5 }); d.pop();
    d.circ(240, 40, 1.5, { fill: 'paper', stroke: 'ink', line: 0.4 });
    d.rect(224, 22 - q.cock * 5 * (q.cock < 1 ? 1 : 0), 2.2, 22, { fill: 'ink', line: 0 });
    d.rect(188, 46.6 + (q.cock > 0.08 && q.cock < 0.8 ? 2.2 : 0), 6, 4, { fill: 'red', line: 0 });
    d.push(214, 60, -q.tr * 0.45); d.shape(function (c) { G.rp(c, [[-3, -6, 1], [10, -8, 1], [12, -4, 1], [4, 0, 2], [5, 10, 4], [1, 17, 1.2], [-2.5, 16, 1.2], [-1.5, 8, 4]]); }, { fill: 'ink', line: 0 }); d.pop();
    d.rect(228, 62, 14 - q.tr * 4, 6, { tone: 0.85, line: 0.4 });
    d.shape(function (c) { c.moveTo(244, 48); c.quadraticCurveTo(262 + q.hm * 5, 86, 276, 128); }, { stroke: 'ink', line: 1.4 });
    d.text('CYLINDER, FROM BEHIND', 20, 58, 4.2); G.cyl(d, s, 54, 116, 35, 9, 6, q.cock, -1);
    d.text(rl > 0 ? 'OPEN' : s.ph === 'pull' && q.cock < 1 ? 'TURNING' : 'LOCKED', 97, 118, 4.2);
  },
  labels: [
    { x: 216, y: 66, zoom: 2.5, title: 'Trigger', text: 'Double action. As it comes back it lifts the hand to turn the cylinder and levers the hammer back at the same time. Near the end of the pull the hammer slips off and falls. The hammer can also be thumbed back first for a lighter pull.' },
    { x: 246, y: 12, zoom: 2.2, title: 'Hammer', text: 'Driven by a long leaf spring in the grip. It never rests on the primer: a sliding block under it only lets it reach the firing pin while the trigger is held back.' },
    { x: 225, y: 30, zoom: 3, title: 'Hand', text: 'A slim pawl hinged to the trigger. It rises through a slot in the frame and pushes the star at the back of the cylinder round one sixth of a turn.' },
    { x: 191, y: 50, zoom: 3, title: 'Cylinder stop', text: 'Shown red. It drops to free the cylinder as the pull begins and snaps up into the next notch before the hammer falls.' },
    { at: function () { return [192, 23.5]; }, zoom: 2.2, title: 'Cylinder', text: 'Six chambers for a cartridge loaded far hotter than the .44 Special it grew from. It rides on a hinged arm, the crane, and swings out to the left. One push on the rod under the barrel ejects all six cases together.', stats: [['Chambers', '6'], ['Cartridge', '.44 Magnum']] },
    { x: 84, y: 10.5, zoom: 1.8, title: 'Barrel', text: 'Six and a half inches on the classic version, with a rib along the top and a shroud underneath that protects the ejector rod.', stats: [['Length', '165 mm']] }
  ]
});
})();
