// Two stations in a field of distant noise sources: the stacked cross-spectrum turns into a virtual earthquake.

const FREQUENCY_COUNT = 104;
const FREQUENCY_STEP = 0.005;
const FREQUENCIES = Array.from({ length: FREQUENCY_COUNT }, (_, i) => 0.08 + i * FREQUENCY_STEP);
const WAVENUMBERS = FREQUENCIES.map(wavenumber);
const TAPER = FREQUENCIES.map((_, i) => Math.sin((Math.PI * (i + 0.5)) / FREQUENCY_COUNT) ** 0.7);
const LAG_COUNT = 401;
const lagTime = i => (i - 200) * 0.25;
let cosTable;
let sinTable;

// the correlation in time from its spectrum
const traceFromSpectrum = (R, I) => {
  if (!cosTable) {
    cosTable = new Float64Array(LAG_COUNT * FREQUENCY_COUNT);
    sinTable = new Float64Array(LAG_COUNT * FREQUENCY_COUNT);
    for (let i = 0; i < LAG_COUNT; i++) {
      for (let k = 0; k < FREQUENCY_COUNT; k++) {
        cosTable[i * FREQUENCY_COUNT + k] = Math.cos(TAU * FREQUENCIES[k] * lagTime(i));
        sinTable[i * FREQUENCY_COUNT + k] = Math.sin(TAU * FREQUENCIES[k] * lagTime(i));
      }
    }
  }
  const o = new Float64Array(LAG_COUNT);
  for (let i = 0; i < LAG_COUNT; i++) {
    let s = 0;
    for (let k = 0, j = i * FREQUENCY_COUNT; k < FREQUENCY_COUNT; k++, j++) {
      s += R[k] * cosTable[j] - I[k] * sinTable[j];
    }
    o[i] = s;
  }
  return o;
};

const SLOWEST_WAVE = 0.52;
const FASTEST_WAVE = 1.35;

// a random direction. A larger `kap` brings more noise from the east
const pickNoiseDirection = (r, kap) => {
  for (;;) {
    const a = TAU * r();
    if (r() < (0.15 + Math.exp(kap * (Math.cos(a) - 1))) / 1.15) {
      return a;
    }
  }
};

class VirtualSource {
  constructor(D, kap = 0, seed = 3) {
    this.D = D;
    this.kap = kap;
    this.r = seededRandom(seed);
    this.n = 0;
    this.R = new Float64Array(FREQUENCY_COUNT);
    this.I = new Float64Array(FREQUENCY_COUNT);
  }
  win() {
    const { D, kap, r } = this;
    const A = (this.A = new Float64Array(FREQUENCY_COUNT));
    const a = (this.a = new Float64Array(FREQUENCY_COUNT));
    const B = (this.B = new Float64Array(FREQUENCY_COUNT));
    const b = (this.b = new Float64Array(FREQUENCY_COUNT));
    for (let s = 0; s < 50; s++) {
      const z = pickNoiseDirection(r, kap);
      const q = 50 + 20 * r();
      const x = q * Math.cos(z);
      const y = q * Math.sin(z);
      const ra = Math.hypot(x + D / 2, y);
      const rb = Math.hypot(x - D / 2, y);
      for (let k = 0; k < FREQUENCY_COUNT; k++) {
        const p = TAU * r();
        const w = TAPER[k];
        A[k] += w * Math.cos(p - WAVENUMBERS[k] * ra);
        a[k] += w * Math.sin(p - WAVENUMBERS[k] * ra);
        B[k] += w * Math.cos(p - WAVENUMBERS[k] * rb);
        b[k] += w * Math.sin(p - WAVENUMBERS[k] * rb);
      }
    }
    for (let k = 0; k < FREQUENCY_COUNT; k++) {
      this.R[k] += A[k] * B[k] + a[k] * b[k];
      this.I[k] += A[k] * b[k] - a[k] * B[k];
    }
    this.n++;
  }
  run(n) {
    while (this.n < n) {
      this.win();
    }
    return this;
  }
  // peak and noise level of a trace on the LAG axis
  static snr(c, D) {
    const t1 = D / FASTEST_WAVE;
    const t2 = D / SLOWEST_WAVE;
    let pc = 0;
    let pa = 0;
    let n = 0;
    let q = 0;
    c.forEach((v, i) => {
      const t = lagTime(i);
      const u = Math.abs(t);
      if (u >= t1 && u <= t2) {
        if (t > 0) {
          pc = Math.max(pc, Math.abs(v));
        } else {
          pa = Math.max(pa, Math.abs(v));
        }
      } else if (u > t2 + 3 || u < t1 - 3) {
        n += v * v;
        q++;
      }
    });
    return { pc, pa, snr: Math.max(pc, pa) / Math.sqrt(n / q) };
  }
}

const periodFilter = (T, al) => FREQUENCIES.map(q => Math.exp(-al * ((q - 1 / T) * T) ** 2));

// envelope of the symmetric EGF, filtered around period T, at times ts
function envelopeAt(R, T, al, ts, wave) {
  const g = periodFilter(T, al);
  return ts.map(t => {
    let r = 0;
    let s = 0;
    for (let k = 0; k < FREQUENCY_COUNT; k++) {
      if (g[k] > 0.002) {
        const p = TAU * FREQUENCIES[k] * t;
        const q = (g[k] * R[k]) / TAPER[k] ** 2;
        r += q * Math.cos(p);
        s += q * Math.sin(p);
      }
    }
    return wave ? r : Math.hypot(r, s);
  });
}
