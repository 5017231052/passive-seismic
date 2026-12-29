// Fluid in a crack turns shaking into heat.

{
  addToPage(
    'anat',
    labSection(
      'anat-fluid',
      ['Fluid turns shaking into heat', 'Fluida mengubah getaran menjadi panas'],
      P(
        'A passing wave squeezes thin cracks more than round pores. Liquid in the crack is pushed out into the pore and sucked back again in every cycle. Moving a viscous liquid costs energy. This is squirt flow (Mavko & Nur, 1979).',
        'Gelombang yang lewat menekan rekahan tipis lebih kuat daripada pori bulat. Cairan di dalam rekahan terdorong ke pori lalu terisap kembali pada setiap siklus. Menggerakkan cairan kental memerlukan energi. Mekanisme ini disebut squirt flow (Mavko & Nur, 1979).',
      ) +
        P(
          'Friction between crack faces and flow through larger pores (Biot, 1956) add to the loss. All of them depend on fluid and fractures. This is why intrinsic attenuation reacts to fluid more directly than velocity does.',
          'Gesekan antarpermukaan rekahan dan aliran pada pori yang lebih besar (Biot, 1956) menambah kehilangan tersebut. Semuanya bergantung pada fluida dan rekahan. Karena itu atenuasi intrinsik lebih peka terhadap fluida dibandingkan kecepatan.',
        ) +
        P(
          'Squeeze the rock with the slider, or let the wave do it, and change what fills the crack.',
          'Tekan batuan dengan slider, atau biarkan gelombang melakukannya, lalu ganti isi rekahannya.',
          'try',
        ),
      canvasTag(
        'w1',
        'aspect-ratio:16/9',
        'Two grains with a crack and a pore. Fluid moves between them when the rock is squeezed.',
      ) +
        choices(
          'w-f',
          [
            ['dry', 'Dry', 'Kering'],
            ['gas', 'Gas', 'Gas'],
            ['liq', 'Liquid', 'Cairan'],
          ],
          'liq',
        ) +
        `<div class="ctl">${slider('w-s', 'Squeeze', 'Tekanan', 0, 100, 1, 0)}</div>
          <div class="seg">
            <button class="go on" id="w-go" aria-pressed="true">${T('Let the wave pass', 'Lewatkan gelombang')}</button>
          </div>
          <p id="w-t" aria-live="polite" style="min-height:5em"></p>` +
        P(
          'Schematic, not to scale. The size of each effect depends on frequency, viscosity and crack shape.',
          'Ilustrasi skematis. Besar setiap efek bergantung pada frekuensi, viskositas, dan bentuk rekahan.',
          'note',
        ),
      1,
    ),
  );

  let fluidType = 'liq';
  let autoSqueeze = !reducedMotion;
  let squeeze = 0;

  const FLUID_PARTICLES = (() => {
    const r = seededRandom(6);
    return Array.from({ length: 150 }, () => [r(), r() * 2 - 1, r() * TAU]);
  })();

  const FLUID_TEXTS = {
    dry: [
      'Dry crack. The faces close and open and may rub, but nothing has to flow. The loss is small.',
      'Rekahan kering. Permukaannya menutup dan membuka serta dapat bergesekan, tetapi tidak ada yang mengalir. Kehilangan energinya kecil.',
    ],
    gas: [
      'Gas is easy to compress. It gives way inside the crack, so little is pushed into the pore. At Lusi, low attenuation with low Vs was linked to exsolved CO₂ and CH₄. Rock that holds gas and liquid together can behave differently.',
      'Gas mudah dimampatkan. Gas menyesuaikan diri di dalam rekahan, sehingga hanya sedikit yang terdorong ke pori. Di Lusi, atenuasi rendah dengan Vs rendah dikaitkan dengan CO₂ dan CH₄ yang terlepas dari larutan. Batuan yang berisi gas dan cairan bersamaan dapat berperilaku berbeda.',
    ],
    liq: [
      'Liquid hardly compresses. It has to leave the crack, rush into the pore and come back. This viscous flow heats the rock and drains the wave.',
      'Cairan hampir tidak dapat dimampatkan. Cairan harus keluar dari rekahan, mengalir ke pori, lalu kembali. Aliran kental ini memanaskan batuan dan menguras energi gelombang.',
    ],
  };

  // a thin crack joined to a round pore, squeezed by the wave
  function drawCrack() {
    const [ctx, width, height] = openCanvas('w1');
    const s = squeeze;
    const cy = height * 0.5;
    const g = height * (0.075 - 0.05 * s);
    const rock = isDark() ? '#5b3446' : '#d9a9bf';
    const rk2 = isDark() ? '#472636' : '#c98fab';
    const fl = fluidType === 'liq' ? '#1f8bb0' : fluidType === 'gas' ? '#f6d51f' : null;
    const px = width * 0.74;
    const pr = height * 0.2;
    ctx.fillStyle = rock;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = rk2;
    for (const [a, b, r] of [
      [0.12, 0.18, 0.13],
      [0.42, 0.12, 0.16],
      [0.9, 0.15, 0.12],
      [0.2, 0.86, 0.15],
      [0.55, 0.9, 0.14],
      [0.93, 0.84, 0.13],
    ]) {
      ctx.beginPath();
      ctx.ellipse(a * width, b * height, r * width * 0.8, r * height, 0.4, 0, TAU);
      ctx.fill();
    }
    const y1 = cy - g;
    const y2 = cy + g;
    const an = Math.asin(Math.min(1, g / pr));
    const shape = () => {
      ctx.beginPath();
      ctx.moveTo(width * 0.08, cy);
      ctx.quadraticCurveTo(width * 0.1, y1, width * 0.2, y1);
      ctx.lineTo(px - pr * Math.cos(an), y1);
      ctx.arc(px, cy, pr, Math.PI + an, 3 * Math.PI - an);
      ctx.lineTo(width * 0.2, y2);
      ctx.quadraticCurveTo(width * 0.1, y2, width * 0.08, cy);
    };
    shape();
    ctx.fillStyle = isDark() ? '#12060c' : '#fff';
    ctx.fill();
    if (fl) {
      ctx.save();
      shape();
      ctx.clip();
      if (fluidType === 'liq') {
        ctx.fillStyle = fl;
        ctx.globalAlpha = 0.4 + 0.2 * s;
        ctx.fillRect(0, 0, width, height);
        ctx.globalAlpha = 1;
      }
      const nCr = fluidType === 'liq' ? 0.6 - s * 0.36 : 0.6 - s * 0.04;
      FLUID_PARTICLES.forEach(([u, v, a], i) => {
        const k = i / FLUID_PARTICLES.length;
        const inC = k < nCr;
        let X;
        let Y;
        if (inC) {
          X = width * 0.11 + ((k / nCr) * 0.97 + 0.03 * u) * (px - pr - width * 0.1);
          Y = cy + v * g * 0.82;
        } else {
          const q = pr * 0.93 * Math.sqrt(u);
          X = px + q * Math.cos(a + s * 1.2);
          Y = cy + q * Math.sin(a + s * 1.2);
        }
        drawDot(
          ctx,
          X,
          Y,
          fluidType === 'gas' ? 2.6 : 3.6,
          fluidType === 'gas'
            ? isDark()
              ? '#f6d51f'
              : '#a98c00'
            : isDark()
              ? '#c9efff'
              : '#0c5c7a',
        );
      });
      ctx.restore();
    }
    const ar = (a, b, c, d, col, q) => {
      drawLine(
        ctx,
        [
          [a, b],
          [c, d],
        ],
        col,
        q,
      );
      const t = Math.atan2(d - b, c - a);
      ctx.beginPath();
      ctx.moveTo(c + q * 2.4 * Math.cos(t), d + q * 2.4 * Math.sin(t));
      ctx.lineTo(c + q * 2 * Math.cos(t + 2.2), d + q * 2 * Math.sin(t + 2.2));
      ctx.lineTo(c + q * 2 * Math.cos(t - 2.2), d + q * 2 * Math.sin(t - 2.2));
      ctx.fillStyle = col;
      ctx.fill();
    };
    const sp = flowSpeed;
    if (s > 0.04) {
      const q = 2 + s * 6;
      for (const a of [0.25, 0.42]) {
        for (const z of [1, -1]) {
          ar(
            a * width,
            cy - z * height * 0.34,
            a * width,
            cy - z * (height * 0.34 - height * 0.12 * s - 6),
            theme.ink,
            q,
          );
        }
      }
    }
    if (fluidType === 'liq' && Math.abs(sp) > 0.12) {
      const d = Math.sign(sp);
      const a = width * 0.36;
      const b = width * 0.5;
      ar(d > 0 ? a : b, cy, d > 0 ? b : a, cy, '#fff', 4);
    }
    const lab = (t, a, b) => {
      const m = ctx.measureText(t).width;
      ctx.fillStyle = theme.bg;
      ctx.globalAlpha = 0.86;
      ctx.fillRect(a - m / 2 - 6, b - 14, m + 12, 20);
      ctx.globalAlpha = 1;
      drawText(ctx, t, a, b + 1, theme.ink, 'center');
    };
    lab(L('thin crack', 'rekahan tipis'), width * 0.3, cy + height * 0.2);
    lab(L('round pore', 'pori bulat'), px, cy + pr + 22);
    const heat = fluidType === 'liq' ? 1 : fluidType === 'gas' ? 0.25 : 0.12;
    ctx.fillStyle = theme.bg;
    ctx.globalAlpha = 0.86;
    ctx.fillRect(10, 10, Math.min(190, width * 0.5), 40);
    ctx.globalAlpha = 1;
    drawText(ctx, L('energy lost', 'energi hilang'), 18, 26, theme.ink);
    ctx.fillStyle = theme.line;
    ctx.fillRect(18, 34, Math.min(174, width * 0.5 - 16), 8);
    ctx.fillStyle = theme.anat;
    ctx.fillRect(
      18,
      34,
      Math.min(174, width * 0.5 - 16) *
        heat *
        (0.35 + 0.65 * Math.min(1, Math.abs(sp) * 1.2 + (autoSqueeze ? 0 : 0.0))),
      8,
    );
    setText('w-so', formatNumber(s * 100) + '%');
    setHtml($('w-t'), M(richText(...FLUID_TEXTS[fluidType])));
  }

  let flowSpeed = 0;

  onChoice('w-f', v => {
    fluidType = v;
    drawCrack();
  });

  $('w-s').addEventListener('input', () => {
    const o = squeeze;
    squeeze = sliderValue('w-s') / 100;
    flowSpeed = (squeeze - o) * 12;
    setAutoSqueeze(false);
    drawCrack();
    flowSpeed = 0;
  });

  const setAutoSqueeze = v => {
    autoSqueeze = v;
    toggleButton('w-go', v);
  };

  $('w-go').onclick = () => setAutoSqueeze(!autoSqueeze);

  onStart('anat', () =>
    animate('w1', () => {
      if (!autoSqueeze) {
        return;
      }
      squeeze = 0.5 - 0.5 * Math.cos(clock * 1.5);
      flowSpeed = Math.sin(clock * 1.5);
      $('w-s').value = squeeze * 100;
      drawCrack();
    }),
  );

  onDraw('anat', drawCrack);
}
