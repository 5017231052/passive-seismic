// Mathematics, written in LaTeX and drawn by KaTeX.
//
//   formula(latex)     one formula
//   M(html)            draws the symbols that occur in a sentence, such as Qc or D cos θ / c
//   equation(…)        equations with the meaning of their symbols below

const formulaCache = {};

const formula = (latex, display = false) =>
  (formulaCache[latex + display] ??= window.katex
    ? katex.renderToString(latex, { displayMode: display, throwOnError: false })
    : `<code>${latex}</code>`);

// as typed in the text → LaTeX
const SYMBOLS = {
  'f = 1/T': 'f=\\tfrac{1}{T}',
  'λ = v T': '\\lambda=v\\,T',
  'D cos θ / c': '\\frac{D\\cos\\theta}{c}',
  'cos θ': '\\cos\\theta',
  '√N': '\\sqrt{N}',
  '√2': '\\sqrt{2}',
  '1/Qc': '1/Q_c',
  '1/Q': '1/Q',
  Qc: 'Q_c',
  Qi: 'Q_i',
  Vs: 'V_s',
  Vp: 'V_p',
  'Vp/Vs': 'V_p/V_s',
  't₀': 't_0',
  'T₀': 'T_0',
  'A₀': 'A_0',
  dᵢ: 'd_i',
  tw: 't_w',
  Lw: 'L_w',
  ΔE: '\\Delta E',
  δD: '\\delta D',
};

const GREEK_LETTERS = {
  α: '\\alpha',
  δ: '\\delta',
  ε: '\\varepsilon',
  θ: '\\theta',
  κ: '\\kappa',
  λ: '\\lambda',
  μ: '\\mu',
  ρ: '\\rho',
  τ: '\\tau',
  ω: '\\omega',
};

// what counts as a symbol or a short formula inside a sentence
const FORMULA_IN_TEXT =
  /(^|[^\p{L}\p{N}\-])(\ue000[^\ue001]*\ue001|f[ \u00a0]=[ \u00a0]1\/T|λ[ \u00a0]=[ \u00a0]v[ \u00a0]T|D[ \u00a0]cos[ \u00a0]θ[ \u00a0]\/[ \u00a0]c|cos[ \u00a0]θ|√[N2]|\d?λ(?:\/\d)?|[QvαT][ \u00a0]=[ \u00a0]\d+(?:[.,]\d+)?(?:[ \u00a0]km\/s)?|1\/Qc?|Vp\/Vs|Q[ci]|V[sp]|t[₀w]|[TA]₀|Lw|dᵢ|ΔE|δD|[αδεθκμρτ]|[fxvrDcTNhQGEijt])(?![\p{L}\p{N}])/gu;

// \ue000 and \ue001 enclose text that is LaTeX already.
// A<sub>0</sub> and, in Indonesian, "U adalah …" get them first, so that they are drawn as symbols too
const markFormulas = html =>
  html
    .replace(/rms\(C<sub>.*?<\/sub>\)/g, '\ue000\\operatorname{rms}(C_{\\text{noise}})\ue001')
    .replace(/max\|C\|/g, '\ue000\\max|C|\ue001')
    .replace(
      /(\p{L})<sub>(\w+)<\/sub>(\(z\))?/gu,
      (_, letter, index, ofDepth = '') =>
        `\ue000${GREEK_LETTERS[letter] ?? letter}_{${index}}${ofDepth}\ue001`,
    )
    .replace(/([ (])([ULdmzSC])(?= adalah )/g, (all, before, symbol) =>
      lang === 'id' ? `${before}\ue000${symbol}\ue001` : all,
    );

const toLatex = text =>
  SYMBOLS[text] ??
  text
    .replace(/[α-ω]/g, letter => GREEK_LETTERS[letter] + ' ')
    .replace(/(\d),(\d)/, '$1{,}$2')
    .replace(' km/s', '\\ \\text{km/s}');

const M = html => {
  const draw = (all, before, match) => {
    if (match[0] === '\ue000') {
      return before + formula(match.slice(1, -1));
    }
    const text = match.replace(/\u00a0/g, ' ');
    // a single E is a compass direction unless the sentence is about energy
    if (text === 'E' && !html.includes('ΔE')) {
      return all;
    }
    return before + formula(toLatex(text));
  };
  return markFormulas(html)
    .split(/(<[^>]*>)/)
    .map(part => (part[0] === '<' ? part : part.replace(FORMULA_IN_TEXT, draw)))
    .join('');
};

// equation(['LaTeX', …], [['symbol', 'meaning'], …], section of The Math page).
// The Indonesian text explains the symbols itself, so there the list is left out
const equation = (formulas, symbols = [], mathSection) => {
  const lines = formulas.map(latex => formula(latex, true)).join('');
  const meaning = ([symbol, text]) => `<div><dt>${formula(symbol)}</dt><dd>${TM(text)}</dd></div>`;
  const list =
    symbols.length && lang !== 'id' ? `<dl class="key">${symbols.map(meaning).join('')}</dl>` : '';
  const link = mathSection
    ? `<p class="apart"><a class="deep" href="#${mathSection}">${T('Take this equation apart', 'Bongkar persamaan ini')}</a></p>`
    : '';
  return `<div class="eq">${lines}</div>${list}${link}`;
};
