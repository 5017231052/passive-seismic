// Language. Each one has its own page (/en/, /id/, …). English and Indonesian sit side by side in the code,
// the others are looked up by their English text in js/i18n.
//
//   T(English, Indonesian)   text for the page
//   TM(English, Indonesian)  the same, with its symbols drawn as formulas
//   L(English, Indonesian)   plain text, for canvases and labels

const root = document.documentElement;
const lang = root.lang;

const LANGUAGES = {
  en: 'English',
  id: 'Bahasa Indonesia',
  ar: 'العربية',
  pt: 'Português',
  es: 'Español',
  nl: 'Nederlands',
  de: 'Deutsch',
  is: 'Íslenska',
};

// the start page index.html opens this language next time
try {
  localStorage.setItem('lang', lang);
} catch {
  // storage is switched off: nothing to remember
}

// Arabic runs right to left: citations, short formulas and numbers with units are wrapped,
// so that they stay left to right and unbroken
const LEFT_TO_RIGHT =
  /[A-Z][\wÀ-ÿ-]+ et al\.(?: \([\d, ]+\))?|\([A-Z][^()\u0600-\u06ff]*\)|[A-Za-zλα]{1,2} = [\dA-Za-zλ./√ ]*[\dA-Za-zλ]|(?:D )?cos θ(?: \/ c)?|1\/Qc?|λ\/\d|3-D|(?:× ?)?\d[\d.,]*(?: (?:km²|(?:km\/s|km|Hz|GPa|s|m)\b)|%)/g;

const keepLeftToRight = text => {
  if (lang !== 'ar') {
    return text;
  }
  const wrap = part => `\u2066${part.replace(/ /g, '\u00a0')}\u2069`;
  return String(text).replace(LEFT_TO_RIGHT, wrap);
};

const translate = english => keepLeftToRight(window.TR?.[english] ?? english);

const L = (english, indonesian) => (lang === 'id' ? (indonesian ?? english) : translate(english));

// English terms are set in italics inside Indonesian text
const ENGLISH_TERMS =
  /\b(noise floor|temporal flattening|lapse time|misfit|slider|ambient noise(?: (?:attenuation )?tomography)?|noise|di-stack|stacking|stack|spectral whitening|whitening|temporal normalization|one-bit|running absolute mean|running mean|clay cap|checkerboard|damped least squares|lapse-time dependence|lapse-time|smoothing|damping|geometrical spreading|spreading|scattering|empirical green(?:'|&#39;)s function|frequency-time analysis|broadband|browser|squirt flow|fast marching|neighbourhood algorithm|transdimensional|causal|acausal|envelope|noise floor|mean free path|spectral width|sliding window|lag|picking|ridge|coda window|ring|trade-off)\b/gi;

const italicTerms = html =>
  html.includes('<i>') ? html : html.replace(ENGLISH_TERMS, '<i>$1</i>');

const richText = (english, indonesian) =>
  lang === 'id' ? italicTerms(indonesian ?? english) : translate(english);

const T = (english, indonesian) => `<span>${richText(english, indonesian)}</span>`;

const TM = (english, indonesian) => M(T(english, indonesian));

// browsers lack Icelandic number rules; the Danish ones are the same
const NUMBER_LOCALE = {
  en: 'en-GB',
  id: 'id-ID',
  ar: 'ar-u-nu-latn',
  pt: 'pt-BR',
  es: 'es',
  nl: 'nl',
  de: 'de',
  is: 'da',
}[lang];

const formatNumber = (value, decimals = 0) =>
  value.toLocaleString(NUMBER_LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
