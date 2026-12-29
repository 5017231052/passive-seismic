// Radix-2 fast Fourier transform, in place.

// re and im are changed in place
function fft(re, im, inv) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) {
      j ^= b;
    }
    j ^= b;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let s = 2; s <= n; s <<= 1) {
    const a = (TAU / s) * (inv ? 1 : -1);
    const wr = Math.cos(a);
    const wi = Math.sin(a);
    for (let i = 0; i < n; i += s) {
      let ur = 1;
      let ui = 0;
      for (let k = 0; k < s / 2; k++) {
        const p = i + k;
        const q = p + s / 2;
        const xr = re[q] * ur - im[q] * ui;
        const xi = re[q] * ui + im[q] * ur;
        re[q] = re[p] - xr;
        im[q] = im[p] - xi;
        re[p] += xr;
        im[p] += xi;
        const t = ur * wr - ui * wi;
        ui = ur * wi + ui * wr;
        ur = t;
      }
    }
  }
  if (inv) {
    for (let i = 0; i < n; i++) {
      re[i] /= n;
      im[i] /= n;
    }
  }
}
