// Equation 11: How do you time one period?

{
  const noiseSpectrumAt = o =>
    0.25 +
    0.55 * exp(-(((o - 2.2) / 0.9) ** 2)) +
    0.75 * exp(-(((o - 4.6) / 1.1) ** 2)) +
    0.5 * exp(-(((o - 7.4) / 1) ** 2));

  addEquation({
    id: 'm-ftan',
    menuName: ['Gaussian filter', 'Filter Gaussian'],
    title: ['11. How do you time one period?', '11. Bagaimana mengukur waktu satu periode?'],
    intro: [
      'Long and short periods arrive at different times and overlap in the record. A bell-shaped filter keeps one narrow band, and the peak of what is left gives its arrival.',
      'Periode panjang dan pendek tiba pada waktu berbeda dan bertumpuk di dalam rekaman. Filter berbentuk lonceng menyisakan satu pita sempit, dan puncak dari yang tersisa menunjukkan waktu tibanya.',
    ],
    latex:
      '@G{G(\\omega)}=\\exp\\!\\left[-@a{\\alpha}\\left(\\frac{\\omega-@w{\\omega_0}}{@w{\\omega_0}}\\right)^{\\!2}\\right]\\qquad @U{U}=\\frac{@r{r}}{@u{\\tau}}',
    symbols: {
      G: {
        latex: 'G(\\omega)',
        name: ['the filter', 'filter'],
        meaning: [
          'A bell over the spectrum. It passes what lies under it and removes the rest.',
          'Lonceng di atas spektrum. Yang berada di bawahnya diloloskan, sisanya dihilangkan.',
        ],
        unit: '',
        decimals: 0,
      },
      a: {
        latex: '\\alpha',
        name: ['sharpness of the filter', 'ketajaman filter'],
        meaning: [
          'A large value makes the bell narrow, but the wave packet long.',
          'Nilai besar membuat lonceng menyempit, tetapi paket gelombang memanjang.',
        ],
        unit: '',
        decimals: 0,
        slider: { min: 3, max: 100, step: 1, start: 20 },
      },
      w: {
        latex: '\\omega_0',
        name: ['centre of the filter', 'pusat filter'],
        meaning: [
          'The frequency you listen to. The slider sets it through its period.',
          'Frekuensi yang sedang diamati. Penggeser mengaturnya melalui periodenya.',
        ],
        unit: 'rad/s',
        decimals: 2,
        slider: { min: 2, max: 12, step: 0.25, start: 4, moves: 'T' },
      },
      U: {
        latex: 'U',
        name: ['group velocity', 'kecepatan grup'],
        meaning: [
          'Speed of the wave packet, and so of the energy.',
          'Kecepatan paket gelombang, yaitu kecepatan energinya.',
        ],
        unit: 'km/s',
        decimals: 2,
      },
      r: {
        latex: 'r',
        name: ['distance between the stations', 'jarak antarstasiun'],
        meaning: [
          'More distance spreads the periods further apart.',
          'Jarak yang lebih jauh memisahkan setiap periode lebih lebar.',
        ],
        unit: 'km',
        decimals: 0,
        slider: { min: 15, max: 60, step: 1, start: 40 },
      },
      u: {
        latex: '\\tau',
        name: ['time of the peak', 'waktu puncak'],
        meaning: [
          'When the envelope of the filtered record is highest.',
          'Saat selubung rekaman yang sudah disaring mencapai nilai tertinggi.',
        ],
        unit: 's',
        decimals: 1,
      },
    },
    calculate: v => {
      v.w = (2 * Math.PI) / v.T;
      v.U = 1.6 + 0.16 * v.T;
      v.u = v.r / v.U;
    },
    withValue: ['a', 'w', 'U', 'r', 'u'],
    numbers: v =>
      `T=${mathNumber(v.T, 2)}${unit('s')}\\qquad U=\\frac{${mathNumber(v.r)}}{${mathNumber(v.u, 1)}}=${mathNumber(v.U, 2)}${unit('km/s')}`,
    goal: {
      task: [
        'Find the period whose energy travels at 3.0 km/s.',
        'Temukan periode yang energinya merambat dengan 3,0 km/s.',
      ],
      solved: v => Math.abs(v.U - 3) < 0.021,
    },
    derivation: [
      {
        text: [
          'A record is a sum of waves. Each frequency carries its own phase after the distance r.',
          'Rekaman adalah jumlah banyak gelombang. Setiap frekuensi memiliki fasenya sendiri setelah jarak r.',
        ],
        latex: 's(t)=\\int G(\\omega)\\,A(\\omega)\\,e^{i(\\omega t-k(\\omega)r)}\\,d\\omega',
      },
      {
        text: [
          'The waves add up where neighbouring frequencies agree, so where the phase does not change with ω.',
          'Gelombang saling menguatkan ketika frekuensi yang bersebelahan memiliki fase yang sama, yaitu ketika fase tidak berubah terhadap ω.',
        ],
        latex:
          '\\frac{d}{d\\omega}\\bigl(\\omega t-k r\\bigr)=0\\;\\Rightarrow\\;t=r\\,\\frac{dk}{d\\omega}',
      },
      {
        text: [
          'That time belongs to the group velocity, not to the speed c of a single crest.',
          'Waktu itu milik kecepatan grup, bukan kecepatan c dari satu puncak.',
        ],
        latex: 'U=\\frac{d\\omega}{dk}=c+k\\,\\frac{dc}{dk}',
      },
      {
        text: [
          'The price of a narrow band is a long packet. The product of both widths is fixed.',
          'Pita yang sempit menghasilkan paket yang panjang. Hasil kali kedua lebarnya selalu tetap.',
        ],
        latex:
          '\\sigma_\\omega=\\frac{\\omega_0}{\\sqrt{2\\alpha}},\\quad\\sigma_t=\\frac{\\sqrt{2\\alpha}}{\\omega_0}\\;\\Rightarrow\\;\\sigma_\\omega\\,\\sigma_t=1',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const toX = o => 16 + ((width - 32) * o) / 4;
      const a = height * 0.4;
      const H = height * 0.32;
      const G = o => Math.exp(-values.a * square((o - values.w) / values.w));
      const S = o => 0.9 * Math.exp(-square((o - 1.1) / 0.95)) * (0.8 + 0.2 * Math.sin(o * 17));
      const P = sampleCurve(o => o, 0.02, 4, 200).map(([o]) => o);
      fillUnder(
        ctx,
        P.map(o => [toX(o), a - H * S(o)]),
        a,
        theme.soft,
        0.28,
      );
      fillUnder(
        ctx,
        P.map(o => [toX(o), a - H * S(o) * G(o)]),
        a,
        colors.G,
        0.7,
      );
      drawLine(
        ctx,
        P.map(o => [toX(o), a - H * G(o)]),
        colors.G,
        3,
      );
      drawLine(
        ctx,
        [
          [16, a],
          [width - 16, a],
        ],
        theme.soft,
        1.5,
      );
      drawText(ctx, 'ω →', width - 16, a + 18, theme.soft, 'right');
      drawDashed(
        ctx,
        [
          [toX(values.w), a],
          [toX(values.w), a - H],
        ],
        colors.w,
        2,
      );
      drawDot(ctx, toX(values.w), a, 6, colors.w, theme.pan);
      const g = values.w / Math.sqrt(2 * values.a);
      const gx = toX(Math.min(3.95, values.w + g * 0.84));
      drawSpan(ctx, Math.max(16, toX(values.w - g * 0.84)), gx, a - H * 0.7, colors.a);
      const Z = s => 16 + ((width - 32) * s) / 34;
      const b = height * 0.76;
      const B = height * 0.17;
      const st = Math.sqrt(2 * values.a) / values.w;
      const E = s => Math.exp(-square((s - values.u) / st) / 2);
      drawLine(
        ctx,
        sampleCurve(s => s, 0, 34, 420).map(([s]) => [
          Z(s),
          b - B * E(s) * Math.cos(values.w * (s - values.u * 1.12)),
        ]),
        theme.ink,
        2,
      );
      drawLine(
        ctx,
        sampleCurve(s => s, 0, 34, 120).map(([s]) => [Z(s), b - B * E(s)]),
        colors.u,
        2,
      );
      drawLine(
        ctx,
        [
          [Z(values.u), b - B],
          [Z(values.u), height * 0.95],
        ],
        colors.u,
        3,
      );
      const y = height * 0.95;
      drawLine(
        ctx,
        [
          [16, y],
          [width - 16, y],
        ],
        theme.line,
        2,
      );
      drawTriangle(ctx, 16, y - 8, 8, theme.ink);
      const e = 16 + ((width - 32) * values.r) / 60;
      const q = (time * 0.35) % 1;
      drawTriangle(ctx, e - 4, y - 8, 8, theme.ink);
      drawSpan(ctx, 16, e - 4, y, colors.r);
      drawDot(ctx, 16 + (e - 20) * q, y, 7, colors.U, theme.pan);
      return {
        G: [
          toX(values.w) - (toX(values.w) - toX(Math.max(0.02, values.w - g * 0.5))),
          a - H * 0.88,
        ],
        a: [gx, a - H * 0.7],
        w: [toX(values.w), a],
        U: [16 + (e - 20) * q, y - 6],
        r: [(16 + e) / 2, y],
        u: [Z(values.u), b - B],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{G(\\omega)}=\\begin{cases}1\\\\0\\end{cases}',
          text: [
            'Tune a radio. Hundreds of stations arrive at once, and the tuner lets one narrow band through and blocks the rest. A filter G does this with numbers: multiply by 1 inside the band and by 0 outside. Records need it because every period travels at its own speed.',
            'Cari siaran radio. Ratusan stasiun tiba bersamaan, dan penalanya meloloskan satu pita sempit serta menahan yang lain. Filter G melakukan hal ini dengan angka: kalikan dengan 1 di dalam pita dan dengan 0 di luar pita. Rekaman memerlukannya karena setiap periode merambat dengan kecepatan sendiri.',
          ],
          slider: {
            name: ['centre of the filter', 'pusat filter'],
            min: 1.5,
            max: 8.5,
            step: 0.1,
            start: 4.6,
            decimals: 1,
            unit: 'rad/s',
          },
        },
        {
          latex: '@1{G(\\omega)}=@+{e^{-(\\omega-@3{\\omega_0})^2}}',
          text: [
            'A box has a price. Its sharp edges make the filtered signal ring on, as in the lower trace, and you cannot tell when the wave arrived. Round the edges off. The bell {e} to the minus square is 1 at the centre ω₀, falls smoothly on both sides and leaves one clean packet.',
            'Filter kotak memiliki kerugian. Tepinya yang tajam membuat sinyal hasil filter terus berdering, seperti pada jejak bawah, sehingga waktu tiba gelombang tidak jelas. Haluskan tepinya. Lonceng {e} pangkat minus kuadrat bernilai 1 di pusat ω₀, turun halus di kedua sisi, dan menyisakan satu paket yang bersih.',
          ],
          slider: {
            name: ['centre of the filter', 'pusat filter'],
            min: 1.5,
            max: 8.5,
            step: 0.1,
            start: 4.6,
            decimals: 1,
            unit: 'rad/s',
          },
        },
        {
          latex:
            '@1{G(\\omega)}=\\exp\\!\\left[-@+{@2{\\alpha}}\\left(\\frac{\\omega-@3{\\omega_0}}{@+{@3{\\omega_0}}}\\right)^2\\right]',
          text: [
            'Two repairs. First, 1 rad/s is wide for a slow wave and narrow for a fast one, so measure the width as a share of ω₀, like a percentage. Second, add a knob α for the sharpness. Turn it up: the bell gets narrower, but the packet below gets longer. You cannot have both sharp.',
            'Dua perbaikan. Pertama, 1 rad/s terlalu lebar untuk gelombang lambat dan sempit untuk gelombang cepat, jadi ukur lebarnya sebagai bagian dari ω₀, seperti persentase. Kedua, tambahkan tombol α untuk ketajaman. Naikkan nilainya: loncengnya menyempit, tetapi paket di bawahnya memanjang. Keduanya tidak dapat tajam sekaligus.',
          ],
          slider: {
            name: ['sharpness of the filter', 'ketajaman filter'],
            min: 4,
            max: 90,
            step: 2,
            start: 20,
            decimals: 0,
            unit: '',
          },
        },
        {
          latex:
            'G(\\omega)=\\exp\\!\\left[-\\alpha\\left(\\frac{\\omega-\\omega_0}{\\omega_0}\\right)^2\\right]\\qquad@+{@4{U}=\\frac{@5{r}}{@6{\\tau}}}',
          text: [
            'Now time the packet. It is a crowd of waves that move together, so take the moment when the crowd is thickest: the top of the envelope, at the time τ. The distance r between the stations is known. Distance over time gives the speed of the crowd, the group velocity U. Repeat this for each ω₀ and you have a dispersion curve.',
            'Sekarang ukur waktu paketnya. Paket itu kumpulan gelombang yang bergerak bersama, jadi ambil saat kumpulannya paling padat: puncak selubungnya, pada waktu τ. Jarak r antarstasiun sudah diketahui. Jarak dibagi waktu memberikan kecepatan kumpulan itu, yaitu kecepatan grup U. Ulangi untuk setiap ω₀ dan Anda mendapat kurva dispersi.',
          ],
          slider: {
            name: ['time of the peak', 'waktu puncak'],
            min: 10,
            max: 25,
            step: 0.5,
            start: 16,
            decimals: 1,
            unit: 's',
          },
          numbers: k => `U=\\frac{40}{${mathNumber(k, 1)}}=${mathNumber(40 / k, 2)}${unit('km/s')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors, reveal) {
        const a = 20;
        const W = width - 40;
        if (stage === 3) {
          const g = height * 0.3;
          const n = (time * 5) % (value + 5);
          const toX = s => a + 20 + (W - 40) * s;
          const f = n / value;
          const env = s => exp(-(((s - f) / 0.09) ** 2));
          const y = height * 0.78;
          const T = s => a + (W * s) / 30;
          drawLine(
            ctx,
            [
              [a, g + 34],
              [width - a, g + 34],
            ],
            theme.ink,
            2,
          );
          drawTriangle(ctx, toX(0), g + 22, 11, theme.ink);
          drawTriangle(
            ctx,
            toX(1),
            g + 22 + (Math.abs(f - 1) < 0.12 ? 3 * sin(time * 24) : 0),
            11,
            theme.ink,
          );
          const P = sampleCurve(s => s, -0.04, 1.04, 300);
          drawLine(
            ctx,
            P.map(([s]) => [toX(s), g - env(s) * 46 * cos((s * 40 - n * 3.4) * 3)]),
            theme.ink,
            1.8,
          );
          drawLine(
            ctx,
            P.map(([s]) => [toX(s), g - env(s) * 46]),
            colors[4],
            2.5,
          );
          drawSpan(ctx, toX(0), toX(1), g + 54, colors[5]);
          drawLine(
            ctx,
            [
              [a, y + 20],
              [width - a, y + 20],
            ],
            theme.soft,
            1.5,
          );
          const e = s => exp(-(((s - value) / 2.4) ** 2));
          const Q = sampleCurve(s => s, 0, Math.min(30, n), 240);
          drawLine(
            ctx,
            Q.map(([s]) => [T(s), y - e(s) * 32 * cos((s - value) * 5)]),
            theme.ink,
            1.8,
          );
          drawLine(
            ctx,
            Q.map(([s]) => [T(s), y - e(s) * 32]),
            colors[6],
            2.5,
          );
          for (let s = 0; s <= 30; s += 10) {
            drawText(
              ctx,
              formatNumber(s) + (s === 30 ? ' s' : ''),
              T(s),
              height - 4,
              theme.soft,
              s ? (s === 30 ? 'right' : 'center') : 'left',
            );
          }
          drawLine(
            ctx,
            [
              [T(value), y - 32],
              [T(value), y + 26],
            ],
            n > value ? colors[6] : theme.line,
            3,
          );
          return { 4: [toX(clamp(f, 0, 1)), g - 46], 5: [toX(0.5), g + 54], 6: [T(value), y + 20] };
        }
        const w0 = stage === 2 ? 4.6 : value;
        const al2 = stage === 2 ? value : 0;
        const q = stage === 1 ? reveal(1) : 1;
        const B = o => +(Math.abs(o - w0) < 0.8);
        const G = o =>
          stage === 0
            ? B(o)
            : stage === 1
              ? B(o) * (1 - q) + q * exp(-((o - w0) ** 2) * 1.3)
              : exp(-al2 * ((o - w0) / w0) ** 2);
        const toX = o => a + (W * o) / 10;
        const g = height * 0.44;
        const H = height * 0.36;
        fillUnder(
          ctx,
          sampleCurve(o => g - noiseSpectrumAt(o) * H, 0, 10, 150).map(([o, y]) => [toX(o), y]),
          g,
          theme.soft,
          0.35,
        );
        fillUnder(
          ctx,
          sampleCurve(o => g - noiseSpectrumAt(o) * G(o) * H, 0, 10, 300).map(([o, y]) => [
            toX(o),
            y,
          ]),
          g,
          colors[1],
          0.6,
        );
        drawLine(
          ctx,
          sampleCurve(o => g - G(o) * H * 1.08, 0, 10, 400).map(([o, y]) => [toX(o), y]),
          colors[1],
          2.8,
        );
        drawLine(
          ctx,
          [
            [a, g],
            [width - a, g],
          ],
          theme.ink,
          2,
        );
        drawDot(ctx, toX(w0), g, 7, colors[3], theme.pan);
        drawText(ctx, 'ω →', width - a, g + 20, theme.soft, 'right');
        const y = height * 0.78;
        const sb = s => {
          const z = 0.8 * s;
          return Math.abs(z) < 1e-3 ? 1 : sin(z) / z;
        };
        const ev = s =>
          stage === 0
            ? sb(s)
            : stage === 1
              ? sb(s) * (1 - q) + q * exp((-s * s) / 5.2)
              : exp(-((w0 * s) ** 2) / 4 / al2);
        const Z = s => width / 2 + (W * s) / 24;
        drawLine(
          ctx,
          sampleCurve(s => y - ev(s) * height * 0.15 * cos(w0 * s - time * 0), -12, 12, 500).map(
            ([s, v]) => [Z(s), v],
          ),
          theme.ink,
          1.8,
        );
        drawLine(
          ctx,
          sampleCurve(s => y - Math.abs(ev(s)) * height * 0.15, -12, 12, 200).map(([s, v]) => [
            Z(s),
            v,
          ]),
          colors[6],
          2,
        );
        const hw = stage === 2 ? w0 * Math.sqrt(Math.LN2 / al2) : 0.8;
        const l = toX(w0 - hw);
        const r = toX(w0 + hw);
        const yy = g - H * 0.54;
        if (stage === 2) {
          drawSpan(ctx, l, Math.min(r, width - a), yy, colors[2]);
        }
        return {
          1: [
            toX(w0 - hw * (stage === 0 ? 0.5 : 0.6)),
            g - H * 1.08 * G(w0 - hw * (stage === 0 ? 0.5 : 0.6)),
          ],
          ...(stage ? { 3: [toX(w0), g] } : {}),
          ...(stage === 2 ? { 2: [Math.min(r, width - a), yy] } : {}),
        };
      },
    },
  });
}
