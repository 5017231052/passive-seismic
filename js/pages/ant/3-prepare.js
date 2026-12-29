// Prepare each record: calm the earthquakes before the comparison.

{
  addToPage(
    'ant',
    labSection(
      'ant-prepare',
      ['Prepare each record', 'Persiapan setiap rekaman'],
      P(
        'Processing starts with one station at a time: remove the instrument response, the mean and the trend, filter to the band of interest, then cut the record into windows (Bensen et al., 2007).',
        'Pengolahan dimulai dari satu stasiun: hilangkan respons instrumen, nilai rata-rata, dan tren, saring pada pita target, lalu potong rekaman menjadi beberapa jendela waktu (Bensen dkk., 2007).',
      ) +
        P(
          'An earthquake can be tens of times stronger than the noise. If it stays, the correlation shows where the earthquake was and says nothing about the ground between the stations. Two tools reduce its weight. One-bit keeps only the sign of each sample. The running absolute mean divides each sample by the average size of its neighbours:',
          'Gempa dapat puluhan kali lebih kuat daripada noise. Jika tidak ditangani, hasil korelasi mengikuti lokasi gempa dan tidak menggambarkan batuan di antara stasiun. Ada dua cara untuk mengurangi pengaruhnya. One-bit hanya menyimpan tanda setiap sampel. Running absolute mean membagi setiap sampel dengan rata-rata amplitudo di sekitarnya. Secara matematis, bobotnya dinyatakan sebagai berikut',
        ) +
        equation(
          ['w_n=\\frac{1}{2N+1}\\sum_{j=n-N}^{n+N}|d_j|', '\\tilde d_n=\\frac{d_n}{w_n}'],
          [
            ['d_n', 'one sample of the record'],
            ['w_n', 'average size of its neighbours'],
            ['\\tilde d_n', 'the sample after balancing'],
            ['N', 'samples counted on each side'],
          ],
          'm-clean',
        ) +
        P(
          'N sets the window. Bensen et al. suggest about half the longest period you want to keep. Ritzwoller and Feng (2019) ask for at least the whole period. Spectral whitening then flattens the spectrum, so that the strong ocean peak does not hide other periods. One-bit works poorly together with whitening, which is one reason they prefer the running mean.',
          'dengan d<sub>j</sub> adalah sampel rekaman, w<sub>n</sub> adalah besar rata-rata sampel di sekitarnya, dan N adalah setengah lebar jendela. Bensen dkk. menyarankan lebar sekitar setengah periode terpanjang yang ingin dipertahankan, sedangkan Ritzwoller dan Feng (2019) menyarankan minimal satu periode penuh. Setelah itu, spectral whitening meratakan spektrum agar puncak dari laut tidak menutupi periode lain. One-bit kurang cocok digabung dengan whitening. Karena itu, mereka lebih memilih running mean.',
        ) +
        P(
          '36 of these 90 windows contain a strong earthquake. Find a recipe that puts the highest peak inside a shaded arrival zone. There is more than one.',
          'Sebanyak 36 dari 90 jendela ini berisi gempa kuat. Temukan resep yang menempatkan puncak tertinggi di dalam zona tiba yang diarsir. Ada lebih dari satu jawaban.',
          'try',
        ),
      canvasTag('p1', 'height:210px', 'One window before and after processing') +
        canvasTag('p2', 'height:190px', 'Stacked correlation of all windows with arrival zones') +
        choices(
          'p-n',
          [
            ['raw', 'Leave it raw', 'Tanpa pengolahan'],
            ['bit', 'One-bit'],
            ['ram', 'Running mean'],
          ],
          'raw',
        ) +
        `<div class="ctl">${slider('p-w', 'Running-mean window', 'Lebar jendela running mean', 2, 80, 2, 10)}${slider('p-k', 'Window on display', 'Jendela yang ditampilkan', 1, 90, 1, 4)}</div>
<div class="seg"><button class="go" id="p-wh" aria-pressed="false">${T('Spectral whitening', 'Spectral whitening')}</button><button class="go" id="p-dr" aria-pressed="false">${T('Drop earthquake windows', 'Buang jendela berisi gempa')}</button></div>` +
        readouts([
          ['p-l', 'lag of the highest peak', 'lag puncak tertinggi'],
          ['p-v', 'verdict', 'kesimpulan', 'hot'],
          ['p-c', 'windows used', 'jendela digunakan'],
        ]) +
        P(
          'In practice: La Palma used 5-minute windows and dropped those with an earthquake by the spectral width of the network covariance matrix. Lusi dropped 2-hour segments above 3 standard deviations. Whitening lifts the high frequencies, where the earthquake is strong and the noise is weak, so it can bring the false peak back.',
          'Dalam praktiknya, La Palma menggunakan jendela 5 menit dan membuang jendela berisi gempa berdasarkan spectral width dari matriks kovariansi jaringan. Lusi membuang segmen 2 jam yang melebihi 3 simpangan baku. Whitening menaikkan frekuensi tinggi, tempat gempa kuat dan noise lemah, sehingga puncak semu dapat muncul kembali.',
          'note',
        ),
    ),
  );

  let records = [];
  let prepOptions = { norm: 'raw', white: 0, drop: 0 };
  let stillRecording = true;

  // one record before and after, and the correlation of all windows
  function drawPreparation() {
    const [ctx, width, height] = openCanvas('p1');
    if (stillRecording) {
      drawText(
        ctx,
        L('Recording noise…', 'Merekam noise…') +
          ' ' +
          Math.round((records.length / RECORD_WINDOWS) * 100) +
          '%',
        8,
        height / 2,
        theme.ink,
      );
      openCanvas('p2');
      return;
    }
    const k = sliderValue('p-k') - 1;
    const o = { ...prepOptions, win: sliderValue('p-w') };
    const rec = records[k];
    const toX = i => (i / RECORD_SAMPLES) * width;
    const nm = v => {
      let m = 0;
      for (const q of v) {
        m = Math.max(m, Math.abs(q));
      }
      return m || 1;
    };
    const [re, im] = prepareRecord(rec.s[0], o);
    fft(re, im, true);
    [
      [
        rec.s[0],
        height * 0.27,
        L('Recorded at A', 'Rekaman di A') +
          (rec.q ? L(', with an earthquake', ', berisi gempa') : ''),
      ],
      [re, height * 0.76, L('After processing', 'Setelah pengolahan')],
    ].forEach(([v, y, s], i) => {
      const m = nm(v);
      drawLine(
        ctx,
        Array.from(v, (q, j) => [toX(j), y - (q / m) * height * 0.19]),
        i ? theme.ant : theme.ink,
        1.2,
      );
      drawText(ctx, s, 2, y - height * 0.19 - 3, theme.ink);
    });
    $('p-wo').textContent = sliderValue('p-w') + ' s';
    setText('p-ko', k + 1);
    const { c, n } = stackPrepared(records, o);

    const [ctx2, width2, height2] = openCanvas('p2');
    const XX = t => width2 / 2 + (t / 40) * (width2 / 2 - 6);
    const m = nm(c);
    const y = height2 * 0.5;
    let pk = 0;
    c.forEach((v, i) => {
      if (Math.abs(v) > Math.abs(c[pk])) {
        pk = i;
      }
    });
    const lag = (pk - 160) * RECORD_STEP;
    const t1 = RECORD_DISTANCE / FASTEST_WAVE;
    const t2 = RECORD_DISTANCE / SLOWEST_WAVE;
    const ok = Math.abs(lag) >= t1 && Math.abs(lag) <= t2 && Math.abs(lag - quakeLag()) > 1.5;
    ctx2.fillStyle = theme.ant;
    ctx2.globalAlpha = 0.16;
    for (const s of [-1, 1]) {
      ctx2.fillRect(XX(s > 0 ? t1 : -t2), 18, XX(t2) - XX(t1), height2 - 44);
    }
    ctx2.globalAlpha = 1;
    drawDashed(
      ctx2,
      [
        [XX(quakeLag()), 18],
        [XX(quakeLag()), height2 - 26],
      ],
      theme.hot,
      2,
    );
    drawLine(
      ctx2,
      Array.from(c, (v, i) => [XX((i - 160) * RECORD_STEP), y - (v / m) * height2 * 0.33]),
      theme.ink,
      2,
    );
    drawDot(ctx2, XX(lag), y - (c[pk] / m) * height2 * 0.33, 6, ok ? theme.ant : theme.hot);
    drawText(ctx2, 'B→A', XX(-(t1 + t2) / 2), 14, theme.ink, 'center');
    drawText(ctx2, 'A→B', XX((t1 + t2) / 2), 14, theme.ink, 'center');
    drawText(ctx2, L('earthquake', 'gempa'), XX(quakeLag()) + 4, height2 - 30, theme.hot);
    for (const t of [-40, -20, 0, 20, 40]) {
      drawText(
        ctx2,
        t + (t === 40 ? ' s' : ''),
        clamp(XX(t), 12, width2 - 16),
        height2 - 6,
        theme.ink,
        'center',
      );
    }
    setText('p-l', formatNumber(lag, 1) + ' s');
    setText('p-v', ok ? L('ground', 'batuan') : L('earthquake', 'gempa'));
    setText('p-c', n);
  }

  onChoice('p-n', v => {
    prepOptions.norm = v;
    drawPreparation();
  });

  onSlide(['p-w', 'p-k'], () => drawPreparation());

  for (const [i, k] of [
    ['p-wh', 'white'],
    ['p-dr', 'drop'],
  ]) {
    $(i).onclick = () => {
      prepOptions[k] ^= 1;
      $(i).classList.toggle('on', !!prepOptions[k]);
      $(i).setAttribute('aria-pressed', !!prepOptions[k]);
      drawPreparation();
    };
  }

  onStart('ant', () => {
    const maker = makeRecords();
    runInSlices(
      () => {
        const next = maker.next();
        if (!next.done) {
          records.push(next.value);
        }
        return !next.done;
      },
      () => {
        stillRecording = false;
        if (currentPage === 'ant') {
          drawPreparation();
        }
      },
    );
  });

  onDraw('ant', drawPreparation);
}
