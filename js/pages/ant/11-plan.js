// Plan an array for a target depth, then the way on to ANAT.

{
  addToPage(
    'ant',
    labSection(
      'ant-plan',
      ['Plan your own array', 'Rancang jaringan Anda sendiri'],
      P(
        'Depth decides everything else. A Rayleigh wave is most sensitive at about a third to half of its wavelength. Your target depth sets the wavelength, the wavelength sets the station distance, and the speed turns it into a period.',
        'Kedalaman target menentukan hal lainnya. Gelombang Rayleigh paling peka pada sekitar sepertiga sampai setengah panjang gelombangnya. Kedalaman target menentukan panjang gelombang, panjang gelombang menentukan jarak stasiun, dan kecepatan mengubahnya menjadi periode.',
      ) +
        P(
          'Bensen et al. (2007) recommend at least 3 wavelengths between stations. California used 2 and Lombok 1.5, which keeps more pairs and accepts more error. Luo et al. (2015) found measurements reliable down to 1 wavelength, but longer distances still separate the signal from early noise.',
          'Bensen dkk. (2007) menyarankan jarak minimal 3 panjang gelombang. California menggunakan 2 dan Lombok 1,5. Pilihan ini mempertahankan lebih banyak pasangan dengan galat yang lebih besar. Luo dkk. (2015) menunjukkan bahwa pengukuran masih andal sampai 1 panjang gelombang, tetapi jarak yang lebih jauh tetap membantu memisahkan sinyal dari noise yang datang lebih awal.',
        ) +
        P(
          'Set the depth of your target and read what the field crew needs.',
          'Atur kedalaman target dan lihat kebutuhan di lapangan.',
          'try',
        ),
      canvasTag(
        'n1',
        'height:330px',
        'Cross-section to scale with stations on top and the depth range that the array can sense',
      ) +
        `<div class="ctl">${slider('n-z', 'Target depth', 'Kedalaman target', 0.2, 8, 0.1, 2)}${slider('n-v', 'Rayleigh speed', 'Kecepatan Rayleigh', 0.4, 3.2, 0.1, 1.5)}${slider('n-n', 'Stations', 'Jumlah stasiun', 4, 60, 1, 20)}</div>` +
        choices(
          'n-r',
          [
            ['1.5', '1.5 λ'],
            ['2', '2 λ'],
            ['3', '3 λ'],
          ],
          '3',
        ) +
        readouts([
          ['n-l', 'wavelength needed', 'panjang gelombang'],
          ['n-t', 'longest period', 'periode terpanjang'],
          ['n-d', 'longest pair distance', 'jarak pasangan terjauh', 'ant'],
          ['n-p', 'pairs', 'pasangan'],
          [
            'n-s',
            'mean spacing if spread over a square of that size',
            'jarak rata-rata jika tersebar pada bujur sangkar seukuran itu',
          ],
        ]) +
        P(
          'A first estimate for flat, simple ground. Check it with depth kernels from your own velocity model.',
          'Perkiraan awal untuk kondisi sederhana. Periksa kembali dengan kernel kedalaman dari model kecepatan Anda sendiri.',
          'note',
        ),
      1,
    ),
  );

  let wavelengthsNeeded = 3;

  // a section with the target depth, the wave and the size of the array
  function drawArrayPlan() {
    const z = sliderValue('n-z');
    const v = sliderValue('n-v');
    const n = sliderValue('n-n');
    const la = 2.5 * z;
    const D = wavelengthsNeeded * la;
    const [ctx, width, height] = openCanvas('n1');
    const span = D * 1.12;
    const S = (width - 20) / span;
    const gy = 46;
    const zmax = (height - gy - 28) / S;
    const vex = zmax < z * 1.5 ? (height - gy - 28) / (z * 1.6 * S) : 1;
    const toY = q => gy + q * S * vex;
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, gy, width, height - gy - 26);
    const toX = q => 10 + (q + D * 0.06) * S;
    const sg2 = g => ((3 * g) / la) * Math.exp(1 - (3 * g) / la);
    const zb = (height - gy - 26) / (S * vex);
    for (let i = 0; i < 60; i++) {
      const q = (zb * i) / 60;
      ctx.fillStyle = mixColors(theme.pan, theme.ant, sg2(q) * 0.85);
      ctx.fillRect(toX(0), toY(q), D * S, (height - gy - 26) / 60 + 0.7);
    }
    ctx.fillStyle = theme.ink;
    ctx.fillRect(0, gy - 2, width, 3);
    drawDashed(
      ctx,
      [
        [0, toY(z)],
        [width, toY(z)],
      ],
      theme.hot,
      3,
    );
    {
      const q = L('Target depth', 'Kedalaman target') + ' ' + formatNumber(z, 1) + ' km';
      const m = ctx.measureText(q).width;
      ctx.fillStyle = theme.hot;
      ctx.fillRect(width - m - 16, toY(z) - 26, m + 14, 24);
      drawText(ctx, q, width - 9, toY(z) - 9, theme.bg, 'right');
    }
    const m = Math.max(2, Math.round(Math.sqrt(n)));
    for (let i = 0; i < m; i++) {
      drawTriangle(ctx, toX((D * i) / (m - 1)), gy - 12, 8, theme.ink);
    }
    const wy = gy - 34;
    drawLine(
      ctx,
      Array.from({ length: 240 }, (_, i) => [
        toX((D * i) / 239),
        wy + Math.sin((i / 239) * wavelengthsNeeded * TAU) * 9,
      ]),
      theme.ant,
      2.4,
    );
    drawLine(
      ctx,
      [
        [toX(0), height - 14],
        [toX(D), height - 14],
      ],
      theme.ink,
      2,
    );
    const s =
      formatNumber(D, D < 10 ? 1 : 0) +
      ' km = ' +
      formatNumber(wavelengthsNeeded, wavelengthsNeeded % 1 ? 1 : 0) +
      ' λ';
    const mw = ctx.measureText(s).width;
    ctx.fillStyle = theme.pan;
    ctx.fillRect(toX(D / 2) - mw / 2 - 6, height - 24, mw + 12, 20);
    drawText(ctx, s, toX(D / 2), height - 9, theme.ink, 'center');
    if (vex > 1.02) {
      drawText(
        ctx,
        L('depth stretched ', 'kedalaman diperbesar ') + formatNumber(vex, 1) + '×',
        14,
        height - 34,
        isDark() ? theme.ink : '#fff',
      );
    }
    setText('n-zo', formatNumber(z, 1) + ' km');
    setText('n-vo', formatNumber(v, 1) + ' km/s');
    setText('n-no', n);
    setText('n-l', formatNumber(la, 1) + ' km');
    setText('n-t', formatNumber(la / v, 1) + ' s');
    setText('n-d', formatNumber(D, 1) + ' km');
    setText('n-p', formatNumber((n * (n - 1)) / 2));
    setText('n-s', formatNumber(D / Math.sqrt(2) / Math.sqrt(n), 1) + ' km');
  }

  onSlide(['n-z', 'n-v', 'n-n'], () => drawArrayPlan());

  onChoice('n-r', v => {
    wavelengthsNeeded = +v;
    drawArrayPlan();
  });

  onDraw('ant', drawArrayPlan);

  addToPage(
    'ant',
    `<section class="band op" style="background:var(--anatbg)">
        <div class="in">
          <h2>${T('Low Vs: clay cap or reservoir?', 'Vs rendah: clay cap atau reservoir?')}</h2>${P('Velocity cannot always tell water locked in clay from water that flows through fractures. The same EGFs hold a second clue in their fading tail.', 'Kecepatan tidak selalu dapat membedakan air yang terikat di dalam lempung dari air yang mengalir di rekahan. EGF yang sama menyimpan petunjuk kedua pada ekornya yang meluruh.')}
          <a class="more" href="#anat">${T('Continue to ANAT', 'Lanjut ke ANAT')}</a>
        </div>
      </section>` + sourceList('ant'),
  );
}
