// Equation 15: What does a single measurement see?

{
  const absorbingLayer = (z, c) => 0.01 + 0.09 * Math.exp(-square((z - c) / 0.45));

  const kernelShape = (f, z) => {
    const s = 0.75 / f;
    return (z / s) * Math.exp(1 - z / s);
  };

  const kernelAverage = (f, n) => {
    let a = 0;
    let b = 0;
    for (let j = 0; j < n; j++) {
      const z = (6 * (j + 0.5)) / n;
      const k = kernelShape(f, z);
      a += k * absorbingLayer(z, 2.6);
      b += k;
    }
    return a / b;
  };

  addEquation({
    id: 'm-avg',
    menuName: ['Kernels', 'Kernel'],
    title: ['15. What does a single measurement see?', '15. Apa yang dilihat satu pengukuran?'],
    intro: [
      'Every map value on this site is a weighted average, exactly like a course grade in which the exam counts more than the homework. The kernel is the list of weights.',
      'Setiap nilai peta di situs ini adalah rata-rata berbobot, sama seperti nilai kuliah ketika ujian berbobot lebih besar daripada tugas. Kernel adalah daftar bobotnya.',
    ],
    latex:
      '@q{Q_c^{-1}(f)}=\\frac{\\int|@K{K_f(z)}|\\;@m{Q_c^{-1}(z)}\\;d@z{z}}{\\int|@K{K_f(z)}|\\;d@z{z}}',
    symbols: {
      q: {
        latex: 'Q_c^{-1}(f)',
        name: ['the measured average', 'rata-rata yang terukur'],
        meaning: [
          'One number for each frequency. It can never be larger than the strongest layer.',
          'Satu angka untuk setiap frekuensi. Nilainya tidak pernah melebihi lapisan terkuat.',
        ],
        unit: '',
        decimals: 3,
      },
      K: {
        latex: 'K_f(z)',
        name: ['the weights', 'bobot'],
        meaning: [
          'How strongly each depth counts at this frequency. Low frequencies reach deeper. The slider changes the frequency.',
          'Seberapa besar pengaruh tiap kedalaman pada frekuensi ini. Frekuensi rendah menjangkau lebih dalam. Penggeser mengubah frekuensinya.',
        ],
        unit: 'Hz',
        decimals: 2,
        slider: { min: 0.15, max: 2, step: 0.05, start: 1.5, moves: 'f' },
      },
      m: {
        latex: 'Q_c^{-1}(z)',
        name: ['the true profile', 'profil sebenarnya'],
        meaning: [
          'Attenuation at each depth. The slider moves the absorbing layer.',
          'Atenuasi di setiap kedalaman. Penggeser memindahkan lapisan penyerap.',
        ],
        unit: 'km',
        decimals: 1,
        slider: { min: 0.5, max: 5, step: 0.1, start: 2.6, moves: 'c' },
      },
      z: {
        latex: 'z',
        name: ['depth', 'kedalaman'],
        meaning: [
          'The integral visits every depth, from the surface down.',
          'Integral melewati setiap kedalaman, dari permukaan ke bawah.',
        ],
        unit: 'km',
        decimals: 1,
      },
    },
    calculate: v => {
      let a = 0;
      let b = 0;
      for (let z = 0.02; z < 6; z += 0.04) {
        const k = kernelShape(v.f, z);
        a += k * absorbingLayer(z, v.c);
        b += k;
      }
      v.q = a / b;
      v.K = v.f;
      v.m = v.c;
    },
    numbers: v => `Q_c^{-1}(${mathNumber(v.f, 2)}${unit('Hz')})=${mathNumber(v.q, 3)}`,
    goal: {
      task: [
        'Leave the layer where it is and choose the frequency that sees it best.',
        'Biarkan lapisannya dan pilih frekuensi yang paling baik melihatnya.',
      ],
      solved: v => {
        let m = 0;
        for (let f = 0.15; f <= 2.001; f += 0.05) {
          let a = 0;
          let b = 0;
          for (let z = 0.02; z < 6; z += 0.12) {
            const k = kernelShape(f, z);
            a += k * absorbingLayer(z, v.c);
            b += k;
          }
          m = Math.max(m, a / b);
        }
        return Math.abs(v.c - 2.6) < 0.01 && v.q > m * 0.985;
      },
    },
    derivation: [
      {
        text: [
          'A weighted mean of a few values g. Dividing by the sum of the weights makes the scale of the weights irrelevant.',
          'Rata-rata berbobot dari beberapa nilai g. Pembagian dengan jumlah bobot membuat skala bobot tidak berpengaruh.',
        ],
        latex: '\\bar g=\\frac{\\sum_k w_k\\,g_k}{\\sum_k w_k}',
      },
      {
        text: [
          'Depth is continuous, so the sums become integrals and the weights become a kernel.',
          'Kedalaman bersifat kontinu, sehingga penjumlahan berubah menjadi integral dan bobot berubah menjadi kernel.',
        ],
        latex: 'Q_c^{-1}(f)=\\frac{\\int|K_f(z)|\\,Q_c^{-1}(z)\\,dz}{\\int|K_f(z)|\\,dz}',
      },
      {
        text: [
          'A pair of stations does the same across the map, with an area in place of a depth.',
          'Sepasang stasiun melakukan hal yang sama pada peta, dengan luas sebagai pengganti kedalaman.',
        ],
        latex: 'Q_c^{-1}(s_i,s_j)=\\frac{\\iint K\\,Q_c^{-1}(x,y)\\,dx\\,dy}{\\iint K\\,dx\\,dy}',
      },
      {
        text: [
          'Back on a computer, each measurement is one row of G that adds up to 1. The solution is the inversion of section 13.',
          'Di komputer, setiap pengukuran menjadi satu baris G yang jumlahnya 1. Penyelesaiannya adalah inversi pada bagian 13.',
        ],
        latex: 'G_{jk}=\\frac{K_{jk}}{\\sum_kK_{jk}},\\qquad d=G\\,m',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const toY = z => 14 + ((height - 34) * z) / 6;
      const l = 30;
      const W = (width - l - 14) / 3;
      const zz = (time * 0.9) % 6;
      const P = sampleCurve(z => z, 0, 6, 90).map(([z]) => z);
      const col = (X, f, k, o) => {
        ctx.globalAlpha = o;
        ctx.beginPath();
        ctx.moveTo(X, toY(0));
        P.forEach(z => ctx.lineTo(X + f(z) * (W - 22), toY(z)));
        ctx.lineTo(X, toY(6));
        ctx.closePath();
        ctx.fillStyle = k;
        ctx.fill();
        ctx.globalAlpha = 1;
        drawLine(
          ctx,
          P.map(z => [X + f(z) * (W - 22), toY(z)]),
          k,
          2.5,
        );
        drawLine(
          ctx,
          [
            [X, toY(0)],
            [X, toY(6)],
          ],
          theme.soft,
          1.5,
        );
      };
      const a = l + 4;
      const b = a + W;
      const d = b + W;
      const M = z => absorbingLayer(z, values.c) * 10;
      const k = z => kernelShape(values.f, z);
      for (let z = 0; z <= 6; z += 2) {
        drawText(ctx, formatNumber(z), l - 6, toY(z) + 5, theme.soft, 'right');
      }
      col(a, M, colors.m, 0.35);
      col(b, k, colors.K, 0.35);
      col(d, z => M(z) * k(z), colors.q, 0.45);
      drawText(ctx, '×', b - 13, toY(3), theme.ink, 'center');
      drawText(ctx, '=', d - 13, toY(3), theme.ink, 'center');
      drawLine(
        ctx,
        [
          [a, toY(zz)],
          [width - 12, toY(zz)],
        ],
        colors.z,
        2,
      );
      drawDot(ctx, a, toY(zz), 6, colors.z, theme.pan);
      const g = d + values.q * 10 * (W - 22);
      drawDashed(
        ctx,
        [
          [g, toY(0)],
          [g, toY(6)],
        ],
        theme.ink,
        2.5,
      );
      values.z = zz;
      return {
        q: [g, toY(0.5)],
        K: [b + k(0.75 / values.f) * (W - 22), toY(Math.min(5.8, 0.75 / values.f))],
        m: [a + M(values.c) * (W - 22), toY(values.c)],
        z: [a, toY(zz)],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{\\bar g}=\\frac{@3{g_1}+@3{g_2}}{2}',
          text: [
            'A course ends with an exam and homework. If both count the same, your grade is the plain average: add them and divide by two.',
            'Sebuah mata kuliah diakhiri dengan ujian dan tugas. Jika keduanya dihitung sama, nilai Anda adalah rata-rata biasa: jumlahkan lalu bagi dua.',
          ],
          slider: {
            name: ['exam', 'ujian'],
            min: 0,
            max: 100,
            step: 5,
            start: 60,
            decimals: 0,
            unit: '',
          },
          numbers: k => `\\bar g=\\frac{${k}+90}{2}=${mathNumber((k + 90) / 2, 1)}`,
        },
        {
          latex:
            '@1{\\bar g}=\\frac{@+{@2{w_1}}\\,@3{g_1}+@+{@2{w_2}}\\,@3{g_2}}{@+{@2{w_1}+@2{w_2}}}',
          text: [
            'Usually the exam counts more, say three times. Then treat it as if you had written it three times: multiply by its weight, 3, and divide by the number of grades you now have, 3 + 1. In the picture the weight is the width of the bar. The grade moves toward the wide one.',
            'Biasanya ujian dihitung lebih besar, misalnya tiga kali. Anggap saja Anda menempuhnya tiga kali: kalikan dengan bobotnya, 3, lalu bagi dengan jumlah nilai yang sekarang ada, 3 + 1. Pada gambar, bobot adalah lebar batang. Nilai akhir bergeser ke arah batang yang lebar.',
          ],
          slider: {
            name: ['weight of the exam', 'bobot ujian'],
            min: 1,
            max: 9,
            step: 1,
            start: 3,
            decimals: 0,
            unit: '',
          },
          numbers: k =>
            `\\bar g=\\frac{${k}\\cdot60+1\\cdot90}{${k}+1}=${mathNumber((60 * k + 90) / (k + 1), 1)}`,
        },
        {
          latex:
            '@1{Q_c^{-1}(@+{f})}=\\frac{@+{\\sum_k}@2{w_k}\\,@+{@3{Q_k^{-1}}}}{@+{\\sum_k}@2{w_k}}',
          text: [
            'Now the ground. A wave does not see one depth, it feels many layers at once. The “grades” are the attenuation of each layer. The “weights” say how strongly the wave shakes that layer. Your measurement is the final grade, and the ground never shows you the single ones. Lower the frequency and the weights move down.',
            'Sekarang bawah tanah. Gelombang tidak melihat satu kedalaman saja, ia merasakan banyak lapisan sekaligus. “Nilainya” adalah atenuasi setiap lapisan. “Bobotnya” menyatakan seberapa kuat gelombang mengguncang lapisan itu. Pengukuran Anda adalah nilai akhir, dan bumi tidak pernah menunjukkan nilai satu per satu. Turunkan frekuensinya dan bobotnya bergeser ke bawah.',
          ],
          slider: {
            name: ['frequency', 'frekuensi'],
            min: 0.2,
            max: 2,
            step: 0.05,
            start: 0.8,
            decimals: 2,
            unit: 'Hz',
          },
          numbers: k =>
            `Q_c^{-1}(${mathNumber(k, 2)}${unit('Hz')})=${mathNumber(kernelAverage(k, 6), 3)}`,
        },
        {
          latex:
            '@1{Q_c^{-1}(f)}=\\frac{@+{\\int}@2{|K_f(z)|}\\,@3{Q_c^{-1}(z)}\\,@+{d@4{z}}}{@+{\\int}@2{|K_f(z)|}\\,@+{d@4{z}}}',
          text: [
            'Slice the layers thinner and thinner. The bars melt into curves, the sums into integrals over the depth z, and the list of weights into the kernel K. Every frequency has its own kernel and gives its own average. Measure at many frequencies and you can work out the profile behind them, with the inversion from section 13.',
            'Iris lapisannya makin tipis. Batang-batangnya melebur menjadi kurva, penjumlahannya menjadi integral terhadap kedalaman z, dan daftar bobotnya menjadi kernel K. Setiap frekuensi memiliki kernel sendiri dan memberikan rata-ratanya sendiri. Ukur pada banyak frekuensi dan profil di baliknya dapat dihitung dengan inversi dari bagian 13.',
          ],
          slider: {
            name: ['frequency', 'frekuensi'],
            min: 0.2,
            max: 2,
            step: 0.05,
            start: 0.8,
            decimals: 2,
            unit: 'Hz',
          },
          numbers: k =>
            `Q_c^{-1}(${mathNumber(k, 2)}${unit('Hz')})=${mathNumber(kernelAverage(k, 120), 3)}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (stage < 2) {
          const g = [stage ? 60 : value, 90];
          const W = stage ? [value, 1] : [1, 1];
          const tot = W[0] + W[1];
          const a = width * 0.14;
          const B = width * 0.7;
          const b = height * 0.84;
          const u = (height * 0.72) / 100;
          const m = (g[0] * W[0] + g[1] * W[1]) / tot;
          const f = clamp(0.5 + 1.2 * sin(time * 0.9), 0, 1);
          const X1 = a + (B * W[0]) / tot;
          drawLine(
            ctx,
            [
              [a - 14, b],
              [a + B + 14, b],
            ],
            theme.ink,
            2,
          );
          [
            [a, X1, 0],
            [X1, a + B, 1],
          ].forEach(([p, q, j]) => {
            const v = g[j] + (m - g[j]) * f;
            drawBox(ctx, p + 2, b - v * u, q - p - 4, v * u, colors[3], j ? 0.45 : 0.75);
            drawDashed(
              ctx,
              [
                [p + 2, b],
                [p + 2, b - g[j] * u],
                [q - 2, b - g[j] * u],
                [q - 2, b],
              ],
              colors[3],
              1.8,
            );
            drawText(ctx, formatNumber(g[j]), (p + q) / 2, b - 12, theme.ink, 'center');
          });
          if (stage) {
            drawSpan(ctx, a + 2, X1 - 2, b + 16, colors[2]);
            drawSpan(ctx, X1 + 2, a + B - 2, b + 16, colors[2]);
          }
          drawDashed(
            ctx,
            [
              [a - 20, b - m * u],
              [a + B + 20, b - m * u],
            ],
            colors[1],
            3,
          );
          drawText(ctx, formatNumber(m, 1), a + B + 24, b - m * u + 5, colors[1]);
          return {
            1: [a - 20, b - m * u],
            ...(stage ? { 2: [(a + X1) / 2, b + 16] } : {}),
            3: [(a + X1) / 2, b - g[0] * u * 0.6],
          };
        }
        const n = stage === 2 ? 6 : 150;
        const l = 30;
        const W = (width - l - 14) / 3;
        const toY = z => 12 + ((height - 30) * z) / 6;
        const q = kernelAverage(value, stage === 2 ? 6 : 120);
        const dz = 6 / n;
        const z0 = (time * 0.9) % 6;
        const a = l + 4;
        const b = a + W;
        const d = b + W;
        const V = W - 24;
        for (let z = 0; z <= 6; z += 2) {
          drawText(ctx, formatNumber(z), l - 6, toY(z) + 5, theme.soft, 'right');
        }
        for (let j = 0; j < n; j++) {
          const z = (j + 0.5) * dz;
          const g = absorbingLayer(z, 2.6) * 10;
          const e = kernelShape(value, z);
          const y = toY(j * dz);
          const H = toY(dz) - toY(0) - (stage === 2 ? 3 : -0.4);
          const on = Math.abs(z - z0) < dz / 2 && stage === 2;
          drawBox(ctx, a, y, g * V, H, colors[3], on ? 1 : 0.6);
          drawBox(ctx, b, y, e * V, H, colors[2], on ? 1 : 0.6);
          drawBox(ctx, d, y, g * e * V, H, colors[1], on ? 1 : 0.6);
        }
        for (const p of [a, b, d]) {
          drawLine(
            ctx,
            [
              [p, toY(0)],
              [p, toY(6)],
            ],
            theme.soft,
            1.5,
          );
        }
        drawText(ctx, '×', b - 12, toY(3), theme.ink, 'center');
        drawText(ctx, '=', d - 12, toY(3), theme.ink, 'center');
        drawDashed(
          ctx,
          [
            [d + q * 10 * V, toY(0)],
            [d + q * 10 * V, toY(6)],
          ],
          theme.ink,
          2.5,
        );
        if (stage === 3) {
          drawLine(
            ctx,
            [
              [a, toY(z0)],
              [width - 12, toY(z0)],
            ],
            colors[4],
            2,
          );
          drawDot(ctx, a, toY(z0), 6, colors[4], theme.pan);
        }
        return {
          1: [d + q * 10 * V, toY(0.4)],
          2: [
            b + kernelShape(value, Math.min(5.5, 0.75 / value)) * V * 0.8,
            toY(Math.min(5.6, 0.75 / value)),
          ],
          3: [a + V * 0.8, toY(2.6)],
          ...(stage === 3 ? { 4: [a, toY(z0)] } : {}),
        };
      },
    },
  });
}
