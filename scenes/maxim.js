/* Maxim gun. Top: whole gun at true size, muzzle left, without its mount. Below: the action, enlarged. Millimetres. Inside heavily simplified. */
(function () {
var L = LC, G = LG, C = G.C.b303, OX = 250, OY = 420, S = 1.9, TR = 96, LK = 52;
function A(x, y) { return [OX + S * x, OY + S * y]; }
function mv(s) { var rc = Math.min(1, s.b * 4) * 18, xb = L.clamp((s.b - 0.15) / 0.85, 0, 1) * TR; return { rc: rc, xb: xb, th: Math.acos(L.clamp((2 * LK - xb) / (2 * LK), -1, 1)) }; }
G.make({
  id: 'maxim', title: 'Maxim gun', maker: 'Maxim', model: 'Maxim gun', year: '1884', cart: 'b303', cap: 250, belt: true, burst: 5, hud: 11, caseScale: S, grav: 700, caseStop: 900, pause: 1.4,
  view: 'WHOLE GUN \u00b7 MUZZLE \u2190', cycleLabel: 'Pull crank handle', times: { pull: 0.3, fire: 0.14, open: 0.34, close: 0.34, reload: 2 }, words: { open: 'RECOIL \u00b7 LOCK BACK', close: 'LOCK FORWARD' },
  blurb: 'The first gun to load and fire itself. Hiram Maxim used the kick of each shot to do the work: barrel and breech slide back together, a jointed arm folds, the empty case is pulled out and a new round is dragged from a cloth belt. Water around the barrel carries the heat away.',
  specs: [['Views', 'Whole gun, action enlarged 1.9\u00d7'], ['Length', '1,079 mm'], ['Barrel', '673 mm'], ['Weight', '27.2 kg'], ['Belt', '250 rounds'], ['Rate of fire', '550 to 600 a minute']],
  bounds: { x: -60, y: -110, w: 1210, h: 800 }, port: function () { var p = A(40, 74); return [p[0], p[1], -60, 120, 5]; }, ejectAt: 0.85,
  draw: function (d, s, rl) {
    var i, m = mv(s), rc = m.rc, xb = m.xb, jx, jy, bo = (s.shots % 1 + (s.ph === 'open' ? s.b : s.ph === 'close' ? 1 : 0)) % 1 * 0;
    /* ---- whole gun ---- */
    d.rect(0, 22, 60, 18, { tone: 0.7, line: 0.9 }); d.rr(40, -18, 610, 98, 8, { tone: 0.45, line: 1.2 }); for (i = 0; i < 9; i++) d.line(90 + i * 66, -18, 90 + i * 66, 80, { line: 0.5 }); d.rect(300, -26, 22, 8, { fill: 'ink', line: 0 });
    d.rect(648, -26, 380, 122, { tone: 0.8, line: 1.2 }); d.rect(660, -40, 90, 16, { tone: 0.6, line: 0.9 });
    G.out(d, [[1028, -10, 2], [1076, -14, 6], [1079, 30, 8], [1076, 84, 6], [1028, 80, 2]], { stroke: 'ink', line: 5 }); d.rect(1040, 26, 26, 16, { fill: 'ink', line: 0 });
    d.circ(940, 30, 12, { tone: 0.9, line: 0.9 }); d.line(940, 30, 940 + Math.cos(-0.5 - m.th) * 70, 30 + Math.sin(-0.5 - m.th) * 70, { line: 5, cap: 'round' });
    d.shape(function (c) { c.moveTo(752, -34); c.lineTo(790, -34); c.quadraticCurveTo(840, -30, 860, 60); c.lineTo(880, 190); c.lineTo(846, 194); c.lineTo(828, 70); c.quadraticCurveTo(812, 4, 752, -8); c.closePath(); }, { tone: 0.25, line: 0.9 });
    for (i = 0; i < 8; i++) d.circ(850 + i * 3.2, 78 + i * 15, 5.4, { fill: 'paper', stroke: 'ink', line: 0.6 });
    G.shot(d, s, 640, 0, 31, C);
    d.poly([[648, 100], [OX - 96 * S, OY - 62 * S], [OX + 330 * S, OY - 62 * S], [1028, 100]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 1.9 TIMES', OX - 94 * S, OY - 46 * S - 14, 11);
    G.block(d, OX, OY, S, function () {
      /* water jacket and barrel; the barrel slides in it */
      d.rect(-94, -30, 114, 100, { tone: 0.3, line: 0.5 }); d.rect(-94, -26, 110, 92, { tone: 0.12, line: 0 }); for (i = 0; i < 7; i++) d.line(-88 + i * 15, -18 + (i % 2) * 8, -80 + i * 15, -18 + (i % 2) * 8, { line: 0.3 });
      d.shape(function (c) { c.rect(18, -34, 312, 124); c.rect(21, -30, 306, 116); }, { tone: 0.82, line: 0.5, rule: 'evenodd' }); d.rect(20, 66, 40, 26, { fill: 'paper', tone: 0.04, line: 0 });
      d.push(rc, 0);
      d.rect(-94, 10, 124, 20, { tone: 0.7, line: 0.45 }); d.shape(function (c) { c.moveTo(-94, 16); c.lineTo(-32, 16); c.lineTo(-24, 14.2); c.lineTo(30, 14.2); c.lineTo(30, 25.8); c.lineTo(-24, 25.8); c.lineTo(-32, 24); c.lineTo(-94, 24); c.closePath(); }, { tone: 0.04, fill: 'paper', line: 0 });
      /* side plates joining barrel to the crank axle */
      d.rect(30, 6, 250, 3, { fill: 'ink', line: 0 }).rect(30, 31, 250, 3, { fill: 'ink', line: 0 });
      /* lock, and the toggle: connecting rod and crank */
      jx = (100 + xb + 270) / 2; jy = 20 + Math.sin(m.th) * LK * 0.9;
      d.rect(30 + xb, 0, 70, 62, { tone: 0.9, line: 0.5 }); d.rect(31 + xb + (s.ph === 'fire' && s.k < 0.3 ? -2 : 0), 19.2, 66, 1.6, { fill: 'paper', line: 0 });
      d.line(100 + xb, 20, jx, jy, { line: 6, cap: 'round' }).line(jx, jy, 270, 20, { line: 6, cap: 'round' }); d.circ(jx, jy, 4, { fill: 'red', line: 0 }); d.circ(270, 20, 6, { tone: 0.9, line: 0.45 }).circ(100 + xb, 20, 2.6, { fill: 'paper', stroke: 'ink', line: 0.3 });
      /* the lock face carries two cartridges: a fresh one from the belt above, the fired case below */
      var dn = s.ph === 'close' ? 1 : s.ph === 'open' ? L.clamp((s.b - 0.7) / 0.3, 0, 1) : 0, has = s.mag > 0 || s.ph === 'close';
      if (s.ph === 'open' || (s.ph === 'close')) { if (has && s.ph === 'open') G.cart(d, 30 + xb, L.lerp(-14, 20, dn), 0, C); if (s.spent) G.cart(d, 30 + xb, L.lerp(20, 52, dn), 0, C, false); }
      if (s.ch && s.b <= 0) G.cart(d, 30, 20, 0, C); if (s.ph === 'close' && s.feed) G.cart(d, 30 + xb, 20, 0, C);
      G.shot(d, s, -24, -94, 20, C, 1, false);
      d.pop();
      /* feed block and belt across the top; ejection tube at the bottom front */
      d.rect(22, -30, 62, 30, { tone: 0.55, line: 0.45 }); for (i = 0; i < 4; i++) d.circ(34 + i * 14, -14, 5.6, { fill: i === 1 && (s.mag === 0) ? 'ink' : 'paper', stroke: 'ink', line: 0.35 }); d.circ(34 + 14, -14, 1.8, { fill: 'red', line: 0 });
      d.rect(-20, 44, 50, 16, { tone: 0.5, line: 0.4 }); d.rect(-20, 46.2, 50, 11.6, { tone: 0.04, fill: 'paper', line: 0 });
      /* return spring and trigger bar */
      G.zig(d, 60, 78, 250 + rc, 78, 30, 4, { open: true, stroke: 'ink', line: 0.25 }); d.rect(290, 10 + s.p * 0, 30, 5, { fill: 'ink', line: 0 }); d.rect(300 - s.p * 5, 2, 6, 40, { tone: 0.6, line: 0.35 });
    });
  },
  labels: [
    { x: 340, y: 30, zoom: 1.2, title: 'Water jacket', text: 'A brass or steel drum around the barrel holding about four litres of water. Sustained fire boils it, and the steam is piped away. Without it the barrel would be ruined in minutes.' },
    { at: function (s) { return A(-30 + mv(s).rc, 8); }, zoom: 1.8, title: 'Sliding barrel', text: 'The barrel is not fixed. With each shot it slides back a short distance inside the jacket, locked to the breech, before the two part company. A spring pulls it forward again.' },
    { at: function (s) { var m = mv(s); return A((100 + m.xb + 270) / 2 + m.rc, 20 + Math.sin(m.th) * LK * 0.9); }, zoom: 2, title: 'Toggle joint', text: 'A connecting rod and a crank, hinged at the red pin. In a straight line they hold the breech shut against the full force of the cartridge. Recoil turns the crank, the joint folds and the lock is drawn back. The Luger pistol borrowed the idea.' },
    { at: function (s) { var m = mv(s); return A(64 + m.xb + m.rc, 40); }, zoom: 2, title: 'Lock', text: 'The breech block. Its face grips two cartridges at once: a fresh one pulled from the belt above and the fired case from the barrel. On the way back both slide down the face. On the way forward the fresh one enters the barrel and the empty goes out through the tube below.' },
    { at: function () { return A(52, -24); }, zoom: 2, title: 'Feed block', text: 'The cloth belt passes through from one side to the other, seen end-on here. Each recoil stroke moves it along by one cartridge.', stats: [['Belt', '250 rounds'], ['Rate of fire', '550 to 600 a minute']] },
    { x: 1066, y: 34, zoom: 1.4, title: 'Grips and trigger', text: 'Two handles and a thumb plate between them. While the plate is pressed the gun keeps firing, until the belt runs out or the water boils away.' }
  ]
});
})();
