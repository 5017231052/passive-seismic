// Field studies: title, and the geothermal section that is read by velocity and attenuation.

{
  addToPage(
    'field',
    `<section class="band poster" id="field-top">
        <div class="in">
          <div class="head">
            <h1>${T('What the methods found in the field', 'Hasil penerapan metode di lapangan')}</h1>
            <p class="lead">${TM('How to read velocity and attenuation together, twelve published studies and the limits to state in a report.', 'Cara membaca kecepatan dan atenuasi bersama, dua belas studi terbitan, dan batasan yang perlu ditulis dalam laporan.')}</p>
          </div>
        </div>
      </section>
      <nav class="rail" aria-label="${translate('Field studies')}">
        <div class="in">
          <a href="#read">${T('Interpretation', 'Interpretasi')}</a>
          <a href="#cases">${T('Twelve studies', 'Dua belas studi')}</a>
          <a href="#limits">${T('Limits', 'Batasan')}</a>
          <a href="#field-sources">${T('Sources', 'Sumber')}</a>
        </div>
      </nav>`,
  );

  addToPage(
    'field',
    `<section class="band" id="read">
        <div class="in">
          <div class="lab">
            <div>
              <h2>${T('Reading the two models together', 'Interpretasi gabungan kedua model')}</h2>
              <p>${TM('A clay cap and a fluid-filled reservoir can both show low Vs, because altered clay holds water inside its minerals. Attenuation adds a second, independent property. Pick a zone, then switch what the section shows.', 'Clay cap dan reservoir berisi fluida dapat sama-sama menunjukkan Vs rendah, karena lempung alterasi menyimpan air di dalam mineralnya. Atenuasi menambahkan sifat kedua yang independen. Pilih satu zona, lalu ubah tampilan penampang.')}</p>
              <p id="s-t" aria-live="polite" style="min-height:8em"></p>
              <div class="mt">
                <div style="color:var(--ant)">${M('Vs')}<i id="s-v" style="background:var(--ant)"></i></div>
                <div style="color:var(--anat)">${M('1/Qc')}<i id="s-q" style="background:var(--anat)"></i></div>
              </div>
            </div>
            <div class="plate">
              <div class="seg" id="s-m">
                <button data-v="0" aria-pressed="true">${T('Rock', 'Batuan')}</button>
                <button data-v="1" aria-pressed="false">${M('Vs')}</button>
                <button data-v="2" aria-pressed="false">${M('1/Qc')}</button>
              </div>
              <svg id="sec" viewBox="0 0 800 480" role="img" aria-label="${translate('Illustrated section through a volcanic geothermal system')}"></svg>
              <div class="seg" id="s-z"></div>
              <p class="note">${TM('Qualitative illustration of a generic system. It shows no real field. Interpretations follow Lupi et al. (2025) and Cabrera-Pérez et al. (2024, 2026).', 'Ilustrasi kualitatif sistem panas bumi secara umum, tidak menggambarkan lapangan tertentu. Interpretasi mengikuti Lupi dkk. (2025) dan Cabrera-Pérez dkk. (2024, 2026).')}</p>
            </div>
          </div>
        </div>
      </section>`,
  );

  let sectionMode = 0;
  let chosenZone = 2;

  const ZONES = [
    {
      n: ['Host rock', 'Batuan samping'],
      d: 'M0 150L120 140L230 95L330 52L380 40L420 50L520 95L640 135L800 150V480H0Z',
      f: ['light-dark(#cfc8b4,#4a4638)', 0.62, 0.12],
      b: [
        'Relatively intact rock. Moderate to high Vs and little absorption. This is the background that anomalies are compared with.',
        'Batuan yang relatif utuh. Vs sedang sampai tinggi dan penyerapan kecil. Zona ini menjadi latar pembanding anomali.',
      ],
    },
    {
      n: ['Clay cap', 'Clay cap'],
      d: 'M170 178Q260 112 380 108Q520 112 640 182L628 226Q510 166 385 164Q270 166 184 222Z',
      f: ['light-dark(#a9824f,#8a6636)', 0.25, 0.45],
      b: [
        'Altered, low-permeability rock that seals the system. Vs is low because clay minerals hold water. Its attenuation is not settled: ANAT is reported to separate it from permeable zones, yet at La Palma high attenuation coincided with an alteration zone. Low resistivity helps to identify it.',
        'Batuan teralterasi berpermeabilitas rendah yang menjadi penudung sistem. Vs rendah karena mineral lempung menyimpan air. Nilai atenuasinya belum pasti: ANAT dilaporkan dapat membedakannya dari zona permeabel, tetapi di La Palma atenuasi tinggi bertepatan dengan zona alterasi. Resistivitas rendah membantu mengenalinya.',
      ],
    },
    {
      n: ['Fluid-filled reservoir', 'Reservoir berisi fluida'],
      d: 'M205 232Q280 178 385 176Q505 180 606 236Q596 330 480 338Q380 346 290 334Q214 322 205 232Z',
      f: ['light-dark(#4aa3b8,#2f7f94)', 0.22, 0.92],
      b: [
        'Low Vs with high attenuation. Lupi et al. (2025) relate this pair to liquid, and at Ebeko it is read as fractured rock saturated with fluid. This is the main exploration target.',
        'Vs rendah dengan atenuasi tinggi. Lupi dkk. (2025) mengaitkan pasangan ini dengan fase cair, dan di Ebeko pasangan ini diinterpretasikan sebagai batuan berekahan yang jenuh fluida. Zona ini menjadi target utama eksplorasi.',
      ],
    },
    {
      n: ['Gas-rich zone', 'Zona kaya gas'],
      d: 'M318 206Q380 178 452 208Q446 246 384 250Q322 244 318 206Z',
      f: ['light-dark(#f6d51f,#d8b90f)', 0.24, 0.16],
      b: [
        'Low Vs with low attenuation. At Lusi this combination was linked to exsolved gas such as CO₂ and CH₄. Velocity alone would look the same as the liquid zone.',
        'Vs rendah dengan atenuasi rendah. Di Lusi kombinasi ini dikaitkan dengan gas yang terlepas dari larutan, misalnya CO₂ dan CH₄. Jika hanya melihat kecepatan, zona ini tampak sama dengan zona cair.',
      ],
    },
    {
      n: ['Cooled intrusion', 'Intrusi yang mendingin'],
      d: 'M300 480Q296 392 350 372Q400 354 452 376Q500 398 498 480Z',
      f: ['light-dark(#b8391f,#a53820)', 0.9, 0.1],
      b: [
        'Consolidated magmatic rock. Dense and stiff, so Vs is high and attenuation low. A low-attenuation core at 4 to 6 km beneath Ebeko was read this way, near the limit of what that model resolves. The velocity models of that volcano disagree at this depth.',
        'Batuan magmatik yang telah terkonsolidasi. Batuannya kaku, sehingga Vs tinggi dan atenuasi rendah. Inti beratenuasi rendah pada kedalaman 4 sampai 6 km di bawah Ebeko diinterpretasikan demikian, dekat batas resolusi modelnya. Model kecepatan gunung api itu saling berbeda pada kedalaman ini.',
      ],
    },
  ];

  // the geothermal section, coloured as rock, Vs or 1/Qc
  function drawSection() {
    const S0 = $('sec');
    const fill = z =>
      sectionMode === 0
        ? z.f[0]
        : sectionMode === 1
          ? `color-mix(in oklab,light-dark(#1539c4,#8ea6ff) ${z.f[1] * 100}%,light-dark(#d33a22,#8f2414))`
          : `color-mix(in oklab,light-dark(#96084e,#ff7cb8) ${z.f[2] * 100}%,light-dark(#fbe6f0,#2d1a24))`;
    const faults = 'M262 150L300 470M520 150L470 470M392 60L386 380';
    if (S0.lang === lang && S0.firstChild) {
      S0.querySelectorAll('.z').forEach((p, i) => {
        p.style.fill = fill(ZONES[i]);
        p.classList.toggle('on', i === chosenZone);
      });
      S0.lastElementChild.textContent = sectionMode
        ? sectionMode === 1
          ? L('red slow, blue fast', 'merah lambat, biru cepat')
          : L('strong colour = absorbs more', 'warna kuat = menyerap lebih banyak')
        : '';
    } else {
      S0.lang = lang;
      S0.innerHTML =
        `<rect width="800" height="480" fill="light-dark(#dfeef2,#0c1418)"/>` +
        ZONES.map(
          (z, i) =>
            `<path class="z${i === chosenZone ? ' on' : ''}" data-i="${i}" d="${z.d}" style="fill:${fill(z)}"/>`,
        ).join('') +
        `<g fill="none" stroke="light-dark(#15140c,#f3f0e2)" stroke-width="1.6" stroke-dasharray="9 6" opacity=".55" pointer-events="none"><path d="${faults}"/></g>` +
        [120, 190, 250, 320, 440, 510, 580, 680]
          .map(x => {
            const y =
              x < 230
                ? 140 - (x - 120) * 0.41
                : x < 330
                  ? 95 - (x - 230) * 0.43
                  : x > 520
                    ? 95 + (x - 520) * 0.33
                    : x > 420
                      ? 50 + (x - 420) * 0.45
                      : 45;
            return `<path d="M${x - 9} ${y - 17}h18l-9 17z" fill="var(--ink)"/>`;
          })
          .join('') +
        `<g pointer-events="none" fill="none" stroke="light-dark(#7d8f94,#9fb3b8)" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M384 32q-9-7 1-13q8-5 1-11"/></g>` +
        `<text x="12" y="24" fill="var(--ink)">${L('Seismometers on the surface', 'Seismometer di permukaan')}</text><text x="788" y="24" text-anchor="end" fill="var(--ink)">${sectionMode ? (sectionMode === 1 ? L('red slow, blue fast', 'merah lambat, biru cepat') : L('strong colour = absorbs more', 'warna kuat = menyerap lebih banyak')) : ''}</text>`;
    }
    $('s-z').innerHTML = ZONES.map(
      (z, i) => `<button data-v="${i}" aria-pressed="${i === chosenZone}">${L(...z.n)}</button>`,
    ).join('');
    $('s-v').style.width = ZONES[chosenZone].f[1] * 100 + '%';
    $('s-q').style.width = ZONES[chosenZone].f[2] * 100 + '%';
    const st = $('s-t');
    const h = M(richText(...ZONES[chosenZone].b));
    if (setHtml(st, h)) {
      st.classList.remove('pop');
      void st.offsetWidth;
      st.classList.add('pop');
    }
  }

  $('s-z').onclick = event => {
    const b = event.target.closest('button');
    if (b) {
      chosenZone = +b.dataset.v;
      drawSection();
      $('s-z').children[chosenZone].focus({ preventScroll: true });
    }
  };

  $('sec').onclick = event => {
    const p = event.target.closest('.z');
    if (p) {
      chosenZone = +p.dataset.i;
      drawSection();
    }
  };

  onChoice('s-m', v => {
    sectionMode = +v;
    drawSection();
  });

  onDraw('field', drawSection);
}
