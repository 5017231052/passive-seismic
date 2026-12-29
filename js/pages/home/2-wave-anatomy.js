// Lesson 2: wavelength, period, speed and amplitude of one wave.

{
  addToPage(
    'home',
    labSection(
      'wave',
      ['2. What a wave is made of', '2. Bagian-bagian gelombang'],
      P(
        'Watch the two dots. The ground only goes up and down in place, while the pattern moves to the right. Four words describe it.',
        'Amati kedua titik. Tanah hanya bergerak naik turun di tempatnya, sedangkan polanya merambat ke kanan. Ada empat istilah untuk menggambarkannya.',
      ) +
        `<ol class="st one"><li><b>${TM('Amplitude', 'Amplitudo')}</b>${TM('How far the ground moves from rest.', 'Jarak gerakan tanah dari posisi diam.')}</li><li><b>${TM('Period, T', 'Periode, T')}</b>${TM('Seconds for one full up and down. Its inverse is the frequency, f = 1/T, in hertz (Hz).', 'Waktu untuk satu gerakan naik turun penuh, dalam detik. Kebalikannya adalah frekuensi, f = 1/T, dalam hertz (Hz).')}</li><li><b>${TM('Speed, v', 'Kecepatan, v')}</b>${TM('How fast the pattern travels. The rock decides this.', 'Laju perambatan pola. Nilainya ditentukan oleh batuan.')}</li><li><b>${TM('Wavelength, λ', 'Panjang gelombang, λ')}</b>${TM('Distance covered in one period:', 'Jarak yang ditempuh dalam satu periode:')} ${formula('\\lambda=v\\,T')}</li></ol>` +
        P(
          'Slide the period up. The wave gets longer, and the record below changes from that moment on.',
          'Perbesar periodenya. Gelombang menjadi lebih panjang, dan rekaman di bawahnya berubah sejak saat itu.',
          'try',
        ) +
        detailLink('b-wave'),
      canvasTag(
        'hwav',
        'height:250px',
        'A wave travelling through the ground with two dots one wavelength apart',
      ) +
        canvasTag('hrec', 'height:150px', 'Up and down motion of the first dot against time') +
        `<div class="ctl">${slider('hw-T', 'Period T', 'Periode T', 1, 8, 0.1, 4)}${slider('hw-v', 'Speed v', 'Kecepatan v', 1, 4, 0.1, 3)}${slider('hw-a', 'Amplitude', 'Amplitudo', 0.2, 1, 0.05, 0.7)}</div>` +
        readouts([
          ['hw-l', 'wavelength λ = v T', 'panjang gelombang λ = v T', 'ant'],
          ['hw-f', 'frequency f = 1/T', 'frekuensi f = 1/T'],
        ]) +
        P(
          'Shown at twice the real speed.',
          'Ditampilkan dua kali lebih cepat dari aslinya.',
          'note',
        ),
    ),
  );

  let wavePhase = 0;
  let waveHistory = [];
  let waveTime = 0;

  // the travelling wave above, the record of its first dot below
  function drawWaveAnatomy(d = 0) {
    const T = sliderValue('hw-T');
    const v = sliderValue('hw-v');
    const A = sliderValue('hw-a');
    const la = v * T;
    const s = d * 2;
    wavePhase += (TAU * s) / T;
    waveTime += s;
    if (!waveHistory.length) {
      for (let t = -24; t < 0; t += 0.04) {
        waveHistory.push([t, A * Math.sin((TAU * t) / T + wavePhase)]);
      }
    }
    if (s) {
      waveHistory.push([waveTime, A * Math.sin(wavePhase)]);
    }
    while (waveHistory.length && waveHistory[0][0] < waveTime - 24) {
      waveHistory.shift();
    }
    const [ctx, width, height] = openCanvas('hwav');
    const toX = q => (q / 38) * width;
    const y0 = height * 0.52;
    const am = height * 0.24;
    const x0 = 3.5;
    const U = q => A * Math.sin(wavePhase - (TAU * (q - x0)) / la);
    const toY = u => y0 - u * am;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let i = 0; i <= 200; i++) {
      ctx.lineTo((width * i) / 200, toY(U((38 * i) / 200)));
    }
    ctx.lineTo(width, height);
    ctx.fillStyle = theme.sun;
    ctx.fill();
    for (let j = 1; j < 6; j++) {
      ctx.globalAlpha = 0.5 - j * 0.08;
      drawLine(
        ctx,
        Array.from({ length: 101 }, (_, i) => [
          (width * i) / 100,
          toY(U((38 * i) / 100) * (1 - j * 0.16)) + j * height * 0.075,
        ]),
        theme.sunink,
        1,
      );
    }
    ctx.globalAlpha = 1;
    drawLine(
      ctx,
      Array.from({ length: 201 }, (_, i) => [(width * i) / 200, toY(U((38 * i) / 200))]),
      theme.ink,
      3,
    );
    drawDashed(
      ctx,
      [
        [0, y0],
        [width, y0],
      ],
      theme.sunink,
      1,
    );
    const br = (a, b, y, s, c) => {
      drawLine(
        ctx,
        [
          [a, y - 7],
          [a, y + 7],
        ],
        c,
        2.5,
      );
      drawLine(
        ctx,
        [
          [b, y - 7],
          [b, y + 7],
        ],
        c,
        2.5,
      );
      drawLine(
        ctx,
        [
          [a, y],
          [b, y],
        ],
        c,
        2.5,
      );
      const m = ctx.measureText(s).width;
      const q = clamp((a + b) / 2, m / 2 + 6, width - m / 2 - 6);
      ctx.fillStyle = theme.pan;
      ctx.fillRect(q - m / 2 - 6, y - 11, m + 12, 21);
      drawText(ctx, s, q, y + 5, c, 'center');
    };
    const bx = Math.min(toX(x0 + la), width - 4);
    br(toX(x0), bx, 15, 'λ = ' + formatNumber(la, 1) + ' km', theme.ant);
    drawLine(
      ctx,
      [
        [toX(x0), 22],
        [toX(x0), toY(U(x0))],
      ],
      theme.ant,
      1,
    );
    if (x0 + la < 38) {
      drawLine(
        ctx,
        [
          [bx, 22],
          [bx, toY(U(x0 + la))],
        ],
        theme.ant,
        1,
      );
    }
    drawDot(ctx, toX(x0), toY(U(x0)), 9, theme.anat, theme.bg);
    if (x0 + la < 38) {
      drawDot(ctx, toX(x0 + la), toY(U(x0 + la)), 9, theme.anat, theme.bg);
    }

    const [ctx2, width2, height2] = openCanvas('hrec');
    const RX = t => width2 - 14 - ((waveTime - t) / 24) * (width2 - 14);
    const ry = height2 * 0.56;
    const ra = height2 * 0.3;
    drawLine(
      ctx2,
      [
        [0, ry],
        [width2, ry],
      ],
      theme.line,
      1,
    );
    drawLine(
      ctx2,
      waveHistory.map(([t, u]) => [RX(t), ry - u * ra]),
      theme.anat,
      2.6,
    );
    drawDot(ctx2, width2 - 14, ry - A * Math.sin(wavePhase) * ra, 8, theme.anat, theme.pan);
    const tw2 = (T / 24) * (width2 - 14);
    drawLine(
      ctx2,
      [
        [width2 - 14 - tw2, 12],
        [width2 - 14, 12],
      ],
      theme.ink,
      2.5,
    );
    for (const q of [width2 - 14 - tw2, width2 - 14]) {
      drawLine(
        ctx2,
        [
          [q, 6],
          [q, 18],
        ],
        theme.ink,
        2.5,
      );
    }
    drawText(ctx2, 'T = ' + formatNumber(T, 1) + ' s', width2 - 22 - tw2, 17, theme.ink, 'right');
    drawText(ctx2, L('time →', 'waktu →'), 2, height2 - 4, theme.ink);
    setText('hw-To', formatNumber(T, 1) + ' s');
    setText('hw-vo', formatNumber(v, 1) + ' km/s');
    setText('hw-ao', formatNumber(A * 100) + '%');
    setText('hw-l', formatNumber(la, 1) + ' km');
    setText('hw-f', formatNumber(1 / T, 2) + ' Hz');
  }

  onSlide(['hw-T', 'hw-v', 'hw-a'], () => {
    if (reducedMotion) {
      waveHistory = [];
      drawWaveAnatomy();
    }
  });

  onStart('home', () => {
    if (!reducedMotion) {
      animate('hwav', drawWaveAnatomy);
    }
  });

  onDraw('home', drawWaveAnatomy);
}
