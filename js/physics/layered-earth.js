// Rayleigh waves in a layered Earth, 5×5 compound matrix after Dunkin (1965).

// d thickness (km), b Vs (km/s), last layer is the half-space. Vp and density follow Vs with fixed rules.
const vpFromVs = b => 1.8 * b;
const densityFromVs = b => 1.74 * vpFromVs(b) ** 0.25;
const eigenScratch = new Float64Array(5); // scratch: r, pe, cos, sin/r, r·sin

function fillEigenScratch(s, h) {
  const r = Math.sqrt(Math.abs(s)) || 1e-9;
  const q = r * h;
  eigenScratch[0] = r;
  if (s >= 0) {
    const f = q < 16 ? Math.exp(-2 * q) : 0;
    eigenScratch[1] = q;
    eigenScratch[2] = (1 + f) / 2;
    eigenScratch[3] = (1 - f) / 2 / r;
    eigenScratch[4] = ((1 - f) / 2) * r;
  } else {
    const n = Math.sin(q);
    eigenScratch[1] = 0;
    eigenScratch[2] = Math.cos(q);
    eigenScratch[3] = n / r;
    eigenScratch[4] = -n * r;
  }
}

function secularFunction(c, T, d, b) {
  const w = TAU / T;
  const k2 = (w / c) ** 2;
  const n = b.length;
  const B = b[n - 1];
  const R = densityFromVs(B);
  const ra = Math.sqrt(Math.abs(k2 - (w / vpFromVs(B)) ** 2));
  const rb = Math.sqrt(Math.abs(k2 - (w / B) ** 2));
  const G = 2 * (B / w) ** 2;
  const H = G * k2 - 1;
  let e0 = R * R * (H * H - G * k2 * G * ra * rb);
  let e1 = -R * ra;
  let e2 = R * (H - G * ra * rb);
  let e3 = R * rb;
  let e4 = k2 - ra * rb;
  for (let m = n - 2; m >= 0; m--) {
    const v = b[m];
    const r = densityFromVs(v);
    fillEigenScratch(k2 - (w / vpFromVs(v)) ** 2, d[m]);
    const pe = eigenScratch[1];
    const cp = eigenScratch[2];
    const W = eigenScratch[3];
    const X = eigenScratch[4];
    fillEigenScratch(k2 - (w / v) ** 2, d[m]);
    const qe = eigenScratch[1];
    const cq = eigenScratch[2];
    const Y = eigenScratch[3];
    const Z = eigenScratch[4];
    const gk = 2 * (v / w) ** 2;
    const g = gk * k2;
    const h = g - 1;
    const a0 = Math.exp(-pe - qe);
    const cc = cp * cq;
    const D = a0 - cc;
    const xz = X * Z;
    const wy = W * Y;
    const s = g + h;
    const a00 = cc - 2 * g * h * D - g * gk * xz - k2 * h * h * wy;
    const a01 = (k2 * cp * Y - cq * X) / r;
    const a02 = -(s * D + gk * xz + k2 * h * wy) / r;
    const a03 = (cp * Z - k2 * cq * W) / r;
    const a04 = -(2 * k2 * D + xz + k2 * k2 * wy) / r / r;
    const a10 = (g * gk * cp * Z - h * h * cq * W) * r;
    const a12 = gk * cp * Z - h * cq * W;
    const a13 = -W * Z;
    const a30 = (h * h * cp * Y - g * gk * cq * X) * r;
    const a31 = -X * Y;
    const a32 = h * cp * Y - gk * cq * X;
    const a40 = -(2 * g * gk * h * h * D + g * g * gk * gk * xz + h * h * h * h * wy) * r * r;
    const a42 = -(gk * h * s * D + g * gk * gk * xz + h * h * h * wy) * r;
    const t = -2 * k2;
    const a22 = a0 + 2 * (cc - a00);
    const o0 = e0 * a00 + e1 * a10 + e2 * t * a42 + e3 * a30 + e4 * a40;
    const o1 = e0 * a01 + e1 * cc + e2 * t * a32 + e3 * a31 + e4 * a30;
    const o2 = e0 * a02 + e1 * a12 + e2 * a22 + e3 * a32 + e4 * a42;
    const o3 = e0 * a03 + e1 * a13 + e2 * t * a12 + e3 * cc + e4 * a10;
    const o4 = e0 * a04 + e1 * a03 + e2 * t * a02 + e3 * a01 + e4 * a00;
    const q =
      1 / (Math.max(Math.abs(o0), Math.abs(o1), Math.abs(o2), Math.abs(o3), Math.abs(o4)) || 1);
    e0 = o0 * q;
    e1 = o1 * q;
    e2 = o2 * q;
    e3 = o3 * q;
    e4 = o4 * q;
  }
  return e0;
}

// scans for the first root of the secular function, then halves the interval
function layeredPhaseVelocity(T, d, b, c0) {
  let lo = c0 || 0.7 * Math.min(...b);
  let f0 = secularFunction(lo, T, d, b);
  const top = b[b.length - 1] * 0.9995;
  const st = 0.03;
  for (let c = lo + st; ; c += st) {
    if (c > top) {
      c = top;
    }
    const f1 = secularFunction(c, T, d, b);
    if (f0 * f1 <= 0) {
      let a = c - st < lo ? lo : c - st;
      let z = c;
      let fa = f0;
      for (let i = 0; i < 18; i++) {
        const m = (a + z) / 2;
        const fm = secularFunction(m, T, d, b);
        if (fa * fm <= 0) {
          z = m;
        } else {
          a = m;
          fa = fm;
        }
      }
      return (a + z) / 2;
    }
    if (c >= top) {
      return NaN;
    }
    f0 = f1;
  }
}

function layeredGroupVelocity(T, d, b) {
  const h = 0.01;
  const c1 = layeredPhaseVelocity(T * (1 - h), d, b);
  const c2 = layeredPhaseVelocity(T * (1 + h), d, b);
  const w1 = TAU / T / (1 - h);
  const w2 = TAU / T / (1 + h);
  return (w1 - w2) / (w1 / c1 - w2 / c2);
}
