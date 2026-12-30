// Limits to state in a report, the sources and the address for corrections.

{
  addToPage(
    'field',
    `<section class="band poster" id="limits">
        <div class="in">
          <div class="lab">
            <h2>${T('Where to be careful', 'Hal yang perlu diperhatikan')}</h2>
            <ol class="rows">
              <li><b>${TM('Uneven noise', 'Noise tidak merata')}</b>${TM('Travel times survive one-sided noise fairly well. Amplitudes are far more sensitive, as lesson 8 on the home page shows.', 'Waktu tempuh relatif tahan terhadap noise yang datang dari satu sisi. Amplitudo jauh lebih peka, seperti terlihat pada pelajaran 8 di beranda.')}</li>
              <li><b>${TM('One-bit normalisation', 'Normalisasi one-bit')}</b>${TM('The La Palma and Lusi studies used it, citing theory that relative decay is kept when sources are even. Ebeko used a running mean. Zhou et al. (2020) advise against per-trace normalisation for attenuation. Test both.', 'Studi La Palma dan Lusi menggunakannya, dengan dasar teori bahwa peluruhan relatif terjaga jika sumber merata. Studi Ebeko menggunakan rata-rata berjalan. Zhou dkk. (2020) tidak menyarankan normalisasi terpisah pada tiap rekaman untuk pengukuran atenuasi. Sebaiknya keduanya diuji.')}</li>
              <li><b>${TM('Is Qc really intrinsic?', 'Apakah Qc benar intrinsik?')}</b>${TM('Setting Qc equal to Qi relies on late, diffuse coda. Studies support it by showing that 1/Qc has no trend with station distance. It remains an assumption to state openly.', 'Anggapan Qc sama dengan Qi bergantung pada koda akhir yang difusif. Penelitian mendukungnya dengan menunjukkan bahwa 1/Qc tidak berkorelasi dengan jarak antarstasiun. Anggapan ini tetap harus dinyatakan secara terbuka.')}</li>
              <li><b>${TM('Limited depth', 'Kedalaman terbatas')}</b>${TM('Network size limits usable wavelength, and wavelength limits depth. The local ANAT models resolve roughly the top 2 to 4 km. A blank area below that is missing information.', 'Ukuran jaringan membatasi panjang gelombang, dan panjang gelombang membatasi kedalaman. Model ANAT lokal beresolusi baik sampai sekitar 2 sampai 4 km. Area tanpa anomali di bawahnya berarti informasinya tidak tersedia.')}</li>
              <li><b>${TM('More than one explanation', 'Lebih dari satu penyebab')}</b>${TM('At La Palma, high attenuation overlapped with an alteration zone. High 1/Qc is a hypothesis about fluid until resistivity, wells or geology agree.', 'Di La Palma, atenuasi tinggi bertepatan dengan zona alterasi. Nilai 1/Qc tinggi masih berupa hipotesis tentang fluida sampai didukung data resistivitas, sumur, atau geologi.')}</li>
            </ol>
          </div>
        </div>
      </section>`,
  );

  addToPage('field', sourceList('field'));

  addToPage(
    'field',
    `<section class="band">
        <div class="in">
          <div id="contact">
            <h3>${T('Corrections and feedback', 'Koreksi dan masukan')}</h3>
            <p>${TM('Are you an author of a work cited here, or a reader who found a mistake or has a complaint? Please write to', 'Apakah Anda penulis karya yang dikutip di sini, atau pembaca yang menemukan kesalahan atau memiliki keluhan? Silakan kirim email ke')} <a href="mailto:5017231052@student.its.ac.id" style="font-weight:700;overflow-wrap:anywhere">5017231052@student.its.ac.id</a>.</p>
          </div>
        </div>
      </section>`,
  );
}
