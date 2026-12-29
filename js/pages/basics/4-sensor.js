// What a seismometer misses: its response to slow and fast shaking.

{
  addToPage(
    'basics',
    labSection(
      'b-sensor',
      ['4. What does a seismometer miss?', '4. Apa yang tidak terekam seismometer?'],
      P(
        'A mass on a spring has a period of its own. Shake the frame faster than that and the mass stays behind, so the gap between them copies the ground. Shake it much slower and the mass simply follows the frame. The gap almost disappears, and so does the recording.',
        'Massa pada pegas memiliki periode alaminya sendiri. Jika rangka digoyang lebih cepat dari itu, massa tertinggal dan selisih keduanya meniru gerakan tanah. Jika digoyang jauh lebih lambat, massa hanya mengikuti rangka. Selisihnya hampir hilang, begitu pula rekamannya.',
      ) +
        P(
          'The recorded share of a steady shake is',
          'Secara matematis, bagian getaran yang terekam dinyatakan sebagai berikut',
        ) +
        equation(
          ['|R|=\\frac{x^2}{\\sqrt{(1-x^2)^2+(2hx)^2}}', 'x=\\frac{T_0}{T}'],
          [],
          'm-sensor',
        ) +
        P(
          'T₀ is the natural period of the sensor, T is the period of the shaking and h is the damping. For slow shaking the share falls with the square of the period. A 1 s sensor records only about 3% of a 6 s ocean wave.',
          'dengan T₀ adalah periode alami sensor, T adalah periode getaran, dan h adalah redaman. Untuk getaran lambat, bagian yang terekam turun sebanding kuadrat periodenya. Sensor 1 s hanya merekam sekitar 3% dari gelombang laut berperiode 6 s.',
        ) +
        P(
          'Without damping the mass rings at its own period and spoils the record. A damping near 0.7 gives the flattest curve. Broadband sensors go further: an electric force holds the mass almost still, and the size of that force is the recording. They reach periods of 100 s and more, which passive methods need.',
          'Tanpa redaman, massa terus berayun pada periodenya sendiri dan merusak rekaman. Redaman sekitar 0,7 memberikan kurva paling datar. Sensor broadband melangkah lebih jauh: gaya listrik menahan massa hampir diam, dan besar gaya itulah yang direkam. Sensor ini menjangkau periode 100 s atau lebih, yang diperlukan metode pasif.',
        ) +
        P(
          'Find a sensor that hears both a hammer blow at 0.1 s and the sea at 7 s. Then take the damping away.',
          'Temukan sensor yang merekam pukulan palu pada 0,1 s dan laut pada 7 s. Lalu hilangkan redamannya.',
          'try',
        ),
      canvasTag('bs', 'height:270px', 'Share of the shaking that is recorded, against period') +
        canvasTag('bs2', 'height:150px', 'Ground motion and recording against time') +
        choices(
          'bs-p',
          [
            ['a', '1 s geophone', 'Geofon 1 s'],
            ['b', 'Broadband, 120 s', 'Broadband, 120 s'],
            ['c', 'Hardly damped', 'Hampir tanpa redaman'],
          ],
          'a',
        ) +
        `<div class="ctl">${slider('bs-0', 'Natural period T₀', 'Periode alami T₀', -0.5, 2.1, 0.02, 0)}${slider('bs-h', 'Damping h', 'Redaman h', 0.05, 1.5, 0.05, 0.7)}${slider('bs-T', 'Period of the shaking T', 'Periode getaran T', -1, 2.3, 0.02, 0.78)}</div>` +
        readouts([
          ['bs-r', 'of the shaking is recorded', 'getaran terekam', 'hot'],
          [
            'bs-d',
            'delay of the recording, as part of one period',
            'keterlambatan rekaman, bagian dari satu periode',
          ],
        ]),
      1,
    ),
  );

  const SENSOR_PRESETS = { a: [0, 0.7], b: [Math.log10(120), 0.7], c: [0, 0.05] };

  // amplitude and phase of a damped pendulum with period T0 at the period T
  const sensorResponse = (T, T0, h) => {
    const x = T0 / T;
    const a = 1 - x * x;
    const b = 2 * h * x;
    return [(x * x) / Math.hypot(a, b), Math.atan2(b, -a)];
  };

  // the response curve above, ground and recording below
  function drawSensor() {
    const [ctx, width, height] = openCanvas('bs');
    const T0 = 10 ** sliderValue('bs-0');
    const D = sliderValue('bs-h');
    const T = 10 ** sliderValue('bs-T');
    const l = 52;
    const b = 40;
    const toX = v => l + ((v + 1) / 3.3) * (width - l - 8);
    const toY = r =>
      14 + ((1 - clamp(Math.log10(Math.max(r, 1e-9)), -4, 1)) / 5) * (height - b - 14);
    for (const [r, s] of [
      [1, '100%'],
      [0.1, '10%'],
      [0.01, '1%'],
      [0.001, '0.1%'],
    ]) {
      drawLine(
        ctx,
        [
          [l, toY(r)],
          [width - 6, toY(r)],
        ],
        theme.line,
        1,
      );
      drawText(ctx, s.replace('.', formatNumber(0.1, 1)[1]), l - 6, toY(r) + 5, theme.ink, 'right');
    }
    drawAxes(ctx, width, height, l, b);
    for (const v of [-1, 0, 1, 2]) {
      drawText(
        ctx,
        formatNumber(10 ** v, v < 0 ? 1 : 0) + ' s',
        toX(v),
        height - b + 18,
        theme.ink,
        'center',
      );
    }
    drawLine(
      ctx,
      Array.from({ length: 166 }, (_, i) => {
        const v = -1 + i * 0.02;
        return [toX(v), toY(sensorResponse(10 ** v, T0, D)[0])];
      }),
      theme.hot,
      3,
    );
    drawDashed(
      ctx,
      [
        [toX(sliderValue('bs-0')), 14],
        [toX(sliderValue('bs-0')), height - b],
      ],
      theme.soft,
      1.5,
    );
    const [r, f] = sensorResponse(T, T0, D);
    drawDot(ctx, toX(sliderValue('bs-T')), toY(r), 8, theme.hot, theme.pan);
    drawText(
      ctx,
      L('shaking period →', 'periode getaran →'),
      width - 6,
      height - 4,
      theme.ink,
      'right',
    );

    const [ctx2, width2, height2] = openCanvas('bs2');
    const m = height2 / 2;
    const p = clock * 1.2;
    const q = (g, o) =>
      Array.from({ length: Math.ceil(width2 / 3) }, (_, i) => [
        i * 3,
        m - g * Math.sin(((i * 3) / width2) * TAU * 3 - p - o) * (height2 * 0.36),
      ]);
    drawLine(ctx2, q(1, 0), theme.soft, 2);
    drawLine(ctx2, q(Math.min(r, 1.3), f), theme.hot, 3);
    drawText(ctx2, L('ground', 'tanah'), 6, 16, theme.soft);
    drawText(ctx2, L('recording', 'rekaman'), width2 - 6, 16, theme.hot, 'right');
    setText('bs-0o', formatPeriod(T0));
    setText('bs-ho', formatNumber(D, 2));
    setText('bs-To', formatPeriod(T));
    setText('bs-r', percent(r));
    setText('bs-d', formatNumber(f / TAU, 2));
  }

  onChoice('bs-p', v =>
    glideSliders({ 'bs-0': SENSOR_PRESETS[v][0], 'bs-h': SENSOR_PRESETS[v][1] }, drawSensor),
  );

  onSlide(['bs-0', 'bs-h'], () => {
    pressChoice('bs-p', '');
    drawSensor();
  });

  onSlide(['bs-T'], drawSensor);

  onStart('basics', () => {
    if (!reducedMotion) {
      animate('bs2', drawSensor);
    }
  });

  onDraw('basics', drawSensor);
}
