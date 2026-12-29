// Q counts how long a rock rings.

{
  addToPage(
    'anat',
    labSection(
      'anat-quality',
      ['Q counts how long a rock rings', 'Q menunjukkan berapa lama batuan bergetar'],
      P(
        'Push a swing once and let go. If it loses much of its energy on every pass, it stops soon. That is low Q. A tuning fork keeps ringing. That is high Q. The definition compares the energy E in a cycle with the energy ΔE lost in it:',
        'Dorong ayunan sekali, lalu lepaskan. Jika banyak energinya hilang pada setiap ayunan, ayunan segera berhenti. Kondisi ini berarti Q rendah. Garpu tala terus berbunyi, artinya Q tinggi. Secara matematis, Q dan peluruhan amplitudo dinyatakan sebagai berikut',
      ) +
        equation(
          [
            '\\frac{1}{Q}=\\frac{\\Delta E}{2\\pi E}',
            'A(x)=A_0\\;e^{\\textstyle-\\dfrac{\\pi f x}{c\\,Q}}',
          ],
          [
            ['A_0', 'amplitude at the start'],
            ['x', 'distance travelled'],
            ['f', 'frequency'],
            ['c', 'wave speed'],
          ],
          'm-loss',
        ) +
        P(
          'Every wavelength travelled costs the same share of amplitude, so short waves fade first. Attenuation maps show 1/Q, so that a large number means a strong loss.',
          'dengan E adalah energi dalam satu siklus, ΔE adalah energi yang hilang dalam siklus tersebut, A<sub>0</sub> adalah amplitudo awal, f adalah frekuensi, x adalah jarak, dan c adalah kecepatan. Setiap panjang gelombang yang ditempuh mengurangi amplitudo dengan persentase yang sama, sehingga gelombang pendek meluruh lebih dahulu. Peta atenuasi menampilkan 1/Q agar nilai besar berarti kehilangan yang besar.',
        ) +
        P(
          'Strike the rock, then lower Q. How far does a 1 Hz wave travel before half of it is gone?',
          'Pukul batuan, lalu turunkan Q. Seberapa jauh gelombang 1 Hz merambat sebelum tersisa setengahnya?',
          'try',
        ),
      canvasTag('q1', 'height:170px', 'A damped oscillation for the chosen Q') +
        canvasTag('q2', 'height:240px', 'Amplitude against distance with and without absorption') +
        `<div class="ctl">${slider('q-q', 'Q', 'Q', 5, 200, 5, 40)}${slider('q-f', 'Frequency', 'Frekuensi', 0.1, 4, 0.1, 1)}${slider('q-c', 'Wave speed', 'Kecepatan gelombang', 0.5, 3.5, 0.1, 2)}</div><div class="seg"><button class="go" id="q-go">${T('Strike the rock', 'Pukul batuan')}</button><button class="go" id="q-sp" aria-pressed="false">${T('Include spreading', 'Sertakan spreading')}</button></div>` +
        readouts([
          ['q-i', '1/Q'],
          ['q-e', 'energy lost per cycle', 'energi hilang per siklus', 'anat'],
          [
            'q-h',
            'distance to half amplitude (absorption only)',
            'jarak sampai amplitudo setengah (penyerapan saja)',
          ],
        ]),
    ),
  );

  let ringTime = 0;
  let spreadingOn = false;

  // a ringing rock, and the amplitude against distance
  function drawQuality() {
    const Q = sliderValue('q-q');
    const f = sliderValue('q-f');
    const c = sliderValue('q-c');
    const [ctx, width, height] = openCanvas('q1');
    const TT = 12;
    const toX = t => (t / TT) * width;
    const e = n => Math.exp((-Math.PI * n) / Q);
    const m = height / 2;
    for (const s of [1, -1]) {
      drawLine(
        ctx,
        Array.from({ length: 80 }, (_, i) => [
          toX((i / 79) * TT),
          m - s * e((i / 79) * TT) * height * 0.42,
        ]),
        theme.line,
        2,
      );
    }
    const end = ringTime || TT;
    drawLine(
      ctx,
      Array.from({ length: 500 }, (_, i) => {
        const t = (i / 499) * end;
        return [toX(t), m - e(t) * Math.cos(TAU * t) * height * 0.42];
      }),
      theme.anat,
      2.6,
    );
    if (ringTime) {
      drawDot(
        ctx,
        toX(end),
        m - e(end) * Math.cos(TAU * end) * height * 0.42,
        7,
        theme.anat,
        theme.bg,
      );
    }
    drawText(ctx, L('12 cycles', '12 siklus'), width - 4, height - 6, theme.ink, 'right');

    const [ctx2, width2, height2] = openCanvas('q2');
    const l = 44;
    const xm = 40;
    const XX = q => l + (q / xm) * (width2 - l - 8);
    const toY = a => 10 + (1 - a) * (height2 - 52);
    const A = (d, q) =>
      Math.exp((-Math.PI * f * d) / c / q) * (spreadingOn ? Math.sqrt(1 / Math.max(1, d)) : 1);
    const cu = (q, co, b) =>
      drawLine(
        ctx2,
        Array.from({ length: 160 }, (_, i) => {
          const d = (i / 159) * xm;
          return [XX(d), toY(A(d, q))];
        }),
        co,
        b,
      );
    cu(1e9, theme.soft, 2);
    cu(Q, theme.anat, 4);
    drawLine(
      ctx2,
      [
        [l, 10],
        [l, toY(0)],
        [width2 - 8, toY(0)],
      ],
      theme.ink,
      1,
    );
    const xh = (Math.LN2 * c * Q) / Math.PI / f;
    if (!spreadingOn && xh < xm) {
      drawDashed(
        ctx2,
        [
          [l, toY(0.5)],
          [XX(xh), toY(0.5)],
          [XX(xh), toY(0)],
        ],
        theme.ink,
        1.5,
      );
    }
    for (const a of [0, 0.5, 1]) {
      drawText(
        ctx2,
        formatNumber(a * 100) + '%',
        l - 5,
        toY(a) + (a === 1 ? 10 : 5),
        theme.ink,
        'right',
      );
    }
    for (const d of [0, 10, 20, 30, 40]) {
      drawText(
        ctx2,
        d + (d === 40 ? ' km' : ''),
        clamp(XX(d), l, width2 - 22),
        height2 - 22,
        theme.ink,
        'center',
      );
    }
    drawText(
      ctx2,
      L('Distance travelled', 'Jarak tempuh'),
      l + (width2 - l) / 2,
      height2 - 4,
      theme.ink,
      'center',
    );
    drawText(
      ctx2,
      spreadingOn
        ? L('grey: spreading only', 'abu-abu: hanya spreading')
        : L('grey: no absorption', 'abu-abu: tanpa penyerapan'),
      width2 - 10,
      28,
      theme.soft,
      'right',
    );
    setText('q-qo', Q);
    setText('q-fo', formatNumber(f, 1) + ' Hz');
    setText('q-co', formatNumber(c, 1) + ' km/s');
    setText('q-i', formatNumber(1 / Q, 3));
    setText('q-e', formatNumber((1 - Math.exp(-TAU / Q)) * 100) + '%');
    setText('q-h', formatNumber(xh, xh < 10 ? 1 : 0) + ' km');
  }

  onSlide(['q-q', 'q-f', 'q-c'], () => drawQuality());

  $('q-go').onclick = () => {
    ringTime = reducedMotion ? 0 : 0.01;
    drawQuality();
  };

  $('q-sp').onclick = () => {
    spreadingOn = !spreadingOn;
    toggleButton('q-sp', spreadingOn);
    drawQuality();
  };

  onStart('anat', () =>
    animate('q1', d => {
      if (!ringTime) {
        return;
      }
      ringTime += d * 2.4;
      if (ringTime >= 12) {
        ringTime = 0;
      }
      drawQuality();
    }),
  );

  onDraw('anat', drawQuality);
}
