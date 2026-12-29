// Three reasons a wave gets weaker: spreading, scattering and absorption.

{
  addToPage(
    'anat',
    labSection(
      'anat-loss',
      ['Three reasons a wave gets weaker', 'Tiga penyebab gelombang melemah'],
      P(
        'Only one of them removes energy from the wave. ANAT has to separate it from the other two.',
        'Hanya satu yang menghilangkan energi dari gelombang. ANAT harus memisahkannya dari dua penyebab lainnya.',
      ) +
        `<ol class="st one"><li><b>${TM('Spreading', 'Geometrical spreading')}</b>${TM('The same energy covers a longer wavefront. Nothing is lost.', 'Energi yang sama tersebar pada muka gelombang yang makin panjang. Tidak ada energi yang hilang.')}</li><li><b>${TM('Scattering', 'Hamburan (scattering)')}</b>${TM('Cracks and contrasts send energy in other directions. It arrives late and builds the coda.', 'Rekahan dan kontras batuan membelokkan energi ke arah lain. Energi itu tiba terlambat dan membentuk koda.')}</li><li><b>${TM('Intrinsic attenuation', 'Atenuasi intrinsik')}</b>${TM('Friction and moving pore fluid turn wave energy into heat. This is the part that responds to fluids, and the part ANAT wants.', 'Gesekan dan gerak fluida pori mengubah energi gelombang menjadi panas. Bagian ini peka terhadap fluida, dan inilah target ANAT.')}</li></ol>` +
        P(
          'Tap any block to release the same energy in all three.',
          'Ketuk salah satu blok untuk melepaskan energi yang sama di ketiganya.',
          'try',
        ),
      `<div class="trio" id="o-t">${[
        ['o1', 'Spreading', 'Spreading'],
        ['o2', 'Scattering', 'Scattering'],
        ['o3', 'Absorption', 'Penyerapan'],
      ]
        .map(
          ([i, e, d]) =>
            `<figure><canvas id="${i}" class="grab" role="img" aria-label="${L(e, d)}"></canvas><figcaption>${T(e, d)}</figcaption></figure>`,
        )
        .join(
          '',
        )}</div><div class="seg"><button class="go" id="o-go">${T('Release the energy', 'Lepaskan energi')}</button></div>` +
        readouts([
          ['o-a', 'energy left, spreading', 'energi tersisa, spreading'],
          ['o-b', 'energy left, scattering', 'energi tersisa, scattering'],
          ['o-c', 'energy left, absorption', 'energi tersisa, penyerapan', 'anat'],
        ]),
      1,
    ),
  );

  const lossModels = [
    [1e9, 1e9],
    [2, 1e9],
    [1e9, 14],
  ].map(([l, Q]) => new CodaSimulation({ W: 20, H: 20, l, Q, n: 700, on: false, f: 1 }));

  let shotPoint = [10, 10];
  const LOSS_SECONDS = 7;

  const fireLosses = (x, y) => {
    shotPoint = [x, y];
    lossModels.forEach(o => o.fire(x, y));
    if (reducedMotion) {
      while (lossModels[0].t < 5) {
        lossModels.forEach(o => o.step(0.05));
      }
    }
    drawLosses();
  };

  // three boxes in which only one kind of loss is at work
  function drawLosses() {
    lossModels.forEach((o, k) => {
      const [ctx, width, height] = openCanvas('o' + (k + 1));
      const S = width / 20;
      ctx.fillStyle = isDark() ? '#2a1420' : '#fbe3ee';
      ctx.fillRect(0, 0, width, height);
      if (k === 1) {
        ROCK_CRACKS.forEach(([a, b, t, l]) => {
          const u = Math.cos(t) * l * S * 0.8;
          const v = Math.sin(t) * l * S * 0.8;
          ctx.globalAlpha = 0.4;
          drawLine(
            ctx,
            [
              [(a / 1.8) * S - u, b * S - v],
              [(a / 1.8) * S + u, b * S + v],
            ],
            theme.ink,
            1.6,
          );
        });
      }
      if (k === 2) {
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = isDark() ? '#0d3f55' : '#1f6f8b';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.fillStyle =
        k === 2 ? mixColors(theme.line, theme.anat, Math.sqrt(o.k?.[0] ?? 1)) : theme.anat;
      if (o.p) {
        for (let i = 0; i < o.n; i++) {
          ctx.globalAlpha = Math.max(0.05, o.k[i]);
          ctx.fillRect(o.p[i * 4] * S - 1.2, o.p[i * 4 + 1] * S - 1.2, 2.5, 2.5);
        }
      }
      ctx.globalAlpha = 1;
      drawDot(ctx, shotPoint[0] * S, shotPoint[1] * S, 5, '#f6d51f', theme.ink);
      setText(
        'o-' + 'abc'[k],
        formatNumber((o.k ? o.k.reduce((a, b) => a + b, 0) / o.n : 1) * 100) + '%',
      );
    });
  }

  for (const i of [1, 2, 3]) {
    drag('o' + i, {
      move(x, y, width, height, first) {
        if (first) {
          fireLosses((x / width) * 20, (y / height) * 20);
        }
      },
      key() {
        fireLosses(...shotPoint);
      },
    });
  }

  $('o-go').onclick = () => fireLosses(...shotPoint);

  onStart('anat', () => {
    fireLosses(10, 10);
    if (!reducedMotion) {
      animate('o1', () => {
        if (lossModels[0].t < LOSS_SECONDS) {
          lossModels.forEach(o => o.step(0.045));
          drawLosses();
        }
      });
    }
  });

  onDraw('anat', drawLosses);
}
