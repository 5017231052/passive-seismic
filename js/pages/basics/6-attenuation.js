// How much of a 5 Hz pulse is left after the trip.

{
  addToPage(
    'basics',
    labSection(
      'b-rock',
      ['6. How much is left after the trip?', '6. Berapa yang tersisa setelah perjalanan?'],
      P(
        'A wave loses height for three reasons. It spreads over a larger area, it is scattered by cracks and boundaries, and some of its energy turns into heat. The last two are described by the quality factor Q:',
        'Tinggi gelombang berkurang karena tiga hal. Gelombang menyebar ke area yang lebih luas, terhambur oleh rekahan dan batas batuan, dan sebagian energinya berubah menjadi panas. Dua hal terakhir digambarkan oleh faktor kualitas Q. Secara matematis, sisa amplitudonya dinyatakan sebagai berikut',
      ) +
        equation(
          ['A=A_0\\;e^{\\textstyle-\\dfrac{\\pi f x}{Q\\,v}}'],
          [['A_0', 'amplitude at the start']],
          'm-loss',
        ) +
        P(
          'f is the frequency, x the distance and v the speed. The frequency sits in the exponent, so fast shaking disappears first. After 50 km in rock with Q = 100 and v = 6 km/s, 77% is left at 1 Hz and only 7% at 10 Hz (Shearer, 2019). A distant earthquake therefore feels slow and rolling, while a near one is sharp.',
          'dengan A₀ adalah amplitudo awal, f adalah frekuensi, x adalah jarak, dan v adalah kecepatan. Frekuensi berada di pangkat, sehingga getaran cepat hilang lebih dahulu. Setelah 50 km di batuan dengan Q = 100 dan v = 6 km/s, tersisa 77% pada 1 Hz dan hanya 7% pada 10 Hz (Shearer, 2019). Karena itu gempa jauh terasa lambat dan mengayun, sedangkan gempa dekat terasa tajam.',
        ) +
        P(
          'Rock is a skeleton with holes. Porosity says how much of it is holes. Permeability says how easily water moves through them. A clay can be very porous and still hardly let water pass. A fractured lava may have few holes and let it run. In magmatic geothermal reservoirs, velocity mostly reflects the type of rock, while strong fading is the better hint for permeability and fluid (Kremer et al., 2025).',
          'Batuan adalah kerangka yang berlubang. Porositas menyatakan seberapa banyak lubangnya. Permeabilitas menyatakan seberapa mudah air mengalir melaluinya. Lempung dapat sangat berpori tetapi hampir tidak meloloskan air. Lava yang terekahkan dapat memiliki sedikit pori tetapi meloloskannya. Pada reservoir panas bumi magmatik, kecepatan terutama mencerminkan jenis batuan, sedangkan peluruhan yang kuat lebih baik sebagai petunjuk permeabilitas dan fluida (Kremer dkk., 2025).',
        ) +
        P(
          'Start with the example above. Then lower Q to 30, a value for broken, wet rock, and look at what is left at 10 Hz.',
          'Mulai dari contoh di atas. Lalu turunkan Q menjadi 30, nilai untuk batuan retak dan basah, dan lihat sisa pada 10 Hz.',
          'try',
        ),
      canvasTag('bq', 'height:230px', 'A pulse before and after the trip') +
        canvasTag('bq2', 'height:220px', 'Share of each frequency that is left') +
        `<div class="ctl">${slider('bq-x', 'Distance x', 'Jarak x', 1, 200, 1, 50)}${slider('bq-q', 'Quality factor Q', 'Faktor kualitas Q', 10, 600, 5, 100)}${slider('bq-v', 'Speed v', 'Kecepatan v', 1, 8, 0.1, 6)}</div>` +
        readouts([
          ['bq-1', 'left at 1 Hz', 'tersisa pada 1 Hz', 'ant'],
          ['bq-10', 'left at 10 Hz', 'tersisa pada 10 Hz', 'hot'],
          ['bq-p', 'strongest frequency after the trip', 'frekuensi terkuat setelah perjalanan'],
        ]) +
        P(
          'Spreading is left out, so only the effect of Q is shown.',
          'Penyebaran tidak disertakan, sehingga hanya pengaruh Q yang ditampilkan.',
          'note',
        ),
    ),
  );

  const PULSE_FREQUENCIES = Array.from({ length: 80 }, (_, i) => 0.25 + i * 0.25);
  const pulseSpectrum = f => f * f * Math.exp((-f * f) / 25);

  // the pulse before and after the trip, and what is left of each frequency
  function drawPulseLoss() {
    const X0 = sliderValue('bq-x');
    const Q = sliderValue('bq-q');
    const V = sliderValue('bq-v');
    const left = f => Math.exp((-Math.PI * f * X0) / (Q * V));
    const N = PULSE_FREQUENCIES.reduce((a, f) => a + pulseSpectrum(f), 0);
    const pulse = (t, g) =>
      PULSE_FREQUENCIES.reduce((a, f) => a + pulseSpectrum(f) * g(f) * Math.cos(TAU * f * t), 0) /
      N;
    const [ctx, width, height] = openCanvas('bq');
    const m = height * 0.56;
    const H = height * 0.42;
    const tr1 = (g, c) =>
      Array.from({ length: 161 }, (_, i) => {
        const t = (i / 160 - 0.5) * 0.9;
        return [c + (i / 160 - 0.5) * width * 0.44, m - pulse(t, g) * H];
      });
    drawLine(
      ctx,
      [
        [0, m],
        [width, m],
      ],
      theme.line,
      1,
    );
    drawLine(
      ctx,
      tr1(() => 1, width * 0.25),
      theme.ant,
      3,
    );
    drawLine(ctx, tr1(left, width * 0.75), theme.hot, 3);
    drawText(ctx, L('before', 'sebelum'), width * 0.25, height - 6, theme.ant, 'center');
    drawText(
      ctx,
      L('after', 'sesudah') + ' ' + formatNumber(X0) + ' km',
      width * 0.75,
      height - 6,
      theme.hot,
      'center',
    );

    const [ctx2, width2, height2] = openCanvas('bq2');
    const l = 52;
    const b = 40;
    const toX = f => l + (Math.log10(f / 0.1) / Math.log10(300)) * (width2 - l - 8);
    const toY = r => 12 + (1 - r) * (height2 - b - 12);
    for (const r of [0, 0.5, 1]) {
      drawLine(
        ctx2,
        [
          [l, toY(r)],
          [width2 - 6, toY(r)],
        ],
        theme.line,
        1,
      );
      drawText(ctx2, formatNumber(r * 100) + '%', l - 6, toY(r) + 5, theme.ink, 'right');
    }
    drawAxes(ctx2, width2, height2, l, b);
    for (const f of [0.1, 1, 10]) {
      drawText(
        ctx2,
        formatNumber(f, f < 1 ? 1 : 0) + ' Hz',
        Math.max(toX(f), l + 14),
        height2 - b + 18,
        theme.ink,
        'center',
      );
    }
    drawLine(
      ctx2,
      Array.from({ length: 120 }, (_, i) => {
        const f = 0.1 * 300 ** (i / 119);
        return [toX(f), toY(left(f))];
      }),
      theme.hot,
      3,
    );
    drawDot(ctx2, toX(1), toY(left(1)), 7, theme.ant, theme.pan);
    drawDot(ctx2, toX(10), toY(left(10)), 7, theme.hot, theme.pan);
    drawText(ctx2, L('frequency →', 'frekuensi →'), width2 - 6, height2 - 4, theme.ink, 'right');
    let p = PULSE_FREQUENCIES[0];
    PULSE_FREQUENCIES.forEach(f => {
      if (pulseSpectrum(f) * left(f) > pulseSpectrum(p) * left(p)) {
        p = f;
      }
    });
    setText('bq-xo', formatNumber(X0) + ' km');
    setText('bq-qo', formatNumber(Q));
    setText('bq-vo', formatNumber(V, 1) + ' km/s');
    setText('bq-1', percent(left(1)));
    setText('bq-10', percent(left(10)));
    setText('bq-p', formatNumber(p, 1) + ' Hz');
  }

  onSlide(['bq-x', 'bq-q', 'bq-v'], drawPulseLoss);
  onDraw('basics', drawPulseLoss);
}
