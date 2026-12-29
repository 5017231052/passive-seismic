// Lesson 1: tap the island and see the wave arrive at three stations.

{
  addToPage(
    'home',
    `<section class="band hero poster" id="home-top">
        <div class="in">
          <div class="head">
            <h1>${T('How waves reveal what lies underground', 'Bagaimana gelombang menunjukkan isi Bumi')}</h1>
            <p class="lead">${TM('This page starts from zero. Eight short lessons go from a single shake to the idea behind ANT and ANAT, and each one has something to tap, drag or slide. Each lesson links to a longer version with the equations.', 'Halaman ini dimulai dari nol. Delapan pelajaran singkat membawa Anda dari satu getaran sampai gagasan di balik ANT dan ANAT. Setiap pelajaran dapat diketuk atau digeser, dan terhubung ke versi yang lebih rinci lengkap dengan persamaannya.')}</p>
          </div>
          <div class="stage scene">
            <canvas id="htap" class="grab" role="img" aria-label="${translate('Map of an island with three seismometers. Tap to start a wave. Drag a seismometer to move it.')}"></canvas>
            <canvas id="htrc" role="img" aria-label="${translate('Shaking recorded at stations A, B and C against time')}"></canvas>
          </div>
          <div class="strip">
            <div>
              <h2 class="h3">${T('1. A wave needs time to arrive', '1. Gelombang memerlukan waktu untuk tiba')}</h2>
              <p>${TM('Tap anywhere on the map. The farther a station is, the later it shakes, because distance = speed × time. Then press Find the source: each station knows only how far away the shake was, and the three circles meet at one point.', 'Ketuk peta di mana saja. Makin jauh stasiun, makin lambat getarannya tiba, karena jarak = kecepatan × waktu. Lalu tekan Cari sumbernya. Setiap stasiun hanya mengetahui jarak ke sumber, dan ketiga lingkaran bertemu di satu titik.')}</p>${detailLink('b-locate')}
            </div>
            <div>
              <div class="ctl">
                <label for="hg-v">${T('Wave speed', 'Kecepatan gelombang')}<output id="hg-vo"></output><input type="range" id="hg-v" min="2" max="6" step=".1" value="3"></label>
              </div>
              <div class="seg">
                <button class="go" id="hg-go">${T('Shake again', 'Getarkan lagi')}</button>
                <button class="go" id="hg-loc">${T('Find the source', 'Cari sumbernya')}</button>
              </div>
            </div>
            <div>
              <div class="read">
                <div><b id="hg-a"></b>${T('arrives at A', 'tiba di A')}</div>
                <div><b id="hg-b"></b>${T('arrives at B', 'tiba di B')}</div>
                <div><b id="hg-c"></b>${T('arrives at C', 'tiba di C')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <nav class="rail" aria-label="${translate('Lessons')}">
        <div class="in">
          <a href="#wave">${T('Anatomy of a wave', 'Bagian gelombang')}</a>
          <a href="#waves">${T('Wave types', 'Jenis gelombang')}</a>
          <a href="#seismometer">${T('Seismometer', 'Seismometer')}</a>
          <a href="#earth-lab">${T('Inside the Earth', 'Interior Bumi')}</a>
          <a href="#rock">${T('Rock', 'Batuan')}</a>
          <a href="#passive">${T('Noise', 'Noise')}</a>
          <a href="#virtual">${T('Virtual earthquake', 'Gempa virtual')}</a>
          <a href="#methods">${T('Choose a method', 'Pilih metode')}</a>
        </div>
      </nav>`,
  );

  const seismometers = [
    ['A', 11.5, 14.5],
    ['B', 28.5, 8.5],
    ['C', 25, 17],
  ];

  const RECORD_SECONDS = 20;
  let shakePoint = [17, 7.5];
  let elapsed = 0;
  let circleGrowth = 0;
  let demoCount = 0;
  let userActed = false;
  let idleTime = 0;
  let draggedStation = -1;

  const stationDistances = () =>
    seismometers.map(([, x, y]) => Math.max(0.3, Math.hypot(x - shakePoint[0], y - shakePoint[1])));

  const shakePulse = q =>
    q < 0 || q > 7
      ? 0
      : Math.exp(-q / 1.5) * Math.sin((TAU * q) / 1.1) * Math.min(1, q / 0.25) * 1.5;

  const spreadingLoss = d => 1 / Math.sqrt(Math.max(1, d / 3));

  // the island with the rings of the shake and, on request, the three circles
  function drawTapMap() {
    const [ctx, width, height] = openCanvas('htap');
    const S = width / 40;
    const v = sliderValue('hg-v');
    const cx = width / 2;
    const cy = height / 2;
    const ir = height * 0.36;
    const toX = q => q * S;
    const toY = q => (q / 21.5) * height;
    const sx = toX(shakePoint[0]);
    const sy = toY(shakePoint[1]);
    const D = stationDistances();
    const H = height / 21.5;
    const rings = c => {
      for (let i = 0; i < 5; i++) {
        const r = elapsed * v - i * 1.5;
        if (r <= 0) {
          continue;
        }
        ctx.globalAlpha = clamp(1.15 - r / 42, 0, 1) * (1 - i * 0.17);
        ctx.beginPath();
        ctx.ellipse(sx, sy, r * S, r * H, 0, 0, TAU);
        ctx.strokeStyle = c;
        ctx.lineWidth = i ? 2 : 3.4;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    rings(theme.sunink);
    const p = islandOutline(cx, cy, ir, 0);
    ctx.beginPath();
    p.forEach(q => ctx.lineTo(...q));
    ctx.fillStyle = theme.isle;
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let j = 1; j < 6; j++) {
      ctx.globalAlpha = 0.35;
      drawLine(
        ctx,
        islandOutline(cx + width * 0.012 * j, cy - height * 0.02 * j, ir * (1 - j * 0.165), j),
        theme.isleline,
        1,
      );
    }
    ctx.globalAlpha = 1;
    rings(theme.isleline);
    ctx.restore();
    if (circleGrowth > 0) {
      seismometers.forEach(([, a, b], i) => {
        const r = D[i] * circleGrowth;
        ctx.beginPath();
        ctx.ellipse(toX(a), toY(b), r * S, r * H, 0, 0, TAU);
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = theme.anat;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.setLineDash([]);
      });
    }
    if (circleGrowth > 0.97) {
      drawDot(ctx, sx, sy, 13, theme.anat, theme.bg);
      drawDot(ctx, sx, sy, 4, theme.bg);
    } else {
      ctx.strokeStyle = theme.isle;
      drawDot(ctx, sx, sy, 8, theme.sun, theme.anat);
    }
    ctx.font = '750 17px Archivo,Helvetica,sans-serif';
    seismometers.forEach(([n, a, b], i) => {
      const q = shakePulse(elapsed - D[i] / v) * spreadingLoss(D[i]) * 11;
      const px = toX(a) + q;
      const py = toY(b);
      ctx.lineWidth = 2;
      drawTriangle(ctx, px, py, i === draggedStation ? 16 : 13, theme.isleline, theme.isle);
      ctx.lineWidth = 4;
      ctx.strokeStyle = theme.isle;
      ctx.textAlign = 'center';
      ctx.strokeText(n, px, py - 17);
      drawText(ctx, n, px, py - 17, theme.isleline, 'center');
    });
  }

  // what stations A, B and C record
  function drawTraces() {
    const [ctx, width, height] = openCanvas('htrc');
    const v = sliderValue('hg-v');
    const D = stationDistances();
    const l = 30;
    const toX = t => l + (t / RECORD_SECONDS) * (width - l - 8);
    const rh = (height - 34) / 3;
    seismometers.forEach(([n], i) => {
      const y = rh * (i + 0.55);
      const ta = D[i] / v;
      const A = spreadingLoss(D[i]);
      const e = Math.min(RECORD_SECONDS, elapsed);
      drawLine(
        ctx,
        [
          [l, y],
          [toX(RECORD_SECONDS), y],
        ],
        theme.sunink,
        0.6,
      );
      const p = [];
      for (let t = 0; t <= e; t += 0.06) {
        p.push([toX(t), y - shakePulse(t - ta) * A * rh * 0.4]);
      }
      drawLine(ctx, p, theme.sunink, 2.4);
      ctx.font = '750 18px Archivo,Helvetica,sans-serif';
      drawText(ctx, n, 4, y + 6, theme.sunink);
      ctx.font = '600 14px Archivo,Helvetica,Arial,sans-serif';
      if (elapsed >= ta) {
        drawLine(
          ctx,
          [
            [toX(ta), y - rh * 0.42],
            [toX(ta), y + rh * 0.42],
          ],
          theme.anat,
          2.5,
        );
        drawText(ctx, formatNumber(D[i], 0) + ' km', width - 8, y - 9, theme.sunink, 'right');
      }
    });
    if (elapsed < RECORD_SECONDS) {
      drawLine(
        ctx,
        [
          [toX(elapsed), 4],
          [toX(elapsed), height - 28],
        ],
        theme.anat,
        1.5,
      );
    }
    for (const t of [0, 5, 10, 15, 20]) {
      drawText(
        ctx,
        t + (t === 20 ? ' s' : ''),
        toX(t) - (t === 20 ? 14 : 0),
        height - 6,
        theme.sunink,
        t ? 'center' : 'left',
      );
    }
    D.forEach((d, i) => setText('hg-' + 'abc'[i], formatNumber(d / v, 1) + ' s'));
    setText('hg-vo', formatNumber(v, 1) + ' km/s');
  }

  // a new shake at the point (x, y)
  const startShake = (x, y) => {
    shakePoint = [x, y];
    elapsed = reducedMotion ? RECORD_SECONDS : 0;
    circleGrowth = 0;
    delete tweens.loc;
    $('hg-loc').classList.remove('on');
    drawTapMap();
    drawTraces();
  };

  drag('htap', {
    move(x, y, width, height, first) {
      userActed = true;
      const a = (x / width) * 40;
      const b = (y / height) * 21.5;
      if (first) {
        draggedStation = seismometers.findIndex(q => Math.hypot(q[1] - a, q[2] - b) < 2);
      }
      if (draggedStation < 0) {
        if (first) {
          startShake(a, b);
        }
      } else {
        seismometers[draggedStation][1] = clamp(a, 1, 39);
        seismometers[draggedStation][2] = clamp(b, 1.5, 20.5);
        drawTapMap();
        drawTraces();
      }
    },
    up() {
      if (draggedStation >= 0) {
        draggedStation = -1;
        startShake(...shakePoint);
      }
    },
    key(a, b) {
      userActed = true;
      startShake(clamp(shakePoint[0] + a * 2, 1, 39), clamp(shakePoint[1] + b * 2, 1, 20.5));
    },
  });

  $('hg-go').onclick = () => {
    userActed = true;
    startShake(...shakePoint);
  };

  $('hg-loc').onclick = () => {
    userActed = true;
    elapsed = RECORD_SECONDS;
    const on = circleGrowth > 0;
    $('hg-loc').classList.toggle('on', !on);
    if (on) {
      circleGrowth = 0;
      delete tweens.loc;
      drawTapMap();
    } else {
      tween('loc', 1300, p => {
        circleGrowth = p;
        drawTapMap();
      });
    }
    drawTraces();
  };

  onSlide(['hg-v'], () => {
    userActed = true;
    drawTapMap();
    drawTraces();
  });

  if (reducedMotion) {
    elapsed = RECORD_SECONDS;
  }

  onStart('home', () => {
    if (reducedMotion) {
      return;
    }
    animate('htap', d => {
      if (elapsed < RECORD_SECONDS) {
        elapsed += d * 3;
        drawTapMap();
        drawTraces();
        idleTime = 0;
      } else if (!userActed && (idleTime += d) > 2.5) {
        // nobody has touched the map yet: show another shake
        const k = demoCount++ % 3;
        startShake(
          ...[
            [31, 16],
            [9, 6],
            [20, 12],
          ][k],
        );
      }
    });
  });

  onDraw('home', drawTapMap, drawTraces);
}
