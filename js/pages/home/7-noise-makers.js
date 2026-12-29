// Lesson 7: who shakes the ground at which period.

{
  addToPage(
    'home',
    labSection(
      'passive',
      ['7. The ground is never quiet', '7. Tanah tidak pernah diam'],
      P(
        'Active surveys bring their own source, such as a vibrator truck or explosives. They give sharp images and are costly on steep volcanic terrain. Passive surveys leave seismometers in the ground and use whatever arrives: earthquakes, or the continuous background called ambient noise.',
        'Survei aktif menggunakan sumber buatan, misalnya truk vibrator atau bahan peledak. Citranya tajam, tetapi biayanya besar di medan vulkanik yang terjal. Survei pasif menempatkan seismometer dan menggunakan gelombang yang datang sendiri, yaitu gempa bumi atau getaran latar yang disebut ambient noise.',
      ) +
        P(
          'Noise has different makers at different periods. Between 1 and 30 seconds the ocean dominates, and that is the part ANT and ANAT mostly use.',
          'Sumber noise berbeda pada setiap periode. Pada periode 1 sampai 30 detik, sumber utamanya adalah laut, dan rentang inilah yang paling banyak digunakan ANT dan ANAT.',
        ) +
        P(
          'Slide through the periods and see who is shaking the ground.',
          'Geser periodenya dan lihat apa yang menggetarkan tanah.',
          'try',
        ) +
        detailLink('b-noise'),
      canvasTag(
        'hnoi',
        'height:340px',
        'A car, ocean waves and the whole Earth above a curve of noise strength against period',
      ) +
        `<div class="ctl">${slider('hn-p', 'Period', 'Periode', -1, 2.7, 0.01, 0.84)}</div>
          <div class="seg">${actionButton('hn-1', 'People', 'Manusia')}${actionButton('hn-2', 'Colliding ocean waves', 'Pertemuan gelombang laut')}${actionButton('hn-3', 'Swell on the coast', 'Gelombang di pantai')}${actionButton('hn-4', 'The hum of the Earth', 'Dengung Bumi')}</div>
          <h3 id="hn-h" style="margin-top:4px"></h3>
          <p id="hn-t" aria-live="polite" style="min-height:5em"></p>` +
        P(
          'The curve is schematic. Bands after McNamara & Boaz (2019).',
          'Kurvanya skematis. Rentang menurut McNamara & Boaz (2019).',
          'note',
        ),
    ),
  );

  const NOISE_MAKERS = [
    [
      1,
      ['People', 'Manusia'],
      [
        'Traffic, machines and footsteps shake the ground quickly, many times a second. These waves are short and fade within a few kilometres.',
        'Lalu lintas, mesin, dan langkah kaki menggetarkan tanah dengan cepat, beberapa kali dalam satu detik. Gelombangnya pendek dan meluruh dalam beberapa kilometer.',
      ],
    ],
    [
      10,
      ['Colliding ocean waves', 'Pertemuan gelombang laut'],
      [
        'The strongest noise on Earth, around 5 to 10 s. Ocean waves running into each other from opposite directions press on the sea floor, at half the period of the waves themselves.',
        'Noise terkuat di Bumi, pada sekitar 5 sampai 10 s. Gelombang laut yang bertemu dari arah berlawanan menekan dasar laut, dengan periode setengah dari periode gelombangnya.',
      ],
    ],
    [
      30,
      ['Swell on the coast', 'Gelombang di pantai'],
      [
        'Long swell pushes directly on the shallow sea floor near the coast, around 10 to 20 s. These waves are tens of kilometres long and feel the deeper crust.',
        'Gelombang laut yang panjang menekan langsung dasar laut dangkal di dekat pantai, pada sekitar 10 sampai 20 s. Panjang gelombang seismiknya puluhan kilometer dan peka terhadap kerak yang lebih dalam.',
      ],
    ],
    [
      1e9,
      ['The hum of the Earth', 'Dengung Bumi'],
      [
        'Very long ocean waves keep the whole planet moving gently, with periods from half a minute to several minutes. Only sensitive instruments can record it.',
        'Gelombang laut yang sangat panjang membuat seluruh planet terus bergerak pelan, dengan periode dari setengah menit sampai beberapa menit. Hanya alat yang peka yang dapat merekamnya.',
      ],
    ],
  ];

  let shownMaker = -1;

  // the noise spectrum with the three makers above their own periods
  function drawNoiseMakers(d = 0) {
    const [ctx, width, height] = openCanvas('hnoi');
    const q = sliderValue('hn-p');
    const p = 10 ** q;
    const toX = v => ((v + 1) / 3.7) * width;
    const lv = v =>
      0.1 +
      0.42 * Math.exp(-(((v + 0.55) / 0.33) ** 2)) +
      0.92 * Math.exp(-(((v - 0.85) / 0.17) ** 2)) +
      0.42 * Math.exp(-(((v - 1.17) / 0.11) ** 2)) +
      0.2 * Math.exp(-(((v - 2.5) / 0.5) ** 2));
    const yb = height - 28;
    const toY = v => yb - v * height * 0.33;
    const t = clock;
    const on = p < 1 ? 0 : p < 30 ? 1 : 2;
    const zone = (a, b, c, i) => {
      ctx.beginPath();
      ctx.moveTo(toX(a), yb);
      for (let k = 0; k <= 60; k++) {
        const v = a + ((b - a) * k) / 60;
        ctx.lineTo(toX(v), toY(lv(v)));
      }
      ctx.lineTo(toX(b), yb);
      ctx.globalAlpha = i === on ? 1 : 0.3;
      ctx.fillStyle = c;
      ctx.fill();
      ctx.globalAlpha = 1;
    };
    const l1 = Math.log10(30);
    zone(-1, 0, theme.ink, 0);
    zone(0, l1, isDark() ? '#f6d51f' : '#e6c200', 1);
    zone(l1, 2.7, theme.soft, 2);
    const amp = i => (i === on ? 1 : 0.25);
    const top = height * 0.29; // the three makers, each above its own periods
    {
      const a = amp(0);
      const cx = toX(-0.5);
      const b = top - Math.abs(Math.sin(t * 17)) * 5 * a;
      const s = Math.min(1, width / 560);
      ctx.globalAlpha = on === 0 ? 1 : 0.35;
      ctx.fillStyle = theme.ink;
      ctx.beginPath();
      ctx.roundRect(cx - 34 * s, b - 24 * s, 68 * s, 20 * s, 5);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(cx - 20 * s, b - 40 * s, 38 * s, 20 * s, 6);
      ctx.fill();
      for (const k of [-18, 18]) {
        drawDot(ctx, cx + k * s, top - 3, 8 * s, theme.ink, theme.pan);
        const r = t * 9 * a;
        drawLine(
          ctx,
          [
            [cx + k * s, top - 3],
            [cx + k * s + 6 * s * Math.cos(r), top - 3 + 6 * s * Math.sin(r)],
          ],
          theme.pan,
          2,
        );
      }
      drawLine(
        ctx,
        [
          [toX(-1) + 4, top + 6],
          [toX(0) - 8, top + 6],
        ],
        theme.ink,
        2,
      );
    }
    {
      const a = amp(1);
      const x0 = toX(0) + 6;
      const x1 = toX(l1) - 10;
      const m = p < 10 ? 1 : 0;
      ctx.globalAlpha = on === 1 ? 1 : 0.35;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.moveTo(x0, top + 8);
        for (let i = 0; i <= 60; i++) {
          const z = i / 60;
          const W = m
            ? 0.5 * (Math.sin(z * 22 - t * 3 + k) + Math.sin(z * 22 + t * 3 + k * 2))
            : Math.sin(z * (12 - k) - t * 2.4 + k * 1.3);
          ctx.lineTo(x0 + (x1 - x0) * z, top - 30 + k * 13 - W * (9 + 7 * a));
        }
        ctx.lineTo(x1, top + 8);
        ctx.fillStyle = mixColors(theme.ant, theme.pan, 0.55 - k * 0.22);
        ctx.fill();
      }
    }
    {
      const a = amp(2);
      const cx = toX((l1 + 2.7) / 2);
      const r = Math.min(30, width * 0.06);
      const e = 0.17 * Math.sin(t * 1.5) * a;
      ctx.globalAlpha = on === 2 ? 1 : 0.35;
      ctx.beginPath();
      ctx.ellipse(cx, top - 26, r * (1 + e), r * (1 - e), 0, 0, TAU);
      ctx.fillStyle = theme.anat;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, top - 26, r * 0.52 * (1 + e), r * 0.52 * (1 - e), 0, 0, TAU);
      ctx.fillStyle = isDark() ? '#f6d51f' : '#f6d51f';
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const mx = clamp(toX(q), 2, width - 2);
    const my = toY(lv(q));
    drawLine(
      ctx,
      [
        [mx, top + 16],
        [mx, yb],
      ],
      theme.hot,
      2.5,
    );
    drawDot(
      ctx,
      mx,
      my - 2 + Math.sin(t * clamp(9 / Math.pow(p, 0.45), 0.8, 26)) * 8,
      9,
      theme.hot,
      theme.bg,
    );
    drawLine(
      ctx,
      [
        [0, yb],
        [width, yb],
      ],
      theme.ink,
      1.5,
    );
    for (const [v, s] of [
      [-1, 0.1],
      [0, 1],
      [1, 10],
      [2, 100],
    ]) {
      drawText(
        ctx,
        formatNumber(s, s < 1 ? 1 : 0) + ' s',
        clamp(toX(v), 2, width),
        height - 8,
        theme.ink,
        v > -1 ? 'center' : 'left',
      );
    }
    if (width > 430) {
      drawText(ctx, L('period', 'periode'), width - 2, height - 8, theme.ink, 'right');
    }
    setText('hn-po', p < 10 ? formatNumber(p, p < 1 ? 2 : 1) + ' s' : formatNumber(p) + ' s');
    const k = NOISE_MAKERS.findIndex(z => p <= z[0] * 1.0001);
    const key = k + lang;
    if (shownMaker !== key) {
      shownMaker = key;
      $('hn-h').textContent = L(...NOISE_MAKERS[k][1]);
      const e = $('hn-t');
      e.innerHTML = richText(...NOISE_MAKERS[k][2]);
      e.classList.remove('pop');
      void e.offsetWidth;
      e.classList.add('pop');
      [1, 2, 3, 4].forEach(j => $('hn-' + j).classList.toggle('on', j === k + 1));
    }
  }

  onSlide(['hn-p'], () => drawNoiseMakers());

  [-0.55, 0.85, 1.17, 2.4].forEach(
    (v, i) =>
      ($('hn-' + (i + 1)).onclick = () => glideSliders({ 'hn-p': v }, drawNoiseMakers, 900)),
  );

  onStart('home', () => {
    if (!reducedMotion) {
      animate('hnoi', drawNoiseMakers);
    }
  });

  onDraw('home', () => drawNoiseMakers());
}
