# Brutalist Cutaways

Famous machines drawn as animated cross-sections at true size. Pan, zoom, read the numbered parts, and press the controls to run each one. The site is organised in series, one page per category:

| Series | Page | Subject | Scenes |
|---|---|---|---|
| 01 | `index.html` | Consumer electronics, 1961 to 2013 | 14 |
| 02 | `firearms.html` | Firearms, 1873 to 1982 | 15 |

To add a series, copy a page, change its series line, meta row, description and script list, and add a link to the `lc-series` nav on every page.

Plain HTML, CSS and JavaScript. No build step, no dependencies. Fonts load from Google Fonts.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

Deploys to Vercel as a static site with no settings.

## Files

| Path | What |
|---|---|
| `index.html` | Index page, scene viewer, all page styles, and the script order that sets scene numbering |
| `engine.js` | The drawing engine, the halftone renderer, the viewer (pan, zoom, labels, tour, controls) |
| `scenes/*.js` | One file per machine |
| `paper.jpg` | Seamless paper texture, tiled at 512 px |
| `thumb.jpg` | 1200 × 630 share image |

The visual rules (colour, type, spacing, voice) live in the Brutalist Cutaways design system. This README covers the drawings.

## How a picture is made

Every scene is drawn twice per frame, onto two canvases stacked in the stage.

- **Tone canvas.** Greys only, on white. CSS lays a rotated dot screen over it, thresholds the result to pure black and white, and multiplies it onto the paper. Darker grey gives bigger dots.
- **Ink canvas.** Crisp vector on top: outlines, solid black, red, text.

One call draws to both. The options decide which layer each part lands on: `tone` and `grad` go to the tone canvas, `fill` and `line` go to the ink canvas.

The dot screen is locked to the drawing. `LC.dotStyle()` scales the dots with zoom (between half and four times) and moves them with pan. A fixed screen under a moving drawing shimmers.

## Units and coordinates

- World units are **millimetres**. The scale bar and scale ratio depend on it.
- `x` runs right, `y` runs down.
- Outside dimensions should be real. Inside layouts can be simplified; say so in the blurb.
- Tone is a number from `0` (white, no dots) to `1` (solid black).

## Adding a machine

1. Create `scenes/<id>.js` from the template below.
2. Add `<script src="scenes/<id>.js"></script>` to `index.html` in year order. Script order sets the number on each card (01, 02, …). No numbers are stored in scene files.
3. Update the count in `index.html`: the masthead sentence, `lc-count`, and the `description` and `og:description` tags.
4. Regenerate `thumb.jpg` (1200 × 630), because the share image states the count too.
5. Add a row to the scenes table below.
6. Open `index.html#<id>` and check: fit view, each label, each tour stop, each control, 4× speed.

### Template

```js
(function () {
var L = LC, TAU = L.TAU;
L.scene({
  id: 'example',                      // URL hash and file name
  title: 'Example machine',           // card and panel title
  maker: 'Maker', model: 'Model 1', year: '1980',
  blurb: 'One sentence on what is special inside.',
  specs: [['Section', 'Front'], ['Size', '100 × 60 × 20 mm']],
  bounds: { x: -10, y: -10, w: 120, h: 80 },  // world box the fit view frames
  lw: 0.5,          // default line width in mm
  thumbT: 2,        // seconds of simulation before the index thumbnail is drawn

  init: function () { return { on: true, ang: 0 }; },   // fresh state
  update: function (s, dt) { if (s.on) s.ang += dt * 3; },  // dt in seconds; s.t is kept for you
  draw: function (d, s) {
    d.wall(0, 0, 100, 60, 4, 2, 0.3);         // case cut through
    d.ball(50, 30, 15, { line: 0.6 });        // a shaded sphere
    d.spokes(50, 30, 4, 13, 5, s.ang, { line: 0.8 });
    d.text('FRONT', 0, -6, 4);
  },

  labels: [
    { x: 50, y: 30, title: 'Wheel', text: 'What it does, then one fact.', stats: [['Speed', '30 rpm']] },
    { at: function (s) { return [10 + s.ang, 20]; }, zoom: 3, title: 'A moving part', text: '…' }
  ],
  tour: [
    { view: [-10, -10, 120, 80], title: 'The whole thing', text: '…' },
    { view: [30, 10, 40, 40], title: 'The wheel', text: '…', run: function (s) { s.on = true; } }
  ],
  actions: [
    { label: 'Power', state: function (s) { return s.on ? 'On' : 'Off'; },
      on: function (s) { return s.on; }, run: function (s) { s.on = !s.on; } }
  ]
});
})();
```

### Scene fields

| Field | Meaning |
|---|---|
| `bounds` | `{x, y, w, h}` in mm. The fit view and the thumbnail frame this box. |
| `init()` | Returns the state object. Called when the scene opens and for the thumbnail. |
| `update(s, dt)` | Advances state. At 4× it runs four small steps per frame. `s.t` is elapsed time. |
| `draw(d, s)` | Draws one frame with the drawing API below. Must not change state. |
| `labels[]` | Numbered callouts. `x, y` or `at(s)` for a moving part. `zoom` is how far a click on the legend zooms (default 2.2× fit). `stats` are spec rows. |
| `tour[]` | `view: [x, y, w, h]` to frame. `run(s)` optionally starts an action. |
| `actions[]` | Buttons in the Controls grid. `state(s)` is the live text, `on(s)` the pressed look, `disabled(s)` greys it out, `run(s)` acts. |

## Drawing API

`draw(d, s)` gets `d`. Every shape method takes an options object `o` last and returns `d`, so calls chain.

### Shape options

| Option | Layer | Meaning |
|---|---|---|
| `tone` | tone | Grey from 0 to 1. Becomes dots. |
| `grad` | tone | A gradient from `LC.lin()` or `LC.rad()`, stops in tone values. |
| `fill` | ink | `'ink'`, `'red'`, `'paper'`, or any CSS colour. Solid, no dots. |
| `line` | ink | Stroke width in mm. `0` for none. Defaults to the scene's `lw`. |
| `stroke` | ink | Stroke colour, same names as `fill`. Default ink. |
| `alpha` | ink | Opacity for fill and stroke. |
| `dash`, `off` | ink | Dash pattern in mm and its offset. |
| `cap` | ink | Line cap. |
| `rule` | both | `'evenodd'` to cut holes. |
| `open` | both | `poly` only: leave the path open. |

Use `tone` for anything that should read as halftone. Use `fill: 'ink'` for metal and plastic that is cut through. Use `fill: 'red'` only for the live part.

### Shapes

| Call | Draws |
|---|---|
| `rect(x, y, w, h, o)` | Rectangle |
| `rr(x, y, w, h, r, o)` | Rounded rectangle |
| `circ(x, y, r, o)` | Circle |
| `ell(x, y, rx, ry, o)` | Ellipse |
| `poly([[x,y], …], o)` | Polygon, or a polyline with `open: true` |
| `line(x1, y1, x2, y2, o)` | Line |
| `arc(x, y, r, a0, a1, o)` | Arc, radians |
| `shape(build, o)` | Any path: `build(ctx)` gets a canvas context to trace on |

### Shaded solids

Each sets its own gradient. `o.k` scales how dark it gets (default 1).

| Call | Draws |
|---|---|
| `cylH(x, y, w, h, o)` | Cylinder lying left to right |
| `cylV(x, y, w, h, o)` | Cylinder standing up |
| `ball(x, y, r, o)` | Sphere lit from top left |

### Mechanisms and signals

| Call | Draws |
|---|---|
| `wall(x, y, w, h, r, th, tone)` | A case cut through: black wall `th` thick, interior at `tone` (default 0.16) |
| `gear(x, y, r, n, rot, o)` | Gear with `n` teeth at rotation `rot` |
| `spokes(x, y, r0, r1, n, rot, o)` | `n` spokes between two radii |
| `arrow(x1, y1, x2, y2, o)` | Red arrow. `o.line`, `o.head` |
| `flow(pts, t, o)` | Moving dashed line along a path: signals, current, air. Pass `s.t`. `o.speed`, `o.dl` dash length |
| `hatch(x, y, w, h, spacing, o)` | Diagonal hatching clipped to a box |
| `img(canvas, x, y, w, h)` | Draw a canvas onto the ink layer. Used for live screens (Game Boy, Nokia, Macintosh) |

### Text

`text(str, x, y, size, o)` with `size` in mm. Hidden when smaller than `o.min` pixels on screen (default 6), so labels appear as you zoom in.

Options: `align`, `base`, `weight`, `sans: true` for Archivo (default is Plex Mono), `fill`, `bg: true` for a paper backing behind the text.

### Transforms

| Call | Does |
|---|---|
| `push(x, y, rot, sx, sy)` | Save, then translate, rotate (radians) and scale |
| `pop()` | Restore |
| `clip(build)` | Clip both layers to a path. Wrap in `push()` and `pop()` |

### Helpers on `LC`

| Name | Use |
|---|---|
| `LC.approach(v, target, rate, dt)` | Smooth a value toward a target. Use for anything that spins up, settles or fades |
| `LC.ease(t)` | Smoothstep 0 to 1 |
| `LC.lerp(a, b, t)`, `LC.clamp(v, a, b)` | The usual |
| `LC.hash(n)` | Repeatable random number from 0 to 1. Use instead of `Math.random` in `draw` |
| `LC.lin(x0, y0, x1, y1, stops)` | Linear gradient. Stops are `[[pos, tone], …]` |
| `LC.rad(x, y, r0, r1, stops)` | Radial gradient |
| `LC.TAU` | 2π |

## Drawing conventions

- A part that is cut through is solid ink. Interiors and air are tone 0.2 to 0.3.
- Round parts get `cylH`, `cylV` or `ball` so the dots swell across them.
- One or two red things in view at a time. Red is the part in motion or the signal on its way.
- Callout numbers are drawn by the viewer from `labels`. Do not draw your own.
- Label views with mono text in mm (`d.text('FRONT', …)`), 5 to 11 mm depending on scene size.
- No logos or wordmarks on any drawing.
- Live screens draw into an offscreen canvas in `update` or `draw` and go on with `d.img()`.
- Keep motion below about 15 degrees per frame at 30 fps for anything that spins, or it strobes on video and looks wrong at 4×.

## Series 01, consumer electronics

| # | File | Machine | Views | Notable technique |
|---|---|---|---|---|
| 01 | `carousel.js` | Kodak Carousel projector, 1961 | Optical axis section | Phased state machine (lift, turn, drop) |
| 02 | `trinitron.js` | Sony Trinitron, 1968 | Plan section, front, grille detail | Phosphor grid painted per cell with decay |
| 03 | `sl1200.js` | Technics SL-1200, 1972 | Plan with wedge cut, front section, groove inset | Tonearm angle solved from stylus radius |
| 04 | `dynatac.js` | Motorola DynaTAC prototype, 1973 | Front, side section, cell site | Battery pack that slides off the back; drains and charges at 60× real time |
| 05 | `vhs.js` | JVC HR-3300 VHS deck, 1976 | Plan, lid off, two insets | Tape path that morphs from parked to threaded |
| 06 | `atari2600.js` | Atari Video Computer System, 1977 | Plan, side section, television | A playable game drawn row by row; time slowed 150 times to show the beam |
| 07 | `walkman.js` | Sony Walkman TPS-L2, 1979 | Front section | Reel radii that conserve tape length |
| 08 | `cdp101.js` | Sony CDP-101 CD player, 1982 | Plan, side section, disc surface | Disc speed tied to pickup radius; tray that carries the disc |
| 09 | `macintosh.js` | Apple Macintosh 128K, 1984 | Front, side section, mouse | Live 512 × 342 screen, disk eject |
| 10 | `gameboy.js` | Nintendo Game Boy, 1989 | Front, side section | Playable game on a 160 × 144 four-grey screen |
| 11 | `f91w.js` | Casio F-91W, 1989 | Front, pulled-apart section, back | Working watch with three modes; fifteen-stage divider from 32,768 Hz to 1 Hz |
| 12 | `nokia3310.js` | Nokia 3310, 2000 | Front, exploded side | Layers that pull apart, 84 × 48 screen |
| 13 | `fitbit.js` | Fitbit tracker, 2009 | Front, board, slice, base station | Step detection from a simulated accelerometer trace |
| 14 | `phantom.js` | DJI Phantom, 2013 | Plan, side | Per-motor thrust driving tilt and turn |

## Series 02, firearms

`firearms.html` loads `guns.js` before its scenes. `guns.js` (`window.LG`) holds the shared parts: cartridge presets, the cartridge and muzzle-flash drawings, the enlarged action block, the revolver cylinder inset, and `LG.make(def)`, one firing-cycle state machine (idle, pull, fire, open, close, reset, empty, reload) that every scene except the Glock is built on. Long guns show the whole profile at true size with the action enlarged below it. Drawings explain how each action works. Outside sizes are true, the insides are simplified, and none of them is a parts drawing.

| # | File | Firearm | Action shown |
|---|---|---|---|
| 01 | `saa.js` | Colt Single Action Army, 1873 | Single-action revolver, cylinder inset |
| 02 | `win1873.js` | Winchester 1873 | Lever and toggle links, tube magazine |
| 03 | `maxim.js` | Maxim gun, 1884 | Recoil with toggle lock, belt feed |
| 04 | `mauser98.js` | Mauser Gewehr 98, 1898 | Turn bolt |
| 05 | `luger.js` | Luger P08, 1908 | Toggle lock |
| 06 | `m1911.js` | Colt M1911, 1911 | Tilting barrel on a link |
| 07 | `thompson.js` | Thompson, 1921 | Open bolt blowback, drum |
| 08 | `garand.js` | M1 Garand, 1936 | Gas piston, en bloc clip |
| 09 | `ak47.js` | AK-47, 1947 | Long-stroke gas piston |
| 10 | `rem870.js` | Remington 870, 1950 | Pump |
| 11 | `uzi.js` | Uzi, 1954 | Open bolt blowback, telescoping bolt |
| 12 | `sw29.js` | Smith & Wesson Model 29, 1955 | Double-action revolver, cylinder inset |
| 13 | `m16.js` | M16, 1964 | Gas into the bolt carrier |
| 14 | `beretta92.js` | Beretta 92, 1975 | Falling locking block |
| 15 | `glock17.js` | Glock 17, 1982 | Striker fired, tilting barrel (hand-written, not on `LG.make`) |

## Not in this repo

- The 15-second teaser videos (square and 9:16) and their Remotion project.
- The design system.
- The style frames.
