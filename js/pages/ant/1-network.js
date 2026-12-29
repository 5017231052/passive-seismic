// Top of the ANT page: drag the stations and see what the network can recover.

{
  addToPage(
    'ant',
    `
      <section class="poster band" id="ant-top">
        <div class="in">
          <div class="head">
            <h1>${T('How fast does the wave travel?', 'Seberapa cepat gelombang merambat?')}</h1>
            ${P('Ambient noise tomography (ANT) records background shaking at many stations and turns the travel times between them into a map of shear-wave velocity, Vs.', 'Ambient noise tomography (ANT) merekam getaran latar di banyak stasiun, lalu mengubah waktu tempuh antarstasiun menjadi peta kecepatan gelombang geser, Vs.', 'lead')}
          </div>
          <div class="stage">
            <div class="how">
              ${P('Drag the yellow stations. Every line is one virtual earthquake, red where the wave was slow and blue where it was fast. The picture on the right is all that ANT can recover from those lines.', 'Geser stasiun berwarna kuning. Setiap garis adalah satu gempa virtual, merah jika gelombangnya lambat dan biru jika cepat. Gambar kanan adalah seluruh informasi yang dapat diperoleh ANT dari garis-garis tersebut.', 'try')}
              <div class="seg">
                <button class="go" id="t-add">${T('Add a station', 'Tambah stasiun')}</button>
                <button class="go" id="t-del">${T('Remove one', 'Kurangi satu')}</button>
                <button class="go" id="t-see" aria-pressed="false">${T('Show the hidden ground', 'Tampilkan bawah permukaan')}</button>
              </div>
              <div class="read">
                <div><b id="t-n"></b>${T('stations', 'stasiun')}</div>
                <div><b id="t-p"></b>${T('pairs', 'pasangan')}</div>
                <div><b id="t-c"></b>${T('match with the truth (1 is perfect)', 'kecocokan dengan kondisi sebenarnya (1 berarti sempurna)')}</div>
              </div>
            </div>
            <div class="pair">
              <figure>
                <canvas class="sq grab" id="t1" role="img" aria-label="${translate('Map with draggable stations and coloured paths. Use arrow keys to move the chosen station and space to choose the next one.')}"></canvas>
                <figcaption>${T('Your network', 'Jaringan Anda')}</figcaption>
              </figure>
              <figure>
                <canvas class="sq" id="t2" role="img" aria-label="${translate('Velocity map recovered from the paths')}"></canvas>
                <figcaption>${T('What ANT recovers', 'Hasil ANT')}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <nav class="rail" aria-label="${translate('ANT')}">
        <div class="in">${[
          ['steps', 'Overview', 'Gambaran umum'],
          ['prepare', 'Prepare', 'Persiapan'],
          ['correlate', 'Correlate', 'Korelasi'],
          ['directions', 'Directions', 'Arah noise'],
          ['stack', 'Stack', 'Stacking'],
          ['reach', 'Period and depth', 'Periode dan kedalaman'],
          ['ftan', 'Dispersion', 'Dispersi'],
          ['map', 'Map', 'Peta'],
          ['depth', 'Depth', 'Kedalaman'],
          ['plan', 'Plan an array', 'Rancang jaringan'],
        ]
          .map(([h, e, i]) => `<a href="#ant-${h}">${T(e, i)}</a>`)
          .join('')}
          <a href="#ant-sources">${T('Sources', 'Sumber')}</a>
        </div>
      </nav>`,
  );

  const stationSites = [
    [8, 9],
    [20, 6],
    [32, 10],
    [34, 24],
    [26, 34],
    [12, 33],
    [5, 21],
    [19, 20],
  ];

  const SPARE_SITES = [
    [27, 16],
    [13, 14],
    [30, 31],
    [8, 28],
    [22, 27],
    [36, 16],
  ];

  let chosenStation = 0;
  let groundShown = false;
  let pathPairs;
  let pulseProgress = 9;
  let pathAverages = [];

  const HIDDEN_GROUND = (() => {
    const o = new Float64Array(GRID_CELLS * GRID_CELLS);
    const b = (x, y, a, c, s) => Math.exp(-((x - a) ** 2 + (y - c) ** 2) / s);
    for (let i = 0; i < o.length; i++) {
      const x = ((i % GRID_CELLS) + 0.5) * CELL_KM;
      const y = (Math.floor(i / GRID_CELLS) + 0.5) * CELL_KM;
      o[i] = 1.1 * b(x, y, 15, 14, 38) - 0.95 * b(x, y, 28, 25, 42) + 0.5 * b(x, y, 8, 31, 16);
    }
    return o;
  })();

  // measures all pairs again and inverts them
  function updateNetwork() {
    const q = stationPairs('ray', stationSites, 4);
    const r = runTomography('ray', q, HIDDEN_GROUND, 0.45, 0.5, 40);
    pathPairs = q;
    pathAverages = q.G.map((g, k) => r.d[k] / g.reduce((a, b) => a + b, 0));
    drawNetwork();
    drawGrid('t2', r.m, velocityColor, stationSites, { stationSize: 4 });
    setText('t-n', stationSites.length);
    setText('t-p', q.P.length);
    setText('t-c', formatNumber(r.corr, 2));
  }

  // the stations, the paths and the pulses that run along them
  function drawNetwork() {
    const q = pathPairs;
    const avg = pathAverages;
    const [ctx, , scale] = drawGrid('t1', groundShown ? HIDDEN_GROUND : null, velocityColor, [], {
      background: isDark() ? 'rgb(20,28,62)' : 'rgb(247,246,240)',
    });
    q.P.forEach(([a, b], k) => {
      drawLine(
        ctx,
        [
          [stationSites[a][0] * scale, stationSites[a][1] * scale],
          [stationSites[b][0] * scale, stationSites[b][1] * scale],
        ],
        groundShown ? theme.ink : velocityColor(avg[k] * 1.5),
        groundShown ? 1 : 3,
      );
    });
    if (pulseProgress < 2.6) {
      q.P.forEach(([a, b], k) => {
        if (a !== chosenStation && b !== chosenStation) {
          return;
        }
        const f = a === chosenStation ? stationSites[a] : stationSites[b];
        const g = a === chosenStation ? stationSites[b] : stationSites[a];
        const D = Math.hypot(f[0] - g[0], f[1] - g[1]);
        const u = (pulseProgress * (1 - 0.38 * clamp(avg[k] * 1.5, -1, 1)) * 20) / D;
        if (u < 1) {
          drawDot(
            ctx,
            (f[0] + (g[0] - f[0]) * u) * scale,
            (f[1] + (g[1] - f[1]) * u) * scale,
            6,
            theme.hot,
            theme.bg,
          );
        } else if (u < 1.5) {
          ctx.beginPath();
          ctx.arc(g[0] * scale, g[1] * scale, 12 + (u - 1) * 44, 0, TAU);
          ctx.globalAlpha = 1.5 - u;
          ctx.strokeStyle = theme.hot;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      });
    }
    stationSites.forEach(([a, b], i) =>
      drawTriangle(ctx, a * scale, b * scale, i === chosenStation ? 13 : 11, '#f6d51f', '#0c1330'),
    );
  }

  drag('t1', {
    hit(x, y, width) {
      const S = width / 40;
      return (
        nearestPoint(
          stationSites.map(([a, b]) => [a * S, b * S]),
          x,
          y,
          Math.min(34, width * 0.13),
        ) >= 0
      );
    },
    move(x, y, width, height, first) {
      const S = width / 40;
      if (first) {
        chosenStation = nearestPoint(
          stationSites.map(([a, b]) => [a * S, b * S]),
          x,
          y,
          99,
        );
      }
      stationSites[chosenStation] = [clamp(x / S, 1, 39), clamp(y / S, 1, 39)];
      pulseProgress = 9;
      updateNetwork();
    },
    up() {
      pulseProgress = 0;
    },
    key(a, b) {
      if (!a && !b) {
        chosenStation = (chosenStation + 1) % stationSites.length;
      } else {
        stationSites[chosenStation] = [
          clamp(stationSites[chosenStation][0] + a, 1, 39),
          clamp(stationSites[chosenStation][1] + b, 1, 39),
        ];
      }
      updateNetwork();
    },
  });

  $('t-add').onclick = () => {
    if (stationSites.length < 14) {
      stationSites.push(
        SPARE_SITES[stationSites.length - 8] || [
          clamp(20 + 9 * Math.sin(stationSites.length * 2), 2, 38),
          clamp(20 + 9 * Math.cos(stationSites.length * 2), 2, 38),
        ],
      );
      chosenStation = stationSites.length - 1;
      pulseProgress = 0;
      updateNetwork();
    }
  };

  $('t-del').onclick = () => {
    if (stationSites.length > 2) {
      stationSites.pop();
      chosenStation = 0;
      pulseProgress = 0;
      updateNetwork();
    }
  };

  $('t-see').onclick = () => {
    groundShown = !groundShown;
    const b = $('t-see');
    b.classList.toggle('on', groundShown);
    b.setAttribute('aria-pressed', groundShown);
    updateNetwork();
  };

  onStart('ant', () => {
    if (reducedMotion) {
      return;
    }
    animate('t1', d => {
      if (pulseProgress < 2.6) {
        pulseProgress += d;
        drawNetwork();
      }
    });
    pulseProgress = 0;
  });

  onDraw('ant', updateNetwork);
}
