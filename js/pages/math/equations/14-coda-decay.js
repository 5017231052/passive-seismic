// Equation 14: How does an echo give a number?

{
  addEquation({
    id: 'm-coda',
    menuName: ['Coda decay', 'Peluruhan koda'],
    title: ['14. How does an echo give a number?', '14. Bagaimana gema menghasilkan angka?'],
    intro: [
      'The coda loses energy in two ways that multiply. A logarithm turns the product into a sum and the curve into a straight line, and a straight line has a slope you can read.',
      'Koda kehilangan energi melalui dua cara yang saling mengalikan. Logaritma mengubah perkalian menjadi penjumlahan dan kurva menjadi garis lurus, dan kemiringan garis lurus dapat dibaca.',
    ],
    latex:
      '@E{E(f,t)}=@S{S(f)}\\;@t{t}^{-@a{\\alpha}}\\;e^{\\textstyle-\\dfrac{2\\pi @f{f}\\,@t{t}}{@Q{Q_c}}}',
    symbols: {
      E: {
        latex: 'E(f,t)',
        name: ['coda energy', 'energi koda'],
        meaning: [
          'Energy that is still around after the time t.',
          'Energi yang masih tersisa setelah waktu t.',
        ],
        unit: '',
        decimals: 4,
      },
      S: {
        latex: 'S(f)',
        name: ['strength of the source', 'kekuatan sumber'],
        meaning: [
          'Lifts the whole line without changing its slope, so it does not disturb Qc.',
          'Menaikkan seluruh garis tanpa mengubah kemiringannya, sehingga tidak mengganggu Qc.',
        ],
        unit: '',
        decimals: 1,
        slider: { min: 0.5, max: 4, step: 0.1, start: 2 },
      },
      t: {
        latex: 't',
        name: ['time since the start', 'waktu sejak awal'],
        meaning: [
          'Counted from the moment the energy was released.',
          'Dihitung sejak energi dilepaskan.',
        ],
        unit: 's',
        decimals: 0,
        slider: { min: 6, max: 60, step: 1, start: 24 },
      },
      a: {
        latex: '\\alpha',
        name: ['spreading exponent', 'eksponen penyebaran'],
        meaning: [
          'How the energy thins out in space. 1 for surface waves, 2 for body waves, 1.5 for waves that wander.',
          'Cara energi menipis di dalam ruang. Nilainya 1 untuk gelombang permukaan, 2 untuk gelombang badan, dan 1,5 untuk gelombang yang berhamburan.',
        ],
        unit: '',
        decimals: 1,
        slider: { min: 0, max: 2, step: 0.1, start: 1 },
      },
      f: {
        latex: 'f',
        name: ['frequency', 'frekuensi'],
        meaning: ['Centre of the band that was filtered.', 'Pusat pita frekuensi yang disaring.'],
        unit: 'Hz',
        decimals: 1,
        slider: { min: 0.2, max: 3, step: 0.1, start: 1 },
      },
      Q: {
        latex: 'Q_c',
        name: ['coda quality factor', 'faktor kualitas koda'],
        meaning: [
          'The slope hides it. A steep line means a low value and a rock that absorbs a lot.',
          'Nilainya tersembunyi di dalam kemiringan. Garis curam berarti nilainya rendah dan batuan banyak menyerap energi.',
        ],
        unit: '',
        decimals: 0,
        slider: { min: 20, max: 400, step: 5, start: 220 },
      },
    },
    calculate: v => {
      v.b = (-2 * Math.PI * v.f) / v.Q;
      v.E = v.S * v.t ** -v.a * Math.exp(v.b * v.t);
    },
    numbers: v =>
      `\\ln(E\\,t^{\\alpha})=\\ln ${mathNumber(v.S, 1)}\\;${v.b < 0 ? '-' : '+'}\\;${mathNumber(Math.abs(v.b), 3)}\\;t`,
    goal: {
      task: [
        'Give the straight line a slope of −0.050 per second.',
        'Buat kemiringan garis lurus menjadi −0,050 per detik.',
      ],
      solved: v => Math.abs(v.b + 0.05) < 0.0011,
    },
    derivation: [
      {
        text: [
          'Spreading: the energy covers an ever larger area or volume.',
          'Penyebaran: energi menempati luas atau volume yang terus membesar.',
        ],
        latex: 'E\\propto t^{-\\alpha}',
      },
      {
        text: [
          'Absorption: the definition of Q again, now counted in time instead of distance.',
          'Penyerapan: kembali ke definisi Q, kali ini dihitung terhadap waktu, bukan jarak.',
        ],
        latex:
          '\\frac{dE}{dt}=-\\frac{2\\pi f}{Q_c}\\,E\\;\\Rightarrow\\;E\\propto e^{-2\\pi f t/Q_c}',
      },
      {
        text: [
          'Both act at once, so they multiply.',
          'Keduanya bekerja bersamaan, sehingga saling dikalikan.',
        ],
        latex: 'E=S\\,t^{-\\alpha}\\,e^{-2\\pi f t/Q_c}',
      },
      {
        text: [
          'Undo the spreading and take the logarithm. What is left is linear in t.',
          'Hilangkan pengaruh penyebaran, lalu ambil logaritmanya. Hasilnya linear terhadap t.',
        ],
        latex: '\\ln\\!\\left(E\\,t^{\\alpha}\\right)=\\ln S-\\frac{2\\pi f}{Q_c}\\,t',
      },
      {
        text: [
          'Fit a line by least squares and turn its slope b into the answer.',
          'Cocokkan garis dengan kuadrat terkecil, lalu ubah kemiringan b menjadi jawabannya.',
        ],
        latex: 'Q_c=-\\frac{2\\pi f}{b}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const l = 16;
      const toX = s => l + ((width - 2 * l) * s) / 62;
      const a = height * 0.27;
      const H = height * 0.22;
      const E = s => values.S * s ** -values.a * Math.exp(values.b * s);
      const e0 = 4 * 5 ** -values.a;
      const A = s => H * Math.sqrt(Math.min(1.2, E(s) / e0));
      drawLine(
        ctx,
        sampleCurve(s => s, 5, 62, 900).map(([s]) => [
          toX(s),
          a -
            A(s) *
              Math.sin(
                s * (2 + values.f * 1.6) + 2 * Math.sin(s * 0.7) + noiseAt(Math.floor(s * 2)) * 0.5,
              ),
        ]),
        theme.ink,
        1.4,
      );
      drawLine(
        ctx,
        sampleCurve(s => s, 5, 62, 120).map(([s]) => [toX(s), a - A(s)]),
        colors.E,
        2.5,
      );
      drawLine(
        ctx,
        sampleCurve(s => s, 5, 62, 120).map(([s]) => [toX(s), a + A(s)]),
        colors.E,
        1.2,
      );
      drawDashed(
        ctx,
        sampleCurve(s => s, 5, 62, 60).map(([s]) => [
          toX(s),
          a - H * Math.sqrt(Math.min(1.2, (values.S * s ** -values.a) / e0)),
        ]),
        colors.a,
        2,
      );
      const per = 1.6 / values.f;
      drawSpan(ctx, toX(50), toX(50 + Math.min(11, per * 3)), a + H * 0.9, colors.f);
      drawLine(
        ctx,
        [
          [toX(values.t), height * 0.03],
          [toX(values.t), height * 0.95],
        ],
        colors.t,
        2,
      );
      const b = height * 0.6;
      const Z = s =>
        clamp(
          b - (Math.log(values.S) + values.b * s) * height * 0.075,
          height * 0.5,
          height * 0.98,
        );
      drawLine(
        ctx,
        [
          [l, height * 0.52],
          [l, height * 0.95],
          [width - l, height * 0.95],
        ],
        theme.soft,
        1.5,
      );
      drawLine(
        ctx,
        sampleCurve(s => Z(s), 0, 62, 60).map(([s, y]) => [toX(s), y]),
        colors.Q,
        3.5,
      );
      drawDot(ctx, toX(0), Z(0), 7, colors.S, theme.pan);
      drawDot(ctx, toX(values.t), a - A(values.t), 7, colors.E, theme.pan);
      const s1 = 30;
      const s2 = 44;
      drawLine(
        ctx,
        [
          [toX(s1), Z(s1)],
          [toX(s2), Z(s1)],
          [toX(s2), Z(s2)],
        ],
        colors.Q,
        1.8,
      );
      drawText(
        ctx,
        formatNumber(values.b, 3) + ' /s',
        toX(s2) + 6,
        (Z(s1) + Z(s2)) / 2 - 6,
        colors.Q,
      );
      drawText(ctx, 'ln(E tᵅ)', l + 14, height * 0.53, theme.soft);
      return {
        E: [toX(values.t), a - A(values.t)],
        S: [toX(0), Z(0)],
        t: [toX(values.t), height * 0.48],
        a: [toX(14), a - H * Math.sqrt(Math.min(1.2, (values.S * 14 ** -values.a) / e0))],
        f: [toX(50 + Math.min(11, per * 3) / 2), a + H * 0.9],
        Q: [toX(s2), Z(s1)],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{E}=@2{S}',
          text: [
            'Clap your hands in a large hall. At the very first moment all the energy {E} is where you made it, so it equals what you put in: the strength {S} of the source. A louder clap lifts everything that follows by the same factor.',
            'Tepuk tangan di aula besar. Pada saat pertama, semua energi {E} berada di tempat Anda membuatnya, jadi nilainya sama dengan yang Anda berikan: kekuatan sumber {S}. Tepukan yang lebih keras menaikkan semua yang menyusul dengan faktor yang sama.',
          ],
          slider: {
            name: ['strength of the source', 'kekuatan sumber'],
            min: 0.5,
            max: 3,
            step: 0.1,
            start: 2,
            decimals: 1,
            unit: '',
          },
          numbers: k => `E=${mathNumber(k, 1)}`,
        },
        {
          latex: '@1{E}=@2{S}\\,@+{@3{t}^{-@4{\\alpha}}}',
          text: [
            'Throw a stone into a pond. The ring grows, and the same energy has to feed a longer and longer ring, so it gets thinner. Double the time, double the ring, half the energy at each point: that is t to the minus 1. In a volume a sphere grows with the square, which gives 2. The exponent α says which case you have.',
            'Lempar batu ke kolam. Lingkarannya membesar, dan energi yang sama harus mengisi lingkaran yang makin panjang, sehingga makin tipis. Waktu dua kali lipat, lingkaran dua kali lipat, energi di setiap titik setengahnya: itulah t pangkat minus 1. Di dalam volume, bola membesar menurut kuadrat, sehingga nilainya 2. Pangkat α menyatakan keadaan yang mana.',
          ],
          slider: {
            name: ['spreading exponent', 'pangkat sebaran'],
            min: 1,
            max: 2,
            step: 0.5,
            start: 1,
            decimals: 1,
            unit: '',
          },
          numbers: k =>
            `E(10${unit('s')})=${mathNumber(2.0, 1)}\\times10^{-${mathNumber(k, 1)}}=${mathNumber(2 * 10 ** -k, 3)}`,
        },
        {
          latex: '@1{E}=@2{S}\\,e^{\\textstyle-@+{\\dfrac{2\\pi\\,@5{f}\\,@3{t}}{@6{Q_c}}}}',
          text: [
            'Forget the ring for a moment and look at the walls. Curtains swallow a fixed share of the sound at every touch, just as rock turns shaking into heat in every swing. A fixed share per swing is the exponential from section 6. After the time t there were f t swings, and Qc says how well the hall rings. It holds 2π, because energy fades twice as fast as amplitude.',
            'Lupakan lingkarannya sebentar dan perhatikan dindingnya. Tirai menelan bagian yang tetap dari suara setiap kali tersentuh, seperti batuan mengubah guncangan menjadi panas pada setiap ayunan. Bagian yang tetap per ayunan adalah eksponensial dari bagian 6. Setelah waktu t terjadi f t ayunan, dan Qc menyatakan seberapa lama aula itu berdering. Angkanya 2π, karena energi melemah dua kali lebih cepat daripada amplitudo.',
          ],
          slider: {
            name: ['coda quality factor', 'faktor kualitas coda'],
            min: 50,
            max: 400,
            step: 10,
            start: 200,
            decimals: 0,
            unit: '',
          },
          numbers: k =>
            `E(10${unit('s')})=${mathNumber(2.0, 1)}\\times e^{-2\\pi\\times2\\times10/${k}}=${mathNumber(2 * exp((-40 * PI) / k), 2)}`,
        },
        {
          latex:
            '@1{E(f,t)}=@2{S(f)}\\,@+{@3{t}^{-@4{\\alpha}}}\\,e^{\\textstyle-@+{\\dfrac{2\\pi\\,@5{f}\\,@3{t}}{@6{Q_c}}}}',
          text: [
            'In real rock both happen at once. Spreading leaves one share, absorption leaves a share of that share, so the two factors are multiplied. The equation is complete. Its use is to go backwards: you measure {E}, you know the spreading, and what is left over tells you Qc.',
            'Di batuan nyata keduanya terjadi bersamaan. Sebaran menyisakan satu bagian, penyerapan menyisakan sebagian dari bagian itu, jadi kedua faktor dikalikan. Persamaannya lengkap. Kegunaannya ada pada arah sebaliknya: Anda mengukur {E}, mengetahui sebarannya, dan sisanya memberi tahu nilai Qc.',
          ],
          slider: {
            name: ['time', 'waktu'],
            min: 2,
            max: 40,
            step: 1,
            start: 10,
            decimals: 0,
            unit: 's',
          },
          numbers: k =>
            `E=${mathNumber(2.0, 1)}\\times${mathNumber(1 / k, 3)}\\times${mathNumber(exp((-TAU * 2 * k) / 200), 2)}=${mathNumber((2 / k) * exp((-TAU * 2 * k) / 200), 3)}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const X0 = width * 0.24;
        const Y0 = height * 0.36;
        const R = Math.min(width * 0.2, height * 0.32);
        if (!stage) {
          const q = (time * 0.9) % 1.6;
          const b = (height * 0.7 * value) / 3;
          for (let j = 0; j < 12; j++) {
            const a = (j * PI) / 6;
            const r = 24 + value * 22 * Math.min(1, q * 2);
            withAlpha(ctx, clamp(1.3 - q, 0, 1), () =>
              drawLine(
                ctx,
                [
                  [width * 0.32 + 24 * cos(a), height * 0.48 + 24 * sin(a)],
                  [width * 0.32 + r * cos(a), height * 0.48 + r * sin(a)],
                ],
                colors[2],
                4,
              ),
            );
          }
          drawStar(ctx, width * 0.32, height * 0.48, 14 + 4 * value, colors[2]);
          drawBox(ctx, width * 0.68, height * 0.86 - b, 54, b, colors[1], 0.8);
          drawLine(
            ctx,
            [
              [width * 0.62, height * 0.86],
              [width * 0.84, height * 0.86],
            ],
            theme.ink,
            2,
          );
          return { 1: [width * 0.68 + 27, height * 0.86 - b], 2: [width * 0.32, height * 0.48] };
        }
        const l = width * 0.52;
        const W = width - l - 16;
        const by = height * 0.84;
        const H = height * 0.7;
        const T = s => l + (W * s) / 40;
        const al2 = stage === 1 ? value : 1;
        const Q = stage === 2 ? value : 200;
        const sp = s => (stage === 2 ? 1 : (2 / s) ** al2);
        const ab = s => (stage === 1 ? 1 : exp((-TAU * 2 * s) / Q));
        const e = s => sp(s) * ab(s);
        const n = stage === 3 ? value : 2 + ((time * 5) % 38);
        drawLine(
          ctx,
          [
            [l, by - H - 6],
            [l, by],
            [width - 16, by],
          ],
          theme.soft,
          1.5,
        );
        if (stage === 3) {
          drawDashed(
            ctx,
            sampleCurve(s => by - H * sp(s), 2, 40, 100).map(([s, y]) => [T(s), y]),
            colors[4],
            2,
          );
          drawDashed(
            ctx,
            sampleCurve(s => by - H * ab(s), 0, 40, 100).map(([s, y]) => [T(s), y]),
            colors[6],
            2,
          );
        }
        drawLine(
          ctx,
          sampleCurve(s => by - H * e(s), stage === 2 ? 0 : 2, 40, 140).map(([s, y]) => [T(s), y]),
          colors[1],
          3,
        );
        drawLine(
          ctx,
          [
            [T(n), by],
            [T(n), by - H * e(n)],
          ],
          colors[3],
          3,
        );
        drawDot(ctx, T(n), by - H * e(n), 7, colors[1], theme.pan);
        drawText(
          ctx,
          formatNumber(n) + ' s',
          T(n),
          by + 20,
          colors[3],
          n > 34 ? 'right' : 'center',
        );
        drawStar(ctx, l, by - H, 9, colors[2]);
        if (stage !== 2) {
          const r = R * (0.12 + (0.9 * n) / 40);
          if (stage === 3) {
            drawBox(ctx, X0 - R * 1.08, Y0 - R * 1.08, R * 2.16, R * 2.16, colors[6], 0.12);
          }
          ctx.beginPath();
          ctx.arc(X0, Y0, r, 0, TAU);
          ctx.strokeStyle = colors[4];
          ctx.lineWidth = clamp(26 * e(n), 1, 26);
          ctx.globalAlpha = 0.75;
          ctx.stroke();
          ctx.globalAlpha = 1;
          drawStar(ctx, X0, Y0, 8, colors[2]);
        } else {
          ctx.strokeStyle = colors[6];
          ctx.lineWidth = clamp(14 - value / 40, 3, 12);
          ctx.strokeRect(X0 - R, Y0 - R, 2 * R, 2 * R);
          const z = v => {
            v = ((v % 4) + 4) % 4;
            return v < 2 ? v - 1 : 3 - v;
          };
          const tr = j => [
            X0 + z(time * 1.3 + 0.4 + j) * (R - 14),
            Y0 + z(time * 1.9 + 0.9 + j) * (R - 14),
          ];
          for (let j = 0; j < 8; j++) {
            withAlpha(ctx, (1 - j / 8) * (0.1 + 0.9 * e(n)), () =>
              drawDot(ctx, ...tr(-j * 0.035), 9 - j * 0.7, colors[1]),
            );
          }
        }
        if (stage === 3) {
          const y = height * 0.82;
          const u = width * 0.38;
          [
            [sp(value), 4],
            [ab(value), 6],
            [e(value), 1],
          ].forEach(([v, j], q) => {
            drawBox(ctx, width * 0.05, y + q * 13 - 6, u, 9, theme.line, 0.7);
            drawBox(ctx, width * 0.05, y + q * 13 - 6, Math.max(2, u * v), 9, colors[j]);
          });
          return {
            1: [T(value), by - H * e(value)],
            2: [X0, Y0],
            3: [T(value), by - H * e(value) * 0.4],
            4: [width * 0.05 + u * sp(value), y - 2],
            5: [X0 + R, Y0 - R * 0.6],
            6: [width * 0.05 + u * ab(value), y + 11],
          };
        }
        return stage === 1
          ? {
              1: [T(n), by - H * e(n)],
              2: [X0, Y0],
              3: [T(n), by - H * e(n) * 0.4],
              4: [X0 + R * (0.12 + (0.9 * n) / 40) * 0.7, Y0 + R * (0.12 + (0.9 * n) / 40) * 0.7],
            }
          : {
              1: [T(n), by - H * e(n)],
              2: [l, by - H],
              3: [T(n), by - H * e(n) * 0.4],
              5: [X0 + z0(time) * (R - 14), Y0],
              6: [X0 - R, Y0 + R * 0.5],
            };
        function z0(v) {
          v = (v * 1.3 + 0.4) % 4;
          return v < 2 ? v - 1 : 3 - v;
        }
      },
    },
  });
}
