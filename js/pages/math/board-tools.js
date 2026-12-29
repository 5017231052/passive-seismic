// Shared by the growing and the finished board: the lines from the symbols to the scene, and the live numbers.

// `values` with the slider values and the calculated ones, and which symbol is chosen: one entry per equation
const mathState = {};

for (const equation of EQUATIONS) {
  const names = Object.keys(equation.symbols);
  const state = { on: names.find(name => equation.symbols[name].slider) };
  for (const name of names) {
    const { slider } = equation.symbols[name];
    if (slider) {
      state[slider.moves || name] = slider.start;
    }
  }
  equation.calculate(state);
  mathState[equation.id] = state;
}

// draws one line from the symbol at (sx, sy) down to the point (x, y) of the scene
const drawWire = (wire, [sx, sy], x, y) => {
  const bend = Math.max(26, (y - sy) * 0.45);
  const point = (a, b) => `${a.toFixed(1)} ${b.toFixed(1)}`;
  wire.style.display = '';
  wire.firstChild.setAttribute(
    'd',
    `M${point(sx, sy)}C${point(sx, sy + bend)} ${point(x, y - bend)} ${point(x, y)}`,
  );
  wire.lastChild.setAttribute('cx', x);
  wire.lastChild.setAttribute('cy', y);
};

// Where the canvas and the symbols of a board are. `symbols` maps a name to its element.
const measureBoard = (board, canvas, symbols) => {
  const frame = board.getBoundingClientRect();
  const layout = {
    left: canvas.offsetLeft,
    top: canvas.offsetTop,
    width: frame.width,
    symbols: {},
  };
  for (const name in symbols) {
    const box = symbols[name].getBoundingClientRect();
    layout.symbols[name] = [box.left - frame.left + box.width / 2, box.bottom - frame.top + 3];
  }
  return layout;
};

// a number with its unit. Degrees and percent stand directly behind the number
const withUnit = (value, decimals, unit) =>
  formatNumber(value, decimals) + (unit ? (/[°%]/.test(unit) ? '' : ' ') + unit : '');

// the equation with live numbers, one span per part
const showNumbers = (element, latex) => {
  const parts = latex.replace(/[\u200e\u2066\u2069]/g, '').split('\\qquad');
  setHtml(element, parts.map(part => `<span>${numberFormula(part)}</span>`).join(''));
};

// the nearest value that the slider can take
const snapToStep = (value, { min, max, step }, origin = 0) =>
  clamp(+(Math.round((value - origin) / step) * step + origin).toFixed(4), min, max);
