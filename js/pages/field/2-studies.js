// Twelve published studies.

{
  addToPage(
    'field',
    `<section class="band" id="cases">
        <div class="in">
          <h2>${T('What field studies found', 'Hasil studi lapangan')}</h2>
          <p>${TM('Bars show the period band each study used. Longer periods look deeper. Open a row for the setup and the result.', 'Batang menunjukkan pita periode yang digunakan setiap studi. Periode yang lebih panjang menjangkau lebih dalam. Buka baris untuk melihat susunan data dan hasilnya.')}</p>
          <div class="seg" id="c-s">
            <button data-v="all" aria-pressed="true">${T('All twelve', 'Semua')}</button>
            <button data-v="i" aria-pressed="false">Indonesia</button>
            <button data-v="g" aria-pressed="false">${T('Geothermal and volcanic', 'Panas bumi dan gunung api')}</button>
            <button data-v="q" aria-pressed="false">ANAT</button>
          </div>
          <div id="cs"></div>
        </div>
      </section>`,
  );

  // p place, c colour, m method, r reference, n stations, b period band (s), k tags: i Indonesia, g geothermal or volcanic, q ANAT
  const STUDIES = [
    {
      p: ['California'],
      c: 'ant',
      m: 'ANT',
      r: 'Shapiro et al., 2005',
      n: 62,
      b: [7, 20],
      k: '',
      d: [
        '30 quiet days, 1,891 paths, maps at 7.5 and 15 s.',
        '30 hari tanpa gempa besar, 1.891 lintasan, peta pada 7,5 dan 15 s.',
      ],
      f: [
        'Slow sedimentary basins and fast granitic mountains appear on the maps. One month of noise was enough.',
        'Cekungan sedimen yang lambat dan pegunungan granit yang cepat terlihat pada peta. Data noise satu bulan sudah mencukupi.',
      ],
    },
    {
      p: ['Central Java', 'Jawa Tengah'],
      c: 'ant',
      m: 'ANT',
      r: 'Zulfakriza et al., 2014',
      n: 134,
      b: [2, 12],
      k: 'ig',
      d: [
        "MERAMEX network, 150 days in 2004, more than 5,000 Green's functions, 1-hour segments.",
        'Jaringan MERAMEX, 150 hari pada 2004, lebih dari 5.000 fungsi Green, segmen 1 jam.',
      ],
      f: [
        'The Kendeng Basin and several active volcanoes have very low group velocities. A transdimensional inversion let the data choose the level of detail.',
        'Cekungan Kendeng dan beberapa gunung api aktif memiliki kecepatan grup sangat rendah. Inversi transdimensional membiarkan data menentukan tingkat kerincian model.',
      ],
    },
    {
      p: ['Jakarta Basin', 'Cekungan Jakarta'],
      c: 'ant',
      m: 'ANT',
      r: 'Saygin et al., 2016',
      n: 96,
      b: [0.5, 5],
      k: 'i',
      d: [
        "52 broadband sensors moved across 96 locations, October 2013 to February 2014, more than 3,000 Green's functions.",
        '52 sensor broadband dipindahkan ke 96 lokasi, Oktober 2013 sampai Februari 2014, lebih dari 3.000 fungsi Green.',
      ],
      f: [
        'Very slow sediment covers most of the city, up to 1.5 km thick. Such a basin can amplify shaking from a large earthquake.',
        'Sedimen yang sangat lambat menutupi sebagian besar kota dengan ketebalan sampai 1,5 km. Cekungan seperti ini dapat memperkuat guncangan gempa besar.',
      ],
    },
    {
      p: ['East Java and Bali', 'Jawa Timur dan Bali'],
      c: 'ant',
      m: 'ANT',
      r: 'Martha et al., 2017',
      n: 80,
      b: [0.5, 12.2],
      k: 'i',
      d: [
        '24 permanent and 56 portable stations used in stages, about 1,500 pairs.',
        '24 stasiun permanen dan 56 stasiun portabel secara bertahap, sekitar 1.500 pasangan.',
      ],
      f: [
        'Vs is high in the Southern Mountains, very low in the Kendeng zone and medium in the Rembang zone. The Neighbourhood Algorithm gave the depth profiles.',
        'Vs tinggi di Pegunungan Selatan, sangat rendah di zona Kendeng, dan sedang di zona Rembang. Profil kedalaman diperoleh dengan Neighbourhood Algorithm.',
      ],
    },
    {
      p: ['Agung and Batur, Bali'],
      c: 'ant',
      m: 'ANT',
      r: 'Zulfakriza et al., 2020',
      n: 25,
      b: [1, 12],
      k: 'ig',
      d: [
        '60 days in early 2019. 158 of 300 correlograms passed quality control.',
        '60 hari pada awal 2019. Sebanyak 158 dari 300 korelogram lolos kendali mutu.',
      ],
      f: [
        'Vs of about 1 km/s down to 2 km between the two volcanoes, read as volcanic deposits plus a shallow hydrothermal system.',
        'Vs sekitar 1 km/s sampai kedalaman 2 km di antara kedua gunung api, diinterpretasikan sebagai endapan vulkanik dan sistem hidrotermal dangkal.',
      ],
    },
    {
      p: ['Lombok'],
      c: 'ant',
      m: 'ANT',
      r: 'Sarjan et al., 2021',
      n: 20,
      b: [1, 6],
      k: 'ig',
      d: [
        '3 August to 9 September 2018, 185 Rayleigh waves, pairs at least 1.5 wavelengths apart.',
        '3 Agustus sampai 9 September 2018, 185 gelombang Rayleigh, jarak pasangan minimal 1,5 panjang gelombang.',
      ],
      f: [
        'Low Vs reaches 4 km beneath Rinjani and is linked to Quaternary volcanic products. Higher Vs to the northeast may be intrusive rock.',
        'Vs rendah mencapai 4 km di bawah Rinjani dan dikaitkan dengan produk vulkanik Kuarter. Vs yang lebih tinggi di timur laut mungkin berupa batuan intrusi.',
      ],
    },
    {
      p: ['Merapi and Merbabu', 'Merapi dan Merbabu'],
      c: 'ant',
      m: 'ANT',
      r: 'Yudistira et al., 2021',
      n: 46,
      b: [3, 12],
      k: 'ig',
      d: [
        '10 months of daily correlations, October 2013 to July 2014.',
        '10 bulan korelasi harian, Oktober 2013 sampai Juli 2014.',
      ],
      f: [
        'A strong high-velocity body beneath both volcanoes is read as old lava. A slow zone on the southwest flank of Merapi is read as an active intrusion.',
        'Tubuh berkecepatan tinggi di bawah kedua gunung api diinterpretasikan sebagai lava tua. Zona lambat di lereng barat daya Merapi diinterpretasikan sebagai intrusi aktif.',
      ],
    },
    {
      p: ['Hululais, Bengkulu'],
      c: 'ant',
      m: 'ANT',
      r: 'Dwikorianto et al., 2023',
      n: 141,
      b: [0.1, 4],
      k: 'ig',
      d: [
        '15 moving and 3 fixed seismometers covered 141 positions on 12 km², 125 to 500 m apart. 1 month in total, 1 to 4 days at each position.',
        '15 seismometer berpindah dan 3 tetap mencakup 141 titik pada area 12 km², jarak 125 sampai 500 m. Total 1 bulan, 1 sampai 4 hari di setiap titik.',
      ],
      f: [
        'Low velocity at short periods read as clay cap, and at long periods as a permeable zone. Velocity alone left the two hard to separate.',
        'Kecepatan rendah pada periode pendek diinterpretasikan sebagai clay cap dan pada periode panjang sebagai zona permeabel. Keduanya sulit dipisahkan hanya dari kecepatan.',
      ],
    },
    {
      p: ['Way Ratai, Lampung'],
      c: 'ant',
      m: 'ANT',
      r: 'Karyanto et al., 2025',
      n: 4,
      b: [0.2, 5],
      k: 'ig',
      d: [
        '4 low-cost PiGraf stations about 5 km apart, 7 days.',
        '4 stasiun PiGraf berbiaya rendah, jarak sekitar 5 km, 7 hari.',
      ],
      f: [
        'Group velocity of 0.3 to 0.8 km/s. The authors suggest more stations and longer recording, because the correlograms were partly unclear.',
        'Kecepatan grup 0,3 sampai 0,8 km/s. Penulisnya menyarankan lebih banyak stasiun dan perekaman lebih lama, karena sebagian korelogram kurang jelas.',
      ],
    },
    {
      p: ['La Palma, Canary Islands', 'La Palma, Kepulauan Canary'],
      c: 'anat',
      m: 'ANAT',
      r: 'Cabrera-Pérez et al., 2024',
      n: 44,
      b: [0.303, 3.33],
      k: 'gq',
      d: [
        '424 pairs with a stable Qc, 0.3 to 3.3 Hz.',
        '424 pasangan dengan Qc stabil, 0,3 sampai 3,3 Hz.',
      ],
      f: [
        'Mean 1/Qc falls from 0.039 to 0.012 with frequency. Two strong anomalies read as hydrothermal alteration, a third as fractured rock. Well resolved to 2 km, partly to 3 km.',
        'Rata-rata 1/Qc turun dari 0,039 menjadi 0,012 terhadap frekuensi. Dua anomali kuat diinterpretasikan sebagai alterasi hidrotermal dan satu sebagai batuan berekahan. Resolusi baik sampai 2 km dan sebagian sampai 3 km.',
      ],
    },
    {
      p: ['Lusi, East Java', 'Lusi, Jawa Timur'],
      c: 'anat',
      m: 'ANT + ANAT',
      r: 'Lupi et al., 2025',
      n: 31,
      b: [1, 10],
      k: 'igq',
      d: ['10 months, 461 EGFs, 0.1 to 1.0 Hz.', '10 bulan, 461 EGF, 0,1 sampai 1,0 Hz.'],
      f: [
        '1/Qc reaches 1.00 around Lusi in the top 2 km. Low Vs with high attenuation linked to liquid, low Vs with low attenuation to gas. Resolution drops below 2.5 to 3 km.',
        '1/Qc mencapai 1,00 di sekitar Lusi pada kedalaman 0 sampai 2 km. Vs rendah dengan atenuasi tinggi dikaitkan dengan fase cair, Vs rendah dengan atenuasi rendah dengan gas. Resolusi menurun di bawah 2,5 sampai 3 km.',
      ],
    },
    {
      p: ['Ebeko, Kuril Islands', 'Ebeko, Kepulauan Kuril'],
      c: 'anat',
      m: 'ANAT',
      r: 'Cabrera-Pérez et al., 2026',
      n: 21,
      b: [1, 10],
      k: 'gq',
      d: [
        'About one year, 0.1 to 1.0 Hz in steps of 0.05 Hz.',
        'Sekitar satu tahun, 0,1 sampai 1,0 Hz dengan langkah 0,05 Hz.',
      ],
      f: [
        '1/Qc above 0.45 at 0.5 to 2 km, read as fluid-filled fractures. A core below 0.1 at 4 to 6 km suggests magmatic storage. Reliable to 4 km.',
        '1/Qc di atas 0,45 pada kedalaman 0,5 sampai 2 km, diinterpretasikan sebagai rekahan berisi fluida. Inti dengan nilai di bawah 0,1 pada 4 sampai 6 km diduga sebagai zona penyimpanan magma. Hasil dapat diandalkan sampai 4 km.',
      ],
    },
  ];

  let studyFilter = 'all';
  const periodToPercent = v => (Math.log(v / 0.1) / Math.log(200)) * 100;

  // the table, filtered by the chosen group
  function drawStudies() {
    $('cs').innerHTML =
      `<div class="h"><span>${L('Place', 'Lokasi')}</span><span class="t"><span>${L('0.1', '0,1')} s</span><span>${L('period, log scale', 'periode, skala log')}</span><span>20 s</span></span><span>${L('stations', 'stasiun')}</span></div>` +
      STUDIES.filter(s => studyFilter === 'all' || s.k.includes(studyFilter))
        .map(
          s =>
            `<details><summary><span><b>${L(s.p[0], s.p[1] || s.p[0])}</b><span class="${s.c === 'ant' ? 'ta' : 'tg'}">${s.m}</span></span><span class="pb"><i style="left:${periodToPercent(s.b[0])}%;width:${periodToPercent(s.b[1]) - periodToPercent(s.b[0])}%;background:var(--${s.c})"></i></span><span class="n">${s.n}</span></summary><p>${M(richText(...s.f) + ' ' + richText(...s.d))} <span class="note">${lang === 'id' ? s.r.replace('et al.', 'dkk.') : s.r}</span></p></details>`,
        )
        .join('');
  }

  onChoice('c-s', v => {
    studyFilter = v;
    drawStudies();
  });

  onDraw('field', drawStudies);
}
