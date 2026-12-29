// The volcanic island drawn in the first and the last lesson.

const islandOutline = (cx, cy, r, j) =>
  Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * TAU;
    const q =
      1 +
      0.1 * Math.sin(2 * a + 0.6) +
      0.07 * Math.sin(3 * a + 2) +
      0.035 * Math.sin(5 * a + j * 0.4) +
      0.02 * Math.sin(9 * a);
    return [cx + 1.45 * r * q * Math.cos(a), cy + r * q * Math.sin(a)];
  });
