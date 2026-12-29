// Equation 5: What stays the same along a ray?

{
  const EARTH_RADIUS = 6371;
  const CORE_RADIUS = 3480;

  addEquation({
    id: 'm-ray',
    menuName: ['Ray parameter', 'Parameter sinar'],
    title: ['5. What stays the same along a ray?', '5. Apa yang tetap di sepanjang lintasan?'],
    intro: [
      'A ray bends all the way through the Earth, and depth, angle and speed all change. One combination of the three never does. It is the name tag of the ray.',
      'Lintasan gelombang membelok di sepanjang perjalanannya di dalam Bumi, dan kedalaman, sudut, serta kecepatannya berubah. Satu gabungan dari ketiganya tidak pernah berubah. Nilai itu menjadi tanda pengenal lintasan.',
    ],
    latex: '@p{p}=\\frac{@r{r}\\,\\sin @i{i}}{@v{v(r)}}',
    symbols: {
      p: {
        latex: 'p',
        name: ['ray parameter', 'parameter sinar'],
        meaning: [
          'The same number at every point of one ray. Small values dive steeply and turn deep.',
          'Nilainya sama di setiap titik pada satu lintasan. Nilai kecil berarti lintasan menukik tajam dan berbalik di tempat yang dalam.',
        ],
        unit: 's/rad',
        decimals: 0,
        slider: { min: 255, max: 780, step: 5, start: 480 },
      },
      r: {
        latex: 'r',
        name: ['distance from the centre', 'jarak dari pusat Bumi'],
        meaning: [
          'Where you are on the ray. Move it and watch the angle and the speed adapt.',
          'Posisi pada lintasan. Geser dan amati sudut serta kecepatannya menyesuaikan.',
        ],
        unit: 'km',
        decimals: 0,
        slider: { min: 3480, max: 6371, step: 10, start: 5600 },
      },
      i: {
        latex: 'i',
        name: ['angle from the vertical', 'sudut terhadap arah vertikal'],
        meaning: [
          'It opens as the ray dives and reaches 90° at the deepest point.',
          'Sudut membesar ketika lintasan menukik dan mencapai 90° di titik terdalam.',
        ],
        unit: '°',
        decimals: 0,
      },
      v: {
        latex: 'v(r)',
        name: ['speed at that depth', 'kecepatan pada kedalaman itu'],
        meaning: [
          'Grows from 8 to almost 14 km/s through the mantle. The colour of the shell shows it.',
          'Bertambah dari 8 sampai hampir 14 km/s di dalam mantel. Warna mantel menunjukkan nilainya.',
        ],
        unit: 'km/s',
        decimals: 1,
      },
    },
    calculate: v => {
      const rt = EARTH_RADIUS * ((v.p * 8) / EARTH_RADIUS) ** (1 / 1.9);
      v.rt = rt;
      v.rr = Math.max(v.r, rt);
      v.v = 8 * (EARTH_RADIUS / v.rr) ** 0.9;
      v.i = Math.asin(Math.min(1, (v.p * v.v) / v.rr)) / DEGREE;
    },
    display: { r: v => v.rr },
    numbers: v =>
      `p=\\frac{${mathNumber(v.rr)}\\times\\sin ${mathNumber(v.i)}^\\circ}{${mathNumber(v.v, 1)}}=${mathNumber(v.p)}${unit('s/rad')}`,
    goal: {
      task: [
        'Find a ray that only just grazes the core.',
        'Temukan lintasan yang hanya menyinggung inti Bumi.',
      ],
      solved: v => v.p <= 265,
    },
    derivation: [
      {
        text: [
          "At a flat boundary, Snell's law keeps this ratio.",
          'Pada batas datar, hukum Snell menjaga rasio ini.',
        ],
        latex: '\\frac{\\sin i_1}{v_1}=\\frac{\\sin i_2}{v_2}',
      },
      {
        text: [
          'Between two shells of a sphere the vertical direction itself turns. Both triangles share the same height a above the centre.',
          'Di antara dua kulit bola, arah vertikal ikut berputar. Kedua segitiga memiliki tinggi a yang sama terhadap pusat.',
        ],
        latex: 'a=r_1\\sin i_1^{\\prime}=r_2\\sin i_2',
      },
      {
        text: [
          'Combine the two for shell after shell. The product is the same in all of them.',
          'Gabungkan keduanya untuk setiap kulit bola. Hasilnya sama di semua kulit.',
        ],
        latex: '\\frac{r_1\\sin i_1}{v_1}=\\frac{r_2\\sin i_2}{v_2}=\\dots=p',
      },
      {
        text: [
          'At the deepest point the ray runs level, so the sine is 1.',
          'Di titik terdalam, lintasan mendatar, sehingga nilai sinusnya 1.',
        ],
        latex: 'i=90^\\circ\\;\\Rightarrow\\; p=\\frac{r_{\\min}}{v(r_{\\min})}',
      },
      {
        text: [
          'The same number is the slope of the travel-time curve, so it can be read from data.',
          'Angka yang sama adalah kemiringan kurva waktu tempuh, sehingga dapat dibaca dari data.',
        ],
        latex: 'p=\\frac{dt}{d\\Delta}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const s = Math.min((width - 20) / 2 / Math.sin(1.05), (height - 24) / 0.92) / EARTH_RADIUS;
      const cx = width / 2;
      const cy = 16 + EARTH_RADIUS * s;
      const P = (r, a) => [cx + r * s * Math.sin(a), cy - r * s * Math.cos(a)];
      for (let i = 0; i < 9; i++) {
        const r = EARTH_RADIUS - ((EARTH_RADIUS - CORE_RADIUS) * i) / 9;
        ctx.beginPath();
        ctx.arc(cx, cy, r * s, 0, 7);
        ctx.fillStyle = mixColors(theme.pan, colors.v, 0.1 + 0.075 * i);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, CORE_RADIUS * s, 0, 7);
      ctx.fillStyle = mixColors(theme.pan, theme.ink, 0.28);
      ctx.fill();
      drawText(
        ctx,
        L('core', 'inti'),
        cx,
        Math.min(height - 8, cy - CORE_RADIUS * s + 26),
        theme.ink,
        'center',
      );
      const k = 1.9;
      const am = Math.acos((values.rt / EARTH_RADIUS) ** k) / k;
      const R = a => values.rt / Math.cos(k * a) ** (1 / k);
      const A = Math.acos((values.rt / values.rr) ** k) / k;
      drawLine(
        ctx,
        sampleCurve(a => a, -am, am, 90).map(([a]) => P(Math.min(EARTH_RADIUS, R(a)), a)),
        theme.ink,
        3,
      );
      drawStar(ctx, ...P(EARTH_RADIUS, -am), 11, theme.hot);
      drawTriangle(ctx, ...P(EARTH_RADIUS + 90, am), 9, theme.ink);
      const q = P(values.rr, -A);
      const C = [cx, cy];
      const m = P(values.rr * 0.86 > CORE_RADIUS ? values.rr * 0.86 : CORE_RADIUS * 1.02, -A);
      drawLine(ctx, [q, C], colors.r, 2.5);
      const va = Math.atan2(cy - q[1], cx - q[0]);
      const d = P(Math.min(EARTH_RADIUS, R(-A + 0.02)), -A + 0.02);
      const ra = Math.atan2(d[1] - q[1], d[0] - q[0]);
      ctx.beginPath();
      ctx.moveTo(...q);
      ctx.arc(...q, 30, Math.min(va, ra), Math.max(va, ra));
      ctx.closePath();
      ctx.fillStyle = colors.i;
      ctx.globalAlpha = 0.55;
      ctx.fill();
      ctx.globalAlpha = 1;
      drawDot(ctx, ...q, 7, colors.v, theme.pan);
      const g = (((time * 0.25) % 1) * 2 - 1) * am;
      drawDot(ctx, ...P(Math.min(EARTH_RADIUS, R(g)), g), 5, theme.ink);
      const b = P(values.rt, 0);
      drawDot(ctx, ...b, 7, colors.p, theme.pan);
      const mid = (va + ra) / 2;
      return { p: b, r: m, i: [q[0] + 24 * Math.cos(mid), q[1] + 24 * Math.sin(mid)], v: q };
    },
    growth: {
      stages: [
        {
          latex: '\\frac{\\sin@3{i_1}}{@4{v_1}}=\\frac{\\sin@3{i_2}}{@4{v_2}}',
          text: [
            'Roll a cart from a smooth road into sand at an angle. The wheel that touches the sand first slows down, the other keeps going, and the cart turns. A wave does the same at every boundary. Snell’s law puts it in numbers: angle and speed change together so that this ratio stays the same.',
            'Dorong kereta dari jalan mulus ke pasir secara menyerong. Roda yang lebih dulu menyentuh pasir melambat, roda lainnya tetap melaju, sehingga keretanya berbelok. Gelombang melakukan hal yang sama di setiap batas. Hukum Snell menyatakannya dengan angka: sudut dan kecepatan berubah bersama sehingga rasio ini tetap sama.',
          ],
          slider: {
            name: ['speed on the sand', 'kecepatan di pasir'],
            min: 1,
            max: 5,
            step: 0.25,
            start: 2,
            decimals: 2,
            unit: 'm/s',
          },
          numbers: k =>
            `\\frac{\\sin50^\\circ}{5}=\\frac{\\sin i_2}{${mathNumber(k, 2)}}\\;\\Rightarrow\\;i_2=${mathNumber(Math.asin((sin(50 * DEGREE) * k) / 5) / DEGREE)}^\\circ`,
        },
        {
          latex: '\\frac{\\sin@3{i}}{@4{v}}=@+{@1{p}}',
          text: [
            'Stack many layers, each faster than the one above. The ratio passes from layer to layer without change, so one number p describes the whole path. The speed grows, so the sine must grow too. Once it reaches 1, the ray runs level and turns back up. Add layers and the corners melt into a curve.',
            'Susun banyak lapisan, masing-masing lebih cepat daripada lapisan di atasnya. Rasio itu diteruskan dari lapisan ke lapisan tanpa berubah, sehingga satu angka p menggambarkan seluruh lintasan. Kecepatan bertambah, jadi sinusnya juga harus bertambah. Ketika mencapai 1, lintasan mendatar lalu berbalik naik. Tambah lapisannya dan sudut-sudutnya melebur menjadi kurva.',
          ],
          slider: {
            name: ['number of layers', 'jumlah lapisan'],
            min: 3,
            max: 24,
            step: 1,
            start: 5,
            decimals: 0,
            unit: '',
          },
          numbers: () =>
            `p=\\frac{\\sin30^\\circ}{${mathNumber(4.0, 1)}}=${mathNumber(0.125, 3)}${unit('s/km')}`,
        },
        {
          latex: '@2{r}\\,\\sin@3{i}=@+{@6{a}}',
          text: [
            'The Earth is a ball, and that adds one more turn. Follow a perfectly straight line through it. Nothing bends, yet the angle from the vertical keeps changing, because “down” points to the centre and turns as you move. What stays the same is r times sin i: it is always the closest distance {a} to the centre.',
            'Bumi berbentuk bola, dan itu menambah satu putaran lagi. Ikuti garis yang lurus sempurna di dalamnya. Tidak ada yang membelok, tetapi sudut terhadap arah vertikal terus berubah, karena arah “bawah” menuju pusat dan berputar ketika Anda bergerak. Yang tetap sama adalah r kali sin i: nilainya selalu jarak terdekat {a} ke pusat.',
          ],
          slider: {
            name: ['position on the line', 'posisi pada garis'],
            min: -100,
            max: 100,
            step: 1,
            start: -60,
            decimals: 0,
            unit: '%',
          },
          numbers: k => {
            const X = (Math.abs(k) / 100) * 5517;
            const r = Math.hypot(3186, X);
            return `r\\sin i=${mathNumber(r)}\\times\\sin${mathNumber(Math.asin(3186 / r) / DEGREE)}^\\circ=${mathNumber(3186)}${unit('km')}`;
          },
        },
        {
          latex: '@1{p}=\\frac{@+{@2{r}}\\,\\sin@3{i}}{@4{v(r)}}',
          text: [
            'Now put both together. The layers keep sin i over v, the ball keeps r times sin i, so in a layered ball r sin i over v is what survives. One number p names each ray. It fixes how steeply the ray leaves, how deep it turns and where it comes up again.',
            'Sekarang gabungkan keduanya. Lapisan mempertahankan sin i dibagi v, bola mempertahankan r kali sin i, sehingga pada bola berlapis yang bertahan adalah r sin i dibagi v. Satu angka p menjadi nama setiap lintasan. Angka itu menentukan seberapa curam gelombang berangkat, seberapa dalam ia berbalik, dan di mana ia muncul kembali.',
          ],
          slider: {
            name: ['ray parameter', 'parameter sinar'],
            min: 160,
            max: 720,
            step: 10,
            start: 400,
            decimals: 0,
            unit: 's/rad',
          },
          numbers: k =>
            `p=\\frac{${mathNumber(6371)}\\times\\sin${mathNumber(Math.asin((k * 8) / 6371) / DEGREE)}^\\circ}{${mathNumber(8.0, 1)}}=${mathNumber(k)}${unit('s/rad')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        if (!stage) {
          const g = height * 0.46;
          const X = width * 0.42;
          const a = 50 * DEGREE;
          const b = Math.asin((sin(a) * value) / 5);
          const L = (height * 0.44) / cos(a);
          const M = (height * 0.5) / cos(b);
          const T1 = L / 5;
          const T2 = M / value;
          const q = (time * 26) % (T1 + T2 + 6);
          const on = q < T1;
          const s = on ? q * 5 - L : Math.min(M, (q - T1) * value);
          const e = on ? a : b;
          const px = X + s * sin(e);
          const py = g + s * cos(e);
          drawBox(ctx, 0, g, width, height - g, colors[4], 0.14);
          for (let j = 0; j < 90; j++) {
            drawDot(
              ctx,
              width * (0.5 + 0.5 * noiseAt(j)),
              g + (height - g) * (0.5 + 0.5 * noiseAt(j + 300)),
              1.5,
              colors[4],
            );
          }
          drawLine(
            ctx,
            [
              [0, g],
              [width, g],
            ],
            theme.ink,
            2,
          );
          drawDashed(
            ctx,
            [
              [X, g - 90],
              [X, g + 100],
            ],
            theme.soft,
            1.5,
          );
          drawLine(
            ctx,
            [
              [X - L * sin(a), g - L * cos(a)],
              [X, g],
              [X + M * sin(b), g + M * cos(b)],
            ],
            theme.ink,
            2.5,
          );
          drawArc(ctx, X, g, 46, -PI / 2 - a, -PI / 2, colors[3]);
          drawArc(ctx, X, g, 46, PI / 2 - b, PI / 2, colors[3]);
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(PI / 2 - e);
          drawBox(ctx, -15, -10, 30, 20, theme.ink);
          drawDot(ctx, 8, -12, 4, colors[4]);
          drawDot(ctx, 8, 12, 4, colors[4]);
          ctx.restore();
          drawText(ctx, formatNumber(5, 1) + ' m/s', width - 12, g - 12, theme.ink, 'right');
          drawText(ctx, formatNumber(value, 2) + ' m/s', width - 12, g + 24, colors[4], 'right');
          return { 3: [X - 46 * sin(a / 2), g - 46 * cos(a / 2)], 4: [width - 44, g + 64] };
        }
        if (stage === 1) {
          const p = 0.125;
          const P = [[0, 0]];
          const z = (height * 0.8) / value;
          const V = j => 4 + (6 * (j + 0.5)) / value;
          const an = [];
          let X = 0;
          let j = 0;
          for (; j < value && V(j) * p < 0.995; j++) {
            const s = V(j) * p;
            an.push([X, j * z, Math.asin(s)]);
            X += (z * s) / Math.sqrt(1 - s * s);
            P.push([X, (j + 1) * z]);
          }
          const B = X + z * 0.6;
          P.push([B, j * z]);
          for (let a = P.length - 2; a >= 0; a--) {
            P.push([2 * B - P[a][0], P[a][1]]);
          }
          const u = (width - 60) / (2 * B);
          const Q = P.map(([a, b]) => [30 + a * u, height * 0.1 + b]);
          for (let a = 0; a < value; a++) {
            drawBox(
              ctx,
              0,
              height * 0.1 + a * z,
              width,
              z - 1,
              colors[4],
              0.06 + (0.34 * a) / value,
            );
          }
          drawLine(
            ctx,
            [
              [0, height * 0.1],
              [width, height * 0.1],
            ],
            theme.ink,
            2,
          );
          drawLine(ctx, Q, theme.ink, 3);
          drawStar(ctx, ...Q[0], 10, theme.ink);
          drawTriangle(ctx, Q.at(-1)[0], height * 0.1 - 10, 10, theme.ink);
          let L = 0;
          const D = Q.slice(1).map((q, a) => Math.hypot(q[0] - Q[a][0], q[1] - Q[a][1]));
          const tot = D.reduce((a, b) => a + b, 0);
          L = ((time * 0.22) % 1) * tot;
          let a = 0;
          while (a < D.length - 1 && L > D[a]) {
            L -= D[a++];
          }
          const m = [
            Q[a][0] + ((Q[a + 1][0] - Q[a][0]) * L) / D[a],
            Q[a][1] + ((Q[a + 1][1] - Q[a][1]) * L) / D[a],
          ];
          drawDot(ctx, ...m, 8, colors[1], theme.pan);
          const e = an[Math.min(1, an.length - 1)];
          const ex = 30 + e[0] * u;
          const ey = height * 0.1 + e[1];
          const th = Math.atan(Math.tan(e[2]) * u);
          drawDashed(
            ctx,
            [
              [ex, ey],
              [ex, ey + 44],
            ],
            colors[3],
            2,
          );
          drawArc(ctx, ex, ey, 34, PI / 2 - th, PI / 2, colors[3]);
          return {
            1: m,
            3: [ex + 34 * sin(th / 2), ey + 34 * cos(th / 2)],
            4: [width - 26, height * 0.1 + height * 0.8 * 0.86],
          };
        }
        if (stage === 2) {
          const X = width * 0.5;
          const Y = height * 0.5;
          const R = height * 0.45;
          const a = R * 0.5;
          const px = X + (R * 0.866 * value) / 100;
          const py = Y - a;

          ctx.beginPath();
          ctx.arc(X, Y, R, 0, TAU);
          ctx.fillStyle = theme.line;
          ctx.globalAlpha = 0.5;
          ctx.fill();
          ctx.globalAlpha = 1;
          drawLine(
            ctx,
            [
              [X - R * 1.15, py],
              [X + R * 1.15, py],
            ],
            theme.ink,
            2.5,
          );
          drawLine(
            ctx,
            [
              [px, py],
              [X, Y],
            ],
            colors[2],
            3,
          );
          drawDashed(
            ctx,
            [
              [X, Y],
              [X, py],
            ],
            colors[6],
            3,
          );
          drawDot(ctx, X, Y, 5, theme.ink);
          drawDot(ctx, px, py, 8, theme.ink, theme.pan);
          const v = Math.atan2(Y - py, X - px);
          drawArc(ctx, px, py, 30, v, px < X ? 0 : PI, colors[3]);
          return {
            2: [(px + X) / 2, (py + Y) / 2],
            3: [
              px + 30 * cos((v + (px < X ? 0 : PI)) / 2),
              py + 30 * sin((v + (px < X ? 0 : PI)) / 2),
            ],
            6: [X, Y - a / 2],
          };
        }
        const p = (value * 8) / 6371;
        const R = Math.min(height * 0.84, width * 0.46);
        const X = width / 2;
        const Y = height * 0.95;
        const o = 1 / (2 * p);
        const D = Math.sqrt(2 + o * o);
        const fm = Math.acos((D * D + o * o - 1) / (2 * D * o));
        for (let j = 0; j < 9; j++) {
          ctx.beginPath();
          ctx.arc(X, Y, R * (1 - j / 9), PI, TAU);
          ctx.closePath();
          ctx.fillStyle = colors[4];
          ctx.globalAlpha = 0.09;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        const at = f => [X + R * o * sin(f), Y - R * (D - o * cos(f))];
        drawLine(
          ctx,
          sampleCurve(f => f, -fm, fm, 80).map(([f]) => at(f)),
          theme.ink,
          3,
        );
        drawStar(ctx, ...at(-fm), 10, theme.ink);
        drawTriangle(ctx, at(fm)[0], at(fm)[1] - 10, 10, theme.ink);
        const f = fm * (((time * 0.3) % 2) - 1);
        const m = at(f);
        const dv = Math.atan2(Y - m[1], X - m[0]);
        let dr = Math.atan2(-sin(f), cos(f));
        if (f > 0) {
          dr = Math.atan2(sin(f), -cos(f));
        }
        drawLine(ctx, [m, [X, Y]], colors[2], 3);
        drawArc(ctx, ...m, 26, dv, dr < 0 ? dr + (dv > PI / 2 + 1 ? TAU : 0) : dr, colors[3]);
        drawDot(ctx, ...m, 7, colors[1], theme.pan);
        drawDot(ctx, X, Y, 5, theme.ink);
        return {
          1: m,
          2: [(m[0] + X) / 2, (m[1] + Y) / 2],
          3: [m[0] + 26 * cos((dv + dr) / 2), m[1] + 26 * sin((dv + dr) / 2)],
          4: [X + R * 0.6, Y - R * 0.25],
        };
      },
    },
  });
}
