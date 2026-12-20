// The home title page: an iPhone drawn like a working sketch. Above the
// ragged line its screen is still a pencil wireframe, below it the same
// interface is inked and painted. A pencil is still at it; forget-me-nots
// climb past the frame.
import {
  createSketch,
  COLORS,
  add,
  sub,
  mul,
  norm,
  perp,
  lerp,
  polar,
  rot,
  deg,
  roundedRect,
  polyPath,
  spline,
  resample,
} from "./brush.mjs";

export const width = 620;
export const height = 640;

export function draw() {
  const sk = createSketch({ seed: 2604, width, height });
  const {
    begin,
    rnd,
    gauss,
    inkStroke,
    inkLine,
    pencilLine,
    wash,
    dotWash,
    knockout,
    contourStrokes,
    hatch,
  } = sk;

  // phone geometry, in its own coordinates around the centre
  const C = [292, 300];
  const ANG = deg(-7);
  const T = (p) => add(C, rot(p, ANG));
  const TT = (pts) => pts.map(T);
  const PW = 222;
  const PH = 480;
  const body = roundedRect(-PW / 2, -PH / 2, PW, PH, 38, 10);
  const screen = roundedRect(
    -PW / 2 + 9,
    -PH / 2 + 9,
    PW - 18,
    PH - 18,
    30,
    10,
  );

  // where the pencil stops and the ink begins: a ragged diagonal across the screen
  const splitAt = (x) => -93 - x * 0.9;
  const ragged = [];
  for (let x = -130; x <= 130; x += 7)
    ragged.push([x, splitAt(x) + gauss() * 2.2]);
  const sketchHalf = [[-140, -260], [140, -260], ...ragged.slice().reverse()];
  const inkHalf = [...ragged, [140, 260], [-140, 260]];
  const card = [-86, -158, 172, 104, 14];
  const clip = (id, pts) => `<clipPath id="${id}"><path d="${polyPath(TT(pts))}"/></clipPath>`;
  const defs = clip("sketch-half", sketchHalf) + clip("ink-half", inkHalf) +
    clip("scene", roundedRect(...card)) + clip("glass", screen);
  const line = (points, w, color = COLORS.ink, opacity = 1) =>
    inkStroke(TT(points), { w, color, opacity, tin: 1.4, tout: 2.8 });

  // ---------- cast shadow, hatched in pencil toward the lower right
  begin("shadow");
  const shifted = (dx, dy) => TT(body.map((p) => add(p, [dx, dy])));
  for (const [x, y, opacity] of [[17, 21, 0.15], [12, 14, 0.23], [8, 10, 0.36]])
    wash(shifted(x, y), "#626584", "wash", { smooth: false, opacity });
  hatch(shifted(21, 25), deg(-54), 3.3, {
    pencil: true, w: 0.8, opacity: 0.43, jitter: 0.8, lengthJitter: 0.03,
  });

  // ---------- the sprig behind the phone: stem and lower leaves
  const sprigBase = [500, 628];
  const sprigCtrl = [
    sprigBase,
    [494, 560],
    [480, 480],
    [472, 400],
    [470, 330],
    [462, 262],
  ];
  const sprig = resample(spline(sprigCtrl), 1);
  sk.leaf([492, 560], deg(-28), 92, 26, {
    bend: 0.12,
    color: COLORS.green[2],
    pencil: false,
  });
  sk.leaf([482, 486], deg(-150), 78, 22, {
    bend: -0.12,
    color: COLORS.green[1],
    pencil: false,
  });
  sk.leaf([477, 447], deg(-43), 89, 24, {
    bend: -0.15, color: COLORS.green[0], twist: 0.34,
  });
  sk.leaf([472, 364], deg(-137), 54, 16, {
    bend: -0.19, color: COLORS.green[2],
  });
  sk.leaf([470, 333], deg(-17), 52, 16, { bend: 0.09 });
  begin("sprig-stem");
  sk.greenStem(sprig, 4.6);
  inkStroke(
    sprig.filter((_, i) => i % 2 === 0),
    { w: 1.2, tin: 3, tout: 14, raw: true },
  );
  sk.hairs(sprig, { every: 12 });

  // ---------- a metal rail below the glass, with reflected light at the bevel
  begin("rail");
  const rail = shifted(5, 6);
  knockout(rail, false);
  wash(rail, "#7587a6", "wash", { smooth: false });
  contourStrokes(rail, C, { w: 1.9, pieces: 4 });
  line([[114, -196], [114, -120], [114, 94], [114, 198]], 1.3, "#e6f4ff");
  for (const y of [-183, 166]) {
    line([[109, y], [117, y + 6]], 2.5);
    line([[109, y - 2], [117, y + 4]], 1.1, "#f7f7e7");
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 5; k++)
      dotWash(T([side * (27 + 6 * k), 242.6]), 1.25, "#2a3346");
  }
  line([[-10, 243], [2, 243.1], [15, 243]], 3.4, "#2a3346");
  line([[21, 245], [47, 244.8], [73, 245]], 1.1, "#fdf4d4");

  begin("phone");
  knockout(TT(body), false);
  wash(TT(body), "#b0c1db", "wash", { smooth: false });
  wash(TT(roundedRect(-109, -238, 216, 474, 36)), "#f6f5f2", "wash", { smooth: false });
  wash(TT(roundedRect(-105, -233, 210, 468, 32)), "#616984", "wash", { smooth: false });
  line([[-109, -67], [-108, -177], [-107, -208], [-98, -227], [-80, -237], [-19, -238]], 2.1, "#fffef3");
  line([[108, 91], [108, 193], [106, 215], [99, 227], [79, 237]], 2.3, "#73809b");
  line([[-102, 222], [-90, 233], [-70, 237], [-8, 237]], 1.7, "#fffced");
  hatch(
    TT([
      [PW / 2 - 8, -PH / 2 + 40],
      [PW / 2, -PH / 2 + 60],
      [PW / 2, PH / 2 - 40],
      [PW / 2 - 8, PH / 2 - 20],
    ]),
    deg(-60),
    3.2,
    {
      pencil: true,
      w: 0.7,
      opacity: 0.45,
    },
  );
  begin("paper");
  knockout(TT(screen), false);
  wash(TT(screen), "#fcf8ed", "wash", { smooth: false, opacity: 0.55 });
  begin("reflections", { clip: "glass" });
  for (const [y, h] of [[-291, 45], [-239, 8], [8, 26], [42, 4], [151, 60]]) {
    wash(TT([[-110, y], [110, y - 106], [110, y - 106 + h], [-110, y + h]]),
      "#a5c1e3", "wash", { smooth: false, opacity: 0.14 });
  }
  begin("construction");
  // construction first: the straight edges run on past the corners
  const edge = (a, b) => {
    const u = norm(sub(b, a));
    pencilLine(
      [
        sub(T(a), mul(rot(u, ANG), rnd(8, 16))),
        add(T(b), mul(rot(u, ANG), rnd(8, 16))),
      ],
      { w: 0.8, opacity: 0.38, jitter: 0.4, raw: true },
    );
  };
  edge([-PW / 2 - 1.5, -PH / 2 + 30], [-PW / 2 - 1.5, PH / 2 - 30]);
  edge([PW / 2 + 1, -PH / 2 + 30], [PW / 2 + 1, PH / 2 - 30]);
  edge([-PW / 2 + 30, -PH / 2 - 1.5], [PW / 2 - 30, -PH / 2 - 1.5]);
  edge([-PW / 2 + 30, PH / 2 + 1], [PW / 2 - 30, PH / 2 + 1]);
  for (const [x, y] of [[-111, -240], [111, -240], [-111, 240]]) {
    const sx = Math.sign(x);
    const sy = Math.sign(y);
    pencilLine(TT([[x, y + 13 * sy], [x, y - 58 * sy]]), { w: 0.82, opacity: 0.53 });
    pencilLine(TT([[x + 14 * sx, y], [x - 55 * sx, y]]), { w: 0.9, opacity: 0.53 });
    pencilLine(TT([[x - sx * 6, y + sy * 5], [x + sx * 5, y - sy * 6]]));
  }
  contourStrokes(TT(body), C, { w: 1.9, pieces: 3, gap: deg(14) });
  contourStrokes(TT(screen), C, { w: 1.05, pieces: 2, gap: deg(22) });
  // side buttons
  const button = (x0, y0, y1, side) => {
    const out = side * 3.2;
    const cap = TT([[x0, y0], [x0 + out, y0 + 2], [x0 + out, y1 - 2], [x0, y1]]);
    wash(cap, "#7d8aa6", "ink", { smooth: false, opacity: 0.9 });
    line([[x0 + out * 0.45, y0 + 2], [x0 + out * 0.45, y1 - 6]], 1.1, "#fffde6");
    inkStroke(cap, { w: 1.1, tin: 1, tout: 1 });
  };
  button(-PW / 2, -172, -150, -1);
  button(-PW / 2, -128, -92, -1);
  button(-PW / 2, -80, -44, -1);
  button(PW / 2 + 5, -142, -84, 1);

  // ---------- the screen, first as a pencil wireframe…
  const ui = {
    title: [-84, -175],
    card,
    lines: [
      [-86, -36, 166],
      [-86, -22, 150],
      [-86, -8, 104],
    ],
    tiles: [
      [-86, 12, 82, 70, 12],
      [4, 12, 82, 70, 12],
    ],
    button: [-86, 100, 172, 34, 17],
    tabs: [-60, -20, 20, 60],
  };
  // Paint the miniature first. Masking it with the unfinished paper leaves
  // the same horizon continuous across the graphite / watercolour seam.
  begin("scene", { clip: "scene" });
  const landscape = (ridge, color, opacity = 1) =>
    wash(TT([...ridge, [90, -50], [-90, -50]]), color, "wash", { smooth: false, opacity });
  landscape([[-90, -160], [90, -160]], "#74a7dc");
  landscape([[-90, -144], [12, -136], [90, -125]], "#ffccad", 0.52);
  const sun = [63, -132];
  dotWash(T(sun), 13, "#fff5c3", 0.75, "wash");
  dotWash(T(sun), 10.4, "#ffcd67", 1, "ink");
  line([[56, -139], [62, -142], [68, -141]], 1.3, "#fff6da");
  for (let k = 0; k < 12; k++) {
    const angle = deg(k * 30 + 6);
    line([polar(sun, 13, angle), polar(sun, rnd(15, 19), angle)], 0.94, "#fff7cd");
  }
  const ridge = [[-90, -82], [-53, -101], [-36, -96], [-11, -116], [2, -107],
    [12, -109], [33, -130], [43, -120], [49, -122], [68, -105], [90, -115]];
  landscape(ridge, "#707fb4");
  landscape([[-90, -88], [-18, -96], [12, -104], [23, -100], [47, -111],
    [64, -97], [90, -108]], "#688f9e");
  landscape([[-90, -78], [-16, -100], [20, -86], [48, -94], [90, -99]], "#97b574");
  landscape([[-90, -78], [-9, -85], [18, -80], [50, -85], [79, -95], [90, -92]], "#4e816c");
  landscape([[-90, -66], [-23, -78], [16, -72], [52, -74], [90, -82]], "#abc263");
  wash(TT([[21, -117], [33, -130], [43, -120], [49, -122], [57, -114],
    [49, -118], [44, -115], [35, -122], [36, -117], [30, -122]]),
    "#fff6e3", "ink", { smooth: false });
  line(ridge, 0.82, "#424a67");
  line([[33, -128], [37, -118], [45, -111]], 1, "#52598a");
  for (let i = 0; i < 17; i++) {
    const x = rnd(48, 84);
    const y = rnd(-111, -99);
    line([[x, y], [x + rnd(1, 4), y + 3]], 0.67, "#324778", 0.7);
  }
  // The light path recedes between banks of miniature firs.
  const path = [[-9, -51], [2, -61], [32, -70], [23, -77], [34, -81], [39, -86],
    [37, -81], [29, -77], [41, -69], [18, -59], [12, -51]];
  wash(TT(path), "#ffe6ac", "yellow");
  line(path.slice(0, 6), 1.16, "#fcf4d0");
  for (const [x, y, h] of [[8, -79, 10], [14, -77, 16], [19, -78, 9], [54, -82, 14],
    [61, -81, 19], [65, -82, 12], [72, -79, 24], [80, -76, 17], [49, -63, 23], [58, -59, 31]]) {
    const pine = h > 21 ? "#214f50" : "#365f56";
    line([[x, y - h], [x + 0.4, y]], 1.3, pine);
    for (let i = 1; i < 8; i++) {
      const t = i / 9;
      const yy = y - h * (1 - t);
      for (const sign of [-1, 1]) {
        const reach = h * sign * (0.05 + t * rnd(0.13, 0.23));
        line([[x, yy - 1], [x + reach, yy + h * 0.12]], 0.86 + t * 1.7, pine);
      }
    }
  }
  for (let i = 0; i < 58; i++) {
    const x = rnd(-18, 83);
    const y = rnd(-70, -54);
    if (Math.abs(x + 2.8 * (y + 55) - 3) < 9) continue;
    line([[x, y], [x + rnd(-2, 2), y - rnd(1, 5)]], 0.81, i % 2 ? "#405a3c" : "#fff3ad");
    if (i % 3 === 0) dotWash(T([x, y - 3]), rnd(0.6, 1.35), i % 2 ? "#fff6d8" : "#f9ad55");
  }
  begin("wireframe", { clip: "sketch-half" });
  knockout(TT(roundedRect(...card)), false);
  const sketch = (points, opacity = 0.72, w = 0.94) =>
    pencilLine(TT(points), { w, opacity, jitter: 0.26, raw: true });
  const [cx, cy, cw, ch] = ui.card;
  const wire = roundedRect(...card, 7);
  sketch([...wire, wire[0]], 0.94, 1.2);
  sketch([[cx + 4, cy + 6], [cx + cw - 6, cy + ch - 6]], 0.62);
  sketch([[cx + cw - 6, cy + 6], [cx + 6, cy + ch - 6]], 0.62);
  sketch(ridge, 0.77, 1.05);
  for (const [x, y, s] of [[-60, -127, 1], [-44, -134, 0.75], [-32, -130, 0.5]]) {
    pencilLine(TT([[x - 6 * s, y - 2], [x - 3 * s, y - 2], [x, y],
      [x + 2 * s, y - 3], [x + 6 * s, y - 5]]), { w: 1.1, jitter: 0.14, opacity: 0.89 });
  }
  sketch([[-86, -78], [-16, -100], [20, -86]], 0.59);
  for (let x = -76; x < -10; x += 3)
    sketch([[x, -82], [x + 7, -93 - 0.14 * x + rnd(-2, 2)]], 0.37, 0.68);
  for (const x of [cx, 0, cx + cw])
    sketch([[x, -197], [x, -45]], 0.26, 0.72);
  for (const y of [-190, -174, cy, cy + ch])
    sketch([[-96, y], [97, y]], 0.34, 0.72);
  for (const x of [cx, cx + cw]) sketch([[x - 3, cy + 4], [x + 3, cy - 4]], 0.75);
  // The botanical name, Myosotis, drawn on the same baseline as the guides.
  const script = (points) => pencilLine(
    TT(points.map(([x, y]) => add(ui.title, [1.32 * x - y * 0.28, y]))),
    { w: 1.42, passes: 2, opacity: 0.9, jitter: 0.19 },
  );
  script([[0, -9], [3, -15], [2, 0], [10, -14], [10, -1], [17, -15],
    [16, -3], [17, 0], [20, -7], [20, -1], [22, 0], [26, -8],
    [25, 2], [22, 7], [19, 6], [21, 3], [27, -2], [30, -7]]);
  for (const x of [30, 45])
    script([[x + 4, -7], [x + 1, -8], [x - 1, -3], [x + 1, 0], [x + 4, -2],
      [x + 4, -7], [x + 2, -6], [x + 5, -4], [x + 8, -6]]);
  for (const x of [37, 64])
    script([[x, -5], [x + 3, -9], [x + 2, -6], [x + 4, -2], [x + 2, 0],
      [x - 1, -1], [x + 3, -1], [x + 8, -4]]);
  script([[53, -6], [55, -14], [55, -1], [57, 0], [61, -7], [61, 0], [65, -6]]);
  script([[51, -9], [58, -10]]);
  script([[61, -12], [61.1, -13]]);
  for (let i = 0; i < 2; i++) sketch([[66, -184 + 5 * i], [84, -184 + 5 * i]], 0.87, 1.6);
  ui.lines.forEach(([x, y, w]) => sketch([[x, y], [x + w, y]], 0.85));
  // ---------- …then inked and painted below the line
  begin("built", { clip: "ink-half" });
  const iRect = (r, w = 1) =>
    contourStrokes(
      TT(roundedRect(...r)),
      T([r[0] + r[2] / 2, r[1] + r[3] / 2]),
      { w, pieces: 2, gap: deg(12) },
    );
  iRect(ui.card, 1.4);
  ui.lines.forEach(([x, y, w]) =>
    inkLine(T([x, y]), T([x + w * rnd(0.92, 1), y + rnd(-0.6, 0.6)]), {
      w: 1.3,
      bow: 0.004,
    }),
  );
  begin("graphite-edge");
  sketch(ragged.filter(([x]) => x >= -51 && x <= 80), 0.85, 1.25);
  for (let x = -47; x < 72; x += rnd(2, 4)) {
    const y = splitAt(x);
    sketch([[x - 6, y + rnd(-2, 5)], [x + 5, y - rnd(1, 6)]], 0.55, 0.85);
  }
  begin("tiles");
  // tiles: a pink one with a heart, a butter one with the asterisk
  const [t1, t2] = ui.tiles;
  wash(
    TT(roundedRect(t1[0] + 2, t1[1] + 2, t1[2] - 4, t1[3] - 4, 10)),
    COLORS.pink[1],
    "wash",
    { smooth: false, opacity: 0.75 },
  );
  wash(
    TT(roundedRect(t2[0] + 2, t2[1] + 2, t2[2] - 4, t2[3] - 4, 10)),
    COLORS.butter,
    "wash",
    { smooth: false, opacity: 0.85 },
  );
  for (const [r, color] of [[t1, COLORS.pinkDark], [t2, COLORS.orange]]) {
    const [x, y, w, h] = r;
    wash(TT([[x + 5, y + h - 9], [x + w * 0.6, y + h - 12],
      [x + w - 4, y + 11], [x + w - 5, y + h - 8], [x + w * 0.6, y + h - 4]]),
      color, "wash", { opacity: 0.27 });
    line([[x + 4, y + 15], [x + 9, y + 6], [x + 27, y + 4]], 1.4, "#fffaea");
    for (let k = 0; k < 6; k++) {
      const u = x + w - 26 + k * 3;
      line([[u, y + h - 5], [u + 6, y + h - 13]], 0.75, color, 0.84);
    }
    line([[x + 11, y + 56], [x + 39, y + 56]], 0.9, COLORS.ink, 0.8);
  }
  iRect(t1);
  iRect(t2);
  const heart = (c, s) => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2;
      pts.push(
        add(c, [
          s * 0.06 * 16 * Math.sin(t) ** 3,
          -s *
            0.06 *
            (13 * Math.cos(t) -
              5 * Math.cos(2 * t) -
              2 * Math.cos(3 * t) -
              Math.cos(4 * t)),
        ]),
      );
    }
    return pts;
  };
  const hc = [t1[0] + 22, t1[1] + 24];
  wash(TT(heart(hc, 11)), COLORS.pinkDark, "glaze", { opacity: 0.86 });
  line([[hc[0] - 8, hc[1] - 2], [hc[0] - 6, hc[1] - 5], [hc[0] - 3, hc[1] - 5]], 1.5, "#fff9ec");
  inkStroke(TT(heart(hc, 11)), { w: 1, tin: 1, tout: 2, raw: false });
  const ac = [t2[0] + 22, t2[1] + 24];
  dotWash(T(ac), 10.6, "#f79a38", 0.78, "wash");
  for (let k = 0; k < 4; k++) {
    const a = deg(k * 45 + rnd(-6, 6));
    inkStroke(
      [
        T(polar(ac, 9 * rnd(0.85, 1.1), a)),
        T(polar(ac, 9 * rnd(0.85, 1.1), a + Math.PI)),
      ],
      { w: 1.2, tin: 1, tout: 1.5 },
    );
  }
  [t1, t2].forEach((r) =>
    inkLine(
      T([r[0] + 10, r[1] + 50]),
      T([r[0] + 10 + 50 * rnd(0.7, 1), r[1] + 50]),
      { w: 1, bow: 0.004 },
    ),
  );
  // the button and the tab bar
  wash(
    TT(
      roundedRect(
        ui.button[0] + 1,
        ui.button[1] + 1,
        ui.button[2] - 2,
        ui.button[3] - 2,
        16,
      ),
    ),
    "#547fc4",
    "wash",
    { smooth: false },
  );
  line([[-77, 111], [-68, 105], [-22, 104]], 1.5, "#eff7fb");
  line([[-48, 130], [57, 130], [74, 128], [81, 120]], 1.85, COLORS.blueDark);
  iRect(ui.button, 1.4);
  // A miniature trail winds between two points on the landscape card.
  const trail = [[-46, 119], [-30, 113], [-10, 120], [0, 119], [5, 112],
    [0, 110], [-4, 115], [8, 122], [29, 117], [49, 117]];
  line(trail, 1.55, "#fffdef");
  dotWash(T(trail[0]), 3.2, "#fffdef");
  line([[41, 111], [49, 117], [41, 123]], 1.85, "#fffdef");

  begin("tabs");
  line([[-99, 163], [-5, 163.6], [99, 163]], 0.88, "#525064", 0.66);
  const [home, bloom, mark, user] = ui.tabs;
  line([[home - 10, 185], [home, 176], [home + 10, 185]], 1.5);
  line([[home - 7, 183], [home - 7, 194], [home + 7, 194], [home + 7, 183]], 1.25);
  line([[home, 195], [home, 188]], 2);
  dotWash(T([bloom, 186]), 16, COLORS.blue[3], 0.85, "wash");
  const blossom = Array.from({ length: 51 }, (_, i) => {
    const a = i * Math.PI / 25;
    return polar([bloom, 186], 7.4 + 2.3 * Math.sin(5 * a), a);
  });
  wash(TT(blossom), "#fffbe9", "ink", { smooth: false });
  line(blossom, 1.45, "#263e74");
  dotWash(T([bloom, 186]), 2.8, COLORS.yellow);
  inkStroke(TT([[mark - 6, 195], [mark - 6, 178], [mark + 6, 178], [mark + 6, 195],
    [mark, 190], [mark - 6.5, 195]]), { w: 1.4, raw: true, tin: 1, tout: 1 });
  line(Array.from({ length: 14 }, (_, i) => polar([user, 181], 4.6, i * 0.51)), 1.25);
  line([[user - 9, 195], [user - 6, 189], [user + 5, 189], [user + 9, 195]], 1.4);
  inkLine(T([-34, 218]), T([34, 218]), { w: 2.6, bow: 0.002 });

  // ---------- the dynamic island over everything on the screen
  begin("island");
  wash(TT(roundedRect(-30, -222, 60, 17, 8.5)), "#222432", "ink", { smooth: false });
  dotWash(T([20, -214]), 4.5, "#465375");
  dotWash(T([20, -214]), 3.3, "#101727");
  dotWash(T([19, -215]), 1.25, "#c6ddf7");
  line([[-22, -219], [-16, -220], [8, -220]], 1, "#939db4");
  line([[-75, -209], [-72, -212], [-72, -216], [-76, -216], [-76, -213], [-72, -213]], 1.3);
  for (const y of [-214, -211]) dotWash(T([-69, y]), 0.67, COLORS.ink);
  line([[-63, -218], [-66, -212], [-60, -212]], 1.3);
  line([[-62, -217], [-62, -208]], 1.35);
  line([[-58, -214], [-56, -217], [-56, -208]], 1.32);
  for (let k = 0; k < 4; k++)
    line([[44 + k * 2.6, -209], [44 + k * 2.6, -212 - k * 1.6]], 1.95);
  for (const r of [3.2, 6])
    line([[58 - r, -210 - r * 0.54], [58, -210 - r], [58 + r, -210 - r * 0.54]], 1.25);
  dotWash(T([58, -210]), 1, COLORS.ink);
  const battery = roundedRect(67, -216, 14, 7, 1.8);
  line([...battery, battery[0]], 1.06);
  wash(TT(roundedRect(68.5, -214.5, 10, 4, 0.8)), COLORS.ink, "ink", { smooth: false });
  line([[82, -214], [82, -211]], 1.4);

  // ---------- forget-me-nots in front of the frame
  sk.cyme([464, 270], deg(-104), 200, -1, {
    arc: 0.002,
    coil: 0.12,
    pow: 4,
    flowers: [
      { s: 0.1, ped: 22, R: 26, tilt: 0.93, side: -1 },
      { s: 0.24, ped: 19, R: 23, tilt: 0.81, side: 1 },
      { s: 0.38, ped: 17, R: 21, tilt: 0.9, side: -1 },
      { s: 0.5, ped: 14, R: 17, tilt: 0.56, side: 1 },
    ],
    buds: [
      { s: 0.62, size: 12, color: COLORS.lilac, side: -1 },
      { s: 0.7, size: 11, color: COLORS.pink[0], side: 1 },
      { s: 0.78, size: 9.5, color: COLORS.pink[1] },
      { s: 0.85, size: 8, color: COLORS.pink[2] },
      { s: 0.91, size: 6.5, color: COLORS.pink[0] },
      { s: 0.96, size: 5.2, color: COLORS.pink[1] },
    ],
  });
  sk.cyme([466, 300], deg(-48), 120, 1, {
    coil: 0.13,
    pow: 3.4,
    flowers: [
      { s: 0.2, ped: 18, R: 20, tilt: 0.9, side: 1 },
      { s: 0.42, ped: 14, R: 16.5, tilt: 0.67, side: -1 },
    ],
    buds: [
      { s: 0.6, size: 10.5, color: COLORS.lilac, side: 1 },
      { s: 0.72, size: 9, color: COLORS.pink[1], side: -1 },
      { s: 0.84, size: 7.5, color: COLORS.pink[0] },
      { s: 0.94, size: 5.8, color: COLORS.pink[2] },
    ],
  });

  // ---------- the pencil, still drawing at the edge of the sketch
  begin("pencil-shadow");
  const tip = T([-90, splitAt(-90) + 2]);
  const pdir = norm([-0.62, 0.79]);
  const pside = perp(pdir);
  const P = (along, across) =>
    add(tip, add(mul(pdir, along), mul(pside, across)));
  const hw = 10;
  const coneEnd = 34;
  const bodyEnd = 228;
  const ferrule = 22;
  const eraser = 20;
  const end = bodyEnd + ferrule + eraser;
  const shadow = [P(0, 0), P(coneEnd, -15), P(end - 2, -20), P(end + 1, -3), P(coneEnd, 6)];
  wash(shadow, "#745969", "wash", { smooth: false, opacity: 0.26 });
  hatch(shadow, deg(47), 3.2, { pencil: true, w: 0.7, opacity: 0.5 });
  begin("pencil");
  // knock out the paper under it, then paint: wood, lacquer, metal, rubber
  knockout(
    [
      P(0, 0),
      P(coneEnd, -hw),
      P(bodyEnd + ferrule + eraser, -hw),
      P(bodyEnd + ferrule + eraser + 3, 0),
      P(bodyEnd + ferrule + eraser, hw),
      P(coneEnd, hw),
    ],
    false,
  );
  wash(
    [P(6, -1.6), P(coneEnd, -hw + 0.5), P(coneEnd, hw - 0.5), P(6, 1.6)],
    "#edc495",
    "wash",
    { smooth: false, opacity: 0.9 },
  );
  wash([P(5, 0), P(coneEnd, -hw), P(coneEnd, -2)], "#bb764c", "wash", { smooth: false });
  for (let i = 0; i < 12; i++) {
    const v = rnd(-9, 9);
    inkStroke([P(rnd(8, 15), v * 0.24), P(rnd(26, 34), v)], {
      w: rnd(0.52, 1.06), color: v > 1 ? "#fff6cb" : "#965739", opacity: 0.72,
    });
  }
  wash([P(0, 0), P(9, -2.7), P(8, 2.4)], "#302d36", "ink", { smooth: false });
  inkStroke([P(1, 0), P(8, 1.6)], { color: "#b2b1ad", w: 0.9, tin: 1, tout: 1 });
  wash(
    [P(coneEnd, -hw), P(bodyEnd, -hw), P(bodyEnd, hw), P(coneEnd, hw)],
    "#ffc04e",
    "wash",
    { smooth: false },
  );
  const stripe = (start, stop, near, far, color, opacity) =>
    wash([P(start, near), P(stop, near), P(stop, far), P(start, far)],
      color, "wash", { smooth: false, opacity });
  stripe(coneEnd + 2, bodyEnd, -hw, -3.2, "#c47532", 0.9);
  stripe(coneEnd + 1, bodyEnd, 3.1, hw, "#ffeb9e", 0.94);
  for (let i = 0; i < 18; i++) {
    const v = rnd(-9, 9);
    const u = rnd(40, 196);
    inkStroke([P(u, v), P(u + rnd(9, 30), v + 0.4)], {
      w: rnd(0.5, 1.2), color: v < -4 ? "#8f452d" : "#fffbd7", opacity: 0.78,
    });
  }
  inkLine(P(42, 8), P(177, 8), { w: 1.45, color: "#fffde6", bow: 0.001 });
  inkLine(P(46, -8), P(215, -8), { w: 1.2, color: "#914834", bow: 0.001 });
  // Stamped grade, viewed from the eraser end.
  const stamp = (pts) => inkStroke(pts.map(([x, y]) => P(213 - x, -y)), {
    w: 0.96, tin: 0.5, tout: 0.5, color: "#54302a",
  });
  stamp([[0, -1], [1, -2.3], [3.3, -1.6], [0.2, 2.1], [3.6, 2.1]]);
  stamp([[5, -2], [5, 2]]);
  stamp([[5, -2.2], [8, -1.7], [6.8, 0], [8.6, 1.5], [5, 2.1]]);
  for (const u of [197, 220]) dotWash(P(u, 0), 0.88, "#54302a");
  wash(
    [
      P(bodyEnd, -hw),
      P(bodyEnd + ferrule, -hw),
      P(bodyEnd + ferrule, hw),
      P(bodyEnd, hw),
    ],
    "#c6b59b",
    "wash",
    { smooth: false, opacity: 0.9 },
  );
  wash(
    [
      P(bodyEnd + ferrule, -hw),
      P(bodyEnd + ferrule + eraser, -hw + 0.6),
      P(bodyEnd + ferrule + eraser + 3, 0),
      P(bodyEnd + ferrule + eraser, hw - 0.6),
      P(bodyEnd + ferrule, hw),
    ],
    COLORS.pink[0],
    "wash",
    { smooth: false, opacity: 0.95 },
  );
  stripe(bodyEnd, end - eraser, -hw, -4, "#6a5760", 0.82);
  stripe(bodyEnd, end - eraser, 0, 5, "#fcf7e5", 0.98);
  stripe(end - eraser, end, -hw, -2.5, "#b3405c", 0.67);
  inkLine(P(end - eraser, 5.4), P(end - 2, 5.4), { w: 2.2, color: "#ffd6cb" });
  for (let i = 0; i < 22; i++)
    dotWash(P(rnd(end - 19, end - 1), rnd(-8, 8)), rnd(0.14, 0.68), "#993a59", 0.56);
  // ink: the outline, the facets, the scalloped edge where the lacquer was cut
  inkStroke([P(1, -0.4), P(coneEnd, -hw)], { w: 1.1, tin: 1, tout: 1 });
  inkStroke([P(1, 0.4), P(coneEnd, hw)], { w: 1.2, tin: 1, tout: 1 });
  const scallop = [];
  for (let k = 0; k <= 6; k++)
    scallop.push(P(coneEnd + (k % 2 ? 3.2 : 0), -hw + (k / 6) * hw * 2));
  inkStroke(scallop, { w: 0.9, tin: 1, tout: 1 });
  inkLine(P(coneEnd, -hw), P(bodyEnd + ferrule + eraser, -hw), {
    w: 1.25,
    overshoot: 2,
  });
  inkLine(P(coneEnd + 1, hw), P(bodyEnd + ferrule + eraser, hw), {
    w: 1.6,
    overshoot: 2,
  });
  inkLine(P(coneEnd + 4, -hw * 0.3), P(bodyEnd - 2, -hw * 0.3), {
    w: 0.6,
    layer: "fine",
  });
  inkLine(P(coneEnd + 4, hw * 0.3), P(bodyEnd - 2, hw * 0.3), {
    w: 0.6,
    layer: "fine",
  });
  inkLine(P(bodyEnd, -hw), P(bodyEnd, hw), { w: 1 });
  inkLine(P(bodyEnd + ferrule, -hw), P(bodyEnd + ferrule, hw), { w: 1 });
  for (const u of [bodyEnd + 3, bodyEnd + 6, end - eraser - 6, end - eraser - 3]) {
    inkStroke([P(u, -hw), P(u + 1.8, 0), P(u, hw)], { w: 1.2, tin: 1, tout: 1 });
    inkStroke([P(u - 1, -hw), P(u + 0.8, 0), P(u - 1, hw)], {
      w: 1.3, tin: 1, tout: 1, color: "#fff8d7",
    });
  }
  for (let v = -8; v < 9; v += 2.7)
    dotWash(P(bodyEnd + 12, v), 0.84, "#514954", 0.9);
  inkStroke(
    [
      P(bodyEnd + ferrule + eraser, -hw + 0.4),
      P(bodyEnd + ferrule + eraser + 3.4, 0),
      P(bodyEnd + ferrule + eraser, hw - 0.4),
    ],
    { w: 1.2, tin: 1, tout: 1 },
  );
  // the line it has just drawn, running back along the split
  begin("pencil-mark");
  pencilLine([tip, T([-80, splitAt(-80) + 4]), T([-52, splitAt(-52)])], {
    w: 1.4,
    opacity: 0.92,
    jitter: 0.3,
  });

  // ---------- a few flecks, and the asterisk twice in the margins
  begin("flecks");
  for (const [x, y, r, col] of [
    [118, 96, 2.1, COLORS.pink[0]], [548, 214, 1.8, COLORS.blue[0]],
    [96, 420, 1.5, COLORS.green[0]], [416, 604, 2.4, COLORS.blue[2]],
    [538, 367, 2.5, COLORS.greenDark], [113, 306, 1.8, COLORS.orange],
  ]) {
    dotWash([x, y], r, col, 0.86, "wash");
    for (let k = 0; k < 6; k++)
      dotWash([x + gauss() * 9, y + gauss() * 10], rnd(0.45, 1.2), col, 0.73);
  }
  const asterisk = (c, r, w) => {
    begin("asterisk");
    for (let k = 0; k < 4; k++) {
      const a = deg(k * 45 + rnd(-8, 8));
      inkStroke(
        [
          polar(c, r * rnd(0.8, 1.1), a),
          polar(c, r * rnd(0.8, 1.1), a + Math.PI),
        ],
        { w, tin: 1.5, tout: 2.5, color: "#5d78a8" },
      );
    }
  };
  asterisk([84, 120], 11, 1.6);
  asterisk([560, 470], 8, 1.3);

  return sk.toSVG(defs);
}
