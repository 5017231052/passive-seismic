// Turn the dispersion curve into a Vs profile.

{
  addToPage(
    'ant',
    labSection(
      'ant-depth',
      ['Turn the curve into a Vs profile', 'Ubah kurva dispersi menjadi profil Vs'],
      P(
        'Every map point now has a dispersion curve. The last step asks which layers would produce it. There is no direct formula. A computer guesses layers, calculates their curve and compares.',
        'Setiap titik peta kini memiliki kurva dispersi. Langkah terakhir mencari susunan lapisan yang menghasilkannya. Tidak ada rumus langsung untuk itu. Komputer menebak susunan lapisan, menghitung kurvanya, lalu membandingkan.',
      ) +
        P(
          'This lab solves the real Rayleigh-wave equations for your layers each time you move one. The dots are the measurements to match.',
          'Lab ini menyelesaikan persamaan gelombang Rayleigh yang sebenarnya setiap kali Anda menggeser lapisan. Titik-titik adalah data yang harus dicocokkan.',
        ) +
        P(
          'Let the computer search and it keeps every model that fits. The spread shows what the data cannot decide. Lombok, Agung–Batur, Merapi and East Java used a guided search of this kind, the Neighbourhood Algorithm. La Palma used a Bayesian transdimensional one.',
          'Saat komputer mencari, semua model yang cocok disimpan. Sebarannya menunjukkan bagian yang tidak dapat ditentukan oleh data. Lombok, Agung–Batur, Merapi, dan Jawa Timur menggunakan pencarian terarah semacam ini, yaitu Neighbourhood Algorithm. La Palma menggunakan inversi transdimensional Bayesian.',
        ) +
        P(
          'Drag the four velocity bars until the line runs through the dots. Then let the computer try.',
          'Geser keempat batang kecepatan sampai garis melewati titik-titik data. Setelah itu, biarkan komputer mencoba.',
          'try',
        ),
      `<div class="two">${canvasTag('d1', 'height:380px', 'Vs against depth with four movable layers', 'grab')}${canvasTag('d2', 'height:380px', 'Group velocity against period: data and your model')}</div>
        <div class="ctl">${slider('v-1', 'Layer 1 (0 to 0.4 km)', 'Lapisan 1 (0 sampai 0,4 km)', 0.3, 2, 0.02, 1)}${slider('v-2', 'Layer 2 (0.4 to 1.3 km)', 'Lapisan 2 (0,4 sampai 1,3 km)', 0.5, 3, 0.02, 1.8)}${slider('v-3', 'Layer 3 (1.3 to 3.1 km)', 'Lapisan 3 (1,3 sampai 3,1 km)', 0.8, 3.4, 0.02, 2)}${slider('v-4', 'Below 3.1 km', 'Di bawah 3,1 km', 1.5, 3.8, 0.02, 3.4)}</div>
        <div class="seg">
          <button class="go" id="v-go">${T('Let the computer search', 'Biarkan komputer mencari')}</button>
          <button class="go" id="v-tr" aria-pressed="false">${T('Reveal the true layers', 'Tampilkan lapisan sebenarnya')}</button>
        </div>` +
        readouts([
          [
            'v-m',
            'misfit in units of the error (1 is a good fit)',
            'misfit dalam satuan galat (1 berarti cocok)',
            'ant',
          ],
          ['v-c', 'models tried', 'model dicoba'],
          ['v-k', 'of them fit the data', 'di antaranya cocok'],
        ]) +
        P(
          'Vp and density follow Vs through fixed rules here, because the curve depends on them much less (Xia et al., 1999). The solver was checked against the disba library, which the La Palma, Lusi and Ebeko studies used.',
          'Vp dan densitas di sini mengikuti Vs melalui aturan tetap, karena pengaruhnya terhadap kurva jauh lebih kecil (Xia dkk., 1999). Perhitungannya telah diperiksa terhadap pustaka disba, yang digunakan pada studi La Palma, Lusi, dan Ebeko.',
          'note',
        ),
    ),
  );

  const THICKNESSES = [0.4, 0.9, 1.8];
  const CURVE_PERIODS = Array.from({ length: 13 }, (_, i) => 0.6 * (9 / 0.6) ** (i / 12));
  const TRUE_VS = [0.62, 1.25, 2.05, 2.95];
  let observedCurve;
  let goodModels = [];
  let modelsTried = 0;
  let searching = false;
  let trueModelShown = false;
  const dispersionCurve = b => CURVE_PERIODS.map(T => layeredGroupVelocity(T, THICKNESSES, b));

  const curveMisfit = (u, o) => {
    let s = 0;
    for (let i = 0; i < o.length; i++) {
      if (!isFinite(u[i])) {
        return 99;
      }
      s += ((u[i] - o[i]) / (0.03 * o[i])) ** 2;
    }
    return Math.sqrt(s / o.length);
  };

  const sliderModel = () => [1, 2, 3, 4].map(i => sliderValue('v-' + i));
  const DEPTH_SHOWN = 5;

  const stepProfile = (b, X, Y) => {
    const z = [0, 0.4, 1.3, 3.1, DEPTH_SHOWN];
    const p = [];
    b.forEach((v, i) => p.push([X(v), Y(z[i])], [X(v), Y(z[i + 1])]));
    return p;
  };

  // the Vs profile on the left, its dispersion curve against the data on the right
  function drawDepthInversion() {
    if (!observedCurve) {
      return;
    }
    const b = sliderModel();
    const u = dispersionCurve(b);
    const [ctx, width, height] = openCanvas('d1');
    const l = 38;
    const toX = v => l + (v / 4) * (width - l - 6);
    const toY = z => 8 + (z / DEPTH_SHOWN) * (height - 50);
    for (const [m] of goodModels) {
      ctx.globalAlpha = 0.16;
      drawLine(ctx, stepProfile(m, toX, toY), theme.ink, 1.5);
    }
    ctx.globalAlpha = 1;
    for (const z of [0.4, 1.3, 3.1]) {
      drawDashed(
        ctx,
        [
          [l, toY(z)],
          [width - 6, toY(z)],
        ],
        theme.line,
        1,
      );
    }
    drawLine(
      ctx,
      [
        [l, 8],
        [l, toY(DEPTH_SHOWN)],
        [width - 6, toY(DEPTH_SHOWN)],
      ],
      theme.ink,
      1,
    );
    if (trueModelShown) {
      drawLine(ctx, stepProfile(TRUE_VS, toX, toY), theme.hot, 4);
    }
    drawLine(ctx, stepProfile(b, toX, toY), theme.ant, 4);
    [0, 0.4, 1.3, 3.1].forEach((z, i) =>
      drawDot(
        ctx,
        toX(b[i]),
        toY((z + [0.4, 1.3, 3.1, DEPTH_SHOWN][i]) / 2),
        10,
        theme.ant,
        theme.bg,
      ),
    );
    for (const z of [0, 1, 2, 3, 4, 5]) {
      drawText(ctx, z, l - 6, toY(z) + (z ? 5 : 10), theme.ink, 'right');
    }
    for (const v of [1, 2, 3, 4]) {
      drawText(ctx, v, toX(v) - (v === 4 ? 6 : 0), height - 22, theme.ink, 'center');
    }
    drawText(ctx, 'Vs (km/s)', l + (width - l) / 2, height - 4, theme.ink, 'center');
    drawVerticalText(ctx, L('Depth (km)', 'Kedalaman (km)'), 12, height / 2 - 20, theme.ink);

    const [ctx2, width2, height2] = openCanvas('d2');
    const l2 = 40;
    const LX = T => l2 + (Math.log(T / 0.55) / Math.log(9.6 / 0.55)) * (width2 - l2 - 6);
    const um = 3.2;
    const UY = q => 8 + (1 - q / um) * (height2 - 50);
    for (const [, c] of goodModels) {
      ctx2.globalAlpha = 0.14;
      drawLine(
        ctx2,
        c.map((q, i) => [LX(CURVE_PERIODS[i]), UY(q)]),
        theme.ink,
        1.5,
      );
    }
    ctx2.globalAlpha = 1;
    drawLine(
      ctx2,
      u.map((q, i) => [LX(CURVE_PERIODS[i]), UY(q)]),
      theme.ant,
      4,
    );
    observedCurve.forEach((q, i) => {
      drawLine(
        ctx2,
        [
          [LX(CURVE_PERIODS[i]), UY(q * 0.97)],
          [LX(CURVE_PERIODS[i]), UY(q * 1.03)],
        ],
        theme.hot,
        2,
      );
      drawDot(ctx2, LX(CURVE_PERIODS[i]), UY(q), 5, theme.hot, theme.bg);
    });
    drawLine(
      ctx2,
      [
        [l2, 8],
        [l2, UY(0)],
        [width2 - 6, UY(0)],
      ],
      theme.ink,
      1,
    );
    for (const q of [0, 1, 2, 3]) {
      drawText(ctx2, q, l2 - 6, UY(q) + 5, theme.ink, 'right');
    }
    for (const T of [0.6, 1, 2, 5, 9]) {
      drawText(ctx2, formatNumber(T, T < 1 ? 1 : 0), LX(T), height2 - 22, theme.ink, 'center');
    }
    drawText(
      ctx2,
      L('Period (s)', 'Periode (s)'),
      l2 + (width2 - l2) / 2,
      height2 - 4,
      theme.ink,
      'center',
    );
    drawVerticalText(ctx2, 'U (km/s)', 12, height2 / 2 - 20, theme.ink);
    b.forEach((v, i) => setText('v-' + (i + 1) + 'o', formatNumber(v, 2) + ' km/s'));
    setText('v-m', formatNumber(Math.min(99, curveMisfit(u, observedCurve)), 1));
    setText('v-c', formatNumber(modelsTried));
    setText('v-k', formatNumber(goodModels.length));
    if ($('v-go').firstElementChild) {
      $('v-go').innerHTML = searching
        ? T('Stop', 'Berhenti')
        : T('Let the computer search', 'Biarkan komputer mencari');
    }
  }

  const SEARCH_LIMITS = [
    [0.3, 2],
    [0.5, 3],
    [0.8, 3.4],
    [1.5, 3.8],
  ];

  // a random walk that keeps every model that explains the data
  function searchModels() {
    const r = seededRandom(modelsTried + 7);
    let cur = sliderModel();
    let cm = curveMisfit(dispersionCurve(cur), observedCurve);
    const step = () => {
      if (!searching || pageOfHash(location.hash.slice(1)) !== 'ant') {
        searching = false;
        drawDepthInversion();
        return;
      }
      const t = performance.now();
      while (performance.now() - t < 16) {
        const heat = Math.max(0.05, 0.35 * Math.exp(-modelsTried / 220));
        const b = cur.map((v, i) =>
          clamp(v + gaussian(r) * heat * (0.5 + i * 0.25), ...SEARCH_LIMITS[i]),
        );
        modelsTried++;
        const u = dispersionCurve(b);
        const m = curveMisfit(u, observedCurve);
        if (m < cm || r() < Math.exp((cm * cm - m * m) * (cm < 1.5 ? 2 : 0.8))) {
          cur = b;
          cm = m;
          if (m < 1.25 && goodModels.length < 140) {
            goodModels.push([b, u]);
          }
        }
      }
      cur.forEach((v, i) => ($('v-' + (i + 1)).value = v));
      if (modelsTried > 1500 || goodModels.length >= 140) {
        searching = false;
      }
      drawDepthInversion();
      if (searching) {
        requestAnimationFrame(step);
      }
    };
    step();
  }

  $('v-go').onclick = () => {
    searching = !searching;
    if (searching) {
      goodModels = [];
      modelsTried = 0;
      searchModels();
    } else {
      drawDepthInversion();
    }
  };

  $('v-tr').onclick = () => {
    trueModelShown = !trueModelShown;
    toggleButton('v-tr', trueModelShown);
    drawDepthInversion();
  };

  onSlide(['v-1', 'v-2', 'v-3', 'v-4'], () => drawDepthInversion());

  let draggedLayer = 0;

  drag('d1', {
    move(x, y, width, height, first) {
      const z = ((y - 8) / (height - 50)) * DEPTH_SHOWN;
      if (first) {
        draggedLayer = z < 0.4 ? 1 : z < 1.3 ? 2 : z < 3.1 ? 3 : 4;
      }
      $('v-' + draggedLayer).value = ((x - 38) / (width - 44)) * 4;
      drawDepthInversion();
    },
  });

  onStart('ant', () => {
    const r = seededRandom(3);
    observedCurve = dispersionCurve(TRUE_VS).map(u => u * (1 + 0.012 * gaussian(r)));
  });

  onDraw('ant', drawDepthInversion);
}
