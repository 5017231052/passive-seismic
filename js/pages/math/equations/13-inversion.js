// Equation 13: How do you run the sum backwards?

{
  // a small tomography: 12 paths through 8 cells, and data with errors
  const PATH_MATRIX = Array.from({ length: 12 }, (_, i) =>
    Array.from(
      { length: 8 },
      (_, k) => Math.max(0, noiseAt(i * 9 + k * 5 + 3)) * (Math.abs(k - i * 0.7) < 3.2 ? 1 : 0.12),
    ),
  );

  const TRUE_CELLS = [0, 0, 0.9, 1, 0, -0.7, -0.7, 0];

  const PATH_DATA = PATH_MATRIX.map(
    (r, i) => r.reduce((s, g, k) => s + g * TRUE_CELLS[k], 0) + 0.42 * noiseAt(i + 77),
  );

  const solveCells = e => {
    const A = TRUE_CELLS.map((_, a) => [
      ...TRUE_CELLS.map(
        (_, b) => PATH_MATRIX.reduce((s, r) => s + r[a] * r[b], 0) + (a === b ? e * e : 0),
      ),
      PATH_MATRIX.reduce((s, r, i) => s + r[a] * PATH_DATA[i], 0),
    ]);
    for (let i = 0; i < 8; i++) {
      let p = i;
      for (let r = i; r < 8; r++) {
        if (Math.abs(A[r][i]) > Math.abs(A[p][i])) {
          p = r;
        }
      }
      [A[i], A[p]] = [A[p], A[i]];
      for (let r = 0; r < 8; r++) {
        if (r !== i) {
          const f = A[r][i] / A[i][i];
          for (let c = i; c < 9; c++) {
            A[r][c] -= f * A[i][c];
          }
        }
      }
    }
    return A.map((r, i) => r[8] / r[i]);
  };

  const cellError = m => Math.sqrt(m.reduce((s, v, k) => s + square(v - TRUE_CELLS[k]), 0) / 8);
  let bestDamping = 9;

  for (let e = 0.02; e <= 3; e += 0.02) {
    bestDamping = Math.min(bestDamping, cellError(solveCells(e)));
  }

  // eight measurements for the fit of one unknown
  const FIT_INPUTS = [1, 2, 3, 4, 5, 6, 7, 8];
  const FIT_DATA = FIT_INPUTS.map((g, j) => 1.6 * g + 2.6 * noiseAt(j + 41));
  const fitMisfit = m => FIT_INPUTS.reduce((s, g, j) => s + (FIT_DATA[j] - m * g) ** 2, 0);

  const BEST_SLOPE =
    FIT_INPUTS.reduce((s, g, j) => s + g * FIT_DATA[j], 0) /
    FIT_INPUTS.reduce((s, g) => s + g * g, 0);

  const drawCup = (ctx, a, b, c) => {
    drawBox(ctx, a - 10, b - 20, 20, 20, c);
    ctx.beginPath();
    ctx.arc(a + 11, b - 11, 5.5, -PI / 2, PI / 2);
    ctx.strokeStyle = c;
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  const drawCake = (ctx, a, b, c) => {
    ctx.beginPath();
    ctx.moveTo(a - 13, b);
    ctx.lineTo(a + 13, b);
    ctx.lineTo(a + 13, b - 16);
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.fill();
    drawDot(ctx, a + 11, b - 19, 3.5, c);
  };

  addEquation({
    id: 'm-inv',
    menuName: ['Inversion', 'Inversi'],
    title: [
      '13. How do you run the sum backwards?',
      '13. Bagaimana cara membalik penjumlahan itu?',
    ],
    intro: [
      'Now the times are known and the map is not. There are errors in the data and holes in the coverage, so an exact answer would be nonsense. Damping asks for the simplest map that still explains the data.',
      'Sekarang waktunya diketahui, sedangkan petanya tidak. Data memiliki galat dan cakupannya berlubang, sehingga jawaban yang persis justru tidak masuk akal. Damping mencari peta paling sederhana yang masih menjelaskan data.',
    ],
    latex:
      '@m{m}=\\left(@G{G}^{\\mathsf T}@G{G}+@e{\\varepsilon}^2@I{I}\\right)^{-1}@G{G}^{\\mathsf T}@d{d}',
    symbols: {
      m: {
        latex: 'm',
        name: ['the map we look for', 'peta yang dicari'],
        meaning: [
          'Eight cells here. The dashed steps are the truth, the bars are the answer.',
          'Di sini ada delapan sel. Garis putus-putus adalah nilai sebenarnya, batang adalah jawabannya.',
        ],
        unit: '',
        decimals: 0,
      },
      G: {
        latex: 'G',
        name: ['which path crosses which cell', 'lintasan mana melewati sel mana'],
        meaning: [
          'One row for each path, one column for each cell. Dark means a long stretch.',
          'Satu baris untuk setiap lintasan, satu kolom untuk setiap sel. Warna gelap berarti lintasannya panjang.',
        ],
        unit: '',
        decimals: 0,
      },
      e: {
        latex: '\\varepsilon',
        name: ['strength of the damping', 'kekuatan damping'],
        meaning: [
          'Zero trusts every error in the data. A large value trusts nothing and returns a flat map.',
          'Nilai nol memercayai semua galat dalam data. Nilai besar tidak memercayai apa pun dan menghasilkan peta datar.',
        ],
        unit: '',
        decimals: 2,
        slider: { min: 0, max: 3, step: 0.02, start: 0 },
      },
      I: {
        latex: 'I',
        name: ['the identity matrix', 'matriks identitas'],
        meaning: [
          'Ones on the diagonal. It adds the same small amount to every cell, which makes the inverse exist.',
          'Angka satu pada diagonal. Matriks ini menambahkan nilai kecil yang sama pada setiap sel, sehingga inversnya ada.',
        ],
        unit: '',
        decimals: 0,
      },
      d: {
        latex: 'd',
        name: ['the measurements', 'data pengukuran'],
        meaning: [
          'One travel time for each path, with its error.',
          'Satu waktu tempuh untuk setiap lintasan, beserta galatnya.',
        ],
        unit: '',
        decimals: 0,
      },
    },
    calculate: v => {
      if (v.ke !== v.e) {
        v.ke = v.e;
        v.M = solveCells(v.e || 1e-4);
        v.E = cellError(v.M);
      }
    },
    withValue: ['e'],
    numbers: v => `\\varepsilon=${mathNumber(v.e, 2)}\\qquad\\text{RMS}=${mathNumber(v.E, 2)}`,
    goal: {
      task: [
        'Find the damping that brings the bars closest to the dashed truth.',
        'Temukan damping yang membuat batang paling mendekati garis putus-putus.',
      ],
      solved: v => v.E < bestDamping * 1.04,
    },
    derivation: [
      {
        text: [
          'Ask for two things at once: a small misfit and a small map. ε sets the exchange rate.',
          'Minta dua hal sekaligus: misfit yang kecil dan peta yang kecil. ε mengatur perbandingannya.',
        ],
        latex: '\\Phi(m)=\\|d-Gm\\|^2+\\varepsilon^2\\|m\\|^2',
      },
      {
        text: ['At the minimum the gradient is zero.', 'Pada nilai minimum, gradiennya nol.'],
        latex: '\\frac{\\partial\\Phi}{\\partial m}=-2G^{\\mathsf T}(d-Gm)+2\\varepsilon^2m=0',
      },
      {
        text: [
          'Collect everything that contains m on one side. These are the normal equations.',
          'Kumpulkan semua suku yang memuat m di satu sisi. Inilah persamaan normal.',
        ],
        latex: '\\left(G^{\\mathsf T}G+\\varepsilon^2I\\right)m=G^{\\mathsf T}d',
      },
      {
        text: [
          'Multiply by the inverse. Directions that the paths hardly see have tiny eigenvalues s, and ε keeps them from blowing up.',
          'Kalikan dengan inversnya. Arah yang hampir tidak terlihat oleh lintasan memiliki nilai eigen s yang sangat kecil, dan ε mencegahnya membesar.',
        ],
        latex: '\\frac{1}{s}\\;\\longrightarrow\\;\\frac{1}{s+\\varepsilon^2}',
      },
      {
        text: [
          'For a smooth map instead of a small one, measure the roughness Lm. This is the version on the ANT page.',
          'Untuk peta yang halus, ukur kekasarannya dengan Lm. Inilah bentuk yang digunakan pada halaman ANT.',
        ],
        latex: '\\min_m\\;\\|d-Gm\\|^2+\\varepsilon^2\\|Lm\\|^2',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const q = Math.min((width * 0.4) / 8, (height * 0.5) / 12);
      const l = 14;
      const T = 22;
      const p = Math.floor(time * 1.2) % 12;
      PATH_MATRIX.forEach((r, i) =>
        r.forEach((g, k) => {
          ctx.fillStyle = mixColors(theme.pan, colors.G, 0.08 + 0.92 * g);
          ctx.fillRect(l + k * q, T + i * q, q - 1.5, q - 1.5);
        }),
      );
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(l - 2, T + p * q - 2, 8 * q + 2, q + 2);
      const D = l + 8 * q + width * 0.12;
      drawLine(
        ctx,
        [
          [D, T],
          [D, T + 12 * q],
        ],
        theme.line,
        1.5,
      );
      PATH_DATA.forEach((d, i) =>
        drawBox(
          ctx,
          Math.min(D, D + d * width * 0.05),
          T + i * q,
          Math.abs(d * width * 0.05) + 1,
          q - 2,
          colors.d,
          i === p ? 1 : 0.6,
        ),
      );
      const I = Math.min((width * 0.2) / 8, (height * 0.36) / 8);
      const ix = width - 14 - 8 * I;
      for (let a = 0; a < 8; a++) {
        for (let b = 0; b < 8; b++) {
          drawBox(
            ctx,
            ix + a * I,
            T + b * I,
            I - 1.5,
            I - 1.5,
            a === b ? colors.I : theme.line,
            a === b ? clamp(0.25 + values.e / 2, 0.25, 1) : 0.5,
          );
        }
      }
      const y = height * 0.8;
      const W = (width - 28) / 8;
      const H = height * 0.13;
      drawLine(
        ctx,
        [
          [14, y],
          [width - 14, y],
        ],
        theme.soft,
        1.5,
      );
      values.M.forEach((m, k) => {
        const a = clamp(m, -1.45, 1.45) * H;
        drawBox(ctx, 14 + k * W + 4, Math.min(y, y - a), W - 8, Math.abs(a) + 1, colors.m, 0.85);
      });
      drawDashed(
        ctx,
        TRUE_CELLS.flatMap((m, k) => [
          [14 + k * W, y - m * H],
          [14 + (k + 1) * W, y - m * H],
        ]),
        theme.ink,
        2.5,
      );
      const ey = T + 8 * I + 20;
      drawSpan(ctx, ix, ix + 8 * I * clamp(values.e / 3, 0.02, 1), ey, colors.e);
      return {
        m: [14 + 3.5 * W, y - clamp(values.M[3], -1.45, 1.45) * H],
        G: [l + 4 * q, T + 5 * q],
        e: [ix + 8 * I * clamp(values.e / 3, 0.02, 1), ey],
        I: [ix + 4.5 * I, T + 4.5 * I],
        d: [D + PATH_DATA[4] * width * 0.05, T + 4.5 * q],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{m}=\\frac{@5{d}}{@2{G}}',
          text: [
            'A receipt says that 3 coffees cost 6. What does one cost? You divide. Give the parts their later names: the receipt is the measured d, the 3 is what you know about the visit, G, and the price is the unknown m. An inversion is this question on a large scale.',
            'Struk menyatakan 3 kopi berharga 6. Berapa harga satu kopi? Anda membagi. Beri nama seperti nanti: struknya adalah data terukur d, angka 3 adalah yang Anda ketahui tentang kunjungan itu, G, dan harganya adalah yang dicari, m. Inversi adalah pertanyaan ini dalam skala besar.',
          ],
          slider: {
            name: ['the receipt', 'struk'],
            min: 3,
            max: 12,
            step: 1.5,
            start: 6,
            decimals: 1,
            unit: '',
          },
          numbers: k => `m=\\frac{${mathNumber(k, 1)}}{3}=${mathNumber(k / 3, 2)}`,
        },
        {
          latex: '@5{d}=@+{@2{G}}\\,@1{m}',
          text: [
            'Now there is cake as well: two unknown prices, so you need two receipts. Write how many of each you bought in rows. That table is the matrix G. Every row is one receipt, every column one product. In tomography a receipt is a travel time, a product is a cell of the map, and the price is its slowness.',
            'Sekarang ada kue juga: dua harga yang tidak diketahui, jadi diperlukan dua struk. Tulis jumlah masing-masing dalam baris. Tabel itu adalah matriks G. Setiap baris adalah satu struk, setiap kolom satu produk. Dalam tomografi, struk adalah waktu tempuh, produk adalah sel pada peta, dan harganya adalah kelambatan sel itu.',
          ],
          slider: {
            name: ['price of a coffee', 'harga kopi'],
            min: 1,
            max: 5,
            step: 0.5,
            start: 2,
            decimals: 1,
            unit: '',
          },
          numbers: k =>
            `\\begin{pmatrix}${mathNumber(2 * k + 3, 1)}\\\\${mathNumber(k + 6, 1)}\\end{pmatrix}=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\begin{pmatrix}${mathNumber(k, 1)}\\\\${mathNumber(3.0, 1)}\\end{pmatrix}`,
        },
        {
          latex: '@1{m}=@+{(@2{G}^{\\mathsf T}@2{G})^{-1}@2{G}^{\\mathsf T}}@5{d}',
          text: [
            'Real measurements have errors, and there are more of them than unknowns. No line goes through all the points. So look for the best one: make the coloured squares, the errors squared, as small as possible together. Try it by hand. The formula with G and its transpose finds that minimum in one step.',
            'Pengukuran nyata memiliki kesalahan, dan jumlahnya lebih banyak daripada yang dicari. Tidak ada garis yang melewati semua titik. Jadi, cari yang terbaik: buat jumlah kotak berwarna, yaitu kuadrat kesalahannya, sekecil mungkin. Coba dengan tangan. Rumus dengan G dan transposnya menemukan nilai minimum itu dalam satu langkah.',
          ],
          slider: {
            name: ['your line', 'garis Anda'],
            min: 0.4,
            max: 3,
            step: 0.05,
            start: 0.8,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `\\sum e^2=${mathNumber(fitMisfit(k), 1)}\\qquad m=\\frac{G^{\\mathsf T}d}{G^{\\mathsf T}G}=${mathNumber(BEST_SLOPE, 2)}`,
        },
        {
          latex:
            '@1{m}=\\left(@2{G}^{\\mathsf T}@2{G}@+{+@3{\\varepsilon}^2@4{I}}\\right)^{-1}@2{G}^{\\mathsf T}@5{d}',
          text: [
            'Some cells are crossed by hardly any path. There the data say almost nothing, and tiny errors grow into wild values. So tie every cell to zero with a weak spring of strength ε². The matrix {I} gives each cell the same spring. A little ε calms the map. Too much pulls the truth flat as well.',
            'Beberapa sel hampir tidak dilewati lintasan. Di sana data hampir tidak memberi keterangan, dan kesalahan kecil tumbuh menjadi nilai yang liar. Jadi, ikat setiap sel ke nol dengan pegas lemah berkekuatan ε². Matriks {I} memberi setiap sel pegas yang sama. Sedikit ε menenangkan peta. Terlalu banyak akan meratakan nilai yang benar juga.',
          ],
          slider: {
            name: ['strength of the damping', 'kekuatan redaman'],
            min: 0,
            max: 2,
            step: 0.02,
            start: 0,
            decimals: 2,
            unit: '',
          },
          numbers: k =>
            `\\varepsilon=${mathNumber(k, 2)}\\qquad\\text{RMS}=${mathNumber(cellError(solveCells(k)), 2)}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (stage < 2) {
          const R = stage
            ? [
                [2, 1, 2 * value + 3],
                [1, 2, value + 6],
              ]
            : [[3, 0, value]];
          const H = stage ? height * 0.4 : height * 0.5;
          const B = Math.min(width * 0.62, 360);
          const X = (width - B) / 2 - (stage ? width * 0.1 : 0);
          R.forEach(([n, m, s], r) => {
            const y = height * 0.06 + r * (H + 14);
            const b = n + m;
            const hop = q => 4 * Math.max(0, sin(time * 3 - q * 1.1));
            drawBox(ctx, X, y, B, H, theme.bg);
            ctx.strokeStyle = theme.ink;
            ctx.lineWidth = 2;
            ctx.strokeRect(X, y, B, H);
            for (let q = 0; q < b; q++) {
              const p = X + B * 0.16 + q * B * 0.2;
              (q < n ? drawCup : drawCake)(ctx, p, y + H * 0.62 - hop(q + r), colors[2]);
            }
            drawLine(
              ctx,
              [
                [X + B * 0.74, y + 10],
                [X + B * 0.74, y + H - 10],
              ],
              theme.line,
              2,
            );
            drawText(ctx, formatNumber(s, 1), X + B * 0.87, y + H * 0.55, colors[5], 'center');
          });
          if (!stage) {
            const y = height * 0.82;
            for (let q = 0; q < 3; q++) {
              const p = X + B * 0.16 + q * B * 0.2;
              drawDashed(
                ctx,
                [
                  [p, height * 0.06 + H * 0.7],
                  [p, y - 14],
                ],
                colors[1],
                2,
              );
              drawText(ctx, formatNumber(value / 3, 2), p, y + 4, colors[1], 'center');
            }
            return {
              1: [X + B * 0.36, y - 14],
              2: [X + B * 0.16, height * 0.06 + H * 0.5],
              5: [X + B * 0.87, height * 0.06 + H * 0.5 - 22],
            };
          }
          const p = X + B + width * 0.1;
          drawCup(ctx, p - 8, height * 0.32, theme.ink);
          drawText(ctx, formatNumber(value, 1), p + 20, height * 0.3, colors[1]);
          drawCake(ctx, p - 8, height * 0.68, theme.ink);
          drawText(ctx, formatNumber(3, 1), p + 20, height * 0.66, colors[1]);
          return {
            1: [p + 30, height * 0.3 - 22],
            2: [X + B * 0.36, height * 0.06 + H * 0.45],
            5: [X + B * 0.87, height * 0.06 + H * 0.55 - 22],
          };
        }
        if (stage === 2) {
          const a = 34;
          const u = Math.min((width - 60) / 9, ((height - 40) / 17) * 1.6);
          const v = (height - 44) / 17;
          const toX = g => a + g * u;
          const toY = d => height - 26 - d * v;
          drawLine(
            ctx,
            [
              [a, 10],
              [a, height - 26],
              [width - 14, height - 26],
            ],
            theme.soft,
            1.5,
          );
          drawLine(
            ctx,
            [
              [toX(0), toY(0)],
              [toX(8.6), toY(8.6 * value)],
            ],
            colors[1],
            3,
          );
          FIT_INPUTS.forEach((g, j) => {
            const e = toY(FIT_DATA[j]) - toY(value * g);
            const s = Math.abs(e);
            drawBox(ctx, toX(g), Math.min(toY(FIT_DATA[j]), toY(value * g)), s, s, colors[5], 0.22);
            drawLine(
              ctx,
              [
                [toX(g), toY(FIT_DATA[j])],
                [toX(g), toY(value * g)],
              ],
              colors[5],
              2,
            );
          });
          FIT_INPUTS.forEach((g, j) => {
            drawDot(ctx, toX(g), toY(FIT_DATA[j]), 6, colors[5], theme.pan);
            drawLine(
              ctx,
              [
                [toX(g), height - 30],
                [toX(g), height - 20],
              ],
              colors[2],
              4,
            );
          });
          const q = Math.min(1, fitMisfit(value) / 260);
          drawBox(ctx, width - 22, 20, 8, height * 0.55, theme.line);
          drawBox(ctx, width - 22, 20 + height * 0.55 * (1 - q), 8, height * 0.55 * q, colors[5]);
          return {
            1: [toX(6.5), toY(6.5 * value)],
            2: [toX(3), height - 26],
            5: [toX(4), toY(FIT_DATA[3])],
          };
        }
        const s = solveCells(value);
        const a = 20;
        const W = (width - 40) / 8;
        const g = height * 0.5;
        const u = height * 0.26;
        drawLine(
          ctx,
          [
            [a, g],
            [width - a, g],
          ],
          theme.soft,
          2,
        );
        s.forEach((v, j) => {
          const X = a + W * (j + 0.5);
          const y = g - clamp(v, -1.7, 1.7) * u;
          const y2 = y + (value ? 2 * sin(time * 5 + j) * exp(-value) : 3 * sin(time * 7 + j * 2));
          drawBox(ctx, X - W * 0.36, Math.min(g, y2), W * 0.72, Math.abs(g - y2), colors[1], 0.7);
          if (value > 0.01) {
            drawZigzag(
              ctx,
              X,
              g,
              X,
              y2,
              colors[3],
              2 + 4 * Math.min(1, value),
              9,
              1 + 1.6 * Math.min(1.2, value),
            );
          }
          drawDot(ctx, X, g, 4, colors[4]);
          const m = g - TRUE_CELLS[j] * u;
          drawDashed(
            ctx,
            [
              [X - W * 0.5, m],
              [X + W * 0.5, m],
            ],
            theme.ink,
            2.5,
          );
        });
        const y = height * 0.96;
        for (let j = 0; j < 8; j++) {
          const n = [3, 5, 2, 4, 6, 2, 1, 1][j];
          for (let q = 0; q < n; q++) {
            drawLine(
              ctx,
              [
                [a + W * (j + 0.5) - 10 + q * 4, y - 14],
                [a + W * (j + 0.5) - 10 + q * 4, y],
              ],
              colors[2],
              2,
            );
          }
        }
        const yb = g - clamp(s[3], -1.7, 1.7) * u;
        return {
          1: [a + W * 3.5, yb],
          2: [a + W * 4.5, y - 7],
          3: [a + W * 6.5, (g + g - s[6] * u) / 2],
          4: [a + W * 0.5, g],
          5: [a + W * 1.5, y - 7],
        };
      },
    },
  });
}
