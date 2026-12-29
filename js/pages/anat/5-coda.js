// Solve a mystery rock: find the coda window that gives its Qc.

{
  addToPage(
    'anat',
    labSection(
      'anat-coda',
      ['Solve a mystery rock from its coda', 'Tebak Qc batuan dari kodanya'],
      P(
        'After the direct wave comes the coda, a tail of waves that have wandered through the rock. Its energy fades for two reasons (Aki & Chouet, 1975):',
        'Setelah gelombang langsung datang koda, yaitu ekor gelombang yang telah menyebar di dalam batuan. Energinya meluruh karena dua sebab (Aki & Chouet, 1975). Secara matematis, energi koda dinyatakan sebagai berikut',
      ) +
        equation(
          [
            'E(f,t)=S(f)\\;t^{-\\alpha}\\;e^{\\textstyle-\\dfrac{2\\pi f t}{Q_c}}',
            '\\ln\\!\\left(E\\,t^{\\alpha}\\right)=\\ln S-\\frac{2\\pi f}{Q_c}\\,t',
          ],
          [
            ['E', 'coda energy'],
            ['S', 'strength of the source'],
            ['t', 'time since the start'],
            ['\\alpha', 'how fast the wave spreads out'],
          ],
          'm-coda',
        ) +
        P(
          'The slope of the straight line gives Qc. The answer depends on the window. Start too early and the direct wave is still inside. Run too long and the window fills with background noise.',
          'dengan S adalah faktor sumber dan lokasi, α adalah eksponen spreading, dan t adalah lapse time. Kemiringan garis lurus memberikan Qc. Hasilnya bergantung pada jendela. Jika terlalu awal, gelombang langsung masih ikut terhitung. Jika terlalu panjang, jendela terisi noise latar.',
        ) +
        P(
          'The lapse-time dependence method (Calvet & Margerin, 2013) therefore measures every combination of start time tw and length Lw and keeps the value where the picture turns flat. The colour map does this for you: each cell is one window.',
          'Karena itu metode lapse-time dependence (Calvet & Margerin, 2013) mengukur semua kombinasi awal jendela tw dan panjang jendela Lw, lalu mengambil nilai pada bagian yang datar. Peta warna melakukannya untuk Anda. Setiap sel adalah satu jendela.',
        ) +
        P(
          'Drag the window on the trace or the dot on the map. Settle on a value, then check it.',
          'Geser jendela pada rekaman atau titik pada peta. Tentukan nilainya, lalu periksa.',
          'try',
        ),
      canvasTag(
        'c1',
        'height:330px',
        'Synthetic EGF and its log energy with a movable window and fitted line',
        'grab',
      ) +
        canvasTag('c2', 'height:250px', 'Qc for every window start and length', 'grab') +
        `<div class="ctl">${slider('l-w', 'Window start tw', 'Awal jendela tw', 12, 70, 2, 16)}${slider('l-l', 'Window length Lw', 'Panjang jendela Lw', 8, 80, 3, 14)}</div>` +
        choices(
          'l-a',
          [
            ['1', 'α = 1'],
            ['1.5', 'α = 1.5', 'α = 1,5'],
            ['2', 'α = 2'],
          ],
          '2',
        ) +
        `<div class="seg"><button class="go" id="l-ck">${T('Check my answer', 'Periksa jawaban')}</button><button class="go" id="l-pl">${T('Find the plateau', 'Cari bagian datar')}</button><button class="go" id="l-nw">${T('New rock', 'Batuan baru')}</button></div>` +
        readouts([
          ['l-q', 'your Qc', 'Qc Anda', 'anat'],
          ['l-i', '1/Qc'],
          ['l-v', 'result', 'hasil', 'hot'],
        ]) +
        P(
          'The synthetic rocks follow α = 2, the value used for La Palma, Lusi and Ebeko. Those studies report that α changes Qc only a little. Soergel et al. (2020) used α = 1 in the Alps and found that α = 1.5 raised every Qc. Try the three values and report the one you choose. The energy here is averaged over 24 recordings. From a single one, Qc can miss by 30% or more, which is why studies rely on hundreds of pairs.',
          'Batuan sintetis ini mengikuti α = 2, nilai yang digunakan untuk La Palma, Lusi, dan Ebeko. Studi tersebut melaporkan bahwa α hanya sedikit mengubah Qc. Soergel dkk. (2020) menggunakan α = 1 di Alpen dan menemukan bahwa α = 1,5 menaikkan semua nilai Qc. Coba ketiga nilai tersebut dan laporkan pilihan Anda. Energi di sini merupakan rata-rata 24 rekaman. Dari satu rekaman saja, Qc dapat meleset 30% atau lebih, sehingga penelitian mengandalkan ratusan pasangan.',
          'note',
        ),
    ),
  );

  const WINDOW_STARTS = Array.from({ length: 30 }, (_, i) => 12 + 2 * i);
  const WINDOW_LENGTHS = Array.from({ length: 25 }, (_, i) => 8 + 3 * i);
  let spreadingPower = 2;
  let trueQc = 45;
  let rockFrequency = 0.5;
  let rockSeed = 21;
  let coda;
  let qcMap;
  let answerShown = false;
  let plateau = null;
  let rockNumber = 0;

  function newRock() {
    const r = seededRandom(100 + rockNumber++);
    trueQc = rockNumber === 1 ? 45 : Math.round(22 + r() * 70);
    rockFrequency = [0.4, 0.5, 0.6][Math.floor(r() * 3)];
    rockSeed = 30 + rockNumber * 7;
    coda = codaTrace(trueQc, rockFrequency, rockSeed, 24, 3e-7);
    fitAllWindows();
    answerShown = false;
    plateau = null;
  }

  function fitAllWindows() {
    coda.F = codaFit(coda, spreadingPower);
    qcMap = WINDOW_STARTS.map(w =>
      WINDOW_LENGTHS.map(l => (w + l > CODA_SECONDS ? NaN : coda.F.fit(w, l).q)),
    );
  }

  const isValidQc = q => q > 0 && q < 400;

  // flattest patch: smallest relative spread over 5 × 5 neighbouring windows, long enough to average the scatter
  function flattestWindow() {
    let b = [1e9];
    for (let i = 2; i < WINDOW_STARTS.length - 2; i++) {
      for (let j = 5; j < WINDOW_LENGTHS.length - 2; j++) {
        const v = [];
        for (let a = -2; a <= 2; a++) {
          for (let c = -2; c <= 2; c++) {
            v.push(qcMap[i + a][j + c]);
          }
        }
        if (!v.every(isValidQc)) {
          continue;
        }
        const m = v.reduce((p, q) => p + q, 0) / 25;
        const s = Math.sqrt(v.reduce((p, q) => p + (q - m) ** 2, 0) / 25) / m;
        const sc = s + Math.max(0, WINDOW_STARTS[i] + WINDOW_LENGTHS[j] - 70) * 0.004;
        if (sc < b[0]) {
          b = [sc, i, j, m];
        }
      }
    }
    return b;
  }

  // the record with the window and its fit, and Qc for every possible window
  function drawCodaLab() {
    const tw = sliderValue('l-w');
    const lw = sliderValue('l-l');
    const r = coda.F.fit(tw, lw);
    const { Y } = coda.F;
    const [ctx, width, height] = openCanvas('c1');
    const TMX = 110;
    const toX = t => (t / TMX) * width;
    const te = Math.min(CODA_SECONDS, tw + lw);
    const h1 = height * 0.34;
    ctx.fillStyle = theme.anat;
    ctx.globalAlpha = 0.16;
    ctx.fillRect(toX(tw), 16, toX(te) - toX(tw), height - 40);
    ctx.globalAlpha = 1;
    for (const t of [tw, te]) {
      drawLine(
        ctx,
        [
          [toX(t), 16],
          [toX(t), height - 24],
        ],
        theme.anat,
        3,
      );
      drawDot(ctx, toX(t), h1 + 14, 8, theme.anat, theme.bg);
    }
    drawLine(
      ctx,
      Array.from(coda.u.slice(0, TMX * 10), (v, i) => [
        toX((i + 1) * CODA_STEP),
        16 + h1 / 2 - Math.sign(v) * Math.abs(v) ** 0.42 * h1 * 0.46,
      ]),
      theme.ink,
      1,
    );
    drawText(
      ctx,
      L('EGF (amplitude compressed)', 'EGF (amplitudo dikompresi)'),
      width - 4,
      14,
      theme.ink,
      'right',
    );
    const y = Y.slice(0, TMX * 10);
    const lo = Math.min(...y.slice(150));
    const hi = Math.max(...y);
    const yy = v => height - 28 - ((v - lo) / (hi - lo)) * (height * 0.46);
    drawLine(
      ctx,
      y.map((v, i) => [toX((i + 1) * CODA_STEP), Math.min(height - 28, yy(v))]).slice(60),
      theme.ink,
      1.6,
    );
    drawLine(
      ctx,
      [tw, te].map(t => [toX(t), yy(r.c + r.m * t)]),
      theme.anat,
      4.5,
    );
    drawText(ctx, 'ln(E tᵅ)', width - 4, height * 0.5, theme.ink, 'right');
    for (const t of [20, 40, 60, 80, 100]) {
      drawText(ctx, t + (t === 100 ? ' s' : ''), toX(t), height - 6, theme.ink, 'center');
    }

    const [ctx2, width2, height2] = openCanvas('c2');
    const l = 44;
    const b = 40;
    const cw = (width2 - l - 6) / WINDOW_STARTS.length;
    const ch = (height2 - b - 6) / WINDOW_LENGTHS.length;
    const fl = flattestWindow();
    const md = fl[3] || 50;
    qcMap.forEach((c, i) =>
      c.forEach((q, j) => {
        if (isNaN(q)) {
          return;
        }
        ctx2.fillStyle = isValidQc(q)
          ? mixColors(theme.anat, theme.ant, 0.5 + Math.log(q / md) / 1.4)
          : theme.line;
        ctx2.globalAlpha = isValidQc(q)
          ? 0.1 + 0.9 * Math.min(1, Math.abs(Math.log(q / md)) / 0.5)
          : 1;
        ctx2.fillRect(l + i * cw, height2 - b - (j + 1) * ch, cw + 0.5, ch + 0.5);
      }),
    );
    ctx2.globalAlpha = 1;
    if (plateau) {
      ctx2.strokeStyle = theme.ink;
      ctx2.lineWidth = 3;
      ctx2.strokeRect(
        l + (plateau[1] - 2) * cw,
        height2 - b - (plateau[2] + 3) * ch,
        cw * 5,
        ch * 5,
      );
    }
    drawDot(
      ctx2,
      l + (WINDOW_STARTS.indexOf(tw) + 0.5) * cw,
      height2 - b - (WINDOW_LENGTHS.indexOf(lw) + 0.5) * ch,
      9,
      '#f6d51f',
      '#2a0718',
    );
    for (const t of [20, 40, 60]) {
      drawText(
        ctx2,
        t + (t === 60 ? ' s' : ''),
        l + ((t - 12) / 2 + 0.5) * cw,
        height2 - 22,
        theme.ink,
        'center',
      );
    }
    for (const t of [20, 50, 80]) {
      drawText(ctx2, t, l - 6, height2 - b - ((t - 8) / 3 + 0.5) * ch + 5, theme.ink, 'right');
    }
    drawText(
      ctx2,
      L(
        'Window start tw. Pale = near the flat value',
        'Awal jendela tw. Pucat = dekat nilai datar',
      ),
      l + (width2 - l) / 2,
      height2 - 4,
      theme.ink,
      'center',
    );
    drawVerticalText(ctx2, 'Lw (s)', 12, (height2 - b) / 2, theme.ink);
    setText('l-wo', tw + ' s');
    setText('l-lo', lw + ' s');
    setText('l-q', isValidQc(r.q) ? formatNumber(r.q) : L('not valid', 'tidak valid'));
    setText('l-i', isValidQc(r.q) ? formatNumber(1 / r.q, 3) : '–');
    const e = Math.abs(r.q / trueQc - 1) * 100;
    setText(
      'l-v',
      answerShown
        ? isValidQc(r.q) && e <= 12
          ? L('Solved! True Qc ', 'Tepat! Qc sebenarnya ') + trueQc
          : isValidQc(r.q)
            ? formatNumber(e) + L('% off, keep looking', '% meleset, coba lagi')
            : L('window in the noise', 'jendela di dalam noise')
        : '?',
    );
  }

  const setWindow = (w, l) => {
    $('l-w').value = w;
    $('l-l').value = l;
    answerShown = false;
    drawCodaLab();
  };

  onSlide(['l-w', 'l-l'], () => {
    answerShown = false;
    drawCodaLab();
  });

  onChoice('l-a', v => {
    spreadingPower = +v;
    fitAllWindows();
    plateau = null;
    drawCodaLab();
  });

  $('l-ck').onclick = () => {
    answerShown = true;
    drawCodaLab();
  };

  $('l-nw').onclick = () => {
    delete tweens['l-w'];
    newRock();
    setWindow(16, 14);
  };

  $('l-pl').onclick = () => {
    plateau = flattestWindow();
    answerShown = false;
    glideSliders(
      { 'l-w': WINDOW_STARTS[plateau[1]], 'l-l': WINDOW_LENGTHS[plateau[2]] },
      drawCodaLab,
      800,
    );
  };

  let grabbedEdge;

  drag('c1', {
    move(x, y, width, height, first) {
      const t = (x / width) * 110;
      const a = sliderValue('l-w');
      const b = a + sliderValue('l-l');
      if (first) {
        grabbedEdge = Math.abs(t - a) < 5 ? 'a' : Math.abs(t - b) < 5 ? 'b' : 'm';
        grabbedEdge = { k: grabbedEdge, o: t - a };
      }
      if (grabbedEdge.k === 'a') {
        $('l-w').value = t;
      } else if (grabbedEdge.k === 'b') {
        $('l-l').value = t - a;
      } else {
        $('l-w').value = t - grabbedEdge.o;
      }
      answerShown = false;
      drawCodaLab();
    },
  });

  drag('c2', {
    move(x, y, width, height) {
      setWindow(
        12 + 2 * Math.floor((x - 44) / ((width - 50) / 30)),
        8 + 3 * Math.floor((height - 40 - y) / ((height - 46) / 25)),
      );
    },
  });

  onStart('anat', newRock);
  onDraw('anat', drawCodaLab);
}
