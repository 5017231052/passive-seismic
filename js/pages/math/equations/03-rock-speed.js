// Equation 3: Why is one rock faster than another?

{
  const DENSITY = 2.65;

  addEquation({
    id: 'm-speed',
    menuName: ['Rock speed', 'Kecepatan batuan'],
    title: ['3. Why is one rock faster than another?', '3. Mengapa kecepatan tiap batuan berbeda?'],
    intro: [
      'A wave is a tug of war. Stiffness pulls the rock back into place, density resists being moved. The speed is the square root of their ratio.',
      'Gelombang adalah tarik-menarik antara dua sifat. Kekakuan menarik batuan kembali ke tempatnya, densitas menahannya agar tidak mudah bergerak. Kecepatan adalah akar dari perbandingan keduanya.',
    ],
    latex:
      '@P{V_p}=\\sqrt{\\frac{@k{\\kappa}+\\frac{4}{3}@m{\\mu}}{@r{\\rho}}}\\qquad @S{V_s}=\\sqrt{\\frac{@m{\\mu}}{@r{\\rho}}}',
    symbols: {
      P: {
        latex: 'V_p',
        name: ['P speed', 'kecepatan P'],
        meaning: [
          'Speed of the push and pull wave. Squeezing also shears the rock, so both stiffnesses help.',
          'Kecepatan gelombang tekan dan tarik. Pemampatan juga menggeser batuan, sehingga kedua kekakuan ikut berperan.',
        ],
        unit: 'km/s',
        decimals: 2,
      },
      k: {
        latex: '\\kappa',
        name: ['resistance to squeezing', 'ketahanan terhadap pemampatan'],
        meaning: [
          'Pressure needed to shrink the volume by a given share. Even a liquid has it.',
          'Tekanan yang diperlukan untuk mengecilkan volume dengan bagian tertentu. Zat cair pun memilikinya.',
        ],
        unit: 'GPa',
        decimals: 0,
        slider: { min: 2, max: 80, step: 1, start: 51 },
      },
      m: {
        latex: '\\mu',
        name: ['resistance to shearing', 'ketahanan terhadap geseran'],
        meaning: [
          'Force needed to push the top of a block sideways. A liquid has none.',
          'Gaya yang diperlukan untuk menggeser sisi atas balok ke samping. Zat cair tidak memilikinya.',
        ],
        unit: 'GPa',
        decimals: 0,
        slider: { min: 0, max: 60, step: 1, start: 31 },
      },
      r: {
        latex: '\\rho',
        name: ['density', 'densitas'],
        meaning: [
          'Mass packed into each volume. More mass reacts more slowly to the same force.',
          'Massa dalam setiap volume. Massa yang lebih besar bereaksi lebih lambat terhadap gaya yang sama.',
        ],
        unit: 'g/cm³',
        decimals: 2,
        slider: { min: 1, max: 4, step: 0.05, start: 2.65 },
      },
      S: {
        latex: 'V_s',
        name: ['S speed', 'kecepatan S'],
        meaning: [
          'Speed of the sideways wave. Only the resistance to shearing drives it.',
          'Kecepatan gelombang geser. Hanya ketahanan terhadap geseran yang menggerakkannya.',
        ],
        unit: 'km/s',
        decimals: 2,
      },
    },
    calculate: v => {
      v.P = Math.sqrt((v.k + (4 * v.m) / 3) / v.r);
      v.S = Math.sqrt(v.m / v.r);
    },
    numbers: v =>
      `V_p=\\sqrt{\\frac{${mathNumber(v.k)}+\\frac43\\cdot ${mathNumber(v.m)}}{${mathNumber(v.r, 2)}}}=${mathNumber(v.P, 2)}\\qquad V_s=\\sqrt{\\frac{${mathNumber(v.m)}}{${mathNumber(v.r, 2)}}}=${mathNumber(v.S, 2)}${unit('km/s')}`,
    goal: {
      task: [
        'Find a rock whose P wave is exactly twice as fast as its S wave.',
        'Temukan batuan dengan gelombang P tepat dua kali lebih cepat dari gelombang S.',
      ],
      solved: v => v.S > 0 && Math.abs(v.P / v.S - 2) < 0.012,
    },
    derivation: [
      {
        text: [
          "Newton's second law for a thin slice of rock: mass times acceleration equals the difference in stress across it.",
          'Hukum kedua Newton untuk irisan tipis batuan: massa kali percepatan sama dengan selisih tegangan di kedua sisinya.',
        ],
        latex: '\\rho\\,\\frac{\\partial^2u}{\\partial t^2}=\\frac{\\partial\\sigma}{\\partial x}',
      },
      {
        text: [
          "Hooke's law: stress is stiffness M times strain.",
          'Hukum Hooke: tegangan sama dengan kekakuan M kali regangan.',
        ],
        latex: '\\sigma=M\\,\\frac{\\partial u}{\\partial x}',
      },
      {
        text: [
          'Put one into the other. This is the wave equation.',
          'Masukkan salah satunya ke yang lain. Inilah persamaan gelombang.',
        ],
        latex:
          '\\frac{\\partial^2u}{\\partial t^2}=\\frac{M}{\\rho}\\,\\frac{\\partial^2u}{\\partial x^2}',
      },
      {
        text: [
          'Any shape that runs without changing solves it, but only at one speed.',
          'Setiap bentuk yang merambat tanpa berubah memenuhi persamaan ini, tetapi hanya pada satu kecepatan.',
        ],
        latex: 'u=g(x-vt)\\;\\Rightarrow\\; v^2=\\frac{M}{\\rho}',
      },
      {
        text: [
          'Only the stiffness differs between the two waves.',
          'Yang berbeda pada kedua gelombang hanya kekakuannya.',
        ],
        latex: 'M_P=\\kappa+\\tfrac43\\mu,\\qquad M_S=\\mu',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const a = width * 0.25;
      const b = width * 0.75;
      const y = height * 0.3;
      const s = Math.min(width * 0.13, height * 0.19);
      const o = Math.sin(time * 2.2);
      const q = 0.28 * Math.abs(o) * Math.min(1.6, 40 / (values.k + (4 * values.m) / 3 + 6));
      const g = clamp(16 / (values.m + 6), 0.1, 1.5) * 0.5 * o;
      const n = Math.round(values.r * 14);
      const W = s * (1 - q);
      ctx.fillStyle = theme.line;
      ctx.fillRect(a - W, y - s, 2 * W, 2 * s);
      ctx.beginPath();
      ctx.moveTo(b - s - g * s, y + s);
      ctx.lineTo(b + s - g * s, y + s);
      ctx.lineTo(b + s + g * s, y - s);
      ctx.lineTo(b - s + g * s, y - s);
      ctx.fill();
      for (let i = 0; i < n; i++) {
        const X = noiseAt(i + 3) * 0.9;
        const Y = noiseAt(i + 91) * 0.9;
        drawDot(ctx, a + X * W, y + Y * s, 2.6, colors.r);
        drawDot(ctx, b + X * s - g * Y * s, y + Y * s, 2.6, colors.r);
      }
      drawArrow(ctx, a - s - 34, y, a - W - 2, y, colors.k, 5);
      drawArrow(ctx, a + s + 34, y, a + W + 2, y, colors.k, 5);
      if (g >= 0) {
        drawArrow(ctx, b - s * 0.5, y - s - 11, b + s * 0.6 + g * s, y - s - 11, colors.m, 5);
      } else {
        drawArrow(ctx, b + s * 0.5, y - s - 11, b - s * 0.6 + g * s, y - s - 11, colors.m, 5);
      }
      const toX = V => 30 + ((time * V * width * 0.045) % (width - 60));
      const y1 = height * 0.7;
      const y2 = height * 0.88;
      for (const [Y, V, k] of [
        [y1, values.P, colors.P],
        [y2, values.S, colors.S],
      ]) {
        drawLine(
          ctx,
          [
            [30, Y],
            [width - 30, Y],
          ],
          theme.line,
          6,
        );
        drawDot(ctx, toX(V), Y, 10, k, theme.pan);
      }
      if (!values.S) {
        drawText(
          ctx,
          L('no S wave in a liquid', 'tidak ada gelombang S di zat cair'),
          46,
          y2 + 5,
          theme.soft,
        );
      }
      return {
        P: [toX(values.P), y1 - 9],
        k: [a - W - 2, y],
        m: [b + g * s, y - s - 11],
        r: [a + noiseAt(5) * 0.9 * W, y + noiseAt(93) * 0.9 * s],
        S: [toX(values.S), y2 - 9],
      };
    },
    growth: {
      stages: [
        {
          latex: '@6{a}=\\frac{@2{F}}{@4{m}}',
          text: [
            'Push a shopping cart. A stronger push F makes it speed up faster, a heavier load m makes it react more slowly. That is Newton’s law, and every wave is built on it: each grain of rock is a small cart that its neighbour pushes.',
            'Dorong kereta belanja. Dorongan F yang lebih kuat membuatnya melaju lebih cepat, muatan m yang lebih berat membuatnya bereaksi lebih lambat. Itulah hukum Newton, dan setiap gelombang dibangun di atasnya: setiap butir batuan adalah kereta kecil yang didorong oleh tetangganya.',
          ],
          slider: {
            name: ['mass', 'massa'],
            min: 10,
            max: 80,
            step: 10,
            start: 20,
            decimals: 0,
            unit: 'kg',
          },
          numbers: k => `a=\\frac{40}{${k}}=${mathNumber(40 / k, 1)}${unit('m/s²')}`,
        },
        {
          latex: '@1{v}=\\sqrt{@+{\\frac{@2{M}}{@4{\\rho}}}}',
          text: [
            'Now line up many carts and join them with springs. The push travels down the row. Stiff springs, M, pass it on at once, heavy carts, ρ, hold it up. So stiffness is on top and density below, as with the cart. The square root is needed because M/ρ is a speed squared.',
            'Sekarang jajarkan banyak kereta dan hubungkan dengan pegas. Dorongan merambat di sepanjang barisan. Pegas yang kaku, M, segera meneruskannya, kereta yang berat, ρ, menahannya. Jadi, kekakuan ada di atas dan densitas di bawah, seperti pada kereta tadi. Akar kuadrat diperlukan karena M/ρ adalah kuadrat kecepatan.',
          ],
          slider: {
            name: ['stiffness', 'kekakuan'],
            min: 5,
            max: 100,
            step: 5,
            start: 40,
            decimals: 0,
            unit: 'GPa',
          },
          numbers: k =>
            `v=\\sqrt{\\frac{${k}}{${mathNumber(2.65, 2)}}}=${mathNumber(Math.sqrt(k / DENSITY), 2)}${unit('km/s')}`,
        },
        {
          latex: '@5{V_s}=\\sqrt{\\frac{@+{@3{\\mu}}}{@4{\\rho}}}',
          text: [
            'Shake the row sideways instead. The springs that matter now resist sliding, and their stiffness is called μ. The rest of the formula stays. Set μ to zero: nothing pulls the neighbour along, and no wave leaves. This is why S waves cannot cross a liquid.',
            'Goyangkan barisan ke samping. Pegas yang berperan sekarang menahan geseran, dan kekakuannya disebut μ. Bagian rumus lainnya tetap. Buat μ menjadi nol: tidak ada yang menarik tetangganya, sehingga tidak ada gelombang yang merambat. Karena itu gelombang S tidak dapat melewati cairan.',
          ],
          slider: {
            name: ['resistance to shearing', 'ketahanan terhadap geseran'],
            min: 0,
            max: 50,
            step: 1,
            start: 31,
            decimals: 0,
            unit: 'GPa',
          },
          numbers: k =>
            `V_s=\\sqrt{\\frac{${k}}{${mathNumber(2.65, 2)}}}=${mathNumber(Math.sqrt(k / DENSITY), 2)}${unit('km/s')}`,
        },
        {
          latex: '@1{V}=\\sqrt{\\frac{@+{@2{\\kappa}}}{@4{\\rho}}}',
          text: [
            'Water has no μ, yet a whale can be heard far away. Water still resists being squeezed, and this stiffness is called κ. Put it into the same formula and you get the speed of sound in the sea, about 1.5 km/s.',
            'Air tidak memiliki μ, tetapi suara paus terdengar dari jauh. Air tetap melawan ketika ditekan, dan kekakuan ini disebut κ. Masukkan ke rumus yang sama dan hasilnya adalah kecepatan suara di laut, sekitar 1,5 km/s.',
          ],
          slider: {
            name: ['resistance to squeezing', 'ketahanan terhadap tekanan'],
            min: 1,
            max: 5,
            step: 0.1,
            start: 2.2,
            decimals: 1,
            unit: 'GPa',
          },
          numbers: k =>
            `V=\\sqrt{\\frac{${mathNumber(k, 1)}}{${mathNumber(1.0, 1)}}}=${mathNumber(Math.sqrt(k), 2)}${unit('km/s')}`,
        },
        {
          latex: '@1{V_p}=\\sqrt{\\frac{@2{\\kappa}@+{+\\frac43@3{\\mu}}}{@4{\\rho}}}',
          text: [
            'A P wave in rock squeezes in one direction only. Watch the diamond inside the block: it gets thinner, so the block loses volume and also changes shape. Rock resists both, so a share of μ joins κ. The exact share for a squeeze along one line is 4/3. This is why P waves always win the race.',
            'Gelombang P di batuan menekan hanya ke satu arah. Perhatikan belah ketupat di dalam balok: bentuknya menipis, jadi volume balok berkurang dan bentuknya juga berubah. Batuan melawan keduanya, sehingga sebagian μ ikut membantu κ. Bagian yang tepat untuk tekanan satu arah adalah 4/3. Karena itu gelombang P selalu tiba lebih dulu.',
          ],
          slider: {
            name: ['resistance to shearing', 'ketahanan terhadap geseran'],
            min: 0,
            max: 50,
            step: 1,
            start: 31,
            decimals: 0,
            unit: 'GPa',
          },
          numbers: k =>
            `V_p=\\sqrt{\\frac{51+\\frac43\\cdot${k}}{${mathNumber(2.65, 2)}}}=${mathNumber(Math.sqrt((51 + (4 * k) / 3) / DENSITY), 2)}${unit('km/s')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (!stage) {
          const g = height * 0.62;
          const a = 40 / value;
          const s = time % 3;
          const X = 70 + (0.5 * a * s * s * (width - 150)) / 18;
          const n = value / 10;
          drawRoad(ctx, width, g);
          drawBox(ctx, X - 24, g - 14, 48, 6, theme.ink);
          drawDot(ctx, X - 15, g - 5, 5, theme.ink, theme.bg);
          drawDot(ctx, X + 15, g - 5, 5, theme.ink, theme.bg);
          for (let j = 0; j < n; j++) {
            drawBox(ctx, X - 22 + (j % 2) * 23, g - 34 - Math.floor(j / 2) * 20, 21, 18, colors[4]);
          }
          drawArrow(ctx, X - 60, g - 24, X - 28, g - 24, colors[2], 5);
          drawArrow(ctx, X + 30, g - 24, X + 30 + a * 14, g - 24, colors[6], 3);
          return { 2: [X - 50, g - 24], 4: [X - 10, g - 30], 6: [X + 30 + a * 14, g - 24] };
        }
        if (stage === 4) {
          const a = height * 0.44;
          const X = width * 0.5;
          const Y = height * 0.38;
          const q = 0.2 * (1 - cos(time * 2.4));
          const b = a * (1 - q);
          const s = (51 + (4 * value) / 3) / DENSITY;
          const L = (time * Math.sqrt(s) * 0.09) % 1;
          drawBox(ctx, X - b / 2, Y - a / 2, b, a, theme.line, 0.8);
          for (let j = 0; j < 30; j++) {
            drawDot(ctx, X + b * 0.46 * noiseAt(j), Y + a * 0.46 * noiseAt(j + 50), 2.6, colors[4]);
          }
          drawLine(
            ctx,
            [
              [X, Y - a / 2],
              [X + b / 2, Y],
              [X, Y + a / 2],
              [X - b / 2, Y],
              [X, Y - a / 2],
            ],
            colors[3],
            3,
          );
          drawArrow(ctx, X - b / 2 - 44, Y, X - b / 2 - 6, Y, colors[2], 5);
          drawArrow(ctx, X + b / 2 + 44, Y, X + b / 2 + 6, Y, colors[2], 5);
          drawLine(
            ctx,
            [
              [24, height * 0.86],
              [width - 24, height * 0.86],
            ],
            theme.line,
            6,
          );
          drawDot(ctx, 24 + (width - 48) * L, height * 0.86, 8, colors[1], theme.pan);
          return {
            1: [24 + (width - 48) * L, height * 0.86],
            2: [X - b / 2 - 36, Y],
            3: [X + b / 4, Y - a / 4],
            4: [X + b * 0.46 * noiseAt(3), Y + a * 0.46 * noiseAt(53)],
          };
        }
        const v = Math.sqrt(value / (stage === 3 ? 1 : DENSITY));
        const s = (((time * v * (stage === 3 ? 0.13 : 0.07)) % 1.35) - 0.15) * width;
        const D = X => ricker((X - s) / 34) * 13;
        const y = height * 0.32;
        if (stage === 3) {
          drawBox(ctx, 0, y - 52, width, 104, colors[2], 0.12);
          for (let a = 8; a < width; a += 13) {
            for (let b = -44; b <= 44; b += 11) {
              const X = a + 4 * noiseAt(a + b);
              drawDot(ctx, X + D(X) * 0.9, y + b + 3 * noiseAt(a * b + 1), 2.4, colors[4]);
            }
          }
        } else {
          const n = Math.floor((width - 20) / 44);
          const toX = j => 26 + j * 44;
          const live = value > 0;
          const q = j => (live ? D(toX(j)) : j ? 0 : 9 * sin(time * 3));
          const R = [];
          for (let j = 0; j < n; j++) {
            R.push(stage === 1 ? [toX(j) + q(j), y] : [toX(j), y - 1.6 * q(j)]);
          }
          for (let j = 1; j < n; j++) {
            drawZigzag(
              ctx,
              R[j - 1][0] + 11,
              R[j - 1][1],
              R[j][0] - 11,
              R[j][1],
              stage === 1 ? colors[2] : colors[3],
              5,
              8,
              2,
            );
          }
          R.forEach(([a, b]) => drawBox(ctx, a - 11, b - 13, 22, 26, colors[4]));
        }
        const g = height * 0.8;
        const vis = value > 0;
        drawLine(
          ctx,
          [
            [10, g],
            [width - 10, g],
          ],
          theme.line,
          1.5,
        );
        if (vis) {
          drawLine(
            ctx,
            sampleCurve(X => g - 2.2 * D(X), 10, width - 10, 200),
            theme.ink,
            2.5,
          );
          const X = clamp(s, 12, width - 84);
          drawArrow(ctx, X, g + 22, X + 12 + v * 9, g + 22, stage === 2 ? colors[5] : colors[1], 4);
        }
        const X = clamp(s, 12, width - 84) + 12 + v * 9;
        const m = Math.floor((width - 20) / 88);
        return stage === 3
          ? { 1: [X, g + 22], 2: [width * 0.62, y - 30], 4: [width * 0.36, y + 20] }
          : {
              [stage === 1 ? 1 : 5]: [vis ? X : 26, g + (vis ? 22 : 0)],
              [stage === 1 ? 2 : 3]: [26 + m * 44 + 22, y],
              4: [26 + (m + 2) * 44, y],
            };
      },
    },
  });
}
