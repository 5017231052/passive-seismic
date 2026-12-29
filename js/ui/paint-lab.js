// The paint-and-recover lab, shared by the ANT page (rays) and the ANAT page (kernels).
// The reader paints a map, the station pairs measure it, and the inversion tries to get it back.

// Texts and colours that differ between the two methods. `prefix` starts the id of every element
const PAINT_LABS = {
  ray: {
    prefix: 'pa',
    toColor: velocityColor,
    accent: 'ant',
    coverage: ['Paths, one per pair', 'Lintasan, satu per pasangan'],
    brushes: [
      ['1', 'Paint slow', 'Lukis lambat'],
      ['-1', 'Paint fast', 'Lukis cepat'],
      ['0', 'Erase', 'Hapus'],
    ],
    showError: value => formatNumber(value * 0.13, 2) + ' s',
  },
  kernel: {
    prefix: 'pq',
    toColor: attenuationColor,
    accent: 'anat',
    coverage: ['Coverage of all kernels', 'Cakupan semua kernel'],
    brushes: [
      ['1', 'Paint absorbing rock', 'Lukis batuan penyerap'],
      ['-1', 'Paint clear rock', 'Lukis batuan beratenuasi rendah'],
      ['0', 'Erase', 'Hapus'],
    ],
    showError: value => formatNumber(value, 1) + '%',
  },
};

const paintLabHtml = ({ prefix, accent, coverage, brushes }) => {
  const map = (number, className, description, caption) =>
    `<figure>
      <canvas id="${prefix}${number}"${className} role="img" aria-label="${translate(description)}"></canvas>
      <figcaption>${T(...caption)}</figcaption>
    </figure>`;

  return `<div class="trio">
      ${map(1, ' class="draw"', 'Map to paint on', ['Paint here', 'Lukis di sini'])}
      ${map(2, '', 'Stations and coverage', coverage)}
      ${map(3, '', 'Recovered map', ['Recovered', 'Hasil inversi'])}
    </div>
    ${choices(prefix + 'b', brushes, '1')}
    <div class="ctl">
      ${slider(prefix + 'n', 'Stations', 'Jumlah stasiun', 5, 30, 1, 18)}
      ${slider(prefix + 'r', 'Brush radius', 'Ukuran kuas', 1, 7, 0.5, 3.5)}
      ${slider(prefix + 'x', 'Measurement error', 'Galat pengukuran', 0, 4, 0.25, 1)}
      ${slider(prefix + 's', 'Checkerboard size', 'Ukuran checkerboard', 4, 14, 2, 8)}
    </div>
    <div class="seg">
      <button class="go" id="${prefix}k">${T('Draw the checkerboard', 'Gambar checkerboard')}</button>
      <button class="go" id="${prefix}c">${T('Clear the map', 'Kosongkan peta')}</button>
    </div>
    <div class="two mid">
      <div>
        <canvas id="${prefix}l" class="grab" style="height:230px" role="img" aria-label="${translate('L-curve: misfit against roughness. Drag to choose the smoothing.')}"></canvas>
      </div>
      <div>
        ${P('The L-curve. Drag the dot to choose ε.', 'L-curve. Geser titik untuk memilih ε.', 'note')}
        ${readouts([
          [prefix + 'e', 'smoothing ε', 'bobot ε', 'hot'],
          [
            prefix + 'm',
            'match with your painting (1 is perfect)',
            'kecocokan dengan lukisan (1 berarti sempurna)',
            accent,
          ],
          [prefix + 'q', 'pairs used', 'pasangan digunakan'],
        ])}
      </div>
    </div>`;
};

// builds the lab inside the element `host` and returns the function that draws all of it
function paintLab(host, mode) {
  const lab = PAINT_LABS[mode];
  const { prefix, toColor } = lab;
  $(host).innerHTML = paintLabHtml(lab);
  const value = name => sliderValue(prefix + name);
  const show = (name, text) => setText(prefix + name, text);

  // smoothing weights from weak to strong, evenly spaced on a logarithmic scale
  const SMOOTHING = Array.from({ length: 9 }, (_, i) => 10 ** (-1.5 + i * 0.35));
  let smoothing = 3; // place in the list
  let map = testMap('field');
  let brush = 1;
  let pairs;
  let stationCount;
  let curve = null; // [misfit, roughness] for every smoothing weight, as logarithms
  let curvePoints = [];

  const measurePairs = () => {
    if (stationCount !== value('n')) {
      stationCount = value('n');
      pairs = stationPairs(mode, STATIONS.slice(0, stationCount));
      curve = null;
    }
  };

  // how much all kernels together feel each cell, from −1 (nothing) to 1 (most)
  const coverage = () => {
    const sum = new Float64Array(map.length);
    pairs.G.forEach(row => row.forEach((weight, i) => (sum[i] += weight)));
    const most = Math.max(...sum) || 1;
    return sum.map(weight => (weight / most) * 2 - 1);
  };

  const drawMaps = () => {
    measurePairs();
    const stations = STATIONS.slice(0, stationCount);
    const weight = SMOOTHING[smoothing];
    const result = runTomography(mode, pairs, map, weight, value('x'));

    drawGrid(prefix + 1, map, toColor, []);
    if (mode === 'ray') {
      drawGrid(prefix + 2, null, null, stations, { paths: pairs.P });
    } else {
      drawGrid(prefix + 2, coverage(), attenuationColor, stations);
    }
    drawGrid(prefix + 3, result.m, toColor, stations, { stationSize: 3.5 });

    show('no', stationCount);
    show('ro', formatNumber(value('r'), 1) + ' km');
    show('xo', lab.showError(value('x')));
    show('so', value('s') + ' km');
    show('e', formatNumber(weight, 2));
    show('m', formatNumber(result.corr, 2));
    show('q', pairs.P.length);
  };

  const drawCurve = () => {
    measurePairs();
    curve ??= SMOOTHING.map(weight => {
      const { misfit, rough } = runTomography(mode, pairs, map, weight, value('x'), 50);
      return [Math.log10(misfit + 1e-9), Math.log10(rough + 1e-9)];
    });

    // position of a value between the smallest (0) and the largest one (1)
    const share = axis => {
      const values = curve.map(point => point[axis]);
      const min = Math.min(...values);
      const range = Math.max(...values) - min || 1;
      return point => (point[axis] - min) / range;
    };
    const misfitShare = share(0);
    const roughnessShare = share(1);

    const [ctx, width, height] = openCanvas(prefix + 'l');
    curvePoints = curve.map(point => [
      34 + misfitShare(point) * (width - 56),
      height - 34 - roughnessShare(point) * (height - 52),
    ]);
    const axes = [
      [24, 6],
      [24, height - 24],
      [width - 4, height - 24],
    ];
    drawLine(ctx, axes, theme.ink, 1);
    drawLine(ctx, curvePoints, theme.ink, 2);
    curvePoints.forEach(([x, y], i) => {
      const isChosen = i === smoothing;
      drawDot(ctx, x, y, isChosen ? 10 : 5, isChosen ? theme.hot : theme.ink, theme.pan);
    });
    drawText(ctx, L('misfit →', 'misfit →'), width - 6, height - 6, theme.ink, 'right');
    drawVerticalText(ctx, L('roughness →', 'kekasaran →'), 13, height / 2, theme.ink);
  };

  const drawAll = () => {
    drawMaps();
    curve = null;
    drawCurve();
  };

  const chooseSmoothing = index => {
    smoothing = index;
    drawMaps();
    drawCurve();
  };

  drag(prefix + 1, {
    move(x, y, width) {
      const kmPerPixel = (GRID_CELLS * CELL_KM) / width;
      const radius = Math.max(value('r'), 1.05); // never smaller than one cell
      for (let i = 0; i < map.length; i++) {
        const cellX = ((i % GRID_CELLS) + 0.5) * CELL_KM;
        const cellY = (Math.floor(i / GRID_CELLS) + 0.5) * CELL_KM;
        if (Math.hypot(cellX - x * kmPerPixel, cellY - y * kmPerPixel) <= radius) {
          map[i] = brush;
        }
      }
      drawMaps();
    },
    up: drawAll,
  });

  drag(prefix + 'l', {
    move(x, y) {
      const index = nearestPoint(curvePoints, x, y, 1e4);
      if (index !== smoothing) {
        chooseSmoothing(index);
      }
    },
    key: (dx, dy) => chooseSmoothing(clamp(smoothing + (dx || dy), 0, SMOOTHING.length - 1)),
  });

  onChoice(prefix + 'b', chosen => (brush = +chosen));
  onSlide([prefix + 'n', prefix + 'x', prefix + 'r', prefix + 's'], drawMaps);
  onSettle([prefix + 'n', prefix + 'x'], drawAll);

  $(prefix + 'k').onclick = () => {
    map = testMap(value('s'));
    drawAll();
  };
  $(prefix + 'c').onclick = () => {
    map = new Float64Array(GRID_CELLS * GRID_CELLS);
    drawAll();
  };

  return drawAll;
}
