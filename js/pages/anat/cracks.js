// Random cracks, drawn in the rock of the first two labs.

const ROCK_CRACKS = (() => {
  const r = seededRandom(12);
  return Array.from({ length: 150 }, () => [36 * r(), 20 * r(), r() * TAU, 0.35 + r() * 0.7, r()]);
})();
