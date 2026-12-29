// Equation 9: How do two records find each other?

{
  // the same signal reaches both stations, SIGNAL_DELAY seconds apart
  const sharedSignal = t =>
    [
      [-7, 0.6],
      [-4.4, -0.9],
      [-2.2, 1],
      [0.3, -0.7],
      [2.1, 0.85],
      [4.3, -1],
      [6.4, 0.7],
    ].reduce((s, [c, a]) => s + a * ricker((t - c) * 1.7), 0);

  const SIGNAL_DELAY = 4.2;
  const SIGNAL_HALF = 12;

  const correlateAt = t => {
    let s = 0;
    for (let a = -SIGNAL_HALF; a <= SIGNAL_HALF; a += 0.1) {
      s += sharedSignal(a) * sharedSignal(t + a - SIGNAL_DELAY) * 0.1;
    }
    return s;
  };

  const CORRELATION_PEAK = correlateAt(SIGNAL_DELAY);
  const CORRELATION_CURVE = sampleCurve(t => correlateAt(t) / CORRELATION_PEAK, -10, 10, 160);

  // longer records with their own errors
  const NOISY_A = [];
  const NOISY_B = [];
  const NOISY_SAMPLES = 420;

  const noisySignal = a => {
    let s = 0;
    for (let j = 0; j < 34; j++) {
      s += noiseAt(j * 3 + 1) * ricker((a - j * 1.25 + 6) * 1.7);
    }
    return s;
  };

  for (let j = 0; j < NOISY_SAMPLES; j++) {
    const a = j * 0.1;
    NOISY_A.push(noisySignal(a) + 0.95 * noiseAt(j + 5000));
    NOISY_B.push(noisySignal(a - SIGNAL_DELAY) + 0.95 * noiseAt(j + 7000));
  }

  let lastStack = [0, []];

  const stackedCorrelation = k => {
    if (lastStack[0] !== k) {
      const o = [];
      for (let t = -8; t <= 8.01; t += 0.2) {
        let s = 0;
        for (let a = 0; a < k * 10; a++) {
          const b = Math.round(a + t * 10);
          if (b >= 0 && b < NOISY_SAMPLES) {
            s += NOISY_A[a] * NOISY_B[b];
          }
        }
        o.push([t, s]);
      }
      const m = Math.max(...o.map(q => Math.abs(q[1])));
      lastStack = [k, o.map(([t, s]) => [t, s / m])];
    }
    return lastStack[1];
  };

  addEquation({
    id: 'm-corr',
    menuName: ['Correlation', 'Korelasi'],
    title: ['9. How do two records find each other?', '9. Bagaimana dua rekaman saling menemukan?'],
    intro: [
      'Cross-correlation is a similarity test with a sliding ruler. For each shift it multiplies the two records and adds up the products. The best shift is the travel time.',
      'Korelasi silang adalah uji kemiripan dengan penggaris yang digeser. Untuk setiap pergeseran, kedua rekaman dikalikan dan hasilnya dijumlahkan. Pergeseran terbaik adalah waktu tempuhnya.',
    ],
    latex:
      '@C{C_{12}(t)}=\\int_0^{@n{t_n}}@a{v_1(\\tau)}\\;@b{v_2(}@t{t}+@u{\\tau}@b{)}\\,d@u{\\tau}',
    symbols: {
      C: {
        latex: 'C_{12}(t)',
        name: ['similarity at this shift', 'kemiripan pada pergeseran ini'],
        meaning: [
          'Sum of all products. 1 means a perfect match.',
          'Jumlah semua hasil kali. Nilai 1 berarti cocok sempurna.',
        ],
        unit: '',
        decimals: 2,
      },
      n: {
        latex: 't_n',
        name: ['length of the window', 'panjang jendela'],
        meaning: [
          'How much of the records is compared. Longer windows average out more chance.',
          'Panjang rekaman yang dibandingkan. Jendela yang lebih panjang lebih banyak menghilangkan kebetulan.',
        ],
        unit: 's',
        decimals: 0,
      },
      a: {
        latex: 'v_1',
        name: ['record at station 1', 'rekaman di stasiun 1'],
        meaning: ['Stays where it is.', 'Tetap di tempatnya.'],
        unit: '',
        decimals: 0,
      },
      b: {
        latex: 'v_2',
        name: ['record at station 2', 'rekaman di stasiun 2'],
        meaning: [
          'The same waves, but later, because they still had to travel between the stations.',
          'Gelombang yang sama, tetapi lebih lambat, karena masih harus menempuh jarak antarstasiun.',
        ],
        unit: '',
        decimals: 0,
      },
      t: {
        latex: 't',
        name: ['the shift', 'pergeseran'],
        meaning: [
          'How far record 2 is moved before the multiplication.',
          'Seberapa jauh rekaman 2 digeser sebelum dikalikan.',
        ],
        unit: 's',
        decimals: 1,
        slider: { min: -10, max: 10, step: 0.1, start: -3 },
      },
      u: {
        latex: '\\tau',
        name: ['time inside the window', 'waktu di dalam jendela'],
        meaning: [
          'The moment that is being multiplied right now. The integral lets it run through the whole window.',
          'Saat yang sedang dikalikan. Integral menjalankannya di seluruh jendela.',
        ],
        unit: 's',
        decimals: 1,
      },
    },
    calculate: v => {
      v.C = correlateAt(v.t) / CORRELATION_PEAK;
      v.n = 2 * SIGNAL_HALF;
    },
    withValue: ['C', 'n', 't'],
    numbers: v => `C_{12}(${mathNumber(v.t, 1)}${unit('s')})=${mathNumber(v.C, 2)}`,
    goal: {
      task: [
        'Slide record 2 until both records match best.',
        'Geser rekaman 2 sampai keduanya paling cocok.',
      ],
      solved: v => Math.abs(v.t - SIGNAL_DELAY) < 0.11,
    },
    derivation: [
      {
        text: [
          'Multiply the records at one moment. Equal signs give a positive product.',
          'Kalikan kedua rekaman pada satu saat. Tanda yang sama menghasilkan nilai positif.',
        ],
        latex: 'v_1(\\tau)\\,v_2(t+\\tau)',
      },
      {
        text: [
          'Add up all moments. Chance matches cancel, shared waves do not.',
          'Jumlahkan semua saat. Kecocokan yang kebetulan saling menghapus, gelombang yang sama tidak.',
        ],
        latex: 'C_{12}(t)=\\int_0^{t_n}v_1(\\tau)\\,v_2(t+\\tau)\\,d\\tau',
      },
      {
        text: [
          'Let record 2 be a copy of record 1 that is late by Δ. At that shift the product is a square and cannot be negative.',
          'Misalkan rekaman 2 adalah salinan rekaman 1 yang terlambat sebesar Δ. Pada pergeseran itu, hasil kalinya menjadi kuadrat dan tidak mungkin negatif.',
        ],
        latex: 'v_2(t)=v_1(t-\\Delta)\\;\\Rightarrow\\; C_{12}(\\Delta)=\\int v_1^2\\,d\\tau',
      },
      {
        text: [
          'The Cauchy-Schwarz inequality proves that no other shift can beat it.',
          'Pertidaksamaan Cauchy-Schwarz membuktikan bahwa tidak ada pergeseran lain yang lebih besar.',
        ],
        latex: '|C_{12}(t)|\\le\\sqrt{\\int v_1^2\\,d\\tau\\int v_2^2\\,d\\tau}',
      },
      {
        text: [
          "With noise from all sides, the slope of the correlation is the Green's function between the stations, once for each direction.",
          'Dengan noise dari segala arah, turunan korelasi adalah fungsi Green di antara kedua stasiun, satu untuk setiap arah.',
        ],
        latex: '\\frac{dC_{12}}{dt}\\propto-G_{12}(t)+G_{12}(-t)',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const toX = s => 12 + ((width - 24) * (s + SIGNAL_HALF)) / (2 * SIGNAL_HALF);
      const A = height * 0.045;
      const y = [height * 0.13, height * 0.33, height * 0.53];
      const u = ((time * 3) % (2 * SIGNAL_HALF)) - SIGNAL_HALF;
      const P = sampleCurve(
        s => y[2] - A * 1.25 * sharedSignal(s) * sharedSignal(s + values.t - SIGNAL_DELAY),
        -SIGNAL_HALF,
        SIGNAL_HALF,
        240,
      ).map(([s, q]) => [toX(s), q]);
      values.u = u + SIGNAL_HALF;
      for (const Y of y) {
        drawLine(
          ctx,
          [
            [12, Y],
            [width - 12, Y],
          ],
          theme.line,
          1,
        );
      }
      drawLine(
        ctx,
        sampleCurve(s => s, -SIGNAL_HALF, SIGNAL_HALF, 240).map(([s]) => [
          toX(s),
          y[0] - A * 1.6 * sharedSignal(s),
        ]),
        colors.a,
        2.4,
      );
      drawLine(
        ctx,
        sampleCurve(s => s, -SIGNAL_HALF, SIGNAL_HALF, 240).map(([s]) => [
          toX(s),
          y[1] - A * 1.6 * sharedSignal(s + values.t - SIGNAL_DELAY),
        ]),
        colors.b,
        2.4,
      );
      fillUnder(
        ctx,
        P.map(([a, b]) => [a, Math.min(b, y[2])]),
        y[2],
        colors.C,
        0.75,
      );
      fillUnder(
        ctx,
        P.map(([a, b]) => [a, Math.max(b, y[2])]),
        y[2],
        theme.ink,
        0.3,
      );
      drawLine(
        ctx,
        [
          [toX(u), 6],
          [toX(u), height * 0.6],
        ],
        colors.u,
        2,
      );
      drawDot(ctx, toX(u), 6, 5, colors.u);
      drawLine(
        ctx,
        [
          [toX(SIGNAL_HALF) - 1, height * 0.03],
          [toX(SIGNAL_HALF) - 1, height * 0.6],
        ],
        colors.n,
        3,
      );
      const Z = s => width / 2 + (s * (width - 40)) / 20;
      const b = height * 0.83;
      drawLine(
        ctx,
        [
          [20, b],
          [width - 20, b],
        ],
        theme.line,
        1,
      );
      drawLine(
        ctx,
        [
          [width / 2, height * 0.67],
          [width / 2, height * 0.95],
        ],
        theme.line,
        1.5,
      );
      drawLine(
        ctx,
        CORRELATION_CURVE.map(([s, q]) => [Z(s), b - q * height * 0.13]),
        theme.ink,
        2,
      );
      drawDot(ctx, Z(values.t), b - values.C * height * 0.13, 8, colors.C, theme.pan);
      drawArrow(ctx, width / 2, height * 0.96, Z(values.t), height * 0.96, colors.t, 4);
      return {
        C: [Z(values.t), b - values.C * height * 0.13 - 7],
        n: [toX(SIGNAL_HALF) - 1, height * 0.05],
        a: [toX(-7), y[0] - A * 1.6 * sharedSignal(-7)],
        b: [
          toX(clamp(4.3 - values.t + SIGNAL_DELAY, -11, 11)),
          y[1] -
            A *
              1.6 *
              sharedSignal(clamp(4.3 - values.t + SIGNAL_DELAY, -11, 11) + values.t - SIGNAL_DELAY),
        ],
        t: [(width / 2 + Z(values.t)) / 2, height * 0.96],
        u: [toX(u), height * 0.23],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{c}=@3{v_1}\\,@4{v_2}',
          text: [
            'Two swings. Give each side a sign: right is plus, left is minus. Now multiply the two positions. When both are on the same side, plus times plus or minus times minus, the product is positive. When they disagree, it is negative. One product is a tiny test of agreement.',
            'Dua ayunan. Beri tanda pada setiap sisi: kanan plus, kiri minus. Sekarang kalikan kedua posisinya. Jika keduanya berada di sisi yang sama, plus kali plus atau minus kali minus, hasilnya positif. Jika berbeda, hasilnya negatif. Satu hasil kali adalah uji kecil tentang kesamaan.',
          ],
          slider: {
            name: ['out of step by', 'selisih irama'],
            min: 0,
            max: 180,
            step: 10,
            start: 40,
            decimals: 0,
            unit: '°',
          },
        },
        {
          latex: '@1{C}=@+{\\int}@3{v_1(\\tau)}\\,@4{v_2(\\tau)}\\,@+{d@6{\\tau}}',
          text: [
            'One moment proves little, since strangers also agree now and then. So test every moment τ and add up the results. The long S is a sum over all moments. For strangers plus and minus cancel. For two copies of the same record almost everything is plus. Make one copy late and watch the sum collapse.',
            'Satu saat tidak membuktikan banyak, karena rekaman yang tidak berkaitan pun kadang cocok. Jadi, uji setiap saat τ dan jumlahkan hasilnya. Huruf S panjang adalah penjumlahan untuk semua saat. Untuk rekaman yang tidak berkaitan, plus dan minus saling menghapus. Untuk dua salinan rekaman yang sama, hampir semuanya plus. Buat satu salinan terlambat dan lihat jumlahnya runtuh.',
          ],
          slider: {
            name: ['one copy is late by', 'satu salinan terlambat'],
            min: 0,
            max: 6,
            step: 0.1,
            start: 0,
            decimals: 1,
            unit: 's',
          },
          numbers: k => `C=${mathNumber(correlateAt(SIGNAL_DELAY - k) / CORRELATION_PEAK, 2)}`,
        },
        {
          latex: '@1{C(@+{t})}=\\int@3{v_1(\\tau)}\\,@4{v_2(@+{@5{t}+}\\tau)}\\,d@6{\\tau}',
          text: [
            'Real records at two stations are never in step, because the wave needs time to travel. So repair the delay: slide the second record by t and test again. Try every shift and draw the result. The curve has its peak where the shift equals the travel time. You found it without any earthquake.',
            'Rekaman nyata di dua stasiun tidak pernah seirama, karena gelombang memerlukan waktu tempuh. Jadi, perbaiki keterlambatannya: geser rekaman kedua sebesar t dan uji lagi. Coba semua pergeseran dan gambarkan hasilnya. Puncak kurva berada pada pergeseran yang sama dengan waktu tempuh. Anda menemukannya tanpa gempa apa pun.',
          ],
          slider: {
            name: ['the shift', 'pergeseran'],
            min: -6,
            max: 10,
            step: 0.1,
            start: 0,
            decimals: 1,
            unit: 's',
          },
          numbers: k =>
            `C(${mathNumber(k, 1)}${unit('s')})=${mathNumber(correlateAt(k) / CORRELATION_PEAK, 2)}`,
        },
        {
          latex:
            '@1{C_{@+{12}}(t)}=\\int_{@+{0}}^{@+{@2{t_n}}}@3{v_1(\\tau)}\\,@4{v_2(@5{t}+\\tau)}\\,d@6{\\tau}',
          text: [
            'A record cannot be endless, so the sum runs from 0 to the window length tₙ. Each station also adds its own local noise. In a short window chance builds false peaks. In a long one chance cancels and only the shared wave keeps growing. The small 12 names the two stations.',
            'Rekaman tidak mungkin tanpa akhir, jadi penjumlahan berjalan dari 0 sampai panjang jendela tₙ. Setiap stasiun juga menambahkan noise lokalnya sendiri. Pada jendela pendek, kebetulan membentuk puncak palsu. Pada jendela panjang, kebetulan saling menghapus dan hanya gelombang bersama yang terus tumbuh. Angka kecil 12 menyebut kedua stasiun.',
          ],
          slider: {
            name: ['length of the window', 'panjang jendela'],
            min: 3,
            max: 33,
            step: 1,
            start: 4,
            decimals: 0,
            unit: 's',
          },
          numbers: k => {
            const q = stackedCorrelation(k).reduce((m, p) => (p[1] > m[1] ? p : m), [0, -9]);
            return `t_n=${k}${unit('s')}\\qquad t_{\\max}=${mathNumber(q[0], 1)}${unit('s')}`;
          },
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (!stage) {
          const y = height * 0.1;
          const L = height * 0.52;
          const a = sin(time * 2);
          const b = sin(time * 2 - value * DEGREE);
          const X = [width * 0.2, width * 0.47];
          drawLine(
            ctx,
            [
              [width * 0.08, y],
              [width * 0.6, y],
            ],
            theme.ink,
            4,
          );
          [a, b].forEach((q, j) => {
            const e = q * 0.55;
            const P = [X[j] + L * sin(e), y + L * cos(e)];
            drawDashed(
              ctx,
              [
                [X[j], y],
                [X[j], y + L + 16],
              ],
              theme.line,
              1.5,
            );
            drawLine(
              ctx,
              [
                [X[j] - 6, y],
                [P[0] - 6, P[1]],
              ],
              theme.soft,
              2,
            );
            drawLine(
              ctx,
              [
                [X[j] + 6, y],
                [P[0] + 6, P[1]],
              ],
              theme.soft,
              2,
            );
            drawBox(ctx, P[0] - 15, P[1], 30, 6, colors[3 + j]);
            drawDot(ctx, P[0], P[1] - 13, 9, colors[3 + j]);
          });
          const p = a * b;
          const B = width * 0.82;
          const z = height * 0.45;
          const H = height * 0.34;
          drawLine(
            ctx,
            [
              [B - 34, z],
              [B + 34, z],
            ],
            theme.soft,
            2,
          );
          drawBox(
            ctx,
            B - 18,
            Math.min(z, z - p * H),
            36,
            Math.abs(p * H),
            p > 0 ? colors[1] : theme.soft,
            0.85,
          );
          drawText(
            ctx,
            (p < 0 ? '−' : '+') + formatNumber(Math.abs(p), 2),
            B,
            height * 0.93,
            p > 0 ? colors[1] : theme.soft,
            'center',
          );
          drawText(
            ctx,
            (a < 0 ? '−' : '+') + formatNumber(Math.abs(a), 1),
            X[0],
            height * 0.93,
            colors[3],
            'center',
          );
          drawText(
            ctx,
            (b < 0 ? '−' : '+') + formatNumber(Math.abs(b), 1),
            X[1],
            height * 0.93,
            colors[4],
            'center',
          );
          return {
            1: [B, z - p * H],
            3: [X[0] + L * sin(a * 0.55), y + L * cos(a * 0.55) - 13],
            4: [X[1] + L * sin(b * 0.55), y + L * cos(b * 0.55) - 13],
          };
        }
        const a = 16;
        const W = width - 32;
        if (stage === 3) {
          const toX = s => a + (W * s) / 34;
          const y = [height * 0.13, height * 0.32];
          const Q = stackedCorrelation(value);
          const z = height * 0.76;
          const Xc = s => a + (W * (s + 8)) / 16;
          [NOISY_A, NOISY_B].forEach((r, j) =>
            drawLine(
              ctx,
              r.slice(0, 340).map((v, q) => [toX(q * 0.1), y[j] - v * 13]),
              j ? colors[4] : colors[3],
              1.4,
            ),
          );
          drawBox(ctx, toX(value), 0, width - toX(value), height * 0.45, theme.pan, 0.8);
          drawLine(
            ctx,
            [
              [toX(value), 4],
              [toX(value), height * 0.45],
            ],
            colors[2],
            3.5,
          );
          const o = (time * 5) % value;
          drawLine(
            ctx,
            [
              [toX(o), 4],
              [toX(o), height * 0.45],
            ],
            colors[6],
            2,
          );
          drawDashed(
            ctx,
            [
              [Xc(SIGNAL_DELAY), height * 0.55],
              [Xc(SIGNAL_DELAY), height * 0.95],
            ],
            colors[5],
            2,
          );
          drawLine(
            ctx,
            Q.map(([s, v]) => [Xc(s), z - v * height * 0.17]),
            colors[1],
            2.5,
          );
          drawText(
            ctx,
            formatNumber(SIGNAL_DELAY, 1) + ' s',
            Xc(SIGNAL_DELAY) + 8,
            height * 0.96,
            colors[5],
          );
          const m = Q.reduce((p, q) => (q[1] > p[1] ? q : p));
          drawDot(ctx, Xc(m[0]), z - m[1] * height * 0.17, 6, colors[1], theme.pan);
          return {
            1: [Xc(m[0]), z - m[1] * height * 0.17],
            2: [toX(value), height * 0.4],
            3: [toX(value * 0.3), y[0]],
            4: [toX(value * 0.7), y[1]],
            5: [Xc(SIGNAL_DELAY), height * 0.6],
            6: [toX(o), 8],
          };
        }
        const toX = s => a + (W * (s + 9)) / 18;
        const f =
          stage === 1 ? s => sharedSignal(s - value) : s => sharedSignal(s + value - SIGNAL_DELAY);
        const y =
          stage === 1
            ? [height * 0.16, height * 0.42, height * 0.74]
            : [height * 0.12, height * 0.32, height * 0.53];
        const H = stage === 1 ? 26 : 20;
        const o = ((time * 3) % 18) - 9;
        drawLine(
          ctx,
          sampleCurve(s => y[0] - H * sharedSignal(s), -9, 9, 260).map(([s, v]) => [toX(s), v]),
          colors[3],
          2.5,
        );
        drawLine(
          ctx,
          sampleCurve(s => y[1] - H * f(s), -9, 9, 260).map(([s, v]) => [toX(s), v]),
          colors[4],
          2.5,
        );
        const P = sampleCurve(s => sharedSignal(s) * f(s), -9, 9, 200);
        fillUnder(
          ctx,
          P.map(([s, v]) => [toX(s), y[2] - Math.max(0, v) * H * 1.6]),
          y[2],
          colors[1],
          0.6,
        );
        fillUnder(
          ctx,
          P.map(([s, v]) => [toX(s), y[2] - Math.min(0, v) * H * 1.6]),
          y[2],
          theme.soft,
          0.7,
        );
        drawLine(
          ctx,
          [
            [a, y[2]],
            [width - a, y[2]],
          ],
          theme.soft,
          1.5,
        );
        drawLine(
          ctx,
          [
            [toX(o), 4],
            [toX(o), y[2] + 12],
          ],
          colors[6],
          2.5,
        );
        drawDot(ctx, toX(o), 8, 5, colors[6]);
        if (stage === 1) {
          const v = correlateAt(SIGNAL_DELAY - value) / CORRELATION_PEAK;
          const b = height * 0.94;
          drawBox(ctx, width / 2, b - 7, v * W * 0.45, 14, colors[1]);
          drawLine(
            ctx,
            [
              [width / 2, b - 12],
              [width / 2, b + 12],
            ],
            theme.ink,
            2.5,
          );
          return {
            1: [width / 2 + v * W * 0.45, b],
            3: [toX(-4.4), y[0]],
            4: [toX(2.1 + value), y[1]],
            6: [toX(o), 8],
          };
        }
        const Xc = s => a + (W * (s + 10)) / 20;
        const z = height * 0.83;
        drawLine(
          ctx,
          [
            [a, z],
            [width - a, z],
          ],
          theme.line,
          1.5,
        );
        drawLine(
          ctx,
          CORRELATION_CURVE.map(([s, v]) => [Xc(s), z - v * height * 0.13]),
          theme.ink,
          2.2,
        );
        const v = [Xc(value), z - (correlateAt(value) / CORRELATION_PEAK) * height * 0.13];
        drawDot(ctx, ...v, 7, colors[1], theme.pan);
        if (Math.abs(value) > 0.3) {
          drawArrow(ctx, Xc(0), height * 0.97, Xc(value), height * 0.97, colors[5], 3.5);
        }
        drawLine(
          ctx,
          [
            [Xc(0), z - 8],
            [Xc(0), height],
          ],
          theme.soft,
          1.5,
        );
        return {
          1: v,
          3: [toX(-4.4), y[0]],
          4: [toX(clamp(2.1 + SIGNAL_DELAY - value, -8.5, 8.5)), y[1]],
          5: [Xc(value / 2), height * 0.97],
          6: [toX(o), 8],
        };
      },
    },
  });
}
