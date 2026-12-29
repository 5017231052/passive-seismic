// The frame around every page: header with menu, one empty <main> per page, footer. The files in js/pages fill the mains.

document.write(`<header class="top">
    <div class="bar">
      <a class="brand" href="#home"><svg viewBox="0 0 34 26" aria-hidden="true"><path d="M1 13h5l3-8 4 18 4-21 4 19 3-8h9" fill="none" stroke="#f6d51f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg><span>${T('Passive seismic', 'Seismik pasif')}</span></a>
      <ul class="menu">
        <li><button aria-expanded="false">${T('Basics', 'Dasar')}</button>
          <div class="drop">
            <div class="in cb">
              <a class="tile" style="background:var(--basicsbg)" href="#basics"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M2 46C22 6 42 6 62 46S102 86 122 46S162 6 182 46S222 86 242 46S282 6 298 40" fill="none" stroke="#fff" stroke-width="5"/><path d="M62 46h120" stroke="#ffffff90" stroke-width="2" stroke-dasharray="6 6"/><circle cx="62" cy="46" r="7" fill="#f6d51f"/><circle cx="182" cy="46" r="7" fill="#f6d51f"/></svg><b>${T('Basics in detail', 'Dasar secara rinci')}</b>${T('The eight lessons again, with the equations, the limits and a full lab for each.', 'Kedelapan pelajaran dibahas lagi, lengkap dengan persamaan, batasan, dan lab untuk masing-masing.')}</a>
              <div class="labs">
                <h3>${T('Lessons and labs', 'Pelajaran dan lab')}</h3>
                <a href="#b-locate"><b>${T('1. Locate an earthquake', '1. Menentukan lokasi gempa')}</b></a>
                <a href="#b-wave"><b>${T('2. What sets the speed', '2. Penentu kecepatan gelombang')}</b></a>
                <a href="#b-types"><b>${T('3. Surface waves at depth', '3. Gelombang permukaan di kedalaman')}</b></a>
                <a href="#b-sensor"><b>${T('4. What a sensor misses', '4. Batas kemampuan sensor')}</b></a>
                <a href="#b-earth"><b>${T('5. Rays inside the Earth', '5. Lintasan gelombang di dalam Bumi')}</b></a>
                <a href="#b-rock"><b>${T('6. How a wave fades', '6. Peluruhan gelombang')}</b></a>
                <a href="#b-noise"><b>${T('7. The noise spectrum', '7. Spektrum noise')}</b></a>
                <a href="#b-virtual"><b>${T('8. From noise to signal', '8. Dari noise menjadi sinyal')}</b></a>
              </div>
              <div>
                <a href="#home"><b>${T('Short version', 'Versi singkat')}</b>${T('Eight quick lessons on the home page', 'Delapan pelajaran singkat di beranda')}</a>
                <a href="#terms"><b>${T('Terms', 'Istilah')}</b>${T('The words used on this site', 'Kata-kata yang digunakan di situs ini')}</a>
              </div>
            </div>
          </div>
        </li>
        <li><button aria-expanded="false">${T('Methods', 'Metode')}</button>
          <div class="drop">
            <div class="in cm">
              <div>
                <a class="tile" style="background:var(--antbg)" href="#ant"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M20 70L90 20L170 62L270 26M20 70L170 62M90 20L270 26M20 70L270 26" stroke="#ffffff90" stroke-width="2" fill="none"/><path d="M12 63h16l-8 14zM82 13h16l-8 14zM162 55h16l-8 14zM262 19h16l-8 14z" fill="#f6d51f"/></svg><b>ANT</b>${T('How fast does the wave travel? The full workflow, from raw noise to a velocity model.', 'Seberapa cepat gelombang merambat? Alur lengkap dari noise mentah sampai model kecepatan.')}</a>
                <div class="labs">
                  <h3>${T('Labs', 'Lab')}</h3>
                  <a href="#ant-prepare"><b>${T('Tame an earthquake', 'Redam gempa')}</b></a>
                  <a href="#ant-correlate"><b>${T('Slide two records', 'Geser dua rekaman')}</b></a>
                  <a href="#ant-directions"><b>${T('Silence the noise', 'Matikan arah noise')}</b></a>
                  <a href="#ant-stack"><b>${T('Stack and SNR', 'Stacking dan SNR')}</b></a>
                  <a href="#ant-ftan"><b>${T('Pick a dispersion curve', 'Pilih kurva dispersi')}</b></a>
                  <a href="#ant-map"><b>${T('Paint a hidden map', 'Lukis peta tersembunyi')}</b></a>
                  <a href="#ant-depth"><b>${T('Build a Vs profile', 'Susun profil Vs')}</b></a>
                  <a href="#ant-plan"><b>${T('Plan an array', 'Rancang jaringan')}</b></a>
                </div>
              </div>
              <div>
                <a class="tile" style="background:var(--anatbg)" href="#anat"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 50C18 0 30 0 38 50S58 100 68 50S86 10 96 50S114 84 124 50S142 24 152 50S168 70 178 50S194 36 204 50S218 58 228 50H290" stroke="#fff" stroke-width="4" fill="none"/></svg><b>ANAT</b>${T('How quickly does it fade? Coda, Qc and what fluids do to a wave.', 'Seberapa cepat gelombang meluruh? Koda, Qc, dan pengaruh fluida.')}</a>
                <div class="labs">
                  <h3>${T('Labs', 'Lab')}</h3>
                  <a href="#anat"><b>${T('Fire into the rock', 'Tembakkan energi')}</b></a>
                  <a href="#anat-quality"><b>${T('Ring the rock', 'Bunyikan batuan')}</b></a>
                  <a href="#anat-fluid"><b>${T('Squeeze a crack', 'Tekan rekahan')}</b></a>
                  <a href="#anat-coda"><b>${T('Solve a mystery rock', 'Tebak Qc batuan')}</b></a>
                  <a href="#anat-checks"><b>${T('Spot the bad dataset', 'Temukan data bermasalah')}</b></a>
                  <a href="#anat-kernel"><b>${T('Shine the kernel torch', 'Senter kernel')}</b></a>
                  <a href="#anat-map"><b>${T('Paint attenuation', 'Lukis atenuasi')}</b></a>
                  <a href="#anat-depth"><b>${T('Draw a depth profile', 'Gambar profil kedalaman')}</b></a>
                </div>
              </div>
              <div>
                <a href="#methods"><b>${T('Choose a method', 'Memilih metode')}</b>${T('Start from your question about the ground', 'Mulai dari pertanyaan tentang bawah permukaan')}</a>
                <h3>${T('Coming soon', 'Segera hadir')}</h3>
                <div class="soon"><b>MEQ</b>${T('Locating microearthquakes', 'Penentuan lokasi gempa mikro')}</div>
                <div class="soon"><b>HVSR</b>${T('Soft soil from a single station', 'Lapisan lunak dari satu stasiun')}</div>
              </div>
            </div>
          </div>
        </li>
        <li><button aria-expanded="false">${T('The Math', 'Matematika')}</button>
          <div class="drop">
            <div class="in cb">
              <a class="tile" style="background:var(--mathbg)" href="#math"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4"><path d="M8 26h30M23 6v14M10 34l26 0M12 40q10 14 22 0"/><path d="M96 70C116 30 136 30 156 70S196 110 216 70S256 30 292 60" stroke-width="5"/></g><path d="M44 22C90 22 100 34 126 40" fill="none" stroke="#f6d51f" stroke-width="3"/><circle cx="126" cy="40" r="7" fill="#f6d51f"/></svg><b>${T('The Math', 'Matematika')}</b>${T('Every equation of this site, wired to the real thing it describes and derived step by step.', 'Setiap persamaan di situs ini, dihubungkan ke benda nyata yang digambarkannya dan diturunkan langkah demi langkah.')}</a>
              <div class="labs">${[
                ['m-time', '1. When does the wave arrive?', '1. Kapan gelombang tiba?'],
                ['m-wave', '2. How long is a wave?', '2. Berapa panjang sebuah gelombang?'],
                [
                  'm-speed',
                  '3. Why is one rock faster than another?',
                  '3. Mengapa kecepatan tiap batuan berbeda?',
                ],
                [
                  'm-sensor',
                  '4. How much does a sensor hear?',
                  '4. Seberapa banyak yang didengar sensor?',
                ],
                [
                  'm-ray',
                  '5. What stays the same along a ray?',
                  '5. Apa yang tetap di sepanjang lintasan?',
                ],
                ['m-loss', '6. Why does a wave fade?', '6. Mengapa gelombang meluruh?'],
                [
                  'm-delay',
                  '7. Which noise builds the signal?',
                  '7. Noise mana yang membentuk sinyal?',
                ],
                [
                  'm-clean',
                  '8. How do you calm an earthquake?',
                  '8. Bagaimana cara meredam gempa?',
                ],
                [
                  'm-corr',
                  '9. How do two records find each other?',
                  '9. Bagaimana dua rekaman saling menemukan?',
                ],
                [
                  'm-fold',
                  '10. When is a signal good enough?',
                  '10. Kapan sinyal sudah cukup baik?',
                ],
                [
                  'm-ftan',
                  '11. How do you time one period?',
                  '11. Bagaimana mengukur waktu satu periode?',
                ],
                [
                  'm-tomo',
                  '12. What does a path add up?',
                  '12. Apa yang dijumlahkan sebuah lintasan?',
                ],
                [
                  'm-inv',
                  '13. How do you run the sum backwards?',
                  '13. Bagaimana cara membalik penjumlahan itu?',
                ],
                [
                  'm-coda',
                  '14. How does an echo give a number?',
                  '14. Bagaimana gema menghasilkan angka?',
                ],
                [
                  'm-avg',
                  '15. What does a single measurement see?',
                  '15. Apa yang dilihat satu pengukuran?',
                ],
              ]
                .map(([h, e, i]) => `<a href="#${h}"><b>${T(e, i)}</b></a>`)
                .join('')}</div>
              <div>
                <a href="#math-symbols"><b>${T('All symbols', 'Semua simbol')}</b>${T('Tap one to jump to the scene where it lives.', 'Ketuk salah satu untuk menuju gambar tempat simbol itu berada.')}</a>
              </div>
            </div>
          </div>
        </li>
        <li><button aria-expanded="false">${T('Field studies', 'Studi lapangan')}</button>
          <div class="drop">
            <div class="in c3">
              <a href="#cases"><b>${T('Twelve published studies', 'Dua belas studi terbitan')}</b>${T('Nine of them in Indonesia, with data, period band and result', 'Sembilan di antaranya di Indonesia, lengkap dengan data, pita periode, dan hasil')}</a>
              <a href="#read"><b>${T('Read Vs and 1/Qc together', 'Membaca Vs dan 1/Qc bersama')}</b>${T('Walk through a volcanic geothermal section', 'Telusuri penampang sistem panas bumi vulkanik')}</a>
              <a href="#limits"><b>${T('Where to be careful', 'Hal yang perlu diperhatikan')}</b>${T('Five limits to state in every report', 'Lima batasan yang perlu ditulis dalam laporan')}</a>
            </div>
          </div>
        </li>
      </ul>
      <details class="lang"><summary aria-label="${translate('Choose a language')}">${lang.toUpperCase()}</summary>
        <div>${Object.entries(LANGUAGES)
          .map(
            ([k, n]) =>
              `<a href="../${k}/" lang="${k}" hreflang="${k}"${k === lang ? ' aria-current="page"' : ''}>${n}</a>`,
          )
          .join('')}</div>
      </details>
      <button class="burger" id="burger" aria-expanded="false" aria-label="${translate('Menu')}"><i></i></button>
    </div>
  </header>
  <div id="curtain" aria-hidden="true"></div>
  ${['home', 'field', 'basics', 'math', 'ant', 'anat'].map(p => `<main id="p-${p}" tabindex="-1"></main>`).join('\n')}
  <footer class="band">
    <div class="in">
      <div><b>${T('Pages', 'Halaman')}</b>
        <a href="#home">${T('Home', 'Beranda')}</a>
        <a href="#basics">${T('Basics', 'Dasar')}</a>
        <a href="#ant">ANT</a>
        <a href="#anat">ANAT</a>
        <a href="#math">${T('The Math', 'Matematika')}</a>
        <a href="#field">${T('Field studies', 'Studi lapangan')}</a>
      </div>
      <div><b>${T('Reference', 'Rujukan')}</b>
        <a href="#cases">${T('Field studies', 'Studi lapangan')}</a>
        <a href="#limits">${T('Limits', 'Batasan')}</a>
        <a href="#terms">${T('Terms', 'Istilah')}</a>
      </div>
      <div><b>${T('Feedback', 'Masukan')}</b>
        <a href="#contact">${T('Report a mistake or suggest a topic', 'Laporkan kesalahan atau usulkan topik')}</a>
      </div>
      <div><b>${T('About the data', 'Tentang data')}</b>${T('Every simulation is synthetic and runs in your browser. No page shows real field data.', 'Seluruh simulasi bersifat sintetis dan dihitung di browser. Tidak ada halaman yang menampilkan data lapangan.')}</div>
    </div>
  </footer>`);
