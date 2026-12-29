// Basics page: title and section rail.

{
  const RAIL_LINKS = [
    ['b-locate', 'Locating', 'Lokasi gempa'],
    ['b-wave', 'Speed', 'Kecepatan'],
    ['b-types', 'Surface waves', 'Gelombang permukaan'],
    ['b-sensor', 'Sensors', 'Sensor'],
    ['b-earth', 'Inside the Earth', 'Interior Bumi'],
    ['b-rock', 'Fading', 'Peluruhan'],
    ['b-noise', 'Noise', 'Noise'],
    ['b-virtual', 'Noise to signal', 'Noise ke sinyal'],
    ['terms', 'Terms', 'Istilah'],
    ['basics-sources', 'Sources', 'Sumber'],
  ];

  addToPage(
    'basics',
    `<section class="band poster" id="basics-top">
        <div class="in">
          <div class="head">
            <h1>${T('The basics in detail', 'Dasar seismologi secara rinci')}</h1>
            <p class="lead">${T('The eight home lessons again, this time with the equations behind them, what they leave out, and a full lab for each. No earlier course is needed.', 'Kedelapan pelajaran di beranda dibahas lagi, kali ini dengan persamaannya, hal yang belum tercakup, dan satu lab lengkap untuk masing-masing. Tidak perlu kuliah pendahuluan.')}</p>
          </div>
        </div>
      </section>
      <nav class="rail" aria-label="${translate('Basics')}">
        <div class="in">${RAIL_LINKS.map(([h, e, i]) => `<a href="#${h}">${T(e, i)}</a>`).join('')}</div>
      </nav>`,
  );
}
