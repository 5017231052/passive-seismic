// Top of the ANAT page: packets of energy scatter and get absorbed in the rock.

{
  addToPage(
    'anat',
    `
      <section class="poster band" id="anat-top">
        <div class="in">
          <div class="head">
            <h1>${T('How quickly does the wave fade?', 'Seberapa cepat gelombang meluruh?')}</h1>
            ${P('Ambient noise attenuation tomography (ANAT) takes the same virtual earthquakes as ANT and measures how fast their echoes lose energy. The result is a map of 1/Qc. High values mean the rock absorbs a lot.', 'Ambient noise attenuation tomography (ANAT) menggunakan gempa virtual yang sama dengan ANT dan mengukur seberapa cepat gemanya kehilangan energi. Hasilnya adalah peta 1/Qc. Nilai tinggi berarti batuan banyak menyerap energi.', 'lead')}
          </div>
          <div class="stage">
            <div class="how">
              ${P('Tap the rock to release energy. Cracks scatter it, the dark zone absorbs it. Drag that zone or the receiver, fire again and compare the two curves.', 'Ketuk batuan untuk melepaskan energi. Rekahan menghamburkannya, zona gelap menyerapnya. Geser zona tersebut atau penerimanya, tembakkan lagi, lalu bandingkan kedua kurva.', 'try')}
              <div class="ctl">${slider('b-l', 'Cracks and contrasts', 'Rekahan dan kontras batuan', 0, 10, 1, 6)}${slider('b-q', 'Q of the rock', 'Q batuan', 15, 150, 5, 60)}</div>
              <div class="seg">
                <button class="go" id="b-go">${T('Fire again', 'Tembakkan lagi')}</button>
                <button class="go on" id="b-z" aria-pressed="true">${T('Fluid zone', 'Zona fluida')}</button>
              </div>
              <div class="read">
                <div><b id="b-t"></b>${T('since the shot', 'sejak tembakan')}</div>
                <div><b id="b-h"></b>${T('for the late echo to halve', 'waktu paruh gema akhir')}</div>
                <div><b id="b-p"></b>${T('previous shot', 'tembakan sebelumnya')}</div>
              </div>
            </div>
            <div>
              <canvas id="b1" class="grab" style="aspect-ratio:36/20" role="img" aria-label="${translate('Energy packets spreading, scattering and fading in rock with a movable fluid zone and receiver. Press space to fire.')}"></canvas>
              <canvas id="b2" style="height:180px;margin-top:20px" role="img" aria-label="${translate('Energy at the receiver against time for this shot and the previous one')}"></canvas>
            </div>
          </div>
        </div>
      </section>
      <nav class="rail" aria-label="${translate('ANAT')}">
        <div class="in">${[
          ['loss', 'Three losses', 'Tiga penyebab'],
          ['quality', 'What Q means', 'Arti Q'],
          ['fluid', 'Fluid', 'Fluida'],
          ['coda', 'Coda and Qc', 'Koda dan Qc'],
          ['checks', 'Quality checks', 'Kendali mutu'],
          ['kernel', 'Kernel', 'Kernel'],
          ['map', 'Map', 'Peta'],
          ['depth', 'Depth', 'Kedalaman'],
          ['read', 'Interpretation', 'Interpretasi'],
          ['debate', 'Open debates', 'Perdebatan'],
        ]
          .map(([h, e, i]) => `<a href="#anat-${h}">${T(e, i)}</a>`)
          .join('')}
          <a href="#anat-sources">${T('Sources', 'Sumber')}</a>
        </div>
      </nav>`,
  );

  const simulation = new CodaSimulation({
    W: 36,
    H: 20,
    rx: [27, 8],
    patch: [17, 12, 4.6],
    n: 2400,
    rr: 1.5,
  });

  let previousShot = null;
  let draggedPart = null;

  const meanFreePath = () => 40 * Math.pow(0.04, sliderValue('b-l') / 10); // slider 0…10 to mean free path 40…1.6 km

  function fireShot(x, y) {
    if (simulation.E.length > 60) {
      previousShot = { E: simulation.E.slice(), h: halfTime(simulation.E) };
    }
    simulation.l = meanFreePath();
    simulation.Q = sliderValue('b-q');
    simulation.f = 0.6;
    simulation.fire(x, y);
  }

  const smoothed = (E, n = 12) => {
    const c = [0];
    for (const v of E) {
      c.push(c[c.length - 1] + v);
    }
    return E.map((_, i) => {
      const a = Math.max(0, i - n);
      const b = Math.min(E.length, i + n + 1);
      return (c[b] - c[a]) / (b - a);
    });
  };

  // time in which the late echo loses half its energy, from a straight fit of its logarithm
  function halfTime(E) {
    const s = smoothed(E, 20);
    let n = 0;
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    for (let i = 300; i < Math.min(E.length - 20, 800); i++) {
      if (s[i] <= 0) {
        continue;
      }
      const t = i * 0.1;
      const y = Math.log(s[i]);
      n++;
      a += t;
      b += y;
      c += t * t;
      d += t * y;
    }
    if (n < 120) {
      return null;
    }
    const m = (n * d - a * b) / (n * c - a * a);
    return m < 0 ? -Math.LN2 / m : null;
  }

  // the packets in the rock, and the energy at the receiver against time
  function drawPackets() {
    const [ctx, width, height] = openCanvas('b1');
    const S = width / simulation.W;
    const rock = isDark() ? '#2a1420' : '#fbe3ee';
    const ink = isDark() ? '#ffb9d9' : '#5c0631';
    ctx.fillStyle = rock;
    ctx.fillRect(0, 0, width, height);
    const k = sliderValue('b-l') / 10;
    ROCK_CRACKS.forEach(([a, b, t, l, q]) => {
      if (q > k) {
        return;
      }
      const u = Math.cos(t) * l * S;
      const v = Math.sin(t) * l * S;
      ctx.globalAlpha = 0.45;
      drawLine(
        ctx,
        [
          [a * S - u, b * S - v],
          [a * S + u, b * S + v],
        ],
        ink,
        2,
      );
    });
    ctx.globalAlpha = 1;
    const [px, py, pr] = simulation.patch;
    if (simulation.on) {
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * TAU;
        const r = pr * (1 + 0.06 * Math.sin(3 * a + 1) + 0.05 * Math.sin(5 * a));
        ctx.lineTo((px + r * Math.cos(a)) * S, (py + r * Math.sin(a)) * S);
      }
      ctx.fillStyle = isDark() ? '#0d3f55' : '#1f6f8b';
      ctx.fill();
      drawText(ctx, L('fluid', 'fluida'), px * S, py * S + 5, '#fff', 'center');
    }
    if (simulation.p) {
      ctx.fillStyle = isDark() ? '#fff' : '#b90f63';
      for (let q = 1; q <= 4; q++) {
        ctx.globalAlpha = q / 4;
        ctx.beginPath();
        for (let i = 0; i < simulation.n; i++) {
          const e = Math.sqrt(simulation.k[i]);
          if (e < 0.03 || Math.min(4, Math.ceil(e * 4)) !== q) {
            continue;
          }
          ctx.rect(simulation.p[i * 4] * S - 1.1, simulation.p[i * 4 + 1] * S - 1.1, 2.3, 2.3);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawDot(ctx, simulation.src[0] * S, simulation.src[1] * S, 6, '#f6d51f', ink);
    }
    drawDot(
      ctx,
      simulation.rx[0] * S,
      simulation.rx[1] * S,
      simulation.rr * S,
      '#f6d51f55',
      '#f6d51f',
    );
    drawTriangle(ctx, simulation.rx[0] * S, simulation.rx[1] * S, 11, '#f6d51f', ink);

    const [ctx2, width2, height2] = openCanvas('b2');
    const T0 = 90;
    const toX = t => 4 + (t / T0) * (width2 - 8);
    const lo = -13;
    const hi = -3.5;
    const toY = v => 10 + ((hi - clamp(v, lo, hi)) / (hi - lo)) * (height2 - 38);
    const wh = '#ffffff';
    const cu = (E, c, q) => {
      const s = smoothed(E, 6);
      const p = [];
      for (let i = 0; i < E.length; i += 3) {
        p.push([toX(i * 0.1), s[i] > 0 ? toY(Math.log(s[i])) : NaN]);
      }
      drawLine(ctx2, p, c, q);
    };
    ctx2.globalAlpha = 0.45;
    if (previousShot) {
      cu(previousShot.E, wh, 2);
    }
    ctx2.globalAlpha = 1;
    cu(simulation.E, '#f6d51f', 2.6);
    drawLine(
      ctx2,
      [
        [4, height2 - 26],
        [width2 - 4, height2 - 26],
      ],
      wh,
      1,
    );
    for (const t of [0, 30, 60, 90]) {
      drawText(
        ctx2,
        t + (t === 90 ? ' s' : ''),
        clamp(toX(t), 8, width2 - 14),
        height2 - 8,
        wh,
        'center',
      );
    }
    drawText(
      ctx2,
      L('Energy at the receiver, log scale', 'Energi di penerima, skala log'),
      width2 - 6,
      16,
      wh,
      'right',
    );
    if (previousShot) {
      drawText(
        ctx2,
        L('pale: previous shot', 'pudar: tembakan sebelumnya'),
        width2 - 6,
        34,
        wh,
        'right',
      );
    }
    setText('b-t', formatNumber(simulation.t) + ' s');
    const hh = halfTime(simulation.E);
    setText('b-h', hh ? formatNumber(hh, 1) + ' s' : '…');
    setText('b-p', previousShot?.h ? formatNumber(previousShot.h, 1) + ' s' : '–');
    setText(
      'b-lo',
      sliderValue('b-l')
        ? formatNumber(meanFreePath(), 1) + ' km ' + L('between hits', 'antartumbukan')
        : L('almost none', 'hampir tidak ada'),
    );
    setText('b-qo', sliderValue('b-q'));
  }

  drag('b1', {
    move(x, y, width, height, first) {
      const S = width / simulation.W;
      const X = clamp(x / S, 0.5, simulation.W - 0.5);
      const Y = clamp(y / S, 0.5, simulation.H - 0.5);
      if (first) {
        draggedPart =
          Math.hypot(X - simulation.rx[0], Y - simulation.rx[1]) < 2.2
            ? 'rx'
            : simulation.on &&
                Math.hypot(X - simulation.patch[0], Y - simulation.patch[1]) < simulation.patch[2]
              ? 'patch'
              : null;
      }
      if (!draggedPart) {
        if (first) {
          fireShot(X, Y);
        }
      } else if (draggedPart === 'rx') {
        simulation.rx = [X, Y];
      } else {
        simulation.patch = [X, Y, simulation.patch[2]];
      }
      drawPackets();
    },
    up() {
      if (draggedPart) {
        const s = simulation.src;
        draggedPart = null;
        fireShot(...s);
      }
    },
  });

  $('b1').tabIndex = 0;

  $('b1').addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      fireShot(...simulation.src);
    }
  });

  $('b-go').onclick = () => {
    fireShot(...simulation.src);
    if (reducedMotion) {
      while (simulation.t < 90) {
        simulation.step(0.1);
      }
      drawPackets();
    }
  };

  $('b-z').onclick = () => {
    simulation.on = !simulation.on;
    toggleButton('b-z', simulation.on);
    $('b-go').click();
    drawPackets();
  };

  onSlide(['b-l', 'b-q'], () => drawPackets());
  onSettle(['b-l', 'b-q'], () => $('b-go').click());

  onStart('anat', () => {
    // a first shot without fluid, kept as the pale curve for comparison
    simulation.l = meanFreePath();
    simulation.f = 0.6;
    simulation.on = false;
    simulation.fire(8, 11);
    while (simulation.t < 80) {
      simulation.step(0.1);
    }
    previousShot = { E: simulation.E.slice(), h: halfTime(simulation.E) };
    simulation.on = true;
    simulation.fire(8, 11);
    if (reducedMotion) {
      while (simulation.t < 80) {
        simulation.step(0.1);
      }
    }
    animate('b1', () => {
      if (simulation.t < 90 && !draggedPart) {
        for (let i = 0; i < 3 && simulation.t < 90; i++) {
          simulation.step(0.1);
        }
        drawPackets();
      }
    });
  });

  onDraw('anat', drawPackets);
}
