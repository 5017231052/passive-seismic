// End of the home page: a question leads to the method that answers it.

{
  addToPage(
    'home',
    `<section class="band" id="methods">
        <div class="in">
          <div class="head">
            <h2>${T('Next: choose your question, then the method', 'Berikutnya: tentukan pertanyaannya, lalu metodenya')}</h2>
            <p>${TM('Four passive methods use the same seismometers and answer different questions. Pick the one closest to yours.', 'Empat metode pasif menggunakan seismometer yang sama dan menjawab pertanyaan yang berbeda. Pilih pertanyaan yang paling dekat dengan kebutuhan Anda.')}</p>
          </div>
          <div class="seg" id="q-s">
            <button data-v="ant" aria-pressed="false">${T('Where does rock get slow at depth?', 'Di mana batuan menjadi lambat di kedalaman?')}</button>
            <button data-v="anat" aria-pressed="false">${T('Where does rock absorb energy, perhaps through fluid?', 'Di mana batuan menyerap energi, mungkin karena fluida?')}</button>
            <button data-v="meq" aria-pressed="false">${T('Where is rock breaking now?', 'Di mana batuan sedang retak?')}</button>
            <button data-v="hvsr" aria-pressed="false">${T('How thick is the soft soil here?', 'Seberapa tebal lapisan lunak di sini?')}</button>
          </div>
          <div class="doors" id="doors">
            <a href="#ant" data-v="ant" style="background:var(--antbg)"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M20 70L90 20L170 62L270 26M20 70L170 62M90 20L270 26M20 70L270 26" stroke="#ffffff90" stroke-width="2" fill="none"/><path d="M12 63h16l-8 14zM82 13h16l-8 14zM162 55h16l-8 14zM262 19h16l-8 14z" fill="#f6d51f"/></svg><b>ANT</b><p>${TM('Ambient noise tomography. Uses travel times between stations. Gives shear-wave velocity in 3-D.', 'Ambient noise tomography. Menggunakan waktu tempuh antarstasiun. Menghasilkan kecepatan gelombang geser 3D.')}</p><em>${T('Open the ANT page', 'Buka halaman ANT')}</em></a>
            <a href="#anat" data-v="anat" style="background:var(--anatbg)"><svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 50C18 0 30 0 38 50S58 100 68 50S86 10 96 50S114 84 124 50S142 24 152 50S168 70 178 50S194 36 204 50S218 58 228 50H290" stroke="#fff" stroke-width="4" fill="none"/></svg><b>ANAT</b><p>${TM('Ambient noise attenuation tomography. Uses the fading coda. Gives 1/Qc, which responds to fluids and fractures.', 'Ambient noise attenuation tomography. Menggunakan koda yang meluruh. Menghasilkan 1/Qc yang peka terhadap fluida dan rekahan.')}</p><em>${T('Open the ANAT page', 'Buka halaman ANAT')}</em></a>
            <div class="off" data-v="meq">
              <svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><g fill="none" stroke="var(--ink)" stroke-width="3"><circle cx="60" cy="56" r="14"/><circle cx="60" cy="56" r="28" opacity=".5"/><path d="M110 46h22l6-26 8 54 9-60 8 44 6-12h70"/></g><circle cx="60" cy="56" r="6" fill="var(--ink)"/></svg><b>MEQ</b>
              <p>${TM('Microearthquakes. Uses P and S arrivals of tiny events. Shows where fractures open and fluid moves.', 'Gempa mikro. Menggunakan waktu tiba P dan S dari gempa kecil. Menunjukkan lokasi rekahan terbuka dan pergerakan fluida.')}</p><em>${T('Coming soon', 'Segera hadir')}</em>
            </div>
            <div class="off" data-v="hvsr">
              <svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="M10 78C60 76 78 70 96 16C112 66 130 74 170 72S250 76 280 78" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M96 16V84" stroke="var(--ink)" stroke-dasharray="4 5" stroke-width="2"/></svg><b>HVSR</b>
              <p>${TM('Horizontal-to-vertical ratio. Uses one station. Gives the resonance frequency of the soft layer.', 'Rasio horizontal terhadap vertikal. Cukup satu stasiun. Menghasilkan frekuensi resonansi lapisan lunak.')}</p><em>${T('Coming soon', 'Segera hadir')}</em>
            </div>
          </div>
        </div>
      </section>`,
  );

  $('q-s').addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) {
      return;
    }
    const was = b.getAttribute('aria-pressed') === 'true';
    pressChoice('q-s', was ? '' : b.dataset.v);
    document.querySelectorAll('#doors>*').forEach(d => {
      const on = !was && d.dataset.v === b.dataset.v;
      d.classList.toggle('hit', on);
      d.classList.toggle('dim', !was && !on);
    });
  });
}
