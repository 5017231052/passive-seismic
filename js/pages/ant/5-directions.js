// Only noise from some directions builds the signal.

{
  addToPage(
    'ant',
    labSection(
      'ant-directions',
      ['Only some directions count', 'Hanya arah tertentu yang berperan'],
      P(
        'Noise arrives from everywhere. A wave from azimuth θ reaches the two stations with a delay of D cos θ / c. Near the line through the stations, cos θ hardly changes, so neighbouring directions give almost the same delay and add up. From the side, the delay changes quickly and the contributions cancel. The useful directions are called stationary-phase zones.',
        'Noise datang dari segala arah. Gelombang dari azimut θ mencapai kedua stasiun dengan selisih waktu D cos θ / c. Di dekat garis yang melalui kedua stasiun, nilai cos θ hampir tidak berubah, sehingga arah yang berdekatan memberikan selisih waktu yang hampir sama dan saling menguatkan. Dari arah samping, selisih waktu berubah cepat dan kontribusinya saling menghilangkan. Arah yang berperan disebut zona fase stasioner.',
      ) +
        P(
          'Uneven noise shifts travel times only slightly and changes amplitudes strongly (Fichtner & Tsai, 2019). This is why ANT tolerates a one-sided sea better than ANAT does.',
          'Noise yang tidak merata hanya sedikit menggeser waktu tempuh, tetapi mengubah amplitudo dengan kuat (Fichtner & Tsai, 2019). Karena itu ANT lebih tahan terhadap laut di satu sisi dibandingkan ANAT.',
        ) +
        P(
          'Tap or drag across the ring to silence directions. Try muting only the parts in line with A and B. Then mute everything else.',
          'Ketuk atau geser pada ring untuk mematikan arah noise. Coba matikan hanya bagian yang segaris dengan A dan B. Setelah itu, matikan semua bagian lainnya.',
          'try',
        ),
      `<div class="two">
          <canvas class="sq grab" id="r1" role="img" aria-label="${translate('Ring of noise directions around stations A and B. Tap a segment to mute it.')}"></canvas>
          <canvas id="r2" class="sq" role="img" aria-label="${translate('Contribution of each direction and their sum')}"></canvas>
        </div>` +
        choices(
          'r-p',
          [
            ['all', 'All directions', 'Semua arah'],
            ['side', 'Only from the side', 'Hanya dari samping'],
            ['line', 'Only in line', 'Hanya yang segaris'],
            ['east', 'Sea in the east', 'Laut di timur'],
          ],
          'all',
        ) +
        readouts([
          ['r-a', 'A→B amplitude (all = 100%)', 'amplitudo A→B (semua arah = 100%)', 'ant'],
          ['r-b', 'B→A amplitude', 'amplitudo B→A'],
          ['r-t', 'shift of the arrival time', 'pergeseran waktu tiba', 'hot'],
        ]),
    ),
  );

  const RING_SECTORS = 36;
  let sectorOn = Array(RING_SECTORS).fill(true);
  let switchTo = true;
  let fullRingSum;
  const TRAVEL_SECONDS = 10; // D/c = 10 s

  const rickerPulse = t => {
    const a = ((Math.PI * t) / 3.2) ** 2;
    return (1 - 2 * a) * Math.exp(-a);
  };

  function sumDirections(on) {
    const o = [];
    for (let i = 0; i <= 320; i++) {
      const t = (i - 160) * 0.1;
      let s = 0;
      for (let k = 0; k < 360; k++) {
        if (on[Math.floor(k / 10)]) {
          s += rickerPulse(t + TRAVEL_SECONDS * Math.cos(((k + 0.5) * Math.PI) / 180));
        }
      }
      o.push(s);
    }
    return o;
  }

  const peakNear = (o, s) => {
    let b = 0;
    for (let i = 0; i <= 320; i++) {
      const t = (i - 160) * 0.1;
      if (Math.abs(t - s * TRAVEL_SECONDS) < 2.6 && o[i] > o[b || 160 + s * 100]) {
        b = i;
      }
    }
    b = b || 160 + s * 100;
    return { a: Math.max(0, o[b]), t: (b - 160) * 0.1 };
  };

  // the ring of noise sources, and what each direction adds to the sum
  function drawDirections() {
    const [ctx, width, height] = openCanvas('r1');
    const cx = width / 2;
    const cy = height / 2;
    const R = Math.min(width, height) * 0.47;
    const r = R * 0.76;
    fullRingSum = fullRingSum || sumDirections(Array(RING_SECTORS).fill(true));
    for (let k = 0; k < RING_SECTORS; k++) {
      const a = (k * TAU) / RING_SECTORS;
      const b = a + TAU / RING_SECTORS - 0.02;
      ctx.beginPath();
      ctx.arc(cx, cy, R, a, b);
      ctx.arc(cx, cy, r, b, a, true);
      ctx.closePath();
      const m = Math.abs(Math.cos(a + TAU / RING_SECTORS / 2));
      ctx.fillStyle = sectorOn[k] ? mixColors(theme.line, theme.ant, (m - 0.6) * 2.6) : theme.pan;
      ctx.fill();
      if (!sectorOn[k]) {
        ctx.strokeStyle = theme.line;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    const d = R * 0.36;
    drawDashed(
      ctx,
      [
        [cx - d, cy],
        [cx + d, cy],
      ],
      theme.ink,
      2,
    );
    for (const [s, n] of [
      [-d, 'A'],
      [d, 'B'],
    ]) {
      drawTriangle(ctx, cx + s, cy, 11, theme.hot, theme.bg);
      drawText(ctx, n, cx + s, cy - 18, theme.ink, 'center');
    }
    drawText(ctx, L('Noise directions', 'Arah noise'), cx, cy + R * 0.42, theme.ink, 'center');

    const [ctx2, width2, height2] = openCanvas('r2');
    const toX = t => width2 / 2 + (t / 16) * (width2 / 2 - 4);
    const o = sumDirections(sectorOn);
    const mx = Math.max(...fullRingSum);
    ctx2.fillStyle = theme.ant;
    ctx2.globalAlpha = 0.14;
    for (const s of [-1, 1]) {
      ctx2.fillRect(toX(s * TRAVEL_SECONDS) - width2 * 0.06, 0, width2 * 0.12, height2 - 20);
    }
    ctx2.globalAlpha = 1;
    for (let k = 0; k < RING_SECTORS; k++) {
      const a = ((k + 0.5) * TAU) / RING_SECTORS;
      const yy = height2 * 0.09 + (k / RING_SECTORS) * height2 * 0.58;
      const t0 = -TRAVEL_SECONDS * Math.cos(a);
      if (sectorOn[k]) {
        drawLine(
          ctx2,
          Array.from({ length: 50 }, (_, i) => {
            const t = t0 - 4 + (i * 8) / 49;
            return [toX(t), yy - rickerPulse(t - t0) * height2 * 0.025];
          }),
          mixColors(theme.soft, theme.ant, (Math.abs(Math.cos(a)) - 0.6) * 2.6),
          1.4,
        );
      }
    }
    drawText(ctx2, 'B→A', toX(-TRAVEL_SECONDS), 13, theme.ink, 'center');
    drawText(ctx2, 'A→B', toX(TRAVEL_SECONDS), 13, theme.ink, 'center');
    const toY = v => height2 * 0.83 - (v / mx) * height2 * 0.1;
    drawLine(
      ctx2,
      [
        [0, toY(0)],
        [width2, toY(0)],
      ],
      theme.line,
      1,
    );
    drawLine(
      ctx2,
      o.map((v, i) => [toX((i - 160) * 0.1), toY(v)]),
      theme.ink,
      2.6,
    );
    drawText(ctx2, L('Sum', 'Jumlah'), 2, height2 * 0.73, theme.ink);
    for (const t of [-10, 0, 10]) {
      drawText(ctx2, t + (t === 10 ? ' s' : ''), toX(t), height2 - 4, theme.ink, 'center');
    }
    const B1 = peakNear(fullRingSum, 1);
    const p = peakNear(o, 1);
    const q = peakNear(o, -1);
    setText('r-a', formatNumber((p.a / B1.a) * 100) + '%');
    setText('r-b', formatNumber((q.a / B1.a) * 100) + '%');
    const best = p.a > q.a ? p.t - B1.t : -(q.t + B1.t);
    setText(
      'r-t',
      Math.max(p.a, q.a) > B1.a * 0.2
        ? formatNumber(Math.abs(best), 1) + ' s'
        : L('no arrival', 'tidak ada'),
    );
  }

  // noise from the left passes A first, so it feeds the A→B (positive lag) side
  const sectorAt = (x, y, width, height) =>
    Math.floor((((Math.atan2(y - height / 2, x - width / 2) + TAU) % TAU) / TAU) * RING_SECTORS) %
    RING_SECTORS;

  drag('r1', {
    hit: (x, y, width, height) => {
      const r = Math.hypot(x - width / 2, y - height / 2);
      return r > width * 0.3 && r < width * 0.53;
    },
    move(x, y, width, height, first) {
      const k = sectorAt(x, y, width, height);
      if (first) {
        delete tweens.ring;
        switchTo = !sectorOn[k];
      }
      if (sectorOn[k] !== switchTo) {
        sectorOn[k] = switchTo;
        pressChoice('r-p', '');
        drawDirections();
      } else if (first) {
        drawDirections();
      }
    },
  });

  onChoice('r-p', v => {
    const to = sectorOn.map((_, k) => {
      const c = Math.cos(((k + 0.5) * TAU) / RING_SECTORS);
      return (
        v === 'all' ||
        (v === 'side' && Math.abs(c) < 0.75) ||
        (v === 'line' && Math.abs(c) > 0.85) ||
        (v === 'east' && c > 0.2)
      );
    });
    const a = sectorOn.slice();
    tween('ring', 700, p => {
      sectorOn = to.map((q, k) => (k < p * RING_SECTORS ? q : a[k]));
      drawDirections();
    });
  });

  onDraw('ant', drawDirections);
}
