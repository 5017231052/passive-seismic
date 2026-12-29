// Small helpers shared by the labs of the Basics page.

const percent = v => formatNumber(v * 100, v < 0.0995 ? 1 : 0) + '%';

const drawAxes = (ctx, width, height, l, b) =>
  drawLine(
    ctx,
    [
      [l, 8],
      [l, height - b],
      [width - 6, height - b],
    ],
    theme.ink,
    1.5,
  );

const formatPeriod = v =>
  v < 9.95 ? formatNumber(v, v < 1 ? 2 : 1) + ' s' : formatNumber(v) + ' s';
