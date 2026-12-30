// Open debates, a finder for what went wrong, and the way back to ANT.

{
  addToPage(
    'anat',
    `<section class="band" id="anat-debate">
        <div class="in">
          <div class="lab">
            <h2>${T('Open debates', 'Perdebatan yang masih terbuka')}</h2>
            <ol class="rows">
              <li><b>${T('One-bit: acceptable', 'One-bit: dapat diterima')}</b>${T('Cabrera-Pérez et al. (2024) and Lupi et al. (2025) used one-bit and whitening. Cupillard et al. (2011) showed in theory that the relative decay survives if noise sources are evenly spread.', 'Cabrera-Pérez dkk. (2024) dan Lupi dkk. (2025) menggunakan one-bit dan whitening. Cupillard dkk. (2011) menunjukkan secara teoretis bahwa peluruhan relatif tetap terjaga jika sumber noise tersebar merata.')}</li>
              <li><b>${TM('One-bit: avoid it', 'One-bit: sebaiknya dihindari')}</b>${TM('Zhou et al. (2020) found that normalising each trace on its own distorts attenuation. They recommend temporal flattening, which divides every station by the same running average of all stations (after Weaver, 2011).', 'Zhou dkk. (2020) menemukan bahwa normalisasi terpisah pada setiap rekaman mengubah nilai atenuasi. Mereka menyarankan temporal flattening, yaitu membagi setiap stasiun dengan rata-rata berjalan yang sama dari semua stasiun (mengikuti Weaver, 2011).')}</li>
              <li><b>${TM('Why both can be right', 'Mengapa keduanya bisa benar')}</b>${TM('Zhou et al. judged the size of the direct wave with distance. ANAT uses the fading inside one trace. Run both treatments on a few pairs and report the change in 1/Qc.', 'Zhou dkk. menilai besar gelombang langsung terhadap jarak. ANAT menggunakan peluruhan di dalam satu rekaman. Jalankan kedua cara pada beberapa pasangan dan laporkan perubahan 1/Qc.')}</li>
              <li><b>${TM('Another route', 'Jalur lain')}</b>${TM('Magrini and Boschi (2021) read attenuation from the amplitude of the direct wave against distance. It needs no coda model. Averaging over pairs in many directions reduces the effect of uneven noise sources.', 'Magrini dan Boschi (2021) membaca atenuasi dari amplitudo gelombang langsung terhadap jarak. Cara ini tidak memerlukan model koda. Perata-rataan pasangan dari banyak arah mengurangi pengaruh sumber noise yang tidak merata.')}</li>
            </ol>
          </div>
          <div class="plate ask">
            <h3>${T('What went wrong? Pick a cause', 'Apa penyebabnya? Pilih satu')}</h3>
            <div class="seg" id="u-s"></div>
            <div class="two" id="u-p" aria-live="polite" style="min-height:120px"></div>
          </div>
        </div>
      </section>
      <section class="band op" style="background:var(--antbg)">
        <div class="in">
          <h2>${T('The Vs model comes first', 'Model Vs didahulukan')}</h2>${P('Every ANAT depth rests on an ANT velocity model from the same data. See how that model is built.', 'Setiap kedalaman pada ANAT bertumpu pada model kecepatan ANT dari data yang sama. Lihat cara model tersebut disusun.')}
          <a class="more" href="#ant">${T('Go to ANT', 'Ke halaman ANT')}</a>
        </div>
      </section>` + sourceList('anat'),
  );

  const PROBLEMS = [
    [
      ['Uneven noise', 'Noise tidak merata'],
      ['Amplitudes are biased by direction.', 'Amplitudo menyimpang menurut arah.'],
      [
        'Compare causal and acausal sides and plot 1/Qc against azimuth.',
        'Bandingkan sisi causal dan acausal, lalu gambarkan 1/Qc terhadap azimut.',
      ],
      'Soergel et al., 2020',
    ],
    [
      ['Short recording', 'Rekaman pendek'],
      [
        'Qc comes out too high, so 1/Qc is too low.',
        'Qc terlalu tinggi, sehingga 1/Qc terlalu rendah.',
      ],
      [
        'Plot Qc against days stacked and record until it is flat.',
        'Gambarkan Qc terhadap jumlah hari dan rekam sampai nilainya datar.',
      ],
      'Soergel et al., 2020',
    ],
    [
      ['Window reaches the noise floor', 'Jendela mencapai noise floor'],
      [
        'The fitted line flattens and Qc is too high.',
        'Garis kecocokan mendatar dan Qc terlalu tinggi.',
      ],
      [
        'End Lw before the energy reaches the background level.',
        'Akhiri Lw sebelum energi mencapai tingkat latar.',
      ],
      'Soergel et al., 2020',
    ],
    [
      ['Window starts too early', 'Jendela terlalu awal'],
      ['The direct wave enters the fit.', 'Gelombang langsung ikut terhitung.'],
      ['Keep only the flat part of the Qc function.', 'Gunakan hanya bagian datar dari fungsi Qc.'],
      'Calvet & Margerin, 2013',
    ],
    [
      ['Choice of α', 'Pilihan α'],
      ['All values shift together.', 'Semua nilai bergeser bersama.'],
      [
        'Repeat with α of 1, 1.5 and 2 and show the change.',
        'Ulangi dengan α 1, 1,5, dan 2 lalu tampilkan perubahannya.',
      ],
      'Soergel et al., 2020',
    ],
    [
      ['Normalisation', 'Normalisasi'],
      ['Relative amplitudes may change.', 'Amplitudo relatif dapat berubah.'],
      [
        'Process some pairs with two methods and compare 1/Qc.',
        'Olah beberapa pasangan dengan dua cara dan bandingkan 1/Qc.',
      ],
      'Zhou et al., 2020',
    ],
    [
      ['Too much damping', 'Damping berlebihan'],
      ['Anomalies look weaker than they are.', 'Anomali tampak lebih lemah dari sebenarnya.'],
      [
        'Choose ε from the L-curve and show results for a smaller and a larger value.',
        'Pilih ε dari L-curve dan tampilkan hasil untuk nilai yang lebih kecil dan lebih besar.',
      ],
      'Cabrera-Pérez et al., 2024',
    ],
    [
      ['Wrong Vs model', 'Model Vs salah'],
      [
        'Real anomalies appear at the wrong depth.',
        'Anomali nyata muncul pada kedalaman yang keliru.',
      ],
      [
        'Use Vs from the same network and test a shifted model.',
        'Gunakan Vs dari jaringan yang sama dan uji model yang digeser.',
      ],
      'Lupi et al., 2025',
    ],
    [
      ['Edge of the network', 'Tepi jaringan'],
      ['Few pairs create false anomalies.', 'Pasangan yang sedikit menimbulkan anomali semu.'],
      [
        'Mark the edges and leave them out of the interpretation.',
        'Tandai bagian tepi dan jangan diinterpretasikan.',
      ],
      'Lupi et al., 2025',
    ],
  ];

  let chosenProblem = 0;

  // the list of problems and the advice for the chosen one
  function drawProblem() {
    $('u-s').innerHTML = PROBLEMS.map(
      ([n], i) =>
        `<button data-v="${i}" aria-pressed="${i === chosenProblem}">${M(richText(...n))}</button>`,
    ).join('');
    const [, a, b, c] = PROBLEMS[chosenProblem];
    $('u-p').innerHTML = `<div>
          <h3>${L('What you see', 'Yang terlihat')}</h3>
          <p>${M(richText(...a))}</p>
        </div>
        <div>
          <h3>${L('What to do', 'Yang perlu dilakukan')}</h3>
          <p>${M(richText(...b))}</p>
          <p class="note">${lang === 'id' ? c.replace('et al.', 'dkk.') : c}</p>
        </div>`;
  }

  $('u-s').onclick = event => {
    const b = event.target.closest('button');
    if (b) {
      chosenProblem = +b.dataset.v;
      drawProblem();
      $('u-s').children[chosenProblem].focus({ preventScroll: true });
    }
  };

  onDraw('anat', drawProblem);
}
