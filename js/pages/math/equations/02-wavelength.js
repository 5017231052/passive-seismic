// Equation 2: How long is a wave?

{
  const drawDuck = (ctx, a, b, c) => {
    ctx.beginPath();
    ctx.ellipse(a, b - 7, 17, 9, 0, 0, TAU);
    ctx.fillStyle = c;
    ctx.fill();
    drawDot(ctx, a + 13, b - 19, 7, c);
    drawTriangle(ctx, a + 23, b - 18, 4, c);
    drawDot(ctx, a + 15, b - 21, 1.6, theme.bg);
  };

  addEquation({
    id: 'm-wave',
    menuName: ['Wavelength', 'Panjang gelombang'],
    title: ['2. How long is a wave?', '2. Berapa panjang sebuah gelombang?'],
    intro: [
      'Period belongs to one place on the ground. Wavelength belongs to one moment in time. Speed is the bridge between the two, and depth in surface-wave work is measured in wavelengths.',
      'Periode diukur di satu tempat. Panjang gelombang diukur pada satu saat. Kecepatan menghubungkan keduanya, dan kedalaman pada analisis gelombang permukaan diukur dengan panjang gelombang.',
    ],
    latex: '@f{f}=\\frac{1}{@T{T}}\\qquad @L{\\lambda}=@v{v}\\,@T{T}=\\frac{@v{v}}{@f{f}}',
    symbols: {
      f: {
        latex: 'f',
        name: ['frequency', 'frekuensi'],
        meaning: [
          'Number of full waves that pass one point every second.',
          'Banyak gelombang penuh yang melewati satu titik setiap detik.',
        ],
        unit: 'Hz',
        decimals: 2,
      },
      T: {
        latex: 'T',
        name: ['period', 'periode'],
        meaning: [
          'Seconds that one point needs for a full up and down.',
          'Waktu yang diperlukan satu titik untuk satu gerakan naik turun penuh.',
        ],
        unit: 's',
        decimals: 1,
        slider: { min: 1, max: 10, step: 0.5, start: 4 },
      },
      L: {
        latex: '\\lambda',
        name: ['wavelength', 'panjang gelombang'],
        meaning: [
          'Distance between two crests, seen in a single photograph.',
          'Jarak antara dua puncak yang terlihat dalam satu foto.',
        ],
        unit: 'km',
        decimals: 1,
      },
      v: {
        latex: 'v',
        name: ['wave speed', 'kecepatan gelombang'],
        meaning: [
          'How fast one crest runs to the right.',
          'Kecepatan satu puncak bergerak ke kanan.',
        ],
        unit: 'km/s',
        decimals: 1,
        slider: { min: 1, max: 6, step: 0.5, start: 3 },
      },
    },
    calculate: v => {
      v.f = 1 / v.T;
      v.L = v.v * v.T;
    },
    numbers: v =>
      `\\lambda=${mathNumber(v.v, 1)}\\times ${mathNumber(v.T, 1)}=${mathNumber(v.L, 1)}${unit('km')}`,
    goal: {
      task: ['Build a wave that is 20 km long.', 'Buat gelombang sepanjang 20 km.'],
      solved: v => Math.abs(v.L - 20) < 0.05,
    },
    derivation: [
      {
        text: [
          'Write the wave as a sine of place and time. It repeats after one wavelength and after one period.',
          'Tuliskan gelombang sebagai sinus dari tempat dan waktu. Bentuknya berulang setelah satu panjang gelombang dan setelah satu periode.',
        ],
        latex:
          'u(x,t)=A\\sin\\!\\left[2\\pi\\left(\\frac{x}{\\lambda}-\\frac{t}{T}\\right)\\right]',
      },
      {
        text: [
          'Follow one crest. On it the bracket, called the phase, stays constant.',
          'Ikuti satu puncak. Pada puncak itu nilai di dalam kurung, yang disebut fase, selalu tetap.',
        ],
        latex: '\\frac{x}{\\lambda}-\\frac{t}{T}=C',
      },
      {
        text: [
          'Differentiate with respect to time to get the speed of the crest.',
          'Turunkan terhadap waktu untuk mendapatkan kecepatan puncak.',
        ],
        latex: 'v=\\frac{dx}{dt}=\\frac{\\lambda}{T}=\\lambda f',
      },
      {
        text: [
          'Textbooks shorten this with the wavenumber k and the angular frequency ω.',
          'Buku teks menyingkatnya dengan bilangan gelombang k dan frekuensi sudut ω.',
        ],
        latex:
          'k=\\frac{2\\pi}{\\lambda},\\quad\\omega=\\frac{2\\pi}{T},\\quad v=\\frac{\\omega}{k}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const s = width / 40;
      const y0 = height * 0.36;
      const A = height * 0.17;
      const tt = time * 1.4;
      const u = (X, q) => A * Math.sin(2 * Math.PI * (X / s / values.L - q / values.T));
      const W = sampleCurve(X => y0 - u(X, tt), 0, width);
      fillUnder(ctx, W, height * 0.62, theme.key, 0.35);
      drawLine(ctx, W, theme.ink, 2.5);
      let k = ((0.25 + tt / values.T) % 1) * values.L * s;
      while (k < width * 0.12) {
        k += values.L * s;
      }
      const k2 = k + values.L * s < width - 8 ? k + values.L * s : k - values.L * s;
      const a = Math.max(4, Math.min(k, k2));
      const b = Math.min(width - 4, Math.max(k, k2));
      drawSpan(ctx, a, b, y0 - A - 14, colors.L);
      drawArrow(ctx, k, y0 - A, k + Math.min(60, values.v * 11), y0 - A, colors.v, 4);
      drawDot(ctx, k, y0 - A, 6, colors.v, theme.pan);
      const px = width * 0.07;
      const py = y0 - u(px, tt);
      drawLine(
        ctx,
        [
          [px, y0 - A],
          [px, y0 + A],
        ],
        colors.T,
        2,
      );
      drawDot(ctx, px, py, 8, colors.T, theme.pan);
      const y1 = height * 0.82;
      const toX = q => width - 20 - (q * (width - 60)) / 20;
      drawLine(
        ctx,
        sampleCurve(q => 0, 0, 1, 1).map((_, i) => [i ? width - 20 : 40, y1]),
        theme.line,
        1.5,
      );
      drawLine(
        ctx,
        sampleCurve(q => q, 0, 20).map(([q]) => [toX(q), y1 - u(px, tt - q) * 0.6]),
        colors.T,
        2,
      );
      for (
        let q = ((((tt / values.T - 0.25 - px / s / values.L) % 1) + 1) % 1) * values.T;
        q < 20;
        q += values.T
      ) {
        drawDot(ctx, toX(q), y1 - A * 0.6, 4.5, colors.f, theme.pan);
      }
      return {
        f: [
          toX(((((tt / values.T - 0.25 - px / s / values.L) % 1) + 1) % 1) * values.T),
          y1 - A * 0.6,
        ],
        T: [px, py],
        L: [(a + b) / 2, y0 - A - 14],
        v: [k + Math.min(60, values.v * 11), y0 - A],
      };
    },
    growth: {
      stages: [
        {
          latex: '@2{T}=\\frac{@5{t}}{@6{n}}',
          text: [
            'Watch a duck on the water. Count how often it goes up and down in 12 seconds and share the time equally between the swings. The result T is the period, the time for one full swing. You need nothing but a watch and one place.',
            'Amati bebek di atas air. Hitung berapa kali ia naik turun dalam 12 detik, lalu bagi waktunya sama rata untuk setiap ayunan. Hasilnya, T, adalah periode, yaitu waktu untuk satu ayunan penuh. Anda hanya memerlukan jam dan satu tempat.',
          ],
          slider: {
            name: ['swings in 12 seconds', 'ayunan dalam 12 detik'],
            min: 2,
            max: 6,
            step: 1,
            start: 3,
            decimals: 0,
            unit: '',
          },
          numbers: k => `T=\\frac{12}{${k}}=${mathNumber(12 / k, 1)}${unit('s')}`,
        },
        {
          latex: '@+{@1{f}=\\frac{1}{@2{T}}}',
          text: [
            'Turn the question round: how many swings fit into one second? If one swing takes T seconds, one second holds 1/T of them. That is the frequency f. Period and frequency are the same fact seen from two sides.',
            'Balik pertanyaannya: berapa ayunan yang muat dalam satu detik? Jika satu ayunan membutuhkan T detik, satu detik memuat 1/T ayunan. Itulah frekuensi f. Periode dan frekuensi adalah fakta yang sama dari dua sisi.',
          ],
          slider: {
            name: PERIOD_NAME,
            min: 2,
            max: 6,
            step: 0.5,
            start: 4,
            decimals: 1,
            unit: 's',
          },
          numbers: k => `f=\\frac{1}{${mathNumber(k, 1)}}=${mathNumber(1 / k, 2)}${unit('Hz')}`,
        },
        {
          latex: '@3{d}=@4{v}\\,@2{t}',
          text: [
            'The duck stays in place, but the crest does not. Follow one crest like a surfer. With the speed v it covers the distance v times t. This is the first equation of this page, solved for the distance.',
            'Bebeknya tetap di tempat, tetapi puncak gelombangnya berjalan. Ikuti satu puncak seperti peselancar. Dengan kecepatan v, puncak itu menempuh jarak v kali t. Ini persamaan pertama di halaman ini yang disusun untuk mencari jarak.',
          ],
          slider: {
            name: ['time', 'waktu'],
            min: 1,
            max: 8,
            step: 0.5,
            start: 3,
            decimals: 1,
            unit: 's',
          },
          numbers: k =>
            `d=${mathNumber(3.0, 1)}\\times${mathNumber(k, 1)}=${mathNumber(3 * k, 1)}${unit('m')}`,
        },
        {
          latex: '@+{@3{\\lambda}}=@4{v}\\,@+{@2{T}}',
          text: [
            'Stop the surfer after exactly one period. The duck has just risen again, so the next crest is above it. The first crest now stands where the crest before it stood. The distance it covered is therefore the gap between two crests, the wavelength λ.',
            'Hentikan peselancar tepat setelah satu periode. Bebeknya baru saja naik lagi, jadi puncak berikutnya ada di atasnya. Puncak pertama kini berada di tempat puncak di depannya tadi. Jarak yang ditempuh sama dengan jarak antara dua puncak, yaitu panjang gelombang λ.',
          ],
          slider: {
            name: PERIOD_NAME,
            min: 2,
            max: 6,
            step: 0.5,
            start: 4,
            decimals: 1,
            unit: 's',
          },
          numbers: k =>
            `\\lambda=${mathNumber(3.0, 1)}\\times${mathNumber(k, 1)}=${mathNumber(3 * k, 1)}${unit('m')}`,
        },
        {
          latex: '@3{\\lambda}=@4{v}\\,@2{T}=@+{\\frac{@4{v}}{@1{f}}}',
          text: [
            'Many instruments give the frequency instead of the period. Since T is 1/f, multiplying by T is dividing by f. Now change the speed: the duck keeps its rhythm, but the wave stretches. The source sets the rhythm, the ground sets the length.',
            'Banyak alat memberikan frekuensi, bukan periode. Karena T sama dengan 1/f, mengalikan dengan T berarti membagi dengan f. Sekarang ubah kecepatannya: irama bebek tetap, tetapi gelombangnya memanjang. Sumber menentukan irama, tanah menentukan panjangnya.',
          ],
          slider: {
            name: SPEED_NAME,
            min: 1,
            max: 6,
            step: 0.5,
            start: 3,
            decimals: 1,
            unit: 'm/s',
          },
          numbers: k =>
            `\\lambda=\\frac{${mathNumber(k, 1)}}{${mathNumber(0.25, 2)}}=${mathNumber(k * 4, 1)}${unit('m')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const u = width / 40;
        const y0 = height * 0.3;
        const H = 22;
        const v = stage === 4 ? value : 3;
        const T = stage === 0 ? 12 / value : stage === 2 ? 4 : stage === 4 ? 4 : value;
        const l = v * T;
        const Xs = stage < 2 ? width * 0.3 : width * 0.14;
        const run = stage === 2 ? value : T;
        const q = stage < 2 ? time : Math.min(run, time % (run + 1.6));
        const ph = X => (TAU * ((X - Xs) / u - v * q)) / l;
        const toY = X => y0 - H * cos(ph(X));
        const P = sampleCurve(X => X, 0, width, 160).map(([X]) => [X, toY(X)]);
        if (stage > 2) {
          drawDashed(
            ctx,
            sampleCurve(X => y0 - H * cos((TAU * (X - Xs)) / u / l), 0, width, 160),
            theme.soft,
            1.5,
          );
        }
        fillUnder(ctx, P, y0 + 58, colors[4], 0.18);
        drawLine(ctx, P, theme.ink, 2.5);
        drawDuck(ctx, Xs, toY(Xs), stage === 1 || stage === 4 ? colors[1] : theme.soft);
        if (stage < 2) {
          const g = height * 0.8;
          const a = 24;
          const W = width - 48;
          const s = W / 12;
          drawLine(
            ctx,
            [
              [a, g + 30],
              [width - 24, g + 30],
            ],
            stage ? theme.soft : colors[5],
            stage ? 1.5 : 3,
          );
          const m = time % 14;
          drawLine(
            ctx,
            sampleCurve(z => g - 18 * cos((TAU * z) / T), 0, Math.min(12, m), 200).map(([z, b]) => [
              a + z * s,
              b,
            ]),
            theme.ink,
            2,
          );
          drawSpan(ctx, a, a + T * s, g + 30, colors[2]);
          for (let j = 0; j * T <= 11.99; j++) {
            if (m > j * T) {
              drawDot(ctx, a + j * T * s, g - 18, 5, stage ? colors[1] : colors[6], theme.pan);
            }
          }
          drawText(ctx, '12 s', width - 24, g + 50, stage ? theme.soft : colors[5], 'right');
          return stage
            ? { 1: [a + T * s, g - 18], 2: [a + (T * s) / 2, g + 30] }
            : { 2: [a + (T * s) / 2, g + 30], 5: [a + W * 0.8, g + 30], 6: [a, g - 18] };
        }
        const X1 = Xs + v * q * u;
        const g = y0 + H + 26;
        drawDashed(
          ctx,
          [
            [Xs, y0 - H],
            [Xs, g],
          ],
          theme.soft,
          1.5,
        );
        drawDot(ctx, X1, y0 - H, 7, colors[4], theme.pan);
        drawArrow(ctx, X1 + 8, y0 - H, X1 + 36, y0 - H, colors[4], 3);
        drawSpan(ctx, Xs, Math.max(Xs + 1, X1), g, colors[3]);
        drawClock(ctx, width * 0.5, height * 0.8, 30, q / 12, colors[2]);
        drawText(ctx, formatNumber(q, 1) + ' s', width * 0.5 + 44, height * 0.8 + 5, colors[2]);
        return {
          ...(stage === 4 ? { 1: [Xs, toY(Xs) - 8] } : {}),
          2: [width * 0.5 - 30, height * 0.8],
          3: [(Xs + X1) / 2, g],
          4: [X1, y0 - H],
        };
      },
    },
  });
}
