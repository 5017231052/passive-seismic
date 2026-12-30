// Stack until the signal stands out.

{
  addToPage(
    'ant',
    labSection(
      'ant-stack',
      ['Stack until the signal stands out', 'Stacking sampai sinyal terlihat jelas'],
      P(
        'One window is mostly random. Adding windows makes the shared signal grow with N and the random part only with √N. Real records improve a little more slowly than that (Bensen et al., 2007). The two sides can then be folded into one symmetric trace, and quality is measured as a signal-to-noise ratio:',
        'Satu jendela didominasi bagian acak. Penjumlahan jendela membuat sinyal tumbuh sebanding N, sedangkan bagian acak hanya sebanding √N. Rekaman nyata membaik sedikit lebih lambat dari itu (Bensen dkk., 2007). Kedua sisi dapat dilipat menjadi satu rekaman simetris, lalu mutunya diukur dengan SNR. Secara matematis, keduanya dinyatakan sebagai berikut',
      ) +
        equation(
          [
            'C_{\\text{sym}}(t)=\\frac{C(t)+C(-t)}{2}',
            '\\text{SNR}=\\frac{\\max|C|}{\\operatorname{rms}(C_{\\text{noise}})}',
          ],
          [
            ['C(t)', 'correlation at shift t'],
            ['C_{\\text{noise}}', 'the part with noise only'],
            ['\\operatorname{rms}', 'typical size'],
          ],
          'm-fold',
        ) +
        P(
          'Check the SNR at every period, because an EGF can be clear at 5 s and useless at 2 s. Bensen et al. (2007) ask for more than 10. Lombok accepted 5 and California 4. Ritzwoller and Feng (2019) give 10 to 20 as the common limit, and 5 to 8 where data are scarce. The bars use the folded trace.',
          'dengan C adalah hasil korelasi, max|C| adalah puncak di jendela sinyal, dan rms(C<sub>noise</sub>) adalah tingkat noise setelah sinyal. SNR perlu diperiksa pada setiap periode, karena EGF dapat jelas pada 5 s tetapi tidak berguna pada 2 s. Bensen dkk. (2007) mensyaratkan lebih dari 10. Lombok menerima 5 dan California 4. Menurut Ritzwoller dan Feng (2019), batas yang umum adalah 10 sampai 20, dan 5 sampai 8 jika data terbatas. Batang pada grafik menggunakan rekaman yang sudah dilipat.',
        ) +
        P(
          'Which periods pass 10 first, and which are still too weak after 400 windows?',
          'Periode mana yang lebih dahulu melewati nilai 10, dan mana yang masih lemah setelah 400 jendela?',
          'try',
        ) +
        `<h3 style="margin-top:28px">${T('How long did others record?', 'Berapa lama studi lain merekam?')}</h3><div class="bars" id="s-b"></div>`,
      canvasTag('s1', 'height:220px', 'Stacked correlation') +
        canvasTag('s2', 'height:200px', 'Signal-to-noise ratio for each period') +
        `<div class="ctl">${slider('s-n', 'Windows stacked', 'Jendela di-stack', 0, 13, 1, 3)}</div><div class="seg"><button class="go" id="s-f" aria-pressed="false">${T('Fold the two sides', 'Lipat kedua sisi')}</button></div>` +
        readouts([
          ['s-r', 'SNR of the whole trace', 'SNR seluruh rekaman'],
          ['s-k', 'periods above 10', 'periode di atas 10', 'ant'],
        ]),
      1,
    ),
  );

  const WINDOW_COUNTS = [1, 2, 3, 5, 8, 12, 20, 30, 50, 80, 120, 200, 300, 400];
  const PERIODS = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const PAIR_DISTANCE = 20;
  let stackSource;
  let snapshots = [];
  let folded = false;
  let foldProgress = 0;

  // the correlation after n windows, and its signal-to-noise ratio per period
  function drawStack() {
    const [ctx, width, height] = openCanvas('s1');
    const i = Math.min(sliderValue('s-n'), snapshots.length - 1);
    if (i < 0) {
      drawText(ctx, L('Stacking…', 'Menghitung…'), 8, height / 2, theme.ink);
      return;
    }
    const { R, I } = snapshots[i];
    const c = traceFromSpectrum(R, I);
    const t1 = PAIR_DISTANCE / FASTEST_WAVE;
    const t2 = PAIR_DISTANCE / SLOWEST_WAVE;
    const o = 1 - foldProgress;
    const av = k => (c[200 + k] + c[200 - k]) / 2;
    const toX = (t, s = 1) =>
      t < 0
        ? toX(-t, -1)
        : o * (width / 2 + ((s * t) / 50) * (width / 2 - 6)) +
          foldProgress * (6 + (t / 50) * (width - 12));
    const side = s =>
      Array.from({ length: 201 }, (_, k) => [
        lagTime(200 + k),
        o * c[200 + s * k] + foldProgress * av(k),
        s,
      ]);
    const m =
      c.reduce((a, q) => Math.max(a, Math.abs(q)), 0) * o +
      foldProgress * Math.max(...Array.from({ length: 201 }, (_, k) => Math.abs(av(k))));
    ctx.fillStyle = theme.ant;
    ctx.globalAlpha = 0.16;
    for (const s of folded ? [1] : [-1, 1]) {
      const a = toX(t1, s);
      const b = toX(t2, s);
      ctx.fillRect(Math.min(a, b), 16, Math.abs(b - a), height - 40);
    }
    ctx.globalAlpha = 1;
    for (const s of [-1, 1]) {
      drawLine(
        ctx,
        side(s).map(([t, q]) => [toX(t, s), height * 0.48 - (q / m) * height * 0.36]),
        s < 0 && foldProgress ? theme.ant : theme.ink,
        2,
      );
    }
    for (const t of folded ? [0, 10, 20, 30, 40] : [-40, -20, 0, 20, 40]) {
      drawText(ctx, t + (t === 40 ? ' s' : ''), toX(t), height - 4, theme.ink, 'center');
    }
    const f = traceFromSpectrum(
      R,
      Float64Array.from(I, q => (folded ? 0 : q)),
    );
    const sn = VirtualSource.snr(f, PAIR_DISTANCE);
    const ts = Array.from({ length: 180 }, (_, k) => k * 0.28);
    const per = PERIODS.map(T => {
      const e = envelopeAt(R, T, 16, ts);
      const s = Math.max(...e.filter((_, k) => ts[k] >= t1 * 0.9 && ts[k] <= t2));
      const n = e.filter((_, k) => ts[k] > t2 + 3);
      return s / Math.sqrt(n.reduce((a, b) => a + b * b, 0) / n.length);
    });

    const [ctx2, width2, height2] = openCanvas('s2');
    const l = 34;
    const mx = Math.max(24, ...per) * 1.05;
    const toY = q => height2 - 40 - (q / mx) * (height2 - 52);
    const bw = (width2 - l) / PERIODS.length;
    per.forEach((q, k) => {
      ctx2.fillStyle = q >= 10 ? theme.ant : theme.line;
      ctx2.fillRect(l + k * bw + 4, toY(q), bw - 8, height2 - 40 - toY(q));
      drawText(ctx2, PERIODS[k], l + (k + 0.5) * bw, height2 - 22, theme.ink, 'center');
    });
    drawDashed(
      ctx2,
      [
        [l, toY(10)],
        [width2, toY(10)],
      ],
      theme.hot,
      2,
    );
    drawText(ctx2, '10', l - 6, toY(10) + 5, theme.hot, 'right');
    drawText(
      ctx2,
      L('Period (s)', 'Periode (s)'),
      l + (width2 - l) / 2,
      height2 - 4,
      theme.ink,
      'center',
    );
    drawVerticalText(ctx2, 'SNR', 11, height2 / 2 - 14, theme.ink);
    setText('s-no', formatNumber(WINDOW_COUNTS[i]));
    setText('s-r', formatNumber(sn.snr, 1));
    setText('s-k', per.filter(q => q >= 10).length + L(' of ', ' dari ') + PERIODS.length);
  }

  onSlide(['s-n'], () => drawStack());

  $('s-f').onclick = () => {
    folded = !folded;
    toggleButton('s-f', folded);
    const a = foldProgress;
    tween('fold', 800, p => {
      foldProgress = a + (folded - a) * p;
      drawStack();
    });
  };

  const STUDY_DAYS = [
    ['Way Ratai', 7],
    ['California', 30],
    ['Hululais', 4, '1–4'],
    ['Lombok', 38],
    ['La Palma', 60, '30–60'],
    ['Agung–Batur', 60],
    ['Central Java|Jawa Tengah', 150],
    ['Merapi', 300],
    ['Lusi', 300],
    ['Ebeko', 365],
  ].sort((a, b) => a[1] - b[1]);

  const drawStudyBars = () => {
    $('s-b').innerHTML = STUDY_DAYS.map(([n, d, t]) => {
      const [a, b] = n.split('|');
      return `<div><span>${L(a, b || a)}</span><i style="width:${(d / 365) * 52}%"><span>${d >= 300 ? '± ' : ''}${t || d} ${L('days', 'hari')}</span></i></div>`;
    }).join('');
  };

  onStart('ant', () => {
    stackSource = new VirtualSource(PAIR_DISTANCE, 0, 5);
    runInSlices(
      () => {
        stackSource.win();
        if (WINDOW_COUNTS.includes(stackSource.n)) {
          snapshots.push({ R: stackSource.R.slice(), I: stackSource.I.slice() });
          if (stackSource.n === WINDOW_COUNTS[sliderValue('s-n')] && currentPage === 'ant') {
            drawStack();
          }
        }
        return stackSource.n < 400;
      },
      () => currentPage === 'ant' && drawStack(),
    );
  });

  onDraw('ant', drawStack, drawStudyBars);
}
