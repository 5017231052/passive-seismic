// Drawing on a canvas. Every helper takes the canvas context first.

// clears a canvas, sharp on every screen, and returns [context, width, height] in CSS pixels
function openCanvas(id) {
  const canvas = $(id);
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '600 14px Archivo,Helvetica,Arial,sans-serif';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = 1;
  return [ctx, width, height];
}

// a line through points. A point that is not a number leaves a gap
const drawLine = (ctx, points, color, lineWidth = 1.5) => {
  ctx.beginPath();
  let penUp = true;
  for (const [x, y] of points) {
    if (!isFinite(y)) {
      penUp = true;
      continue;
    }
    if (penUp) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
    penUp = false;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
};

const drawDashed = (ctx, points, color, lineWidth) => {
  ctx.setLineDash([6, 5]);
  drawLine(ctx, points, color, lineWidth);
  ctx.setLineDash([]);
};

// a label too long for its picture is squeezed until it fits
const drawText = (ctx, text, x, y, color, align = 'left', maxWidth = 1e4) => {
  const transform = ctx.getTransform();
  const isRotated = transform.b !== 0;
  const left = x + transform.e / transform.a;
  const right = ctx.canvas.width / transform.a - left;
  const room = { left: right - 2, right: left - 2, center: 2 * Math.min(left, right) - 4 }[align];

  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.direction = /^[\u0600-\u06ff][^→]*$/.test(text) ? 'rtl' : 'ltr';
  ctx.fillText(
    keepLeftToRight(text),
    x,
    y,
    isRotated ? maxWidth : Math.min(maxWidth, Math.max(40, room)),
  );
};

const drawVerticalText = (ctx, text, x, y, color) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  drawText(ctx, text, 0, 0, color, 'center');
  ctx.restore();
};

// fills the current path and, if an outline colour is given, draws its edge
const fillPath = (ctx, color, outline, lineWidth) => {
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
};

const drawDot = (ctx, x, y, radius, color, outline) => {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  fillPath(ctx, color, outline, 2);
};

// a station: a triangle that points down
const drawTriangle = (ctx, x, y, size, color, outline) => {
  ctx.beginPath();
  ctx.moveTo(x - size, y - size * 0.8);
  ctx.lineTo(x + size, y - size * 0.8);
  ctx.lineTo(x, y + size);
  ctx.closePath();
  fillPath(ctx, color, outline, 1.5);
};

// A square map of GRID_CELLS × GRID_CELLS with its stations.
// Without values only the background is drawn. `paths` are pairs of station numbers.
// Returns [context, width, pixels per km]
function drawGrid(id, values, toColor, stations, { paths, stationSize, background } = {}) {
  const [ctx, width] = openCanvas(id);
  const cell = width / GRID_CELLS;
  const scale = width / (GRID_CELLS * CELL_KM);

  if (values) {
    values.forEach((value, i) => {
      const column = i % GRID_CELLS;
      const row = Math.floor(i / GRID_CELLS);
      ctx.fillStyle = toColor(value);
      ctx.fillRect(column * cell, row * cell, cell + 0.6, cell + 0.6);
    });
  } else {
    ctx.fillStyle = background || theme.pan;
    ctx.fillRect(0, 0, width, width);
  }

  const place = ([x, y]) => [x * scale, y * scale];
  if (paths) {
    ctx.globalAlpha = Math.max(0.16, 0.9 - paths.length / 500);
    for (const [from, to] of paths) {
      drawLine(ctx, [place(stations[from]), place(stations[to])], theme.ant, 1);
    }
    ctx.globalAlpha = 1;
  }

  const size = stationSize ?? 5 * Math.min(1, 0.45 + width / 360);
  for (const station of stations) {
    drawTriangle(ctx, ...place(station), size, theme.ink, width > 120 && theme.bg);
  }
  return [ctx, width, scale];
}
