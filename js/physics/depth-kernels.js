// How a frequency averages 1/Qc over depth, and the inversion back to depth.

const DEPTH_LAYERS = 22;
const LAYER_THICKNESS = Array.from({ length: DEPTH_LAYERS }, (_, i) => 0.12 * 1.12 ** i);

const LAYER_CENTER = LAYER_THICKNESS.map(
  (d, i) => LAYER_THICKNESS.slice(0, i).reduce((a, b) => a + b, 0) + d / 2,
); // layers thicken downward to 11 km

const vsAtDepth = z => 0.9 + 2.1 * (1 - Math.exp(-z / 2.6));
const VS_PROFILE = [...LAYER_CENTER.map(vsAtDepth), 3.05];
const KERNEL_FREQUENCIES = Array.from({ length: 22 }, (_, i) => 0.09 * (4.4 / 0.09) ** (i / 21)); // kernels are tabulated on this frequency grid

function computeDepthKernel(i) {
  const T = 1 / KERNEL_FREQUENCIES[i];
  const c = layeredPhaseVelocity(T, LAYER_THICKNESS, VS_PROFILE);
  const g = LAYER_THICKNESS.map((d, j) => {
    const w = VS_PROFILE.slice();
    w[j] *= 1.03;
    return Math.abs(layeredPhaseVelocity(T, LAYER_THICKNESS, w, c * 0.9) - c);
  });
  const s = g.reduce((a, b) => a + b, 0);
  return g.map(q => q / s);
}

// scaling every velocity by s is the same as reading the kernel at f/s
function depthKernelFor(tab, f, s = 1) {
  const u = (Math.log(f / s / 0.09) / Math.log(4.4 / 0.09)) * 21;
  const i = Math.max(0, Math.min(20, Math.floor(u)));
  const t = Math.max(0, Math.min(1, u - i));
  return tab[i].map((v, j) => v * (1 - t) + tab[i + 1][j] * t);
}

// Gaussian elimination with pivoting for a small system
function solveLinear(A, b) {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let j = i; j < n; j++) {
      if (Math.abs(M[j][i]) > Math.abs(M[p][i])) {
        p = j;
      }
    }
    [M[i], M[p]] = [M[p], M[i]];
    for (let j = i + 1; j < n; j++) {
      const f = M[j][i] / M[i][i];
      for (let k = i; k <= n; k++) {
        M[j][k] -= f * M[i][k];
      }
    }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let j = i + 1; j < n; j++) {
      s -= M[i][j] * x[j];
    }
    x[i] = s / M[i][i];
  }
  return x;
}

// smoothed least squares from 1/Qc per frequency to 1/Qc per layer
function invertDepth(K, d, eps) {
  const n = K[0].length;
  const m = d.reduce((a, b) => a + b, 0) / d.length;
  const A = Array.from({ length: n }, (_, i) =>
    Array.from(
      { length: n },
      (_, j) =>
        K.reduce((s, k) => s + k[i] * k[j], 0) +
        (i === j ? eps * eps * (1 + (i > 0) * 3 + (i < n - 1) * 3) : 0) -
        (Math.abs(i - j) === 1 ? eps * eps * 3 : 0),
    ),
  );
  return solveLinear(
    A,
    Array.from({ length: n }, (_, i) => K.reduce((s, k, q) => s + k[i] * (d[q] - m), 0)),
  ).map(v => v + m);
}
