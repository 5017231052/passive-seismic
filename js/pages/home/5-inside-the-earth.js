// Lesson 5: P and S waves through the Earth. Ray paths are simplified, shadow limits are the usual 104° and 140°.

{
  addToPage(
    'home',
    labSection(
      'earth-lab',
      ['5. Waves show the inside of the Earth', '5. Gelombang memperlihatkan interior Bumi'],
      P(
        'The deepest borehole reaches about 12 km. The centre of the Earth is 6,371 km down. Most of what is known about the interior comes from seismic waves, whose speed and strength depend on the rock they pass through.',
        'Lubang bor terdalam hanya mencapai sekitar 12 km, sedangkan pusat Bumi berada pada kedalaman 6.371 km. Sebagian besar pengetahuan tentang interior Bumi diperoleh dari gelombang seismik, karena kecepatan dan kekuatannya bergantung pada batuan yang dilalui.',
      ) +
        P(
          'Shear (S) waves cannot travel through liquid, so none of them cross the outer core. Harold Jeffreys showed in 1926 that this core is liquid, by comparing the stiffness of the mantle with the way the whole Earth responds to the tides.',
          'Gelombang geser (S) tidak dapat merambat dalam cairan, sehingga tidak ada yang menembus inti luar. Harold Jeffreys menunjukkan pada 1926 bahwa inti ini cair, dengan membandingkan kekakuan mantel dan respons seluruh Bumi terhadap pasang surut.',
        ) +
        P(
          'Drag the station around the globe. Where do the two waves stop arriving?',
          'Geser stasiun mengelilingi Bumi. Di mana kedua gelombang tidak lagi tiba?',
          'try',
        ) +
        detailLink('b-earth'),
      `<svg class="grab" id="earth" viewBox="0 0 640 470" role="img" aria-label="${translate('Cross-section of the Earth with mantle, liquid outer core and solid inner core. P and S wave paths run from an earthquake to a movable station.')}"></svg>
<div class="ctl">${slider('e-d', 'Distance from the earthquake', 'Jarak dari gempa', 10, 180, 1, 75)}</div>` +
        readouts([
          ['e-p', 'P wave', 'Gelombang P', 'ant'],
          ['e-s', 'S wave', 'Gelombang S', 'anat'],
        ]) +
        `<p id="e-t" aria-live="polite" style="min-height:4.6em"></p>`,
    ),
  );

  const GLOBE = { x: 320, y: 235, r: 205 };

  // the globe with the paths to a station at the chosen distance
  function drawEarth() {
    const { x: cx, y: cy, r: R } = GLOBE;
    const s = R / 6371;
    const d = sliderValue('e-d');
    const a = (d * Math.PI) / 180;
    const at = (r, b) => [cx + R * r * Math.sin(b), cy - R * r * Math.cos(b)];
    const p = q => q.map(v => v.toFixed(1)).join(' ');
    const C = (r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
    const Q = [at(1, 0), at(1, a)];
    const TT = (x, y, t, c = 'var(--ink)', an = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${c}">${t}</text>`;
    const ray = (rt, off, col) => {
      const c = 2 * rt - Math.cos(a / 2);
      return `<path d="M${p(Q[0])}Q${p(at(c - off, a / 2))} ${p(Q[1])}" fill="none" stroke="${col}" stroke-width="4" class="${off > 0 ? 'rp' : 'rs'}"/>`;
    };
    const direct = d <= 104;
    const core = d >= 140;
    let g = '';
    if (direct) {
      const rt = Math.cos(a / 2) * (1 - (0.12 * d) / 104);
      g = ray(rt, 0.05, 'var(--ant)') + ray(rt, -0.03, 'var(--anat)');
    }
    if (core) {
      const t = (180 - d) / 40;
      const m = at(0.36 * t, a / 2);
      const e1 = at(0.546, 0.16 + 0.3 * t);
      const e2 = at(0.546, a - 0.16 - 0.3 * t);
      g = `<path d="M${p(Q[0])}Q${p(at(0.8, 0.03 + 0.1 * t))} ${p(e1)}Q${p(m)} ${p(e2)}Q${p(at(0.8, a - 0.03 - 0.1 * t))} ${p(Q[1])}" fill="none" stroke="var(--ant)" stroke-width="4" class="rp"/>`;
    }
    if (!direct) {
      g += `<path d="M${p(Q[0])}Q${p(at(0.8, 0.22))} ${p(at(0.553, 0.66))}" fill="none" stroke="var(--anat)" stroke-width="4" class="rs"/><path d="M${p(at(0.553, 0.56))}L${p(at(0.553, 0.76))}" stroke="var(--anat)" stroke-width="8"/>`;
    }
    const arc = (b1, b2, c) =>
      [1, -1]
        .map(
          k =>
            `<path d="M${p(at(1.05, k * b1))}A${R * 1.05} ${R * 1.05} 0 0 ${k > 0 ? 1 : 0} ${p(at(1.05, k * b2))}" fill="none" stroke="${c}" stroke-width="7"/>`,
        )
        .join('');
    const D2 = Math.PI / 180;
    $('earth').innerHTML =
      C(R, 'var(--ink)') +
      C(R - 3, 'light-dark(#f3b58c,#6b3a1f)') +
      C(3480 * s, 'light-dark(#f6d51f,#b79a08)') +
      C(1221 * s, 'light-dark(#fff6bd,#f3e27a)') +
      arc(104 * D2, 140 * D2, 'var(--soft)') +
      TT(cx - R * 0.72, cy + 4, L('Mantle', 'Mantel')) +
      TT(cx, cy + 68, L('Liquid outer core', 'Inti luar, cair'), '#15140c') +
      TT(cx, cy + 5, L('Inner core', 'Inti dalam'), '#15140c') +
      g +
      TT(cx + R * 1.12, cy + R * 1.06, L('P shadow', 'Bayangan P'), 'var(--soft)') +
      TT(cx - R * 1.12, cy + R * 1.06, L('P shadow', 'Bayangan P'), 'var(--soft)') +
      `<path transform="translate(${p(at(1.03, 0))}) scale(1.5)" d="M0-10l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="var(--ink)"/>` +
      TT(cx + 24, 20, L('Earthquake', 'Gempa'), 'var(--ink)', 'start') +
      `<g transform="translate(${p(at(1.06, a))}) rotate(${d})"><path id="e-sta" d="M-15-22h30L0 6z" fill="var(--anat)" stroke="var(--bg)" stroke-width="3"/></g><circle id="e-c1" fill="var(--ant)" stroke="var(--bg)" stroke-width="2.5" r="0"/><circle id="e-c2" fill="var(--anat)" stroke="var(--bg)" stroke-width="2.5" r="0"/>`;
    $('e-do').textContent = d + '°';
    const y = L('arrives', 'tiba');
    const n = L('no arrival', 'tidak tiba');
    $('e-p').textContent = direct || core ? y : n;
    $('e-s').textContent = direct ? y : n;
    $('e-p').dataset.ok = direct || core ? 1 : '';
    $('e-s').dataset.ok = direct ? 1 : '';
    $('e-t').textContent = direct
      ? L(
          'Both waves reach the station through the mantle. The farther the station, the deeper the path.',
          'Kedua gelombang mencapai stasiun melalui mantel. Semakin jauh stasiun, semakin dalam lintasannya.',
        )
      : core
        ? L(
            'P waves cross the liquid core and arrive bent. S waves stop at the core, because liquid cannot be sheared.',
            'Gelombang P menembus inti cair dan tiba dengan arah terbelokkan. Gelombang S berhenti di inti, karena cairan tidak dapat digeser.',
          )
        : L(
            'The shadow zone. The core bends direct P waves away from here, and S waves are stopped by the liquid.',
            'Zona bayangan. Inti membelokkan gelombang P langsung menjauh dari wilayah ini, dan gelombang S dihentikan oleh cairan.',
          );
  }

  onSlide(['e-d'], drawEarth);

  drag('earth', {
    move(x, y, width, height) {
      const u = (x / width) * 640 - GLOBE.x;
      const v = (y / height) * 470 - GLOBE.y;
      $('e-d').value = (Math.abs(Math.atan2(u, -v)) * 180) / Math.PI;
      drawEarth();
    },
  });

  // a P and an S pulse leave the earthquake together, and the station shakes when one arrives
  let pulseTime = 0;

  function movePulses(d) {
    pulseTime = (pulseTime + d / 2.6) % 2.5;
    let j = 0;
    [
      ['.rp', 'e-c1', 1],
      ['.rs', 'e-c2', 0.58],
    ].forEach(([q, c, s]) => {
      const l = $('earth').querySelector(q);
      const e = $(c);
      if (!e) {
        return;
      }
      const u = pulseTime * s;
      if (!l || u > 1) {
        e.setAttribute('r', 0);
      } else {
        const g = l.getPointAtLength(l.getTotalLength() * u);
        e.setAttribute('cx', g.x);
        e.setAttribute('cy', g.y);
        e.setAttribute('r', 10);
      }
      if (l && $(s === 1 ? 'e-p' : 'e-s').dataset.ok && u > 1 && u < 1.35) {
        j += Math.sin(u * 150) * (1.35 - u) * (s === 1 ? 16 : 26);
      }
    });
    $('e-sta')?.setAttribute('transform', `translate(${j.toFixed(1)} 0)`);
  }

  onStart('home', () => {
    if (!reducedMotion) {
      animate('earth', movePulses);
    }
  });

  onDraw('home', drawEarth);
}
