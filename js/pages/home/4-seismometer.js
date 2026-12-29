// Lesson 4: a mass on a spring records the ground.

{
  addToPage(
    'home',
    labSection(
      'seismometer',
      ['4. How a seismometer listens', '4. Cara kerja seismometer'],
      P(
        'Hang a heavy mass on a soft spring. When the ground jumps, the frame jumps with it, but the mass stays behind for a moment because it is heavy. The gap between the two is the recording.',
        'Gantungkan massa yang berat pada pegas yang lunak. Ketika tanah bergerak, rangka ikut bergerak, tetapi massa tertinggal sejenak karena berat. Selisih gerak keduanya adalah rekaman.',
      ) +
        P(
          'The spring has its own natural period. Movements much slower than that carry the mass along, and nothing is recorded. The sea shakes the ground slowly, every few seconds, so noise studies need instruments with a long natural period.',
          'Pegas memiliki periode alaminya sendiri. Gerakan yang jauh lebih lambat akan membawa massa ikut bergerak, sehingga tidak ada yang terekam. Laut menggetarkan tanah secara perlahan, setiap beberapa detik, sehingga studi noise memerlukan alat dengan periode alami yang panjang.',
        ) +
        P(
          'Drag the frame up and down yourself. Then play the ocean swell with a natural period of 1 s, and again with 12 s.',
          'Tarik rangkanya naik turun. Setelah itu, putar gelombang laut dengan periode alami 1 s, lalu dengan 12 s.',
          'try',
        ) +
        detailLink('b-sensor'),
      canvasTag(
        'hsei',
        'height:400px',
        'A mass on a spring inside a frame that follows the ground, with the ground motion and the recording. Drag the frame, or use the up and down arrow keys.',
        'grab',
      ) +
        `<div class="seg">${actionButton('hs-tap', 'Stamp your foot', 'Hentakkan kaki')}${actionButton('hs-eq', 'Small earthquake', 'Gempa kecil')}${actionButton('hs-sea', 'Ocean swell, 6 s', 'Gelombang laut, 6 s')}</div><div class="ctl">${slider('hs-T', 'Natural period of the instrument', 'Periode alami alat', 0.5, 15, 0.5, 1)}</div>` +
        readouts([
          ['hs-u', 'largest ground movement (10 s)', 'gerakan tanah terbesar (10 s)'],
          ['hs-r', 'of it was recorded', 'di antaranya terekam', 'ant'],
        ]),
    ),
  );

  let groundPosition = 0;
  let handPosition = 0;
  let massPosition = 0;
  let massVelocity = 0;
  let recordHistory = [];
  let recordTime = 0;
  let activeSources = [];
  let handPull = 0;

  const SHAKE_SOURCES = {
    tap: q =>
      0.9 * Math.exp(-(((q - 0.25) / 0.09) ** 2)) - 0.5 * Math.exp(-(((q - 0.5) / 0.12) ** 2)),
    eq: q =>
      q > 14
        ? 0
        : Math.min(1, q) *
          Math.exp(-q / 4) *
          (0.8 * Math.sin((TAU * q) / 0.9) + 0.4 * Math.sin((TAU * q) / 0.55 + 1)),
    sea: q =>
      q > 30 ? 0 : 0.75 * Math.min(1, q / 4) * Math.min(1, (30 - q) / 4) * Math.sin((TAU * q) / 6),
  };

  // moves ground, frame and mass forward by d seconds
  function stepSeismometer(d) {
    const w0 = TAU / sliderValue('hs-T');
    const n = Math.ceil(d / 0.004);
    const e = d / n;
    for (let i = 0; i < n; i++) {
      recordTime += e;
      handPosition += (handPull - handPosition) * Math.min(1, e * 16);
      const u =
        handPosition + activeSources.reduce((a, [k, t]) => a + SHAKE_SOURCES[k](recordTime - t), 0);
      const du = (u - groundPosition) / e;
      groundPosition = u;
      massVelocity += (-w0 * w0 * (massPosition - u) - 1.4 * w0 * (massVelocity - du)) * e;
      massPosition += massVelocity * e;
    }
    activeSources = activeSources.filter(q => recordTime - q[1] < 31);
    recordHistory.push([recordTime, groundPosition, groundPosition - massPosition]);
    while (recordHistory.length && recordHistory[0][0] < recordTime - 20) {
      recordHistory.shift();
    }
  }

  // the instrument on the left, ground motion and record on the right
  function drawSeismometer() {
    const [ctx, width, height] = openCanvas('hsei');
    const fw = Math.min(210, width * 0.36);
    const k = height * 0.13;
    const g = height * 0.8;
    const uy = -groundPosition * k;
    const my = -massPosition * k;
    const L0 = 8;
    const t = 14 + k * 1.05;
    const fy = t + uy;
    const fh = g - t - 10;
    const cx = L0 + fw / 2;
    const mm = height * 0.36 + k * 0.5 + my;
    const mh = height * 0.13;
    ctx.fillStyle = theme.sun;
    ctx.fillRect(0, g + uy, fw + 26, height - g + k * 1.3);
    drawLine(
      ctx,
      [
        [0, g + uy],
        [fw + 26, g + uy],
      ],
      theme.ink,
      3,
    );
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 6;
    ctx.lineJoin = 'miter';
    ctx.strokeRect(L0 + 10, fy, fw - 10, fh + 10);
    ctx.lineJoin = 'round';
    const s0 = fy + 4;
    const s1 = mm;
    const sp = [[cx, s0]];
    for (let i = 0; i <= 16; i++) {
      sp.push([
        cx + (i % 2 ? 1 : -1) * (i === 0 || i === 16 ? 0 : 13),
        s0 + 8 + ((s1 - s0 - 16) * i) / 16,
      ]);
    }
    sp.push([cx, s1]);
    drawLine(ctx, sp, theme.ink, 2.6);
    ctx.fillStyle = theme.anat;
    ctx.fillRect(cx - fw * 0.22, mm, fw * 0.44, mh);
    ctx.font = '700 15px Archivo,Helvetica,sans-serif';
    drawText(ctx, L('mass', 'massa'), cx, mm + mh / 2 + 5, theme.bg, 'center');
    ctx.font = '600 14px Archivo,Helvetica,Arial,sans-serif';
    const mid = mm + mh / 2;
    drawLine(
      ctx,
      [
        [cx + fw * 0.22, mid],
        [L0 + fw - 6, mid],
      ],
      theme.anat,
      4,
    );
    drawDot(ctx, L0 + fw - 6, mid, 6, theme.anat, theme.pan);
    drawText(ctx, L('ground', 'tanah'), L0 + 4, Math.min(height - 6, g + uy + 24), theme.sunink);
    const l = fw + 44;
    const W = width - l - 6;
    const toX = q => l + W - ((recordTime - q) / 20) * W;
    const row = (y, i, c, s) => {
      drawLine(
        ctx,
        [
          [l, y],
          [l + W, y],
        ],
        theme.line,
        1,
      );
      drawLine(
        ctx,
        recordHistory.map(q => [toX(q[0]), y - clamp(q[i], -1.7, 1.7) * height * 0.115]),
        c,
        2.6,
      );
      if (recordHistory.length) {
        drawDot(
          ctx,
          l + W,
          y - clamp(recordHistory[recordHistory.length - 1][i], -1.7, 1.7) * height * 0.115,
          6,
          c,
          theme.pan,
        );
      }
      drawText(ctx, s, l, y - height * 0.17, theme.ink);
    };
    row(height * 0.25, 1, theme.ink, L('What the ground did', 'Gerakan tanah'));
    row(height * 0.72, 2, theme.anat, L('What was recorded', 'Hasil rekaman'));
    drawText(ctx, L('time →', 'waktu →'), l, height - 4, theme.ink);
    const c = recordHistory.filter(q => q[0] > recordTime - 10);
    const mu = c.reduce((a, q) => Math.max(a, Math.abs(q[1])), 0);
    const mr = c.reduce((a, q) => Math.max(a, Math.abs(q[2])), 0);
    if (recordHistory.n !== Math.floor(recordTime * 6)) {
      recordHistory.n = Math.floor(recordTime * 6);
      setText('hs-u', mu > 0.02 ? formatNumber(mu, 2) + ' mm' : L('still', 'diam'));
      setText('hs-r', mu > 0.05 ? formatNumber(Math.min(1, mr / mu) * 100) + '%' : '–');
    }
    setText('hs-To', formatNumber(sliderValue('hs-T'), 1) + ' s');
  }

  const triggerSource = k => () => {
    activeSources = activeSources.filter(q => k === 'tap' || q[0] === 'tap');
    activeSources.push([k, recordTime]);
    if (reducedMotion) {
      recordHistory = [];
      activeSources = [];
      groundPosition = massPosition = massVelocity = 0;
      activeSources.push([k, recordTime]);
      for (let i = 0; i < 600; i++) {
        stepSeismometer(0.03);
      }
      drawSeismometer();
    }
  };

  for (const k of ['tap', 'eq', 'sea']) {
    $('hs-' + k).onclick = triggerSource(k);
  }

  drag('hsei', {
    hit: (x, y, width) => x < Math.min(210, width * 0.36) + 26,
    move(x, y, width, height, first) {
      if (first) {
        drawSeismometer.o = y + handPull * height * 0.13;
      }
      handPull = clamp((drawSeismometer.o - y) / (height * 0.13), -1, 1);
    },
    up() {
      handPull = 0;
    },
    key(a, b) {
      handPull = clamp(-b, -1, 1);
      setTimeout(() => (handPull = 0), 160);
    },
  });

  onSlide(['hs-T'], drawSeismometer);

  if (reducedMotion) {
    recordHistory = [];
    triggerSource('eq')();
  }

  onStart('home', () => {
    if (!reducedMotion) {
      animate('hsei', d => {
        if (d > 0) {
          stepSeismometer(d);
          drawSeismometer();
        }
      });
    }
  });

  onDraw('home', drawSeismometer);
}
