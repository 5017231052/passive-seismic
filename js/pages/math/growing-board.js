// First half of every section of The Math: the equation grows one piece at a time.
{
  // Symbols inside the sentences are set as formulas. {…} marks a letter that is also a word or a name.
  const SENTENCE_SYMBOLS = {
    'x²': 'x^2',
    'ε²': '\\varepsilon^2',
    tₙ: 't_n',
    'ω₀': '\\omega_0',
    '√n': '\\sqrt{n}',
    Σ: '\\Sigma',
    Δs: '\\Delta s',
    Δ: '\\Delta',
    ω: '\\omega',
    π: '\\pi',
  };
  const SENTENCE_FORMULAS =
    /(?<![\p{L}\p{N}\ue000-])(2N \+ 1|3 \+ 1|n = x|x = 1|r sin i|sin i|f x \/ v|f t|v\/f|π\/Q|M\/ρ|1\/T|1\/f|2π)(?![\p{L}\p{N}₀])/gu;
  const SINGLE_SYMBOLS =
    /(?<![\p{L}\p{N}\ue000-])(x²|ε²|tₙ|ω₀|√n|Σ|Δs|Δ|ω|π|[dmnkqcpzFMKUR])(?![\p{L}\p{N}\ue001])/gu;

  // \ue000 and \ue001 enclose LaTeX. M() in text/formulas.js draws what stands between them
  const toLatex = text =>
    text
      .replace(/([rfx]) (?=[a-z])/g, '$1\\,')
      .replace('sin', '\\sin')
      .replace('π', '\\pi ')
      .replace('ρ', '\\rho');
  const markSymbols = html =>
    html
      .replace(/\{([^}]+)\}/g, '\ue000$1\ue001')
      .replace(SENTENCE_FORMULAS, text => `\ue000${toLatex(text)}\ue001`)
      .split(/(\ue000[^\ue001]*\ue001)/)
      .map(part =>
        part[0] === '\ue000'
          ? part
          : part.replace(
              SINGLE_SYMBOLS,
              symbol => `\ue000${SENTENCE_SYMBOLS[symbol] || symbol}\ue001`,
            ),
      )
      .join('');

  for (const equation of EQUATIONS) {
    const { stages, scene } = equation.growth;
    const section = $(equation.id);
    const board = $('gw-' + equation.id);
    const plate = board.parentElement;
    const canvasId = 'g-' + equation.id;
    const canvas = $(canvasId);
    const formulaBox = board.querySelector('.big');
    const controls = plate.querySelector('.ctl');
    const numbersLine = plate.querySelector('.nums');
    const nextButton = plate.querySelector('.nxg');
    const text = plate.querySelector('.say');
    const wires = [...board.querySelectorAll('.wires g')];
    const stageButtons = [...section.querySelectorAll('.gro button')];

    const sliderValues = stages.map(({ slider }) => (slider ? slider.start : 0));
    let current = 0;
    let furthest = 0;
    let shownSince = -9;
    let symbols = {};
    let places = {}; // where the scene wants each wire to end
    let layout = null;
    let drawn = 0;

    // 1 for pieces that are already there, 0 for later ones, and a soft rise for the new one
    const reveal = progress => stage =>
      stage < current ? 1 : stage > current ? 0 : progress * progress * (3 - 2 * progress);

    const draw = () => {
      const [ctx, width, height] = openCanvas(canvasId);
      ctx.lineJoin = 'round';
      const progress = reducedMotion ? 1 : clamp((clock - shownSince) / 1.1, 0, 1);
      const time = reducedMotion ? 2.6 : clock;
      const colors = [0, theme.w1, theme.w2, theme.w3, theme.w4, theme.w5, theme.w6];
      places =
        scene(ctx, width, height, current, sliderValues[current], time, colors, reveal(progress)) ||
        {};

      if (!layout || drawn++ % 40 === 0 || reducedMotion) {
        layout = measureBoard(board, canvas, symbols);
      }
      wires.forEach((wire, index) => {
        const from = layout.symbols[index + 1];
        const to = places[index + 1];
        if (!from || !to || !isFinite(to[0] + to[1])) {
          wire.style.display = 'none';
          return;
        }
        drawWire(
          wire,
          from,
          clamp(to[0], 4, layout.width - 4) + layout.left,
          clamp(to[1], 0, canvas.clientHeight) + layout.top,
        );
      });
    };

    const showValues = () => {
      const { slider, numbers } = stages[current];
      const output = controls.querySelector('output');
      if (output) {
        output.textContent = withUnit(sliderValues[current], slider.decimals, slider.unit);
      }
      numbersLine.hidden = !numbers;
      if (numbers) {
        showNumbers(numbersLine, numbers(sliderValues[current]));
      }
      if (reducedMotion) {
        draw();
      }
    };

    const showStage = (index, quiet) => {
      const { latex, text: sentence, slider } = stages[index];
      current = index;
      furthest = Math.max(furthest, index);
      shownSince = clock;
      layout = null;

      text.innerHTML = M(markSymbols(T(...sentence)));
      formulaBox.innerHTML = boardFormula(markStage(latex, true));
      symbols = {};
      board.querySelectorAll('.big [data-v]').forEach(element => {
        symbols[element.dataset.v] ??= element;
      });
      controls.innerHTML = slider
        ? `<label>${T(...slider.name)}<output></output><input type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${sliderValues[index]}"></label>`
        : '';
      stageButtons.forEach((button, position) => {
        button.classList.toggle('off', position > furthest);
        button.setAttribute('aria-current', position === index ? 'step' : 'false');
      });
      const isLast = index === stages.length - 1;
      nextButton.innerHTML =
        (isLast
          ? T('Start again', 'Ulangi dari awal')
          : T('Add the next piece', 'Tambahkan bagian berikutnya')) +
        ` <span dir="ltr">${index + 1}/${stages.length}</span>`;
      showValues();

      if (!quiet && plate.getBoundingClientRect().top < 90) {
        plate.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };

    section.addEventListener('click', event => {
      const button = event.target.closest('[data-g]');
      if (button) {
        showStage(button.dataset.i ? +button.dataset.i : (current + 1) % stages.length);
      }
    });

    controls.addEventListener('input', event => {
      sliderValues[current] = +event.target.value;
      showValues();
    });

    // dragging a point of the scene moves the slider of this stage
    let from = null;
    drag(canvasId, {
      hit: (x, y) =>
        !!stages[current].slider &&
        Object.values(places).some(([a, b]) => Math.hypot(a - x, b - y) < 34),
      move(x, y, width, height, first) {
        if (first) {
          from = [x, sliderValues[current]];
          return;
        }
        const { slider } = stages[current];
        const moved = ((x - from[0]) / width) * (slider.max - slider.min);
        sliderValues[current] = snapToStep(from[1] + moved, slider, slider.min);
        controls.querySelector('input').value = sliderValues[current];
        showValues();
      },
    });

    // laptop: the text stands beside the scene. Phone: above it
    const placeText = () =>
      laptopLayout.matches ? section.querySelector('.gro').before(text) : plate.prepend(text);
    laptopLayout.addEventListener('change', placeText);
    placeText();

    onStart('math', () => {
      showStage(0, true);
      draw();
      if (!reducedMotion) {
        animate(canvasId, draw);
      }
    });
    onDraw('math', () => {
      layout = null;
      draw();
    });
  }
}
