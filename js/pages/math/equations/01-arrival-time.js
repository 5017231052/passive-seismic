// Equation 1: When does the wave arrive?

{
  addEquation({
    id: 'm-time',
    menuName: ['Arrival time', 'Waktu tiba'],
    title: ['1. When does the wave arrive?', '1. Kapan gelombang tiba?'],
    intro: [
      'The simplest equation on this site is also the most used. A station reads one number from its clock, and that number mixes when the earthquake began with how far away it was.',
      'Persamaan paling sederhana di situs ini juga yang paling sering digunakan. Stasiun membaca satu angka dari jamnya, dan angka itu mencampur waktu mulai gempa dengan jaraknya.',
    ],
    latex: '@ti{t_i}=@t0{t_0}+\\frac{@d{d_i}}{@v{v}}',
    symbols: {
      ti: {
        latex: 't_i',
        name: ['arrival time', 'waktu tiba'],
        meaning: [
          'What the station clock shows when the ground first moves.',
          'Waktu pada jam stasiun ketika tanah mulai bergerak.',
        ],
        unit: 's',
        decimals: 1,
      },
      t0: {
        latex: 't_0',
        name: ['start time', 'waktu mulai'],
        meaning: [
          'When the rock broke. Nobody records it, so it has to be found together with the place.',
          'Waktu batuan patah. Tidak ada yang merekamnya, sehingga harus dicari bersama lokasinya.',
        ],
        unit: 's',
        decimals: 1,
        slider: { min: 0, max: 10, step: 0.5, start: 2 },
      },
      d: {
        latex: 'd_i',
        name: ['distance to the station', 'jarak ke stasiun'],
        meaning: [
          'Length of the ray from the earthquake to station i.',
          'Panjang lintasan gelombang dari gempa ke stasiun i.',
        ],
        unit: 'km',
        decimals: 0,
        slider: { min: 6, max: 60, step: 1, start: 30 },
      },
      v: {
        latex: 'v',
        name: ['wave speed', 'kecepatan gelombang'],
        meaning: [
          'How fast the wavefront crosses the rock. P waves in the upper crust travel at about 6 km/s.',
          'Kecepatan muka gelombang melintasi batuan. Gelombang P di kerak atas merambat sekitar 6 km/s.',
        ],
        unit: 'km/s',
        decimals: 1,
        slider: { min: 2, max: 8, step: 0.5, start: 6 },
      },
    },
    calculate: v => {
      v.ti = v.t0 + v.d / v.v;
    },
    numbers: v =>
      `t_i=${mathNumber(v.t0, 1)}+\\frac{${mathNumber(v.d)}}{${mathNumber(v.v, 1)}}=${mathNumber(v.ti, 1)}${unit('s')}`,
    goal: {
      task: ['Make the wave arrive at exactly 12 s.', 'Buat gelombang tiba tepat pada 12 s.'],
      solved: v => Math.abs(v.ti - 12) < 0.06,
    },
    derivation: [
      {
        text: [
          'The wave crosses a short piece ds of its path in a short time.',
          'Gelombang melewati potongan pendek ds dari lintasannya dalam waktu singkat.',
        ],
        latex: 'dt=\\frac{ds}{v}',
      },
      {
        text: [
          'Add all the pieces from the source to the station.',
          'Jumlahkan semua potongan dari sumber sampai stasiun.',
        ],
        latex: 't=\\int_0^d\\frac{ds}{v}',
      },
      {
        text: [
          'In uniform rock v is the same everywhere, so it leaves the integral.',
          'Pada batuan homogen, nilai v sama di semua tempat, sehingga dapat dikeluarkan dari integral.',
        ],
        latex: 't=\\frac{1}{v}\\int ds=\\frac{d}{v}',
      },
      {
        text: [
          'The clock was already running when the earthquake began, so add the start time. S and P waves share it, so their difference removes it.',
          'Jam sudah berjalan ketika gempa mulai, sehingga waktu mulai ditambahkan. Gelombang S dan P memiliki waktu mulai yang sama, sehingga selisihnya menghapus waktu itu.',
        ],
        latex: 't_S-t_P=d\\left(\\frac{1}{V_s}-\\frac{1}{V_p}\\right)',
      },
    ],
    draw(ctx, width, height, values, time, colors) {
      const X0 = 26;
      const X = X0 + ((width - 56) * values.d) / 60;
      const g = height * 0.5;
      const T = s => 14 + ((width - 28) * s) / 42;
      const now = (time * 4) % (values.ti + 4);
      const r = Math.max(0, (((now - values.t0) * values.v) / 60) * (width - 56));
      const lim = X - X0 + 30;
      const ra = clamp(r, 16, (X - X0) * 0.98);
      drawBox(ctx, 0, g, width, height * 0.17, theme.line, 0.55);
      drawLine(
        ctx,
        [
          [0, g],
          [width, g],
        ],
        theme.ink,
        2.5,
      );
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, height * 0.67);
      ctx.clip();
      for (const k of [0, 13, 26]) {
        if (r > k) {
          ctx.globalAlpha = (1 - k / 40) * clamp((lim - r) / 30 + 0.12, 0, 1);
          ctx.strokeStyle = colors.v;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(X0, g, r - k, -1.25, 0.5);
          ctx.stroke();
        }
      }
      ctx.restore();
      drawStar(ctx, X0, g, 11, colors.t0);
      const hit = now > values.ti && now < values.ti + 3;
      drawTriangle(ctx, X, g - 13 + (hit ? 3 * Math.sin(now * 22) : 0), 11, colors.ti, theme.pan);
      drawSpan(ctx, X0, X, g + height * 0.105, colors.d);
      const y = height * 0.86;
      drawLine(
        ctx,
        [
          [14, y],
          [width - 14, y],
        ],
        theme.soft,
        1.5,
      );
      for (let s = 0; s <= 40; s += 10) {
        drawText(
          ctx,
          formatNumber(s) + (s === 40 ? ' s' : ''),
          T(s),
          height - 4,
          theme.soft,
          s ? (s === 40 ? 'right' : 'center') : 'left',
        );
      }
      drawLine(
        ctx,
        sampleCurve(
          X =>
            y -
            (X > T(values.ti) && X < T(now)
              ? 12 * Math.sin((X - T(values.ti)) * 0.5) * Math.exp(-(X - T(values.ti)) / 26)
              : 0),
          14,
          width - 14,
        ),
        theme.ink,
        1.8,
      );
      drawLine(
        ctx,
        [
          [T(values.t0), y - 14],
          [T(values.t0), y + 5],
        ],
        colors.t0,
        3,
      );
      drawLine(
        ctx,
        [
          [T(values.ti), y - 14],
          [T(values.ti), y + 5],
        ],
        colors.ti,
        3,
      );
      return {
        ti: [T(values.ti), y - 14],
        t0: [X0, g - 11],
        d: [(X0 + X) / 2, g + height * 0.105],
        v: [
          X0 + ra * Math.cos(Math.min(0.6, (g - 14) / ra)),
          g - ra * Math.sin(Math.min(0.6, (g - 14) / ra)),
        ],
      };
    },
    growth: {
      stages: [
        {
          latex: '@1{t}=\\frac{@3{d}}{@4{v}}',
          text: [
            'Start with a drive. You cover the distance d with the speed v, so the time is d divided by v. Twice the distance takes twice as long, twice the speed takes half as long. The division says exactly that.',
            'Mulai dari perjalanan mobil. Anda menempuh jarak d dengan kecepatan v, sehingga waktunya adalah d dibagi v. Jarak dua kali lipat membutuhkan waktu dua kali lipat, kecepatan dua kali lipat membutuhkan waktu setengahnya. Pembagian itu menyatakan hal yang sama.',
          ],
          slider: {
            name: DISTANCE_NAME,
            min: 10,
            max: 120,
            step: 5,
            start: 60,
            decimals: 0,
            unit: 'km',
          },
          numbers: k => `t=\\frac{${mathNumber(k)}}{30}=${mathNumber(k / 30, 1)}${unit('h')}`,
        },
        {
          latex: '@1{t}=\\frac{@3{d}}{@+{@4{v}}}',
          text: [
            'Swap the car for an earthquake wave. The division stays the same. Only the driver has changed: the rock now sets the speed, and stiff rock drives fast. The number here is what a stopwatch would show if you could press it when the rock breaks.',
            'Ganti mobil dengan gelombang gempa. Pembagiannya tetap sama. Yang berubah hanya pengemudinya: sekarang batuan yang menentukan kecepatan, dan batuan yang kaku membuatnya cepat. Angka ini adalah hasil stopwatch seandainya bisa ditekan saat batuan patah.',
          ],
          slider: {
            name: SPEED_NAME,
            min: 2,
            max: 8,
            step: 0.5,
            start: 6,
            decimals: 1,
            unit: 'km/s',
          },
          numbers: k => `t=\\frac{30}{${mathNumber(k, 1)}}=${mathNumber(30 / k, 1)}${unit('s')}`,
        },
        {
          latex: '@1{t}=@+{@2{t_0}+}\\frac{@3{d}}{@4{v}}',
          text: [
            'Nobody presses a stopwatch when the rock breaks. A station only has a clock that is already running. So its reading holds two parts: the moment the earthquake began, t₀, and the travel time after it. Two parts one after the other are added.',
            'Tidak ada yang menekan stopwatch ketika batuan patah. Stasiun hanya memiliki jam yang sudah berjalan. Jadi, bacaannya berisi dua bagian: saat gempa mulai, t₀, dan waktu tempuh sesudahnya. Dua bagian yang berurutan dijumlahkan.',
          ],
          slider: {
            name: ['start time', 'waktu mulai'],
            min: 0,
            max: 20,
            step: 0.5,
            start: 6,
            decimals: 1,
            unit: 's',
          },
          numbers: k => `t=${mathNumber(k, 1)}+\\frac{30}{6}=${mathNumber(k + 5, 1)}${unit('s')}`,
        },
        {
          latex: '@1{t_{@+{i}}}=@2{t_0}+\\frac{@3{d_{@+{i}}}}{@4{v}}',
          text: [
            'One late reading can mean that the earthquake began late or that it was far away. One station cannot tell. More stations can: each has its own distance, but all share the same t₀. The small i is only the number of the station. Move the earthquake and compare the three ticks.',
            'Satu bacaan yang lambat bisa berarti gempanya mulai terlambat atau letaknya jauh. Satu stasiun tidak dapat membedakannya. Beberapa stasiun dapat: masing-masing memiliki jarak sendiri, tetapi t₀ sama untuk semuanya. Huruf kecil i hanyalah nomor stasiun. Geser gempanya dan bandingkan ketiga tandanya.',
          ],
          slider: {
            name: ['position of the earthquake', 'posisi gempa'],
            min: 0,
            max: 60,
            step: 1,
            start: 12,
            decimals: 0,
            unit: 'km',
          },
          numbers: k =>
            [20, 40, 58]
              .map((s, j) => `t_${j + 1}=${mathNumber(5 + Math.abs(s - k) / 6, 1)}`)
              .join('\\qquad ') + unit('s'),
        },
      ],
      scene(ctx, width, height, stage, value, time, colors, reveal) {
        const a = 30;
        const W = width - 60;
        const g = height * 0.4;
        if (!stage) {
          const X = a + (W * value) / 120;
          const q = Math.min(1, (time * 0.3) % 1.3);
          const X1 = a + (X - a) * q;
          drawRoad(ctx, width, g);
          drawHouse(ctx, X + 16, g);
          drawCar(ctx, X1, g, colors[4]);
          drawSpan(ctx, a, X, g + 26, colors[3]);
          drawClock(ctx, width * 0.5, height * 0.8, 30, (q * value) / 360, colors[1]);
          drawText(
            ctx,
            formatNumber((q * value) / 30, 1) + ' h',
            width * 0.5 + 44,
            height * 0.8 + 5,
            colors[1],
          );
          return { 1: [width * 0.5 - 30, height * 0.8], 3: [(a + X) / 2, g + 26], 4: [X1, g - 20] };
        }
        const V = stage === 1 ? value : 6;
        const T0 = stage === 2 ? value : stage === 3 ? 5 : 0;
        const s0 = stage === 3 ? value : 0;
        const st = stage === 3 ? [20, 40, 58] : [30];
        const toX = s => a + (W * s) / 60;
        const ar = st.map(s => T0 + Math.abs(s - s0) / V);
        const now = (time * 4) % (Math.max(...ar) + 4);
        const r = Math.max(0, (((now - T0) * V) / 60) * W);
        const y = height * 0.86;
        const T = s => 14 + ((width - 28) * s) / 30;
        drawBox(ctx, 0, g, width, height * 0.24, theme.line, 0.55);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, g, width, height * 0.24);
        ctx.clip();
        for (const q of [0, 12, 24]) {
          if (r > q) {
            withAlpha(ctx, 1 - q / 36, () => drawArc(ctx, toX(s0), g, r - q, 0, PI, colors[4]));
          }
        }
        ctx.restore();
        drawLine(
          ctx,
          [
            [0, g],
            [width, g],
          ],
          theme.ink,
          2.5,
        );
        drawStar(ctx, toX(s0), g, 11, stage > 1 ? colors[2] : theme.ink);
        st.forEach((s, j) => {
          const hit = now > ar[j] && now < ar[j] + 3;
          drawTriangle(
            ctx,
            toX(s),
            g - 13 + (hit ? 3 * sin(now * 22) : 0),
            11,
            colors[1],
            theme.pan,
          );
          if (st.length > 1) {
            drawText(ctx, formatNumber(j + 1), toX(s), g - 32, theme.ink, 'center');
          }
        });
        const m = st.length - 1;
        drawSpan(ctx, toX(s0), toX(st[m]), g + height * 0.15, colors[3]);
        drawLine(
          ctx,
          [
            [14, y],
            [width - 14, y],
          ],
          theme.soft,
          1.5,
        );
        for (let s = 0; s <= 30; s += 10) {
          drawText(
            ctx,
            formatNumber(s) + (s === 30 ? ' s' : ''),
            T(s),
            height - 4,
            theme.soft,
            s ? (s === 30 ? 'right' : 'center') : 'left',
          );
        }
        if (stage > 1) {
          withAlpha(ctx, reveal(2), () =>
            drawLine(
              ctx,
              [
                [T(T0), y - 12],
                [T(T0), y + 8],
              ],
              colors[2],
              4,
            ),
          );
        }
        drawBox(
          ctx,
          T(T0),
          y - 4,
          T(Math.min(Math.max(...ar), now)) - T(T0) > 0
            ? T(Math.min(Math.max(...ar), now)) - T(T0)
            : 0,
          8,
          colors[3],
          0.35,
        );
        ar.forEach(q =>
          drawLine(
            ctx,
            [
              [T(q), y - 14],
              [T(q), y + 8],
            ],
            now > q ? colors[1] : theme.line,
            4,
          ),
        );
        const f = Math.min(r, Math.abs(toX(st[m]) - toX(s0)));
        return {
          1: [T(ar[m]), y - 14],
          ...(stage > 1 ? { 2: [T(T0), y - 12] } : {}),
          3: [(toX(s0) + toX(st[m])) / 2, g + height * 0.15],
          4: [
            clamp(toX(s0) + f * 0.8 * (st[m] < s0 ? -1 : 1), 8, width - 8),
            g + Math.min(height * 0.22, f * 0.6),
          ],
        };
      },
    },
  });
}
