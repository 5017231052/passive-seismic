// Paint attenuation, then try to find it.

{
  addToPage(
    'anat',
    labSection(
      'anat-map',
      ['Paint attenuation, then try to find it', 'Lukis atenuasi, lalu coba temukan kembali'],
      P(
        'All pairs together form a linear system. Each row of G is one normalised kernel, and the answer is a damped least-squares solution:',
        'Seluruh pasangan membentuk sistem persamaan linear. Setiap baris G adalah satu kernel ternormalisasi, dan jawabannya diperoleh melalui damped least squares. Secara matematis, solusinya dinyatakan sebagai berikut',
      ) +
        equation(
          ['m=\\left(G^{\\mathsf T}G+\\varepsilon^2 I\\right)^{-1}G^{\\mathsf T}d'],
          [
            ['m', 'the map we look for'],
            ['d', 'the measurements'],
            ['G', 'how each measurement samples the map'],
            ['\\varepsilon', 'strength of the damping'],
            ['I', 'the identity matrix'],
          ],
          'm-inv',
        ) +
        P(
          'Because the clouds overlap, close features blend. In published tests, an 11 km checkerboard came back across all of La Palma. At Lusi, cells of 3 to 10 km came back in the northeast, while fewer stations in the south blurred them. At Ebeko, 4 to 5 km cells came back everywhere and 3 km cells only in the north. Strong damping also makes anomalies look weaker than they are, so treat absolute values with care. A checkerboard is also an easy test. It assumes sharp, equal blocks and data without noise, so a good result can still mislead (Shearer, 2019).',
          'dengan m adalah peta 1/Qc, G adalah matriks kernel, d adalah data setiap pasangan, dan ε adalah bobot damping. Karena area kernel saling tumpang tindih, struktur yang berdekatan akan menyatu. Pada uji yang telah diterbitkan, checkerboard 11 km kembali di seluruh La Palma. Di Lusi, kotak 3 sampai 10 km kembali di timur laut, sedangkan stasiun yang lebih sedikit di selatan membuatnya kabur. Di Ebeko, kotak 4 sampai 5 km kembali di seluruh area dan kotak 3 km hanya di bagian utara. Damping yang kuat juga membuat anomali tampak lebih lemah, sehingga nilai absolutnya perlu dibaca dengan hati-hati. Checkerboard juga termasuk uji yang mudah. Uji ini menganggap kotaknya tegas dan seragam serta datanya bebas noise, sehingga hasil yang baik masih dapat menyesatkan (Shearer, 2019).',
        ) +
        P(
          'Paint the same shape here and on the ANT page. Which method keeps the edges?',
          'Lukis bentuk yang sama di sini dan di halaman ANT. Metode mana yang mempertahankan batasnya?',
          'try',
        ),
      `<div id="anat-paint"></div>` +
        P(
          'This lab uses a smoothness term beside the damping, so that the pattern is easier to read.',
          'Lab ini menggunakan bobot smoothing di samping damping agar polanya lebih mudah dibaca.',
          'note',
        ),
      1,
    ),
  );

  onDraw('anat', paintLab('anat-paint', 'kernel'));
}
