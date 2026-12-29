// Equation 6: Why does a wave fade?

{
  addEquation({
    id: 'm-loss',
    menuName: ['Quality factor', 'Faktor kualitas'],
    title: ['6. Why does a wave fade?', '6. Mengapa gelombang meluruh?'],
    intro: [
      'Every wavelength of travel costs a fixed share of the energy, like interest on a loan that runs backwards. A fixed share per step always leads to an exponential.',
      'Setiap panjang gelombang perjalanan mengurangi energi dengan persentase yang tetap, seperti bunga yang berjalan mundur. Persentase tetap di setiap langkah selalu menghasilkan fungsi eksponensial.',
    ],
    latex: '@A{A}=@A0{A_0}\\;e^{\\textstyle-\\dfrac{\\pi\\,@f{f}\\,@x{x}}{@Q{Q}\\,@v{v}}}',
    symbols: {
      A: {
        latex: 'A',
        name: ['amplitude that is left', 'amplitudo yang tersisa'],
        meaning: [
          'Height of the wave after the trip, as a share of the start.',
          'Tinggi gelombang setelah perjalanan, sebagai bagian dari amplitudo awal.',
        ],
        unit: '%',
        decimals: 0,
      },
      A0: {
        latex: 'A_0',
        name: ['amplitude at the start', 'amplitudo awal'],
        meaning: [
          'Height of the wave when it enters the rock.',
          'Tinggi gelombang ketika memasuki batuan.',
        ],
        unit: '%',
        decimals: 0,
      },
      f: {
        latex: 'f',
        name: ['frequency', 'frekuensi'],
        meaning: [
          'Fast waves fit more cycles into the same distance, so they pay more often.',
          'Gelombang cepat memuat lebih banyak siklus pada jarak yang sama, sehingga lebih sering kehilangan energi.',
        ],
        unit: 'Hz',
        decimals: 1,
        slider: { min: 0.2, max: 8, step: 0.2, start: 2 },
      },
      x: {
        latex: 'x',
        name: ['distance travelled', 'jarak yang ditempuh'],
        meaning: ['Length of the path through the rock.', 'Panjang lintasan di dalam batuan.'],
        unit: 'km',
        decimals: 0,
        slider: { min: 5, max: 150, step: 1, start: 60 },
      },
      Q: {
        latex: 'Q',
        name: ['quality factor', 'faktor kualitas'],
        meaning: [
          'High Q means the rock rings for long. Hot, wet or broken rock has a low Q.',
          'Nilai Q tinggi berarti batuan berdering lama. Batuan panas, basah, atau retak memiliki Q rendah.',
        ],
        unit: '',
        decimals: 0,
        slider: { min: 10, max: 400, step: 5, start: 100 },
      },
      v: {
        latex: 'v',
        name: ['wave speed', 'kecepatan gelombang'],
        meaning: [
          'A faster wave has a longer wavelength, so it needs fewer cycles for the trip.',
          'Gelombang yang lebih cepat memiliki panjang gelombang lebih besar, sehingga memerlukan lebih sedikit siklus.',
        ],
        unit: 'km/s',
        decimals: 1,
        slider: { min: 1, max: 8, step: 0.5, start: 4 },
      },
    },
    calculate: v => {
      v.A0 = 100;
      v.A = 100 * Math.exp((-Math.PI * v.f * v.x) / (v.Q * v.v));
    },
    numbers: v =>
      `A=100\\%\\times e^{-${mathNumber((Math.PI * v.f * v.x) / (v.Q * v.v), 2)}}=${mathNumber(v.A)}\\%`,
    goal: {
      task: ['Let exactly half of the wave survive.', 'Buat tepat setengah gelombang tersisa.'],
      solved: v => Math.abs(v.A - 50) < 1,
    },
    derivation: [
      {
        text: [
          'Definition of Q: energy lost in one cycle, compared with the energy that is there.',
          'Definisi Q: energi yang hilang dalam satu siklus dibandingkan dengan energi yang ada.',
        ],
        latex: '\\frac{1}{Q}=\\frac{\\Delta E}{2\\pi E}',
      },
      {
        text: [
          'One cycle covers one wavelength, so spread the loss evenly over it.',
          'Satu siklus menempuh satu panjang gelombang, sehingga kehilangan energi dibagi rata sepanjang jarak itu.',
        ],
        latex: '\\frac{dE}{dx}=-\\frac{2\\pi}{Q\\lambda}\\,E',
      },
      {
        text: [
          'A quantity whose change is proportional to itself is an exponential.',
          'Besaran yang perubahannya sebanding dengan dirinya sendiri adalah fungsi eksponensial.',
        ],
        latex: 'E=E_0\\,e^{-2\\pi x/(Q\\lambda)}',
      },
      {
        text: [
          'Energy goes with the square of the amplitude, so the exponent is halved.',
          'Energi sebanding dengan kuadrat amplitudo, sehingga pangkatnya menjadi setengah.',
        ],
        latex: 'A\\propto\\sqrt E\\;\\Rightarrow\\; A=A_0\\,e^{-\\pi x/(Q\\lambda)}',
      },
      {
        text: ['Replace the wavelength by v/f.', 'Ganti panjang gelombang dengan v/f.'],
        latex: 'A=A_0\\,e^{-\\pi f x/(Qv)}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const l = 36;
      const W = width - l - 26;
      const X = l + (W * values.x) / 150;
      const y = height * 0.46;
      const H = height * 0.32;
      const D = s =>
        Math.exp((((-Math.PI * values.f * (s - l)) / W) * 150) / (values.Q * values.v));
      drawBox(
        ctx,
        l,
        height * 0.06,
        W,
        height * 0.8,
        mixColors(theme.pan, colors.Q, clamp(0.3 - values.Q / 900, 0.03, 0.28)),
      );
      for (let i = 0; i < clamp(1400 / values.Q, 3, 70); i++) {
        const a = l + (W * (noiseAt(i + 7) + 1)) / 2;
        const b = height * 0.46 + height * 0.38 * noiseAt(i + 50);
        const r = noiseAt(i + 200) * 3;
        drawLine(
          ctx,
          [
            [a - 9 * Math.cos(r), b - 9 * Math.sin(r)],
            [a + 9 * Math.cos(r), b + 9 * Math.sin(r)],
          ],
          colors.Q,
          1.6,
        );
      }
      const lam = clamp((((values.v / values.f) * W) / 150) * 4, 9, W / 2);
      drawLine(
        ctx,
        sampleCurve(s => y - H * D(s), l, width - 26, 90),
        theme.soft,
        1.5,
      );
      drawLine(
        ctx,
        sampleCurve(s => y + H * D(s), l, width - 26, 90),
        theme.soft,
        1.5,
      );
      drawLine(
        ctx,
        sampleCurve(
          s => y - H * D(s) * Math.sin(2 * Math.PI * ((s - l) / lam - time * 0.7)),
          l,
          width - 26,
          500,
        ),
        theme.ink,
        2.2,
      );
      drawLine(
        ctx,
        [
          [l - 9, y - H],
          [l - 9, y + H],
        ],
        colors.A0,
        6,
      );
      drawLine(
        ctx,
        [
          [X, y - H * D(X)],
          [X, y + H * D(X)],
        ],
        colors.A,
        6,
      );
      drawSpan(ctx, l, X, height * 0.93, colors.x);
      const k = l + lam * (((time * 0.7 + 0.25) % 1) + (lam < W * 0.2 ? 1 : 0));
      drawArrow(ctx, k, height * 0.1, k + Math.min(54, values.v * 8), height * 0.1, colors.v, 4);
      drawSpan(ctx, l + lam, l + 2 * lam, height * 0.8, colors.f);
      return {
        A: [X, y - H * D(X)],
        A0: [l - 9, y - H * 0.4],
        f: [l + 1.5 * lam, height * 0.8],
        x: [(l + X) / 2, height * 0.93],
        Q: [l + W * 0.86, height * 0.3],
        v: [k + Math.min(54, values.v * 8), height * 0.1],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{A_n}=@2{A_0}\\,q^{\\,n}',
          text: [
            'Drop a ball. After every bounce it reaches the same share q of the height before, for example 80%. Two bounces leave 80% of 80%, so you multiply again and again. That is what the power n means: n bounces.',
            'Jatuhkan bola. Setelah setiap pantulan, bola mencapai bagian q yang sama dari tinggi sebelumnya, misalnya 80%. Dua pantulan menyisakan 80% dari 80%, jadi perkaliannya terus diulang. Itulah arti pangkat n: jumlah pantulan.',
          ],
          slider: {
            name: ['share left after a bounce', 'bagian tersisa setelah memantul'],
            min: 50,
            max: 95,
            step: 5,
            start: 80,
            decimals: 0,
            unit: '%',
          },
          numbers: k =>
            `A_5=100\\%\\times${mathNumber(k / 100, 2)}^5=${mathNumber((k / 100) ** 5 * 100)}\\%`,
        },
        {
          latex: '@1{A}=@2{A_0}\\,@+{e^{-k\\,n}}',
          text: [
            'A wave has no single bounces. It pays a little all the time. Cut each step into smaller and smaller ones and the staircase becomes a smooth curve, the exponential. It is the same rule as before with k as the loss per swing, and n may now be any number.',
            'Gelombang tidak memantul satu per satu. Ia kehilangan sedikit demi sedikit sepanjang waktu. Potong setiap langkah menjadi makin kecil dan tangganya berubah menjadi kurva halus, yaitu eksponensial. Aturannya sama seperti tadi dengan k sebagai kehilangan per ayunan, dan n kini boleh berupa angka apa pun.',
          ],
          slider: {
            name: ['loss per swing', 'kehilangan per ayunan'],
            min: 0.05,
            max: 0.6,
            step: 0.01,
            start: 0.22,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `A=100\\%\\times e^{-${mathNumber(k, 2)}\\times5}=${mathNumber(exp(-5 * k) * 100)}\\%`,
        },
        {
          latex: '@1{A}=@2{A_0}\\,e^{-@+{\\pi}\\,n/@+{@5{Q}}}',
          text: [
            'Seismologists give the rock a mark for how well it rings: Q. A bell has a high Q, wet clay a low one. The loss k is π/Q, so good rock loses little. The π comes from the definition: Q is 2π times the energy that is there, divided by the energy lost in one swing, and amplitude fades at half the rate of energy.',
            'Seismolog memberi nilai pada batuan untuk seberapa lama ia berdering: Q. Lonceng memiliki Q tinggi, lempung basah memiliki Q rendah. Kehilangan k sama dengan π/Q, jadi batuan yang baik kehilangan sedikit. Angka π berasal dari definisinya: Q adalah 2π kali energi yang ada dibagi energi yang hilang dalam satu ayunan, dan amplitudo melemah dengan laju setengah dari energi.',
          ],
          slider: {
            name: ['quality factor', 'faktor kualitas'],
            min: 10,
            max: 200,
            step: 5,
            start: 50,
            decimals: 0,
            unit: '',
          },
          numbers: k =>
            `A=100\\%\\times e^{-\\pi\\times10/${k}}=${mathNumber(exp((-10 * PI) / k) * 100)}\\%`,
        },
        {
          latex:
            '@1{A}=@2{A_0}\\,e^{\\textstyle-\\dfrac{\\pi\\,@+{@3{f}\\,@4{x}}}{@5{Q}\\,@+{@6{v}}}}',
          text: [
            'Nobody counts swings inside rock, but you know the distance x. One swing covers one wavelength, v/f, so the number of swings is n = x divided by v/f, which is f x / v. Put that in place of n and the equation is complete. High frequencies swing more often on the same trip, so they fade first.',
            'Tidak ada yang menghitung ayunan di dalam batuan, tetapi jarak x diketahui. Satu ayunan menempuh satu panjang gelombang, v/f, jadi jumlah ayunan n adalah x dibagi v/f, yaitu f x / v. Gantikan n dengan nilai itu dan persamaannya lengkap. Frekuensi tinggi berayun lebih sering pada perjalanan yang sama, sehingga lebih dulu melemah.',
          ],
          slider: {
            name: ['frequency', 'frekuensi'],
            min: 0.5,
            max: 8,
            step: 0.5,
            start: 2,
            decimals: 1,
            unit: 'Hz',
          },
          numbers: k =>
            `n=\\frac{${mathNumber(k, 1)}\\times15}{3}=${mathNumber(k * 5, 1)}\\qquad A=${mathNumber(exp((-PI * k * 5) / 50) * 100)}\\%`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const a = 26;
        const W = width - 44;
        const g = height * 0.52;
        const H = height * 0.34;
        if (!stage) {
          const q = value / 100;
          const G = height * 0.82;
          const T = height * 0.62;
          const hs = [];
          const du = [];
          let s = 0;
          for (let n = 0; n < 9; n++) {
            hs.push(q ** n);
            du.push((n ? 2 : 1) * Math.sqrt(q ** n));
          }
          const tot = du.reduce((p, r) => p + r, 0);
          drawRoad(ctx, width, G);
          const toX = v => a + (W * v) / tot;
          for (let n = 0; n < 9; n++) {
            const P = sampleCurve(z => (n ? 1 - (2 * z - 1) ** 2 : 1 - z * z), 0, 1, 30).map(
              ([z, y]) => [toX(s + z * du[n]), G - 10 - y * hs[n] * T],
            );
            drawDashed(ctx, P, theme.soft, 1.5);
            if (n === 0) {
              drawLine(
                ctx,
                [
                  [a, G],
                  [a, G - 10 - T],
                ],
                colors[2],
                5,
              );
            }
            if (n === 5) {
              drawLine(
                ctx,
                [
                  [toX(s + du[n] / 2), G],
                  [toX(s + du[n] / 2), G - 10 - hs[n] * T],
                ],
                colors[1],
                5,
              );
            }
            s += du[n];
          }
          let m = (time * 1.6) % (tot + 1);
          let n = 0;
          while (n < 8 && m > du[n]) {
            m -= du[n++];
          }
          s = du.slice(0, n).reduce((p, r) => p + r, 0);
          const z = Math.min(1, m / du[n]);
          drawDot(
            ctx,
            toX(s + z * du[n]),
            G - 10 - (n ? 1 - (2 * z - 1) ** 2 : 1 - z * z) * hs[n] * T,
            9,
            theme.ink,
            theme.pan,
          );
          const s5 = du.slice(0, 5).reduce((p, r) => p + r, 0) + du[5] / 2;
          return { 1: [toX(s5), G - 10 - hs[5] * T], 2: [a, G - 10 - T * 0.8] };
        }
        const M = stage === 1 ? 10 : stage === 2 ? 20 : 30;
        const e =
          stage === 1
            ? n => exp(-value * n)
            : stage === 2
              ? n => exp((-PI * n) / value)
              : s => exp((-PI * value * s) / 3 / 50);
        const cy = stage === 3 ? s => (value * s) / 3 : n => n;
        const toX = n => a + (W * n) / M;
        const m0 = stage === 1 ? 5 : stage === 2 ? 10 : 15;
        drawBox(
          ctx,
          a,
          g - H - 6,
          W,
          2 * H + 12,
          stage > 1 ? colors[5] : theme.line,
          stage > 1 ? clamp(0.26 - (stage === 2 ? value : 50) / 900, 0.04, 0.25) : 0.35,
        );
        if (stage > 1) {
          for (let j = 0; j < Math.min(34, 900 / (stage === 2 ? value : 50)); j++) {
            const p = a + W * (0.5 + 0.48 * noiseAt(j));
            const q = g + H * noiseAt(j + 70);
            drawLine(
              ctx,
              [
                [p, q],
                [p + 9 * noiseAt(j + 9), q + 13],
              ],
              colors[5],
              1.6,
            );
          }
        }
        if (stage === 1) {
          for (let n = 0; n < M; n++) {
            drawBox(ctx, toX(n) + 1, g - H * e(n), W / M - 2, H * e(n), colors[2], 0.16);
          }
        }
        drawLine(
          ctx,
          sampleCurve(
            n => g - H * e(n) * cos(TAU * (cy(n) - time * 0.8)),
            0,
            M,
            Math.min(1400, 400 + cy(M) * 12),
          ).map(([n, y]) => [toX(n), y]),
          theme.ink,
          1.8,
        );
        drawLine(
          ctx,
          sampleCurve(n => g - H * e(n), 0, M, 90).map(([n, y]) => [toX(n), y]),
          colors[1],
          2.5,
        );
        drawLine(
          ctx,
          sampleCurve(n => g + H * e(n), 0, M, 90).map(([n, y]) => [toX(n), y]),
          colors[1],
          1.5,
        );
        drawLine(
          ctx,
          [
            [a - 5, g - H],
            [a - 5, g],
          ],
          colors[2],
          5,
        );
        drawLine(
          ctx,
          [
            [toX(m0), g],
            [toX(m0), g - H * e(m0)],
          ],
          colors[1],
          5,
        );
        if (stage === 3) {
          drawSpan(ctx, a, toX(15), g + H + 22, colors[4]);
          const l = 3 / value;
          drawSpan(ctx, a + 4, Math.max(a + 7, toX(l) + 4), g - H - 18, colors[3]);
          drawArrow(ctx, toX(24), g - H - 18, toX(24) + 34, g - H - 18, colors[6], 3);
        }
        return {
          1: [toX(m0), g - H * e(m0)],
          2: [a - 5, g - H * 0.7],
          ...(stage > 1 ? { 5: [a + W * 0.8, g + H * 0.6] } : {}),
          ...(stage === 3
            ? {
                3: [a + 6 + (W * 1.5) / value / M, g - H - 18],
                4: [toX(7.5), g + H + 22],
                6: [toX(24) + 30, g - H - 18],
              }
            : {}),
        };
      },
    },
  });
}
