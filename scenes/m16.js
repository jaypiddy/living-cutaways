/* M16A1. Top: whole rifle at true size, muzzle left. Below: the action, enlarged. Millimetres. Inside simplified. */
(function () {
var L = LC, G = LG, C = G.C.r556, OX = 120, OY = 340, S = 2.1, TR = 96;
function A(x, y) { return [OX + S * x, OY + S * y]; }
G.make({
  id: 'm16', title: 'M16', maker: 'Colt', model: 'M16A1', year: '1964', cart: 'r556', cap: 21, hud: 10, caseScale: S, grav: 900, caseStop: 780,
  view: 'WHOLE RIFLE \u00b7 MUZZLE \u2190', cycleLabel: 'Pull charging handle', times: { reload: 1.8 },
  blurb: 'Aluminium and plastic where earlier rifles were steel and wood. There is no piston rod. Gas runs back down a thin tube and expands inside the bolt carrier itself, and the return spring sits in the stock, in a straight line behind the barrel.',
  specs: [['Views', 'Whole rifle, action enlarged 2.1\u00d7'], ['Length', '986 mm'], ['Barrel', '508 mm'], ['Weight, unloaded', '2.89 kg'], ['Magazine', '20 rounds, 5.56 \u00d7 45 mm']],
  bounds: { x: -60, y: -120, w: 1110, h: 700 }, port: function () { var p = A(70, 2); return [p[0], p[1], 140, -480, 8]; }, ejectAt: 0.8,
  draw: function (d, s, rl) {
    var i, xb = s.b * TR, rot = L.clamp(s.b / 0.12, 0, 1), n = rl > 0.5 ? 20 : s.mag, gas = s.f >= 0.7 && s.f < 1.6, mo = Math.sin(Math.min(1, rl) * Math.PI) * 70, hm = s.ph === 'fire' ? Math.max(0, 1 - s.k / 0.15) : s.ph === 'open' ? Math.min(1, s.b * 3) : 1;
    /* ---- whole rifle ---- */
    G.out(d, [[752, -4], [790, -6, 6], [980, 4, 4], [986, 40, 14], [980, 70, 3], [960, 70, 3], [800, 30, 10], [752, 30]], { tone: 0.5, line: 1 });
    G.out(d, [[228, -8, 6], [536, -12, 4], [540, 26, 6], [228, 22, 8]], { tone: 0.5, line: 1 });
    d.rect(0, 2, 36, 10, { tone: 0.8, line: 0.8 }); d.rect(34, 3, 200, 8, { tone: 0.7, line: 0.8 }); d.poly([[204, 3], [226, 3], [222, -34], [210, -34]], { fill: 'ink', line: 0 }); d.rect(214, -3, 324, 3, { fill: gas ? 'red' : 'ink', line: 0 });
    G.out(d, [[540, -12], [752, -12], [752, 30, 2], [700, 34, 2], [640, 40, 2], [598, 40, 2], [540, 28, 2]], { tone: 0.82, line: 1.1 }); G.out(d, [[560, -12], [574, -40, 4], [712, -40, 4], [740, -12]], { stroke: 'ink', line: 3.4 });
    G.out(d, [[700, 34, 2], [732, 32, 2], [756, 100, 5], [730, 106, 5]], { tone: 0.5, line: 1 }); G.out(d, [[648, 40, 2], [698, 36, 3], [698, 52, 6], [656, 56, 6]], { stroke: 'ink', line: 2.2 });
    d.push(mo * 0.05, mo); G.out(d, [[598, 40], [640, 40], [646, 118, 2], [604, 120, 2]], { tone: 0.72, line: 1 }); d.pop();
    G.shot(d, s, 540, 0, 7, C);
    d.poly([[540, 44], [OX - 46 * S, OY - 44 * S], [OX + 400 * S, OY - 44 * S], [980, 74]], { stroke: 'ink', line: 0.6, dash: [4, 4] });
    d.text('THE ACTION \u00b7 ENLARGED 2.1 TIMES', OX - 44 * S, OY - 28 * S - 12, 10);
    G.block(d, OX, OY, S, function () {
      d.rect(-44, 10, 64, 20, { tone: 0.7, line: 0.4 }); d.shape(function (c) { c.moveTo(-44, 17); c.lineTo(-26, 17); c.lineTo(-18, 15.2); c.lineTo(20, 15.2); c.lineTo(20, 24.8); c.lineTo(-18, 24.8); c.lineTo(-26, 23); c.lineTo(-44, 23); c.closePath(); }, { tone: 0.04, fill: 'paper', line: 0 });
      /* gas tube: from the port far up the barrel straight into the carrier key */
      d.rect(-44, 1, 110, 3.4, { fill: gas ? 'red' : 'paper', stroke: 'ink', line: 0.25 });
      d.shape(function (c) { c.rect(18, -4, 200, 56); c.rect(20, -1, 198, 50); }, { tone: 0.82, line: 0.4, rule: 'evenodd' }); d.rect(40, 30, 60, 4, { fill: 'paper', tone: 0.04, line: 0 });
      /* buffer tube and spring in the stock, in line with the barrel */
      d.rect(218, 8, 180, 24, { tone: 0.5, line: 0.4 }); d.rect(218, 11, 176, 18, { tone: 0.04, fill: 'paper', line: 0 });
      G.zig(d, 176 + xb + 60, 20, 392, 20, 30, 7, { open: true, stroke: 'ink', line: 0.25 }); d.rect(176 + xb, 12.5, 60, 15, { tone: 0.6, line: 0.35, }); 
      /* bolt carrier with the gas key on top; the bolt inside it is the piston */
      d.shape(function (c) { G.rp(c, [[44 + xb, 9, 1], [176 + xb, 9, 1], [176 + xb, 31, 1], [44 + xb, 31, 1]]); }, { tone: 0.92, line: 0.4 }); d.rect(60 + xb, 0.4, 44, 8.6, { tone: 0.92, line: 0.35 }); d.rect(62 + xb, 1.8, 40, 1.8, { fill: gas ? 'red' : 'paper', line: 0 });
      d.rect(70 + xb, 14, 60, 12, { fill: gas ? 'red' : 'paper', line: 0, alpha: gas ? 0.7 : 1 });
      d.rect(20 + xb + rot * 3, 14, 70, 12, { tone: 0.75, line: 0.4 }); d.rect(20 + xb + rot * 3, 14 - 2 * (1 - rot), 7, 2 * (1 - rot) + 0.01, { fill: 'red', line: 0 }).rect(20 + xb + rot * 3, 26, 7, 2 * (1 - rot) + 0.01, { fill: 'red', line: 0 }); d.rect(21 + xb + (s.ph === 'fire' && s.k < 0.3 ? -2 : 0), 19.2, 150, 1.6, { fill: 'paper', line: 0 });
      d.push(mo * 0.05 / S * 2, mo / S * 2);
      d.rect(34, 34, 64, 60, { tone: 0.15, line: 0.45 }); var nv = Math.min(5, Math.ceil(n / 2)); for (i = nv - 1; i >= 0; i--) G.cart(d, 96, 40 + i * 9.9, 0.03, C);
      d.pop();
      if (s.ch && s.b <= 0) G.cart(d, 20, 20, 0, C); if (s.spent) G.cart(d, 20 + xb, 20, 0, C, false); if (s.live) G.cart(d, 20 + xb, 20, 0, C);
      if (s.feed) { var f = L.clamp(1 - xb / TR, 0, 1); G.cart(d, L.lerp(96, 20, f), L.lerp(40, 20, Math.min(1, f * 2.2)), 0, C); }
      G.shot(d, s, -18, -44, 20, C, 1, false);
      d.push(150, 44, -1.35 * (1 - hm) + 0.15); d.shape(function (c) { G.rp(c, [[-5, 6, 2], [-5, -8, 2], [0, -13, 2], [7, -10, 2], [6, 6, 2]]); }, { fill: 'ink', line: 0 }); d.pop();
      d.push(174, 48, -s.p * 0.2); d.poly([[-14, -4], [4, -4], [4, -1], [1, 1], [3, 16], [-1, 16], [-3, 1]], { fill: 'ink', line: 0 }); d.pop();
    });
  },
  labels: [
    { x: 380, y: -2, zoom: 1.2, title: 'Gas tube', text: 'A thin steel pipe from a port under the front sight back to the receiver. Nothing moves inside it. It only carries gas, and it turns red here when it does.' },
    { at: function (s) { return A(82 + s.b * TR, 4); }, zoom: 2.2, title: 'Gas key', text: 'A small hood bolted on top of the carrier. The end of the gas tube slides inside it. Gas passes through into a chamber within the carrier.' },
    { at: function (s) { return A(110 + s.b * TR, 20); }, zoom: 2, title: 'Bolt carrier', text: 'Gas expands in the space between the carrier and the back of the bolt. The bolt cannot move, so the carrier is pushed rearward. In effect the bolt is the piston and the carrier is the cylinder.' },
    { at: function (s) { return A(24 + s.b * TR, 12); }, zoom: 2.4, title: 'Rotating bolt', text: 'A ring of lugs at the front locks into the barrel itself, not the receiver. That is why the receiver can be light aluminium. A pin riding in a curved slot turns the bolt as the carrier starts back.' },
    { at: function (s) { return A(300, 20); }, zoom: 1.6, title: 'Buffer and spring', text: 'The carrier travels straight back into a tube inside the stock, against a weighted buffer and a long spring. Putting them in line with the barrel means the rifle pushes straight into the shoulder and climbs less.' },
    { at: function () { return A(64, 66); }, zoom: 2, title: 'Magazine', text: 'A straight aluminium box for twenty rounds on the early rifles. The curved thirty-round magazine came later.', stats: [['Rounds', '20'], ['Cartridge', '5.56 \u00d7 45 mm']] }
  ]
});
})();
