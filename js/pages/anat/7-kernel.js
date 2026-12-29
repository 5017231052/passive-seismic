// One station pair feels a cloud, not a line.

{
  addToPage(
    'anat',
    labSection(
      'anat-kernel',
      ['One pair feels a cloud', 'Satu pasangan mencakup area'],
      P(
        'The coda has wandered around both stations, so a pair of stations averages over an area. The kernel of Del Pezzo and Ibáñez (2020) describes that area with three soft bells, one around the midpoint and one around each station. Their width is δD, where D is the station distance and δ is usually 0.2.',
        'Koda telah menyebar di sekitar kedua stasiun, sehingga satu pasangan merata-ratakan suatu area. Kernel Del Pezzo dan Ibáñez (2020) menggambarkan area tersebut dengan tiga lonceng halus, satu di titik tengah dan satu di setiap stasiun. Lebarnya δD, dengan D adalah jarak stasiun dan δ umumnya 0,2.',
      ) +
        equation(
          ['Q_c^{-1}(s_i,s_j)=\\frac{\\iint K\\,Q_c^{-1}(x,y)\\,dx\\,dy}{\\iint K\\,dx\\,dy}'],
          [
            ['Q_c^{-1}', 'another way to write 1/Qc'],
            ['s_i,\\,s_j', 'the two stations'],
            ['K', 'how strongly each place counts'],
          ],
          'm-avg',
        ) +
        P(
          'Think of a torch on a dark wall. You see the ground only where the light falls, and the pair reports the average colour in the beam. A pair 30 km apart has a beam three times wider than one 10 km apart.',
          'Bayangkan senter pada dinding gelap. Anda hanya melihat bagian yang terkena cahaya, dan pasangan stasiun melaporkan rata-rata warna di dalam cahaya itu. Pasangan berjarak 30 km memiliki cahaya tiga kali lebih lebar daripada pasangan berjarak 10 km.',
        ) +
        P(
          'Drag the two stations. Find the absorbing body with a close pair, then pull the stations apart and watch its signal fade.',
          'Geser kedua stasiun. Temukan tubuh penyerap dengan pasangan yang berdekatan, lalu jauhkan stasiunnya dan amati sinyalnya melemah.',
          'try',
        ),
      `<div class="side">
          <canvas id="z1" class="sq grab" role="img" aria-label="${translate('Dark map lit by the kernel of one station pair. Arrow keys move the chosen station, space chooses the other one.')}"></canvas>
          <div class="how">
            <div class="ctl">${slider('z-d', 'Aperture δ', 'Lebar δ', 0.08, 0.5, 0.02, 0.2)}</div>
            <div class="seg">
              <button class="go" id="z-l" aria-pressed="false">${T('Turn on the lights', 'Nyalakan lampu')}</button>
            </div>` +
        readouts([
          ['z-D', 'distance D', 'jarak D'],
          ['z-w', 'width δD', 'lebar δD'],
          ['z-m', '1/Qc this pair reports', '1/Qc yang dilaporkan', 'anat'],
          ['z-r', 'same, along the straight line', 'nilai pada garis lurus', 'hot'],
        ]) +
        '</div></div>',
    ),
  );

  let stationSites = [
    [13, 17],
    [21, 13],
  ];

  let chosenStation = 0;
  let lightsOn = false;

  const HIDDEN_ABSORPTION = (() => {
    const o = new Float64Array(GRID_CELLS * GRID_CELLS);
    const b = (x, y, a, c, s) => Math.exp(-((x - a) ** 2 + (y - c) ** 2) / s);
    for (let i = 0; i < o.length; i++) {
      const x = ((i % GRID_CELLS) + 0.5) * CELL_KM;
      const y = (Math.floor(i / GRID_CELLS) + 0.5) * CELL_KM;
      o[i] = -0.55 + 1.5 * b(x, y, 16, 15, 26) + 0.8 * b(x, y, 30, 29, 34);
    }
    return o;
  })();

  const toInverseQc = v => 0.018 + (0.022 * (v + 0.55)) / 1.5;

  // the hidden map, seen only where the pair is sensitive
  function drawKernel() {
    const d = sliderValue('z-d');
    const [a, b] = stationSites;
    const D = Math.hypot(a[0] - b[0], a[1] - b[1]) || 0.1;
    const g = kernelRow(a, b, d);

    const [ctx, width] = openCanvas('z1');

    const S = width / 40;
    ctx.fillStyle = isDark() ? '#0a0407' : '#2a0718';
    ctx.fillRect(0, 0, width, width);
    const N2 = 40;
    const qq = width / N2;
    for (let i = 0; i < N2 * N2; i++) {
      const X = (i % N2) + 0.5;
      const Y = Math.floor(i / N2) + 0.5;
      const k = lightsOn
        ? 1
        : Math.min(
            1,
            Math.sqrt(
              kernelWeight(X, Y, a, b, d) /
                (kernelWeight((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a, b, d) * 1.02),
            ),
          );
      const v = HIDDEN_ABSORPTION[Math.floor(Y / CELL_KM) * GRID_CELLS + Math.floor(X / CELL_KM)];
      ctx.globalAlpha = clamp((k - 0.12) * 1.15, 0, 1);
      ctx.fillStyle = mixColors('rgb(255,240,247)', 'rgb(214,0,104)', (v + 0.55) / 1.5);
      ctx.fillRect((X - 0.5) * qq, (Y - 0.5) * qq, qq + 0.6, qq + 0.6);
    }
    ctx.globalAlpha = 1;
    drawDashed(
      ctx,
      [
        [a[0] * S, a[1] * S],
        [b[0] * S, b[1] * S],
      ],
      '#f6d51f',
      2,
    );
    stationSites.forEach(([u, v], i) =>
      drawTriangle(ctx, u * S, v * S, i === chosenStation ? 14 : 12, '#f6d51f', '#2a0718'),
    );
    const av = g.reduce((s, v, i) => s + v * toInverseQc(HIDDEN_ABSORPTION[i]), 0);
    const ry = rayRow(a, b);
    const L1 = ry.reduce((s, v) => s + v, 0) || 1;
    const rv = ry.reduce((s, v, i) => s + v * toInverseQc(HIDDEN_ABSORPTION[i]), 0) / L1;
    setText('z-do', formatNumber(d, 2));
    setText('z-D', formatNumber(D, 1) + ' km');
    setText('z-w', formatNumber(D * d, 1) + ' km');
    setText('z-m', formatNumber(av, 3));
    setText('z-r', formatNumber(rv, 3));
  }

  drag('z1', {
    hit(x, y, width) {
      const S = width / 40;
      return (
        nearestPoint(
          stationSites.map(([a, b]) => [a * S, b * S]),
          x,
          y,
          46,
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
      const n = [clamp(x / S, 1, 39), clamp(y / S, 1, 39)];
      const o = stationSites[1 - chosenStation];
      if (Math.hypot(n[0] - o[0], n[1] - o[1]) > 2) {
        stationSites[chosenStation] = n;
      }
      drawKernel();
    },
    key(a, b) {
      if (!a && !b) {
        chosenStation = 1 - chosenStation;
      } else {
        stationSites[chosenStation] = [
          clamp(stationSites[chosenStation][0] + a, 1, 39),
          clamp(stationSites[chosenStation][1] + b, 1, 39),
        ];
      }
      drawKernel();
    },
  });

  onSlide(['z-d'], () => drawKernel());

  $('z-l').onclick = () => {
    lightsOn = !lightsOn;
    toggleButton('z-l', lightsOn);
    drawKernel();
  };

  onDraw('anat', drawKernel);
}
