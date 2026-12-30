// Who makes the noise: a schematic spectrum with peaks at 7 and 14 s.

{
  addToPage(
    'basics',
    labSection(
      'b-noise',
      ['7. Who is making the noise?', '7. Siapa yang membuat noise?'],
      P(
        'The ground never rests. Around 1870 the Italian priest Timoteo Bertelli watched a hanging pendulum through a lens. After thousands of observations he concluded that its tiny movements grew when the air pressure fell, and that they were stronger in winter. Today every station shows the same pattern (Nakata et al., 2019).',
        'Tanah tidak pernah diam. Sekitar 1870, pastor Italia Timoteo Bertelli mengamati pendulum gantung melalui lensa. Setelah ribuan pengamatan, ia menyimpulkan bahwa gerakan kecilnya membesar saat tekanan udara turun dan lebih kuat pada musim dingin. Kini setiap stasiun menunjukkan pola yang sama (Nakata dkk., 2019).',
      ) +
        `<ol class="st one"><li><b>${TM('Below 1 s: people', 'Di bawah 1 s: manusia')}</b>${TM('Traffic and machines. Strong by day, weaker at night, at weekends and on holidays.', 'Lalu lintas dan mesin. Kuat pada siang hari, lebih lemah pada malam hari, akhir pekan, dan hari libur.')}</li><li><b>${TM('Around 7 s: colliding swell', 'Sekitar 7 s: pertemuan gelombang laut')}</b>${TM('Two sets of ocean waves that meet head-on press on the sea floor twice in every wave period. This is the strongest peak on Earth.', 'Dua rangkaian gelombang laut yang bertemu berhadapan menekan dasar laut dua kali dalam setiap periode. Ini adalah puncak terkuat di Bumi.')}</li><li><b>${TM('Around 14 s: swell on the coast', 'Sekitar 14 s: gelombang di pantai')}</b>${TM('Swell in shallow water pushes on the sea floor directly, at its own period.', 'Gelombang di perairan dangkal menekan dasar laut secara langsung, dengan periodenya sendiri.')}</li><li><b>${TM('30 to 500 s: the hum', '30 sampai 500 s: dengung Bumi')}</b>${TM('Very long ocean waves keep the whole planet ringing softly.', 'Gelombang laut yang sangat panjang membuat seluruh planet berdengung pelan.')}</li></ol>` +
        P(
          'A method can only use the periods that somebody provides. Shallow targets need traffic, and targets several kilometres deep need the sea. Season matters too, because storms move between the hemispheres through the year.',
          'Suatu metode hanya dapat menggunakan periode yang tersedia. Target dangkal memerlukan lalu lintas, dan target sedalam beberapa kilometer memerlukan laut. Musim juga berpengaruh, karena badai berpindah antara kedua belahan Bumi sepanjang tahun.',
        ) +
        P(
          'Compare a calm night inland with a stormy day at the coast. Which peaks move, and which hardly change?',
          'Bandingkan malam tenang di pedalaman dengan hari berbadai di pantai. Puncak mana yang berubah, dan mana yang hampir tetap?',
          'try',
        ),
      canvasTag('bn', 'height:270px', 'Strength of the noise against period') +
        canvasTag('bn2', 'height:130px', 'Two minutes of the same noise as a seismogram') +
        choices(
          'bn-p',
          [
            ['.22', 'Quiet night', 'Malam tenang'],
            ['1', 'Busy day', 'Siang ramai'],
          ],
          '.22',
        ) +
        choices(
          'bn-s',
          [
            ['.8', 'Calm sea', 'Laut tenang'],
            ['2.2', 'Storm at sea', 'Badai di laut'],
          ],
          '.8',
        ) +
        choices(
          'bn-w',
          [
            ['1.25', 'At the coast', 'Di pantai'],
            ['.6', 'Far inland', 'Jauh di pedalaman'],
          ],
          '1.25',
        ) +
        readouts([
          ['bn-t', 'strongest period', 'periode terkuat', 'hot'],
          ['bn-r', 'ocean compared with people', 'laut dibandingkan manusia', 'ant'],
        ]) +
        P(
          'Schematic curve. The positions of the peaks follow Nakata et al. (2019), the heights are illustrative.',
          'Kurva skematis. Posisi puncak mengikuti Nakata dkk. (2019), sedangkan tingginya hanya ilustrasi.',
          'note',
        ),
      1,
    ),
  );

  const bump = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
  const sourceStrengths = [0.22, 0.8, 1.25];
  const RANDOM_PHASES = Array.from({ length: 70 }, (_, i) => (i * i * 1.7) % TAU);

  const noiseParts = v => [
    sourceStrengths[0] * bump(v, -0.45, 0.42),
    sourceStrengths[1] * sourceStrengths[2] * (bump(v, 0.845, 0.17) + 0.42 * bump(v, 1.146, 0.09)),
    0.1 * bump(v, 2.15, 0.4),
  ];

  const noiseLevel = v => noiseParts(v).reduce((a, b) => a + b) + 0.03;

  // the three sources with their sum, and a record made from it
  function drawNoiseSpectrum() {
    const [ctx, width, height] = openCanvas('bn');
    const l = 12;
    const b = 40;
    const toX = v => l + ((v + 1.3) / 4) * (width - l - 8);
    const toY = a => height - b - Math.min(1.02, a / 3) ** 0.6 * (height - b - 26);
    [
      ['hot', 0],
      ['ant', 1],
      ['anat', 2],
    ].forEach(([c, k]) => {
      ctx.beginPath();
      ctx.moveTo(toX(-1.3), height - b);
      for (let v = -1.3; v <= 2.7; v += 0.02) {
        ctx.lineTo(toX(v), toY(noiseParts(v)[k]));
      }
      ctx.lineTo(toX(2.7), height - b);
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = theme[c];
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    drawLine(
      ctx,
      Array.from({ length: 201 }, (_, i) => [
        toX(-1.3 + i * 0.02),
        toY(noiseLevel(-1.3 + i * 0.02)),
      ]),
      theme.ink,
      2.5,
    );
    drawAxes(ctx, width, height, l, b);
    for (const v of [-1, 0, 1, 2]) {
      drawText(
        ctx,
        formatNumber(10 ** v, v < 0 ? 1 : 0) + ' s',
        toX(v),
        height - b + 18,
        theme.ink,
        'center',
      );
    }
    drawText(ctx, L('period →', 'periode →'), width - 6, height - 4, theme.ink, 'right');
    drawText(ctx, L('people', 'manusia'), toX(-0.45), 18, theme.hot, 'center');
    drawText(ctx, L('ocean', 'laut'), toX(0.93), 18, theme.ant, 'center');
    drawText(ctx, L('hum', 'dengung'), toX(2.15), 18, theme.anat, 'center');

    const [ctx2, width2, height2] = openCanvas('bn2');
    const P = RANDOM_PHASES.map((p, i) => {
      const v = -0.7 + i * 0.045;
      return [TAU / 10 ** v, noiseLevel(v) - 0.03, p];
    });
    const n = Math.ceil(width2 / 1.5);
    ctx2.save();
    drawLine(
      ctx2,
      Array.from({ length: n }, (_, i) => {
        const t = (i / n) * 120 + clock * 3;
        return [
          i * 1.5,
          height2 / 2 -
            P.reduce((a, [o, g, p]) => a + g * Math.sin(o * t + p), 0) * height2 * 0.045,
        ];
      }),
      theme.ink,
      1.3,
    );
    ctx2.restore();
    drawText(ctx2, '2 min', width2 - 6, height2 - 5, theme.soft, 'right');
    let p = 0;
    let q = -1.3;
    for (let v = -1.3; v <= 2.7; v += 0.01) {
      if (noiseLevel(v) > p) {
        p = noiseLevel(v);
        q = v;
      }
    }
    setText('bn-t', formatPeriod(10 ** q));
    setText(
      'bn-r',
      '× ' + formatNumber((sourceStrengths[1] * sourceStrengths[2]) / sourceStrengths[0], 1),
    );
  }

  ['bn-p', 'bn-s', 'bn-w'].forEach((id, k) =>
    onChoice(id, v => {
      const a = sourceStrengths[k];
      tween(id, 700, p => {
        sourceStrengths[k] = a + (v - a) * p;
        drawNoiseSpectrum();
      });
    }),
  );

  onStart('basics', () => {
    if (!reducedMotion) {
      animate('bn2', drawNoiseSpectrum);
    }
  });

  onDraw('basics', drawNoiseSpectrum);
}
