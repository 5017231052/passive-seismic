// Second half of every section of The Math: the finished equation, wired symbol by symbol to its scene.
{
  // names for sliders that move something other than the symbol itself
  const SLIDER_NAMES = {
    n: ['Position in the record', 'Posisi pada rekaman'],
    k: ['windows stacked', 'jendela di-stack'],
    T: ['period', 'periode'],
    f: ['frequency', 'frekuensi'],
    c: ['Depth of the absorbing layer', 'Kedalaman lapisan penyerap'],
  };
  const solved = new Set();

  const showProgress = () => {
    $('m-n').innerHTML =
      T('Challenges solved:', 'Tantangan yang selesai:') +
      ` <span dir="ltr">${solved.size}/${EQUATIONS.length}</span>`;
  };
  onStart('math', showProgress);

  for (const equation of EQUATIONS) {
    const { id, symbols, goal } = equation;
    const names = Object.keys(symbols);
    const state = mathState[id];
    const board = $('w-' + id);
    const plate = board.parentElement;
    const canvasId = 'c-' + id;
    const canvas = $(canvasId);
    const card = plate.querySelector('.card');
    const numbersLine = plate.querySelector('.nums');
    const tag = board.querySelector('.tag');
    const wires = Object.fromEntries(
      [...board.querySelectorAll('g[data-k]')].map(element => [element.dataset.k, element]),
    );
    const formulaSymbols = [...board.querySelectorAll('.big [data-v]')];
    const firstSymbol = {};
    let places = {}; // where the scene shows each symbol
    let layout = null;
    let drawn = 0;

    formulaSymbols.forEach(element => {
      element.style.color = symbolColor(equation, element.dataset.v);
      firstSymbol[element.dataset.v] ??= element;
    });

    // the key in `state` that the slider of this symbol moves
    const movedBy = name => symbols[name].slider.moves || name;

    // the value of a symbol as text, or nothing where a number would say little
    const valueText = name => {
      const { unit, decimals, slider } = symbols[name];
      const value = equation.display?.[name] ? equation.display[name](state) : state[name];
      const isPlain = unit === '' && !decimals && !slider;
      const isLeftOut = equation.withValue && !equation.withValue.includes(name) && name !== 'u';
      return isPlain || isLeftOut || typeof value !== 'number'
        ? ''
        : withUnit(value, decimals, unit);
    };

    const drawTag = (x, y) => {
      const text = valueText(state.on);
      tag.hidden = !text;
      if (!text) {
        return;
      }
      if (tag.textContent !== text) {
        tag.textContent = text;
      }
      const left = clamp(x + 12, 2, layout.width - tag.offsetWidth - 2);
      const below = y + 10 + tag.offsetHeight <= board.offsetHeight;
      const top = below ? y + 10 : y - tag.offsetHeight - 10;
      tag.style.transform = `translate(${left}px,${top}px)`;
    };

    const drawWires = () => {
      if (!layout || drawn++ % 40 === 0 || reducedMotion) {
        layout = measureBoard(board, canvas, firstSymbol);
      }
      for (const name in wires) {
        const from = layout.symbols[name];
        const to = places[name];
        if (!from || !to) {
          wires[name].style.display = 'none';
          continue;
        }
        const x = clamp(to[0], 4, layout.width - 4) + layout.left;
        const y = to[1] + layout.top;
        drawWire(wires[name], from, x, y);
        if (name === state.on) {
          drawTag(x, y);
        }
      }
    };

    const draw = () => {
      const [ctx, width, height] = openCanvas(canvasId);
      ctx.lineJoin = 'round';
      const colors = Object.fromEntries(names.map((name, i) => [name, theme['w' + (i + 1)]]));
      places = equation.draw(ctx, width, height, state, reducedMotion ? 2.6 : clock, colors);
      drawWires();
    };

    const showSliderValue = () => {
      const output = card.querySelector('output');
      if (!output) {
        return;
      }
      const moves = symbols[state.on].slider?.moves;
      const special = {
        T: () => formatNumber(state.T, 2) + ' s',
        k: () => formatNumber(state.k),
        n: () => formatNumber(state.n),
      }[moves];
      output.textContent = special ? special() : valueText(state.on);
    };

    const checkGoal = () => {
      if (solved.has(id) || !goal.solved(state)) {
        return;
      }
      solved.add(id);
      $(id).querySelector('.try').classList.add('done');
      $('t-' + id).classList.add('ok');
      showProgress();
    };

    const update = () => {
      equation.calculate(state);
      showNumbers(numbersLine, equation.numbers(state));
      showSliderValue();
      if (reducedMotion) {
        draw();
      }
      checkGoal();
    };

    // the card under the scene: what the symbol means, and its slider
    const showCard = name => {
      const { name: label, meaning, slider } = symbols[name];
      const sliderLabel = slider?.moves ? SLIDER_NAMES[slider.moves] || label : label;
      card.style.setProperty('--c', symbolColor(equation, name));
      card.innerHTML =
        `<p>${TM(...meaning)}</p>` +
        (slider
          ? `<div class="ctl"><label>${T(...sliderLabel)}<output></output><input type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${state[movedBy(name)]}"></label></div>`
          : `<p class="note">${T('Calculated from the others.', 'Dihitung dari yang lain.')}</p>`);
      if (!slider && !valueText(name)) {
        card.lastChild.remove();
      }
    };

    const pick = name => {
      state.on = name;
      for (const other in wires) {
        wires[other].classList.toggle('on', other === name);
      }
      // the chosen wire lies on top of the others
      wires[name]?.parentNode.append(wires[name]);
      tag.style.background = symbolColor(equation, name);
      formulaSymbols.forEach(element => element.classList.toggle('on', element.dataset.v === name));
      plate.querySelectorAll('.syms button').forEach(button => {
        const isChosen = button.dataset.k === name;
        const strip = button.parentElement;
        button.setAttribute('aria-pressed', isChosen);
        if (isChosen) {
          strip.scrollLeft =
            button.offsetLeft - strip.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
        }
      });
      showCard(name);
      showSliderValue();
      if (reducedMotion) {
        draw();
      }
    };
    equation.pick = pick;

    const setValue = (key, value) => {
      state[key] = value;
      const input = card.querySelector('input');
      if (input) {
        input.value = value;
      }
      update();
    };

    card.addEventListener('input', event => {
      state[movedBy(state.on)] = +event.target.value;
      update();
    });

    board.querySelector('.big').addEventListener('click', event => {
      const symbol = event.target.closest('[data-v]');
      if (symbol) {
        pick(symbol.dataset.v);
      }
    });

    // the symbol whose point is closest to the pointer. Points that can be moved win
    const symbolAt = (x, y) => {
      let found;
      let best = 1e9;
      for (const name in places) {
        const distance =
          Math.hypot(places[name][0] - x, places[name][1] - y) + (symbols[name].slider ? 0 : 9);
        if (distance < best) {
          best = distance;
          found = name;
        }
      }
      return best > 50 ? undefined : found;
    };

    let grabbed = null;
    drag(canvasId, {
      hit: (x, y) => Object.values(places).some(([a, b]) => Math.hypot(a - x, b - y) < 34),
      move(x, y, width, height, first) {
        if (first) {
          const name = symbolAt(x, y);
          grabbed = null;
          if (!name) {
            return;
          }
          pick(name);
          const { slider } = symbols[name];
          if (slider) {
            const key = movedBy(name);
            // the ends of the path on the tomography map move up and down
            const vertical = id === 'm-tomo' && name !== 'U';
            grabbed = { x, y, start: state[key], slider, key, vertical };
          }
          return;
        }
        if (!grabbed) {
          return;
        }
        const { slider, key, start, vertical } = grabbed;
        const moved = vertical
          ? ((y - grabbed.y) / height) * 8
          : ((x - grabbed.x) / width) * (slider.max - slider.min) * (key === 'p' ? -1 : 1);
        setValue(key, snapToStep(start + moved, slider));
      },
      key(dx, dy) {
        if (!dx && !dy) {
          pick(names[(names.indexOf(state.on) + 1) % names.length]);
          return;
        }
        const { slider } = symbols[state.on];
        if (slider) {
          const { min, max, step } = slider;
          const key = movedBy(state.on);
          const size = step * (max - min > 60 * step ? 3 : 1);
          setValue(key, clamp(+(state[key] + (dx - dy) * size).toFixed(4), min, max));
        }
      },
    });

    onStart('math', () => {
      pick(state.on);
      update();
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

  // "Next step" of the derivation, and links from the symbol list to a symbol
  $('p-math').addEventListener('click', event => {
    const target = event.target.closest('[data-m]');
    if (!target) {
      return;
    }
    const equation = EQUATIONS.find(({ id }) => id === target.dataset.m);
    if (target.dataset.k) {
      equation.pick(target.dataset.k);
      return;
    }
    const steps = [...$(equation.id).querySelectorAll('.der li')];
    const next = steps.findIndex(step => step.hidden);
    if (next > 0) {
      steps[next].hidden = false;
      steps[next].classList.add('pop');
    }
    if (next === steps.length - 1) {
      target.remove();
    } else {
      target.lastElementChild.textContent = `${next + 1}/${steps.length}`;
    }
  });
}
