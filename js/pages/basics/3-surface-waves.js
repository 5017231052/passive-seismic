// What surface waves do at depth.

{
  addToPage(
    'basics',
    labSection(
      'b-types',
      ['3. What do surface waves do at depth?', '3. Bagaimana gelombang permukaan di kedalaman?'],
      P(
        'Rayleigh waves are P and vertical S motion locked together at the surface. A grain at the surface rolls backwards: at the top of its loop it moves against the direction of travel. The sideways part shrinks faster with depth than the up and down part. At about a fifth of a wavelength it reaches zero, and below that the loop turns the other way (Shearer, 2019).',
        'Gelombang Rayleigh adalah gerakan P dan S vertikal yang terikat bersama di permukaan. Butiran di permukaan berputar mundur: di puncak lintasannya, butiran bergerak berlawanan dengan arah rambat. Bagian mendatar mengecil lebih cepat terhadap kedalaman daripada bagian vertikal. Pada sekitar seperlima panjang gelombang nilainya nol, dan di bawahnya arah putaran berbalik (Shearer, 2019).',
      ) +
        P(
          'Love waves are S waves that bounce inside a slow layer and cannot get out. They move sideways only. In uniform rock they do not exist, because nothing would hold them near the surface.',
          'Gelombang Love adalah gelombang S yang terpantul di dalam lapisan lambat dan tidak dapat keluar. Gerakannya hanya menyamping. Di batuan homogen gelombang ini tidak ada, karena tidak ada yang menahannya di dekat permukaan.',
        ) +
        P(
          'Both reach down by a distance that follows the wavelength. A longer wave feels deeper rock, and deeper rock is usually faster. So long periods travel faster than short ones. This spreading out is called dispersion, and surface-wave tomography is built on it.',
          'Jangkauan kedalaman keduanya mengikuti panjang gelombang. Gelombang yang lebih panjang merasakan batuan yang lebih dalam, dan batuan yang lebih dalam umumnya lebih cepat. Akibatnya, periode panjang merambat lebih cepat daripada periode pendek. Sifat ini disebut dispersi dan menjadi dasar tomografi gelombang permukaan.',
        ) +
        P(
          'In the uniform rock of this lab a Rayleigh wave has the same speed at every period. Switch to Love, where a soft layer lies on top, and the speed starts to depend on the period.',
          'Pada batuan homogen di lab ini, gelombang Rayleigh memiliki kecepatan yang sama di semua periode. Pilih Love, dengan lapisan lunak di atasnya, dan kecepatannya mulai bergantung pada periode.',
        ) +
        P(
          'Slide the period. How deep does the motion reach, and where does the Rayleigh loop turn over?',
          'Geser periodenya. Sampai kedalaman berapa gerakannya, dan di mana putaran Rayleigh berbalik?',
          'try',
        ),
      choices(
        'bt-m',
        [
          ['R', 'Rayleigh, uniform rock', 'Rayleigh, batuan homogen'],
          ['L', 'Love, soft layer on top', 'Love, lapisan lunak di atas'],
        ],
        'R',
      ) +
        canvasTag(
          'bt',
          'height:380px',
          'Particle motion at several depths beside the size of the motion against depth',
        ) +
        `<div class="ctl">${slider('bt-T', 'Period T', 'Periode T', 0.5, 6, 0.05, 2)}</div>` +
        readouts([
          ['bt-c', 'speed', 'kecepatan', 'ant'],
          ['bt-l', 'wavelength', 'panjang gelombang'],
          [
            'bt-z',
            'depth where half the motion is left',
            'kedalaman dengan sisa gerakan setengah',
            'hot',
          ],
        ]) +
        P(
          'Rayleigh: uniform rock with Vs 3 km/s. Love: 2 km of sediment with Vs 1.5 km/s over rock with 3.2 km/s. The motion is enlarged.',
          'Rayleigh: batuan homogen dengan Vs 3 km/s. Love: sedimen setebal 2 km dengan Vs 1,5 km/s di atas batuan 3,2 km/s. Gerakannya diperbesar.',
          'note',
        ),
    ),
  );

  let waveType = 'R';
  const RAYLEIGH_VS = 3;
  const LAYER_VS = 1.5;
  const BASEMENT_VS = 3.2;
  const LAYER_DEPTH = 2;
  const STIFFNESS_RATIO = (2.6 * BASEMENT_VS * BASEMENT_VS) / (2.2 * LAYER_VS * LAYER_VS);
  const DEPTH_SHOWN = 8;

  // fundamental Love mode of one layer over a half-space: root of kH·s1 = atan(μ2·s2 / μ1·s1), Shearer (2019), section 8.1
  const loveMode = T => {
    let a = LAYER_VS * 1.00001;
    let b = BASEMENT_VS * 0.99999;
    for (let i = 0; i < 50; i++) {
      const c = (a + b) / 2;
      const k = TAU / (c * T);
      const s = Math.sqrt((c * c) / LAYER_VS / LAYER_VS - 1);
      const q = Math.sqrt(1 - (c * c) / BASEMENT_VS / BASEMENT_VS);
      if (k * LAYER_DEPTH * s > Math.atan((STIFFNESS_RATIO * q) / s)) {
        b = c;
      } else {
        a = c;
      }
    }
    const c = (a + b) / 2;
    const k = TAU / (c * T);
    const s = Math.sqrt((c * c) / LAYER_VS / LAYER_VS - 1);
    const q = Math.sqrt(1 - (c * c) / BASEMENT_VS / BASEMENT_VS);
    return [
      c,
      z =>
        z < LAYER_DEPTH
          ? Math.cos(k * s * z)
          : Math.cos(k * s * LAYER_DEPTH) * Math.exp(-k * q * (z - LAYER_DEPTH)),
    ];
  };

  const currentMode = () => {
    const T = sliderValue('bt-T');
    if (waveType === 'L') {
      const [c, u] = loveMode(T);
      return [c, z => [0, u(z)]];
    }
    const c = 0.9194 * RAYLEIGH_VS;
    const l = c * T;
    return [c, z => rayleighMotion(z / l)];
  };

  // the path of the grains and the amplitude against depth
  function drawSurfaceWaves() {
    const [ctx, width, height] = openCanvas('bt');
    const T = sliderValue('bt-T');
    const [c, u] = currentMode();
    const l = c * T;
    const toY = z => 34 + (z / DEPTH_SHOWN) * (height - 52);
    const W = width * 0.46;
    const x0 = width * 0.6;
    const A = width * 0.15;
    const a = (clock * TAU) / Math.max(1.4, T * 0.7);
    if (waveType === 'L') {
      ctx.fillStyle = mixColors(theme.pan, theme.sun, 0.45);
      ctx.fillRect(34, toY(0), width, toY(LAYER_DEPTH) - toY(0));
    }
    drawLine(
      ctx,
      [
        [34, toY(0)],
        [width, toY(0)],
      ],
      theme.ink,
      2,
    );
    for (let z = 0; z <= DEPTH_SHOWN; z += 2) {
      drawText(ctx, z + (z === DEPTH_SHOWN ? ' km' : ''), 4, toY(z) + 5, theme.ink);
    }
    for (let z = 0; z < DEPTH_SHOWN; z += 1) {
      const [m, e] = u(z);
      const q = b =>
        waveType === 'R'
          ? [W * 0.62 - 20 * m * Math.sin(b), toY(z) - 20 * e * Math.cos(b)]
          : [W * 0.62 + W * 0.3 * e * Math.cos(b), toY(z) - 7 * e * Math.cos(b)];
      drawLine(
        ctx,
        Array.from({ length: 33 }, (_, i) => q((i * TAU) / 32)),
        theme.soft,
        1.5,
      );
      drawDot(ctx, ...q(a), 4.5, z < 0.193 * l && waveType === 'R' ? theme.hot : theme.ant);
    }
    const n = 60;
    const cur = k =>
      Array.from({ length: n + 1 }, (_, i) => {
        const z = (i / n) * DEPTH_SHOWN;
        return [x0 + A + A * u(z)[k], toY(z)];
      });
    drawLine(
      ctx,
      [
        [x0 + A, toY(0)],
        [x0 + A, toY(DEPTH_SHOWN)],
      ],
      theme.line,
      1.5,
    );
    drawLine(ctx, cur(1), theme.ant, 3);
    if (waveType === 'R') {
      drawLine(ctx, cur(0), theme.hot, 3);
      drawDashed(
        ctx,
        [
          [34, toY(0.193 * l)],
          [width, toY(0.193 * l)],
        ],
        theme.hot,
        1.5,
      );
      drawText(ctx, L('along', 'mendatar'), x0 + A + A * 0.7 + 4, 22, theme.hot, 'center');
      drawText(
        ctx,
        L('up and down', 'naik turun'),
        width - 6,
        toY(DEPTH_SHOWN) - 6,
        theme.ant,
        'right',
      );
      if (0.193 * l < DEPTH_SHOWN - 0.6 && width > 430) {
        drawText(
          ctx,
          L('the loop turns over', 'putaran berbalik'),
          W * 0.62 + 30,
          toY(0.193 * l) + 18,
          theme.hot,
        );
      }
    } else {
      drawText(
        ctx,
        L('sideways', 'menyamping'),
        width - 6,
        toY(DEPTH_SHOWN) - 6,
        theme.ant,
        'right',
      );
      drawText(
        ctx,
        L('soft layer', 'lapisan lunak'),
        width - 6,
        toY(LAYER_DEPTH) - 8,
        theme.ink,
        'right',
      );
    }
    let z = 0;
    while (z < 60 && u(z)[1] > 0.5) {
      z += 0.05;
    }
    setText('bt-To', formatNumber(T, 2) + ' s');
    setText('bt-c', formatNumber(c, 2) + ' km/s');
    setText('bt-l', formatNumber(l, 1) + ' km');
    setText('bt-z', formatNumber(z, 1) + ' km');
  }

  onChoice('bt-m', v => {
    waveType = v;
    drawSurfaceWaves();
  });

  onSlide(['bt-T'], drawSurfaceWaves);

  onStart('basics', () => {
    if (!reducedMotion) {
      animate('bt', drawSurfaceWaves);
    }
  });

  onDraw('basics', drawSurfaceWaves);
}
