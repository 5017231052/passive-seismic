// Shared by all equations of The Math: helpers for the scenes, numbers for the formulas, and the list of equations.

const DEGREE = Math.PI / 180;
const square = v => v * v;
const exp = Math.exp;
const sin = Math.sin;
const cos = Math.cos;
const PI = Math.PI;

// numbers and units inside a LaTeX formula
const mathNumber = (v, d = 0) => formatNumber(v, d).replace(/,/g, '{,}');
const unit = s => `\\,\\text{${s}}`;

const drawArrow = (ctx, a, b, c, d, col, w = 2.5) => {
  const t = Math.atan2(d - b, c - a);
  drawLine(
    ctx,
    [
      [a, b],
      [c, d],
    ],
    col,
    w,
  );
  ctx.beginPath();
  ctx.moveTo(c, d);
  ctx.lineTo(c - 10 * Math.cos(t - 0.45), d - 10 * Math.sin(t - 0.45));
  ctx.lineTo(c - 10 * Math.cos(t + 0.45), d - 10 * Math.sin(t + 0.45));
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
};

const drawSpan = (ctx, a, b, y, col) => {
  drawLine(
    ctx,
    [
      [a, y],
      [b, y],
    ],
    col,
    2.5,
  );
  drawLine(
    ctx,
    [
      [a, y - 6],
      [a, y + 6],
    ],
    col,
    2.5,
  );
  drawLine(
    ctx,
    [
      [b, y - 6],
      [b, y + 6],
    ],
    col,
    2.5,
  );
};

const fillUnder = (ctx, p, y0, c, o = 0.3) => {
  ctx.globalAlpha = o;
  ctx.beginPath();
  ctx.moveTo(p[0][0], y0);
  p.forEach(([a, b]) => ctx.lineTo(a, b));
  ctx.lineTo(p.at(-1)[0], y0);
  ctx.closePath();
  ctx.fillStyle = c;
  ctx.fill();
  ctx.globalAlpha = 1;
};

const drawBox = (ctx, a, b, w, h, c, o = 1) => {
  ctx.globalAlpha = o;
  ctx.fillStyle = c;
  ctx.fillRect(a, b, w, h);
  ctx.globalAlpha = 1;
};

const drawStar = (ctx, a, b, r, c) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const q = i % 2 ? r * 0.45 : r;
    const t = (i * Math.PI) / 5 - Math.PI / 2;
    ctx.lineTo(a + q * Math.cos(t), b + q * Math.sin(t));
  }
  ctx.closePath();
  ctx.fillStyle = c;
  ctx.fill();
};

const sampleCurve = (f, a, b, n = 200) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const s = a + ((b - a) * i) / n;
    return [s, f(s)];
  });

const noiseAt = k => {
  const s = Math.sin(k * 127.1 + 11.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

const ricker = s => (1 - 2 * s * s) * Math.exp(-s * s);

const drawClock = (ctx, a, b, r, f, c) => {
  ctx.beginPath();
  ctx.arc(a, b, r, 0, TAU);
  ctx.fillStyle = theme.bg;
  ctx.fill();
  ctx.strokeStyle = theme.ink;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    drawLine(
      ctx,
      [
        [a + sin((i * PI) / 6) * (r - 5), b - cos((i * PI) / 6) * (r - 5)],
        [a + sin((i * PI) / 6) * (r - 1), b - cos((i * PI) / 6) * (r - 1)],
      ],
      theme.soft,
      1.5,
    );
  }
  ctx.beginPath();
  ctx.moveTo(a, b);
  ctx.arc(a, b, r - 6, -PI / 2, -PI / 2 + TAU * Math.min(f, 0.9999));
  ctx.closePath();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = c;
  ctx.fill();
  ctx.globalAlpha = 1;
  drawLine(
    ctx,
    [
      [a, b],
      [a + sin(f * TAU) * (r - 6), b - cos(f * TAU) * (r - 6)],
    ],
    c,
    3,
  );
};

const drawCar = (ctx, a, g, c) => {
  drawBox(ctx, a - 20, g - 17, 40, 10, c);
  drawBox(ctx, a - 11, g - 26, 21, 10, c);
  drawDot(ctx, a - 11, g - 6, 5.5, theme.ink, theme.bg);
  drawDot(ctx, a + 11, g - 6, 5.5, theme.ink, theme.bg);
};

const drawZigzag = (ctx, a, b, c, d, col, r = 6, n = 10, lw = 2.5) => {
  const p = [[a, b]];
  for (let i = 1; i < n; i++) {
    const q = i / n;
    const s = i % 2 ? r : -r;
    const L = Math.hypot(c - a, d - b) || 1;
    p.push([a + (c - a) * q - ((d - b) / L) * s, b + (d - b) * q + ((c - a) / L) * s]);
  }
  p.push([c, d]);
  drawLine(ctx, p, col, lw);
};

const drawArc = (ctx, a, b, r, p, q, c, lw = 3) => {
  ctx.beginPath();
  ctx.arc(a, b, r, Math.min(p, q), Math.max(p, q));
  ctx.strokeStyle = c;
  ctx.lineWidth = lw;
  ctx.stroke();
};

const withAlpha = (ctx, a, f) => {
  ctx.globalAlpha = a;
  f();
  ctx.globalAlpha = 1;
};

const drawRoad = (ctx, w, g) => {
  drawLine(
    ctx,
    [
      [14, g],
      [w - 14, g],
    ],
    theme.ink,
    3,
  );
};

const drawHouse = (ctx, a, g) => {
  drawBox(ctx, a - 9, g - 16, 18, 16, theme.ink);
  ctx.beginPath();
  ctx.moveTo(a - 14, g - 15);
  ctx.lineTo(a, g - 28);
  ctx.lineTo(a + 14, g - 15);
  ctx.fillStyle = theme.ink;
  ctx.fill();
};

// names that several sliders share
const DISTANCE_NAME = ['distance', 'jarak'];
const SPEED_NAME = ['wave speed', 'kecepatan gelombang'];
const PERIOD_NAME = ['period', 'periode'];

// every file in js/pages/math/equations adds one entry
const EQUATIONS = [];
const addEquation = equation => EQUATIONS.push(equation);
