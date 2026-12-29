// Paint the ground, then try to find it.

{
  addToPage(
    'ant',
    labSection(
      'ant-map',
      ['Paint the ground, then try to find it', 'Lukis bawah permukaan, lalu coba temukan kembali'],
      P(
        'Each pair gives one average along its path. The map is the slowness field that explains all averages at once:',
        'Setiap pasangan memberikan satu nilai rata-rata sepanjang lintasannya. Peta kecepatan adalah medan yang menjelaskan semua rata-rata tersebut. Secara matematis, waktu tempuhnya dinyatakan sebagai berikut',
      ) +
        equation(
          [
            't_{ij}(T)=\\int_i^{\\,j}\\frac{ds}{U(x,y,T)}',
            '\\min_{m}\\;\\|d-Gm\\|^2+\\varepsilon^2\\,\\|Lm\\|^2',
          ],
          [
            ['t_{ij}', 'travel time between stations i and j'],
            ['U', 'wave speed at each place'],
            ['m', 'the map we look for'],
            ['d', 'the measurements'],
            ['G', 'how each measurement samples the map'],
            ['Lm', 'roughness of the map'],
          ],
          'm-tomo',
        ) +
        P(
          'Many maps fit the same data, so the inversion also asks for a smooth map. ε sets how strongly. The L-curve plots misfit against roughness for a range of ε. Its corner is a sensible choice: beyond it, smoothing costs more fit than it gains.',
          'dengan i dan j adalah kedua stasiun, U adalah kecepatan grup, d adalah data, G adalah matriks lintasan, m adalah peta, dan ε adalah bobot smoothing. Banyak peta dapat menjelaskan data yang sama, sehingga inversi juga meminta peta yang halus. L-curve menggambarkan misfit terhadap kekasaran model untuk berbagai nilai ε. Sudut kurva merupakan pilihan yang wajar.',
        ) +
        P(
          'Studies in Lombok and Hululais traced bent rays with the fast marching method. Central Java and Jakarta used transdimensional inversion, where the data also decide how many cells the map needs.',
          'Studi di Lombok dan Hululais menghitung lintasan melengkung dengan metode fast marching. Jawa Tengah dan Jakarta menggunakan inversi transdimensional, yaitu data ikut menentukan jumlah sel yang diperlukan peta.',
        ) +
        P(
          'Paint a slow or fast body on the first map. Make it smaller and smaller until ANT loses it.',
          'Lukis tubuh lambat atau cepat pada peta pertama. Perkecil terus ukurannya sampai ANT tidak dapat menemukannya.',
          'try',
        ),
      `<div id="ant-paint"></div>`,
      1,
    ),
  );

  onDraw('ant', paintLab('ant-paint', 'ray'));
}
