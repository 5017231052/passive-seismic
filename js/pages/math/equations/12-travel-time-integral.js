// Equation 12: What does a path add up?

{
  // share of the straight path that crosses the slow body
  const slowShare = (a, b) => {
    let n = 0;
    for (let i = 0; i < 200; i++) {
      const s = (i + 0.5) / 200;
      const X = 12 * s;
      const Y = a + (b - a) * s;
      if (X > 4 && X < 8 && Y > 2 && Y < 5) {
        n++;
      }
    }
    return n / 200;
  };

  // slow body on the map: speed at (s,y) for period T
  const speedAt = (s, y, T = 2) =>
    2.5 - 1.5 * exp(-(((s - 0.55) / 0.17) ** 2) - ((y - 0.5) / 0.3) ** 2) * (1 - (T - 2) / 9);

  const pathHeight = s => 0.72 - 0.42 * s;

  const pathTime = (T, n = 300) => {
    let q = 0;
    for (let j = 0; j < n; j++) {
      const s = (j + 0.5) / n;
      q += 12 / n / speedAt(s, pathHeight(s), T);
    }
    return q;
  };

  addEquation({
    id: 'm-tomo',
    menuName: ['Travel-time integral', 'Integral waktu tempuh'],
    title: ['12. What does a path add up?', '12. Apa yang dijumlahkan sebuah lintasan?'],
    intro: [
      'Real rock is not uniform, so the first equation becomes an integral. The path walks through the map and collects a little time in every cell. Slow cells cost more.',
      'Batuan sebenarnya tidak homogen, sehingga persamaan pertama berubah menjadi integral. Lintasan melewati peta dan mengumpulkan sedikit waktu di setiap sel. Sel yang lambat memerlukan waktu lebih banyak.',
    ],
    latex: '@t{t_{ij}(T)}=\\int_{@i{i}}^{@j{\\,j}}\\frac{@s{ds}}{@U{U(x,y,T)}}',
    symbols: {
      t: {
        latex: 't_{ij}',
        name: ['travel time from i to j', 'waktu tempuh dari i ke j'],
        meaning: [
          'Everything the path has collected. This is the number that FTAN measures for one period T.',
          'Semua waktu yang dikumpulkan lintasan. Angka inilah yang diukur FTAN untuk satu periode T.',
        ],
        unit: 's',
        decimals: 2,
      },
      i: {
        latex: 'i',
        name: ['first station', 'stasiun pertama'],
        meaning: [
          'Where the path begins. Move it up and down.',
          'Awal lintasan. Geser ke atas dan ke bawah.',
        ],
        unit: 'km',
        decimals: 1,
        slider: { min: 0.5, max: 6.5, step: 0.1, start: 4.2 },
      },
      j: {
        latex: 'j',
        name: ['second station', 'stasiun kedua'],
        meaning: ['Where the path ends.', 'Akhir lintasan.'],
        unit: 'km',
        decimals: 1,
        slider: { min: 0.5, max: 6.5, step: 0.1, start: 3 },
      },
      s: {
        latex: 'ds',
        name: ['one small piece of the path', 'satu potongan kecil lintasan'],
        meaning: [
          'The integral cuts the path into pieces that are short enough to have a single speed.',
          'Integral memotong lintasan menjadi bagian yang cukup pendek sehingga kecepatannya tunggal.',
        ],
        unit: '',
        decimals: 0,
      },
      U: {
        latex: 'U(x,y,T)',
        name: ['speed at each place', 'kecepatan di setiap tempat'],
        meaning: [
          'The map we want. The slider changes the slow body in the middle.',
          'Peta yang dicari. Penggeser mengubah benda lambat di tengah.',
        ],
        unit: 'km/s',
        decimals: 1,
        slider: { min: 0.5, max: 2.5, step: 0.1, start: 1.2 },
      },
    },
    calculate: v => {
      v.L = Math.hypot(12, v.j - v.i);
      v.b = slowShare(v.i, v.j);
      v.t = v.L * ((1 - v.b) / 2.5 + v.b / v.U);
    },
    withValue: ['t', 'i', 'j', 'U'],
    numbers: v =>
      `t_{ij}=\\frac{${mathNumber(v.L * (1 - v.b), 1)}}{${mathNumber(2.5, 1)}}+\\frac{${mathNumber(v.L * v.b, 1)}}{${mathNumber(v.U, 1)}}=${mathNumber(v.t, 2)}${unit('s')}`,
    goal: {
      task: [
        'Move the stations so that the path misses the slow body completely.',
        'Pindahkan stasiun sampai lintasannya sama sekali tidak melewati benda lambat.',
      ],
      solved: v => v.b === 0,
    },
    derivation: [
      {
        text: [
          'One piece of the path costs its length divided by the local speed.',
          'Satu potongan lintasan memerlukan waktu sebesar panjangnya dibagi kecepatan setempat.',
        ],
        latex: 'dt=\\frac{ds}{U(x,y)}',
      },
      {
        text: [
          'A computer uses cells. The integral becomes a sum over the cells k that the path crosses.',
          'Komputer menggunakan sel. Integral berubah menjadi penjumlahan sel k yang dilewati lintasan.',
        ],
        latex: 't_{ij}=\\sum_k\\frac{\\ell_k}{U_k}',
      },
      {
        text: [
          'Speed sits in the denominator, which is awkward. Slowness, one over speed, makes the sum linear.',
          'Kecepatan berada di penyebut, sehingga sulit diolah. Slowness, yaitu satu dibagi kecepatan, membuat penjumlahan ini linear.',
        ],
        latex: 'm_k=\\frac{1}{U_k}\\;\\Rightarrow\\; t_{ij}=\\sum_k\\ell_k\\,m_k',
      },
      {
        text: [
          'Write all paths below each other. Each row of G holds the lengths of one path.',
          'Tuliskan semua lintasan secara berurutan ke bawah. Setiap baris G berisi panjang satu lintasan.',
        ],
        latex: 'd=G\\,m,\\qquad G_{pk}=\\ell_k^{(p)}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const H = height * 0.72;
      const q = Math.min((width - 60) / 12, (H - 10) / 7);
      const l = (width - 12 * q) / 2;
      const toX = a => l + a * q;
      const toY = b => 6 + b * q;
      const cs = u =>
        mixColors(theme.pan, u >= 2.45 ? velocityColor(-0.45) : velocityColor((2.5 - u) / 2), 1);
      for (let a = 0; a < 12; a++) {
        for (let b = 0; b < 7; b++) {
          const s = a >= 4 && a < 8 && b >= 2 && b < 5;
          ctx.fillStyle = cs(s ? values.U : 2.5);
          ctx.fillRect(toX(a) + 1, toY(b) + 1, q - 2, q - 2);
        }
      }
      const A = [toX(0), toY(values.i)];
      const B = [toX(12), toY(values.j)];
      const p = s => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s];
      drawLine(ctx, [A, B], theme.ink, 3);
      const n = 24;
      const f = Math.floor(((time * 0.3) % 1) * n);
      drawLine(ctx, [p(f / n), p((f + 1) / n)], colors.s, 9);
      drawDot(ctx, ...p(0.5), 0, theme.ink);
      drawTriangle(ctx, A[0] - 4, A[1], 11, colors.i, theme.pan);
      drawTriangle(ctx, B[0] + 4, B[1], 11, colors.j, theme.pan);
      const y = H + height * 0.1;
      const W = width - 40;
      let k = 20;
      let g = ((time * 0.3) % 1) * n;
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) / n;
        const a = 12 * s;
        const b = values.i + (values.j - values.i) * s;
        const sl = a > 4 && a < 8 && b > 2 && b < 5;
        const d = ((values.L / n / (sl ? values.U : 2.5)) * W) / 12;
        if (i <= g || reducedMotion) {
          drawBox(
            ctx,
            k,
            y,
            Math.max(1, d - 1.5),
            height * 0.09,
            i === f ? colors.s : sl ? velocityColor((2.5 - values.U) / 2) : velocityColor(-0.45),
          );
        }
        k += d;
      }
      drawLine(
        ctx,
        [
          [20, y + height * 0.09 + 5],
          [k, y + height * 0.09 + 5],
        ],
        colors.t,
        4,
      );
      return {
        t: [k, y + height * 0.09 + 5],
        i: [A[0] - 4, A[1] - 9],
        j: [B[0] + 4, B[1] - 9],
        s: p((f + 0.5) / n),
        U: [toX(6.5), toY(2.5)],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{t}=\\frac{@4{d}}{@5{v}}',
          text: [
            'Back to the car. One road, one speed, one division. This is all you need as long as the whole trip looks the same.',
            'Kembali ke mobil. Satu jalan, satu kecepatan, satu pembagian. Ini sudah cukup selama seluruh perjalanan keadaannya sama.',
          ],
          slider: {
            name: DISTANCE_NAME,
            min: 20,
            max: 120,
            step: 10,
            start: 120,
            decimals: 0,
            unit: 'km',
          },
          numbers: k => `t=\\frac{${k}}{100}=${mathNumber(k / 100, 2)}${unit('h')}`,
        },
        {
          latex: '@1{t}=\\frac{@4{d_1}}{@5{v_1}}@+{+\\frac{@4{d_2}}{@5{v_2}}}',
          text: [
            'Real trips have a motorway and a village. Each part has its own speed, so each part gets its own division, and the times add up. Make the village longer. The distance stays 120 km, but the trip takes more time, because slow kilometres cost more.',
            'Perjalanan nyata melewati jalan tol dan desa. Setiap bagian memiliki kecepatan sendiri, jadi setiap bagian mendapat pembagian sendiri, lalu waktunya dijumlahkan. Perpanjang bagian desanya. Jaraknya tetap 120 km, tetapi perjalanannya lebih lama, karena kilometer yang lambat lebih mahal.',
          ],
          slider: {
            name: ['length of the village', 'panjang desa'],
            min: 0,
            max: 80,
            step: 5,
            start: 30,
            decimals: 0,
            unit: 'km',
          },
          numbers: k =>
            `t=\\frac{${120 - k}}{100}+\\frac{${k}}{40}=${mathNumber((120 - k) / 100 + k / 40, 2)}${unit('h')}`,
        },
        {
          latex: '@1{t}=@+{\\sum_k}\\frac{@4{\\Delta s_k}}{@5{U_k}}',
          text: [
            'Rock changes all the way, so cut the path into many short pieces. In piece k the length is Δs and the speed U. The sign Σ adds up all the small times. The more pieces you use, the better they follow the slow body in the middle, and the total settles down.',
            'Batuan berubah di sepanjang jalan, jadi potong lintasannya menjadi banyak bagian pendek. Pada potongan k panjangnya Δs dan kecepatannya U. Tanda Σ menjumlahkan semua waktu kecil itu. Makin banyak potongan, makin baik potongan itu mengikuti bagian lambat di tengah, dan jumlahnya makin tetap.',
          ],
          slider: {
            name: ['number of pieces', 'jumlah potongan'],
            min: 2,
            max: 30,
            step: 1,
            start: 4,
            decimals: 0,
            unit: '',
          },
          numbers: k => `t=${mathNumber(pathTime(2, k), 2)}${unit('s')}`,
        },
        {
          latex: '@1{t_{@+{ij}}(@+{T})}=@+{\\int_{@2{i}}^{@3{j}}}\\frac{@4{ds}}{@5{U(x,y,T)}}',
          text: [
            'Make the pieces endlessly small and Σ becomes the integral. It starts at station i and ends at station j. The speed depends on the place {x, y} and on the period T, because long waves feel deeper rock. Change T and see the slow body fade: at that depth it is hardly there.',
            'Buat potongannya makin kecil tanpa batas dan Σ berubah menjadi integral. Mulainya di stasiun i dan berakhir di stasiun j. Kecepatannya bergantung pada tempat {x, y} dan pada periode T, karena gelombang panjang merasakan batuan yang lebih dalam. Ubah T dan lihat bagian lambatnya memudar: pada kedalaman itu bagian tersebut hampir tidak ada.',
          ],
          slider: {
            name: PERIOD_NAME,
            min: 2,
            max: 10,
            step: 0.5,
            start: 2,
            decimals: 1,
            unit: 's',
          },
          numbers: k =>
            `t_{ij}(${mathNumber(k, 1)}${unit('s')})=${mathNumber(pathTime(k), 2)}${unit('s')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const a = 26;
        const W = width - 52;
        if (stage < 2) {
          const g = height * 0.4;
          const d2 = stage ? value : 0;
          const d = stage ? 120 : value;
          const T1 = (d - d2) / 2 / 100;
          const T2 = d2 / 40;
          const tot = 2 * T1 + T2;
          const q = (time * 0.42) % (tot + 0.5);
          const n = Math.min(q, tot);
          const s =
            n < T1
              ? n * 100
              : n < T1 + T2
                ? (d - d2) / 2 + (n - T1) * 40
                : (d + d2) / 2 + (n - T1 - T2) * 100;
          const toX = v => a + (W * v) / 120;
          drawRoad(ctx, width, g);
          if (d2) {
            drawBox(ctx, toX((d - d2) / 2), g + 2, toX(d2) - a, 12, colors[5], 0.6);
            for (let j = 0; j < d2 / 12; j++) {
              drawHouse(ctx, toX((d - d2) / 2 + 6 + j * 12), g - 2);
            }
          }
          if (!stage) {
            drawHouse(ctx, toX(d) + 4, g);
          }
          drawCar(ctx, toX(s), g, stage && n > T1 && n < T1 + T2 ? colors[5] : theme.ink);
          drawSpan(ctx, a, toX(d), g + 32, colors[4]);
          const y = height * 0.8;
          const u = W / 3;
          let e = a;
          [
            [T1, 0],
            [T2, 1],
            [T1, 0],
          ].forEach(([v, z]) => {
            if (v) {
              drawBox(ctx, e, y - 9, v * u, 18, z ? colors[5] : colors[4], 0.55);
              e += v * u;
            }
          });
          drawLine(
            ctx,
            [
              [a + n * u, y - 15],
              [a + n * u, y + 15],
            ],
            colors[1],
            4,
          );
          drawText(ctx, formatNumber(n, 2) + ' h', a + n * u + 8, y + 34, colors[1]);
          return { 1: [a + tot * u, y], 4: [toX(d * 0.12), g + 32], 5: [toX(s), g - 20] };
        }
        const T = stage === 3 ? value : 2;
        const n = stage === 2 ? value : 60;
        const H = height * 0.66;
        const toX = s => a + W * s;
        const toY = v => 6 + (H - 6) * v;
        const nx = 26;
        const ny = 11;
        for (let p = 0; p < nx; p++) {
          for (let q = 0; q < ny; q++) {
            const s = (p + 0.5) / nx;
            const v = (q + 0.5) / ny;
            drawBox(
              ctx,
              a + (W * p) / nx,
              toY(q / ny),
              W / nx + 0.5,
              (H - 6) / ny + 0.5,
              mixColors(theme.pan, colors[5], 0.08 + (0.85 * (2.5 - speedAt(s, v, T))) / 1.5),
            );
          }
        }
        drawLine(
          ctx,
          [
            [toX(0), toY(pathHeight(0))],
            [toX(1), toY(pathHeight(1))],
          ],
          theme.ink,
          3,
        );
        const o = (time * 0.25) % 1.15;
        const m = Math.min(o, 1);
        const tm = Array.from(
          { length: n },
          (_, j) => 12 / n / speedAt((j + 0.5) / n, pathHeight((j + 0.5) / n), T),
        );
        const tot = tm.reduce((p, q) => p + q);
        const j = Math.min(n - 1, Math.floor(m * n));
        const y = height * 0.84;
        const u = W / 11;
        let e = a;
        if (stage === 2) {
          for (let p = 0; p <= n; p++) {
            drawLine(
              ctx,
              [
                [toX(p / n), toY(pathHeight(p / n)) - 7],
                [toX(p / n), toY(pathHeight(p / n)) + 7],
              ],
              theme.ink,
              2,
            );
          }
        }
        drawLine(
          ctx,
          [
            [toX(j / n), toY(pathHeight(j / n))],
            [toX((j + 1) / n), toY(pathHeight((j + 1) / n))],
          ],
          colors[4],
          7,
        );
        tm.forEach((v, p) => {
          const s = (p + 0.5) / n;
          drawBox(
            ctx,
            e,
            y - 9,
            v * u - (stage === 2 ? 1.5 : 0),
            18,
            mixColors(
              theme.pan,
              p === j ? colors[4] : colors[5],
              p === j ? 1 : 0.3 + (0.7 * (2.5 - speedAt(s, pathHeight(s), T))) / 1.5,
            ),
            p <= j ? 1 : 0.25,
          );
          e += v * u;
        });
        drawLine(
          ctx,
          [
            [a, y + 16],
            [a + tot * u, y + 16],
          ],
          colors[1],
          3,
        );
        drawTriangle(
          ctx,
          toX(0),
          toY(pathHeight(0)) - 4,
          11,
          stage === 3 ? colors[2] : theme.ink,
          theme.pan,
        );
        drawTriangle(
          ctx,
          toX(1),
          toY(pathHeight(1)) - 4,
          11,
          stage === 3 ? colors[3] : theme.ink,
          theme.pan,
        );
        return {
          1: [a + tot * u, y + 16],
          4: [toX((j + 0.5) / n), toY(pathHeight((j + 0.5) / n))],
          5: [toX(0.55), toY(0.42)],
          ...(stage === 3
            ? { 2: [toX(0), toY(pathHeight(0)) - 4], 3: [toX(1), toY(pathHeight(1)) - 4] }
            : {}),
        };
      },
    },
  });
}
