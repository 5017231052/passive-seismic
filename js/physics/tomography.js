// Tomography on a small grid: averaging rows for rays and kernels, test maps and the inversion.

const GRID_CELLS = 20;
const CELL_KM = 2; // 20×20 cells of 2 km

function scatterStations() {
  const r = seededRandom(11);
  const s = [];
  while (s.length < 30) {
    const p = [3 + 34 * r(), 3 + 34 * r()];
    if (s.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 3.6)) {
      s.push(p);
    }
  }
  return s;
}

const STATIONS = scatterStations();

// length of a straight path in every cell
function rayRow(a, b) {
  const g = new Float64Array(GRID_CELLS * GRID_CELLS);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.ceil(L / 0.2);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    g[
      Math.floor((a[1] + t * (b[1] - a[1])) / CELL_KM) * GRID_CELLS +
        Math.floor((a[0] + t * (b[0] - a[0])) / CELL_KM)
    ] += L / n;
  }
  return g;
}

// how strongly the point (x, y) counts for the pair a and b: a bell at each station and one in the middle,
// all of width dl * D (Del Pezzo & Ibanez, 2020, equation 16)
function kernelWeight(x, y, a, b, dl) {
  const D = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const v = 2 * (dl * D) ** 2;
  const e = (u, w) => Math.exp(-(u * u + w * w) / v);
  return (
    (e(x - (a[0] + b[0]) / 2, y - (a[1] + b[1]) / 2) / 3 +
      e(x - a[0], y - a[1]) +
      e(x - b[0], y - b[1])) /
    (Math.PI * v)
  );
}

// the same for all cells, adding up to 1
function kernelRow(a, b, dl = 0.2) {
  const g = new Float64Array(GRID_CELLS * GRID_CELLS);
  let s = 0;
  for (let i = 0; i < g.length; i++) {
    s += g[i] = kernelWeight(
      ((i % GRID_CELLS) + 0.5) * CELL_KM,
      (Math.floor(i / GRID_CELLS) + 0.5) * CELL_KM,
      a,
      b,
      dl,
    );
  }
  for (let i = 0; i < g.length; i++) {
    g[i] /= s;
  }
  return g;
}

// the map to recover: two bodies ('field') or a checkerboard with squares of `kind` km
function testMap(kind) {
  const o = new Float64Array(GRID_CELLS * GRID_CELLS);
  for (let i = 0; i < o.length; i++) {
    const x = ((i % GRID_CELLS) + 0.5) * CELL_KM;
    const y = (Math.floor(i / GRID_CELLS) + 0.5) * CELL_KM;
    o[i] =
      kind === 'field'
        ? 1.0 * Math.exp(-((x - 14) ** 2 + (y - 15) ** 2) / 40) -
          0.8 * Math.exp(-((x - 28) ** 2 + (y - 27) ** 2) / 32)
        : (Math.floor(x / kind) + Math.floor(y / kind)) % 2
          ? 1
          : -1;
  }
  return o;
}

// Station pairs at least `min` km apart and their averaging rows (thin ray for ANT, soft cloud for ANAT)
function stationPairs(mode, s, min = 6, dl = 0.2) {
  const G = [];
  const P = [];
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j < s.length; j++) {
      if (Math.hypot(s[i][0] - s[j][0], s[i][1] - s[j][1]) < min) {
        continue;
      }
      P.push([i, j]);
      G.push(mode === 'ray' ? rayRow(s[i], s[j]) : kernelRow(s[i], s[j], dl));
    }
  }
  return { G, P };
}

// length of the second differences: small for a smooth map
const mapRoughness = (q, n = GRID_CELLS) => {
  let t = 0;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      let v = 0;
      if (x) {
        v += q[i - 1] - q[i];
      }
      if (x < n - 1) {
        v += q[i + 1] - q[i];
      }
      if (y) {
        v += q[i - n] - q[i];
      }
      if (y < n - 1) {
        v += q[i + n] - q[i];
      }
      t += v * v;
    }
  }
  return Math.sqrt(t);
};

// Conjugate gradient on (GᵀG + ε²LᵀL + μ²I) m = Gᵀd, G dense rows, n×n grid
function solveSmoothed(G, d, n, eps, mu, it = 80) {
  const N = n * n;
  const A = p => {
    const o = new Float64Array(N);
    for (const g of G) {
      let s = 0;
      for (let i = 0; i < N; i++) {
        s += g[i] * p[i];
      }
      for (let i = 0; i < N; i++) {
        o[i] += s * g[i];
      }
    }
    const lap = q => {
      const r = new Float64Array(N);
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const i = y * n + x;
          let v = 0;
          if (x) {
            v += q[i - 1] - q[i];
          }
          if (x < n - 1) {
            v += q[i + 1] - q[i];
          }
          if (y) {
            v += q[i - n] - q[i];
          }
          if (y < n - 1) {
            v += q[i + n] - q[i];
          }
          r[i] = v;
        }
      }
      return r;
    };
    const l = lap(lap(p));
    for (let i = 0; i < N; i++) {
      o[i] += eps * eps * l[i] + mu * mu * p[i];
    }
    return o;
  };
  const m = new Float64Array(N);
  const r = new Float64Array(N);
  G.forEach((g, k) => {
    for (let i = 0; i < N; i++) {
      r[i] += g[i] * d[k];
    }
  });
  let p = r.slice();
  let rs = r.reduce((a, b) => a + b * b, 0);
  for (let k = 0; k < it && rs > 1e-18; k++) {
    const Ap = A(p);
    let pa = 0;
    for (let i = 0; i < N; i++) {
      pa += p[i] * Ap[i];
    }
    const a = rs / pa;
    let rn = 0;
    for (let i = 0; i < N; i++) {
      m[i] += a * p[i];
      r[i] -= a * Ap[i];
      rn += r[i] * r[i];
    }
    const b = rn / rs;
    rs = rn;
    for (let i = 0; i < N; i++) {
      p[i] = r[i] + b * p[i];
    }
  }
  return m;
}

// data from map t plus noise, inverted with one smoothing value. Map unit: 1 = full anomaly
function runTomography(mode, { G }, t, smooth, noise = 1, it = 80) {
  const r = seededRandom(5);
  const N = GRID_CELLS * GRID_CELLS;
  const ray = mode === 'ray';
  const d = G.map(g => {
    let v = 0;
    for (let i = 0; i < N; i++) {
      v += g[i] * t[i];
    }
    return v + gaussian(r) * noise * (ray ? 0.8 : 0.01);
  });
  const m = !G.length
    ? new Float64Array(N)
    : ray
      ? solveSmoothed(G, d, GRID_CELLS, smooth * 6, 0.4, it)
      : solveSmoothed(G, d, GRID_CELLS, smooth * 0.12, 0.02, it);
  let a = 0;
  let b = 0;
  let c = 0;
  let e = 0;
  for (let i = 0; i < N; i++) {
    a += t[i] * m[i];
    b += t[i] ** 2;
    c += m[i] ** 2;
  }
  G.forEach((g, k) => {
    let v = -d[k];
    for (let i = 0; i < N; i++) {
      v += g[i] * m[i];
    }
    e += v * v;
  });
  return {
    m,
    d,
    corr: b * c ? a / Math.sqrt(b * c) : 0,
    misfit: Math.sqrt(e / (G.length || 1)),
    rough: mapRoughness(m),
  };
}
