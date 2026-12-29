// The page of The Math: a wall of all equations, one section per equation and a list of all symbols.
// The two boards of a section are brought to life in growing-board.js and finished-board.js.

// LaTeX with \htmlData and \htmlClass, so that single symbols can be found and coloured later
const boardFormula = (latex, display = true) =>
  window.katex
    ? katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        trust: true,
        strict: false,
      })
    : `<code>${latex.replace(/\\html(Data|Class)\{[^}]*\}/g, '')}</code>`;

// a formula for the lines of live numbers
const numberFormula = latex =>
  window.katex ? katex.renderToString(latex, { throwOnError: false }) : latex;

// @name{…} marks the symbol of variable `name` in a finished equation
const markVariables = latex => latex.replace(/@(\w+)\{/g, '\\htmlData{v=$1}{');
const withoutMarks = latex => latex.replace(/@\w+\{/g, '{');

// @+{…} marks the new piece of a growing equation, @1{…} to @6{…} a coloured symbol.
// The colours show on the board only, not in the list of stages.
const markStage = (latex, onBoard) =>
  latex
    .replace(/@\+\{/g, '\\htmlClass{new}{')
    .replace(/@(\d)\{/g, onBoard ? '\\htmlData{v=$1}{' : '{');

const symbolColor = (equation, name) =>
  `var(--w${Object.keys(equation.symbols).indexOf(name) + 1})`;

const inAttribute = text => text.replace(/"/g, '&quot;');

{
  const wallTile = (equation, index) => {
    // the wavelength shows its second formula, which is the shorter one
    const part = withoutMarks(equation.latex).split('\\qquad')[equation.id === 'm-wave' ? 1 : 0];
    return `<a href="#${equation.id}" id="t-${equation.id}"><b>${index + 1}</b><span>${formula(part)}</span><em>${T(...equation.menuName)}</em></a>`;
  };

  // one line per symbol, from the formula to its place in the scene
  const wire = (attributes, color) =>
    `<g${attributes} style="color:${color}"><path/><circle r="6"/></g>`;

  const growingPart = equation => {
    const { id, title, intro, growth } = equation;
    const stage = ({ latex }, index) =>
      `<li><button data-g="${id}" data-i="${index}"><b>${index + 1}</b><span>${boardFormula(markStage(latex, false), false)}</span></button></li>`;
    const wires = [1, 2, 3, 4, 5, 6].map(n => wire('', `var(--w${n})`)).join('');

    return `<div class="lab">
      <div>
        <h2>${T(...title)}</h2>
        ${P(...intro)}
        <h3>${T('How it grows', 'Cara persamaan ini terbentuk')}</h3>
        <ol class="gro">${growth.stages.map(stage).join('')}</ol>
      </div>
      <div class="plate gp">
        <p class="say" aria-live="polite"></p>
        <div class="wire" id="gw-${id}">
          <div class="big"></div>
          <canvas id="g-${id}" class="grab" role="img" aria-label="${inAttribute(translate(intro[0]))}"></canvas>
          <svg class="wires" aria-hidden="true">${wires}</svg>
        </div>
        <div class="nums"></div>
        <div class="dock">
          <div class="ctl"></div>
          <button class="go nxg" data-g="${id}"></button>
        </div>
      </div>
    </div>`;
  };

  const finishedPart = equation => {
    const { id, intro, latex, symbols, goal, derivation } = equation;
    const step = ({ text, latex }, index) =>
      `<li${index ? ' hidden' : ''}>${TM(...text)}<div class="eq">${formula(latex, true)}</div></li>`;
    const wires = Object.keys(symbols)
      .map(name => wire(` data-k="${name}"`, symbolColor(equation, name)))
      .join('');
    const symbolButton = ([name, symbol]) =>
      `<button data-m="${id}" data-k="${name}" style="--c:${symbolColor(equation, name)}">${formula(symbol.latex)} ${T(...symbol.name)}</button>`;

    return `<div class="lab fin">
      <div>
        <h3>${T('The finished equation', 'Persamaan lengkap')}</h3>
        ${P('Every symbol is now wired to its object. Tap a symbol or drag its point, then solve the challenge.', 'Setiap simbol kini terhubung dengan bendanya. Ketuk simbol atau geser titiknya, lalu selesaikan tantangannya.')}
        <h3>${T('The formal derivation', 'Penurunan formal')}</h3>
        <ol class="der">${derivation.map(step).join('')}</ol>
        <button class="go nx" data-m="${id}">${T('Next step', 'Langkah berikutnya')} <span dir="ltr">1/${derivation.length}</span></button>
      </div>
      <div class="plate">
        ${P(...goal.task, 'try')}
        <div class="wire" id="w-${id}">
          <div class="big">${boardFormula(markVariables(latex))}</div>
          <canvas id="c-${id}" class="grab" role="img" aria-label="${inAttribute(translate(intro[0]))}"></canvas>
          <svg class="wires" aria-hidden="true">${wires}</svg>
          <div class="tag"></div>
        </div>
        <div class="seg syms">${Object.entries(symbols).map(symbolButton).join('')}</div>
        <div class="card" aria-live="polite"></div>
        <div class="nums"></div>
      </div>
    </div>`;
  };

  const symbolList = equation => {
    const link = ([name, symbol]) =>
      `<a href="#${equation.id}" data-m="${equation.id}" data-k="${name}"><i>${formula(symbol.latex)}</i> ${T(...symbol.name)}</a>`;
    return `<div><h3>${T(...equation.title)}</h3>${Object.entries(equation.symbols).map(link).join('')}</div>`;
  };

  addToPage(
    'math',
    `<section class="band poster" id="math-top"><div class="in">
      <div class="head">
        <h1>${T('The Math', 'Matematika')}</h1>
        <p class="lead">${T('All the equations of this site, built from the ground up. Each one starts with something you already know and gains one piece at a time, with the reason for it. At the end stands the full equation, and every symbol has a line to the real thing it stands for. The scenes are simplified, the equations are not.', 'Semua persamaan di situs ini, dibangun dari dasar. Setiap persamaan dimulai dari hal yang sudah Anda kenal, lalu mendapat satu bagian baru setiap kali, lengkap dengan alasannya. Di akhir berdiri persamaan yang utuh, dan setiap simbol memiliki garis menuju benda nyata yang diwakilinya. Gambarnya disederhanakan, persamaannya tidak.')}</p>
      </div>
      <div class="wall">${EQUATIONS.map(wallTile).join('')}</div>
      <p class="note" id="m-n" aria-live="polite"></p>
    </div></section>
    <nav class="rail" aria-label="${translate('The Math')}"><div class="in">
      ${EQUATIONS.map(equation => `<a href="#${equation.id}">${T(...equation.menuName)}</a>`).join('')}
      <a href="#math-symbols">${T('All symbols', 'Semua simbol')}</a>
      <a href="#math-sources">${T('Sources', 'Sumber')}</a>
    </div></nav>`,
  );

  for (const equation of EQUATIONS) {
    addToPage(
      'math',
      `<section class="band" id="${equation.id}"><div class="in">
        ${growingPart(equation)}
        ${finishedPart(equation)}
      </div></section>`,
    );
  }

  addToPage(
    'math',
    `<section class="band" id="math-symbols"><div class="in">
      <h2>${T('All symbols', 'Semua simbol')}</h2>
      <p>${T('Tap one to jump to the scene where it lives.', 'Ketuk salah satu untuk menuju gambar tempat simbol itu berada.')}</p>
      <div class="all">${EQUATIONS.map(symbolList).join('')}</div>
    </div></section>
    ${sourceList('math')}`,
  );
}
