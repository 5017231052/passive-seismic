// The page itself. T(English, Indonesian) prints one language; the other languages come from js/i18n.
document.write(`<header class="top"><div class="bar">
<a class="brand" href="#home"><svg viewBox="0 0 34 26" aria-hidden="true"><path d="M1 13h5l3-8 4 18 4-21 4 19 3-8h9" fill="none" stroke="#f6d51f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg><span>${T("Passive seismic","Seismik pasif")}</span></a>
<ul class="menu">
<li><button aria-expanded="false">${T("Basics","Dasar")}</button><div class="drop"><div class="in cb">
<a class="tile" style="background:var(--basicsbg)" href="#basics"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M2 46C22 6 42 6 62 46S102 86 122 46S162 6 182 46S222 86 242 46S282 6 298 40" fill="none" stroke="#fff" stroke-width="5"/><path d="M62 46h120" stroke="#ffffff90" stroke-width="2" stroke-dasharray="6 6"/><circle cx="62" cy="46" r="7" fill="#f6d51f"/><circle cx="182" cy="46" r="7" fill="#f6d51f"/></svg><b>${T("Basics in detail","Dasar secara rinci")}</b>${T("The eight lessons again, with the equations, the limits and a full lab for each.","Kedelapan pelajaran dibahas lagi, lengkap dengan persamaan, batasan, dan lab untuk masing-masing.")}</a>
<div class="labs"><h3>${T("Lessons and labs","Pelajaran dan lab")}</h3><a href="#b-locate"><b>${T("1. Locate an earthquake","1. Menentukan lokasi gempa")}</b></a><a href="#b-wave"><b>${T("2. What sets the speed","2. Penentu kecepatan gelombang")}</b></a><a href="#b-types"><b>${T("3. Surface waves at depth","3. Gelombang permukaan di kedalaman")}</b></a><a href="#b-sensor"><b>${T("4. What a sensor misses","4. Batas kemampuan sensor")}</b></a><a href="#b-earth"><b>${T("5. Rays inside the Earth","5. Lintasan gelombang di dalam Bumi")}</b></a><a href="#b-rock"><b>${T("6. How a wave fades","6. Peluruhan gelombang")}</b></a><a href="#b-noise"><b>${T("7. The noise spectrum","7. Spektrum noise")}</b></a><a href="#b-virtual"><b>${T("8. From noise to signal","8. Dari noise menjadi sinyal")}</b></a></div>
<div><a href="#home"><b>${T("Short version","Versi singkat")}</b>${T("Eight quick lessons on the home page","Delapan pelajaran singkat di beranda")}</a><a href="#terms"><b>${T("Terms","Istilah")}</b>${T("The words used on this site","Kata-kata yang digunakan di situs ini")}</a></div>
</div></div></li>
<li><button aria-expanded="false">${T("Methods","Metode")}</button><div class="drop"><div class="in cm">
<div><a class="tile" style="background:var(--antbg)" href="#ant"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M20 70L90 20L170 62L270 26M20 70L170 62M90 20L270 26M20 70L270 26" stroke="#ffffff90" stroke-width="2" fill="none"/><path d="M12 63h16l-8 14zM82 13h16l-8 14zM162 55h16l-8 14zM262 19h16l-8 14z" fill="#f6d51f"/></svg><b>ANT</b>${T("How fast does the wave travel? The full workflow, from raw noise to a velocity model.","Seberapa cepat gelombang merambat? Alur lengkap dari noise mentah sampai model kecepatan.")}</a><div class="labs"><h3>${T("Labs","Lab")}</h3><a href="#ant-prepare"><b>${T("Tame an earthquake","Redam gempa")}</b></a><a href="#ant-correlate"><b>${T("Slide two records","Geser dua rekaman")}</b></a><a href="#ant-directions"><b>${T("Silence the noise","Matikan arah noise")}</b></a><a href="#ant-stack"><b>${T("Stack and SNR","Stacking dan SNR")}</b></a><a href="#ant-ftan"><b>${T("Pick a dispersion curve","Pilih kurva dispersi")}</b></a><a href="#ant-map"><b>${T("Paint a hidden map","Lukis peta tersembunyi")}</b></a><a href="#ant-depth"><b>${T("Build a Vs profile","Susun profil Vs")}</b></a><a href="#ant-plan"><b>${T("Plan an array","Rancang jaringan")}</b></a></div></div>
<div><a class="tile" style="background:var(--anatbg)" href="#anat"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 50C18 0 30 0 38 50S58 100 68 50S86 10 96 50S114 84 124 50S142 24 152 50S168 70 178 50S194 36 204 50S218 58 228 50H290" stroke="#fff" stroke-width="4" fill="none"/></svg><b>ANAT</b>${T("How quickly does it fade? Coda, Qc and what fluids do to a wave.","Seberapa cepat gelombang meluruh? Koda, Qc, dan pengaruh fluida.")}</a><div class="labs"><h3>${T("Labs","Lab")}</h3><a href="#anat"><b>${T("Fire into the rock","Tembakkan energi")}</b></a><a href="#anat-quality"><b>${T("Ring the rock","Bunyikan batuan")}</b></a><a href="#anat-fluid"><b>${T("Squeeze a crack","Tekan rekahan")}</b></a><a href="#anat-coda"><b>${T("Solve a mystery rock","Tebak Qc batuan")}</b></a><a href="#anat-checks"><b>${T("Spot the bad dataset","Temukan data bermasalah")}</b></a><a href="#anat-kernel"><b>${T("Shine the kernel torch","Senter kernel")}</b></a><a href="#anat-map"><b>${T("Paint attenuation","Lukis atenuasi")}</b></a><a href="#anat-depth"><b>${T("Draw a depth profile","Gambar profil kedalaman")}</b></a></div></div>
<div><a href="#methods"><b>${T("Choose a method","Memilih metode")}</b>${T("Start from your question about the ground","Mulai dari pertanyaan tentang bawah permukaan")}</a><h3>${T("Coming soon","Segera hadir")}</h3><div class="soon"><b>MEQ</b>${T("Locating microearthquakes","Penentuan lokasi gempa mikro")}</div><div class="soon"><b>HVSR</b>${T("Soft soil from a single station","Lapisan lunak dari satu stasiun")}</div></div>
</div></div></li>
<li><button aria-expanded="false">${T("The Math","Matematika")}</button><div class="drop"><div class="in cb">
<a class="tile" style="background:var(--mathbg)" href="#math"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4"><path d="M8 26h30M23 6v14M10 34l26 0M12 40q10 14 22 0"/><path d="M96 70C116 30 136 30 156 70S196 110 216 70S256 30 292 60" stroke-width="5"/></g><path d="M44 22C90 22 100 34 126 40" fill="none" stroke="#f6d51f" stroke-width="3"/><circle cx="126" cy="40" r="7" fill="#f6d51f"/></svg><b>${T("The Math","Matematika")}</b>${T("Every equation of this site, wired to the real thing it describes and derived step by step.","Setiap persamaan di situs ini, dihubungkan ke benda nyata yang digambarkannya dan diturunkan langkah demi langkah.")}</a>
<div class="labs">${[["m-time","1. When does the wave arrive?","1. Kapan gelombang tiba?"],["m-wave","2. How long is a wave?","2. Berapa panjang sebuah gelombang?"],["m-speed","3. Why is one rock faster than another?","3. Mengapa kecepatan tiap batuan berbeda?"],["m-sensor","4. How much does a sensor hear?","4. Seberapa banyak yang didengar sensor?"],["m-ray","5. What stays the same along a ray?","5. Apa yang tetap di sepanjang lintasan?"],["m-loss","6. Why does a wave fade?","6. Mengapa gelombang meluruh?"],["m-delay","7. Which noise builds the signal?","7. Noise mana yang membentuk sinyal?"],["m-clean","8. How do you calm an earthquake?","8. Bagaimana cara meredam gempa?"],["m-corr","9. How do two records find each other?","9. Bagaimana dua rekaman saling menemukan?"],["m-fold","10. When is a signal good enough?","10. Kapan sinyal sudah cukup baik?"],["m-ftan","11. How do you time one period?","11. Bagaimana mengukur waktu satu periode?"],["m-tomo","12. What does a path add up?","12. Apa yang dijumlahkan sebuah lintasan?"],["m-inv","13. How do you run the sum backwards?","13. Bagaimana cara membalik penjumlahan itu?"],["m-coda","14. How does an echo give a number?","14. Bagaimana gema menghasilkan angka?"],["m-avg","15. What does a single measurement see?","15. Apa yang dilihat satu pengukuran?"]].map(([h,e,i])=>`<a href="#${h}"><b>${T(e,i)}</b></a>`).join("")}</div>
<div><a href="#math-symbols"><b>${T("All symbols","Semua simbol")}</b>${T("Tap one to jump to the scene where it lives.","Ketuk salah satu untuk menuju gambar tempat simbol itu berada.")}</a></div>
</div></div></li>
<li><button aria-expanded="false">${T("Field studies","Studi lapangan")}</button><div class="drop"><div class="in c3">
<a href="#cases"><b>${T("Twelve published studies","Dua belas studi terbitan")}</b>${T("Nine of them in Indonesia, with data, period band and result","Sembilan di antaranya di Indonesia, lengkap dengan data, pita periode, dan hasil")}</a>
<a href="#read"><b>${T("Read Vs and 1/Qc together","Membaca Vs dan 1/Qc bersama")}</b>${T("Walk through a volcanic geothermal section","Telusuri penampang sistem panas bumi vulkanik")}</a>
<a href="#limits"><b>${T("Where to be careful","Hal yang perlu diperhatikan")}</b>${T("Five limits to state in every report","Lima batasan yang perlu ditulis dalam laporan")}</a>
</div></div></li>
</ul>
<details class="lang"><summary aria-label="${tr("Choose a language")}">${lang.toUpperCase()}</summary><div>${Object.entries(LANGS).map(([k,n])=>`<a href="../${k}/" lang="${k}" hreflang="${k}"${k===lang?' aria-current="page"':''}>${n}</a>`).join('')}</div></details>
<button class="burger" id="burger" aria-expanded="false" aria-label="${tr("Menu")}"><i></i></button>
</div></header>
<div id="curtain" aria-hidden="true"></div>
<main id="p-home" tabindex="-1">
<section class="band hero poster" id="home-top"><div class="in">
<div class="head">
<h1>${T("How waves reveal what lies underground","Bagaimana gelombang menunjukkan isi Bumi")}</h1>
<p class="lead">${TM("This page starts from zero. Eight short lessons go from a single shake to the idea behind ANT and ANAT, and each one has something to tap, drag or slide. Each lesson links to a longer version with the equations.","Halaman ini dimulai dari nol. Delapan pelajaran singkat membawa Anda dari satu getaran sampai gagasan di balik ANT dan ANAT. Setiap pelajaran dapat diketuk atau digeser, dan terhubung ke versi yang lebih rinci lengkap dengan persamaannya.")}</p>
</div>
<div class="stage scene">
<canvas id="htap" class="grab" role="img" aria-label="${tr("Map of an island with three seismometers. Tap to start a wave. Drag a seismometer to move it.")}"></canvas>
<canvas id="htrc" role="img" aria-label="${tr("Shaking recorded at stations A, B and C against time")}"></canvas>
</div>
<div class="strip">
<div><h2 class="h3">${T("1. A wave needs time to arrive","1. Gelombang memerlukan waktu untuk tiba")}</h2><p>${TM("Tap anywhere on the map. The farther a station is, the later it shakes, because distance = speed × time. Then press Find the source: each station knows only how far away the shake was, and the three circles meet at one point.","Ketuk peta di mana saja. Makin jauh stasiun, makin lambat getarannya tiba, karena jarak = kecepatan × waktu. Lalu tekan Cari sumbernya. Setiap stasiun hanya mengetahui jarak ke sumber, dan ketiga lingkaran bertemu di satu titik.")}</p>${deeper('b-locate')}</div>
<div><div class="ctl"><label for="hg-v">${T("Wave speed","Kecepatan gelombang")}<output id="hg-vo"></output><input type="range" id="hg-v" min="2" max="6" step=".1" value="3"></label></div>
<div class="seg"><button class="go" id="hg-go">${T("Shake again","Getarkan lagi")}</button><button class="go" id="hg-loc">${T("Find the source","Cari sumbernya")}</button></div></div>
<div><div class="read"><div><b id="hg-a"></b>${T("arrives at A","tiba di A")}</div><div><b id="hg-b"></b>${T("arrives at B","tiba di B")}</div><div><b id="hg-c"></b>${T("arrives at C","tiba di C")}</div></div></div>
</div></div></section>
<nav class="rail" aria-label="${tr("Lessons")}"><div class="in"><a href="#wave">${T("Anatomy of a wave","Bagian gelombang")}</a><a href="#waves">${T("Wave types","Jenis gelombang")}</a><a href="#seismometer">${T("Seismometer","Seismometer")}</a><a href="#earth-lab">${T("Inside the Earth","Interior Bumi")}</a><a href="#rock">${T("Rock","Batuan")}</a><a href="#passive">${T("Noise","Noise")}</a><a href="#virtual">${T("Virtual earthquake","Gempa virtual")}</a><a href="#methods">${T("Choose a method","Pilih metode")}</a></div></nav>
<div id="lessons"></div>
<section class="band poster" id="virtual"><div class="in">
<div class="head"><h2>${T("8. Two stations turn noise into an earthquake","8. Dua stasiun mengubah noise menjadi gempa")}</h2>
<p>${TM("Now put the lessons together. Waves from the sea cross the island all the time. Some of them pass A first and B a little later, always with the same delay. Compare the two records for long enough and that delay stands out, as if an earthquake at A had been recorded at B.","Sekarang gabungkan semua pelajaran. Gelombang dari laut terus melintasi pulau. Sebagian melewati A lebih dahulu lalu B, selalu dengan selisih waktu yang sama. Jika kedua rekaman dibandingkan cukup lama, selisih itu akan terlihat jelas, seolah-olah gempa di A terekam di B.")}</p></div>
<div class="stage scene">
<canvas id="map" role="img" aria-label="${tr("Map of a volcanic island with stations A and B, surrounded by noise sources in the sea sending out waves")}"></canvas>
<canvas id="cc" role="img" aria-label="${tr("Noise recorded at A and B, and their stacked cross-correlation with arrivals on both sides of zero lag")}"></canvas>
</div>
<div class="strip">
<div>
<p class="try">${TM("Start from one window and watch two peaks grow out of the noise. Then slide the noise to the east: the heights change, the times barely move.","Mulai dari satu jendela dan amati dua puncak muncul dari noise. Lalu geser arah noise ke timur. Tingginya berubah, sedangkan waktunya hampir tetap.")}</p><p class="note" style="margin-top:12px">${T("Each comparison is called a cross-correlation, and adding many of them is called stacking. Synthetic simulation.","Perbandingan ini disebut korelasi silang, dan penjumlahan banyak hasilnya disebut stacking. Simulasi sintetis.")}</p>${deeper('b-virtual')}
</div><div>
<div class="ctl">
<label for="h-d">${T("Distance from A to B","Jarak A ke B")}<output id="h-do"></output><input type="range" id="h-d" min="4" max="20" step="1" value="12"></label>
<label for="h-k">${T("Noise direction","Arah noise")}<output id="h-ko"></output><input type="range" id="h-k" min="0" max="3" step=".25" value="0"></label>
</div>
<div class="seg"><button class="go on" id="h-go"></button><button class="go" id="h-re">${T("Start from one window","Mulai dari satu jendela")}</button></div>
</div><div>
<div class="read"><div><b id="h-n"></b>${T("windows stacked","jendela di-stack")}</div><div><b id="h-s"></b>SNR</div><div><b id="h-r"></b>${T("amplitude, A→B over B→A","amplitudo, A→B terhadap B→A")}</div></div>
</div></div>
</div></section>
<section class="band" id="methods"><div class="in">
<div class="head"><h2>${T("Next: choose your question, then the method","Berikutnya: tentukan pertanyaannya, lalu metodenya")}</h2>
<p>${TM("Four passive methods use the same seismometers and answer different questions. Pick the one closest to yours.","Empat metode pasif menggunakan seismometer yang sama dan menjawab pertanyaan yang berbeda. Pilih pertanyaan yang paling dekat dengan kebutuhan Anda.")}</p></div>
<div class="seg" id="q-s"><button data-v="ant" aria-pressed="false">${T("Where does rock get slow at depth?","Di mana batuan menjadi lambat di kedalaman?")}</button><button data-v="anat" aria-pressed="false">${T("Where does rock absorb energy, perhaps through fluid?","Di mana batuan menyerap energi, mungkin karena fluida?")}</button><button data-v="meq" aria-pressed="false">${T("Where is rock breaking now?","Di mana batuan sedang retak?")}</button><button data-v="hvsr" aria-pressed="false">${T("How thick is the soft soil here?","Seberapa tebal lapisan lunak di sini?")}</button></div>
<div class="doors" id="doors">
<a href="#ant" data-v="ant" style="background:var(--antbg)"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M20 70L90 20L170 62L270 26M20 70L170 62M90 20L270 26M20 70L270 26" stroke="#ffffff90" stroke-width="2" fill="none"/><path d="M12 63h16l-8 14zM82 13h16l-8 14zM162 55h16l-8 14zM262 19h16l-8 14z" fill="#f6d51f"/></svg><b>ANT</b><p>${TM("Ambient noise tomography. Uses travel times between stations. Gives shear-wave velocity in 3-D.","Ambient noise tomography. Menggunakan waktu tempuh antarstasiun. Menghasilkan kecepatan gelombang geser 3D.")}</p><em>${T("Open the ANT page","Buka halaman ANT")}</em></a>
<a href="#anat" data-v="anat" style="background:var(--anatbg)"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 50C18 0 30 0 38 50S58 100 68 50S86 10 96 50S114 84 124 50S142 24 152 50S168 70 178 50S194 36 204 50S218 58 228 50H290" stroke="#fff" stroke-width="4" fill="none"/></svg><b>ANAT</b><p>${TM("Ambient noise attenuation tomography. Uses the fading coda. Gives 1/Qc, which responds to fluids and fractures.","Ambient noise attenuation tomography. Menggunakan koda yang meluruh. Menghasilkan 1/Qc yang peka terhadap fluida dan rekahan.")}</p><em>${T("Open the ANAT page","Buka halaman ANAT")}</em></a>
<div class="off" data-v="meq"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><g fill="none" stroke="var(--ink)" stroke-width="3"><circle cx="60" cy="56" r="14"/><circle cx="60" cy="56" r="28" opacity=".5"/><path d="M110 46h22l6-26 8 54 9-60 8 44 6-12h70"/></g><circle cx="60" cy="56" r="6" fill="var(--ink)"/></svg><b>MEQ</b><p>${TM("Microearthquakes. Uses P and S arrivals of tiny events. Shows where fractures open and fluid moves.","Gempa mikro. Menggunakan waktu tiba P dan S dari gempa kecil. Menunjukkan lokasi rekahan terbuka dan pergerakan fluida.")}</p><em>${T("Coming soon","Segera hadir")}</em></div>
<div class="off" data-v="hvsr"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 78C60 76 78 70 96 16C112 66 130 74 170 72S250 76 280 78" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M96 16V84" stroke="var(--ink)" stroke-dasharray="4 5" stroke-width="2"/></svg><b>HVSR</b><p>${TM("Horizontal-to-vertical ratio. Uses one station. Gives the resonance frequency of the soft layer.","Rasio horizontal terhadap vertikal. Cukup satu stasiun. Menghasilkan frekuensi resonansi lapisan lunak.")}</p><em>${T("Coming soon","Segera hadir")}</em></div>
</div></div></section>

</main>
<main id="p-field" tabindex="-1">
<section class="band poster" id="field-top"><div class="in"><div class="head">
<h1>${T("What the methods found in the field","Hasil penerapan metode di lapangan")}</h1>
<p class="lead">${TM("How to read velocity and attenuation together, twelve published studies and the limits to state in a report.","Cara membaca kecepatan dan atenuasi bersama, dua belas studi terbitan, dan batasan yang perlu ditulis dalam laporan.")}</p></div></div></section>
<nav class="rail" aria-label="${tr("Field studies")}"><div class="in"><a href="#read">${T("Interpretation","Interpretasi")}</a><a href="#cases">${T("Twelve studies","Dua belas studi")}</a><a href="#limits">${T("Limits","Batasan")}</a><a href="#field-sources">${T("Sources","Sumber")}</a></div></nav>
<section class="band" id="read"><div class="in">
<div class="lab"><div>
<h2>${T("Reading the two models together","Interpretasi gabungan kedua model")}</h2>
<p>${TM("A clay cap and a fluid-filled reservoir can both show low Vs, because altered clay holds water inside its minerals. Attenuation adds a second, independent property. Pick a zone, then switch what the section shows.","Clay cap dan reservoir berisi fluida dapat sama-sama menunjukkan Vs rendah, karena lempung alterasi menyimpan air di dalam mineralnya. Atenuasi menambahkan sifat kedua yang independen. Pilih satu zona, lalu ubah tampilan penampang.")}</p>
<p id="s-t" aria-live="polite" style="min-height:8em"></p>
<div class="mt"><div style="color:var(--ant)">${M("Vs")}<i id="s-v" style="background:var(--ant)"></i></div><div style="color:var(--anat)">${M("1/Qc")}<i id="s-q" style="background:var(--anat)"></i></div></div>
</div><div class="plate"><div class="seg" id="s-m"><button data-v="0" aria-pressed="true">${T("Rock","Batuan")}</button><button data-v="1" aria-pressed="false">${M("Vs")}</button><button data-v="2" aria-pressed="false">${M("1/Qc")}</button></div><svg id="sec" viewBox="0 0 800 480" role="img" aria-label="${tr("Illustrated section through a volcanic geothermal system")}"></svg>
<div class="seg" id="s-z"></div>
<p class="note">${TM("Qualitative illustration of a generic system. It shows no real field. Interpretations follow Lupi et al. (2025) and Cabrera-Pérez et al. (2024, 2026).","Ilustrasi kualitatif sistem panas bumi secara umum, tidak menggambarkan lapangan tertentu. Interpretasi mengikuti Lupi dkk. (2025) dan Cabrera-Pérez dkk. (2024, 2026).")}</p></div></div>
</div></section>

<section class="band" id="cases"><div class="in">
<h2>${T("What field studies found","Hasil studi lapangan")}</h2>
<p>${TM("Bars show the period band each study used. Longer periods look deeper. Open a row for the setup and the result.","Batang menunjukkan pita periode yang digunakan setiap studi. Periode yang lebih panjang menjangkau lebih dalam. Buka baris untuk melihat susunan data dan hasilnya.")}</p>
<div class="seg" id="c-s"><button data-v="all" aria-pressed="true">${T("All twelve","Semua")}</button><button data-v="i" aria-pressed="false">Indonesia</button><button data-v="g" aria-pressed="false">${T("Geothermal and volcanic","Panas bumi dan gunung api")}</button><button data-v="q" aria-pressed="false">ANAT</button></div>
<div id="cs"></div>
</div></section>

<section class="band poster" id="limits"><div class="in">
<div class="lab">
<h2>${T("Where to be careful","Hal yang perlu diperhatikan")}</h2>
<ol class="rows">
<li><b>${TM("Uneven noise","Noise tidak merata")}</b>${TM("Travel times survive one-sided noise fairly well. Amplitudes are far more sensitive, as lesson 8 on the home page shows.","Waktu tempuh relatif tahan terhadap noise yang datang dari satu sisi. Amplitudo jauh lebih peka, seperti terlihat pada pelajaran 8 di beranda.")}</li>
<li><b>${TM("One-bit normalisation","Normalisasi one-bit")}</b>${TM("The ANAT studies here used it, citing theory that relative decay is kept when sources are even. Zhou et al. (2020) advise against per-trace normalisation for attenuation. Test both.","Studi ANAT di halaman ini menggunakannya, dengan dasar teori bahwa peluruhan relatif terjaga jika sumber merata. Zhou dkk. (2020) tidak menyarankan normalisasi terpisah pada tiap rekaman untuk pengukuran atenuasi. Sebaiknya keduanya diuji.")}</li>
<li><b>${TM("Is Qc really intrinsic?","Apakah Qc benar intrinsik?")}</b>${TM("Setting Qc equal to Qi relies on late, diffuse coda. Studies support it by showing that 1/Qc has no trend with station distance. It remains an assumption to state openly.","Anggapan Qc sama dengan Qi bergantung pada koda akhir yang difusif. Penelitian mendukungnya dengan menunjukkan bahwa 1/Qc tidak berkorelasi dengan jarak antarstasiun. Anggapan ini tetap harus dinyatakan secara terbuka.")}</li>
<li><b>${TM("Limited depth","Kedalaman terbatas")}</b>${TM("Network size limits usable wavelength, and wavelength limits depth. The local ANAT models resolve roughly the top 2 to 4 km. A blank area below that is missing information.","Ukuran jaringan membatasi panjang gelombang, dan panjang gelombang membatasi kedalaman. Model ANAT lokal beresolusi baik sampai sekitar 2 sampai 4 km. Area tanpa anomali di bawahnya berarti informasinya tidak tersedia.")}</li>
<li><b>${TM("More than one explanation","Lebih dari satu penyebab")}</b>${TM("At La Palma, high attenuation overlapped with an alteration zone. High 1/Qc is a hypothesis about fluid until resistivity, wells or geology agree.","Di La Palma, atenuasi tinggi bertepatan dengan zona alterasi. Nilai 1/Qc tinggi masih berupa hipotesis tentang fluida sampai didukung data resistivitas, sumur, atau geologi.")}</li></ol>
</div>
</div></section>

${srcs("field")}
<section class="band"><div class="in"><div id="contact"><h3>${T("Corrections and feedback","Koreksi dan masukan")}</h3>
<p>${TM("Are you an author of a work cited here, or a reader who found a mistake or has a complaint? Please write to","Apakah Anda penulis karya yang dikutip di sini, atau pembaca yang menemukan kesalahan atau memiliki keluhan? Silakan kirim email ke")} <a href="mailto:5017231052@student.its.ac.id" style="font-weight:700;overflow-wrap:anywhere">5017231052@student.its.ac.id</a>.</p></div></div></section>
</main>
<main id="p-basics" tabindex="-1"></main>
<main id="p-math" tabindex="-1"></main>
<main id="p-ant" tabindex="-1"></main>
<main id="p-anat" tabindex="-1"></main>
<footer class="band"><div class="in">
<div><b>${T("Pages","Halaman")}</b><a href="#home">${T("Home","Beranda")}</a><a href="#basics">${T("Basics","Dasar")}</a><a href="#ant">ANT</a><a href="#anat">ANAT</a><a href="#math">${T("The Math","Matematika")}</a><a href="#field">${T("Field studies","Studi lapangan")}</a></div>
<div><b>${T("Reference","Rujukan")}</b><a href="#cases">${T("Field studies","Studi lapangan")}</a><a href="#limits">${T("Limits","Batasan")}</a><a href="#terms">${T("Terms","Istilah")}</a></div>
<div><b>${T("Feedback","Masukan")}</b><a href="#contact">${T("Report a mistake or suggest a topic","Laporkan kesalahan atau usulkan topik")}</a></div>
<div><b>${T("About the data","Tentang data")}</b>${T("Every simulation is synthetic and runs in your browser. No page shows real field data.","Seluruh simulasi bersifat sintetis dan dihitung di browser. Tidak ada halaman yang menampilkan data lapangan.")}</div>
</div></footer>`);
