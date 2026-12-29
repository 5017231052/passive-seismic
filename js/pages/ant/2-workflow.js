// The steps of the method and the workflow chart, black on white.

{
  addToPage(
    'ant',
    `<section class="band" id="ant-steps">
        <div class="in">
          <h2>${T('From raw noise to a virtual earthquake', 'Dari noise mentah menjadi gempa virtual')}</h2>
          <ol class="st">
            <li><b>${TM('Clean each record', 'Persiapan rekaman')}</b>${TM('Remove the instrument response, trend and mean. Filter to the band of interest and drop windows that contain earthquakes.', 'Hilangkan respons instrumen, tren, dan nilai rata-rata. Saring pada pita frekuensi target dan buang jendela yang berisi gempa.')}</li>
            <li><b>${TM('Balance it', 'Penyeimbangan')}</b>${TM('Temporal normalisation stops loud moments from dominating. Spectral whitening does the same for loud frequencies.', 'Temporal normalization mencegah getaran sesaat yang kuat mendominasi. Spectral whitening melakukan hal yang sama untuk frekuensi yang kuat.')}</li>
            <li><b>${TM('Correlate and stack', 'Korelasi dan stacking')}</b>${TM('Slide one record past the other and add up the products. Repeat for weeks or months and sum.', 'Geser satu rekaman terhadap rekaman lain dan jumlahkan hasil kalinya. Ulangi selama berminggu-minggu atau berbulan-bulan, lalu jumlahkan.')}</li>
            <li><b>${TM('Read the EGF', 'Membaca EGF')}</b>${TM("The result is the Empirical Green's Function (EGF). Its direct Rayleigh wave feeds ANT. Its long fading tail, the coda, feeds ANAT.", "Hasilnya adalah Empirical Green's Function (EGF). Gelombang Rayleigh langsungnya digunakan untuk ANT, sedangkan ekornya yang meluruh, yaitu koda, digunakan untuk ANAT.")}</li>
          </ol>
          <div class="scroll chart">
            <svg id="flow" viewBox="0 0 760 640" role="img" aria-label="${translate('Flowchart: shared processing gives the EGF, ANT gives a 3-D Vs model, ANAT uses it to give a 3-D attenuation model, both go through resolution tests to joint interpretation')}"></svg>
          </div>
        </div>
      </section>`,
  );

  // rows of boxes: shared processing, ANT, ANAT, interpretation
  function drawWorkflow() {
    const cx = [70, 200, 330, 460];
    const cy = [118, 268, 418, 568];

    const o = [];
    const t = (x, y, s) => {
      const a = s.split('|');
      return a
        .map(
          (q, i) =>
            `<text x="${x}" y="${y + 5 + (i - (a.length - 1) / 2) * 15}" text-anchor="middle" stroke="none" fill="#000">${q}</text>`,
        )
        .join('');
    };
    const box = (c, r, s) =>
      `<rect x="${cx[c] - 42}" y="${cy[r] - 42}" width="84" height="84" fill="#fff"/>` +
      t(cx[c], cy[r], s);
    const par = (c, r, s) =>
      `<path d="M${cx[c] - 36} ${cy[r] - 32}H${cx[c] + 54}L${cx[c] + 36} ${cy[r] + 32}H${cx[c] - 54}Z" fill="#fff"/>` +
      t(cx[c], cy[r], s);
    const el = (x, y, s) =>
      `<ellipse cx="${x}" cy="${y}" rx="44" ry="20" fill="#fff"/>` + t(x, y, s);
    const ar = d => `<path d="${d}" fill="none" marker-end="url(#ah)"/>`;
    const E = (c, r, p) => cx[c] + (p ? 45 : 42);
    const st = [
      L('Shared|processing', 'Pengolahan|bersama'),
      'ANT',
      'ANAT',
      L('Resolution and|interpretation', 'Resolusi dan|interpretasi'),
    ];
    st.forEach((s, r) =>
      o.push(
        `<rect x="8" y="${cy[r] - 56}" width="532" height="112" fill="none" stroke-dasharray="3 4"/><g font-weight="700" font-size="15">${t(652, cy[r], s)}</g>`,
      ),
    );
    o.push(
      ar(`M70 42V${cy[0] - 32}`),
      el(70, 22, L('Start', 'Mulai')),
      par(0, 0, L('Continuous|noise', 'Noise|kontinu')),
      box(1, 0, L('Pre-|processing', 'Pra-|pengolahan')),
      box(2, 0, L('Correlate|and stack', 'Korelasi|dan|stacking')),
      par(3, 0, 'EGF'),
      box(0, 1, L('FTAN|dispersion', 'Dispersi|FTAN')),
      box(1, 1, L('Group|velocity|maps', 'Peta|kecepatan|grup')),
      box(2, 1, L('Vs depth|inversion', 'Inversi|kedalaman|Vs')),
      par(3, 1, L('3-D Vs', 'Vs 3D')),
      box(0, 2, L('Coda|Qc', 'Qc|koda')),
      box(1, 2, L('1/Qc maps|(kernel)', 'Peta 1/Qc|(kernel)')),
      box(2, 2, L('Depth|inversion', 'Inversi|kedalaman')),
      par(3, 2, L('3-D 1/Qc', '1/Qc 3D')),
      box(3, 3, L('Resolution|tests', 'Uji|resolusi')),
      box(2, 3, L('Joint|reading', 'Interpretasi|gabungan')),
      el(cx[1], cy[3], L('End', 'Selesai')),
    );
    for (let r = 0; r < 3; r++) {
      o.push(
        ar(`M${E(0, r, !r)} ${cy[r]}H${E(1, r) - 84}`),
        ar(`M${E(1, r)} ${cy[r]}H${E(2, r) - 84}`),
        ar(`M${E(2, r)} ${cy[r]}H${cx[3] - 45}`),
      );
    }
    o.push(
      ar(`M460 ${cy[0] + 32}V193H70V${cy[1] - 42}`),
      ar(`M70 193H-8V${cy[2]}H28`),
      ar(`M460 ${cy[1] + 32}V343H330V${cy[2] - 42}`),
      ar(`M460 ${cy[2] + 32}V${cy[3] - 42}`),
      ar(`M505 ${cy[1]}H560V${cy[3]}H502`),
      ar(`M418 ${cy[3]}H372`),
      ar(`M288 ${cy[3]}H244`),
    );
    $('flow').innerHTML =
      `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#000"/></marker></defs><g transform="translate(24 0)" stroke="#000" stroke-width="1.5" font-family="Helvetica,Arial,sans-serif" font-size="13">${o.join('')}</g>`;
  }

  onDraw('ant', drawWorkflow);
}
