// Long waves reach deeper.

{
  addToPage(
    'ant',
    labSection(
      'ant-reach',
      ['Long waves reach deeper', 'Gelombang panjang menembus lebih dalam'],
      P(
        'A Rayleigh wave fades with depth over a distance set by its wavelength. Rock is usually stiffer below, so long periods travel faster. This is dispersion, and it lets a measurement at the surface carry information about depth.',
        'Gerakan gelombang Rayleigh berkurang terhadap kedalaman, dan jangkauannya ditentukan oleh panjang gelombang. Batuan umumnya lebih kaku di bagian dalam, sehingga periode panjang merambat lebih cepat. Sifat ini disebut dispersi, dan melalui dispersi pengukuran di permukaan membawa informasi kedalaman.',
      ) +
        P(
          'Slide the period and watch how deep the grains still move. Below about a fifth of a wavelength they roll the other way (Shearer, 2019).',
          'Geser periodenya dan amati sampai kedalaman berapa butiran masih bergerak. Di bawah sekitar seperlima panjang gelombang, arah putarannya berbalik (Shearer, 2019).',
          'try',
        ),
      `<div class="two">${canvasTag('dr', 'height:340px', 'Grains rolling in ellipses that shrink with depth')}${canvasTag('dp', 'height:340px', 'Depth sensitivity for the chosen period')}</div><div class="ctl">${slider('d-t', 'Period T', 'Periode T', 2, 10, 0.05, 4)}</div>` +
        readouts([
          ['d-l', 'wavelength', 'panjang gelombang'],
          ['d-z', 'rough depth, λ/3 to λ/2', 'perkiraan kedalaman, λ/3 sampai λ/2', 'anat'],
          ['d-m', 'station spacing needed, 3λ', 'jarak stasiun minimum, 3λ'],
        ]) +
        P(
          'Simplified sensitivity, peaking at λ/3. Real kernels are computed from a velocity model, for example with disba. The grain motion is for uniform rock and is enlarged.',
          'Sensitivitas yang disederhanakan, dengan puncak pada λ/3. Kernel sebenarnya dihitung dari model kecepatan, misalnya dengan disba. Gerakan butiran dihitung untuk batuan homogen dan diperbesar.',
          'note',
        ),
    ),
  );

  // sensitivity against depth for the chosen period
  function drawSensitivity() {
    const [ctx, width, height] = openCanvas('dp');
    const T = sliderValue('d-t');
    const l = 40;
    const H = height - 44;
    const W = width - l - 10;
    const zm = 8;
    const toY = z => 8 + (z / zm) * H;
    const cur = T => {
      const la = phaseVelocity(1 / T) * T;
      const p = [];
      for (let i = 0; i <= 80; i++) {
        const z = (zm * i) / 80;
        p.push([l + W * 0.94 * ((3 * z) / la) * Math.exp(1 - (3 * z) / la), toY(z)]);
      }
      return p;
    };
    const la = phaseVelocity(1 / T) * T;
    for (const q of [2, 4, 6, 8, 10]) {
      drawLine(ctx, cur(q), theme.line, 2);
    }
    ctx.fillStyle = theme.anat;
    ctx.globalAlpha = 0.18;
    ctx.fillRect(l, toY(la / 3), W, toY(la / 2) - toY(la / 3));
    ctx.globalAlpha = 1;
    drawLine(ctx, cur(T), theme.anat, 4);
    drawLine(
      ctx,
      [
        [l, 8],
        [l + W, 8],
      ],
      theme.ink,
      2,
    );
    drawLine(
      ctx,
      [
        [l, 8],
        [l, 8 + H],
      ],
      theme.ink,
      1,
    );
    for (const z of [0, 2, 4, 6, 8]) {
      drawText(ctx, z, l - 6, toY(z) + (z ? 5 : 8), theme.ink, 'right');
    }
    drawText(ctx, 'λ/3–λ/2', l + 8, toY(la / 2) + 18, theme.anat);
    drawText(ctx, L('Sensitivity →', 'Sensitivitas →'), l, height - 6, theme.ink);
    ctx.save();
    ctx.translate(12, 8 + H / 2);
    ctx.rotate(-Math.PI / 2);
    drawText(ctx, L('Depth (km)', 'Kedalaman (km)'), 0, 0, theme.ink, 'center');
    ctx.restore();
    $('d-to').textContent = formatNumber(T, 2) + ' s';
    $('d-l').textContent = formatNumber(la, 1) + ' km';
    $('d-z').textContent = formatNumber(la / 3, 1) + '–' + formatNumber(la / 2, 1) + ' km';
    $('d-m').textContent = formatNumber(3 * la, 1) + ' km';
  }

  // grains rolling below the surface as the wave passes
  function drawDepthMotion() {
    const [ctx, width, height] = openCanvas('dr');
    const T = sliderValue('d-t');
    const la = phaseVelocity(1 / T) * T;
    const toX = q => 10 + (q / 12) * (width - 20);
    const toY = z => 30 + (z / 8) * (height - 44);
    const u = ((width - 20) / 12) * 0.36;
    for (let z = 0; z <= 8; z += 0.5) {
      for (let q = 0; q <= 12; q += 0.75) {
        const [m, e] = rayleighMotion(z / la);
        const p = (TAU * q) / la - (clock * TAU) / Math.max(1.6, T * 0.6);
        drawDot(
          ctx,
          toX(q) + u * 1.1 * m * Math.sin(p),
          toY(z) - u * e * Math.cos(p),
          z ? 2.6 + 1.6 * e : 4.2,
          mixColors(theme.line, theme.ant, e * 1.6),
        );
      }
    }
    drawDashed(
      ctx,
      [
        [0, toY(la / 3)],
        [width, toY(la / 3)],
      ],
      theme.anat,
      2,
    );
    drawDashed(
      ctx,
      [
        [0, toY(la / 2)],
        [width, toY(la / 2)],
      ],
      theme.anat,
      2,
    );
  }

  onSlide(['d-t'], () => {
    drawSensitivity();
    if (reducedMotion) {
      drawDepthMotion();
    }
  });

  onStart('ant', () => {
    if (!reducedMotion) {
      animate('dr', drawDepthMotion);
    }
  });

  onDraw('ant', drawSensitivity, drawDepthMotion);
}
