// Why comparing noise works: stacking over all directions.

{
  addToPage(
    'basics',
    labSection(
      'b-virtual',
      ['8. Why does comparing noise work?', '8. Mengapa membandingkan noise berhasil?'],
      P(
        'Take one noise source far away. Its wave reaches A and B with a delay that depends only on the angle θ between its path and the line from A to B:',
        'Ambil satu sumber noise yang jauh. Gelombangnya tiba di A dan B dengan selisih waktu yang hanya bergantung pada sudut θ antara arah datangnya dan garis dari A ke B. Secara matematis, selisih waktunya dinyatakan sebagai berikut',
      ) +
        equation(['\\tau=\\frac{D\\,\\cos\\theta}{c}'], [], 'm-delay') +
        P(
          'D is the distance between the stations and c is the wave speed. Now add sources all around. Near the line the cosine hardly changes, so many sources share nearly the same delay and add up. From the side the delay changes quickly from one source to the next, and they cancel. What is left are two peaks at the true travel time, one for each direction.',
          'dengan D adalah jarak antarstasiun dan c adalah kecepatan gelombang. Sekarang tambahkan sumber dari segala arah. Di dekat garis, nilai kosinus hampir tidak berubah, sehingga banyak sumber memiliki selisih waktu yang hampir sama dan saling menguatkan. Dari arah samping, selisih waktunya berubah cepat dari satu sumber ke sumber berikutnya, sehingga saling menghapus. Yang tersisa adalah dua puncak pada waktu tempuh sebenarnya, satu untuk setiap arah.',
        ) +
        P(
          'The theory asks for even noise from everywhere, and the Earth never delivers that. Travel times forgive it: uneven noise changes them only slightly. Amplitudes do not (Fichtner & Tsai, 2019). A single strong and steady source off the line is worse. It leaves its own peak too early, and an unwary reader would take the rock to be faster than it is.',
          'Teori mensyaratkan noise yang merata dari segala arah, dan Bumi tidak pernah memenuhinya. Waktu tempuh cukup tahan: noise yang tidak merata hanya mengubahnya sedikit. Amplitudo tidak demikian (Fichtner & Tsai, 2019). Satu sumber yang kuat dan terus-menerus di luar garis lebih berbahaya. Sumber itu meninggalkan puncaknya sendiri yang terlalu awal, sehingga batuan dapat dikira lebih cepat dari sebenarnya.',
        ) +
        P(
          'Give one source more power and move it away from the line. When does the false peak beat the true one?',
          'Perkuat satu sumber dan geser menjauh dari garis. Kapan puncak palsu mengalahkan puncak sebenarnya?',
          'try',
        ),
      `<div class="two">${canvasTag('bx', 'aspect-ratio:1', 'Ring of noise sources around stations A and B, with the strong source marked')}${canvasTag('bx2', 'aspect-ratio:1', 'Correlation for every source direction, and their sum below')}</div>
<div class="ctl">${slider('bx-w', 'Power of the strong source', 'Kekuatan sumber yang kuat', 1, 40, 1, 1)}${slider('bx-a', 'Its angle from the line', 'Sudutnya dari garis', 0, 90, 1, 60)}</div>` +
        readouts([
          ['bx-t', 'time of the highest peak', 'waktu puncak tertinggi', 'hot'],
          ['bx-c', 'speed you would read', 'kecepatan yang terbaca'],
          ['bx-v', 'true speed', 'kecepatan sebenarnya', 'ant'],
        ]),
    ),
  );

  const STATION_DISTANCE = 15;
  const WAVE_SPEED = 3;
  const SOURCE_COUNT = 120;

  const rickerPulse = t => {
    const a = ((Math.PI * t) / 1.1) ** 2;
    return (1 - 2 * a) * Math.exp(-a);
  };

  const sumOverDirections = (W, A) => {
    const w = Array.from({ length: SOURCE_COUNT }, (_, i) => (i * 360) / SOURCE_COUNT);
    const o = [];
    for (let j = 0; j <= 280; j++) {
      const t = -7 + j * 0.05;
      let s =
        W > 1
          ? (W - 1) *
            rickerPulse(t - (STATION_DISTANCE * Math.cos((A * Math.PI) / 180)) / WAVE_SPEED)
          : 0;
      for (const a of w) {
        s += rickerPulse(t - (STATION_DISTANCE * Math.cos((a * Math.PI) / 180)) / WAVE_SPEED);
      }
      o.push(s);
    }
    return o;
  };

  const peakTime = o => {
    let b = 140;
    for (let j = 140; j <= 280; j++) {
      if (o[j] > o[b]) {
        b = j;
      }
    }
    return -7 + b * 0.05;
  };

  const EVEN_PEAK_TIME = peakTime(sumOverDirections(1, 0));

  // the ring of sources, one record per direction and their sum
  function drawDirectionSum() {
    const W0 = sliderValue('bx-w');
    const A = sliderValue('bx-a');
    const [ctx, width] = openCanvas('bx');
    const c = width / 2;
    const R = width / 2 - 22;
    const d = width * 0.16;
    const at = a => [c + R * Math.cos((a * Math.PI) / 180), c - R * Math.sin((a * Math.PI) / 180)];
    ctx.globalAlpha = 0.25;
    for (const s of [0, Math.PI]) {
      ctx.beginPath();
      ctx.moveTo(c, c);
      ctx.arc(c, c, R + 10, s - 0.42, s + 0.42);
      ctx.fillStyle = theme.ant;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < SOURCE_COUNT; i += 2) {
      drawDot(ctx, ...at((i * 360) / SOURCE_COUNT), 2.5, theme.ink);
    }
    drawDashed(
      ctx,
      [
        [c - d, c],
        [c + d, c],
      ],
      theme.ink,
      1.5,
    );
    drawTriangle(ctx, c - d, c, 9, theme.ink);
    drawTriangle(ctx, c + d, c, 9, theme.ink);
    drawText(ctx, 'A', c - d, c - 16, theme.ink, 'center');
    drawText(ctx, 'B', c + d, c - 16, theme.ink, 'center');
    if (W0 > 1) {
      drawLine(ctx, [at(A), [c, c]], theme.hot, 1.5);
      drawDot(ctx, ...at(A), 5 + Math.sqrt(W0) * 1.6, theme.hot, theme.pan);
    }

    const [ctx2, width2] = openCanvas('bx2');
    const toX = t => 8 + ((t + 7) / 14) * (width2 - 16);
    const h1 = width2 * 0.62;
    for (const s of [-1, 1]) {
      drawDashed(
        ctx2,
        [
          [toX((s * STATION_DISTANCE) / WAVE_SPEED), 4],
          [toX((s * STATION_DISTANCE) / WAVE_SPEED), width2 - 24],
        ],
        theme.ant,
        1.5,
      );
    }
    for (let a = 0; a <= 180; a += 9) {
      const t0 = (STATION_DISTANCE * Math.cos((a * Math.PI) / 180)) / WAVE_SPEED;
      const b = 14 + (a / 180) * (h1 - 28);
      drawLine(
        ctx2,
        Array.from({ length: 141 }, (_, i) => {
          const t = -7 + i * 0.1;
          return [toX(t), b - rickerPulse(t - t0) * 7];
        }),
        theme.soft,
        1.2,
      );
    }
    if (W0 > 1) {
      const b = 14 + (A / 180) * (h1 - 28);
      const t0 = (STATION_DISTANCE * Math.cos((A * Math.PI) / 180)) / WAVE_SPEED;
      drawLine(
        ctx2,
        Array.from({ length: 71 }, (_, i) => {
          const t = -7 + i * 0.2;
          return [toX(t), b - rickerPulse(t - t0) * (7 + W0 * 0.35)];
        }),
        theme.hot,
        2.5,
      );
    }
    const o = sumOverDirections(W0, A);
    const m = Math.max(...o.map(Math.abs));
    const t1 = peakTime(o);
    const y0 = width2 * 0.8;
    drawLine(
      ctx2,
      o.map((v, j) => [toX(-7 + j * 0.05), y0 - (v / m) * width2 * 0.13]),
      theme.ink,
      2.5,
    );
    drawDot(ctx2, toX(t1), y0 - width2 * 0.13, 6, theme.hot, theme.pan);
    for (const t of [-5, 0, 5]) {
      drawText(ctx2, formatNumber(t) + ' s', toX(t), width2 - 6, theme.ink, 'center');
    }
    drawText(ctx2, L('sum', 'jumlah'), 8, h1 + 16, theme.ink);
    const cr = STATION_DISTANCE / (STATION_DISTANCE / WAVE_SPEED + t1 - EVEN_PEAK_TIME);
    setText('bx-wo', '× ' + formatNumber(W0));
    setText('bx-ao', formatNumber(A) + '°');
    setText('bx-t', formatNumber(t1, 2) + ' s');
    setText('bx-c', cr > 50 || cr < 0 ? '> 50 km/s' : formatNumber(cr, 1) + ' km/s');
    setText('bx-v', formatNumber(WAVE_SPEED, 1) + ' km/s');
  }

  onSlide(['bx-w', 'bx-a'], drawDirectionSum);
  onDraw('basics', drawDirectionSum);
}
