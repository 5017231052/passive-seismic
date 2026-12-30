// Equation 10: When is a signal good enough?

{
  const noisyTrace = n =>
    sampleCurve(
      s => ricker((s - 3.4) * 1.5) + (1.386 / Math.sqrt(n)) * noiseAt(Math.round(s * 20) + n * 7),
      0,
      10,
      200,
    );

  const tracePeak = n =>
    noisyTrace(n)
      .filter(([s]) => s > 2.4 && s < 4.4)
      .reduce((m, q) => (Math.abs(q[1]) > Math.abs(m[1]) ? q : m), [3.4, 0]);

  const traceNoise = n => {
    const q = noisyTrace(n).filter(([s]) => s > 6.2);
    return Math.sqrt(q.reduce((a, b) => a + b[1] * b[1], 0) / q.length);
  };

  addEquation({
    id: 'm-fold',
    menuName: ['Signal and noise', 'Sinyal dan noise'],
    title: ['10. When is a signal good enough?', '10. Kapan sinyal sudah cukup baik?'],
    intro: [
      'The left arm of the correlation is the same wave running the other way. Fold it over, then compare the peak with the part where nothing should arrive.',
      'Sisi kiri korelasi adalah gelombang yang sama dengan arah sebaliknya. Lipat sisi itu, lalu bandingkan puncaknya dengan bagian yang seharusnya tidak berisi gelombang.',
    ],
    latex:
      '@s{C_{\\text{sym}}(t)}=\\frac{@a{C(t)}+@b{C(-t)}}{2}\\qquad @R{\\text{SNR}}=\\frac{@m{\\max|C|}}{@n{\\operatorname{rms}(C_{\\text{noise}})}}',
    symbols: {
      s: {
        latex: 'C_{\\text{sym}}',
        name: ['folded correlation', 'korelasi yang dilipat'],
        meaning: [
          'Mean of both arms. Errors that differ between them shrink.',
          'Rata-rata kedua sisi. Kesalahan yang berbeda di antara keduanya mengecil.',
        ],
        unit: '',
        decimals: 0,
      },
      a: {
        latex: 'C(t)',
        name: ['wave from A to B', 'gelombang dari A ke B'],
        meaning: ['Right arm, the causal side.', 'Sisi kanan, yaitu sisi causal.'],
        unit: '',
        decimals: 0,
      },
      b: {
        latex: 'C(-t)',
        name: ['wave from B to A', 'gelombang dari B ke A'],
        meaning: ['Left arm, the acausal side.', 'Sisi kiri, yaitu sisi acausal.'],
        unit: '',
        decimals: 0,
      },
      R: {
        latex: '\\text{SNR}',
        name: ['signal-to-noise ratio', 'rasio sinyal terhadap noise'],
        meaning: [
          'How far the peak stands above the background. Many studies ask for at least 10. Stack more windows and watch it grow.',
          'Seberapa tinggi puncak dibandingkan latar. Banyak studi mensyaratkan minimal 10. Tambah jendela yang di-stack dan amati nilainya naik.',
        ],
        unit: '',
        decimals: 1,
        slider: { min: 1, max: 400, step: 1, start: 6, moves: 'k' },
      },
      m: {
        latex: '\\max|C|',
        name: ['height of the peak', 'tinggi puncak'],
        meaning: [
          'Largest value inside the window where the wave should arrive.',
          'Nilai terbesar di dalam jendela tempat gelombang seharusnya tiba.',
        ],
        unit: '',
        decimals: 2,
      },
      n: {
        latex: '\\operatorname{rms}',
        name: ['typical size of the background', 'besar rata-rata latar'],
        meaning: [
          'Root of the mean square in a late window that holds no signal.',
          'Akar dari rata-rata kuadrat pada jendela akhir yang tidak berisi sinyal.',
        ],
        unit: '',
        decimals: 3,
      },
    },
    calculate: v => {
      const g = 2 / Math.sqrt(v.k);
      const f = (t, o) =>
        ricker((Math.abs(t) - 6) * 1.1) +
        g * 0.62 * (Math.sin(t * 2.9 + o + v.k * 0.13) + noiseAt(Math.round(t * 8) + o * 90) * 0.9);
      v.F = t => f(t, t < 0 ? 2 : 0);
      v.G = t => (v.F(t) + v.F(-t)) / 2;
      let s = 0;
      let k = 0;
      let m = 0;
      for (let t = 12; t < 19.9; t += 0.125) {
        s += square(v.G(t));
        k++;
      }
      for (let t = 3.5; t < 8.5; t += 0.125) {
        m = Math.max(m, Math.abs(v.G(t)));
      }
      v.n = Math.sqrt(s / k);
      v.m = m;
      v.R = m / v.n;
    },
    withValue: ['R', 'm', 'n'],
    numbers: v =>
      `\\text{SNR}=\\frac{${mathNumber(v.m, 2)}}{${mathNumber(v.n, 3)}}=${mathNumber(v.R, 1)}`,
    goal: {
      task: [
        'Stack windows until the ratio passes 10.',
        'Stack jendela sampai rasionya melewati 10.',
      ],
      solved: v => v.R >= 10,
    },
    derivation: [
      {
        text: [
          'The shared signal has the same shape in every window, so it grows with their number.',
          'Sinyal yang sama memiliki bentuk yang sama di setiap jendela, sehingga tumbuh sebanding dengan banyak jendela.',
        ],
        latex: 'S_n=n\\,S_1',
      },
      {
        text: [
          'Random parts have random signs. Their squares add, not their sizes.',
          'Bagian acak memiliki tanda acak. Yang dijumlahkan adalah kuadratnya, bukan besarnya.',
        ],
        latex: '\\sigma_n^2=n\\,\\sigma_1^2\\;\\Rightarrow\\;\\sigma_n=\\sqrt n\\,\\sigma_1',
      },
      {
        text: ['Divide the two.', 'Bagi keduanya.'],
        latex: '\\text{SNR}_n=\\frac{n\\,S_1}{\\sqrt n\\,\\sigma_1}=\\sqrt n\\;\\text{SNR}_1',
      },
      {
        text: [
          'So a signal that is twice as clear needs four times the recording. Real noise is a little less generous (Bensen et al., 2007). Folding two equal arms gives another factor of up to √2 for free.',
          'Jadi sinyal yang dua kali lebih jelas memerlukan rekaman empat kali lebih lama. Pada noise nyata, hasilnya sedikit lebih lambat (Bensen dkk., 2007). Melipat dua sisi yang setara menambah faktor sampai √2 tanpa biaya.',
        ],
        latex: '\\text{SNR}_{4n}=2\\;\\text{SNR}_n',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const toX = s => width / 2 + (s * (width / 2 - 10)) / 20;
      const a = height * 0.24;
      const b = height * 0.76;
      const H = height * 0.17;
      const q = s => clamp(s, -1.35, 1.35) * H;
      drawLine(
        ctx,
        [
          [width / 2, height * 0.03],
          [width / 2, height * 0.44],
        ],
        theme.soft,
        1.5,
      );
      drawLine(
        ctx,
        sampleCurve(s => a - q(values.F(s)), -20, 0, 170).map(([s, y]) => [toX(s), y]),
        colors.b,
        2.2,
      );
      drawLine(
        ctx,
        sampleCurve(s => a - q(values.F(s)), 0, 20, 170).map(([s, y]) => [toX(s), y]),
        colors.a,
        2.2,
      );
      const Z = s => 10 + ((width - 20) * s) / 20;
      drawBox(ctx, Z(12), b - H, Z(20) - Z(12), 2 * H, colors.n, 0.2);
      drawBox(ctx, Z(3.5), b - H * 1.2, Z(8.5) - Z(3.5), 2.2 * H, colors.m, 0.12);
      const g = (time * 0.35) % 1.6;
      if (g < 1 && !reducedMotion) {
        ctx.globalAlpha = 0.55 * (1 - g);
        drawLine(
          ctx,
          sampleCurve(s => a + (b - a) * g - q(values.F(-s)), 0, 20, 170).map(([s, y]) => [
            toX(-s) + (Z(s) - toX(-s)) * g,
            y,
          ]),
          colors.b,
          1.8,
        );
        drawLine(
          ctx,
          sampleCurve(s => a + (b - a) * g - q(values.F(s)), 0, 20, 170).map(([s, y]) => [
            toX(s) + (Z(s) - toX(s)) * g,
            y,
          ]),
          colors.a,
          1.8,
        );
        ctx.globalAlpha = 1;
      }
      drawLine(
        ctx,
        sampleCurve(s => b - q(values.G(s)), 0, 20, 220).map(([s, y]) => [Z(s), y]),
        colors.s,
        2.8,
      );
      drawLine(
        ctx,
        [
          [Z(6), b],
          [Z(6), b - q(values.G(6))],
        ],
        colors.m,
        4,
      );
      drawDashed(
        ctx,
        [
          [Z(12), b - values.n * H],
          [Z(20), b - values.n * H],
        ],
        colors.n,
        2.5,
      );
      drawText(
        ctx,
        formatNumber(values.k) + ' ' + L('windows stacked', 'jendela di-stack'),
        width - 10,
        height * 0.5,
        colors.R,
        'right',
      );
      return {
        s: [Z(9.5), b - q(values.G(9.5))],
        a: [toX(6), a - q(values.F(6))],
        b: [toX(-6), a - q(values.F(-6))],
        R: [width - 24, height * 0.5 + 8],
        m: [Z(6), b - q(values.G(6))],
        n: [Z(16), b - values.n * H],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{\\bar a}=\\frac{@2{a}+@3{b}}{2}',
          text: [
            'Step on the scales twice and you get two slightly different numbers. The truth lies somewhere near both, so take the middle. Errors that push one reading up and the other down cancel. This works whenever you can measure the same thing twice.',
            'Naiklah ke timbangan dua kali dan Anda mendapat dua angka yang sedikit berbeda. Nilai sebenarnya ada di dekat keduanya, jadi ambil nilai tengahnya. Kesalahan yang menaikkan satu bacaan dan menurunkan yang lain saling menghapus. Cara ini berlaku setiap kali hal yang sama dapat diukur dua kali.',
          ],
          slider: {
            name: ['second reading', 'bacaan kedua'],
            min: 60,
            max: 70,
            step: 0.5,
            start: 66,
            decimals: 1,
            unit: 'kg',
          },
          numbers: k =>
            `\\bar a=\\frac{${mathNumber(63.0, 1)}+${mathNumber(k, 1)}}{2}=${mathNumber((63 + k) / 2, 1)}${unit('kg')}`,
        },
        {
          latex: '@1{C_{\\text{sym}}(t)}=\\frac{@2{C(t)}+@3{C(-t)}}{2}',
          text: [
            'A correlation also measures the same thing twice. On the right side is the wave from A to B, on the left the wave from B to A. Both crossed the same rock, so both need the same time. The minus sign says “read the left side backwards”: fold it over like a sheet of paper, then take the middle.',
            'Korelasi juga mengukur hal yang sama dua kali. Di sisi kanan ada gelombang dari A ke B, di sisi kiri gelombang dari B ke A. Keduanya melewati batuan yang sama, jadi waktu tempuhnya sama. Tanda minus berarti “baca sisi kiri dari belakang”: lipat seperti kertas, lalu ambil nilai tengahnya.',
          ],
        },
        {
          latex: '@+{@4{\\text{SNR}}=\\frac{@5{S}}{@6{N}}}',
          text: [
            'Is the result good enough? Think of a friend talking in a café. Whether you understand depends on how loud the voice {S} is compared with the chatter N. A shout in a factory can be worse than a whisper in a library. So only the ratio counts.',
            'Apakah hasilnya cukup baik? Bayangkan teman yang berbicara di kafe. Anda memahaminya atau tidak bergantung pada kerasnya suara {S} dibandingkan dengan keramaian N. Teriakan di pabrik bisa lebih buruk daripada bisikan di perpustakaan. Jadi, yang dihitung hanya rasionya.',
          ],
          slider: {
            name: ['noise level', 'tingkat noise'],
            min: 0.1,
            max: 1,
            step: 0.05,
            start: 0.5,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `\\text{SNR}=\\frac{${mathNumber(1.0, 1)}}{${mathNumber(k, 2)}}=${mathNumber(1 / k, 1)}`,
        },
        {
          latex:
            '@4{\\text{SNR}}=\\frac{@+{@5{\\max|C|}}}{@+{@6{\\operatorname{rms}(C_{\\text{noise}})}}}',
          text: [
            'Say exactly how to measure both. The signal is the highest point where the wave should arrive. The noise swings around zero, so its average is useless. Square it, take the mean, then the root: that is the rms, a fair typical size. Stack more windows and the noise shrinks with √n.',
            'Tetapkan cara mengukur keduanya. Sinyal adalah titik tertinggi di tempat gelombang seharusnya tiba. Noise berayun di sekitar nol, jadi rata-ratanya tidak berguna. Kuadratkan, ambil rata-ratanya, lalu akarnya: itulah rms, ukuran khas yang adil. Tambah jendela yang di-stack dan noise mengecil mengikuti √n.',
          ],
          slider: {
            name: ['windows stacked', 'jendela di-stack'],
            min: 1,
            max: 120,
            step: 1,
            start: 4,
            decimals: 0,
            unit: '',
          },
          numbers: k => {
            const a = Math.abs(tracePeak(k)[1]);
            const b = traceNoise(k);
            return `\\text{SNR}=\\frac{${mathNumber(a, 2)}}{${mathNumber(b, 3)}}=${mathNumber(a / b, 1)}`;
          },
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const a = 20;
        const W = width - 40;
        if (!stage) {
          const toX = v => a + 20 + ((W - 40) * (v - 60)) / 10;
          const y = height * 0.62;
          const m = (63 + value) / 2;
          drawLine(
            ctx,
            [
              [a, y],
              [width - a, y],
            ],
            theme.ink,
            2.5,
          );
          for (let v = 60; v <= 70; v++) {
            drawLine(
              ctx,
              [
                [toX(v), y],
                [toX(v), y + (v % 5 ? 7 : 14)],
              ],
              theme.ink,
              2,
            );
            if (v % 5 === 0) {
              drawText(
                ctx,
                formatNumber(v) + (v === 70 ? ' kg' : ''),
                toX(v),
                y + 34,
                theme.soft,
                'center',
              );
            }
          }
          const f = clamp(0.5 + 1.3 * sin(time * 1.2), 0, 1);
          for (const [v, q] of [
            [63, 2],
            [value, 3],
          ]) {
            const e = toX(v + (m - v) * f);
            drawLine(
              ctx,
              [
                [e, y - 46],
                [e, y],
              ],
              colors[q],
              4,
            );
            drawDot(ctx, e, y - 52, 10, colors[q], theme.pan);
          }
          drawLine(
            ctx,
            [
              [toX(m), y - 100],
              [toX(m), y],
            ],
            colors[1],
            4,
          );
          drawDot(ctx, toX(m), y - 106, 8, colors[1], theme.pan);
          return {
            1: [toX(m), y - 106],
            2: [toX(63 + (m - 63) * f), y - 52],
            3: [toX(value + (m - value) * f), y - 52],
          };
        }
        if (stage === 1) {
          const m = width / 2;
          const u = (width / 2 - 20) / 10;
          const g = height * 0.33;
          const H = height * 0.2;
          const q = (1 - cos(time * 1.1)) / 2;
          const f = clamp(q * 1.5 - 0.25, 0, 1);
          const R = sampleCurve(
            s => ricker((s - 3.8) * 1.4) + 0.2 * noiseAt(Math.round(s * 18)),
            0,
            10,
            180,
          );
          const L = sampleCurve(
            s => 0.85 * ricker((s - 3.8) * 1.4) + 0.2 * noiseAt(Math.round(s * 18) + 500),
            0,
            10,
            180,
          );
          const e = cos(PI * f);
          drawLine(
            ctx,
            [
              [20, g],
              [width - 20, g],
            ],
            theme.line,
            1.5,
          );
          drawLine(
            ctx,
            [
              [m, g - H - 14],
              [m, height * 0.95],
            ],
            theme.soft,
            1.5,
          );
          drawLine(
            ctx,
            R.map(([s, v]) => [m + s * u, g - v * H]),
            colors[2],
            2.5,
          );
          drawLine(
            ctx,
            L.map(([s, v]) => [m - s * u * e, g - v * H - 10 * sin(PI * f)]),
            colors[3],
            2.5,
          );
          const y = height * 0.8;
          drawLine(
            ctx,
            [
              [20, y],
              [width - 20, y],
            ],
            theme.line,
            1.5,
          );
          withAlpha(ctx, clamp(f * 3 - 2, 0.12, 1), () =>
            drawLine(
              ctx,
              R.map(([s, v], j) => [m + s * u, y - ((v + L[j][1]) / 2) * H]),
              colors[1],
              3,
            ),
          );
          return {
            1: [m + 3.8 * u, y - H * 0.92],
            2: [m + 3.8 * u, g - H * R[68][1]],
            3: [m - 3.8 * u * e, g - H * 0.85 - 10 * sin(PI * f)],
          };
        }
        const g = height * 0.5;
        const H = height * 0.33;
        const toX = s => a + (W * s) / 10;
        if (stage === 2) {
          const j = Math.floor(time * 14);
          const P = sampleCurve(
            s =>
              exp(-(((s - 3.4) / 1.1) ** 2)) * sin(s * 9 - time * 8) +
              value * noiseAt(Math.round(s * 22) + j * 31),
            0,
            10,
            220,
          );
          drawBox(ctx, toX(6.2), g - H * 1.2, toX(10) - toX(6.2), H * 2.4, colors[6], 0.14);
          drawBox(ctx, toX(1.9), g - H * 1.2, toX(4.9) - toX(1.9), H * 2.4, colors[5], 0.14);
          drawLine(
            ctx,
            P.map(([s, v]) => [toX(s), g - v * H * 0.8]),
            theme.ink,
            1.8,
          );
          drawLine(
            ctx,
            [
              [toX(3.4), g],
              [toX(3.4), g - H * 0.8],
            ],
            colors[5],
            5,
          );
          drawLine(
            ctx,
            [
              [toX(8), g],
              [toX(8), g - value * H * 0.8],
            ],
            colors[6],
            5,
          );
          const q = Math.min(1, 1 / value / 10);
          drawBox(ctx, a, height * 0.94, W, 8, theme.line);
          drawBox(ctx, a, height * 0.94, W * q, 8, colors[4]);
          return {
            4: [a + W * q, height * 0.94 + 4],
            5: [toX(3.4), g - H * 0.8],
            6: [toX(8), g - value * H * 0.8],
          };
        }
        const P = noisyTrace(value);
        const p = tracePeak(value);
        const r = traceNoise(value);
        const q = Math.min(1, Math.abs(p[1]) / r / 15);
        drawBox(ctx, toX(6.2), g - H * 1.2, toX(10) - toX(6.2), H * 2.4, colors[6], 0.14);
        drawBox(ctx, toX(2.4), g - H * 1.2, toX(4.4) - toX(2.4), H * 2.4, colors[5], 0.14);
        drawLine(
          ctx,
          P.map(([s, v]) => [toX(s), g - v * H * 0.8]),
          theme.ink,
          1.8,
        );
        drawLine(
          ctx,
          [
            [toX(p[0]), g],
            [toX(p[0]), g - p[1] * H * 0.8],
          ],
          colors[5],
          5,
        );
        drawDashed(
          ctx,
          [
            [toX(6.2), g - r * H * 0.8],
            [toX(10), g - r * H * 0.8],
          ],
          colors[6],
          3,
        );
        drawDashed(
          ctx,
          [
            [toX(6.2), g + r * H * 0.8],
            [toX(10), g + r * H * 0.8],
          ],
          colors[6],
          3,
        );
        drawBox(ctx, a, height * 0.94, W, 8, theme.line);
        drawBox(ctx, a, height * 0.94, W * q, 8, colors[4]);
        drawLine(
          ctx,
          [
            [a + (W * 2) / 3, height * 0.91],
            [a + (W * 2) / 3, height * 0.99],
          ],
          theme.ink,
          2.5,
        );
        drawText(ctx, '10', a + (W * 2) / 3 + 8, height * 0.92, theme.ink);
        return {
          4: [a + W * q, height * 0.94 + 4],
          5: [toX(p[0]), g - p[1] * H * 0.8],
          6: [toX(8), g - r * H * 0.8],
        };
      },
    },
  });
}
