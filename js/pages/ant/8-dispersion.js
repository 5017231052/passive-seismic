// Pick the dispersion curve (frequency-time analysis, FTAN).

{
  addToPage(
    'ant',
    labSection(
      'ant-ftan',
      ['Pick the dispersion curve yourself', 'Pilih sendiri kurva dispersinya'],
      P(
        'Long-period waves reach deeper and usually travel faster. Frequency-time analysis (FTAN) measures this. It passes the EGF through a narrow Gaussian filter around one period, finds the time τ when the envelope peaks, and moves on to the next period:',
        'Gelombang berperiode panjang menjangkau lebih dalam dan umumnya merambat lebih cepat. Frequency-time analysis (FTAN) mengukur sifat ini. EGF disaring dengan filter Gaussian sempit di sekitar satu periode, waktu puncak envelope (τ) dicari, lalu proses diulang untuk periode berikutnya. Secara matematis, filter dan kecepatan grup dinyatakan sebagai berikut',
      ) +
        equation(
          [
            'G(\\omega)=\\exp\\!\\left[-\\alpha\\left(\\frac{\\omega-\\omega_0}{\\omega_0}\\right)^{\\!2}\\right]',
            'U=\\frac{r}{\\tau}',
          ],
          [
            ['\\omega_0', 'frequency the filter lets through'],
            ['\\alpha', 'sharpness of the filter'],
            ['r', 'distance between the stations'],
            ['U', 'group velocity'],
          ],
          'm-ftan',
        ) +
        P(
          'A large α gives a sharp period and a blurred time. A small α does the opposite. No setting makes both sharp.',
          'dengan ω<sub>0</sub> adalah frekuensi pusat filter, α adalah pengatur lebar filter, r adalah jarak antarstasiun, dan U adalah kecepatan grup. Nilai α yang besar menajamkan periode tetapi mengaburkan waktu. Nilai yang kecil berlaku sebaliknya.',
        ) +
        P(
          'The hatched periods fail the 3λ rule: stations closer than three wavelengths see the wave before it has separated from zero lag, and the ridge bends away from the truth.',
          'Periode yang diarsir tidak memenuhi aturan 3λ. Jika jarak stasiun kurang dari tiga panjang gelombang, gelombang belum terpisah dari lag nol dan ridge menyimpang dari nilai sebenarnya.',
        ) +
        P(
          'Drag across the picture to draw your curve along the bright ridge, then reveal the truth. Can you get below 3%?',
          'Geser pada gambar untuk menggambar kurva di sepanjang ridge yang terang, lalu tampilkan nilai sebenarnya. Dapatkah selisihnya di bawah 3%?',
          'try',
        ),
      canvasTag(
        'f1',
        'height:380px',
        'Energy by period and group velocity. Drag to draw a dispersion curve.',
        'draw',
      ) +
        canvasTag(
          'f2',
          'height:130px',
          'EGF filtered around the last picked period, with its envelope',
        ) +
        `<div class="ctl">${slider('f-d', 'Station distance r', 'Jarak stasiun r', 6, 30, 1, 18)}${slider('f-a', 'Filter sharpness α', 'Ketajaman filter α', 3, 60, 1, 16)}</div>
<div class="seg"><button class="go" id="f-au">${T('Pick automatically', 'Picking otomatis')}</button><button class="go" id="f-cl">${T('Clear', 'Hapus')}</button><button class="go" id="f-tr" aria-pressed="false">${T('Reveal the truth', 'Tampilkan nilai benar')}</button></div>` +
        readouts([
          ['f-n', 'periods picked', 'periode terpilih'],
          [
            'f-e',
            'average difference inside the 3λ limit',
            'selisih rata-rata di dalam batas 3λ',
            'ant',
          ],
          ['f-o', 'average difference outside it', 'selisih rata-rata di luar batas', 'hot'],
        ]),
    ),
  );

  let sourceCache = {};
  let picks = [];
  let shownPeriod = 5;
  let truthShown = false;
  const PERIOD_MIN = 2;
  const PERIOD_MAX = 10;
  const SPEED_MIN = 0.35;
  const SPEED_MAX = 1.6;
  const FRAME = { l: 44, t: 8, b: 40 };

  const currentSource = () => {
    const d = sliderValue('f-d');
    return sourceCache[d] || (sourceCache[d] = new VirtualSource(d).run(180));
  };

  const farFieldLimit = d => {
    let t = 2;
    while (t < 12 && d >= 3 * phaseVelocity(1 / t) * t) {
      t += 0.05;
    }
    return t;
  };

  const envelopeColumn = (R, d, T, al) =>
    envelopeAt(
      R,
      T,
      al,
      Array.from(
        { length: 70 },
        (_, j) => d / (SPEED_MAX - ((SPEED_MAX - SPEED_MIN) * (j + 0.5)) / 70),
      ),
    );

  let ftanImage;
  let ftanKey;

  // the envelope for every period and speed, with the picked curve
  function drawFtan() {
    const d = sliderValue('f-d');
    const al = sliderValue('f-a');
    const V = currentSource();
    const [ctx, width, height] = openCanvas('f1');
    const W = width - FRAME.l - 6;
    const H = height - FRAME.t - FRAME.b;
    const toX = T => FRAME.l + ((T - PERIOD_MIN) / (PERIOD_MAX - PERIOD_MIN)) * W;
    const toY = u => FRAME.t + ((SPEED_MAX - u) / (SPEED_MAX - SPEED_MIN)) * H;
    const k = d + '/' + al;
    if (ftanKey !== k) {
      ftanImage = Array.from({ length: 49 }, (_, i) => {
        const e = envelopeColumn(
          V.R,
          d,
          PERIOD_MIN + ((PERIOD_MAX - PERIOD_MIN) * (i + 0.5)) / 49,
          al,
        );
        const m = Math.max(...e);
        return e.map(v => v / m);
      });
      ftanKey = k;
    }
    ftanImage.forEach((e, i) =>
      e.forEach((v, j) => {
        ctx.fillStyle = mixColors(theme.pan, theme.ant, v ** 2.2);
        ctx.fillRect(FRAME.l + (i * W) / 49, FRAME.t + (j * H) / 70, W / 49 + 0.6, H / 70 + 0.6);
      }),
    );
    const tc = farFieldLimit(d);
    if (tc < PERIOD_MAX) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(toX(Math.max(tc, PERIOD_MIN)), FRAME.t, W, H);
      ctx.clip();
      ctx.globalAlpha = 0.4;
      for (let q = -H; q < W + H; q += 12) {
        drawLine(
          ctx,
          [
            [FRAME.l + q, FRAME.t + H],
            [FRAME.l + q + H, FRAME.t],
          ],
          theme.ink,
          1.2,
        );
      }
      ctx.restore();
    }
    if (truthShown) {
      drawLine(
        ctx,
        Array.from({ length: 60 }, (_, i) => {
          const T = PERIOD_MIN + ((PERIOD_MAX - PERIOD_MIN) * i) / 59;
          return [toX(T), toY(groupVelocity(1 / T))];
        }),
        theme.ink,
        3,
      );
    }
    const pts = picks.map((u, i) => [toX(PERIOD_MIN + i * 0.25), u ? toY(u) : NaN]);
    drawLine(ctx, pts, theme.hot, 3);
    for (const p of pts) {
      if (isFinite(p[1])) {
        drawDot(ctx, ...p, 4, theme.hot, theme.bg);
      }
    }
    for (const q of [2, 4, 6, 8, 10]) {
      drawText(ctx, q, toX(q) - (q === 10 ? 6 : 0), height - 22, theme.ink, 'center');
    }
    for (const q of [0.5, 1, 1.5]) {
      drawText(ctx, formatNumber(q, 1), FRAME.l - 6, toY(q) + 5, theme.ink, 'right');
    }
    drawText(ctx, L('Period (s)', 'Periode (s)'), FRAME.l + W / 2, height - 4, theme.ink, 'center');
    drawVerticalText(ctx, 'U (km/s)', 12, FRAME.t + H / 2, theme.ink);

    const [ctx2, width2, height2] = openCanvas('f2');
    const ts = Array.from({ length: 320 }, (_, i) => (i / 320) * ((d / SPEED_MIN) * 1.05));
    const wv = envelopeAt(V.R, shownPeriod, al, ts, true);
    const en = envelopeAt(V.R, shownPeriod, al, ts);
    const m = Math.max(...en);
    const XT = t => (t / ts[319]) * width2;
    drawLine(
      ctx2,
      ts.map((t, i) => [XT(t), height2 * 0.5 - (wv[i] / m) * height2 * 0.32]),
      theme.ink,
      1.3,
    );
    for (const s of [1, -1]) {
      drawLine(
        ctx2,
        ts.map((t, i) => [XT(t), height2 * 0.5 - ((s * en[i]) / m) * height2 * 0.32]),
        theme.ant,
        2,
      );
    }
    const pk = picks[Math.round((shownPeriod - PERIOD_MIN) / 0.25)];
    if (pk) {
      drawLine(
        ctx2,
        [
          [XT(d / pk), 4],
          [XT(d / pk), height2 - 18],
        ],
        theme.hot,
        3,
      );
    }
    drawText(
      ctx2,
      'T = ' + formatNumber(shownPeriod, 2) + ' s',
      width2 - 2,
      14,
      theme.ink,
      'right',
    );
    drawText(ctx2, '0', 2, height2 - 3, theme.ink);
    drawText(ctx2, formatNumber(ts[319]) + ' s', width2 - 2, height2 - 3, theme.ink, 'right');
    setText('f-do', d + ' km');
    setText('f-ao', al);
    let e = [];
    let o = [];
    picks.forEach((u, i) => {
      if (!u) {
        return;
      }
      const T = PERIOD_MIN + i * 0.25;
      const q = Math.abs(u / groupVelocity(1 / T) - 1) * 100;
      (T <= tc ? e : o).push(q);
    });
    const av = a =>
      a.length ? formatNumber(a.reduce((p, q) => p + q, 0) / a.length, 1) + '%' : '–';
    setText('f-n', e.length + o.length + ' / 33');
    setText('f-e', av(e));
    setText('f-o', av(o));
  }

  let lastPick;

  drag('f1', {
    hit: (x, y, width, height) => x > FRAME.l && y < height - FRAME.b,
    move(x, y, width, height, first) {
      const i = clamp(Math.round(((x - FRAME.l) / (width - FRAME.l - 6)) * 32), 0, 32);
      const u = clamp(
        SPEED_MAX - ((y - FRAME.t) / (height - FRAME.t - FRAME.b)) * (SPEED_MAX - SPEED_MIN),
        SPEED_MIN,
        SPEED_MAX,
      );
      if (first) {
        lastPick = null;
        delete tweens.pick;
      }
      const a = lastPick || [i, u];
      const n = Math.abs(i - a[0]);
      for (let q = 0; q <= n; q++) {
        const t = n ? q / n : 1;
        picks[Math.round(a[0] + (i - a[0]) * t)] = a[1] + (u - a[1]) * t;
      }
      for (let q = 0; q < 33; q++) {
        picks[q] = picks[q] || 0;
      }
      lastPick = [i, u];
      shownPeriod = PERIOD_MIN + i * 0.25;
      drawFtan();
    },
  });

  $('f-cl').onclick = () => {
    delete tweens.pick;
    picks = [];
    drawFtan();
  };

  $('f-tr').onclick = () => {
    truthShown = !truthShown;
    toggleButton('f-tr', truthShown);
    drawFtan();
  };

  $('f-au').onclick = () => {
    const d = sliderValue('f-d');
    const al = sliderValue('f-a');
    const V = currentSource();
    picks = Array.from({ length: 33 }, (_, i) => {
      const e = envelopeColumn(V.R, d, PERIOD_MIN + i * 0.25, al);
      const j = e.indexOf(Math.max(...e));
      return SPEED_MAX - ((SPEED_MAX - SPEED_MIN) * (j + 0.5)) / 70;
    });
    const a = picks;
    tween('pick', 1100, p => {
      const n = Math.max(1, Math.round(p * 33));
      picks = a.map((u, i) => (i < n ? u : 0));
      shownPeriod = PERIOD_MIN + (n - 1) * 0.25;
      drawFtan();
    });
  };

  onSlide(['f-a'], () => drawFtan());

  onSlide(['f-d'], () => {
    setText('f-do', sliderValue('f-d') + ' km');
  });

  onSettle(['f-d'], () => {
    delete tweens.pick;
    picks = [];
    drawFtan();
  });

  onDraw('ant', drawFtan);
}
