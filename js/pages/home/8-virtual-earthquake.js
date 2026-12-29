// Lesson 8: two stations turn noise into an earthquake.

{
  addToPage(
    'home',
    `<section class="band poster" id="virtual">
        <div class="in">
          <div class="head">
            <h2>${T('8. Two stations turn noise into an earthquake', '8. Dua stasiun mengubah noise menjadi gempa')}</h2>
            <p>${TM('Now put the lessons together. Waves from the sea cross the island all the time. Some of them pass A first and B a little later, always with the same delay. Compare the two records for long enough and that delay stands out, as if an earthquake at A had been recorded at B.', 'Sekarang gabungkan semua pelajaran. Gelombang dari laut terus melintasi pulau. Sebagian melewati A lebih dahulu lalu B, selalu dengan selisih waktu yang sama. Jika kedua rekaman dibandingkan cukup lama, selisih itu akan terlihat jelas, seolah-olah gempa di A terekam di B.')}</p>
          </div>
          <div class="stage scene">
            <canvas id="map" role="img" aria-label="${translate('Map of a volcanic island with stations A and B, surrounded by noise sources in the sea sending out waves')}"></canvas>
            <canvas id="cc" role="img" aria-label="${translate('Noise recorded at A and B, and their stacked cross-correlation with arrivals on both sides of zero lag')}"></canvas>
          </div>
          <div class="strip">
            <div>
              <p class="try">${TM('Start from one window and watch two peaks grow out of the noise. Then slide the noise to the east: the heights change, the times barely move.', 'Mulai dari satu jendela dan amati dua puncak muncul dari noise. Lalu geser arah noise ke timur. Tingginya berubah, sedangkan waktunya hampir tetap.')}</p>
              <p class="note" style="margin-top:12px">${T('Each comparison is called a cross-correlation, and adding many of them is called stacking. Synthetic simulation.', 'Perbandingan ini disebut korelasi silang, dan penjumlahan banyak hasilnya disebut stacking. Simulasi sintetis.')}</p>${detailLink('b-virtual')}
            </div>
            <div>
              <div class="ctl">
                <label for="h-d">${T('Distance from A to B', 'Jarak A ke B')}<output id="h-do"></output><input type="range" id="h-d" min="4" max="20" step="1" value="12"></label>
                <label for="h-k">${T('Noise direction', 'Arah noise')}<output id="h-ko"></output><input type="range" id="h-k" min="0" max="3" step=".25" value="0"></label>
              </div>
              <div class="seg">
                <button class="go on" id="h-go"></button>
                <button class="go" id="h-re">${T('Start from one window', 'Mulai dari satu jendela')}</button>
              </div>
            </div>
            <div>
              <div class="read">
                <div><b id="h-n"></b>${T('windows stacked', 'jendela di-stack')}</div>
                <div><b id="h-s"></b>SNR</div>
                <div><b id="h-r"></b>${T('amplitude, A→B over B→A', 'amplitudo, A→B terhadap B→A')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>`,
  );

  let frames = 0;
  let source;
  let running = !reducedMotion;
  let distance = 12;
  let eastBias = 0;
  const MAX_WINDOWS = 400;

  const restartStack = n => {
    source = new VirtualSource(distance, eastBias).run(n);
  };

  // the two records and their stacked correlation
  function drawStackedRecords() {
    const [ctx, width, height] = openCanvas('cc');
    const c = traceFromSpectrum(source.R, source.I);
    const a = traceFromSpectrum(source.A, source.a);
    const b = traceFromSpectrum(source.B, source.b);
    const toX = t => width / 2 + (t / 50) * (width / 2 - 4);
    const t1 = distance / FASTEST_WAVE;
    const t2 = distance / SLOWEST_WAVE;
    const nm = v => v.reduce((m, q) => Math.max(m, Math.abs(q)), 0) || 1;
    const ma = nm(a);
    const mb = nm(b);
    const mc = nm(c);
    const mid = height * 0.66;
    ctx.fillStyle = theme.bg;
    ctx.globalAlpha = 0.55;
    for (const s of [-1, 1]) {
      ctx.fillRect(toX(s > 0 ? t1 : -t2), height * 0.38, toX(t2) - toX(t1), height * 0.52);
    }
    ctx.globalAlpha = 1;
    drawLine(
      ctx,
      [...a].map((v, i) => [toX(lagTime(i)), height * 0.09 - (v / ma) * height * 0.07]),
      theme.sunink,
      1,
    );
    drawLine(
      ctx,
      [...b].map((v, i) => [toX(lagTime(i)), height * 0.27 - (v / mb) * height * 0.07]),
      theme.sunink,
      1,
    );
    const lab = (s, y) => {
      const m = ctx.measureText(s).width;
      ctx.fillStyle = theme.sun;
      ctx.fillRect(0, y - 4 - height * 0.08, m + 10, height * 0.16);
      drawText(ctx, s, 0, y, theme.sunink);
    };
    lab(L('A records', 'Rekaman A'), height * 0.09 + 4);
    lab(L('B records', 'Rekaman B'), height * 0.27 + 4);
    drawLine(
      ctx,
      [...c].map((v, i) => [toX(lagTime(i)), mid - (v / mc) * height * 0.23]),
      theme.sunink,
      2.4,
    );
    drawLine(
      ctx,
      [
        [toX(0), height * 0.4],
        [toX(0), height * 0.9],
      ],
      theme.sunink,
      1,
    );
    drawText(ctx, 'B→A', toX(-(t1 + t2) / 2), height * 0.45, theme.sunink, 'center');
    drawText(ctx, 'A→B', toX((t1 + t2) / 2), height * 0.45, theme.sunink, 'center');
    for (const t of [-40, -20, 0, 20, 40]) {
      drawText(
        ctx,
        formatNumber(t) + (t === 40 ? ' s' : ''),
        toX(t),
        height - 3,
        theme.sunink,
        'center',
      );
    }
    if (width > 560) {
      drawText(
        ctx,
        L('Stacked correlation', 'Korelasi hasil stacking'),
        2,
        mid - height * 0.12,
        theme.sunink,
      );
    }
    const { pc, pa, snr } = VirtualSource.snr(c, distance);
    const N = source.n;
    $('h-n').textContent = formatNumber(N);
    $('h-s').textContent = formatNumber(snr, 1);
    $('h-r').textContent = formatNumber(pc / pa, 2);
    $('h-do').textContent = distance + ' km';
    $('h-ko').textContent = eastBias
      ? eastBias < 1.5
        ? L('more from the east', 'lebih banyak dari timur')
        : L('mostly from the east', 'dominan dari timur')
      : L('all around', 'merata');
    $('h-go').textContent =
      N >= MAX_WINDOWS
        ? L('Stack complete', 'Stacking selesai')
        : running
          ? L('Pause stacking', 'Jeda stacking')
          : L('Continue stacking', 'Lanjutkan stacking');
  }

  const randomDirection = seededRandom(8);
  let noiseWaves = [];

  // the island in the sea, with noise waves crossing stations A and B
  function drawNoiseMap(t) {
    const [ctx, width, height] = openCanvas('map');
    const cx = width / 2;
    const cy = height / 2;
    const S = (width * 0.4) / 20;
    const R = Math.hypot(width, height);
    const ir = height * 0.36;
    if (!noiseWaves.length) {
      noiseWaves = Array.from({ length: 6 }, (_, i) => ({ a: (TAU * (i + 0.35)) / 6, o: i / 6 }));
    }
    const src = a => [cx + width * 0.47 * Math.cos(a), cy + height * 0.45 * Math.sin(a)];
    const arcs = c => {
      for (const v of noiseWaves) {
        const ph = t / 9 + v.o;
        const p = ph % 1;
        const cyc = Math.floor(ph);
        if (v.c !== cyc) {
          if (v.c !== undefined) {
            let a;
            do a = TAU * randomDirection();
            while (randomDirection() > (0.15 + Math.exp(eastBias * (Math.cos(a) - 1))) / 1.15);
            v.a = a;
          }
          v.c = cyc;
        }
        const [sx, sy] = src(v.a);
        for (let i = 0; i < 4; i++) {
          const r = p * R * 0.95 - i * 13;
          if (r < 2) {
            continue;
          }
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, TAU);
          ctx.globalAlpha = (1 - p) * (1 - i * 0.2) * 0.9;
          ctx.strokeStyle = c;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, TAU);
        ctx.fillStyle = c;
        ctx.fill();
      }
    };
    const ax = cx - (distance / 2) * S;
    const bx = cx + (distance / 2) * S;
    const wedge = () => {
      ctx.fillStyle = theme.ant;
      for (const [s, d] of [
        [ax, -1],
        [bx, 1],
      ]) {
        ctx.beginPath();
        ctx.moveTo(s, cy);
        ctx.lineTo(d < 0 ? 0 : width, cy - height * 0.17);
        ctx.lineTo(d < 0 ? 0 : width, cy + height * 0.17);
        ctx.fill();
      }
    };
    wedge();
    arcs(theme.sunink);
    const p = islandOutline(cx, cy, ir, 0);
    ctx.beginPath();
    p.forEach(q => ctx.lineTo(...q));
    ctx.fillStyle = theme.isle;
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let j = 1; j < 6; j++) {
      const g = islandOutline(
        cx + width * 0.012 * j,
        cy - height * 0.02 * j,
        ir * (1 - j * 0.165),
        j,
      );
      ctx.globalAlpha = 0.4;
      drawLine(ctx, g, theme.isleline, 1);
    }
    ctx.globalAlpha = 0.75;
    wedge();
    ctx.globalAlpha = 1;
    arcs(theme.isleline);
    ctx.restore();
    ctx.setLineDash([7, 5]);
    drawLine(
      ctx,
      [
        [ax, cy],
        [bx, cy],
      ],
      theme.isleline,
      2.5,
    );
    ctx.setLineDash([]);
    ctx.font = '750 17px Archivo,Helvetica,sans-serif';
    for (const [s, n] of [
      [ax, 'A'],
      [bx, 'B'],
    ]) {
      ctx.beginPath();
      ctx.moveTo(s - 12, cy - 9);
      ctx.lineTo(s + 12, cy - 9);
      ctx.lineTo(s, cy + 13);
      ctx.closePath();
      ctx.fillStyle = theme.isleline;
      ctx.fill();
      ctx.strokeStyle = theme.isle;
      ctx.lineWidth = 2;
      ctx.stroke();
      const on = Math.abs(s - cx) < ir * 1.25;
      ctx.lineWidth = 4;
      ctx.strokeStyle = on ? theme.isle : theme.sun;
      ctx.textAlign = 'center';
      ctx.strokeText(n, s, cy - 18);
      drawText(ctx, n, s, cy - 18, on ? theme.isleline : theme.sunink, 'center');
    }
    ctx.font = '600 14px Archivo,Helvetica,sans-serif';
    const cap = L(
      'Noise from the blue zones builds the signal',
      'Noise dari zona biru membentuk sinyal',
    );
    const m = ctx.measureText(cap).width;
    ctx.fillStyle = theme.sun;
    ctx.fillRect(0, height - 22, m + 12, 22);
    drawText(ctx, cap, 2, height - 6, theme.sunink);
  }

  $('h-go').onclick = () => {
    if (source.n >= MAX_WINDOWS) {
      return;
    }
    running = !running;
    $('h-go').classList.toggle('on', running);
    drawStackedRecords();
  };

  $('h-re').onclick = () => {
    restartStack(1);
    running = true;
    $('h-go').classList.add('on');
    drawStackedRecords();
  };

  onSlide(['h-d', 'h-k'], () => {
    distance = sliderValue('h-d');
    eastBias = sliderValue('h-k');
    restartStack(60);
    drawStackedRecords();
    drawNoiseMap(clock);
  });

  restartStack(reducedMotion ? MAX_WINDOWS : 40);
  $('h-go').classList.toggle('on', running);

  onStart('home', () => {
    if (!reducedMotion) {
      animate('map', () => {
        drawNoiseMap(clock);
        if (running && source.n < MAX_WINDOWS && frames++ % 4 === 0) {
          source.win();
          drawStackedRecords();
        }
      });
    }
  });

  onDraw('home', () => drawNoiseMap(clock), drawStackedRecords);
}
