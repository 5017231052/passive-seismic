// Where and when did it happen? Every map point gets its best start time and its misfit.

{
  addToPage(
    'basics',
    labSection(
      'b-locate',
      ['1. Where and when did it happen?', '1. Di mana dan kapan gempa terjadi?'],
      P(
        'Around fifty earthquakes a day are strong enough for people nearby to feel them. Nobody sees where they start. A network of seismometers only knows when the shaking arrived at each station.',
        'Setiap hari ada sekitar lima puluh gempa yang cukup kuat untuk dirasakan orang di sekitarnya. Tidak ada yang melihat titik awalnya. Jaringan seismometer hanya mengetahui waktu getaran tiba di setiap stasiun.',
      ) +
        P(
          'On the home page the start time was known. In real life it is not, so each arrival time holds two unknown things at once:',
          'Di beranda, waktu mulai gempa sudah diketahui. Pada kenyataannya tidak, sehingga setiap waktu tiba memuat dua hal yang belum diketahui. Secara matematis, waktu tiba dinyatakan sebagai berikut',
        ) +
        equation(['t_i=t_0+\\frac{d_i}{v}'], [], 'm-time') +
        P(
          'Here t₀ is the start time, dᵢ is the distance from the earthquake to station i, and v is the wave speed. A place on the map has two coordinates. With the start time that makes three unknowns, so three stations are the minimum. Depth adds a fourth.',
          'dengan t₀ adalah waktu mulai gempa, dᵢ adalah jarak gempa ke stasiun i, dan v adalah kecepatan gelombang. Posisi pada peta memiliki dua koordinat. Bersama waktu mulai, ada tiga hal yang dicari, sehingga diperlukan minimal tiga stasiun. Kedalaman menjadi yang keempat.',
        ) +
        P(
          'A computer can simply try every point. For each one it finds the best start time and measures how badly the arrivals still disagree. That leftover is the misfit, and the strongest colour on the map marks the best answer (Shearer, 2019). A long band of colour means that the stations cannot tell the points along it apart.',
          'Komputer dapat mencoba semua titik. Untuk setiap titik, waktu mulai terbaik dicari, lalu diukur seberapa besar waktu tiba masih tidak cocok. Sisa inilah yang disebut misfit, dan warna terkuat pada peta menandai jawaban terbaik (Shearer, 2019). Warna kuat yang memanjang berarti stasiun tidak dapat membedakan titik-titik di sepanjangnya.',
        ) +
        P(
          'One station can estimate a distance alone, because S waves fall behind P waves by about one second for every 8 km in ordinary crust.',
          'Satu stasiun saja sudah dapat memperkirakan jarak, karena gelombang S tertinggal sekitar satu detik dari gelombang P untuk setiap 8 km di kerak pada umumnya.',
        ) +
        P(
          'Tap the map to guess the place. Get the misfit as low as you can, then let the computer search. What happens to the coloured spot with three stations?',
          'Ketuk peta untuk menebak lokasinya. Buat misfit sekecil mungkin, lalu biarkan komputer mencari. Apa yang terjadi pada warna itu jika hanya ada tiga stasiun?',
          'try',
        ),
      canvasTag(
        'bl',
        'aspect-ratio:60/36',
        'Map coloured by misfit, with stations and your guess. Tap to move the guess.',
        'draw',
      ) +
        `<div class="ctl">${slider('bl-n', 'Stations', 'Jumlah stasiun', 3, 8, 1, 4)}${slider('bl-e', 'Error in the arrival times', 'Galat waktu tiba', 0, 1, 0.05, 0.2)}</div>
<div class="seg">${actionButton('bl-go', 'Search every point', 'Cari di semua titik')}${actionButton('bl-k', 'Tell me the start time', 'Beri tahu waktu mulai', false)}${actionButton('bl-nw', 'New earthquake', 'Gempa baru')}</div>` +
        readouts([
          ['bl-m', 'misfit of your guess', 'misfit tebakan Anda', 'hot'],
          ['bl-d', 'distance from the true place', 'jarak dari lokasi sebenarnya'],
          ['bl-t', 'error in the start time', 'galat waktu mulai'],
        ]),
    ),
  );

  const MAP_WIDTH_KM = 60;
  const MAP_HEIGHT_KM = 36;
  const P_SPEED = 6;

  const STATION_SITES = [
    [9, 8],
    [50, 7],
    [34, 31],
    [12, 29],
    [54, 24],
    [30, 5],
    [22, 18],
    [44, 17],
  ];

  const errorRandom = seededRandom(11);
  let quake = [37, 20, 3];
  let pickErrors = STATION_SITES.map(() => gaussian(errorRandom));
  let guess = [14, 16];
  let startTimeKnown = false;
  let answerShown = false;
  let misfitMap;
  let misfitKey;

  const arrivalPicks = () =>
    STATION_SITES.slice(0, sliderValue('bl-n')).map(
      ([a, b], i) =>
        quake[2] +
        Math.hypot(a - quake[0], b - quake[1]) / P_SPEED +
        sliderValue('bl-e') * pickErrors[i],
    );

  // misfit and best start time for an earthquake at (x, y)
  const misfitAt = (x, y, t) => {
    const r = t.map(
      (q, i) => q - Math.hypot(STATION_SITES[i][0] - x, STATION_SITES[i][1] - y) / P_SPEED,
    );
    const m = startTimeKnown ? quake[2] : r.reduce((a, b) => a + b) / r.length;
    return [Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / r.length), m];
  };

  // searches the whole map for the smallest misfit
  const bestPoint = t => {
    let b = [1e9];
    for (let y = 0; y <= MAP_HEIGHT_KM; y += 0.5) {
      for (let x = 0; x <= MAP_WIDTH_KM; x += 0.5) {
        const m = misfitAt(x, y, t)[0];
        if (m < b[0]) {
          b = [m, x, y];
        }
      }
    }
    return b;
  };

  // the misfit map with the stations and the guess
  function drawLocation() {
    const t = arrivalPicks();
    const key = [t, startTimeKnown] + '';
    if (key !== misfitKey) {
      misfitKey = key;
      misfitMap = [];
      for (let y = 0; y < MAP_HEIGHT_KM; y++) {
        for (let x = 0; x < MAP_WIDTH_KM; x++) {
          misfitMap.push(misfitAt(x + 0.5, y + 0.5, t)[0]);
        }
      }
    }
    const [ctx, width] = openCanvas('bl');
    const S = width / MAP_WIDTH_KM;
    misfitMap.forEach((m, i) => {
      ctx.fillStyle = mixColors(theme.hot, theme.bg, Math.min(1, Math.sqrt(m / 3.2)));
      ctx.fillRect((i % MAP_WIDTH_KM) * S, Math.floor(i / MAP_WIDTH_KM) * S, S + 0.6, S + 0.6);
    });
    STATION_SITES.slice(0, t.length).forEach(([a, b]) =>
      drawTriangle(ctx, a * S, b * S, 8, theme.ink, theme.bg),
    );
    if (answerShown) {
      const [a, b] = [quake[0] * S, quake[1] * S];
      drawLine(
        ctx,
        [
          [a - 9, b],
          [a + 9, b],
        ],
        theme.ant,
        4,
      );
      drawLine(
        ctx,
        [
          [a, b - 9],
          [a, b + 9],
        ],
        theme.ant,
        4,
      );
    }
    drawDot(ctx, guess[0] * S, guess[1] * S, 7, theme.bg, theme.ink);
    const [m, t0] = misfitAt(...guess, t);
    setText('bl-no', sliderValue('bl-n'));
    setText('bl-eo', formatNumber(sliderValue('bl-e'), 2) + ' s');
    setText('bl-m', formatNumber(m, 2) + ' s');
    setText(
      'bl-d',
      answerShown
        ? formatNumber(Math.hypot(guess[0] - quake[0], guess[1] - quake[1]), 1) + ' km'
        : '?',
    );
    setText('bl-t', answerShown ? formatNumber(Math.abs(t0 - quake[2]), 2) + ' s' : '?');
  }

  drag('bl', {
    move(x, y, width) {
      delete tweens.bl;
      guess = [
        clamp((x / width) * MAP_WIDTH_KM, 0, MAP_WIDTH_KM),
        clamp((y / width) * MAP_WIDTH_KM, 0, MAP_HEIGHT_KM),
      ];
      drawLocation();
    },
    key(a, b) {
      guess = [clamp(guess[0] + a, 0, MAP_WIDTH_KM), clamp(guess[1] + b, 0, MAP_HEIGHT_KM)];
      drawLocation();
    },
  });

  onSlide(['bl-n', 'bl-e'], drawLocation);

  $('bl-go').onclick = () => {
    const [, a, b] = bestPoint(arrivalPicks());
    const [c, d] = guess;
    answerShown = true;
    tween('bl', 900, p => {
      guess = [c + (a - c) * p, d + (b - d) * p];
      drawLocation();
    });
  };

  $('bl-k').onclick = () => {
    startTimeKnown = !startTimeKnown;
    toggleButton('bl-k', startTimeKnown);
    drawLocation();
  };

  $('bl-nw').onclick = () => {
    quake = [6 + Math.random() * 48, 4 + Math.random() * 28, 1 + Math.random() * 6];
    pickErrors = STATION_SITES.map(() => gaussian(Math.random));
    answerShown = false;
    drawLocation();
  };

  onDraw('basics', drawLocation);
}
