// Lesson 3: P, S, Rayleigh and Love waves moving a block of ground.

{
  addToPage(
    'home',
    labSection(
      'waves',
      ['3. Four ways the ground can move', '3. Empat cara tanah bergerak'],
      P(
        'P and S waves travel through the body of the Earth. Rayleigh and Love waves stay near the surface. In every case the rock only wiggles in place. The pattern and its energy are what travel.',
        'Gelombang P dan S merambat di dalam tubuh Bumi. Gelombang Rayleigh dan Love merambat di dekat permukaan. Pada semua jenis, batuan hanya bergetar di tempatnya. Yang merambat adalah pola getaran dan energinya.',
      ) +
        `<p id="wt" style="min-height:8em"></p>` +
        P(
          'Switch between the four and follow the two marked grains.',
          'Ganti di antara keempat jenis dan ikuti dua butir yang ditandai.',
          'try',
        ) +
        detailLink('b-types'),
      choices(
        'wv',
        [
          ['P', 'P'],
          ['S', 'S'],
          ['R', 'Rayleigh'],
          ['L', 'Love'],
        ],
        'R',
      ) + canvasTag('wav', '', 'Animated block of ground deformed by the chosen wave type'),
    ),
  );

  let waveType = 'R';
  const typeWeights = { P: 0, S: 0, R: 1, L: 0 };

  const WAVE_TEXTS = {
    P: [
      'Particles move back and forth along the direction of travel. P waves are the fastest and pass through solids and liquids.',
      'Partikel bergerak maju mundur searah rambatan. Gelombang P paling cepat dan dapat merambat di zat padat maupun cair.',
    ],
    S: [
      'Particles move across the direction of travel. S waves are slower than P, exist only in solids, and are sensitive to fractures and fluid. ANT aims at their speed, Vs.',
      'Partikel bergerak tegak lurus arah rambat. Gelombang S lebih lambat daripada P, hanya merambat di zat padat, serta peka terhadap rekahan dan fluida. Kecepatannya, Vs, adalah target ANT.',
    ],
    R: [
      'Particles roll in ellipses in the vertical plane. At the surface, a grain at the top of its loop moves against the direction of travel. About a fifth of a wavelength down it only moves up and down, and below that it rolls the other way (Shearer, 2019). Rayleigh waves dominate correlations of vertical records, so ANT and ANAT are usually built on them.',
      'Partikel bergerak elips pada bidang vertikal. Di permukaan, partikel di puncak elips bergerak berlawanan dengan arah rambat. Pada kedalaman sekitar seperlima panjang gelombang, gerakannya hanya naik turun, dan di bawahnya arah putaran berbalik (Shearer, 2019). Gelombang Rayleigh mendominasi korelasi komponen vertikal, sehingga ANT dan ANAT umumnya menggunakannya.',
    ],
    L: [
      'Particles slide sideways, parallel to the surface, and the motion fades with depth. Measuring Love waves needs horizontal components.',
      'Partikel bergerak menyamping sejajar permukaan, dan gerakannya berkurang terhadap kedalaman. Gelombang Love diukur dengan komponen horizontal.',
    ],
  };

  // a block of ground, moved by a mix of the four wave types
  function drawWaveBlock(t) {
    const [ctx, width, height] = openCanvas('wav');
    const nx = 32;
    const ny = 8;
    const nz = 9;
    const u = width / (nx + ny * 0.5 + 3);
    const k = TAU / 13;
    const a = u * 0.75;
    const X0 = u * 1.2;
    const Y0 = height * 0.42;
    const P = (i, j, z, q = t) => {
      const p = k * i - q * 2.4;
      const d = Math.exp(-z / 3.2);
      const [rh, rv] = rayleighMotion(z / 13);
      const s = Math.sin(p);
      let ux = typeWeights.P * s + typeWeights.R * 1.1 * s * rh;
      let uy = typeWeights.L * 1.5 * s * d;
      let uz = typeWeights.S * s + typeWeights.R * 1.15 * Math.cos(p) * rv;
      ux *= a;
      uz *= a;
      uy *= a;
      return [
        X0 + i * u + j * u * 0.5 + ux + uy * 0.7,
        Y0 - j * u * 0.42 + z * u * ((height * 0.5) / (nz * u)) - uz - uy * 0.55,
      ];
    };
    const face = (pts, c) => {
      ctx.beginPath();
      pts.forEach(q => ctx.lineTo(...q));
      ctx.closePath();
      ctx.fillStyle = c;
      ctx.fill();
    };
    const rg = n => Array.from({ length: n + 1 }, (_, i) => i);
    face(
      [
        ...rg(nx).map(i => P(i, 0, 0)),
        ...rg(nx)
          .reverse()
          .map(i => P(i, ny, 0)),
      ],
      theme.sun,
    );
    face(
      [
        ...rg(nx).map(i => P(i, 0, 0)),
        ...rg(nz).map(z => P(nx, 0, z)),
        ...rg(nx)
          .reverse()
          .map(i => P(i, 0, nz)),
      ],
      theme.pan,
    );
    face(
      [
        ...rg(ny).map(j => P(nx, j, 0)),
        ...rg(nz).map(z => P(nx, ny, z)),
        ...rg(ny)
          .reverse()
          .map(j => P(nx, j, nz)),
        ...rg(nz)
          .reverse()
          .map(z => P(nx, 0, z)),
      ],
      theme.line,
    );
    for (let i = 0; i <= nx; i++) {
      drawLine(
        ctx,
        rg(ny).map(j => P(i, j, 0)),
        theme.ink,
        1,
      );
      drawLine(
        ctx,
        rg(nz).map(z => P(i, 0, z)),
        theme.ink,
        1,
      );
    }
    for (let j = 0; j <= ny; j++) {
      drawLine(
        ctx,
        rg(nx).map(i => P(i, j, 0)),
        theme.ink,
        1,
      );
    }
    for (let z = 0; z <= nz; z++) {
      drawLine(
        ctx,
        rg(nx).map(i => P(i, 0, z)),
        theme.ink,
        z ? 1 : 2,
      );
    }
    for (const z of [0, 6]) {
      drawLine(
        ctx,
        Array.from({ length: 41 }, (_, n) => P(8, 0, z, (n * TAU) / 96)),
        theme.anat,
        2,
      );
      ctx.beginPath();
      ctx.arc(...P(8, 0, z), 4, 0, TAU);
      ctx.fillStyle = theme.anat;
      ctx.fill();
    }
    drawText(ctx, L('Direction of travel →', 'Arah rambat →'), X0, 18, theme.ink);
  }

  onChoice('wv', v => {
    const a = { ...typeWeights };
    waveType = v;
    showWaveText();
    tween('wt', 700, p => {
      for (const k in typeWeights) {
        typeWeights[k] = a[k] + ((k === v) - a[k]) * p;
      }
      if (reducedMotion) {
        drawWaveBlock(clock);
      }
    });
  });

  const showWaveText = () => {
    $('wt').innerHTML = M(richText(...WAVE_TEXTS[waveType]));
  };

  onStart('home', () => {
    if (!reducedMotion) {
      animate('wav', () => drawWaveBlock(clock));
    }
  });

  onDraw('home', () => drawWaveBlock(clock), showWaveText);
}
