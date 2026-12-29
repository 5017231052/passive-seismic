// Equation 4: How much does a sensor hear?

{
  const sensorMotion = (X, d) => {
    const a = 1 - X * X;
    const b = 2 * d * X;
    const q = (X * X) / Math.max(1e-6, a * a + b * b);
    return [q * a, -q * b, Math.sqrt(q * q * (a * a + b * b))];
  };

  addEquation({
    id: 'm-sensor',
    menuName: ['Sensor response', 'Respons sensor'],
    title: ['4. How much does a sensor hear?', '4. Seberapa banyak yang didengar sensor?'],
    intro: [
      'A seismometer is a driven, damped oscillator, the same system as a car on its springs. This equation says which share of the ground motion ends up in the record.',
      'Seismometer adalah osilator teredam yang digerakkan dari luar, sama seperti mobil di atas pegasnya. Persamaan ini menyatakan bagian gerakan tanah yang masuk ke rekaman.',
    ],
    latex:
      '@R{|R|}=\\frac{@x{x}^2}{\\sqrt{(1-@x{x}^2)^2+(2@h{h}@x{x})^2}}\\qquad @x{x}=\\frac{@T0{T_0}}{@T{T}}',
    symbols: {
      R: {
        latex: '|R|',
        name: ['recorded share', 'bagian yang terekam'],
        meaning: [
          'Size of the record divided by size of the ground motion.',
          'Besar rekaman dibagi besar gerakan tanah.',
        ],
        unit: '%',
        decimals: 0,
      },
      x: {
        latex: 'x',
        name: ['period ratio', 'rasio periode'],
        meaning: [
          'Compares the period of the sensor with the period of the ground. Above 1 the sensor hears well.',
          'Membandingkan periode sensor dengan periode tanah. Di atas 1, sensor mendengar dengan baik.',
        ],
        unit: '',
        decimals: 2,
      },
      h: {
        latex: 'h',
        name: ['damping', 'redaman'],
        meaning: [
          'Friction that stops the mass from ringing. Without it the record explodes near x = 1.',
          'Gesekan yang menghentikan ayunan massa. Tanpa redaman, rekaman membesar tak terkendali di dekat x = 1.',
        ],
        unit: '',
        decimals: 2,
        slider: { min: 0.02, max: 1.5, step: 0.02, start: 0.7 },
      },
      T0: {
        latex: 'T_0',
        name: ['natural period of the sensor', 'periode alami sensor'],
        meaning: [
          'Period at which the mass swings when it is left alone. A softer spring or a heavier mass makes it longer.',
          'Periode ayunan massa ketika dibiarkan. Pegas yang lebih lunak atau massa yang lebih berat membuatnya lebih panjang.',
        ],
        unit: 's',
        decimals: 1,
        slider: { min: 1, max: 30, step: 0.5, start: 5 },
      },
      T: {
        latex: 'T',
        name: ['period of the shaking', 'periode getaran'],
        meaning: ['Period with which the ground moves.', 'Periode gerakan tanah.'],
        unit: 's',
        decimals: 1,
        slider: { min: 1, max: 20, step: 0.5, start: 8 },
      },
    },
    calculate: v => {
      v.x = v.T0 / v.T;
      v.R = (100 * square(v.x)) / Math.hypot(1 - square(v.x), 2 * v.h * v.x);
    },
    numbers: v =>
      `x=\\frac{${mathNumber(v.T0, 1)}}{${mathNumber(v.T, 1)}}=${mathNumber(v.x, 2)}\\qquad |R|=${mathNumber(v.R)}\\%`,
    goal: {
      task: [
        'Set the ground to a 15 s swell and record between 90% and 105% of it.',
        'Atur tanah pada alun 15 s dan rekam antara 90% dan 105% dari gerakannya.',
      ],
      solved: v => v.T === 15 && v.R >= 90 && v.R <= 105,
    },
    derivation: [
      {
        text: [
          'z is the position of the mass inside the frame, u the motion of the ground. The spring and the damper are the only forces.',
          'z adalah posisi massa di dalam rangka, u adalah gerakan tanah. Pegas dan peredam adalah satu-satunya gaya.',
        ],
        latex: 'm(\\ddot z+\\ddot u)=-kz-b\\dot z',
      },
      {
        text: [
          'Divide by the mass and name the constants.',
          'Bagi dengan massa, lalu beri nama konstantanya.',
        ],
        latex:
          '\\ddot z+2h\\omega_0\\dot z+\\omega_0^2z=-\\ddot u,\\qquad\\omega_0=\\frac{2\\pi}{T_0}',
      },
      {
        text: [
          'Shake with one frequency, u and z both proportional to a rotating complex number. Derivatives become multiplications.',
          'Getarkan dengan satu frekuensi, dengan u dan z sebanding dengan bilangan kompleks yang berputar. Turunan berubah menjadi perkalian.',
        ],
        latex:
          'u,z\\propto e^{i\\omega t}\\;\\Rightarrow\\; R=\\frac{z}{u}=\\frac{\\omega^2}{\\omega_0^2-\\omega^2+2ih\\omega_0\\omega}',
      },
      {
        text: [
          'Divide top and bottom by the natural frequency squared, then take the size.',
          'Bagi pembilang dan penyebut dengan kuadrat frekuensi alami, lalu ambil besarnya.',
        ],
        latex:
          'x=\\frac{\\omega}{\\omega_0}=\\frac{T_0}{T}\\;\\Rightarrow\\;|R|=\\frac{x^2}{\\sqrt{(1-x^2)^2+(2hx)^2}}',
      },
      {
        text: [
          'Two limits. Fast shaking is recorded in full, slow shaking fades with the square of the period.',
          'Dua keadaan batas. Getaran cepat terekam penuh, getaran lambat mengecil dengan kuadrat periodenya.',
        ],
        latex: 'x\\gg1:\\ |R|\\to1\\qquad x\\ll1:\\ |R|\\approx\\left(\\frac{T_0}{T}\\right)^2',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const om = (2 * Math.PI) / values.T;
      const sp = 2.2;
      const A = height * 0.07;
      const ph = Math.atan2(2 * values.h * values.x, 1 - square(values.x));
      const R = Math.min(values.R / 100, 2.2);
      const gr = s => A * Math.sin(om * s);
      const rec = s => A * R * Math.sin(om * s - ph);
      const T = time * sp;
      const u = gr(T);
      const X = width * 0.2;
      const bw = Math.min(width * 0.13, 64);
      const top = height * 0.12 - u;
      const bot = height * 0.72 - u;
      const my = height * 0.46 + (-u + clamp(rec(T), -height * 0.17, height * 0.17));
      drawBox(ctx, 0, bot, width * 0.42, height * 0.13, theme.key, 0.55);
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 4;
      ctx.strokeRect(X - bw, top, 2 * bw, bot - top);
      const sx = X - bw * 0.35;
      const dx = X + bw * 0.45;
      const s0 = top + 4;
      const s1 = my - 20;
      drawLine(
        ctx,
        Array.from({ length: 19 }, (_, i) => [
          sx + (i && i < 18 ? (i % 2 ? 9 : -9) : 0),
          s0 + ((s1 - s0) * i) / 18,
        ]),
        colors.T0,
        3,
      );
      drawLine(
        ctx,
        [
          [dx, s0],
          [dx, (s0 + s1) / 2 - 4],
        ],
        colors.h,
        3,
      );
      ctx.strokeStyle = colors.h;
      ctx.lineWidth = 3;
      ctx.strokeRect(dx - 9, (s0 + s1) / 2 - 10, 18, 20);
      drawLine(
        ctx,
        [
          [dx, (s0 + s1) / 2 + 2],
          [dx, s1],
        ],
        colors.h,
        3,
      );
      drawBox(ctx, X - bw * 0.75, my - 20, bw * 1.5, 38, theme.ink);
      drawArrow(
        ctx,
        X + bw + 14,
        bot + 10,
        X + bw + 14,
        bot + 10 + (u > 0 ? -22 : 22),
        colors.T,
        4,
      );
      const l = width * 0.46;
      const Y1 = height * 0.24;
      const Y2 = height * 0.56;
      drawText(ctx, L('ground', 'tanah'), l, 16, colors.T);
      drawText(ctx, L('record', 'rekaman'), l, height * 0.42, colors.R);
      drawLine(
        ctx,
        sampleCurve(s => Y1 - gr(T - (width - 10 - s) / 26), l, width - 10),
        colors.T,
        2.4,
      );
      drawLine(
        ctx,
        sampleCurve(
          s => Y2 - clamp(rec(T - (width - 10 - s) / 26), -height * 0.14, height * 0.14),
          l,
          width - 10,
        ),
        colors.R,
        3,
      );
      const y = height * 0.86;
      const k = (width - l - 14) / 30;
      drawBox(ctx, l, y - 10, values.T0 * k, 9, colors.T0);
      drawBox(ctx, l, y + 3, values.T * k, 9, colors.T);
      return {
        R: [width - 10 - 20, Y2 - clamp(rec(T - 20 / 26), -height * 0.14, height * 0.14)],
        x: [l + Math.max(values.T0, values.T) * k + 6, y + 1],
        h: [dx + 9, (s0 + s1) / 2],
        T0: [sx, (s0 + s1) / 2],
        T: [X + bw + 14, bot + 4],
      };
    },
    growth: {
      stages: [
        {
          latex: '@2{x}=\\frac{@4{T_0}}{@5{T}}',
          text: [
            'Hang a weight on a rubber band. Left alone, it bounces with its own period T₀. Now move your hand up and down with the period T. What the weight does depends only on how the two rhythms compare, so divide one by the other and call the ratio x.',
            'Gantung beban pada karet. Jika dibiarkan, beban memantul dengan periodenya sendiri, T₀. Sekarang gerakkan tangan Anda naik turun dengan periode T. Gerak beban hanya bergantung pada perbandingan kedua irama itu, jadi bagi salah satunya dengan yang lain dan sebut hasilnya x.',
          ],
          slider: {
            name: ['period of the shaking', 'periode guncangan'],
            min: 1,
            max: 8,
            step: 0.5,
            start: 4,
            decimals: 1,
            unit: 's',
          },
          numbers: k =>
            `x=\\frac{${mathNumber(2.0, 1)}}{${mathNumber(k, 1)}}=${mathNumber(2 / k, 2)}`,
        },
        {
          latex:
            '@1{|R|}\\approx 1\\;\\;(@2{x}\\gg1)\\qquad@1{|R|}\\approx@2{x}^2\\;\\;(@2{x}\\ll1)',
          text: [
            'Shake fast and the weight stands still while the rubber band stretches by the full motion of your hand. A recorder that reads the stretch writes down everything. Shake slowly and the weight simply rides along. The band hardly stretches, and the record is almost empty. R is the share that is recorded.',
            'Goyangkan dengan cepat dan beban akan diam, sementara karetnya meregang sebesar seluruh gerak tangan. Alat yang membaca regangan itu mencatat semuanya. Goyangkan perlahan dan beban hanya ikut bergerak. Karetnya hampir tidak meregang dan rekamannya hampir kosong. R adalah bagian yang terekam.',
          ],
          slider: {
            name: ['period ratio', 'rasio periode'],
            min: 0.25,
            max: 4,
            step: 0.05,
            start: 3,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `x=${mathNumber(k, 2)}\\qquad|R|=${mathNumber(sensorMotion(k, 0.7)[2] * 100)}\\%`,
        },
        {
          latex: '@1{|R|}=\\frac{@2{x}^2}{@+{|1-@2{x}^2|}}',
          text: [
            'One fraction holds both cases. For small x the bottom is about 1 and x² is left. For large x the top and bottom are almost equal and give 1. But try x = 1: the bottom is zero. That is a child on a swing that you push in its own rhythm, higher every time.',
            'Satu pecahan memuat kedua keadaan itu. Untuk x kecil, penyebutnya sekitar 1 dan tersisa x². Untuk x besar, pembilang dan penyebut hampir sama dan hasilnya 1. Namun, coba x = 1: penyebutnya nol. Ini seperti anak di ayunan yang didorong mengikuti iramanya, makin lama makin tinggi.',
          ],
          slider: {
            name: ['period ratio', 'rasio periode'],
            min: 0.25,
            max: 3,
            step: 0.05,
            start: 1.2,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `|R|=\\frac{${mathNumber(k * k, 2)}}{${mathNumber(Math.abs(1 - k * k), 2)}}=${Math.abs(k - 1) < 0.01 ? '\\infty' : mathNumber(((k * k) / Math.abs(1 - k * k)) * 100) + '\\%'}`,
        },
        {
          latex: '@1{|R|}=\\frac{@2{x}^2}{\\sqrt{(1-@2{x}^2)^2@+{+(2@3{h}@2{x})^2}}}',
          text: [
            'A real sensor needs a brake, like the shock absorber of a car. Its force follows the speed, and speed runs a quarter of a swing ahead of position. Two pushes that are a quarter apart combine like the short sides of a right triangle, so Pythagoras brings the squares and the root. Here x is 1: the brake alone keeps the record finite.',
            'Sensor yang nyata memerlukan rem, seperti peredam kejut mobil. Gayanya mengikuti kecepatan, dan kecepatan mendahului posisi seperempat ayunan. Dua dorongan yang berselisih seperempat ayunan bergabung seperti sisi siku-siku segitiga, sehingga Pythagoras menghasilkan kuadrat dan akar. Di sini x bernilai 1: hanya rem yang menjaga rekaman tetap terbatas.',
          ],
          slider: {
            name: ['damping', 'redaman'],
            min: 0.1,
            max: 1.5,
            step: 0.05,
            start: 0.7,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `|R|=\\frac{1}{\\sqrt{0+(2\\cdot${mathNumber(k, 2)})^2}}=${mathNumber(50 / k)}\\%`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors, reveal) {
        const X = stage === 0 ? 2 / value : stage === 3 ? 1 : value;
        const D = stage === 0 ? 0.25 : stage === 1 ? 0.7 : stage === 2 ? 0.03 : value;
        const T = stage ? clamp(2 / X, 0.55, 8) : value;
        const f = (TAU * time) / T;
        const [a, b, R] = sensorMotion(X, D);
        const H = 15;
        const u = H * cos(f);
        const z = clamp(H * (a * cos(f) - b * sin(f)), -62, 70);
        const m = width * 0.2;
        const y = height * 0.14 + u;
        const Y = height * 0.55 + u + z;
        drawBox(ctx, m - 44, y - 7, 88, 14, colors[5]);
        ctx.beginPath();
        ctx.arc(m - 44, y, 11, 0, TAU);
        ctx.fillStyle = colors[5];
        ctx.fill();
        drawZigzag(ctx, m, y + 7, m, Y - 20, colors[4], 10, 12);
        if (stage === 3) {
          withAlpha(ctx, reveal(3), () => {
            drawLine(
              ctx,
              [
                [m + 28, y + 7],
                [m + 28, (y + Y) / 2 - 8],
              ],
              colors[3],
              3,
            );
            ctx.strokeStyle = colors[3];
            ctx.lineWidth = 3;
            ctx.strokeRect(m + 18, (y + Y) / 2 - 8, 20, 24);
            drawLine(
              ctx,
              [
                [m + 28, (y + Y) / 2 + 6],
                [m + 28, Y - 20],
              ],
              colors[3],
              3,
            );
          });
        }
        drawBox(ctx, m - 34, Y - 20, 68, 34, theme.ink);
        const l = width * 0.46;
        const W = width - l - 16;
        const by = height * 0.82;
        if (!stage) {
          const q = W / 8;
          drawBox(ctx, l, height * 0.3, 2 * q, 16, colors[4]);
          drawBox(ctx, l, height * 0.3 + 30, value * q, 16, colors[5]);
          drawText(
            ctx,
            'T₀ = 2.0 s'.replace('2.0', formatNumber(2, 1)),
            l,
            height * 0.3 - 10,
            colors[4],
          );
          drawText(ctx, 'T = ' + formatNumber(value, 1) + ' s', l, height * 0.3 + 66, colors[5]);
          const P = sampleCurve(s => height * 0.72 - 22 * cos(f - (s * TAU) / T), 0, 8, 160).map(
            ([s, q2]) => [l + s * q, q2],
          );
          drawLine(ctx, P, colors[5], 2);
          drawLine(
            ctx,
            sampleCurve(s => s, 0, 8, 160).map(([s]) => [
              l + s * q,
              height * 0.72 -
                ((clamp(
                  H * ((1 + a) * cos(f - (s * TAU) / T) - b * sin(f - (s * TAU) / T)),
                  -60,
                  60,
                ) *
                  22) /
                  H) *
                  0.6,
            ]),
            theme.ink,
            2,
          );
          return {
            2: [l + Math.min(2, value) * q, height * 0.3 + 23],
            4: [m, (y + Y) / 2],
            5: [m - 44, y],
          };
        }
        const gx = v => l + (W * Math.log(v / 0.2)) / Math.log(20);
        const gy = v => by - (Math.min(v, 2.6) * (by - height * 0.12)) / 2.6;
        drawLine(
          ctx,
          [
            [l, height * 0.08],
            [l, by],
            [l + W, by],
          ],
          theme.soft,
          1.5,
        );
        drawDashed(
          ctx,
          [
            [l, gy(1)],
            [l + W, gy(1)],
          ],
          theme.soft,
          1.5,
        );
        drawText(ctx, '100%', l + 6, gy(1) - 6, theme.soft);
        drawText(ctx, 'x = 1', gx(1), by + 20, theme.soft, 'center');
        drawLine(
          ctx,
          sampleCurve(s => gy(sensorMotion(0.2 * 20 ** s, D)[2]), 0, 1, 200).map(([s, q]) => [
            l + W * s,
            q,
          ]),
          theme.ink,
          2.5,
        );
        const e = [gx(X), gy(R)];
        drawDashed(ctx, [[e[0], by], e], colors[2], 2);
        drawDot(ctx, ...e, 7, colors[1], theme.pan);
        return { 1: e, 2: [e[0], by], ...(stage === 3 ? { 3: [m + 28, (y + Y) / 2 + 4] } : {}) };
      },
    },
  });
}
