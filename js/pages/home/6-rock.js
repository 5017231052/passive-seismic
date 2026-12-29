// Lesson 6: the same pulse through solid and through cracked rock.

{
  addToPage(
    'home',
    labSection(
      'rock',
      ['6. Rock changes a wave in two ways', '6. Batuan mengubah gelombang dengan dua cara'],
      P(
        'Send the same shear wave through two blocks of rock. A soft or cracked block lets it through more slowly. It also takes away some of its energy, so the wave comes out smaller.',
        'Kirimkan gelombang geser yang sama melalui dua blok batuan. Blok yang lunak atau retak dilalui lebih lambat. Blok itu juga mengambil sebagian energinya, sehingga gelombang yang keluar lebih kecil.',
      ) +
        P(
          'These are two separate clues. <b>How late</b> is velocity, and ANT maps it. <b>How weak</b> is attenuation, and ANAT maps it. Water in cracks matters for both in a geothermal field: it does not resist shearing, and moving it costs the wave energy.',
          'Keduanya adalah petunjuk yang berbeda. <b>Seberapa terlambat</b> menunjukkan kecepatan, dan ini dipetakan oleh ANT. <b>Seberapa lemah</b> menunjukkan atenuasi, dan ini dipetakan oleh ANAT. Air di dalam rekahan berpengaruh pada keduanya di lapangan panas bumi. Air tidak menahan geseran, dan menggerakkannya menghabiskan energi gelombang.',
        ) +
        P(
          'Add cracks, then fill them with water. Which clue changes most?',
          'Tambahkan rekahan, lalu isi dengan air. Petunjuk mana yang paling berubah?',
          'try',
        ) +
        detailLink('b-rock'),
      canvasTag(
        'hroc',
        'height:360px',
        'Two blocks of rock crossed by the same wave, and what a sensor records behind each',
      ) +
        `<div class="ctl">${slider('hr-c', 'Cracks in the lower block', 'Rekahan di blok bawah', 0, 100, 1, 50)}</div>` +
        choices(
          'hr-f',
          [
            ['dry', 'Dry cracks', 'Rekahan kering'],
            ['wet', 'Filled with water', 'Berisi air'],
          ],
          'dry',
        ) +
        `<div class="seg">${actionButton('hr-go', 'Send the wave again', 'Kirim gelombang lagi')}</div>` +
        readouts([
          ['hr-d', 'later than solid rock', 'lebih lambat dari batuan padat', 'ant'],
          [
            'hr-a',
            'of the solid-rock strength is left',
            'kekuatan tersisa dibandingkan batuan padat',
            'anat',
          ],
        ]) +
        P(
          'Illustrative values for a 1 Hz wave over 12 km.',
          'Nilai ilustratif untuk gelombang 1 Hz sepanjang 12 km.',
          'note',
        ),
    ),
  );

  const CRACKS = (() => {
    const r = seededRandom(17);
    return Array.from({ length: 110 }, () => [r(), r(), r() * TAU, 0.5 + r()]);
  })();

  const RACE_SECONDS = 11;
  let crackFilling = 'dry';
  let raceTime = RACE_SECONDS;

  // illustrative: cracks slow the shear wave, and water in them raises the loss
  const racingRocks = () => {
    const c = sliderValue('hr-c') / 100;
    const v = 3 * (1 - (crackFilling === 'wet' ? 0.5 : 0.42) * c);
    const iq = 0.005 + (crackFilling === 'wet' ? 0.065 : 0.012) * c;
    return [
      [3, 0.005, 0],
      [v, iq, c],
    ].map(([v, i, c]) => ({ v, c, t: 12 / v, a: Math.exp((-Math.PI * 12 * i) / v) }));
  };

  // two blocks, one pulse each, and the records behind them
  function drawRockRace() {
    const [ctx, width, height] = openCanvas('hroc');
    const R = racingRocks();
    const bw = width * 0.6;
    const bh = height * 0.36;
    const pls = q => Math.exp(-((q / 0.55) ** 2)) * Math.cos(TAU * q);
    R.forEach((r, i) => {
      const y = i ? height * 0.53 : height * 0.075;
      const cy = y + bh / 2;
      ctx.fillStyle = i ? mixColors(theme.sun, theme.pan, 0.15) : theme.line;
      ctx.fillRect(0, y, bw, bh);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y, bw, bh);
      ctx.clip();
      if (i) {
        CRACKS.forEach(([a, b, t, l], j) => {
          if (j / 110 >= r.c) {
            return;
          }
          const u = Math.cos(t) * l * 13;
          const q = Math.sin(t) * l * 13;
          drawLine(
            ctx,
            [
              [a * bw - u, y + b * bh - q],
              [a * bw + u, y + b * bh + q],
            ],
            crackFilling === 'wet' ? (isDark() ? '#7fd0ea' : '#1f7fa3') : theme.ink,
            crackFilling === 'wet' ? 4 : 1.6,
          );
        });
      }
      const f = (raceTime * r.v) / 12;
      for (let k = 0; k < 9; k++) {
        const yy = y + (bh * (k + 0.5)) / 9;
        const fade = 1 - Math.abs(k - 4) / 8;
        ctx.globalAlpha = 0.25 + 0.75 * fade;
        drawLine(
          ctx,
          Array.from({ length: 90 }, (_, j) => {
            const s = j / 89;
            const dt = ((f - s) * 12) / r.v;
            return [s * bw, yy - pls(dt) * bh * 0.16 * Math.pow(r.a, s)];
          }),
          i ? theme.anat : theme.ink,
          k === 4 ? 3.4 : 1.6,
        );
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      drawTriangle(ctx, bw + 13, cy, 10, i ? theme.anat : theme.ink);
      const l = bw + 34;
      const W = width - l - 4;
      const toX = t => l + (t / RACE_SECONDS) * W;
      drawLine(
        ctx,
        [
          [l, cy],
          [l + W, cy],
        ],
        theme.line,
        1,
      );
      const p = [];
      for (let t = 0; t <= Math.min(raceTime, RACE_SECONDS); t += 0.04) {
        p.push([toX(t), cy - pls(t - r.t) * r.a * bh * 0.46]);
      }
      drawLine(ctx, p, i ? theme.anat : theme.ink, 2.6);
      if (raceTime < RACE_SECONDS && raceTime > 0) {
        drawDot(
          ctx,
          toX(raceTime),
          cy - pls(raceTime - r.t) * r.a * bh * 0.46,
          5,
          i ? theme.anat : theme.ink,
        );
      }
      drawText(
        ctx,
        i ? L('Your rock', 'Batuan Anda') : L('Solid rock', 'Batuan padat'),
        2,
        y - 6,
        theme.ink,
      );
    });
    const l = bw + 34;
    const W = width - l - 4;
    const toX = t => l + (t / RACE_SECONDS) * W;
    if (raceTime >= R[1].t) {
      const y = height * 0.485;
      drawLine(
        ctx,
        [
          [toX(R[0].t), height * 0.255],
          [toX(R[0].t), y],
        ],
        theme.ant,
        1.6,
      );
      drawLine(
        ctx,
        [
          [toX(R[1].t), y],
          [toX(R[1].t), height * 0.71],
        ],
        theme.ant,
        1.6,
      );
      drawLine(
        ctx,
        [
          [toX(R[0].t), y],
          [toX(R[1].t), y],
        ],
        theme.ant,
        5,
      );
    }
    drawText(ctx, L('time →', 'waktu →'), l, height - 6, theme.ink);
    setText('hr-co', formatNumber(sliderValue('hr-c')) + '%');
    setText('hr-d', formatNumber(R[1].t - R[0].t, 1) + ' s');
    setText('hr-a', formatNumber((R[1].a / R[0].a) * 100) + '%');
  }

  const sendPulse = () => {
    raceTime = reducedMotion ? RACE_SECONDS : 0;
    drawRockRace();
  };

  $('hr-go').onclick = sendPulse;
  onSlide(['hr-c'], drawRockRace);
  onSettle(['hr-c'], sendPulse);

  onChoice('hr-f', v => {
    crackFilling = v;
    sendPulse();
  });

  onStart('home', () => {
    if (!reducedMotion) {
      animate('hroc', d => {
        if (raceTime < RACE_SECONDS) {
          raceTime += d * 2.4;
          drawRockRace();
        }
      });
    }
  });

  onDraw('home', drawRockRace);
}
