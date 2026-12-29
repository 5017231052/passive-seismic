// Continuous records with earthquakes in them, for the preparation lab.

const RECORD_SAMPLES = 1024;
const RECORD_STEP = 0.25;
const RECORD_WINDOWS = 90;
const RECORD_DISTANCE = 8;
const binFrequency = k => k / (RECORD_SAMPLES * RECORD_STEP);

const noiseAmplitude = f =>
  f < 0.05 || f > 1
    ? 0
    : Math.exp(-0.5 * (Math.log(f / 0.18) / 0.5) ** 2) +
      0.25 * Math.exp(-0.5 * (Math.log(f / 0.6) / 0.5) ** 2);

const NOISE_SPECTRUM = Float64Array.from({ length: 256 }, (_, k) =>
  noiseAmplitude(binFrequency(k)),
);

const QUAKE_SPECTRUM = Float64Array.from(
  { length: 256 },
  (_, k) => 90 * binFrequency(k) ** 2 * Math.exp(-((binFrequency(k) / 0.45) ** 2)),
);

const QUAKE_POSITION = [10, 34];

const quakeLag = () =>
  (Math.hypot(QUAKE_POSITION[0] - RECORD_DISTANCE / 2, QUAKE_POSITION[1]) -
    Math.hypot(QUAKE_POSITION[0] + RECORD_DISTANCE / 2, QUAKE_POSITION[1])) /
  groupVelocity(0.4);

const BIN_WAVENUMBERS = Float64Array.from({ length: 256 }, (_, k) =>
  k ? wavenumber(binFrequency(k)) : 0,
);

// yields one window at a time so that the page can stay responsive
function* makeRecords() {
  const r = seededRandom(9);
  for (let w = 0; w < RECORD_WINDOWS; w++) {
    const s = [
      [-RECORD_DISTANCE / 2, 0],
      [RECORD_DISTANCE / 2, 0],
    ].map(() => [new Float64Array(RECORD_SAMPLES), new Float64Array(RECORD_SAMPLES)]);
    const qk = r() < 0.3;
    const t0 = 60 + 120 * r();
    const add = (x, y, ph, A0) => {
      for (let i = 0; i < 2; i++) {
        const d = Math.hypot(x - (i ? RECORD_DISTANCE / 2 : -RECORD_DISTANCE / 2), y);
        const [a, b] = s[i];
        for (let k = 15; k < 230; k++) {
          const A = A0[k];
          const p = ph[k] - BIN_WAVENUMBERS[k] * d;
          a[k] += A * Math.cos(p);
          b[k] += A * Math.sin(p);
        }
      }
    };
    for (let j = 0; j < 28; j++) {
      const a = TAU * r();
      const d = 50 + 20 * r();
      const ph = Float64Array.from({ length: 256 }, () => TAU * r());
      add(d * Math.cos(a), d * Math.sin(a), ph, NOISE_SPECTRUM);
    }
    if (qk) {
      add(
        QUAKE_POSITION[0],
        QUAKE_POSITION[1],
        Float64Array.from({ length: 256 }, (_, k) => -TAU * binFrequency(k) * t0),
        QUAKE_SPECTRUM,
      );
    }
    yield {
      q: qk,
      s: s.map(([a, b]) => {
        fft(a, b, true);
        return a;
      }),
    };
  }
}

// normalises one record in time and, if asked, whitens its spectrum
function prepareRecord(x, o) {
  let y = Float64Array.from(x);
  if (o.norm === 'bit') {
    y = y.map(Math.sign);
  }
  if (o.norm === 'ram') {
    const n = Math.max(0, Math.round(o.win / 2 / RECORD_STEP));
    const c = new Float64Array(RECORD_SAMPLES + 1);
    for (let i = 0; i < RECORD_SAMPLES; i++) {
      c[i + 1] = c[i] + Math.abs(x[i]);
    }
    y = y.map((v, i) => {
      const a = Math.max(0, i - n);
      const b = Math.min(RECORD_SAMPLES, i + n + 1);
      return v / ((c[b] - c[a]) / (b - a) || 1);
    });
  }
  const re = y;
  const im = new Float64Array(RECORD_SAMPLES);
  fft(re, im);
  for (let k = 0; k < RECORD_SAMPLES; k++) {
    const f = binFrequency(Math.min(k, RECORD_SAMPLES - k));
    const t = f < 0.05 || f > 1 ? 0 : 1;
    if (!t) {
      re[k] = im[k] = 0;
      continue;
    }
  }
  if (o.white) {
    const A = re.map((v, k) => Math.hypot(v, im[k]));
    const n = 8;
    for (let k = 1; k < RECORD_SAMPLES / 2; k++) {
      let s = 0;
      let q = 0;
      for (let j = -n; j <= n; j++) {
        const i = k + j;
        if (i > 0 && i < RECORD_SAMPLES / 2) {
          s += A[i];
          q++;
        }
      }
      s = s / q;
      if (!s) {
        continue;
      }
      const f = binFrequency(k);
      const w =
        (Math.min(1, Math.max(0, (f - 0.05) / 0.04)) * Math.min(1, Math.max(0, (1 - f) / 0.2))) / s;
      for (const i of [k, RECORD_SAMPLES - k]) {
        re[i] *= w;
        im[i] *= w;
      }
    }
  }
  return [re, im];
}

// correlates all prepared windows and adds them up
function stackPrepared(R, o) {
  const a = new Float64Array(RECORD_SAMPLES);
  const b = new Float64Array(RECORD_SAMPLES);
  let n = 0;
  for (const w of R) {
    if (o.drop && w.q) {
      continue;
    }
    n++;
    const [ar, ai] = prepareRecord(w.s[0], o);
    const [br, bi] = prepareRecord(w.s[1], o);
    for (let k = 0; k < RECORD_SAMPLES; k++) {
      a[k] += ar[k] * br[k] + ai[k] * bi[k];
      b[k] += ar[k] * bi[k] - ai[k] * br[k];
    }
  }
  fft(a, b, true);
  const m = 160;
  const c = new Float64Array(2 * m + 1);
  for (let i = -m; i <= m; i++) {
    c[i + m] = a[(i + RECORD_SAMPLES) % RECORD_SAMPLES];
  }
  return { c, n };
}
