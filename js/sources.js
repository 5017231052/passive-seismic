// Every source, with the pages that use it: b Basics, a ANT, q ANAT, f Field. Loaded last, when all lists exist.

const REFERENCES = [
  [
    'fa',
    'Zulfakriza et al. (2014). Upper crust of central Java. Geophys. J. Int.',
    '10.1093/gji/ggu016',
  ],
  [
    'f',
    'Saygin et al. (2016). Architecture of the Jakarta Basin. Geophys. J. Int.',
    '10.1093/gji/ggv466',
  ],
  [
    'f',
    'Martha et al. (2017). Upper crust beneath East Java and Bali. Geosci. Lett.',
    '10.1186/s40562-017-0080-9',
  ],
  [
    'f',
    'Zulfakriza et al. (2020). Agung-Batur Volcano Complex. Front. Earth Sci.',
    '10.3389/feart.2020.00043',
  ],
  [
    'fa',
    'Sarjan et al. (2021). Upper crust beneath Lombok. Front. Earth Sci.',
    '10.3389/feart.2021.560428',
  ],
  [
    'f',
    'Yudistira et al. (2021). Magma system beneath Merapi. Geophys. J. Int.',
    '10.1093/gji/ggab104',
  ],
  [
    'q',
    'Magrini & Boschi (2021). Surface-wave attenuation from noise. JGR Solid Earth',
    '10.1029/2020JB019865',
  ],
  [
    'abm',
    'Fichtner & Tsai (2019). Theoretical foundations of noise interferometry. In Nakata et al., 2019',
  ],
  [
    'qf',
    'Cupillard et al. (2011). The one-bit noise correlation. Geophys. J. Int. Cited through Cabrera-Pérez et al., 2024',
    '10.1111/j.1365-246x.2010.04923.x',
  ],
  [
    'q',
    'Biot (1956) and Mavko & Nur (1979). Fluid-related loss mechanisms. Cited through Cabrera-Pérez et al., 2024',
  ],
  ['q', 'Weaver (2011). Cited through Zhou et al., 2020', '10.1016/j.crte.2011.07.001'],
  ['b', 'Brush (1980). Discovery of the Earth’s core. Am. J. Phys.', '10.1119/1.12026'],
  ['qm', 'Aki & Chouet (1975). Origin of coda waves. J. Geophys. Res.', '10.1029/jb080i023p03322'],
  [
    'am',
    'Bensen et al. (2007). Processing seismic ambient noise data. Geophys. J. Int.',
    '10.1111/j.1365-246X.2007.03374.x',
  ],
  [
    'a',
    'Cabrera-Pérez et al. (2023). La Palma imaged by ambient noise tomography. Sci. Rep.',
    '10.1038/s41598-023-39910-z',
  ],
  [
    'qf',
    'Cabrera-Pérez et al. (2024). 3-D intrinsic attenuation tomography, La Palma. Sci. Rep.',
    '10.1038/s41598-024-79076-w',
  ],
  [
    'qf',
    'Cabrera-Pérez et al. (2026). Beneath Ebeko Volcano. Sci. Rep.',
    '10.1038/s41598-026-43820-1',
  ],
  [
    'fa',
    'Dwikorianto et al. (2023). Hululais group velocity. J. Geosci. Eng. Environ. Technol.',
    '10.25299/jgeet.2023.8.02-2.13883',
  ],
  [
    'f',
    'Karyanto et al. (2025). Way Ratai with PiGraf prototypes. Rud.-geol.-naft. zb.',
    '10.17794/rgn.2025.2.1',
  ],
  [
    'qf',
    'Lupi et al. (2025). The Lusi geothermal system with ANAT. Geothermics',
    '10.1016/j.geothermics.2025.103369',
  ],
  [
    'af',
    'Shapiro et al. (2005). High-resolution surface-wave tomography. Science',
    '10.1126/science.1108339',
  ],
  [
    'qm',
    'Soergel et al. (2020). Coda-Q from seismic noise. Geophys. J. Int.',
    '10.1093/gji/ggz443',
  ],
  ['a', 'Xia et al. (1999). Near-surface shear-wave velocity. Geophysics', '10.1190/1.1444578'],
  [
    'qf',
    'Zhou et al. (2020). Amplitude and attenuation from noise. Geophys. J. Int.',
    '10.1093/gji/ggaa194',
  ],
  [
    'q',
    'Calvet & Margerin (2013). Lapse-time dependence of coda Q. Bull. Seismol. Soc. Am.',
    '10.1785/0120120239',
  ],
  [
    'qm',
    'Del Pezzo & Ibáñez (2020). Coda-wave imaging with sensitivity kernels. Geosciences',
    '10.3390/geosciences10080304',
  ],
  [
    'baqm',
    'Nakata, Gualtieri & Fichtner, eds. (2019). Seismic Ambient Noise. Cambridge University Press',
  ],
  ['baqm', 'Shearer (2019). Introduction to Seismology, 3rd ed. Cambridge University Press'],
  [
    'am',
    'Ritzwoller & Feng (2019). Pre- and post-processing of ambient noise correlations. In Nakata et al., 2019',
  ],
  ['a', 'Luo et al. (2015). Cited through Ritzwoller & Feng, 2019'],
  [
    'bq',
    'Kremer et al. (2025). Passive seismic methods for geothermal exploration and monitoring. In Mari & Paixach, eds., Geophysics in Geothermal Exploration. EDP Sciences',
    '10.1051/978-2-7598-3752-6.c006',
  ],
];

for (const u of document.querySelectorAll('.src')) {
  u.innerHTML = REFERENCES.filter(s =>
    s[0].includes({ basics: 'b', math: 'm', ant: 'a', anat: 'q', field: 'f' }[u.dataset.p]),
  )
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(
      ([, t, d]) =>
        `<li>${t}${d ? `${t.endsWith('.') ? '' : '.'} <a href="https://doi.org/${d}">doi.org/${d}</a>` : ''}</li>`,
    )
    .join('');
}
