// Slide one record over the other until they match.

{
  addToPage(
    'ant',
    labSection(
      'ant-correlate',
      ['Slide one record over the other', 'Geser satu rekaman terhadap rekaman lain'],
      P(
        'Cross-correlation asks a simple question. If record B is shifted by a certain time, how well does it match record A? For every shift, multiply the two records sample by sample and add everything up.',
        'Korelasi silang menjawab pertanyaan sederhana. Jika rekaman B digeser sejauh waktu tertentu, seberapa cocok dengan rekaman A? Untuk setiap pergeseran, kedua rekaman dikalikan sampel demi sampel lalu dijumlahkan. Secara matematis, korelasi silang dinyatakan sebagai berikut',
      ) +
        equation(
          ['C_{12}(t)=\\int_0^{t_n}v_1(\\tau)\\,v_2(t+\\tau)\\,d\\tau'],
          [
            ['v_1,\\,v_2', 'the two records'],
            ['t', 'the shift'],
            ['t_n', 'length of the window'],
            ['\\tau', 'time inside the window'],
          ],
          'm-corr',
        ) +
        P(
          "When the shared wiggles line up, the products are positive and the sum is large. The shift at that moment is the travel time from A to B. A positive shift is called causal, a negative one acausal. The time derivative of the stacked result approximates the Green's function between the stations, up to a scale factor.",
          'dengan v<sub>1</sub> dan v<sub>2</sub> adalah rekaman kedua stasiun, t adalah pergeseran waktu (lag), dan t<sub>n</sub> adalah panjang data. Ketika getaran yang sama berimpit, hasil kalinya positif dan jumlahnya besar. Pergeseran pada saat itu adalah waktu tempuh dari A ke B. Sisi lag positif disebut causal, sisi negatif disebut acausal. Turunan hasil stacking terhadap waktu mendekati fungsi Green di antara kedua stasiun, dengan suatu faktor skala.',
        ) +
        P(
          'Drag record B sideways and watch the lower curve appear. Stop where the sum is largest.',
          'Geser rekaman B ke samping dan amati kurva bawah terbentuk. Berhentilah saat jumlahnya paling besar.',
          'try',
        ),
      canvasTag(
        'x1',
        'height:380px',
        'Record A, movable record B, their product and the correlation curve. Use the left and right arrow keys to shift record B.',
        'grab',
      ) +
        `<div class="seg"><button class="go" id="x-go">${T('Sweep for me', 'Geser otomatis')}</button><button class="go" id="x-new">${T('New records', 'Rekaman baru')}</button></div>` +
        readouts([
          ['x-l', 'shift of B', 'pergeseran B'],
          [
            'x-s',
            'sum of products (1 is the best found)',
            'jumlah hasil kali (1 berarti terbaik sejauh ini)',
            'ant',
          ],
          ['x-u', 'speed over 9 km', 'kecepatan untuk jarak 9 km'],
        ]),
      1,
    ),
  );

  const SAMPLES = 600;
  const SAMPLE_STEP = 0.1;
  let recordA;
  let recordB;
  let correlation;
  let shift = -8;
  let lagTried;
  let autoSlide = 0;
  let recordSeed = 2;

  // two records that share one signal with a random delay
  function makeRecordPair() {
    const r = seededRandom(recordSeed++);
    const n = SAMPLES + 240;
    const g = Array.from({ length: n }, () => gaussian(r));
    const sm = v =>
      v.map((_, i) => {
        let s = 0;
        for (let j = -14; j <= 14; j++) {
          s += (v[i + j] || 0) * Math.cos((j * SAMPLE_STEP * TAU) / 2.4) * Math.exp((-j * j) / 70);
        }
        return s;
      });
    const c = sm(g);
    const d1 = sm(Array.from({ length: n }, () => gaussian(r)));
    const d2 = sm(Array.from({ length: n }, () => gaussian(r)));
    const lag = Math.round((4.5 + r() * 4) / SAMPLE_STEP);
    recordA = c.slice(120, 120 + SAMPLES).map((v, i) => v + 0.55 * d1[i]);
    recordB = Array.from({ length: SAMPLES }, (_, i) => c[120 + i - lag] + 0.55 * d2[i]);
    correlation = [];
    for (let l = -120; l <= 120; l++) {
      let s = 0;
      for (let i = 0; i < SAMPLES; i++) {
        const j = i + l;
        if (j >= 0 && j < SAMPLES) {
          s += recordA[i] * recordB[j];
        }
      }
      correlation.push(s);
    }
    const m = Math.max(...correlation);
    correlation = correlation.map(v => v / m);
    lagTried = correlation.map(() => false);
    shift = -8;
    autoSlide = 0;
  }

  // both records, their product and the correlation found so far
  function drawSlidingRecords() {
    const [ctx, width, height] = openCanvas('x1');
    const l = Math.round(shift / SAMPLE_STEP);
    const toX = i => (i / SAMPLES) * width;

    const mm = Math.max(...recordA.map(Math.abs));
    lagTried[l + 120] = true;
    drawLine(
      ctx,
      recordA.map((v, i) => [toX(i), height * 0.12 - (v / mm) * height * 0.1]),
      theme.ink,
      1.6,
    );
    drawLine(
      ctx,
      recordB.map((v, i) => [toX(i - l), height * 0.34 - (v / mm) * height * 0.1]),
      theme.ant,
      1.6,
    );
    ctx.beginPath();
    ctx.moveTo(0, height * 0.55);
    for (let i = 0; i < SAMPLES; i++) {
      const j = i + l;
      const p = j >= 0 && j < SAMPLES ? (recordA[i] * recordB[j]) / mm / mm : 0;
      ctx.lineTo(toX(i), height * 0.55 - p * height * 0.17);
    }
    ctx.lineTo(width, height * 0.55);
    ctx.fillStyle = theme.ant;
    ctx.globalAlpha = 0.5;
    ctx.fill();
    ctx.globalAlpha = 1;
    drawLine(
      ctx,
      [
        [0, height * 0.55],
        [width, height * 0.55],
      ],
      theme.ink,
      1,
    );
    const bg = (s, y) => {
      const m = ctx.measureText(s).width;
      ctx.fillStyle = theme.pan;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(0, y - 13, m + 8, 18);
      ctx.globalAlpha = 1;
      drawText(ctx, s, 2, y, theme.ink);
    };
    bg(L('Record A', 'Rekaman A'), 16);
    bg(L('Record B, drag me', 'Rekaman B, geser'), height * 0.34 - height * 0.09);
    bg(L('A × B', 'A × B'), height * 0.55 - height * 0.07);
    const toY = v => height * 0.84 - v * height * 0.13;
    const XL = t => width / 2 + (t / 12) * (width / 2 - 10);
    drawLine(
      ctx,
      [
        [0, toY(0)],
        [width, toY(0)],
      ],
      theme.line,
      1,
    );
    drawLine(
      ctx,
      [
        [XL(0), height * 0.67],
        [XL(0), height * 0.95],
      ],
      theme.line,
      1,
    );
    drawLine(
      ctx,
      correlation.map((v, i) => [XL((i - 120) * SAMPLE_STEP), lagTried[i] ? toY(v) : NaN]),
      theme.ink,
      2.5,
    );
    drawDot(ctx, XL(shift), toY(correlation[l + 120]), 7, theme.ant, theme.pan);
    for (const t of [-10, -5, 0, 5, 10]) {
      drawText(ctx, t + (t === 10 ? ' s' : ''), XL(t), height - 2, theme.ink, 'center');
    }
    bg(L('Correlation', 'Korelasi'), height * 0.69);
    const seenV = correlation.filter((_, i) => lagTried[i]);
    const best = Math.max(...seenV);
    setText('x-l', formatNumber(shift, 1) + ' s');
    setText('x-s', formatNumber(best > 0 ? correlation[l + 120] / best : 0, 2));
    const full = lagTried.filter(Boolean).length > 180 && correlation[l + 120] > 0.97;
    setText('x-u', shift > 0.5 ? formatNumber(9 / shift, 2) + ' km/s' + (full ? ' ✓' : '') : '–');
  }

  let dragStart = 0;

  drag('x1', {
    hit: (x, y, width, height) => y < height * 0.62,
    move(x, y, width, height, first) {
      autoSlide = 0;
      if (first) {
        dragStart = x + (shift / SAMPLE_STEP / SAMPLES) * width;
        return;
      }
      const o = shift;
      shift = clamp(Math.round(((dragStart - x) / width) * SAMPLES) * SAMPLE_STEP, -12, 12);
      const [a, b] = [o, shift].map(v => Math.round(v / SAMPLE_STEP) + 120).sort((p, q) => p - q);
      for (let i = a; i <= b; i++) {
        lagTried[i] = true;
      }
      drawSlidingRecords();
    },
    key(a) {
      shift = clamp(shift - a * 0.1, -12, 12);
      drawSlidingRecords();
    },
  });

  $('x-new').onclick = () => {
    makeRecordPair();
    drawSlidingRecords();
  };

  $('x-go').onclick = () => {
    shift = -12;
    lagTried.fill(false);
    autoSlide = 1;
    if (reducedMotion) {
      lagTried.fill(true);
      shift = (correlation.indexOf(1) - 120) * SAMPLE_STEP;
      autoSlide = 0;
      drawSlidingRecords();
    }
  };

  onStart('ant', () => {
    makeRecordPair();
    animate('x1', () => {
      if (!autoSlide) {
        return;
      }
      shift = Math.min(12, shift + 0.1);
      drawSlidingRecords();
      if (shift >= 12) {
        autoSlide = 0;
        shift = (correlation.indexOf(1) - 120) * SAMPLE_STEP;
        drawSlidingRecords();
      }
    });
  });

  onDraw('ant', drawSlidingRecords);
}
