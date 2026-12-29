// Surface waves in a simple half-space. Speeds in km/s, frequencies in Hz.

const phaseVelocity = f => 0.5 + 1.2 * (1 - Math.exp(-1 / (6 * f))); // phase velocity, km/s

// Rayleigh motion in a uniform Poisson solid at z wavelengths depth: [horizontal, vertical], vertical = 1 at the surface
const rayleighMotion = z => {
  const a = Math.exp(-0.8475 * TAU * z);
  const b = Math.exp(-0.3933 * TAU * z);
  return [(a - 0.5773 * b) / 0.6204, (1.4679 * b - 0.8475 * a) / 0.6204];
};

const wavenumber = f => (TAU * f) / phaseVelocity(f);
const groupVelocity = f => (TAU * 2e-4) / (wavenumber(f + 1e-4) - wavenumber(f - 1e-4)); // group velocity dω/dk
