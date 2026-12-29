// Equation 8: How do you calm an earthquake?

{
  // a calm record, and the same record with an earthquake in it
  const CALM_RECORD = Array.from(
    { length: 240 },
    (_, i) => 0.35 * noiseAt(i) + 0.45 * Math.sin(i * 0.55 + 2 * Math.sin(i * 0.07)),
  );

  const QUAKE_RECORD = CALM_RECORD.map(
    (d, i) => d + (i > 95 ? 7 * Math.exp(-(i - 95) / 22) * Math.sin((i - 95) * 0.62) : 0),
  );

  addEquation({
    id: 'm-clean',
    menuName: ['Running mean', 'Rata-rata berjalan'],
    title: ['8. How do you calm an earthquake?', '8. Bagaimana cara meredam gempa?'],
    intro: [
      'One earthquake can outweigh weeks of noise. The remedy is a fair vote: divide every sample by the average size of its neighbours, so that loud and quiet moments count the same.',
      'Satu gempa dapat mengalahkan noise selama berminggu-minggu. Solusinya adalah pembobotan yang adil: setiap sampel dibagi dengan besar rata-rata sampel di sekitarnya, sehingga saat ramai dan saat sepi memiliki bobot yang sama.',
    ],
    latex:
      '@w{w_n}=\\frac{1}{2@N{N}+1}\\sum_{j=n-N}^{n+N}|@d{d_j}|\\qquad @s{\\tilde d_n}=\\frac{@d{d_n}}{@w{w_n}}',
    symbols: {
      w: {
        latex: 'w_n',
        name: ['average size of the neighbours', 'besar rata-rata sampel di sekitarnya'],
        meaning: [
          'Mean of the absolute values inside the window. It rises as soon as an earthquake enters.',
          'Rata-rata nilai mutlak di dalam jendela. Nilainya naik begitu gempa masuk ke jendela.',
        ],
        unit: '',
        decimals: 2,
      },
      N: {
        latex: 'N',
        name: ['samples on each side', 'banyak sampel di tiap sisi'],
        meaning: [
          'Half the width of the window. It decides how quickly the weight can react.',
          'Setengah lebar jendela. Nilai ini menentukan seberapa cepat bobot dapat menyesuaikan diri.',
        ],
        unit: '',
        decimals: 0,
        slider: { min: 0, max: 60, step: 1, start: 40 },
      },
      d: {
        latex: 'd_n',
        name: ['one sample of the record', 'satu sampel rekaman'],
        meaning: [
          'Ground motion at the chosen moment. Move it along the record.',
          'Gerakan tanah pada saat yang dipilih. Geser di sepanjang rekaman.',
        ],
        unit: '',
        decimals: 2,
        slider: { min: 0, max: 239, step: 1, start: 110, moves: 'n' },
      },
      s: {
        latex: '\\tilde d_n',
        name: ['the sample after balancing', 'sampel setelah diseimbangkan'],
        meaning: [
          'The same moment in units of its own surroundings.',
          'Saat yang sama, dinyatakan dalam satuan keadaan di sekitarnya.',
        ],
        unit: '',
        decimals: 2,
      },
    },
    calculate: v => {
      if (v.kN !== v.N) {
        v.kN = v.N;
        v.W = QUAKE_RECORD.map((_, n) => {
          let s = 0;
          let k = 0;
          for (let j = Math.max(0, n - v.N); j <= Math.min(239, n + v.N); j++) {
            s += Math.abs(QUAKE_RECORD[j]);
            k++;
          }
          return s / k || 1e-9;
        });
        v.D = QUAKE_RECORD.map((d, n) => d / v.W[n]);
      }
      v.d = QUAKE_RECORD[v.n];
      v.w = v.W[v.n];
      v.s = v.D[v.n];
    },
    numbers: v =>
      `\\tilde d_n=\\frac{${mathNumber(v.d, 2)}}{${mathNumber(v.w, 2)}}=${mathNumber(v.s, 2)}`,
    goal: {
      task: [
        'Shrink the window until only the signs of the record are left. You have rebuilt the one-bit method.',
        'Kecilkan jendela sampai hanya tanda positif dan negatif yang tersisa. Anda baru saja membuat ulang metode one-bit.',
      ],
      solved: v => v.N === 0,
    },
    derivation: [
      {
        text: [
          'Measure how loud the surroundings are with a mean of absolute values, so that plus and minus do not cancel.',
          'Ukur seberapa ramai keadaan di sekitarnya dengan rata-rata nilai mutlak, agar nilai positif dan negatif tidak saling menghapus.',
        ],
        latex: 'w_n=\\frac{1}{2N+1}\\sum_{j=n-N}^{n+N}|d_j|',
      },
      {
        text: [
          'Divide each sample by its own weight.',
          'Bagi setiap sampel dengan bobotnya sendiri.',
        ],
        latex: '\\tilde d_n=\\frac{d_n}{w_n}',
      },
      {
        text: [
          'Smallest window: every sample is divided by its own size. Only the sign is left.',
          'Jendela terkecil: setiap sampel dibagi dengan besarnya sendiri. Hanya tandanya yang tersisa.',
        ],
        latex: 'N=0\\;\\Rightarrow\\;\\tilde d_n=\\frac{d_n}{|d_n|}=\\pm1',
      },
      {
        text: [
          'Very wide window: the weight is constant and nothing changes, so the earthquake stays.',
          'Jendela sangat lebar: bobotnya tetap dan tidak ada yang berubah, sehingga gempa tetap ada.',
        ],
        latex: 'N\\to\\infty\\;\\Rightarrow\\;\\tilde d_n\\propto d_n',
      },
      {
        text: [
          'In between, a common choice covers about half of the longest period you want to keep.',
          'Di antara keduanya, pilihan yang umum adalah sekitar setengah dari periode terpanjang yang ingin dipertahankan.',
        ],
        latex: '(2N+1)\\,\\Delta t\\approx\\tfrac12\\,T_{\\max}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const toX = i => 10 + ((width - 20) * i) / 239;
      const a = height * 0.28;
      const b = height * 0.76;
      const S = height * 0.034;
      const Z = Math.min(height * 0.075, (height * 0.2) / Math.max(...values.D.map(Math.abs)));
      const l = toX(Math.max(0, values.n - values.N));
      const r = toX(Math.min(239, values.n + values.N));
      drawBox(ctx, l, height * 0.03, Math.max(3, r - l), height * 0.5, colors.N, 0.18);
      drawLine(
        ctx,
        QUAKE_RECORD.map((d, i) => [toX(i), a - d * S]),
        theme.ink,
        1.8,
      );
      drawLine(
        ctx,
        values.W.map((d, i) => [toX(i), a - d * S]),
        colors.w,
        3,
      );
      drawLine(
        ctx,
        [
          [10, b],
          [width - 10, b],
        ],
        theme.line,
        1,
      );
      drawLine(
        ctx,
        values.D.map((d, i) => [toX(i), b - d * Z]),
        colors.s,
        1.8,
      );
      drawSpan(
        ctx,
        values.n + values.N > 239 ? l : toX(values.n),
        values.n + values.N > 239 ? toX(values.n) : Math.max(r, toX(values.n) + 2),
        height * 0.51,
        colors.N,
      );
      drawDot(ctx, toX(values.n), a - values.d * S, 7, colors.d, theme.pan);
      drawDot(ctx, toX(values.n), b - values.s * Z, 7, colors.s, theme.pan);
      drawDashed(
        ctx,
        [
          [toX(values.n), a - values.d * S],
          [toX(values.n), b - values.s * Z],
        ],
        theme.soft,
        1.5,
      );
      drawText(ctx, L('earthquake', 'gempa'), toX(103), 15, theme.ink);
      return {
        w: [toX(Math.max(8, values.n - 18)), a - values.W[Math.max(8, values.n - 18)] * S],
        N: [(toX(values.n) + (values.n + values.N > 239 ? l : r)) / 2, height * 0.51],
        d: [toX(values.n), a - values.d * S],
        s: [toX(values.n), b - values.s * Z],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{w}=\\frac{@3{d_1}+@3{d_2}+@3{d_3}}{3}',
          text: [
            'An average is a fair share. Pour three glasses together and fill them again equally: every glass now holds the sum divided by three. We want such a number for a piece of record, to say how loud it is there.',
            'Rata-rata adalah pembagian yang adil. Tuangkan isi tiga gelas menjadi satu lalu isi lagi sama banyak: setiap gelas kini berisi jumlahnya dibagi tiga. Kita memerlukan angka seperti ini untuk sepotong rekaman, agar tahu seberapa keras guncangannya di sana.',
          ],
          slider: {
            name: ['second glass', 'gelas kedua'],
            min: 0,
            max: 10,
            step: 1,
            start: 9,
            decimals: 0,
            unit: '',
          },
          numbers: k => `w=\\frac{4+${k}+5}{3}=${mathNumber((9 + k) / 3, 1)}`,
        },
        {
          latex: '@1{w}=\\frac{@+{|}@3{d_1}@+{|}+@+{|}@3{d_2}@+{|}+@+{|}@3{d_3}@+{|}}{3}',
          text: [
            'Ground motion goes up and down, so samples can be negative. A plain average lets plus and minus cancel, and a violent record can look silent. Count only the size of each sample: the bars | | drop the minus sign, and the average tells the truth again.',
            'Gerak tanah naik dan turun, jadi sampelnya bisa negatif. Rata-rata biasa membuat plus dan minus saling menghapus, sehingga rekaman yang keras dapat terlihat sunyi. Hitung hanya besar setiap sampel: tanda | | menghilangkan tanda minus, dan rata-ratanya kembali benar.',
          ],
          slider: {
            name: ['second sample', 'sampel kedua'],
            min: -10,
            max: -1,
            step: 1,
            start: -9,
            decimals: 0,
            unit: '',
          },
          numbers: k =>
            `\\frac{4${k}+5}{3}=${mathNumber((9 + k) / 3, 1)}\\qquad\\frac{4+${-k}+5}{3}=${mathNumber((9 - k) / 3, 1)}`,
        },
        {
          latex: '@1{w_{@+{n}}}=\\frac{1}{@+{2@2{N}+1}}@+{\\sum_{j=n-N}^{n+N}}|@3{d_j}|',
          text: [
            'A record has thousands of samples, and its loudness changes. So let the average travel. At sample n take N neighbours on the left, N on the right and the sample itself: 2N + 1 in total. The sign Σ is only short for “add them all up”.',
            'Rekaman berisi ribuan sampel dan kerasnya berubah-ubah. Jadi, biarkan rata-ratanya berjalan. Pada sampel n, ambil N tetangga di kiri, N di kanan, dan sampel itu sendiri: totalnya 2N + 1. Tanda Σ hanya singkatan dari “jumlahkan semuanya”.',
          ],
          slider: {
            name: ['samples on each side', 'sampel di setiap sisi'],
            min: 1,
            max: 40,
            step: 1,
            start: 12,
            decimals: 0,
            unit: '',
          },
          numbers: k => `2N+1=2\\times${k}+1=${2 * k + 1}`,
        },
        {
          latex:
            '@1{w_n}=\\frac{1}{2@2{N}+1}\\sum_{j=n-N}^{n+N}|@3{d_j}|\\qquad@+{@4{\\tilde d_n}=\\frac{@3{d_n}}{@1{w_n}}}',
          text: [
            'Now use the loudness as a volume control. Divide each sample by the average around it: where the earthquake shouts, you divide by a large number, where the noise whispers, by a small one. Every hour now has the same say, which is what the correlation in the next section needs.',
            'Sekarang gunakan kerasnya guncangan sebagai pengatur volume. Bagi setiap sampel dengan rata-rata di sekitarnya: di tempat gempa berteriak, pembaginya besar, di tempat noise berbisik, pembaginya kecil. Setiap jam kini memiliki suara yang sama, dan itulah yang diperlukan oleh korelasi pada bagian berikutnya.',
          ],
          slider: {
            name: ['samples on each side', 'sampel di setiap sisi'],
            min: 1,
            max: 40,
            step: 1,
            start: 12,
            decimals: 0,
            unit: '',
          },
          numbers: k => `2N+1=${2 * k + 1}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (stage < 2) {
          const v = [4, value, 5];
          const q = stage ? clamp(0.5 + 1.3 * sin(time * 1.1), 0, 1) : 1;
          const z = stage ? height * 0.5 : height * 0.82;
          const u = (stage ? height * 0.4 : height * 0.68) / 10;
          const b = Math.min(80, width * 0.16);
          const toX = j => width * 0.5 + (j - 1) * b * 1.6;
          const f = stage ? 0 : clamp(0.5 + 1.2 * sin(time * 0.9), 0, 1);
          const s = v.map(a => (a < 0 ? a * (1 - 2 * q) : a));
          const m = s.reduce((a, b) => a + b) / 3;
          drawLine(
            ctx,
            [
              [20, z],
              [width - 20, z],
            ],
            theme.soft,
            1.5,
          );
          s.forEach((a, j) => {
            const y = a + (m - a) * f;
            if (stage) {
              drawBox(
                ctx,
                toX(j) - b / 2,
                z - Math.max(0, y) * u,
                b,
                Math.abs(y) * u,
                colors[3],
                0.75,
              );
              if (v[j] < 0) {
                drawDashed(
                  ctx,
                  [
                    [toX(j) - b / 2, z],
                    [toX(j) - b / 2, z - v[j] * u],
                    [toX(j) + b / 2, z - v[j] * u],
                    [toX(j) + b / 2, z],
                  ],
                  colors[3],
                  2,
                );
              }
            } else {
              drawBox(ctx, toX(j) - b / 2 + 4, z - y * u, b - 8, y * u, colors[3], 0.6);
              drawLine(
                ctx,
                [
                  [toX(j) - b / 2, z - 10 * u],
                  [toX(j) - b / 2 + 4, z],
                  [toX(j) + b / 2 - 4, z],
                  [toX(j) + b / 2, z - 10 * u],
                ],
                theme.ink,
                2.5,
              );
            }
            drawText(
              ctx,
              formatNumber(v[j]),
              toX(j),
              stage && v[j] < 0 ? z - v[j] * u + 18 : z + 20,
              colors[3],
              'center',
            );
          });
          drawDashed(
            ctx,
            [
              [toX(0) - b * 0.8, z - m * u],
              [toX(2) + b * 0.8, z - m * u],
            ],
            colors[1],
            3,
          );
          drawText(ctx, formatNumber(m, 1), toX(2) + b * 0.85, z - m * u + 5, colors[1]);
          return { 1: [toX(0) - b * 0.8, z - m * u], 3: [toX(1), z - s[1] * u * 0.5] };
        }
        const M = 240;
        const a = 14;
        const W = width - 28;
        const toX = j => a + (W * j) / (M - 1);
        const g = height * (stage === 2 ? 0.45 : 0.28);
        const u = height * (stage === 2 ? 0.045 : 0.027);
        const wn = j => {
          let s = 0;
          let n = 0;
          for (let q = j - value; q <= j + value; q++) {
            if (q >= 0 && q < M) {
              s += Math.abs(QUAKE_RECORD[q]);
              n++;
            }
          }
          return s / n;
        };
        const wt = QUAKE_RECORD.map((_, j) => wn(j));
        const n = Math.floor((time * 28) % M);
        const l = toX(Math.max(0, n - value));
        const r = toX(Math.min(M - 1, n + value));
        drawBox(
          ctx,
          l,
          g - height * (stage === 2 ? 0.36 : 0.2),
          r - l,
          height * (stage === 2 ? 0.72 : 0.4),
          colors[2],
          0.16,
        );
        drawLine(
          ctx,
          QUAKE_RECORD.map((d, j) => [toX(j), g - d * u]),
          theme.ink,
          1.8,
        );
        drawLine(
          ctx,
          wt.slice(0, n + 1).map((d, j) => [toX(j), g - d * u]),
          colors[1],
          3,
        );
        drawDot(ctx, toX(n), g - QUAKE_RECORD[n] * u, 6, colors[3], theme.pan);
        drawSpan(
          ctx,
          toX(n),
          Math.max(toX(n) + 2, r),
          g + height * (stage === 2 ? 0.36 : 0.2),
          colors[2],
        );
        const o = {
          1: [toX(n), g - wt[n] * u],
          2: [(toX(n) + r) / 2, g + height * (stage === 2 ? 0.36 : 0.2)],
          3: [toX(n), g - QUAKE_RECORD[n] * u],
        };
        if (stage === 3) {
          const y = height * 0.77;
          const e = j => clamp(QUAKE_RECORD[j] / wt[j], -3, 3) * height * 0.06;
          drawLine(
            ctx,
            [
              [a, y],
              [width - a, y],
            ],
            theme.line,
            1.5,
          );
          drawLine(
            ctx,
            QUAKE_RECORD.slice(0, n + 1).map((d, j) => [toX(j), y - e(j)]),
            colors[4],
            1.8,
          );
          drawDashed(
            ctx,
            [
              [toX(n), g],
              [toX(n), y],
            ],
            theme.soft,
            1.5,
          );
          drawDot(ctx, toX(n), y - e(n), 6, colors[4], theme.pan);
          o[4] = [toX(n), y - e(n)];
        } else {
          drawDot(ctx, toX(n), g - wt[n] * u, 5, colors[1], theme.pan);
        }
        return o;
      },
    },
  });
}
