// ANT page: ambient noise tomography step by step. Markup first, then one block per lab.
{
$('p-ant').innerHTML=`
<section class="poster band" id="ant-top"><div class="in"><div class="head">
<h1>${T('How fast does the wave travel?','Seberapa cepat gelombang merambat?')}</h1>
${P('Ambient noise tomography (ANT) records background shaking at many stations and turns the travel times between them into a map of shear-wave velocity, Vs.','Ambient noise tomography (ANT) merekam getaran latar di banyak stasiun, lalu mengubah waktu tempuh antarstasiun menjadi peta kecepatan gelombang geser, Vs.','lead')}</div><div class="stage"><div class="how">
${P('Drag the yellow stations. Every line is one virtual earthquake, red where the wave was slow and blue where it was fast. The picture on the right is all that ANT can recover from those lines.','Geser stasiun berwarna kuning. Setiap garis adalah satu gempa virtual, merah jika gelombangnya lambat dan biru jika cepat. Gambar kanan adalah seluruh informasi yang dapat diperoleh ANT dari garis-garis tersebut.','try')}
<div class="seg"><button class="go" id="t-add">${T('Add a station','Tambah stasiun')}</button><button class="go" id="t-del">${T('Remove one','Kurangi satu')}</button><button class="go" id="t-see" aria-pressed="false">${T('Show the hidden ground','Tampilkan bawah permukaan')}</button></div>
<div class="read"><div><b id="t-n"></b>${T('stations','stasiun')}</div><div><b id="t-p"></b>${T('pairs','pasangan')}</div><div><b id="t-c"></b>${T('match with the truth (1 is perfect)','kecocokan dengan kondisi sebenarnya (1 berarti sempurna)')}</div></div>
</div><div class="pair"><figure><canvas class="sq grab" id="t1" role="img" aria-label="Map with draggable stations and coloured paths. Use arrow keys to move the chosen station and space to choose the next one."></canvas><figcaption>${T('Your network','Jaringan Anda')}</figcaption></figure><figure><canvas class="sq" id="t2" role="img" aria-label="Velocity map recovered from the paths"></canvas><figcaption>${T('What ANT recovers','Hasil ANT')}</figcaption></figure></div></div></div></section>
<nav class="rail" aria-label="ANT"><div class="in">${[['steps','Overview','Gambaran umum'],['prepare','Prepare','Persiapan'],['correlate','Correlate','Korelasi'],['directions','Directions','Arah noise'],['stack','Stack','Stacking'],['reach','Period and depth','Periode dan kedalaman'],['ftan','Dispersion','Dispersi'],['map','Map','Peta'],['depth','Depth','Kedalaman'],['plan','Plan an array','Rancang jaringan']].map(([h,e,i])=>`<a href="#ant-${h}">${T(e,i)}</a>`).join('')}</div></nav>`

+`<section class="band" id="ant-steps"><div class="in"><h2>${T('From raw noise to a virtual earthquake','Dari noise mentah menjadi gempa virtual')}</h2>
<ol class="st"><li><b>${T('Clean each record','Persiapan rekaman')}</b>${T('Remove the instrument response, trend and mean. Filter to the band of interest and drop windows that contain earthquakes.','Hilangkan respons instrumen, tren, dan nilai rata-rata. Saring pada pita frekuensi target dan buang jendela yang berisi gempa.')}</li><li><b>${T('Balance it','Penyeimbangan')}</b>${T('Temporal normalisation stops loud moments from dominating. Spectral whitening does the same for loud frequencies.','Temporal normalization mencegah getaran sesaat yang kuat mendominasi. Spectral whitening melakukan hal yang sama untuk frekuensi yang kuat.')}</li><li><b>${T('Correlate and stack','Korelasi dan stacking')}</b>${T('Slide one record past the other and add up the products. Repeat for weeks or months and sum.','Geser satu rekaman terhadap rekaman lain dan jumlahkan hasil kalinya. Ulangi selama berminggu-minggu atau berbulan-bulan, lalu jumlahkan.')}</li><li><b>${T('Read the EGF',"Membaca EGF")}</b>${T("The result is the Empirical Green's Function (EGF). Its direct Rayleigh wave feeds ANT. Its long fading tail, the coda, feeds ANAT.","Hasilnya adalah Empirical Green's Function (EGF). Gelombang Rayleigh langsungnya digunakan untuk ANT, sedangkan ekornya yang meluruh, yaitu koda, digunakan untuk ANAT.")}</li></ol>
<div class="scroll chart"><svg id="flow" viewBox="0 0 760 640" role="img" aria-label="Flowchart: shared processing gives the EGF, ANT gives a 3-D Vs model, ANAT uses it to give a 3-D attenuation model, both go through resolution tests to joint interpretation"></svg></div></div></section>`

+sec('ant-prepare',['Prepare each record','Persiapan setiap rekaman'],
P('Processing starts with one station at a time: remove the instrument response, the mean and the trend, filter to the band of interest, then cut the record into windows (Bensen et al., 2007).','Pengolahan dimulai dari satu stasiun: hilangkan respons instrumen, nilai rata-rata, dan tren, saring pada pita target, lalu potong rekaman menjadi beberapa jendela waktu (Bensen dkk., 2007).')+
P('An earthquake can be tens of times stronger than the noise. If it stays, the correlation shows where the earthquake was and says nothing about the ground between the stations. Two tools reduce its weight. One-bit keeps only the sign of each sample. The running absolute mean divides each sample by the average size of its neighbours:','Gempa dapat puluhan kali lebih kuat daripada noise. Jika tidak ditangani, hasil korelasi mengikuti lokasi gempa dan tidak menggambarkan batuan di antara stasiun. Ada dua cara untuk mengurangi pengaruhnya. One-bit hanya menyimpan tanda setiap sampel. Running absolute mean membagi setiap sampel dengan rata-rata amplitudo di sekitarnya. Secara matematis, bobotnya dinyatakan sebagai berikut')+
EQ('w<sub>n</sub> = 1/(2N + 1) Σ |d<sub>j</sub>|<br>d̃<sub>n</sub> = d<sub>n</sub> / w<sub>n</sub>')+
P('N sets the window. Bensen et al. suggest about half the longest period you want to keep. Spectral whitening then flattens the spectrum, so that the strong ocean peak does not hide other periods.','dengan d<sub>j</sub> adalah sampel rekaman dan N adalah setengah lebar jendela. Bensen dkk. menyarankan lebar sekitar setengah periode terpanjang yang ingin dipertahankan. Setelah itu, spectral whitening meratakan spektrum agar puncak dari laut tidak menutupi periode lain.')+
P('36 of these 90 windows contain a strong earthquake. Find a recipe that puts the highest peak inside a shaded arrival zone. There is more than one.','Sebanyak 36 dari 90 jendela ini berisi gempa kuat. Temukan resep yang menempatkan puncak tertinggi di dalam zona tiba yang diarsir. Ada lebih dari satu jawaban.','try'),
cv('p1','height:210px','One window before and after processing')+cv('p2','height:190px','Stacked correlation of all windows with arrival zones')+
sg('p-n',[['raw','Leave it raw','Tanpa pengolahan'],['bit','One-bit'],['ram','Running mean']],'raw')+
`<div class="ctl">${sl('p-w','Running-mean window','Lebar jendela running mean',2,80,2,10)}${sl('p-k','Window on display','Jendela yang ditampilkan',1,90,1,4)}</div>
<div class="seg"><button class="go" id="p-wh" aria-pressed="false">${T('Spectral whitening','Spectral whitening')}</button><button class="go" id="p-dr" aria-pressed="false">${T('Drop earthquake windows','Buang jendela berisi gempa')}</button></div>`+
rd([['p-l','lag of the highest peak','lag puncak tertinggi'],['p-v','verdict','kesimpulan','hot'],['p-c','windows used','jendela digunakan']])+
P('In practice: La Palma used 5-minute windows and dropped those with an earthquake by the spectral width of the network covariance matrix. Lusi dropped 2-hour segments above 3 standard deviations. Whitening lifts the high frequencies, where the earthquake is strong and the noise is weak, so it can bring the false peak back.','Dalam praktiknya, La Palma menggunakan jendela 5 menit dan membuang jendela berisi gempa berdasarkan spectral width dari matriks kovariansi jaringan. Lusi membuang segmen 2 jam yang melebihi 3 simpangan baku. Whitening menaikkan frekuensi tinggi, tempat gempa kuat dan noise lemah, sehingga puncak semu dapat muncul kembali.','note'))

+sec('ant-correlate',['Slide one record over the other','Geser satu rekaman terhadap rekaman lain'],
P('Cross-correlation asks a simple question. If record B is shifted by a certain time, how well does it match record A? For every shift, multiply the two records sample by sample and add everything up.','Korelasi silang menjawab pertanyaan sederhana. Jika rekaman B digeser sejauh waktu tertentu, seberapa cocok dengan rekaman A? Untuk setiap pergeseran, kedua rekaman dikalikan sampel demi sampel lalu dijumlahkan. Secara matematis, korelasi silang dinyatakan sebagai berikut')+
EQ('C<sub>12</sub>(t) = ∫<sub>0</sub><sup>t<sub>n</sub></sup> v<sub>1</sub>(τ) v<sub>2</sub>(t + τ) dτ')+
P('When the shared wiggles line up, the products are positive and the sum is large. The shift at that moment is the travel time from A to B. A positive shift is called causal, a negative one acausal. The time derivative of the stacked result approximates the Green\'s function between the stations, up to a scale factor.','dengan v<sub>1</sub> dan v<sub>2</sub> adalah rekaman kedua stasiun, t adalah pergeseran waktu (lag), dan t<sub>n</sub> adalah panjang data. Ketika getaran yang sama berimpit, hasil kalinya positif dan jumlahnya besar. Pergeseran pada saat itu adalah waktu tempuh dari A ke B. Sisi lag positif disebut causal, sisi negatif disebut acausal. Turunan hasil stacking terhadap waktu mendekati fungsi Green di antara kedua stasiun, dengan suatu faktor skala.')+
P('Drag record B sideways and watch the lower curve appear. Stop where the sum is largest.','Geser rekaman B ke samping dan amati kurva bawah terbentuk. Berhentilah saat jumlahnya paling besar.','try'),
cv('x1','height:380px','Record A, movable record B, their product and the correlation curve. Use the left and right arrow keys to shift record B.','grab')+
`<div class="seg"><button class="go" id="x-go">${T('Sweep for me','Geser otomatis')}</button><button class="go" id="x-new">${T('New records','Rekaman baru')}</button></div>`+
rd([['x-l','shift of B','pergeseran B'],['x-s','sum of products (1 is the best found)','jumlah hasil kali (1 berarti terbaik sejauh ini)','ant'],['x-u','speed over 9 km','kecepatan untuk jarak 9 km']]),1)

+sec('ant-directions',['Only some directions count','Hanya arah tertentu yang berperan'],
P('Noise arrives from everywhere. A wave from azimuth θ reaches the two stations with a delay of D cos θ / c. Near the line through the stations, cos θ hardly changes, so neighbouring directions give almost the same delay and add up. From the side, the delay changes quickly and the contributions cancel. The useful directions are called stationary-phase zones.','Noise datang dari segala arah. Gelombang dari azimut θ mencapai kedua stasiun dengan selisih waktu D cos θ / c. Di dekat garis yang melalui kedua stasiun, nilai cos θ hampir tidak berubah, sehingga arah yang berdekatan memberikan selisih waktu yang hampir sama dan saling menguatkan. Dari arah samping, selisih waktu berubah cepat dan kontribusinya saling menghilangkan. Arah yang berperan disebut zona fase stasioner.')+
P('Uneven noise shifts travel times only slightly and changes amplitudes strongly (Fichtner & Tsai, 2019). This is why ANT tolerates a one-sided sea better than ANAT does.','Noise yang tidak merata hanya sedikit menggeser waktu tempuh, tetapi mengubah amplitudo dengan kuat (Fichtner & Tsai, 2019). Karena itu ANT lebih tahan terhadap laut di satu sisi dibandingkan ANAT.')+
P('Tap or drag across the ring to silence directions. Try muting only the parts in line with A and B. Then mute everything else.','Ketuk atau geser pada ring untuk mematikan arah noise. Coba matikan hanya bagian yang segaris dengan A dan B. Setelah itu, matikan semua bagian lainnya.','try'),
`<div class="two"><canvas class="sq grab" id="r1" role="img" aria-label="Ring of noise directions around stations A and B. Tap a segment to mute it."></canvas><canvas id="r2" class="sq" role="img" aria-label="Contribution of each direction and their sum"></canvas></div>`+
sg('r-p',[['all','All directions','Semua arah'],['side','Only from the side','Hanya dari samping'],['line','Only in line','Hanya yang segaris'],['east','Sea in the east','Laut di timur']],'all')+
rd([['r-a','A→B amplitude (all = 100%)','amplitudo A→B (semua arah = 100%)','ant'],['r-b','B→A amplitude','amplitudo B→A'],['r-t','shift of the arrival time','pergeseran waktu tiba','hot']]))

+sec('ant-stack',['Stack until the signal stands out','Stacking sampai sinyal terlihat jelas'],
P('One window is mostly random. Adding windows makes the shared signal grow with N and the random part only with √N. The two sides can then be folded into one symmetric trace, and quality is measured as a signal-to-noise ratio:','Satu jendela didominasi bagian acak. Penjumlahan jendela membuat sinyal tumbuh sebanding N, sedangkan bagian acak hanya sebanding √N. Kedua sisi dapat dilipat menjadi satu rekaman simetris, lalu mutunya diukur dengan SNR. Secara matematis, keduanya dinyatakan sebagai berikut')+
EQ('C<sub>sym</sub>(t) = ½ [C(t) + C(−t)]<br>SNR = max|C| / rms(C<sub>noise</sub>)')+
P('Check the SNR at every period, because an EGF can be clear at 5 s and useless at 2 s. Bensen et al. (2007) ask for more than 10. Lombok accepted 5 and California 4. The bars use the folded trace.','dengan C adalah hasil korelasi, max|C| adalah puncak di jendela sinyal, dan rms(C<sub>noise</sub>) adalah tingkat noise setelah sinyal. SNR perlu diperiksa pada setiap periode, karena EGF dapat jelas pada 5 s tetapi tidak berguna pada 2 s. Bensen dkk. (2007) mensyaratkan lebih dari 10. Lombok menerima 5 dan California 4. Batang pada grafik menggunakan rekaman yang sudah dilipat.')+
P('Which periods pass 10 first, and which are still too weak after 400 windows?','Periode mana yang lebih dahulu melewati nilai 10, dan mana yang masih lemah setelah 400 jendela?','try')+
`<h3 style="margin-top:28px">${T('How long did others record?','Berapa lama studi lain merekam?')}</h3><div class="bars" id="s-b"></div>`,
cv('s1','height:220px','Stacked correlation')+cv('s2','height:200px','Signal-to-noise ratio for each period')+
`<div class="ctl">${sl('s-n','Windows stacked','Jendela di-stack',0,13,1,3)}</div><div class="seg"><button class="go" id="s-f" aria-pressed="false">${T('Fold the two sides','Lipat kedua sisi')}</button></div>`+
rd([['s-r','SNR of the whole trace','SNR seluruh rekaman'],['s-k','periods above 10','periode di atas 10','ant']]),1)

+sec('ant-reach',['Long waves reach deeper','Gelombang panjang menembus lebih dalam'],
P('A Rayleigh wave fades with depth over a distance set by its wavelength. Rock is usually stiffer below, so long periods travel faster. This is dispersion, and it lets a measurement at the surface carry information about depth.','Gerakan gelombang Rayleigh berkurang terhadap kedalaman, dan jangkauannya ditentukan oleh panjang gelombang. Batuan umumnya lebih kaku di bagian dalam, sehingga periode panjang merambat lebih cepat. Sifat ini disebut dispersi, dan melalui dispersi pengukuran di permukaan membawa informasi kedalaman.')+
P('Slide the period and watch how deep the grains still move.','Geser periodenya dan amati sampai kedalaman berapa butiran masih bergerak.','try'),
`<div class="two">${cv('dr','height:340px','Grains rolling in ellipses that shrink with depth')}${cv('dp','height:340px','Depth sensitivity for the chosen period')}</div><div class="ctl">${sl('d-t','Period T','Periode T',2,10,.05,4)}</div>`+
rd([['d-l','wavelength','panjang gelombang'],['d-z','rough depth, λ/3 to λ/2','perkiraan kedalaman, λ/3 sampai λ/2','anat'],['d-m','station spacing needed, 3λ','jarak stasiun minimum, 3λ']])+P('Simplified sensitivity, peaking at λ/3. Real kernels are computed from a velocity model, for example with disba. The motion is enlarged.','Sensitivitas yang disederhanakan, dengan puncak pada λ/3. Kernel sebenarnya dihitung dari model kecepatan, misalnya dengan disba. Gerakannya diperbesar.','note'))

+sec('ant-ftan',['Pick the dispersion curve yourself','Pilih sendiri kurva dispersinya'],
P('Long-period waves reach deeper and usually travel faster. Frequency-time analysis (FTAN) measures this. It passes the EGF through a narrow Gaussian filter around one period, finds the time τ when the envelope peaks, and moves on to the next period:','Gelombang berperiode panjang menjangkau lebih dalam dan umumnya merambat lebih cepat. Frequency-time analysis (FTAN) mengukur sifat ini. EGF disaring dengan filter Gaussian sempit di sekitar satu periode, waktu puncak envelope (τ) dicari, lalu proses diulang untuk periode berikutnya. Secara matematis, filter dan kecepatan grup dinyatakan sebagai berikut')+
EQ('G(ω) = exp[−α((ω − ω<sub>0</sub>)/ω<sub>0</sub>)²]<br>U = r / τ')+
P('A large α gives a sharp period and a blurred time. A small α does the opposite. No setting makes both sharp.','dengan ω<sub>0</sub> adalah frekuensi pusat filter, α adalah pengatur lebar filter, r adalah jarak antarstasiun, dan U adalah kecepatan grup. Nilai α yang besar menajamkan periode tetapi mengaburkan waktu. Nilai yang kecil berlaku sebaliknya.')+
P('The hatched periods fail the 3λ rule: stations closer than three wavelengths see the wave before it has separated from zero lag, and the ridge bends away from the truth.','Periode yang diarsir tidak memenuhi aturan 3λ. Jika jarak stasiun kurang dari tiga panjang gelombang, gelombang belum terpisah dari lag nol dan ridge menyimpang dari nilai sebenarnya.')+
P('Drag across the picture to draw your curve along the bright ridge, then reveal the truth. Can you get below 3%?','Geser pada gambar untuk menggambar kurva di sepanjang ridge yang terang, lalu tampilkan nilai sebenarnya. Dapatkah selisihnya di bawah 3%?','try'),
cv('f1','height:380px','Energy by period and group velocity. Drag to draw a dispersion curve.','draw')+cv('f2','height:130px','EGF filtered around the last picked period, with its envelope')+
`<div class="ctl">${sl('f-d','Station distance r','Jarak stasiun r',6,30,1,18)}${sl('f-a','Filter sharpness α','Ketajaman filter α',3,60,1,16)}</div>
<div class="seg"><button class="go" id="f-au">${T('Pick automatically','Picking otomatis')}</button><button class="go" id="f-cl">${T('Clear','Hapus')}</button><button class="go" id="f-tr" aria-pressed="false">${T('Reveal the truth','Tampilkan nilai benar')}</button></div>`+
rd([['f-n','periods picked','periode terpilih'],['f-e','average difference inside the 3λ limit','selisih rata-rata di dalam batas 3λ','ant'],['f-o','average difference outside it','selisih rata-rata di luar batas','hot']]))

+sec('ant-map',['Paint the ground, then try to find it','Lukis bawah permukaan, lalu coba temukan kembali'],
P('Each pair gives one average along its path. The map is the slowness field that explains all averages at once:','Setiap pasangan memberikan satu nilai rata-rata sepanjang lintasannya. Peta kecepatan adalah medan yang menjelaskan semua rata-rata tersebut. Secara matematis, waktu tempuhnya dinyatakan sebagai berikut')+
EQ('t<sub>ij</sub>(T) = ∫<sub>L</sub> ds / U(x, y, T)<br>min ‖d − Gm‖² + ε²‖Lm‖²')+
P('Many maps fit the same data, so the inversion also asks for a smooth map. ε sets how strongly. The L-curve plots misfit against roughness for a range of ε. Its corner is a sensible choice: beyond it, smoothing costs more fit than it gains.','dengan L pada integral adalah lintasan, U adalah kecepatan grup, d adalah data, G adalah matriks lintasan, m adalah peta, dan ε adalah bobot smoothing. Banyak peta dapat menjelaskan data yang sama, sehingga inversi juga meminta peta yang halus. L-curve menggambarkan misfit terhadap kekasaran model untuk berbagai nilai ε. Sudut kurva merupakan pilihan yang wajar.')+
P('Studies in Lombok and Hululais traced bent rays with the fast marching method. Central Java and Jakarta used transdimensional inversion, where the data also decide how many cells the map needs.','Studi di Lombok dan Hululais menghitung lintasan melengkung dengan metode fast marching. Jawa Tengah dan Jakarta menggunakan inversi transdimensional, yaitu data ikut menentukan jumlah sel yang diperlukan peta.')+
P('Paint a slow or fast body on the first map. Make it smaller and smaller until ANT loses it.','Lukis tubuh lambat atau cepat pada peta pertama. Perkecil terus ukurannya sampai ANT tidak dapat menemukannya.','try'),
`<div id="ant-paint"></div>`,1)

+sec('ant-depth',['Turn the curve into a Vs profile','Ubah kurva dispersi menjadi profil Vs'],
P('Every map point now has a dispersion curve. The last step asks which layers would produce it. There is no direct formula. A computer guesses layers, calculates their curve and compares.','Setiap titik peta kini memiliki kurva dispersi. Langkah terakhir mencari susunan lapisan yang menghasilkannya. Tidak ada rumus langsung untuk itu. Komputer menebak susunan lapisan, menghitung kurvanya, lalu membandingkan.')+
P('This lab solves the real Rayleigh-wave equations for your layers each time you move one. The dots are the measurements to match.','Lab ini menyelesaikan persamaan gelombang Rayleigh yang sebenarnya setiap kali Anda menggeser lapisan. Titik-titik adalah data yang harus dicocokkan.')+
P('Let the computer search and it keeps every model that fits. The spread shows what the data cannot decide. Lombok, Agung–Batur, Merapi and East Java used a guided search of this kind, the Neighbourhood Algorithm. La Palma used a Bayesian transdimensional one.','Saat komputer mencari, semua model yang cocok disimpan. Sebarannya menunjukkan bagian yang tidak dapat ditentukan oleh data. Lombok, Agung–Batur, Merapi, dan Jawa Timur menggunakan pencarian terarah semacam ini, yaitu Neighbourhood Algorithm. La Palma menggunakan inversi transdimensional Bayesian.')+
P('Drag the four velocity bars until the line runs through the dots. Then let the computer try.','Geser keempat batang kecepatan sampai garis melewati titik-titik data. Setelah itu, biarkan komputer mencoba.','try'),
`<div class="two">${cv('d1','height:380px','Vs against depth with four movable layers','grab')}${cv('d2','height:380px','Group velocity against period: data and your model')}</div>
<div class="ctl">${sl('v-1','Layer 1 (0 to 0.4 km)','Lapisan 1 (0 sampai 0,4 km)',.3,2,.02,1)}${sl('v-2','Layer 2 (0.4 to 1.3 km)','Lapisan 2 (0,4 sampai 1,3 km)',.5,3,.02,1.8)}${sl('v-3','Layer 3 (1.3 to 3.1 km)','Lapisan 3 (1,3 sampai 3,1 km)',.8,3.4,.02,2)}${sl('v-4','Below 3.1 km','Di bawah 3,1 km',1.5,3.8,.02,3.4)}</div>
<div class="seg"><button class="go" id="v-go">${T('Let the computer search','Biarkan komputer mencari')}</button><button class="go" id="v-tr" aria-pressed="false">${T('Reveal the true layers','Tampilkan lapisan sebenarnya')}</button></div>`+
rd([['v-m','misfit in units of the error (1 is a good fit)','misfit dalam satuan galat (1 berarti cocok)','ant'],['v-c','models tried','model dicoba'],['v-k','of them fit the data','di antaranya cocok']])+
P('Vp and density follow Vs through fixed rules here, because the curve depends on them much less (Xia et al., 1999). The solver was checked against the disba library, which the La Palma, Lusi and Ebeko studies used.','Vp dan densitas di sini mengikuti Vs melalui aturan tetap, karena pengaruhnya terhadap kurva jauh lebih kecil (Xia dkk., 1999). Perhitungannya telah diperiksa terhadap pustaka disba, yang digunakan pada studi La Palma, Lusi, dan Ebeko.','note'))

+sec('ant-plan',['Plan your own array','Rancang jaringan Anda sendiri'],
P('Depth decides everything else. A Rayleigh wave is most sensitive at about a third to half of its wavelength. Your target depth sets the wavelength, the wavelength sets the station distance, and the speed turns it into a period.','Kedalaman target menentukan hal lainnya. Gelombang Rayleigh paling peka pada sekitar sepertiga sampai setengah panjang gelombangnya. Kedalaman target menentukan panjang gelombang, panjang gelombang menentukan jarak stasiun, dan kecepatan mengubahnya menjadi periode.')+
P('Bensen et al. (2007) recommend at least 3 wavelengths between stations. California used 2 and Lombok 1.5, which keeps more pairs and accepts more error.','Bensen dkk. (2007) menyarankan jarak minimal 3 panjang gelombang. California menggunakan 2 dan Lombok 1,5. Pilihan ini mempertahankan lebih banyak pasangan dengan galat yang lebih besar.')+
P('Set the depth of your target and read what the field crew needs.','Atur kedalaman target dan lihat kebutuhan di lapangan.','try'),
cv('n1','height:330px','Cross-section to scale with stations on top and the depth range that the array can sense')+
`<div class="ctl">${sl('n-z','Target depth','Kedalaman target',.2,8,.1,2)}${sl('n-v','Rayleigh speed','Kecepatan Rayleigh',.4,3.2,.1,1.5)}${sl('n-n','Stations','Jumlah stasiun',4,60,1,20)}</div>`+
sg('n-r',[['1.5','1.5 λ'],['2','2 λ'],['3','3 λ']],'3')+
rd([['n-l','wavelength needed','panjang gelombang'],['n-t','longest period','periode terpanjang'],['n-d','longest pair distance','jarak pasangan terjauh','ant'],['n-p','pairs','pasangan'],['n-s','mean spacing if spread over a square of that size','jarak rata-rata jika tersebar pada bujur sangkar seukuran itu']])+
P('A first estimate for flat, simple ground. Check it with depth kernels from your own velocity model.','Perkiraan awal untuk kondisi sederhana. Periksa kembali dengan kernel kedalaman dari model kecepatan Anda sendiri.','note'),1)

+`<section class="band op" style="background:var(--anatbg)"><div class="in"><h2>${T('Low Vs: clay cap or reservoir?','Vs rendah: clay cap atau reservoir?')}</h2>${P('Velocity cannot always tell water locked in clay from water that flows through fractures. The same EGFs hold a second clue in their fading tail.','Kecepatan tidak selalu dapat membedakan air yang terikat di dalam lempung dari air yang mengalir di rekahan. EGF yang sama menyimpan petunjuk kedua pada ekornya yang meluruh.')}<a class="more" href="#anat">${T('Continue to ANAT','Lanjut ke ANAT')}</a></div></section>`;

/* ---------- hero: drag the stations ---------- */
const H=[[8,9],[20,6],[32,10],[34,24],[26,34],[12,33],[5,21],[19,20]],EXTRA=[[27,16],[13,14],[30,31],[8,28],[22,27],[36,16]];let hs=0,see=false,HQ,HP=9,HA=[];
const hTruth=(()=>{const o=new Float64Array(GN*GN),b=(x,y,a,c,s)=>Math.exp(-((x-a)**2+(y-c)**2)/s);for(let i=0;i<o.length;i++){const x=(i%GN+.5)*GD,y=(Math.floor(i/GN)+.5)*GD;o[i]=1.1*b(x,y,15,14,38)-.95*b(x,y,28,25,42)+.5*b(x,y,8,31,16)}return o})();
function hero(){const q=pairs('ray',H,4),r=tomoRun('ray',q,hTruth,.45,.5,40);HQ=q;const avg=HA=q.G.map((g,k)=>r.d[k]/g.reduce((a,b)=>a+b,0));drawT1();grid('t2',r.m,cV,H,{r:4});set('t-n',H.length);set('t-p',q.P.length);set('t-c',num(r.corr,2))}
function drawT1(){const q=HQ,avg=HA,[x,w,S]=grid('t1',see?hTruth:null,cV,[],{back:dark()?'rgb(20,28,62)':'rgb(247,246,240)'});
  q.P.forEach(([a,b],k)=>{line(x,[[H[a][0]*S,H[a][1]*S],[H[b][0]*S,H[b][1]*S]],see?K.ink:cV(avg[k]*1.5),see?1:3)});
  if(HP<2.6)q.P.forEach(([a,b],k)=>{if(a!==hs&&b!==hs)return;const f=a===hs?H[a]:H[b],g=a===hs?H[b]:H[a],D=Math.hypot(f[0]-g[0],f[1]-g[1]),u=HP*(1-.38*clamp(avg[k]*1.5,-1,1))*20/D;if(u<1)dot(x,(f[0]+(g[0]-f[0])*u)*S,(f[1]+(g[1]-f[1])*u)*S,6,K.hot,K.bg);else if(u<1.5){x.beginPath();x.arc(g[0]*S,g[1]*S,12+(u-1)*44,0,TAU);x.globalAlpha=1.5-u;x.strokeStyle=K.hot;x.lineWidth=3;x.stroke();x.globalAlpha=1}});
  H.forEach(([a,b],i)=>tri(x,a*S,b*S,i===hs?13:11,'#f6d51f','#0c1330'))}
drag('t1',{hit(x,y,w){const S=w/40;return nearest(H.map(([a,b])=>[a*S,b*S]),x,y,Math.min(34,w*.13))>=0},move(x,y,w,h,first){const S=w/40;if(first)hs=nearest(H.map(([a,b])=>[a*S,b*S]),x,y,99);H[hs]=[clamp(x/S,1,39),clamp(y/S,1,39)];HP=9;hero()},up(){HP=0},
  key(a,b){if(!a&&!b)hs=(hs+1)%H.length;else H[hs]=[clamp(H[hs][0]+a,1,39),clamp(H[hs][1]+b,1,39)];hero()}});
$('t-add').onclick=()=>{if(H.length<14){H.push(EXTRA[H.length-8]||[clamp(20+9*Math.sin(H.length*2),2,38),clamp(20+9*Math.cos(H.length*2),2,38)]);hs=H.length-1;HP=0;hero()}};
$('t-del').onclick=()=>{if(H.length>2){H.pop();hs=0;HP=0;hero()}};$('t-see').onclick=e=>{see=!see;const b=$('t-see');b.classList.toggle('on',see);b.setAttribute('aria-pressed',see);hero()};

/* ---------- prepare ---------- */
let RE=[],pO={norm:'raw',white:0,drop:0},pBusy=true;
function drawP(){const[x,w,h]=fit('p1');if(pBusy){txt(x,L('Recording noise…','Merekam noise…')+' '+Math.round(RE.length/PW*100)+'%',8,h/2,K.ink);fit('p2');return}
  const k=val('p-k')-1,o={...pO,win:val('p-w')},rec=RE[k],X=i=>i/PN*w,nm=v=>{let m=0;for(const q of v)m=Math.max(m,Math.abs(q));return m||1};
  const[re,im]=prep(rec.s[0],o);fft(re,im,true);[[rec.s[0],h*.27,L('Recorded at A','Rekaman di A')+(rec.q?L(', with an earthquake',', berisi gempa'):'')],[re,h*.76,L('After processing','Setelah pengolahan')]].forEach(([v,y,s],i)=>{const m=nm(v);line(x,Array.from(v,(q,j)=>[X(j),y-q/m*h*.19]),i?K.ant:K.ink,1.2);txt(x,s,2,y-h*.19-3,K.ink)});
  $('p-wo').textContent=val('p-w')+' s';set('p-ko',k+1);
  const{c,n}=prepStack(RE,o),[z,W,Hh]=fit('p2'),XX=t=>W/2+t/40*(W/2-6),m=nm(c),y=Hh*.5;let pk=0;c.forEach((v,i)=>{if(Math.abs(v)>Math.abs(c[pk]))pk=i});const lag=(pk-160)*PDT,t1=PD/UMAX,t2=PD/UMIN,ok=Math.abs(lag)>=t1&&Math.abs(lag)<=t2&&Math.abs(lag-QLAG())>1.5;
  z.fillStyle=K.ant;z.globalAlpha=.16;for(const s of[-1,1])z.fillRect(XX(s>0?t1:-t2),18,XX(t2)-XX(t1),Hh-44);z.globalAlpha=1;dash(z,[[XX(QLAG()),18],[XX(QLAG()),Hh-26]],K.hot,2);
  line(z,Array.from(c,(v,i)=>[XX((i-160)*PDT),y-v/m*Hh*.33]),K.ink,2);dot(z,XX(lag),y-c[pk]/m*Hh*.33,6,ok?K.ant:K.hot);
  txt(z,'B→A',XX(-(t1+t2)/2),14,K.ink,'center');txt(z,'A→B',XX((t1+t2)/2),14,K.ink,'center');txt(z,L('earthquake','gempa'),XX(QLAG())+4,Hh-30,K.hot);for(const t of[-40,-20,0,20,40])txt(z,t+(t===40?' s':''),clamp(XX(t),12,W-16),Hh-6,K.ink,'center');
  set('p-l',num(lag,1)+' s');set('p-v',ok?L('ground','batuan'):L('earthquake','gempa'));set('p-c',n)}
seg('p-n',v=>{pO.norm=v;drawP()});slide(['p-w','p-k'],()=>drawP());for(const[i,k]of[['p-wh','white'],['p-dr','drop']])$(i).onclick=()=>{pO[k]^=1;$(i).classList.toggle('on',!!pO[k]);$(i).setAttribute('aria-pressed',!!pO[k]);drawP()};

/* ---------- correlate by hand ---------- */
const XN=600,XDT=.1;let xa,xb,xc,xl=-8,xv,xauto=0,xs=2;
function xNew(){const r=rng(xs++),n=XN+240,g=Array.from({length:n},()=>gauss(r)),sm=v=>v.map((_,i)=>{let s=0;for(let j=-14;j<=14;j++)s+=(v[i+j]||0)*Math.cos(j*XDT*TAU/2.4)*Math.exp(-j*j/70);return s}),c=sm(g),d1=sm(Array.from({length:n},()=>gauss(r))),d2=sm(Array.from({length:n},()=>gauss(r))),lag=Math.round((4.5+r()*4)/XDT);
  xa=c.slice(120,120+XN).map((v,i)=>v+.55*d1[i]);xb=Array.from({length:XN},(_,i)=>c[120+i-lag]+.55*d2[i]);xc=[];for(let l=-120;l<=120;l++){let s=0;for(let i=0;i<XN;i++){const j=i+l;if(j>=0&&j<XN)s+=xa[i]*xb[j]}xc.push(s)}const m=Math.max(...xc);xc=xc.map(v=>v/m);xv=xc.map(()=>false);xl=-8;xauto=0}
function drawX(){const[x,w,h]=fit('x1'),l=Math.round(xl/XDT),X=i=>i/XN*w,A=h*.016,mm=Math.max(...xa.map(Math.abs));xv[l+120]=true;
  line(x,xa.map((v,i)=>[X(i),h*.12-v/mm*h*.1]),K.ink,1.6);line(x,xb.map((v,i)=>[X(i-l),h*.34-v/mm*h*.1]),K.ant,1.6);
  x.beginPath();x.moveTo(0,h*.55);for(let i=0;i<XN;i++){const j=i+l,p=j>=0&&j<XN?xa[i]*xb[j]/mm/mm:0;x.lineTo(X(i),h*.55-p*h*.17)}x.lineTo(w,h*.55);x.fillStyle=K.ant;x.globalAlpha=.5;x.fill();x.globalAlpha=1;line(x,[[0,h*.55],[w,h*.55]],K.ink,1);
  const bg=(s,y)=>{const m=x.measureText(s).width;x.fillStyle=K.pan;x.globalAlpha=.85;x.fillRect(0,y-13,m+8,18);x.globalAlpha=1;txt(x,s,2,y,K.ink)};bg(L('Record A','Rekaman A'),16);bg(L('Record B, drag me','Rekaman B, geser'),h*.34-h*.09);bg(L('A × B','A × B'),h*.55-h*.07);
  const Y=v=>h*.84-v*h*.13,XL=t=>w/2+t/12*(w/2-10);line(x,[[0,Y(0)],[w,Y(0)]],K.line,1);line(x,[[XL(0),h*.67],[XL(0),h*.95]],K.line,1);line(x,xc.map((v,i)=>[XL((i-120)*XDT),xv[i]?Y(v):NaN]),K.ink,2.5);dot(x,XL(xl),Y(xc[l+120]),7,K.ant,K.pan);
  for(const t of[-10,-5,0,5,10])txt(x,t+(t===10?' s':''),XL(t),h-2,K.ink,'center');bg(L('Correlation','Korelasi'),h*.69);
  const seenV=xc.filter((_,i)=>xv[i]),best=Math.max(...seenV);set('x-l',num(xl,1)+' s');set('x-s',num(best>0?xc[l+120]/best:0,2));const full=xv.filter(Boolean).length>180&&xc[l+120]>.97;set('x-u',xl>.5?num(9/xl,2)+' km/s'+(full?' ✓':''):'–')}
let xg=0;drag('x1',{hit:(x,y,w,h)=>y<h*.62,move(x,y,w,h,first){xauto=0;if(first){xg=x+xl/XDT/XN*w;return}const o=xl;xl=clamp(Math.round((xg-x)/w*XN)*XDT,-12,12);const[a,b]=[o,xl].map(v=>Math.round(v/XDT)+120).sort((p,q)=>p-q);for(let i=a;i<=b;i++)xv[i]=true;drawX()},key(a){xl=clamp(xl-a*.1,-12,12);drawX()}});
$('x-new').onclick=()=>{xNew();drawX()};$('x-go').onclick=()=>{xl=-12;xv.fill(false);xauto=1;if(still){xv.fill(true);xl=(xc.indexOf(1)-120)*XDT;xauto=0;drawX()}};

/* ---------- directions ---------- */
const RS=36;let ron=Array(RS).fill(true),rset=true,rBase;const RT=10;                  // D/c = 10 s
const ricker=t=>{const a=(Math.PI*t/3.2)**2;return(1-2*a)*Math.exp(-a)};
function rSum(on){const o=[];for(let i=0;i<=320;i++){const t=(i-160)*.1;let s=0;for(let k=0;k<360;k++)if(on[Math.floor(k/10)])s+=ricker(t+RT*Math.cos((k+.5)*Math.PI/180));o.push(s)}return o}
const rPk=(o,s)=>{let b=0;for(let i=0;i<=320;i++){const t=(i-160)*.1;if(Math.abs(t-s*RT)<2.6&&o[i]>o[b||160+s*100])b=i}b=b||160+s*100;return{a:Math.max(0,o[b]),t:(b-160)*.1}};
function drawR(){const[x,w,h]=fit('r1'),cx=w/2,cy=h/2,R=Math.min(w,h)*.47,r=R*.76;rBase=rBase||rSum(Array(RS).fill(true));
  for(let k=0;k<RS;k++){const a=k*TAU/RS,b=a+TAU/RS-.02;x.beginPath();x.arc(cx,cy,R,a,b);x.arc(cx,cy,r,b,a,true);x.closePath();const m=Math.abs(Math.cos(a+TAU/RS/2));x.fillStyle=ron[k]?mix(K.line,K.ant,(m-.6)*2.6):K.pan;x.fill();if(!ron[k]){x.strokeStyle=K.line;x.lineWidth=1;x.stroke()}}
  const d=R*.36;dash(x,[[cx-d,cy],[cx+d,cy]],K.ink,2);for(const[s,n]of[[-d,'A'],[d,'B']]){tri(x,cx+s,cy,11,K.hot,K.bg);txt(x,n,cx+s,cy-18,K.ink,'center')}
  txt(x,L('Noise directions','Arah noise'),cx,cy+R*.42,K.ink,'center');
  const[y,W,Hh]=fit('r2'),X=t=>W/2+t/16*(W/2-4),o=rSum(ron),mx=Math.max(...rBase);y.fillStyle=K.ant;y.globalAlpha=.14;for(const s of[-1,1])y.fillRect(X(s*RT)-W*.06,0,W*.12,Hh-20);y.globalAlpha=1;
  for(let k=0;k<RS;k++){const a=(k+.5)*TAU/RS,yy=Hh*.09+k/RS*Hh*.58,t0=-RT*Math.cos(a);if(ron[k])line(y,Array.from({length:50},(_,i)=>{const t=t0-4+i*8/49;return[X(t),yy-ricker(t-t0)*Hh*.025]}),mix(K.soft,K.ant,(Math.abs(Math.cos(a))-.6)*2.6),1.4)}
  txt(y,'B→A',X(-RT),13,K.ink,'center');txt(y,'A→B',X(RT),13,K.ink,'center');const Y=v=>Hh*.83-v/mx*Hh*.1;line(y,[[0,Y(0)],[W,Y(0)]],K.line,1);line(y,o.map((v,i)=>[X((i-160)*.1),Y(v)]),K.ink,2.6);txt(y,L('Sum','Jumlah'),2,Hh*.73,K.ink);for(const t of[-10,0,10])txt(y,t+(t===10?' s':''),X(t),Hh-4,K.ink,'center');
  const B1=rPk(rBase,1),p=rPk(o,1),q=rPk(o,-1);set('r-a',num(p.a/B1.a*100)+'%');set('r-b',num(q.a/B1.a*100)+'%');const best=p.a>q.a?p.t-B1.t:-(q.t+B1.t);set('r-t',Math.max(p.a,q.a)>B1.a*.2?num(Math.abs(best),1)+' s':L('no arrival','tidak ada'))}
// noise from the left passes A first, so it feeds the A→B (positive lag) side
const rAt=(x,y,w,h)=>Math.floor(((Math.atan2(y-h/2,x-w/2)+TAU)%TAU)/TAU*RS)%RS;
drag('r1',{hit:(x,y,w,h)=>{const r=Math.hypot(x-w/2,y-h/2);return r>w*.3&&r<w*.53},move(x,y,w,h,first){const k=rAt(x,y,w,h);if(first){delete tw.ring;rset=!ron[k]}if(ron[k]!==rset){ron[k]=rset;press('r-p','');drawR()}else if(first)drawR()}});
seg('r-p',v=>{const to=ron.map((_,k)=>{const c=Math.cos((k+.5)*TAU/RS);return v==='all'||(v==='side'&&Math.abs(c)<.75)||(v==='line'&&Math.abs(c)>.85)||(v==='east'&&c>.2)}),a=ron.slice();tween('ring',700,p=>{ron=to.map((q,k)=>k<p*RS?q:a[k]);drawR()})});

/* ---------- stack ---------- */
const SN=[1,2,3,5,8,12,20,30,50,80,120,200,300,400],SP=[2,3,4,5,6,7,8,9,10],SD=20;let SV,snap=[],fold=false,fq=0;
function drawS(){const[x,w,h]=fit('s1'),i=Math.min(val('s-n'),snap.length-1);if(i<0){txt(x,L('Stacking…','Menghitung…'),8,h/2,K.ink);return}const{R,I}=snap[i],c=synth(R,I),t1=SD/UMAX,t2=SD/UMIN;
  const o=1-fq,av=k=>(c[200+k]+c[200-k])/2,X=(t,s=1)=>t<0?X(-t,-1):o*(w/2+s*t/50*(w/2-6))+fq*(6+t/50*(w-12)),side=s=>Array.from({length:201},(_,k)=>[LAG(200+k),o*c[200+s*k]+fq*av(k),s]),m=c.reduce((a,q)=>Math.max(a,Math.abs(q)),0)*o+fq*Math.max(...Array.from({length:201},(_,k)=>Math.abs(av(k))));
  x.fillStyle=K.ant;x.globalAlpha=.16;for(const s of fold?[1]:[-1,1]){const a=X(t1,s),b=X(t2,s);x.fillRect(Math.min(a,b),16,Math.abs(b-a),h-40)}x.globalAlpha=1;for(const s of[-1,1])line(x,side(s).map(([t,q])=>[X(t,s),h*.48-q/m*h*.36]),s<0&&fq?K.ant:K.ink,2);for(const t of fold?[0,10,20,30,40]:[-40,-20,0,20,40])txt(x,t+(t===40?' s':''),X(t),h-4,K.ink,'center');
  const f=synth(R,Float64Array.from(I,(q)=>fold?0:q)),sn=Virtual.snr(f,SD);
  const ts=Array.from({length:180},(_,k)=>k*.28),per=SP.map(T=>{const e=envAt(R,T,16,ts),s=Math.max(...e.filter((_,k)=>ts[k]>=t1*.9&&ts[k]<=t2)),n=e.filter((_,k)=>ts[k]>t2+3);return s/Math.sqrt(n.reduce((a,b)=>a+b*b,0)/n.length)});
  const[y,W,H2]=fit('s2'),l=34,mx=Math.max(24,...per)*1.05,Y=q=>H2-40-q/mx*(H2-52),bw=(W-l)/SP.length;per.forEach((q,k)=>{y.fillStyle=q>=10?K.ant:K.line;y.fillRect(l+k*bw+4,Y(q),bw-8,H2-40-Y(q));txt(y,SP[k],l+(k+.5)*bw,H2-22,K.ink,'center')});dash(y,[[l,Y(10)],[W,Y(10)]],K.hot,2);txt(y,'10',l-6,Y(10)+5,K.hot,'right');txt(y,L('Period (s)','Periode (s)'),l+(W-l)/2,H2-4,K.ink,'center');vtxt(y,'SNR',11,H2/2-14,K.ink);
  set('s-no',num(SN[i]));set('s-r',num(sn.snr,1));set('s-k',per.filter(q=>q>=10).length+L(' of ',' dari ')+SP.length)}
slide(['s-n'],()=>drawS());$('s-f').onclick=()=>{fold=!fold;$('s-f').classList.toggle('on',fold);$('s-f').setAttribute('aria-pressed',fold);const a=fq;tween('fold',800,p=>{fq=a+(fold-a)*p;drawS()})};
const SB=[['Way Ratai',7],['California',30],['Hululais',30],['Lombok',38],['La Palma',60,'30–60'],['Agung–Batur',60],['Central Java|Jawa Tengah',150],['Merapi',300],['Lusi',300],['Ebeko',365]].sort((a,b)=>a[1]-b[1]);
const sBars=()=>{$('s-b').innerHTML=SB.map(([n,d,t])=>{const[a,b]=n.split('|');return`<div><span>${L(a,b||a)}</span><i style="width:${d/365*58}%"><span>${d>=300?'± ':''}${t||d} ${L('days','hari')}</span></i></div>`}).join('')};

/* ---------- period and depth ---------- */
function drawDp(){const[x,w,h]=fit('dp'),T=val('d-t'),l=40,H=h-44,W=w-l-10,zm=8,Y=z=>8+z/zm*H;
  const cur=T=>{const la=cPh(1/T)*T,p=[];for(let i=0;i<=80;i++){const z=zm*i/80;p.push([l+W*.94*(3*z/la)*Math.exp(1-3*z/la),Y(z)])}return p},la=cPh(1/T)*T;
  for(const q of[2,4,6,8,10])line(x,cur(q),K.line,2);
  x.fillStyle=K.anat;x.globalAlpha=.18;x.fillRect(l,Y(la/3),W,Y(la/2)-Y(la/3));x.globalAlpha=1;line(x,cur(T),K.anat,4);line(x,[[l,8],[l+W,8]],K.ink,2);line(x,[[l,8],[l,8+H]],K.ink,1);
  for(const z of[0,2,4,6,8])txt(x,z,l-6,Y(z)+(z?5:8),K.ink,'right');txt(x,'λ/3–λ/2',l+8,Y(la/2)+18,K.anat);
  txt(x,L('Sensitivity →','Sensitivitas →'),l,h-6,K.ink);x.save();x.translate(12,8+H/2);x.rotate(-Math.PI/2);txt(x,L('Depth (km)','Kedalaman (km)'),0,0,K.ink,'center');x.restore();
  $('d-to').textContent=num(T,2)+' s';$('d-l').textContent=num(la,1)+' km';$('d-z').textContent=num(la/3,1)+'–'+num(la/2,1)+' km';$('d-m').textContent=num(3*la,1)+' km'}
function drawDr(){const[x,w,h]=fit('dr'),T=val('d-t'),la=cPh(1/T)*T,X=q=>10+q/12*(w-20),Y=z=>30+z/8*(h-44),u=(w-20)/12*.36;for(let z=0;z<=8;z+=.5)for(let q=0;q<=12;q+=.75){const e=Math.exp(-TAU*z/la*.62),p=TAU*q/la-clock*TAU/Math.max(1.6,T*.6);dot(x,X(q)+u*.75*e*Math.sin(p),Y(z)-u*e*Math.cos(p),z?2.6+1.6*e:4.2,mix(K.line,K.ant,e*1.6))}
  dash(x,[[0,Y(la/3)],[w,Y(la/3)]],K.anat,2);dash(x,[[0,Y(la/2)],[w,Y(la/2)]],K.anat,2)}
slide(['d-t'],()=>{drawDp();if(still)drawDr()});
/* ---------- FTAN ---------- */
let FV={},fP=[],fT=5,fShow=false;const F0=2,F1=10,U0=.35,U1=1.6,FG={l:44,t:8,b:40};
const fv=()=>{const d=val('f-d');return FV[d]||(FV[d]=new Virtual(d).run(180))};
const fLim=d=>{let t=2;while(t<12&&d>=3*cPh(1/t)*t)t+=.05;return t};
const fEnv=(R,d,T,al)=>envAt(R,T,al,Array.from({length:70},(_,j)=>d/(U1-(U1-U0)*(j+.5)/70)));
let fImg,fKey;
function drawF(){const d=val('f-d'),al=val('f-a'),V=fv(),[x,w,h]=fit('f1'),W=w-FG.l-6,H=h-FG.t-FG.b,X=T=>FG.l+(T-F0)/(F1-F0)*W,Y=u=>FG.t+(U1-u)/(U1-U0)*H,k=d+'/'+al;
  if(fKey!==k){fImg=Array.from({length:49},(_,i)=>{const e=fEnv(V.R,d,F0+(F1-F0)*(i+.5)/49,al),m=Math.max(...e);return e.map(v=>v/m)});fKey=k}
  fImg.forEach((e,i)=>e.forEach((v,j)=>{x.fillStyle=mix(K.pan,K.ant,v**2.2);x.fillRect(FG.l+i*W/49,FG.t+j*H/70,W/49+.6,H/70+.6)}));
  const tc=fLim(d);if(tc<F1){x.save();x.beginPath();x.rect(X(Math.max(tc,F0)),FG.t,W,H);x.clip();x.globalAlpha=.4;for(let q=-H;q<W+H;q+=12)line(x,[[FG.l+q,FG.t+H],[FG.l+q+H,FG.t]],K.ink,1.2);x.restore()}
  if(fShow)line(x,Array.from({length:60},(_,i)=>{const T=F0+(F1-F0)*i/59;return[X(T),Y(uGr(1/T))]}),K.ink,3);
  const pts=fP.map((u,i)=>[X(F0+i*.25),u?Y(u):NaN]);line(x,pts,K.hot,3);for(const p of pts)if(isFinite(p[1]))dot(x,...p,4,K.hot,K.bg);
  for(const q of[2,4,6,8,10])txt(x,q,X(q)-(q===10?6:0),h-22,K.ink,'center');for(const q of[.5,1,1.5])txt(x,num(q,1),FG.l-6,Y(q)+5,K.ink,'right');txt(x,L('Period (s)','Periode (s)'),FG.l+W/2,h-4,K.ink,'center');vtxt(x,'U (km/s)',12,FG.t+H/2,K.ink);
  const[y,W2,H2]=fit('f2'),ts=Array.from({length:320},(_,i)=>i/320*(d/U0*1.05)),wv=envAt(V.R,fT,al,ts,true),en=envAt(V.R,fT,al,ts),m=Math.max(...en),XT=t=>t/ts[319]*W2;line(y,ts.map((t,i)=>[XT(t),H2*.5-wv[i]/m*H2*.32]),K.ink,1.3);for(const s of[1,-1])line(y,ts.map((t,i)=>[XT(t),H2*.5-s*en[i]/m*H2*.32]),K.ant,2);const pk=fP[Math.round((fT-F0)/.25)];if(pk)line(y,[[XT(d/pk),4],[XT(d/pk),H2-18]],K.hot,3);
  txt(y,'T = '+num(fT,2)+' s',W2-2,14,K.ink,'right');txt(y,'0',2,H2-3,K.ink);txt(y,num(ts[319])+' s',W2-2,H2-3,K.ink,'right');
  set('f-do',d+' km');set('f-ao',al);let e=[],o=[];fP.forEach((u,i)=>{if(!u)return;const T=F0+i*.25,q=Math.abs(u/uGr(1/T)-1)*100;(T<=tc?e:o).push(q)});const av=a=>a.length?num(a.reduce((p,q)=>p+q,0)/a.length,1)+'%':'–';set('f-n',e.length+o.length+' / 33');set('f-e',av(e));set('f-o',av(o))}
let fl;drag('f1',{hit:(x,y,w,h)=>x>FG.l&&y<h-FG.b,move(x,y,w,h,first){const i=clamp(Math.round((x-FG.l)/(w-FG.l-6)*32),0,32),u=clamp(U1-(y-FG.t)/(h-FG.t-FG.b)*(U1-U0),U0,U1);if(first){fl=null;delete tw.pick}const a=fl||[i,u],n=Math.abs(i-a[0]);for(let q=0;q<=n;q++){const t=n?q/n:1;fP[Math.round(a[0]+(i-a[0])*t)]=a[1]+(u-a[1])*t}for(let q=0;q<33;q++)fP[q]=fP[q]||0;fl=[i,u];fT=F0+i*.25;drawF()}});
$('f-cl').onclick=()=>{delete tw.pick;fP=[];drawF()};$('f-tr').onclick=()=>{fShow=!fShow;$('f-tr').classList.toggle('on',fShow);$('f-tr').setAttribute('aria-pressed',fShow);drawF()};
$('f-au').onclick=()=>{const d=val('f-d'),al=val('f-a'),V=fv();fP=Array.from({length:33},(_,i)=>{const e=fEnv(V.R,d,F0+i*.25,al),j=e.indexOf(Math.max(...e));return U1-(U1-U0)*(j+.5)/70});const a=fP;tween('pick',1100,p=>{const n=Math.max(1,Math.round(p*33));fP=a.map((u,i)=>i<n?u:0);fT=F0+(n-1)*.25;drawF()})};
slide(['f-a'],()=>drawF());slide(['f-d'],()=>{set('f-do',val('f-d')+' km')});settle(['f-d'],()=>{delete tw.pick;fP=[];drawF()});

/* ---------- depth ---------- */
const DD=[.4,.9,1.8],DT=Array.from({length:13},(_,i)=>.6*(9/.6)**(i/12)),TRUE=[.62,1.25,2.05,2.95],DU=TRUE.map((_,i)=>0);let dObs,fitM=[],dN=0,dRun=false,dTrue=false;
const dCurve=b=>DT.map(T=>groupU(T,DD,b)),dMis=(u,o)=>{let s=0;for(let i=0;i<o.length;i++){if(!isFinite(u[i]))return 99;s+=((u[i]-o[i])/(.03*o[i]))**2}return Math.sqrt(s/o.length)};
const dNow=()=>[1,2,3,4].map(i=>val('v-'+i)),ZM=5,dStep=(b,X,Y)=>{const z=[0,.4,1.3,3.1,ZM],p=[];b.forEach((v,i)=>p.push([X(v),Y(z[i])],[X(v),Y(z[i+1])]));return p};
function drawD(){if(!dObs)return;const b=dNow(),u=dCurve(b),[x,w,h]=fit('d1'),l=38,X=v=>l+v/4*(w-l-6),Y=z=>8+z/ZM*(h-50);
  for(const[m]of fitM){x.globalAlpha=.16;line(x,dStep(m,X,Y),K.ink,1.5)}x.globalAlpha=1;for(const z of[.4,1.3,3.1])dash(x,[[l,Y(z)],[w-6,Y(z)]],K.line,1);line(x,[[l,8],[l,Y(ZM)],[w-6,Y(ZM)]],K.ink,1);
  if(dTrue)line(x,dStep(TRUE,X,Y),K.hot,4);line(x,dStep(b,X,Y),K.ant,4);[0,.4,1.3,3.1].forEach((z,i)=>dot(x,X(b[i]),Y((z+[.4,1.3,3.1,ZM][i])/2),10,K.ant,K.bg));
  for(const z of[0,1,2,3,4,5])txt(x,z,l-6,Y(z)+(z?5:10),K.ink,'right');for(const v of[1,2,3,4])txt(x,v,X(v)-(v===4?6:0),h-22,K.ink,'center');txt(x,'Vs (km/s)',l+(w-l)/2,h-4,K.ink,'center');vtxt(x,L('Depth (km)','Kedalaman (km)'),12,h/2-20,K.ink);
  const[y,W,H]=fit('d2'),l2=40,LX=T=>l2+Math.log(T/.55)/Math.log(9.6/.55)*(W-l2-6),um=3.2,UY=q=>8+(1-q/um)*(H-50);for(const[,c]of fitM){y.globalAlpha=.14;line(y,c.map((q,i)=>[LX(DT[i]),UY(q)]),K.ink,1.5)}y.globalAlpha=1;
  line(y,u.map((q,i)=>[LX(DT[i]),UY(q)]),K.ant,4);dObs.forEach((q,i)=>{line(y,[[LX(DT[i]),UY(q*.97)],[LX(DT[i]),UY(q*1.03)]],K.hot,2);dot(y,LX(DT[i]),UY(q),5,K.hot,K.bg)});line(y,[[l2,8],[l2,UY(0)],[W-6,UY(0)]],K.ink,1);
  for(const q of[0,1,2,3])txt(y,q,l2-6,UY(q)+5,K.ink,'right');for(const T of[.6,1,2,5,9])txt(y,num(T,T<1?1:0),LX(T),H-22,K.ink,'center');txt(y,L('Period (s)','Periode (s)'),l2+(W-l2)/2,H-4,K.ink,'center');vtxt(y,'U (km/s)',12,H/2-20,K.ink);
  b.forEach((v,i)=>set('v-'+(i+1)+'o',num(v,2)+' km/s'));set('v-m',num(Math.min(99,dMis(u,dObs)),1));set('v-c',num(dN));set('v-k',num(fitM.length));$('v-go').firstElementChild&&($('v-go').innerHTML=dRun?T('Stop','Berhenti'):T('Let the computer search','Biarkan komputer mencari'))}
const LIM=[[.3,2],[.5,3],[.8,3.4],[1.5,3.8]];
function dSearch(){const r=rng(dN+7);let cur=dNow(),cm=dMis(dCurve(cur),dObs);const step=()=>{if(!dRun||pageOf(location.hash.slice(1))!=='ant'){dRun=false;drawD();return}const t=performance.now();while(performance.now()-t<16){const heat=Math.max(.05,.35*Math.exp(-dN/220)),b=cur.map((v,i)=>clamp(v+gauss(r)*heat*(.5+i*.25),...LIM[i]));dN++;const u=dCurve(b),m=dMis(u,dObs);if(m<cm||r()<Math.exp((cm*cm-m*m)*(cm<1.5?2:.8))){cur=b;cm=m;if(m<1.25&&fitM.length<140)fitM.push([b,u])}}
  cur.forEach((v,i)=>$('v-'+(i+1)).value=v);if(dN>1500||fitM.length>=140)dRun=false;drawD();if(dRun)requestAnimationFrame(step)};step()}
$('v-go').onclick=()=>{dRun=!dRun;if(dRun){fitM=[];dN=0;dSearch()}else drawD()};$('v-tr').onclick=()=>{dTrue=!dTrue;$('v-tr').classList.toggle('on',dTrue);$('v-tr').setAttribute('aria-pressed',dTrue);drawD()};
slide(['v-1','v-2','v-3','v-4'],()=>drawD());let dg=0;drag('d1',{move(x,y,w,h,first){const z=(y-8)/(h-50)*ZM;if(first)dg=z<.4?1:z<1.3?2:z<3.1?3:4;$('v-'+dg).value=(x-38)/(w-44)*4;drawD()}});

/* ---------- plan ---------- */
let nr=3;function drawN(){const z=val('n-z'),v=val('n-v'),n=val('n-n'),la=2.5*z,D=nr*la,[x,w,h]=fit('n1'),span=D*1.12,S=(w-20)/span,gy=46,zmax=(h-gy-28)/S,vex=zmax<z*1.5?(h-gy-28)/(z*1.6*S):1,Y=q=>gy+q*S*vex;
  x.fillStyle=K.bg;x.fillRect(0,gy,w,h-gy-26);const X=q=>10+(q+D*.06)*S,sg2=g=>(3*g/la)*Math.exp(1-3*g/la),zb=(h-gy-26)/(S*vex);for(let i=0;i<60;i++){const q=zb*i/60;x.fillStyle=mix(K.pan,K.ant,sg2(q)*.85);x.fillRect(X(0),Y(q),D*S,(h-gy-26)/60+.7)}
  x.fillStyle=K.ink;x.fillRect(0,gy-2,w,3);dash(x,[[0,Y(z)],[w,Y(z)]],K.hot,3);{const q='target '+num(z,1)+' km',m=x.measureText(q).width;x.fillStyle=K.hot;x.fillRect(w-m-16,Y(z)-26,m+14,24);txt(x,q,w-9,Y(z)-9,K.bg,'right')}
  const m=Math.max(2,Math.round(Math.sqrt(n)));for(let i=0;i<m;i++)tri(x,X(D*i/(m-1)),gy-12,8,K.ink);const wy=gy-34;line(x,Array.from({length:240},(_,i)=>[X(D*i/239),wy+Math.sin(i/239*nr*TAU)*9]),K.ant,2.4);
  line(x,[[X(0),h-14],[X(D),h-14]],K.ink,2);const s=num(D,D<10?1:0)+' km = '+num(nr,nr%1?1:0)+' λ',mw=x.measureText(s).width;x.fillStyle=K.pan;x.fillRect(X(D/2)-mw/2-6,h-24,mw+12,20);txt(x,s,X(D/2),h-9,K.ink,'center');if(vex>1.02){txt(x,L('depth stretched ','kedalaman diperbesar ')+num(vex,1)+'×',14,h-34,dark()?K.ink:'#fff')}
  set('n-zo',num(z,1)+' km');set('n-vo',num(v,1)+' km/s');set('n-no',n);set('n-l',num(la,1)+' km');set('n-t',num(la/v,1)+' s');set('n-d',num(D,1)+' km');set('n-p',num(n*(n-1)/2));set('n-s',num(D/Math.sqrt(2)/Math.sqrt(n),1)+' km')}
slide(['n-z','n-v','n-n'],()=>drawN());seg('n-r',v=>{nr=+v;drawN()});

/* ---------- workflow chart, black on white ---------- */
function flow(){const cx=[70,200,330,460],cy=[118,268,418,568],B=84,o=[];
  const t=(x,y,s)=>{const a=s.split('|');return a.map((q,i)=>`<text x="${x}" y="${y+5+(i-(a.length-1)/2)*15}" text-anchor="middle" stroke="none" fill="#000">${q}</text>`).join('')};
  const box=(c,r,s)=>`<rect x="${cx[c]-42}" y="${cy[r]-42}" width="84" height="84" fill="#fff"/>`+t(cx[c],cy[r],s),par=(c,r,s)=>`<path d="M${cx[c]-36} ${cy[r]-32}H${cx[c]+54}L${cx[c]+36} ${cy[r]+32}H${cx[c]-54}Z" fill="#fff"/>`+t(cx[c],cy[r],s),
   el=(x,y,s)=>`<ellipse cx="${x}" cy="${y}" rx="44" ry="20" fill="#fff"/>`+t(x,y,s),ar=d=>`<path d="${d}" fill="none" marker-end="url(#ah)"/>`,E=(c,r,p)=>cx[c]+(p?45:42);
  const st=[L('Shared|processing','Pengolahan|bersama'),'ANT','ANAT',L('Resolution and|interpretation','Resolusi dan|interpretasi')];
  st.forEach((s,r)=>o.push(`<rect x="8" y="${cy[r]-56}" width="532" height="112" fill="none" stroke-dasharray="3 4"/><g font-weight="700" font-size="15">${t(652,cy[r],s)}</g>`));
  o.push(ar(`M70 42V${cy[0]-32}`),el(70,22,L('Start','Mulai')),par(0,0,L('Continuous|noise','Noise|kontinu')),box(1,0,L('Pre-|processing','Pra-|pengolahan')),box(2,0,L('Correlate|and stack','Korelasi|dan|stacking')),par(3,0,'EGF'),
   box(0,1,L('FTAN|dispersion','Dispersi|FTAN')),box(1,1,L('Group|velocity|maps','Peta|kecepatan|grup')),box(2,1,L('Vs depth|inversion','Inversi|kedalaman|Vs')),par(3,1,L('3-D Vs','Vs 3D')),
   box(0,2,L('Coda|Qc','Qc|koda')),box(1,2,L('1/Qc maps|(kernel)','Peta 1/Qc|(kernel)')),box(2,2,L('Depth|inversion','Inversi|kedalaman')),par(3,2,L('3-D 1/Qc','1/Qc 3D')),
   box(3,3,L('Resolution|tests','Uji|resolusi')),box(2,3,L('Joint|reading','Interpretasi|gabungan')),el(cx[1],cy[3],L('End','Selesai')));
  for(let r=0;r<3;r++)o.push(ar(`M${E(0,r,!r)} ${cy[r]}H${E(1,r)-84}`),ar(`M${E(1,r)} ${cy[r]}H${E(2,r)-84}`),ar(`M${E(2,r)} ${cy[r]}H${cx[3]-45}`));
  o.push(ar(`M460 ${cy[0]+32}V193H70V${cy[1]-42}`),ar(`M70 193H-8V${cy[2]}H28`),ar(`M460 ${cy[1]+32}V343H330V${cy[2]-42}`),ar(`M460 ${cy[2]+32}V${cy[3]-42}`),ar(`M505 ${cy[1]}H560V${cy[3]}H502`),ar(`M418 ${cy[3]}H372`),ar(`M288 ${cy[3]}H244`));
  $('flow').innerHTML=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#000"/></marker></defs><g transform="translate(24 0)" stroke="#000" stroke-width="1.5" font-family="Helvetica,Arial,sans-serif" font-size="13">${o.join('')}</g>`}

const paint=paintLab('ant-paint','ray');
START.ant=()=>{xNew();const r=rng(3);dObs=dCurve(TRUE).map(u=>u*(1+.012*gauss(r)));
  const mk=recordMaker();slices(()=>{const q=mk.next();if(!q.done)RE.push(q.value);return!q.done},()=>{pBusy=false;if(cur==='ant')drawP()});
  SV=new Virtual(SD,0,5);slices(()=>{SV.win();if(SN.includes(SV.n)){snap.push({R:SV.R.slice(),I:SV.I.slice()});if(SV.n===SN[val('s-n')]&&cur==='ant')drawS()}return SV.n<400},()=>cur==='ant'&&drawS());
  if(!still){anim('t1',d=>{if(HP<2.6){HP+=d;drawT1()}});anim('dr',drawDr);HP=0}
  anim('x1',()=>{if(xauto){xl=Math.min(12,xl+.1);drawX();if(xl>=12){xauto=0;xl=(xc.indexOf(1)-120)*XDT;drawX()}}})};
onDraw('ant',hero,flow,drawDp,drawDr,drawP,drawX,drawR,drawS,sBars,drawF,paint,drawD,drawN);
}
