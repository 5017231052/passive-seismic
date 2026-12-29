// Equation 7: Which noise builds the signal?

{
  addEquation({
    id: 'm-delay',
    menuName: ['Delay and angle', 'Selisih waktu dan sudut'],
    title: ['7. Which noise builds the signal?', '7. Noise mana yang membentuk sinyal?'],
    intro: [
      'A wave that comes in at an angle reaches the second station after an extra piece of path. That piece is one side of a right triangle, and its cosine decides which directions add up.',
      'Gelombang yang datang miring mencapai stasiun kedua setelah menempuh lintasan tambahan. Lintasan itu adalah satu sisi segitiga siku-siku, dan kosinusnya menentukan arah mana yang saling menguatkan.',
    ],
    latex: '@u{\\tau}=\\frac{@D{D}\\,\\cos @a{\\theta}}{@c{c}}',
    symbols: {
      u: {
        latex: '\\tau',
        name: ['delay between A and B', 'selisih waktu antara A dan B'],
        meaning: [
          'Time between the shaking at A and the same shaking at B. Negative when B shakes first.',
          'Waktu antara getaran di A dan getaran yang sama di B. Nilainya negatif jika B bergetar lebih dulu.',
        ],
        unit: 's',
        decimals: 2,
      },
      D: {
        latex: 'D',
        name: ['distance between the stations', 'jarak antarstasiun'],
        meaning: ['Straight line from A to B.', 'Garis lurus dari A ke B.'],
        unit: 'km',
        decimals: 0,
        slider: { min: 4, max: 30, step: 1, start: 18 },
      },
      a: {
        latex: '\\theta',
        name: ['direction of the wave', 'arah datang gelombang'],
        meaning: [
          'Angle between the path of the wave and the line from A to B.',
          'Sudut antara arah rambat gelombang dan garis dari A ke B.',
        ],
        unit: '°',
        decimals: 0,
        slider: { min: 0, max: 180, step: 1, start: 40 },
      },
      c: {
        latex: 'c',
        name: ['wave speed', 'kecepatan gelombang'],
        meaning: [
          'Speed of the surface wave across the array.',
          'Kecepatan gelombang permukaan yang melintasi jaringan stasiun.',
        ],
        unit: 'km/s',
        decimals: 1,
        slider: { min: 1, max: 4, step: 0.1, start: 3 },
      },
    },
    calculate: v => {
      v.u = (v.D * Math.cos(v.a * DEGREE)) / v.c;
    },
    numbers: v =>
      `\\tau=\\frac{${mathNumber(v.D)}\\times\\cos ${mathNumber(v.a)}^\\circ}{${mathNumber(v.c, 1)}}=${mathNumber(v.u, 2)}${unit('s')}`,
    goal: {
      task: [
        'Find the direction from which A and B shake at the same moment.',
        'Temukan arah datang yang membuat A dan B bergetar pada saat yang sama.',
      ],
      solved: v => v.a === 90,
    },
    derivation: [
      {
        text: [
          'Drop a wavefront through A at right angles to the path. What is left on the way to B is the side next to θ.',
          'Tarik muka gelombang melalui A, tegak lurus terhadap arah rambat. Sisa jarak menuju B adalah sisi di samping θ.',
        ],
        latex: '\\ell=D\\cos\\theta',
      },
      {
        text: [
          'Divide the extra path by the speed.',
          'Bagi lintasan tambahan itu dengan kecepatan.',
        ],
        latex: '\\tau(\\theta)=\\frac{D\\cos\\theta}{c}',
      },
      {
        text: [
          'Ask where the delay stops changing with direction.',
          'Cari arah ketika selisih waktu tidak lagi berubah terhadap arah.',
        ],
        latex:
          '\\frac{d\\tau}{d\\theta}=-\\frac{D}{c}\\sin\\theta=0\\;\\Rightarrow\\;\\theta=0^\\circ,\\,180^\\circ',
      },
      {
        text: [
          'Near these directions the delay is flat, so many sources share it and add up. These are the stationary-phase zones.',
          'Di sekitar arah ini, selisih waktu hampir tetap, sehingga banyak sumber memiliki nilai yang sama dan saling menguatkan. Inilah zona fase stasioner.',
        ],
        latex: '\\tau\\approx\\frac{D}{c}\\left(1-\\frac{\\theta^2}{2}\\right)',
      },
      {
        text: [
          'Everywhere else neighbouring sources arrive out of step and cancel. What survives is the true travel time.',
          'Di arah lain, sumber yang bersebelahan tiba tidak serempak dan saling menghapus. Yang tersisa adalah waktu tempuh yang sebenarnya.',
        ],
        latex: '\\tau_{\\max}=\\frac{D}{c}',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const s = Math.min((width - 90) / 30, height * 0.031);
      const m = width / 2;
      const Y0 = height * 0.48;
      const A = [m - (values.D * s) / 2, Y0];
      const B = [m + (values.D * s) / 2, Y0];
      const a = values.a * DEGREE;
      const d = [Math.cos(a), Math.sin(a)];
      const k = 26;
      const o = (time * values.c * 14) % k;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, height * 0.76);
      ctx.clip();
      for (let i = -30; i < 30; i++) {
        const q = i * k + o;
        const X = m + d[0] * q;
        const Y = Y0 + d[1] * q;
        ctx.globalAlpha = 0.4;
        drawLine(
          ctx,
          [
            [X - d[1] * 900, Y + d[0] * 900],
            [X + d[1] * 900, Y - d[0] * 900],
          ],
          colors.c,
          1.5,
        );
      }
      ctx.globalAlpha = 1;
      const e = values.D * s * Math.cos(a);
      const F = [B[0] - d[0] * e, B[1] - d[1] * e];
      drawLine(ctx, [A, B], colors.D, 3);
      drawDashed(ctx, [A, F], theme.ink, 2);
      drawLine(ctx, [F, B], colors.u, 6);
      ctx.beginPath();
      ctx.moveTo(...B);
      const b0 = Math.PI;
      const b1 = Math.PI + a;
      ctx.arc(...B, 34, b0, b1);
      ctx.closePath();
      ctx.fillStyle = colors.a;
      ctx.globalAlpha = 0.5;
      ctx.fill();
      ctx.globalAlpha = 1;
      drawArrow(
        ctx,
        m - d[0] * 24,
        Y0 - d[1] * 24 + 44,
        m + d[0] * 26,
        Y0 + d[1] * 26 + 44,
        colors.c,
        4,
      );
      ctx.restore();
      drawTriangle(ctx, A[0], A[1], 11, theme.ink, theme.pan);
      drawTriangle(ctx, B[0], B[1], 11, theme.ink, theme.pan);
      drawText(ctx, 'A', A[0] - 16, A[1] - 14, theme.ink, 'right');
      drawText(ctx, 'B', B[0] + 16, B[1] - 14, theme.ink);
      const y = height * 0.88;
      const toX = q => m + (q * (width - 80)) / 60;
      drawLine(
        ctx,
        [
          [toX(-30), y],
          [toX(30), y],
        ],
        theme.soft,
        1.5,
      );
      drawLine(
        ctx,
        [
          [m, y - 9],
          [m, y + 9],
        ],
        theme.ink,
        2.5,
      );
      drawBox(ctx, Math.min(m, toX(values.u)), y - 6, Math.abs(toX(values.u) - m), 12, colors.u);
      drawText(ctx, 'A', m, y + 24, theme.ink, 'center');
      drawText(
        ctx,
        'B ' + (values.u < 0 ? '−' : '+') + formatNumber(Math.abs(values.u), 1) + ' s',
        toX(values.u) + (values.u < 0 ? -6 : 6),
        y - 12,
        colors.u,
        values.u < 0 ? 'right' : 'left',
      );
      return {
        u: [(F[0] + B[0]) / 2, (F[1] + B[1]) / 2],
        D: [A[0] + (B[0] - A[0]) * 0.3, A[1]],
        a: [B[0] + 27 * Math.cos((b0 + b1) / 2), B[1] + 27 * Math.sin((b0 + b1) / 2)],
        c: [m + d[0] * 26, Y0 + d[1] * 26 + 44],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{\\tau}=\\frac{@2{D}}{@4{c}}',
          text: [
            'Two friends, A and B, stand on a road with the distance D between them. A runner with the speed c passes A first and B a little later. The delay between the two is distance over speed, the same division as in section 1.',
            'Dua teman, A dan B, berdiri di jalan dengan jarak D di antara mereka. Pelari dengan kecepatan c melewati A lebih dulu dan B sedikit kemudian. Selisih waktu di antara keduanya adalah jarak dibagi kecepatan, pembagian yang sama seperti pada bagian 1.',
          ],
          slider: {
            name: ['distance between the stations', 'jarak antarstasiun'],
            min: 5,
            max: 30,
            step: 1,
            start: 18,
            decimals: 0,
            unit: 'm',
          },
          numbers: k =>
            `\\tau=\\frac{${k}}{${mathNumber(3.0, 1)}}=${mathNumber(k / 3, 1)}${unit('s')}`,
        },
        {
          latex: '@1{\\tau}=@+{0}',
          text: [
            'Now they stand on a beach, side by side in the water. A long wave rolls in from the sea and lifts both at the same moment. The distance between them has not changed, but the delay is zero. So the distance alone cannot be the whole story. The direction matters.',
            'Sekarang mereka berdiri di pantai, bersebelahan di dalam air. Ombak panjang datang dari laut dan mengangkat keduanya pada saat yang sama. Jarak di antara mereka tidak berubah, tetapi selisih waktunya nol. Jadi, jarak saja tidak cukup. Arahnya ikut berperan.',
          ],
        },
        {
          latex: '@+{\\Delta}=@2{D}\\,@+{\\cos@3{\\theta}}',
          text: [
            'Let the wave come at an angle. When its front touches A, it still has the blue piece Δ to go before it touches B. Front and path meet at a right angle, so Δ is the side of a right triangle next to θ, and that side is D cos θ. It works like a shadow: long at 0°, gone at 90°.',
            'Biarkan gelombang datang menyerong. Ketika mukanya menyentuh A, masih ada potongan biru Δ yang harus ditempuh sebelum menyentuh B. Muka gelombang dan lintasannya bertemu tegak lurus, jadi Δ adalah sisi segitiga siku-siku di sebelah θ, dan sisi itu sama dengan D cos θ. Sifatnya seperti bayangan: panjang pada 0°, hilang pada 90°.',
          ],
          slider: {
            name: ['direction of the wave', 'arah gelombang'],
            min: 0,
            max: 180,
            step: 5,
            start: 40,
            decimals: 0,
            unit: '°',
          },
          numbers: k =>
            `\\Delta=18\\times\\cos${k}^\\circ=${mathNumber(18 * cos(k * DEGREE), 1)}${unit('m')}`,
        },
        {
          latex: '@1{\\tau}=\\frac{@2{D}\\,@+{\\cos@3{\\theta}}}{@4{c}}',
          text: [
            'Divide the extra piece by the speed and you have the delay for every direction. Both earlier cases are inside: at 0° the cosine is 1 and the runner is back, at 90° it is 0 and the beach is back. Beyond 90° the wave reaches B first, and the delay turns negative.',
            'Bagi potongan tambahan itu dengan kecepatan dan Anda mendapat selisih waktu untuk setiap arah. Kedua keadaan sebelumnya ada di dalamnya: pada 0° kosinusnya 1 dan pelari muncul lagi, pada 90° kosinusnya 0 dan pantai muncul lagi. Di atas 90° gelombang mencapai B lebih dulu, dan selisih waktunya menjadi negatif.',
          ],
          slider: {
            name: ['direction of the wave', 'arah gelombang'],
            min: 0,
            max: 180,
            step: 5,
            start: 40,
            decimals: 0,
            unit: '°',
          },
          numbers: k =>
            `\\tau=\\frac{18\\times\\cos${k}^\\circ}{${mathNumber(3.0, 1)}}=${mathNumber((18 * cos(k * DEGREE)) / 3, 1)}${unit('s')}`,
        },
      ],
      scene(ctx, width, height, stage, value, time, colors) {
        const D = stage ? 18 : value;
        const s = Math.min((width - 90) / 30, height * 0.031);
        const Y = height * (stage === 0 ? 0.4 : 0.46);
        const m = width / 2;
        const a = [m - (D * s) / 2, Y];
        const b = [m + (D * s) / 2, Y];
        const th = stage === 0 ? 0 : stage === 1 ? PI / 2 : value * DEGREE;
        const d = [cos(th), sin(th)];
        const e = D * s * cos(th);
        const tl = () => {
          const y = height * 0.88;
          const q = width * 0.045;
          drawLine(
            ctx,
            [
              [24, y],
              [width - 24, y],
            ],
            theme.soft,
            1.5,
          );
          const v = (D * cos(th)) / 3;
          drawBox(ctx, Math.min(m, m + v * q), y - 6, Math.abs(v * q), 12, colors[1]);
          drawLine(
            ctx,
            [
              [m, y - 12],
              [m, y + 12],
            ],
            theme.ink,
            3,
          );
          drawText(ctx, 'A', m, y + 28, theme.ink, 'center');
          drawText(
            ctx,
            'B ' + (v < 0 ? '' : '+') + formatNumber(v, 1) + ' s',
            m + v * q,
            y - 14,
            colors[1],
            v < 0 ? 'right' : 'left',
          );
          return [m + (v * q) / 2, y];
        };
        if (!stage) {
          drawRoad(ctx, width, Y + 24);
          const L = ((time * 4.2) % (D + 12)) - 6;
          const X = a[0] + L * s;
          drawDot(ctx, X, Y - 14, 7, colors[4]);
          drawLine(
            ctx,
            [
              [X, Y - 8],
              [X - 3, Y + 8],
              [X - 11 + 7 * sin(time * 12), Y + 22],
            ],
            colors[4],
            3,
          );
          drawLine(
            ctx,
            [
              [X - 3, Y + 8],
              [X + 7 - 7 * sin(time * 12), Y + 22],
            ],
            colors[4],
            3,
          );
          drawLine(
            ctx,
            [
              [X - 9, Y + 2],
              [X, Y - 4],
              [X + 9, Y + 1],
            ],
            colors[4],
            3,
          );
          drawArrow(ctx, X + 14, Y - 14, X + 38, Y - 14, colors[4], 2.5);
          for (const [p, q] of [
            [a, 'A'],
            [b, 'B'],
          ]) {
            const o = Math.abs(p[0] - X) < 16;
            drawTriangle(ctx, p[0], Y + 40, o ? 14 : 11, theme.ink);
            drawText(ctx, q, p[0] - 22, Y + 46, theme.ink, 'center');
          }
          drawSpan(ctx, a[0], b[0], Y + 66, colors[2]);
          return { 1: tl(), 2: [m, Y + 66], 4: [X, Y - 14] };
        }
        const G = 26;
        const o = (time * 3 * s) % G;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, height * 0.76);
        ctx.clip();
        withAlpha(ctx, 0.5, () => {
          for (let j = -30; j < 30; j++) {
            const q = j * G + o;
            const p = [a[0] + d[0] * q, a[1] + d[1] * q];
            drawLine(
              ctx,
              [
                [p[0] - d[1] * 900, p[1] + d[0] * 900],
                [p[0] + d[1] * 900, p[1] - d[0] * 900],
              ],
              colors[4],
              stage === 1 ? 3 : 1.8,
            );
          }
        });
        ctx.restore();
        drawLine(ctx, [a, b], colors[2], 3.5);
        if (stage > 1) {
          const f = [b[0] - d[0] * e, b[1] - d[1] * e];
          drawDashed(ctx, [a, f], theme.ink, 2.5);
          drawLine(ctx, [f, b], colors[1], 6);
          const q = e < 0 ? [Math.atan2(-d[1], -d[0]), -PI] : [PI, PI + th];
          drawArc(ctx, ...b, 32, q[0], q[1], colors[3]);
        }
        const up = stage === 1 ? -7 * cos((TAU * o) / G) : 0;
        for (const [p, q, z] of [
          [a, 'A', -22],
          [b, 'B', 22],
        ]) {
          drawTriangle(ctx, p[0], p[1] + up, 12, theme.ink, theme.pan);
          drawText(ctx, q, p[0] + z, p[1] + 20, theme.ink, 'center');
        }
        drawArrow(
          ctx,
          m + d[0] * -14,
          Y + 44 - d[1] * 14,
          m + d[0] * 26,
          Y + 44 + d[1] * 26,
          colors[4],
          4,
        );
        const an = {
          2: [m - D * s * 0.22, Y],
          3: [b[0] - 32 * cos(th / 2), b[1] - 32 * sin(th / 2)],
        };
        if (stage === 1) {
          return { 1: tl() };
        }
        if (stage === 2) {
          return an;
        }
        return { ...an, 1: tl(), 4: [m + d[0] * 26, Y + 44 + d[1] * 26] };
      },
    },
  });
}
