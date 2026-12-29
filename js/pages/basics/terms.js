// End of the Basics page: the way on, the glossary and the sources.

{
  addToPage(
    'basics',
    `<section class="band" id="b-next">
        <div class="in lab">
          <div>
            <h2>${T('Ready for the methods', 'Siap untuk metodenya')}</h2>${P('ANT turns those travel times into a map of speed. ANAT reads the fading tail of the same signal.', 'ANT mengubah waktu tempuh itu menjadi peta kecepatan. ANAT membaca ekor sinyal yang sama saat meluruh.')}
          </div>
          <div class="seg">
            <a class="more" href="#ant">${T('Continue to ANT', 'Lanjut ke ANT')}</a>
            <a class="more" href="#anat">${T('Continue to ANAT', 'Lanjut ke ANAT')}</a>
          </div>
        </div>
      </section>
      <section class="band" id="terms">
        <div class="in">
          <h2>${T('Terms', 'Istilah')}</h2>
          <dl id="gl"></dl>
        </div>
      </section>` + sourceList('basics'),
  );

  const GLOSSARY = [
    [
      'Ambient noise',
      [
        'Continuous ground vibration with no single source.',
        'Getaran tanah yang terus-menerus tanpa satu sumber tertentu.',
      ],
    ],
    [
      'EGF',
      [
        "Empirical Green's Function. The response between two stations, recovered from noise.",
        "Empirical Green's Function. Respons medium di antara dua stasiun yang diperoleh dari noise.",
      ],
    ],
    [
      'Coda',
      [
        'The fading tail of a seismogram, made of scattered waves.',
        'Ekor seismogram yang meluruh, tersusun dari gelombang terhambur.',
      ],
    ],
    [
      'Vs',
      [
        'Shear-wave velocity. Drops in soft, fractured or fluid-bearing rock.',
        'Kecepatan gelombang geser. Nilainya turun pada batuan lunak, berekahan, atau berisi fluida.',
      ],
    ],
    [
      'Q, 1/Q',
      [
        'Quality factor and its inverse. High 1/Q means strong attenuation.',
        'Faktor kualitas dan kebalikannya. Nilai 1/Q tinggi berarti atenuasi kuat.',
      ],
    ],
    [
      'Qc, Qi',
      [
        'Q measured from coda, and Q from intrinsic loss alone.',
        'Q yang diukur dari koda, dan Q dari kehilangan intrinsik saja.',
      ],
    ],
    [
      'Dispersion',
      [
        'Wave speed that changes with period.',
        'Kecepatan gelombang yang berubah terhadap periode.',
      ],
      'Dispersi',
    ],
    [
      'Kernel',
      [
        'A weight that shows how much each place affects a measurement.',
        'Bobot yang menunjukkan besar pengaruh setiap lokasi terhadap suatu pengukuran.',
      ],
    ],
    [
      'Clay cap',
      [
        'Altered, low-permeability rock above a reservoir.',
        'Batuan teralterasi berpermeabilitas rendah di atas reservoir.',
      ],
    ],
    [
      'Checkerboard',
      [
        'A test pattern used to see which structures the data can recover.',
        'Pola uji untuk mengetahui struktur yang dapat dikembalikan oleh data.',
      ],
    ],
  ];

  $('gl').innerHTML = GLOSSARY.map(
    ([t, d, i]) => `<div><dt>${M(L(t, i || t))}</dt><dd>${M(richText(...d))}</dd></div>`,
  ).join('');
}
