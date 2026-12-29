// What sets the speed of a wave: stiffness and density (GPa and g/cm³ give km/s).

{
  addToPage(
    'basics',
    labSection(
      'b-wave',
      ['2. What sets the speed of a wave?', '2. Apa yang menentukan kecepatan gelombang?'],
      P(
        'Period, frequency and wavelength describe a wave, and they are tied together by its speed:',
        'Periode, frekuensi, dan panjang gelombang menggambarkan sebuah gelombang, dan ketiganya dihubungkan oleh kecepatan. Secara matematis, hubungannya dinyatakan sebagai berikut',
      ) +
        equation(['f=\\frac{1}{T}', '\\lambda=v\\,T=\\frac{v}{f}'], [], 'm-wave') +
        P(
          'The speed itself belongs to the rock. Stiff rock pushes back hard and passes the motion on quickly. Heavy rock is slow to get moving. For the two waves that travel through a solid:',
          'dengan T adalah periode, f adalah frekuensi, λ adalah panjang gelombang, dan v adalah kecepatan. Kecepatan ditentukan oleh batuan. Batuan yang kaku mendorong balik dengan kuat dan meneruskan gerakan dengan cepat. Batuan yang berat lebih lambat bergerak. Secara matematis, kecepatan kedua gelombang di dalam zat padat dinyatakan sebagai berikut',
        ) +
        equation(
          [
            'V_p=\\sqrt{\\frac{\\kappa+\\frac{4}{3}\\mu}{\\rho}}',
            'V_s=\\sqrt{\\frac{\\mu}{\\rho}}',
          ],
          [],
          'm-speed',
        ) +
        P(
          'κ is the resistance to squeezing, μ is the resistance to shearing and ρ is the density. A liquid can be squeezed but it does not resist shearing. Its μ is zero, so S waves cannot exist in it.',
          'dengan κ adalah ketahanan terhadap pemampatan, μ adalah ketahanan terhadap geseran, dan ρ adalah densitas. Zat cair dapat dimampatkan, tetapi tidak menahan geseran. Nilai μ-nya nol, sehingga gelombang S tidak dapat merambat di dalamnya.',
        ) +
        P(
          'Vs depends on μ alone among the two stiffnesses. This is why fractures and soft clay, which weaken the resistance to shearing, stand out on a Vs map. In many solid rocks Vp is about 1.7 times Vs.',
          'Dari kedua kekakuan itu, Vs hanya bergantung pada μ. Karena itu, rekahan dan lempung lunak yang melemahkan ketahanan geser terlihat jelas pada peta Vs. Pada banyak batuan padat, Vp sekitar 1,7 kali Vs.',
        ) +
        P(
          'Lower the resistance to shearing to zero and watch the S wave. Then make the rock heavier without changing its stiffness.',
          'Turunkan ketahanan geser sampai nol dan amati gelombang S. Lalu buat batuannya lebih berat tanpa mengubah kekakuannya.',
          'try',
        ),
      canvasTag('bv', 'height:300px', 'A P wave and an S wave racing through the same rock') +
        choices(
          'bv-p',
          [
            ['g', 'Granite', 'Granit'],
            ['s', 'Wet sediment', 'Sedimen basah'],
            ['w', 'Water', 'Air'],
          ],
          'g',
        ) +
        `<div class="ctl">${slider('bv-k', 'Resistance to squeezing κ', 'Ketahanan mampat κ', 1, 80, 0.2, 51)}${slider('bv-m', 'Resistance to shearing μ', 'Ketahanan geser μ', 0, 45, 0.2, 31)}${slider('bv-r', 'Density ρ', 'Densitas ρ', 1, 3.3, 0.05, 2.65)}</div>` +
        readouts([
          ['bv-vp', 'P speed', 'kecepatan P', 'ant'],
          ['bv-vs', 'S speed', 'kecepatan S', 'anat'],
          ['bv-q', 'Vp divided by Vs', 'Vp dibagi Vs'],
        ]) +
        P(
          'Typical values, for comparison only. Real rock varies a lot.',
          'Nilai umum sebagai pembanding. Batuan sebenarnya sangat beragam.',
          'note',
        ),
      1,
    ),
  );

  const ROCK_PRESETS = { g: [51, 31, 2.65], s: [6, 0.4, 1.9], w: [2.2, 0, 1] };

  const bodyWaveSpeeds = () => {
    const [k, m, r] = ['bv-k', 'bv-m', 'bv-r'].map(sliderValue);
    return [Math.sqrt((k + (4 * m) / 3) / r), Math.sqrt(m / r)];
  };

  let travelTime = 0;

  // a P and an S pulse running through two bars of grains
  function drawBodyWaves() {
    const [ctx, width, height] = openCanvas('bv');
    const V = bodyWaveSpeeds();
    const X = 36;
    const g = (width - 16) / X;
    [
      [V[0], theme.ant, 'P', 0],
      [V[1], theme.anat, 'S', 1],
    ].forEach(([v, c, n, s]) => {
      const y0 = height * (s ? 0.75 : 0.27);
      const q = v * travelTime;
      drawText(ctx, n, 8, y0 - height * 0.17, c);
      if (s && v < 0.01) {
        drawText(
          ctx,
          L('no S wave in a liquid', 'tidak ada gelombang S di zat cair'),
          width - 8,
          y0 - height * 0.17,
          c,
          'right',
        );
      } else {
        drawText(ctx, formatNumber(v, 2) + ' km/s', width - 8, y0 - height * 0.17, c, 'right');
      }
      for (let r = -2; r <= 2; r++) {
        for (let i = 0; i <= X * 2; i++) {
          const a = i / 2;
          const z = (a - q) / 1.1;
          const p = s && v < 0.01 ? 0 : -z * Math.exp(-z * z) * 2.2;
          const u = p * g * 0.75;
          drawDot(
            ctx,
            8 + a * g + (s ? 0 : u),
            y0 + r * height * 0.05 + (s ? u : 0),
            2,
            Math.abs(p) > 0.12 ? c : mixColors(theme.pan, theme.ink, 0.45),
          );
        }
      }
    });
    setText('bv-ko', formatNumber(sliderValue('bv-k'), 1) + ' GPa');
    setText('bv-mo', formatNumber(sliderValue('bv-m'), 1) + ' GPa');
    setText('bv-ro', formatNumber(sliderValue('bv-r'), 2) + ' g/cm³');
    setText('bv-vp', formatNumber(V[0], 2) + ' km/s');
    setText('bv-vs', V[1] < 0.01 ? L('none', 'tidak ada') : formatNumber(V[1], 2) + ' km/s');
    setText('bv-q', V[1] < 0.01 ? '–' : formatNumber(V[0] / V[1], 2));
  }

  onChoice('bv-p', v =>
    glideSliders(
      { 'bv-k': ROCK_PRESETS[v][0], 'bv-m': ROCK_PRESETS[v][1], 'bv-r': ROCK_PRESETS[v][2] },
      drawBodyWaves,
    ),
  );

  onSlide(['bv-k', 'bv-m', 'bv-r'], () => {
    pressChoice('bv-p', '');
    drawBodyWaves();
  });

  onStart('basics', () => {
    if (reducedMotion) {
      travelTime = 2;
      return;
    }
    animate('bv', d => {
      travelTime += d * 0.9;
      if (travelTime > 7.5) {
        travelTime = 0;
      }
      drawBodyWaves();
    });
  });

  onDraw('basics', drawBodyWaves);
}
