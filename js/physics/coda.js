// The fading tail of a record: a synthetic coda with its fit, and energy packets that scatter and get absorbed.

const CODA_STEP = 0.1;
const CODA_SECONDS = 140;
const CODA_SAMPLES = CODA_SECONDS / CODA_STEP;
const CODA_ARRIVAL = 10;
const NOISE_FLOOR = 2e-6;

// K > 1 averages the energy of K independent recordings
function codaTrace(q, f, seed = 21, K = 1, FL = NOISE_FLOOR) {
  const r = seededRandom(seed);
  const w = Math.round(0.8 / f / CODA_STEP);
  const sm = () => {
    const n = Array.from({ length: CODA_SAMPLES + 2 * w }, () => gaussian(r));
    const o = new Float64Array(CODA_SAMPLES);
    let s = 0;
    for (let i = 0; i < n.length; i++) {
      s += n[i];
      if (i >= 2 * w) {
        s -= n[i - 2 * w];
      }
      if (i >= 2 * w) {
        o[i - 2 * w] = s / Math.sqrt(4 * w);
      }
    }
    return o;
  };
  const a = sm();
  const b = sm();
  const c = sm();
  const d = sm();
  const E = new Float64Array(CODA_SAMPLES);
  const u = new Float64Array(CODA_SAMPLES);
  const F = Math.sqrt(FL);
  for (let i = 0; i < CODA_SAMPLES; i++) {
    const t = (i + 1) * CODA_STEP;
    const A = Math.sqrt(
      t < CODA_ARRIVAL
        ? 0
        : (CODA_ARRIVAL / t) ** 2 * Math.exp((-TAU * f * (t - CODA_ARRIVAL)) / q) * 0.05,
    );
    const dir = Math.exp(-((((t - CODA_ARRIVAL - 2) * f) / 1.2) ** 2));
    const re = A * a[i] + F * c[i] + dir;
    const im = A * b[i] + F * d[i];
    E[i] = (re * re + im * im) / 2;
    u[i] = re * Math.cos(TAU * f * t) - im * Math.sin(TAU * f * t);
  }
  for (let k = 1; k < K; k++) {
    E.set(codaTrace(q, f, seed * 50 + k, 1, FL).E.map((v, i) => v + E[i]));
  }
  const h = Math.round(2 / f / CODA_STEP);
  const S = new Float64Array(CODA_SAMPLES);
  const cs = [0];
  for (const v of E) {
    cs.push(cs[cs.length - 1] + v);
  }
  for (let i = 0; i < CODA_SAMPLES; i++) {
    const p = Math.max(0, i - h);
    const z = Math.min(CODA_SAMPLES, i + h);
    S[i] = (cs[z] - cs[p]) / (z - p);
  }
  return { q, f, u, S, E };
}

// straight-line fit of ln(E·t^α) on any window, constant time per window through running sums
function codaFit({ S, f }, al) {
  const Y = Array.from(S, (v, i) => Math.log(v * ((i + 1) * CODA_STEP) ** al));
  const c = [[0], [0], [0], [0]];
  Y.forEach((y, i) => {
    const t = (i + 1) * CODA_STEP;
    c[0].push(c[0][i] + t);
    c[1].push(c[1][i] + y);
    c[2].push(c[2][i] + t * t);
    c[3].push(c[3][i] + t * y);
  });
  return {
    Y,
    fit(tw, lw) {
      const a = Math.round(tw / CODA_STEP);
      const b = Math.min(CODA_SAMPLES, Math.round((tw + lw) / CODA_STEP));
      const n = b - a;
      const [sx, sy, xx, xy] = c.map(q => q[b] - q[a]);
      const m = (n * xy - sx * sy) / (n * xx - sx * sx);
      return { m, c: (sy - m * sx) / n, q: (-TAU * f) / m };
    },
  };
}

// box 0..W × 0..H km, speed v, mean free path l (km), absorption 2πf/Q per second (Q lower inside the patch)
class CodaSimulation {
  constructor(o) {
    Object.assign(
      this,
      {
        W: 40,
        H: 24,
        v: 1.5,
        f: 1,
        Q: 60,
        Qp: 12,
        l: 4,
        patch: [22, 13, 5],
        on: true,
        n: 2600,
        rx: [32, 12],
        rr: 1.6,
      },
      o,
    );
    this.r = seededRandom(4);
    this.t = 0;
    this.E = [];
    this.p = null;
  }
  fire(x, y) {
    const n = this.n;
    this.t = 0;
    this.E = [];
    this.src = [x, y];
    this.p = new Float32Array(n * 4);
    this.k = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = (TAU * (i + this.r())) / n;
      this.p.set([x, y, Math.cos(a), Math.sin(a)], i * 4);
      this.k[i] = 1;
    }
  }
  step(dt) {
    const p = this.p;
    if (!p) {
      return;
    }
    const {
      W,
      H,
      v,
      f,
      Q,
      Qp,
      l,
      r,
      patch: [px, py, pr],
      rx,
      rr,
    } = this;
    const ps = 1 - Math.exp((-v * dt) / l);
    const a0 = Math.exp((-TAU * f * dt) / Q);
    const a1 = Math.exp((-TAU * f * dt) / Qp);
    let e = 0;
    for (let i = 0; i < this.n; i++) {
      const j = i * 4;
      let x = p[j] + p[j + 2] * v * dt;
      let y = p[j + 1] + p[j + 3] * v * dt;
      if (x < 0 || x > W) {
        p[j + 2] *= -1;
        x = Math.max(0, Math.min(W, x));
      }
      if (y < 0 || y > H) {
        p[j + 3] *= -1;
        y = Math.max(0, Math.min(H, y));
      }
      p[j] = x;
      p[j + 1] = y;
      if (r() < ps) {
        const a = TAU * r();
        p[j + 2] = Math.cos(a);
        p[j + 3] = Math.sin(a);
      }
      this.k[i] *= this.on && (x - px) ** 2 + (y - py) ** 2 < pr * pr ? a1 : a0;
      if ((x - rx[0]) ** 2 + (y - rx[1]) ** 2 < rr * rr) {
        e += this.k[i];
      }
    }
    this.t += dt;
    this.E.push(e / this.n);
  }
}
