// Read Vs and attenuation at once.

{
  addToPage(
    'anat',
    labSection(
      'anat-read',
      ['Read two properties at once', 'Membaca dua sifat bersamaan'],
      P(
        'One number rarely has one meaning. Two independent numbers narrow it down. Lupi et al. (2025) proposed that low Vs with high attenuation points to liquid, and low Vs with low attenuation to gas that has come out of solution.',
        'Satu angka jarang memiliki satu arti. Dua angka yang independen mempersempit kemungkinan. Lupi dkk. (2025) mengusulkan bahwa Vs rendah dengan atenuasi tinggi mengarah ke fase cair, dan Vs rendah dengan atenuasi rendah mengarah ke gas yang terlepas dari larutan.',
      ) +
        P(
          'This is a working idea from a few volcanic areas. Temperature, partial melt, porosity and alteration move the same point. Scattering in heavily fractured rock can also raise attenuation, as proposed for Taipei, while at Tres Vírgenes in Mexico low attenuation was linked to permeable areas (Kremer et al., 2025). Wells, resistivity and geology decide.',
          'Usulan ini berasal dari beberapa wilayah vulkanik dan masih perlu diuji. Temperatur, lelehan sebagian, porositas, dan alterasi juga menggeser titik yang sama. Scattering pada batuan yang sangat terekahkan juga dapat menaikkan atenuasi, seperti yang diusulkan untuk Taipei. Sebaliknya, di Tres Vírgenes, Meksiko, atenuasi rendah dikaitkan dengan area permeabel (Kremer dkk., 2025). Data sumur, resistivitas, dan geologi yang menentukan.',
        ) +
        P('Drag the dot across the four fields.', 'Geser titik ke keempat bidang.', 'try'),
      canvasTag(
        'g1',
        'height:400px',
        'Plane of shear velocity against attenuation with a movable point. Arrow keys move it.',
        'grab',
      ) +
        `<h3 id="g-h" style="margin-top:18px"></h3><p id="g-t" aria-live="polite" style="min-height:6em"></p>`,
      1,
    ),
  );

  let planePoint = [0.24, 0.78];

  const QUADRANTS = [
    {
      a: [0, 0.5],
      n: ['Low Vs, low attenuation', 'Vs rendah, atenuasi rendah'],
      s: ['gas', 'gas'],
      t: [
        'Gas that has come out of solution is the reading at Lusi, where CO₂ and CH₄ are known to rise. The value of this pair comes from few studies so far. Check gas sampling, Vp/Vs and wells.',
        'Di Lusi, zona seperti ini diinterpretasikan sebagai gas yang terlepas dari larutan, karena CO₂ dan CH₄ diketahui naik di sana. Interpretasi ini baru didukung sedikit studi. Periksa data gas, Vp/Vs, dan sumur.',
      ],
    },
    {
      a: [0, 0],
      n: ['Low Vs, high attenuation', 'Vs rendah, atenuasi tinggi'],
      s: ['liquid or alteration', 'cairan atau alterasi'],
      t: [
        'Liquid in open fractures is the target reading at Lusi and Ebeko. On La Palma the same pair coincided with low resistivity and was read as hydrothermal alteration, active or fossil. Check resistivity, lost circulation in wells and hot springs.',
        'Cairan di rekahan terbuka merupakan interpretasi di Lusi dan Ebeko. Di La Palma, pasangan nilai yang sama bertepatan dengan resistivitas rendah dan diinterpretasikan sebagai alterasi hidrotermal, aktif maupun fosil. Periksa resistivitas, hilang sirkulasi di sumur, dan mata air panas.',
      ],
    },
    {
      a: [0.5, 0.5],
      n: ['High Vs, low attenuation', 'Vs tinggi, atenuasi rendah'],
      s: ['solid, competent rock', 'batuan masif'],
      t: [
        'Intact or consolidated rock. The core at 4 to 6 km beneath Ebeko was read as a consolidated magmatic body, although the velocity models disagree there: high Vs from earthquakes, low Vs from noise. It may be hot without holding much moving fluid. Check temperature gradients and gravity.',
        'Batuan utuh atau terkonsolidasi. Inti pada kedalaman 4 sampai 6 km di bawah Ebeko diinterpretasikan sebagai tubuh magmatik terkonsolidasi, meskipun model kecepatannya berbeda: Vs tinggi dari gempa, Vs rendah dari noise. Batuannya dapat panas tanpa banyak fluida yang bergerak. Periksa gradien temperatur dan gravitasi.',
      ],
    },
    {
      a: [0.5, 0],
      n: ['High Vs, high attenuation', 'Vs tinggi, atenuasi tinggi'],
      s: ['few cases so far', 'baru sedikit kasus'],
      t: [
        'Only a few cases so far. The summary table of the Ebeko study pairs the strongest attenuation, right below the craters, with high Vs from noise and reads it as fractured rock filled with gas and steam. Test the measurement first: edge effects, smearing from a neighbour, a wrong Vs model or a coda window that starts too early.',
        'Kasusnya baru sedikit. Tabel ringkasan studi Ebeko memasangkan atenuasi terkuat, tepat di bawah kawah, dengan Vs tinggi dari noise, dan menginterpretasikannya sebagai batuan terekahkan yang berisi gas dan uap. Uji dahulu pengukurannya: efek tepi, pengaruh zona tetangga, model Vs yang salah, atau jendela koda yang terlalu awal.',
      ],
    },
  ];

  // the plane of Vs against 1/Qc with its four readings
  function drawPlane() {
    const [ctx, width, height] = openCanvas('g1');
    const l = 34;
    const b = 34;
    const W = width - l - 6;
    const H = height - b - 8;
    const fi = QUADRANTS.findIndex(
      f =>
        f.a[0] === (planePoint[0] >= 0.5 ? 0.5 : 0) && f.a[1] === (planePoint[1] >= 0.5 ? 0 : 0.5),
    );
    const cs = [
      isDark() ? '#5a4d08' : '#fae98a',
      isDark() ? '#0d4a60' : '#bfe2ee',
      isDark() ? '#33402b' : '#dde3d3',
      isDark() ? '#3a3338' : '#eee6ea',
    ];
    QUADRANTS.forEach((f, i) => {
      ctx.fillStyle = cs[i];
      ctx.globalAlpha = i === fi ? 1 : 0.5;
      ctx.fillRect(l + f.a[0] * W, 8 + f.a[1] * H, W / 2, H / 2);
      ctx.globalAlpha = 1;
      ctx.font = `${i === fi ? 750 : 600} ${width > 480 ? 18 : 14}px Archivo,Helvetica,sans-serif`;
      drawText(
        ctx,
        L(...f.s),
        l + (f.a[0] + 0.25) * W,
        8 + f.a[1] * H + 30,
        theme.ink,
        'center',
        W / 2 - 8,
      );
    });
    ctx.font = '600 14px Archivo,Helvetica,sans-serif';
    drawLine(
      ctx,
      [
        [l, 8],
        [l, 8 + H],
        [l + W, 8 + H],
      ],
      theme.ink,
      2,
    );
    drawText(ctx, 'Vs →', l + W / 2, height - 10, theme.ink, 'center');
    drawText(ctx, L('low', 'rendah'), l, height - 10, theme.ink);
    drawText(ctx, L('high', 'tinggi'), l + W, height - 10, theme.ink, 'right');
    drawVerticalText(ctx, '1/Qc →', 16, 8 + H / 2, theme.ink);
    drawDot(ctx, l + planePoint[0] * W, 8 + (1 - planePoint[1]) * H, 13, theme.anat, theme.bg);
    $('g-h').textContent = L(...QUADRANTS[fi].n);
    setHtml($('g-t'), M(richText(...QUADRANTS[fi].t)));
  }

  drag('g1', {
    move(x, y, width, height) {
      planePoint = [
        clamp((x - 34) / (width - 40), 0.02, 0.98),
        clamp(1 - (y - 8) / (height - 42), 0.02, 0.98),
      ];
      drawPlane();
    },
    key(a, b) {
      planePoint = [
        clamp(planePoint[0] + a * 0.06, 0.02, 0.98),
        clamp(planePoint[1] - b * 0.06, 0.02, 0.98),
      ];
      drawPlane();
    },
  });

  onDraw('anat', drawPlane);
}
