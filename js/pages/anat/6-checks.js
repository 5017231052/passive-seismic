// Three checks before you trust Qc.

{
  addToPage(
    'anat',
    labSection(
      'anat-checks',
      ['Three checks before you trust Qc', 'Tiga pemeriksaan sebelum menerima Qc'],
      P(
        'Setting Qc equal to the intrinsic Qi is an assumption. Three plots help to defend it.',
        'Menyamakan Qc dengan Q intrinsik (Qi) adalah asumsi. Tiga grafik membantu mempertahankannya.',
      ) +
        `<ol class="st one"><li><b>${TM('Distance', 'Jarak')}</b>${TM('1/Qc should show no trend with station distance. A trend means that the direct wave or scattering is leaking in.', '1/Qc seharusnya tidak berubah terhadap jarak stasiun. Tren menunjukkan bahwa gelombang langsung atau hamburan ikut terukur.')}</li><li><b>${TM('Azimuth', 'Azimut')}</b>${TM('Values should not depend on the direction of the pair. If they do, suspect uneven noise.', 'Nilainya seharusnya tidak bergantung pada arah pasangan. Jika bergantung, noise mungkin tidak merata.')}</li><li><b>${TM('Days stacked', 'Jumlah hari')}</b>${TM('Qc should settle as days are added. In the Alps it took about 200 days, and shorter stacks gave Qc that was too high.', 'Qc seharusnya stabil seiring bertambahnya hari. Di Alpen diperlukan sekitar 200 hari, dan data yang lebih pendek memberikan Qc yang terlalu tinggi.')}</li></ol>` +
        P(
          'Four datasets, three of them faulty. Choose a dataset, then tap the plot that gives the fault away.',
          'Ada empat set data, tiga di antaranya bermasalah. Pilih satu set data, lalu ketuk grafik yang menunjukkan masalahnya.',
          'try',
        ),
      choices(
        'k-d',
        [
          ['0', 'Dataset A', 'Data A'],
          ['1', 'Dataset B', 'Data B'],
          ['2', 'Dataset C', 'Data C'],
          ['3', 'Dataset D', 'Data D'],
        ],
        '0',
      ) +
        `<div class="trio" id="k-t">${[
          ['k-1', 'Distance (km)', 'Jarak (km)'],
          ['k-2', 'Azimuth (°)', 'Azimut (°)'],
          ['k-3', 'Days stacked', 'Jumlah hari'],
        ]
          .map(
            ([i, e, d], k) =>
              `<button data-k="${k}" style="all:unset;cursor:pointer;display:block;border:3px solid transparent"><canvas id="${i}" style="aspect-ratio:4/5"></canvas><b style="font-size:14.5px">${T(e, d)}</b></button>`,
          )
          .join('')}</div>
          <div class="seg">
            <button class="go" id="k-ok">${T('All three look healthy', 'Ketiganya baik')}</button>
          </div>
          <p id="k-v" aria-live="polite" style="min-height:4.6em;font-weight:600"></p>` +
        P(
          'Invented points that imitate each fault.',
          'Titik buatan yang menirukan setiap masalah.',
          'note',
        ),
      1,
    ),
  );

  let dataset = 0;
  const FAULTS = [2, 0, 3, 1];

  // which plot is faulty: 0 none, 1 distance, 2 azimuth, 3 days
  const CHECK_TEXTS = {
    0: [
      'Healthy. No trend with distance or direction, and Qc settles. You can argue that 1/Qc is mostly intrinsic.',
      'Data baik. Tidak ada tren terhadap jarak maupun arah, dan Qc stabil. Anda dapat berargumen bahwa 1/Qc sebagian besar bersifat intrinsik.',
    ],
    1: [
      'Right. 1/Qc rises for close pairs. Their coda window still contains the direct wave. Start the window later or drop the closest pairs.',
      'Benar. 1/Qc naik untuk pasangan yang berdekatan. Jendela kodanya masih berisi gelombang langsung. Mulai jendela lebih lambat atau buang pasangan terdekat.',
    ],
    2: [
      'Right. 1/Qc depends on direction. The noise probably comes from one side. Add quieter seasons or test both sides of the EGF.',
      'Benar. 1/Qc bergantung pada arah. Noise kemungkinan datang dari satu sisi. Tambahkan data dari musim lain atau uji kedua sisi EGF.',
    ],
    3: [
      'Right. Qc is still falling when the recording ends. The stack is too short, so 1/Qc is probably too low. Record longer.',
      'Benar. Qc masih turun ketika perekaman berakhir. Data terlalu pendek, sehingga 1/Qc kemungkinan terlalu rendah. Rekam lebih lama.',
    ],
    x: [
      'Not that one. Look for a pattern where there should be a flat cloud.',
      'Belum tepat. Cari pola pada grafik yang seharusnya datar.',
    ],
  };

  let checkMessage = null;

  // 1/Qc against distance and azimuth, and Qc against days
  function drawChecks() {
    const f = FAULTS[dataset];
    const r = seededRandom(40 + dataset);
    [0, 1, 2].forEach(p => {
      const [ctx, width, height] = openCanvas('k-' + (p + 1));
      const l = 6;
      const toY = v => height - 22 - (v / 0.06) * (height - 34);
      drawLine(
        ctx,
        [
          [l, 6],
          [l, height - 22],
          [width - 4, height - 22],
        ],
        theme.ink,
        1,
      );
      if (p < 2) {
        for (let i = 0; i < 70; i++) {
          const u = r();
          let v = 0.027 + 0.0042 * gaussian(r);
          if (p === 0 && f === 1) {
            v += 0.026 * Math.exp(-u * 5.5);
          }
          if (p === 1 && f === 2) {
            v += 0.012 * Math.sin(u * TAU - 1);
          }
          drawDot(ctx, l + 4 + u * (width - l - 14), toY(clamp(v, 0.004, 0.058)), 2.6, theme.anat);
        }
      } else {
        const p2 = [];
        for (let i = 0; i <= 50; i++) {
          const u = i / 50;
          const d = f === 3 ? 1 + 1.1 * Math.exp(-u * 1.3) : 1 + 0.75 * Math.exp(-u * 9);
          p2.push([l + 4 + u * (width - l - 14), toY(0.026 * d * (1 + 0.02 * gaussian(r)))]);
        }
        drawLine(ctx, p2, theme.anat, 3);
      }
      drawText(ctx, p < 2 ? '1/Qc' : 'Qc', l + 8, 18, theme.ink);
      if (width > 130) {
        drawText(
          ctx,
          ['0–30', '0–360', f === 3 ? '0–40' : '0–365'][p],
          width - 6,
          height - 5,
          theme.ink,
          'right',
        );
      }
    });
    setHtml($('k-v'), checkMessage ? M(richText(...CHECK_TEXTS[checkMessage])) : '');
  }

  onChoice('k-d', v => {
    dataset = +v;
    checkMessage = null;
    markAnswer(-1);
    drawChecks();
  });

  const markAnswer = (k, ok) =>
    document
      .querySelectorAll('#k-t button')
      .forEach(
        (b, i) =>
          (b.style.borderColor = i === k ? (ok ? 'var(--anat)' : 'var(--soft)') : 'transparent'),
      );

  const tryAnswer = k => {
    const ok = FAULTS[dataset] === k;
    checkMessage = ok ? String(k) : 'x';
    markAnswer(k - 1, ok);
    drawChecks();
  };

  $('k-t').addEventListener('click', event => {
    const b = event.target.closest('button');
    if (b) {
      tryAnswer(+b.dataset.k + 1);
    }
  });

  $('k-ok').onclick = () => tryAnswer(0);
  onDraw('anat', drawChecks);
}
