// Language: each one has its own page (/en/, /id/, …). English and Indonesian sit side by side in the code; the others are looked up by their English text in js/i18n.
const root=document.documentElement,lang=root.lang,LANGS={en:'English',id:'Bahasa Indonesia',ar:'العربية',pt:'Português',es:'Español',nl:'Nederlands',de:'Deutsch',is:'Íslenska'};
// Arabic runs right to left: numbers with units and short formulas are wrapped so they stay left to right and unbroken
const LTR=/\([A-Z][^()\u0600-\u06ff]*\)|[A-Za-zλα]{1,2} = [\dA-Za-zλ./√ ]*[\dA-Za-zλ]|(?:D )?cos θ(?: \/ c)?|1\/Qc?|λ\/\d|3-D|(?:× ?)?\d[\d.,]*(?: (?:km²|(?:km\/s|km|Hz|GPa|s|m)\b)|%)/g;
const bidi=s=>lang==='ar'?String(s).replace(LTR,m=>`\u2066${m.replace(/ /g,'\u00a0')}\u2069`):s;
const tr=e=>bidi(window.TR?.[e]??e),L=(e,i)=>lang==='id'?i??e:tr(e);
const LOC={en:'en-GB',id:'id-ID',ar:'ar-u-nu-latn',pt:'pt-BR',es:'es',nl:'nl',de:'de',is:'da'}[lang]; // browsers lack Icelandic number rules; Danish ones are the same
const num=(v,d=0)=>v.toLocaleString(LOC,{minimumFractionDigits:d,maximumFractionDigits:d});
// English terms kept in italics inside Indonesian text
const EN=/\b(noise floor|temporal flattening|lapse time|misfit|slider|ambient noise(?: (?:attenuation )?tomography)?|noise|di-stack|stacking|stack|spectral whitening|whitening|temporal normalization|one-bit|running absolute mean|running mean|clay cap|checkerboard|damped least squares|lapse-time dependence|lapse-time|smoothing|damping|geometrical spreading|spreading|scattering|empirical green(?:'|&#39;)s function|frequency-time analysis|broadband|browser|squirt flow|fast marching|neighbourhood algorithm|transdimensional|causal|acausal|envelope|noise floor|mean free path|spectral width|sliding window|lag|picking|ridge|coda window|ring|trade-off)\b/gi;
const ital=h=>h.includes('<i>')?h:h.replace(EN,'<i>$1</i>'),LH=(e,i)=>lang==='id'?ital(i??e):tr(e),T=(e,i)=>`<span>${LH(e,i)}</span>`;
// where a page keeps its sources: a list at its end, filled in core.js
const srcs=p=>`<section class="band" id="${p}-sources"><div class="in"><h2>${T('Sources for this page','Sumber halaman ini')}</h2><ul class="src" data-p="${p}"></ul></div></section>`;
try{localStorage.setItem('lang',lang)}catch{}
// link from a home lesson to its detailed version
const deeper=h=>`<p><a class="deep" href="#${h}">${T('This lesson in detail','Pelajaran ini secara rinci')}</a></p>`;
