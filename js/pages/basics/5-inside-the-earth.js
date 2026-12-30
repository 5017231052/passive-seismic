// How we know that the Earth has a core. Rays run through thin shells of constant speed: straight inside a shell, bent at its edges.

{
  addToPage(
    'basics',
    labSection(
      'b-earth',
      ['5. How do we know the Earth has a core?', '5. Bagaimana inti Bumi diketahui?'],
      P(
        'A wave bends whenever its speed changes along the way. In a sphere the rule keeps one number constant along the whole path:',
        'Gelombang membelok setiap kali kecepatannya berubah di sepanjang lintasan. Di dalam bola, ada satu nilai yang tetap sepanjang lintasan. Secara matematis, aturannya dinyatakan sebagai berikut',
      ) +
        equation(['p=\\frac{r\\,\\sin i}{v(r)}'], [], 'm-ray') +
        P(
          'r is the distance from the centre, i is the angle between the path and the vertical, and v is the speed at that depth. Speed grows with depth in the mantle, so paths curve back up to the surface.',
          'dengan r adalah jarak dari pusat Bumi, i adalah sudut antara lintasan dan arah vertikal, dan v adalah kecepatan pada kedalaman itu. Kecepatan di mantel bertambah terhadap kedalaman, sehingga lintasan melengkung kembali ke permukaan.',
        ) +
        `<ol class="st one"><li><b>1906</b>${TM('Oldham saw that waves arrive late or go missing on the far side of the Earth. Something inside must slow them down: the core.', 'Oldham melihat bahwa gelombang tiba terlambat atau hilang di sisi jauh Bumi. Pasti ada sesuatu di dalam yang memperlambatnya, yaitu inti.')}</li><li><b>1909</b>${TM('Mohorovičić found a sharp jump in speed at the base of the crust, now called the Moho.', 'Mohorovičić menemukan lonjakan kecepatan di dasar kerak, yang sekarang disebut Moho.')}</li><li><b>1914</b>${TM('Gutenberg placed the top of the core at a depth of about 2,900 km, still the accepted value.', 'Gutenberg menetapkan batas atas inti pada kedalaman sekitar 2.900 km, nilai yang masih digunakan.')}</li><li><b>1926</b>${TM('Jeffreys compared the stiffness of the mantle with the way the whole Earth responds to the tides. The core had to be liquid.', 'Jeffreys membandingkan kekakuan mantel dengan respons seluruh Bumi terhadap pasang surut. Inti harus berwujud cair.')}</li><li><b>1936</b>${TM('Lehmann explained faint waves inside the shadow with a smaller, faster inner core.', 'Lehmann menjelaskan gelombang lemah di dalam zona bayangan dengan adanya inti dalam yang lebih kecil dan lebih cepat.')}</li></ol>` +
        P(
          'At the top of the core the P speed falls from nearly 14 to 8 km/s, and S waves stop because the outer core is liquid.',
          'Di batas atas inti, kecepatan P turun dari hampir 14 menjadi 8 km/s, dan gelombang S berhenti karena inti luar berwujud cair.',
        ) +
        P(
          'Add one discovery at a time. Which step opens the shadow, and which one sends a few waves into it?',
          'Tambahkan penemuan satu per satu. Langkah mana yang membuka zona bayangan, dan langkah mana yang mengirim beberapa gelombang ke dalamnya?',
          'try',
        ),
      choices(
        'be-s',
        [
          ['0', 'Same speed everywhere', 'Kecepatan sama di mana-mana'],
          ['1', 'Faster with depth', 'Makin dalam makin cepat'],
          ['2', 'Add a liquid core', 'Tambah inti cair'],
          ['3', 'Add an inner core', 'Tambah inti dalam'],
        ],
        '2',
      ) +
        `<div class="two">${canvasTag('be', 'aspect-ratio:1', 'P wave paths through a cross-section of the Earth')}${canvasTag('be2', 'aspect-ratio:1', 'Travel time against distance for every path')}</div>
<div class="ctl">${slider('be-i', 'Starting angle of the marked path', 'Sudut awal lintasan yang ditandai', 1, 89, 0.5, 32)}</div>` +
        readouts([
          ['be-d', 'distance reached', 'jarak tempuh', 'ant'],
          ['be-t', 'travel time', 'waktu tempuh'],
          ['be-z', 'deepest point', 'titik terdalam'],
          ['be-h', 'shadow, no direct P wave', 'zona bayangan, tanpa P langsung', 'hot'],
        ]) +
        P(
          'P waves only, in a simplified Earth. The marked numbers are calculated from the model shown.',
          'Hanya gelombang P, dalam model Bumi yang disederhanakan. Angka dihitung dari model yang ditampilkan.',
          'note',
        ),
      1,
    ),
  );

  // mantle and core speeds are a smooth simplification that gives a shadow from 98° to 140° and 20.5 min straight through
  const EARTH_RADIUS = 6371;
  const CORE_RADIUS = 3480;
  const INNER_CORE_RADIUS = 1221;
  let earthModel = 2;

  const mantleSpeed = r =>
    13.7 - 5.7 * Math.max(0, (r - CORE_RADIUS) / (EARTH_RADIUS - CORE_RADIUS)) ** 1.6;

  const outerCoreSpeed = r => 8.06 + (2.24 * (CORE_RADIUS - r)) / (CORE_RADIUS - INNER_CORE_RADIUS);

  const EARTH_MODELS = [
    () => 11,
    r => mantleSpeed(r),
    r => (r > CORE_RADIUS ? mantleSpeed(r) : outerCoreSpeed(r)),
    r =>
      r > CORE_RADIUS
        ? mantleSpeed(r)
        : r > INNER_CORE_RADIUS
          ? outerCoreSpeed(r)
          : 11.02 + (0.24 * (INNER_CORE_RADIUS - r)) / INNER_CORE_RADIUS,
  ];

  // follows one ray from the surface down and up again
  const traceRay = (s, a) => {
    const v = EARTH_MODELS[s];
    const p = (EARTH_RADIUS * Math.sin((a * Math.PI) / 180)) / v(EARTH_RADIUS);
    const q = [[EARTH_RADIUS, 0]];
    let g = 0;
    let t = 0;
    let r = EARTH_RADIUS;
    while (r > 0) {
      let b = Math.max(0, r - 20);
      for (const e of [CORE_RADIUS, INNER_CORE_RADIUS]) {
        if (r > e && b < e) {
          b = e;
        }
      }
      const u = v((r + b) / 2);
      const h = p * u;
      if (h >= r) {
        break;
      }
      const A = Math.sqrt(r * r - h * h);
      const turn = h >= b;
      if (turn) {
        b = h;
      }
      g += Math.acos(h / r) - (b > h ? Math.acos(h / b) : b ? 0 : Math.PI / 2);
      t += (A - Math.sqrt(Math.max(0, b * b - h * h))) / u;
      r = b;
      q.push([r, g]);
      if (turn) {
        break;
      }
    }
    return { q, g: (2 * g * 180) / Math.PI, t: (2 * t) / 60, z: EARTH_RADIUS - r };
  };

  const surfaceDistance = o => (o.g > 180 ? 360 - o.g : o.g);
  const fanCache = {};

  const rayFan = s =>
    (fanCache[s] ??= Array.from({ length: 59 }, (_, i) => traceRay(s, 1.5 + i * 1.5)));

  const shadowCache = {};

  // widest stretch of the surface that no path reaches
  const shadowZone = s =>
    (shadowCache[s] ??= (() => {
      const d = Array.from({ length: 880 }, (_, i) =>
        surfaceDistance(traceRay(s, 1 + i * 0.1)),
      ).sort((a, b) => a - b);
      let g = [0, 0];
      d.forEach((v, i) => {
        if (i && v > 60 && v - d[i - 1] > g[1] - g[0]) {
          g = [d[i - 1], v];
        }
      });
      return g[1] - g[0] > 4 ? g : null;
    })());

  // the fan of rays above, travel time against distance below
  function drawEarthRays() {
    const [ctx, width] = openCanvas('be');
    const c = width / 2;
    const k = (width / 2 - 16) / EARTH_RADIUS;
    const C = (r, f) => {
      ctx.beginPath();
      ctx.arc(c, c, r * k, 0, TAU);
      ctx.fillStyle = f;
      ctx.fill();
    };
    C(EARTH_RADIUS, mixColors(theme.pan, theme.ink, 0.1));
    if (earthModel > 1) {
      C(CORE_RADIUS, mixColors(theme.pan, theme.sun, 0.6));
    }
    if (earthModel > 2) {
      C(INNER_CORE_RADIUS, mixColors(theme.pan, theme.sun, 1));
    }
    const pt = (r, g, s) => [c + s * r * k * Math.sin(g), c - r * k * Math.cos(g)];
    const path = (o, s) => {
      const G = (o.g * Math.PI) / 180;
      const a = o.q.filter((_, i) => i % 3 === 0 || i === o.q.length - 1);
      return [
        ...a.map(([r, g]) => pt(r, g, s)),
        ...a
          .slice()
          .reverse()
          .map(([r, g]) => pt(r, G - g, s)),
      ];
    };
    const F = rayFan(earthModel);
    F.forEach(o => {
      drawLine(ctx, path(o, 1), theme.soft, 1);
      drawLine(ctx, path(o, -1), theme.soft, 1);
    });
    const G = shadowZone(earthModel);
    if (G) {
      ctx.lineWidth = 7;
      ctx.strokeStyle = theme.hot;
      for (const q of [1, -1]) {
        const [a, b] = G.map(v => (q * v * Math.PI) / 180 - Math.PI / 2);
        ctx.beginPath();
        ctx.arc(c, c, EARTH_RADIUS * k + 5, a, b, q < 0);
        ctx.stroke();
      }
    }
    const o = traceRay(earthModel, sliderValue('be-i'));
    drawLine(ctx, path(o, 1), theme.ant, 3.5);
    drawDot(ctx, ...pt(EARTH_RADIUS, 0, 1), 7, theme.hot, theme.pan);
    drawTriangle(ctx, ...pt(EARTH_RADIUS, (o.g * Math.PI) / 180, 1), 7, theme.ant, theme.pan);
    if (earthModel > 1) {
      drawText(
        ctx,
        L('liquid core', 'inti cair'),
        c,
        c + (earthModel > 2 ? INNER_CORE_RADIUS * k + 22 : 5),
        theme.ink,
        'center',
      );
    }
    if (G) {
      drawText(ctx, L('shadow', 'bayangan'), width - 4, width - 8, theme.hot, 'right');
    }

    const [ctx2, width2] = openCanvas('be2');
    const l = 44;
    const b = 40;
    const toX = g => l + (g / 180) * (width2 - l - 8);
    const Yt = t => width2 - b - (t / 22) * (width2 - b - 14);
    drawAxes(ctx2, width2, width2, l, b);
    for (const g of [0, 60, 120, 180]) {
      drawText(ctx2, g + '°', Math.min(toX(g), width2 - 16), width2 - b + 18, theme.ink, 'center');
    }
    for (const t of [5, 10, 15, 20]) {
      drawLine(
        ctx2,
        [
          [l, Yt(t)],
          [width2 - 6, Yt(t)],
        ],
        theme.line,
        1,
      );
      drawText(ctx2, t, l - 6, Yt(t) + 5, theme.ink, 'right');
    }
    F.forEach(q => drawDot(ctx2, toX(surfaceDistance(q)), Yt(q.t), 3, theme.soft));
    drawDot(ctx2, toX(surfaceDistance(o)), Yt(o.t), 8, theme.ant, theme.pan);
    drawText(ctx2, L('distance →', 'jarak →'), width2 - 6, width2 - 4, theme.ink, 'right');
    drawVerticalText(
      ctx2,
      L('travel time (min) →', 'waktu tempuh (menit) →'),
      13,
      width2 / 2,
      theme.ink,
    );
    setText('be-io', formatNumber(sliderValue('be-i'), 1) + '°');
    setText('be-d', formatNumber(surfaceDistance(o)) + '°');
    setText('be-t', formatNumber(o.t, 1) + ' min');
    setText('be-z', formatNumber(o.z) + ' km');
    setText(
      'be-h',
      G ? formatNumber(G[0]) + '–' + formatNumber(G[1]) + '°' : L('none', 'tidak ada'),
    );
  }

  onChoice('be-s', v => {
    earthModel = +v;
    drawEarthRays();
  });

  onSlide(['be-i'], drawEarthRays);
  onDraw('basics', drawEarthRays);
}
