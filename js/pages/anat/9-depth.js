// Give every frequency a depth.

{
  addToPage(
    'anat',
    labSection(
      'anat-depth',
      ['Give every frequency a depth', 'Menentukan kedalaman setiap frekuensi'],
      P(
        'Above each map point there is one 1/Qc for every frequency. Low frequencies average deep rock, high frequencies shallow rock. The weights come from Rayleigh kernels, which need a Vs model. ANT supplies it.',
        'Di setiap titik peta terdapat satu nilai 1/Qc untuk setiap frekuensi. Frekuensi rendah merata-ratakan batuan yang dalam, frekuensi tinggi batuan yang dangkal. Bobotnya berasal dari kernel Rayleigh yang memerlukan model Vs. Model tersebut diperoleh dari ANT. Secara matematis, hubungannya dinyatakan sebagai berikut',
      ) +
        equation(
          ['Q_c^{-1}(f)=\\frac{\\int|K_f(z)|\\,Q_c^{-1}(z)\\,dz}{\\int|K_f(z)|\\,dz}'],
          [
            ['f', 'frequency'],
            ['z', 'depth'],
            ['K_f', 'how strongly each depth counts'],
          ],
          'm-avg',
        ) +
        P(
          'Three lessons hide in this lab. The lowest frequency sets the depth limit. A thin deep layer smears out. A wrong Vs model puts a real anomaly at the wrong depth.',
          'dengan K<sub>f</sub>(z) adalah kernel kedalaman pada frekuensi f dan z adalah kedalaman. Ada tiga pelajaran di lab ini. Frekuensi terendah menentukan batas kedalaman. Lapisan tipis yang dalam akan kabur. Model Vs yang salah menempatkan anomali nyata pada kedalaman yang keliru.',
        ) +
        P(
          'Draw your own profile on the first plot. Then lower the smallest frequency from 0.3 Hz (La Palma) to 0.1 Hz (Lusi, Ebeko) and see how much deeper you can look.',
          'Gambar profil Anda pada grafik pertama. Lalu turunkan frekuensi terkecil dari 0,3 Hz (La Palma) menjadi 0,1 Hz (Lusi, Ebeko) dan lihat seberapa dalam jangkauannya bertambah.',
          'try',
        ),
      `<div class="two">${canvasTag('y1', 'height:420px', '1/Qc against depth: drag to draw the true profile, compare with the recovered one', 'draw')}${canvasTag('y2', 'height:420px', '1/Qc against frequency, and the mean depth of each frequency')}</div>` +
        choices(
          'y-p',
          [
            ['one', 'One layer', 'Satu lapisan'],
            ['two', 'Two layers', 'Dua lapisan'],
            ['chk', 'Checkerboard', 'Checkerboard'],
          ],
          'two',
        ) +
        `<div class="ctl">${slider('y-f', 'Lowest frequency', 'Frekuensi terendah', 0.1, 0.8, 0.05, 0.3)}${slider('y-v', 'Error in the Vs model', 'Kesalahan model Vs', -30, 30, 5, 0)}${slider('y-e', 'Damping ε', 'Bobot damping ε', 0, 10, 1, 4)}</div>` +
        readouts([
          [
            'y-z',
            'mean depth of the lowest frequency',
            'kedalaman rata-rata frekuensi terendah',
            'hot',
          ],
          [
            'y-m',
            'match above that depth (1 is perfect)',
            'kecocokan di atas kedalaman tersebut (1 berarti sempurna)',
            'anat',
          ],
          ['y-b', 'match below it', 'kecocokan di bawahnya'],
        ]) +
        P(
          'Published limits: 2 km, partly 3 km, on La Palma. About 2.5 to 3 km at Lusi. 4 km, partly 6 km, at Ebeko.',
          'Batas yang diterbitkan: 2 km dan sebagian 3 km di La Palma. Sekitar 2,5 sampai 3 km di Lusi. 4 km dan sebagian 6 km di Ebeko.',
          'note',
        ),
    ),
  );

  const kernelTable = [];
  const LOSS_SHOWN = 0.1;
  const DEPTH_SHOWN = 7;
  let trueLayers;

  const LAYER_PRESETS = {
    one: z => (z > 0.8 && z < 1.8 ? 0.065 : 0.016),
    two: z => (z > 0.7 && z < 1.5 ? 0.065 : z > 3.2 && z < 4.6 ? 0.065 : 0.016),
    chk: z => (Math.floor(z / 1.5) % 2 ? 0.055 : 0.016),
  };

  const fillLayers = k => {
    trueLayers = LAYER_CENTER.map(LAYER_PRESETS[k]);
  };

  fillLayers('two');

  // the true and the recovered layers, the data and the depth that each frequency senses
  function drawDepthLab() {
    const [ctx, width, height] = openCanvas('y1');
    if (kernelTable.length < KERNEL_FREQUENCIES.length) {
      drawText(
        ctx,
        L('Computing Rayleigh kernels…', 'Menghitung kernel Rayleigh…') +
          ' ' +
          Math.round((kernelTable.length / KERNEL_FREQUENCIES.length) * 100) +
          '%',
        8,
        height / 2,
        theme.ink,
      );
      openCanvas('y2');
      return;
    }
    const f0 = sliderValue('y-f');
    const sc = 1 + sliderValue('y-v') / 100;
    const e = 0.004 * 2 ** (sliderValue('y-e') * 0.7);
    const F = Array.from({ length: 13 }, (_, i) => f0 * (3.3 / f0) ** (i / 12));
    const Kt = F.map(f => depthKernelFor(kernelTable, f));
    const Kw = F.map(f => depthKernelFor(kernelTable, f, sc));
    const r = seededRandom(2);
    const d = Kt.map(
      k => k.reduce((s, v, i) => s + v * trueLayers[i], 0) * (1 + 0.02 * gaussian(r)),
    );
    const m = invertDepth(Kw, d, e);
    const mz = Kt.map(k => k.reduce((s, v, i) => s + v * LAYER_CENTER[i], 0));
    const l = 38;
    const toX = v => l + (clamp(v, 0, LOSS_SHOWN) / LOSS_SHOWN) * (width - l - 8);
    const toY = z => 10 + (z / DEPTH_SHOWN) * (height - 54);
    const top = i => LAYER_CENTER[i] - LAYER_THICKNESS[i] / 2;
    const st = v => {
      const p = [];
      v.forEach((q, i) => {
        if (top(i) < DEPTH_SHOWN) {
          p.push(
            [toX(q), toY(top(i))],
            [toX(q), Math.min(toY(DEPTH_SHOWN), toY(top(i) + LAYER_THICKNESS[i]))],
          );
        }
      });
      return p;
    };
    ctx.fillStyle = theme.pan;
    ctx.fillRect(l, toY(mz[0]), width - l - 8, toY(DEPTH_SHOWN) - toY(mz[0]));
    ctx.fillStyle = theme.anat;
    ctx.globalAlpha = 0.16;
    trueLayers.forEach((q, i) => {
      if (top(i) < DEPTH_SHOWN) {
        ctx.fillRect(
          l,
          toY(top(i)),
          toX(q) - l,
          Math.min(toY(DEPTH_SHOWN), toY(top(i) + LAYER_THICKNESS[i])) - toY(top(i)),
        );
      }
    });
    ctx.globalAlpha = 1;
    drawLine(ctx, st(trueLayers), theme.anat, 2.5);
    drawLine(
      ctx,
      LAYER_CENTER.map((z, i) => [toX(m[i]), z <= DEPTH_SHOWN ? toY(z) : NaN]),
      theme.hot,
      4,
    );
    drawDashed(
      ctx,
      [
        [l, toY(mz[0])],
        [width - 8, toY(mz[0])],
      ],
      theme.ink,
      1.5,
    );
    drawLine(
      ctx,
      [
        [l, 10],
        [l, toY(DEPTH_SHOWN)],
        [width - 8, toY(DEPTH_SHOWN)],
      ],
      theme.ink,
      1,
    );
    for (const z of [0, 1, 2, 3, 4, 5, 6, 7]) {
      drawText(ctx, z, l - 6, toY(z) + (z ? 5 : 10), theme.ink, 'right');
    }
    for (const v of [0.02, 0.06, 0.1]) {
      drawText(
        ctx,
        formatNumber(v, 2),
        toX(v) - (v === 0.1 ? 12 : 0),
        height - 24,
        theme.ink,
        'center',
      );
    }
    drawText(ctx, '1/Qc', l + (width - l) / 2, height - 6, theme.ink, 'center');
    drawVerticalText(ctx, L('Depth (km)', 'Kedalaman (km)'), 12, height / 2 - 20, theme.ink);
    drawText(ctx, L('yours', 'milik Anda'), width - 12, 28, theme.anat, 'right');
    drawText(ctx, L('recovered', 'hasil inversi'), width - 12, 46, theme.hot, 'right');

    const [ctx2, width2, height2] = openCanvas('y2');
    const l2 = 44;
    const XF = f => l2 + (Math.log(f / 0.09) / Math.log(3.6 / 0.09)) * (width2 - l2 - 8);
    const h1 = height2 * 0.46;
    const Y1 = v => 10 + (1 - clamp(v, 0, LOSS_SHOWN * 0.7) / (LOSS_SHOWN * 0.7)) * (h1 - 14);
    const pr = Kw.map(k => k.reduce((s, v, i) => s + v * m[i], 0));
    drawLine(
      ctx2,
      F.map((f, i) => [XF(f), Y1(pr[i])]),
      theme.hot,
      3,
    );
    F.forEach((f, i) => drawDot(ctx2, XF(f), Y1(d[i]), 5, theme.anat, theme.bg));
    drawLine(
      ctx2,
      [
        [l2, 10],
        [l2, h1],
        [width2 - 8, h1],
      ],
      theme.ink,
      1,
    );
    for (const v of [0, 0.03, 0.06]) {
      drawText(ctx2, formatNumber(v, 2), l2 - 5, Y1(v) + 5, theme.ink, 'right');
    }
    drawText(ctx2, '1/Qc(f)', l2 + 8, 22, theme.ink);
    const y2 = h1 + 26;
    const h2 = height2 - y2 - 46;
    const Y2 = z => y2 + (z / DEPTH_SHOWN) * h2;
    F.forEach((f, i) => {
      const k = Kt[i];
      const c = k.reduce((s, v) => s + v, 0);
      let lo = 0;
      let hi = DEPTH_SHOWN;
      k.reduce((s, v, j) => {
        const n = s + v / c;
        if (s < 0.16 && n >= 0.16) {
          lo = LAYER_CENTER[j];
        }
        if (s < 0.84 && n >= 0.84) {
          hi = LAYER_CENTER[j];
        }
        return n;
      }, 0);
      drawLine(
        ctx2,
        [
          [XF(f), Y2(lo)],
          [XF(f), Y2(Math.min(DEPTH_SHOWN, hi))],
        ],
        theme.anat,
        7,
      );
      drawDot(ctx2, XF(f), Y2(Math.min(DEPTH_SHOWN, mz[i])), 4, theme.ink);
    });
    drawLine(
      ctx2,
      [
        [l2, y2],
        [l2, Y2(DEPTH_SHOWN)],
        [width2 - 8, Y2(DEPTH_SHOWN)],
      ],
      theme.ink,
      1,
    );
    drawText(
      ctx2,
      L('depth sensed (km)', 'kedalaman terjangkau (km)'),
      width2 - 10,
      y2 + h2 * 0.86,
      theme.ink,
      'right',
    );
    for (const z of [0, 2, 4, 6]) {
      drawText(ctx2, z, l2 - 5, Y2(z) + (z ? 5 : 9), theme.ink, 'right');
    }
    for (const f of [0.1, 0.3, 1, 3]) {
      drawText(ctx2, formatNumber(f, f < 1 ? 1 : 0), XF(f), height2 - 24, theme.ink, 'center');
    }
    drawText(
      ctx2,
      L('Frequency (Hz)', 'Frekuensi (Hz)'),
      l2 + (width2 - l2) / 2,
      height2 - 6,
      theme.ink,
      'center',
    );
    const mt = (a, b) => {
      const I = LAYER_CENTER.map((z, i) => i).filter(
        i => LAYER_CENTER[i] >= a && LAYER_CENTER[i] < b,
      );
      if (I.length < 3) {
        return null;
      }
      const W0 = I.reduce((s, i) => s + LAYER_THICKNESS[i], 0);
      const ma = I.reduce((s, i) => s + LAYER_THICKNESS[i] * trueLayers[i], 0) / W0;
      const mb = I.reduce((s, i) => s + LAYER_THICKNESS[i] * m[i], 0) / W0;
      let p = 0;
      let q = 0;
      let u = 0;
      for (const i of I) {
        p += LAYER_THICKNESS[i] * (trueLayers[i] - ma) * (m[i] - mb);
        q += LAYER_THICKNESS[i] * (trueLayers[i] - ma) ** 2;
        u += LAYER_THICKNESS[i] * (m[i] - mb) ** 2;
      }
      return q * u > 1e-14 ? p / Math.sqrt(q * u) : null;
    };
    const sh = v => (v === null ? '–' : formatNumber(Math.max(0, v), 2));
    setText('y-fo', formatNumber(f0, 2) + ' Hz');
    setText('y-vo', (sc > 1 ? '+' : '') + sliderValue('y-v') + '%');
    setText('y-eo', formatNumber(e, 3));
    setText('y-z', formatNumber(mz[0], 1) + ' km');
    setText('y-m', sh(mt(0, mz[0])));
    setText('y-b', sh(mt(mz[0], DEPTH_SHOWN)));
  }

  onChoice('y-p', v => {
    fillLayers(v);
    drawDepthLab();
  });

  onSlide(['y-f', 'y-v', 'y-e'], () => drawDepthLab());

  drag('y1', {
    move(x, y, width, height) {
      const z = clamp(((y - 10) / (height - 54)) * DEPTH_SHOWN, 0, DEPTH_SHOWN - 0.01);
      const i = LAYER_CENTER.findIndex((c, j) => c + LAYER_THICKNESS[j] / 2 > z);
      trueLayers[i] = clamp(((x - 38) / (width - 46)) * LOSS_SHOWN, 0.002, LOSS_SHOWN);
      pressChoice('y-p', '');
      drawDepthLab();
    },
  });

  onStart('anat', () =>
    runInSlices(
      () => {
        kernelTable.push(computeDepthKernel(kernelTable.length));
        return kernelTable.length < KERNEL_FREQUENCIES.length;
      },
      () => {
        if (currentPage === 'anat') {
          drawDepthLab();
        }
      },
    ),
  );

  onDraw('anat', drawDepthLab);
}
