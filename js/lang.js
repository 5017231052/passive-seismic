// Language: each one has its own page (/en/, /id/, …). English and Indonesian sit side by side in the code; the others are looked up by their English text in js/i18n.
const root=document.documentElement,lang=root.lang,LANGS={en:'English',id:'Bahasa Indonesia',ar:'العربية',pt:'Português',es:'Español',nl:'Nederlands',de:'Deutsch',is:'Íslenska'};
// Arabic runs right to left: numbers with units and short formulas are wrapped so they stay left to right and unbroken
const LTR=/[A-Z][\wÀ-ÿ-]+ et al\.(?: \([\d, ]+\))?|\([A-Z][^()\u0600-\u06ff]*\)|[A-Za-zλα]{1,2} = [\dA-Za-zλ./√ ]*[\dA-Za-zλ]|(?:D )?cos θ(?: \/ c)?|1\/Qc?|λ\/\d|3-D|(?:× ?)?\d[\d.,]*(?: (?:km²|(?:km\/s|km|Hz|GPa|s|m)\b)|%)/g;
const bidi=s=>lang==='ar'?String(s).replace(LTR,m=>`\u2066${m.replace(/ /g,'\u00a0')}\u2069`):s;
const tr=e=>bidi(window.TR?.[e]??e),L=(e,i)=>lang==='id'?i??e:tr(e);
const LOC={en:'en-GB',id:'id-ID',ar:'ar-u-nu-latn',pt:'pt-BR',es:'es',nl:'nl',de:'de',is:'da'}[lang]; // browsers lack Icelandic number rules; Danish ones are the same
const num=(v,d=0)=>v.toLocaleString(LOC,{minimumFractionDigits:d,maximumFractionDigits:d});
// English terms kept in italics inside Indonesian text
const EN=/\b(noise floor|temporal flattening|lapse time|misfit|slider|ambient noise(?: (?:attenuation )?tomography)?|noise|di-stack|stacking|stack|spectral whitening|whitening|temporal normalization|one-bit|running absolute mean|running mean|clay cap|checkerboard|damped least squares|lapse-time dependence|lapse-time|smoothing|damping|geometrical spreading|spreading|scattering|empirical green(?:'|&#39;)s function|frequency-time analysis|broadband|browser|squirt flow|fast marching|neighbourhood algorithm|transdimensional|causal|acausal|envelope|noise floor|mean free path|spectral width|sliding window|lag|picking|ridge|coda window|ring|trade-off)\b/gi;
const ital=h=>h.includes('<i>')?h:h.replace(EN,'<i>$1</i>'),LH=(e,i)=>lang==='id'?ital(i??e):tr(e),T=(e,i)=>`<span>${LH(e,i)}</span>`,TM=(e,i)=>M(T(e,i));
// where a page keeps its sources: a list at its end, filled in core.js
const srcs=p=>`<section class="band" id="${p}-sources"><div class="in"><h2>${T('Sources for this page','Sumber halaman ini')}</h2><ul class="src" data-p="${p}"></ul></div></section>`;
try{localStorage.setItem('lang',lang)}catch{}
// link from a home lesson to its detailed version
const deeper=h=>`<p><a class="deep" href="#${h}">${T('This lesson in detail','Pelajaran ini secara rinci')}</a></p>`;

/* ---------- mathematics: written in LaTeX, drawn by KaTeX ---------- */
const texed={},TX=(t,big=false)=>texed[t+big]??=window.katex?katex.renderToString(t,{displayMode:big,throwOnError:false}):`<code>${t}</code>`;
// formulas and symbols inside a sentence, as they are typed in the text → LaTeX
const SYM={'f = 1/T':'f=\\tfrac{1}{T}','λ = v T':'\\lambda=v\\,T','D cos θ / c':'\\frac{D\\cos\\theta}{c}','cos θ':'\\cos\\theta','√N':'\\sqrt{N}','√2':'\\sqrt{2}','1/Qc':'1/Q_c','1/Q':'1/Q',Qc:'Q_c',Qi:'Q_i',Vs:'V_s',Vp:'V_p','Vp/Vs':'V_p/V_s','t₀':'t_0','T₀':'T_0','A₀':'A_0','dᵢ':'d_i',tw:'t_w',Lw:'L_w',ΔE:'\\Delta E',δD:'\\delta D'},
 GREEK={α:'\\alpha',δ:'\\delta',ε:'\\varepsilon',θ:'\\theta',κ:'\\kappa',λ:'\\lambda',μ:'\\mu',ρ:'\\rho',τ:'\\tau',ω:'\\omega'},
 MATH=/(^|[^\p{L}\p{N}\-])(\ue000[^\ue001]*\ue001|f[ \u00a0]=[ \u00a0]1\/T|λ[ \u00a0]=[ \u00a0]v[ \u00a0]T|D[ \u00a0]cos[ \u00a0]θ[ \u00a0]\/[ \u00a0]c|cos[ \u00a0]θ|√[N2]|\d?λ(?:\/\d)?|[QvαT][ \u00a0]=[ \u00a0]\d+(?:[.,]\d+)?(?:[ \u00a0]km\/s)?|1\/Qc?|Vp\/Vs|Q[ci]|V[sp]|t[₀w]|[TA]₀|Lw|dᵢ|ΔE|δD|[αδεθκμρτ]|[fxvrDcTNhQGEijt])(?![\p{L}\p{N}])/gu;
// A<sub>0</sub> and, in Indonesian, "U adalah …" are marked first, so that they are drawn as symbols too
const mark=h=>h.replace(/rms\(C<sub>.*?<\/sub>\)/g,'\ue000\\operatorname{rms}(C_{\\text{noise}})\ue001').replace(/max\|C\|/g,'\ue000\\max|C|\ue001').replace(/(\p{L})<sub>(\w+)<\/sub>(\(z\))?/gu,(_,x,y,z='')=>`\ue000${GREEK[x]??x}_{${y}}${z}\ue001`).replace(/([ (])([ULdmzSC])(?= adalah )/g,(all,a,x)=>lang==='id'?`${a}\ue000${x}\ue001`:all);
const M=h=>mark(h).split(/(<[^>]*>)/).map(s=>s[0]==='<'?s:s.replace(MATH,(all,a,q)=>{if(q[0]==='\ue000')return a+TX(q.slice(1,-1));q=q.replace(/\u00a0/g,' ');if(q==='E'&&!h.includes('ΔE'))return all;return a+TX(SYM[q]??q.replace(/[α-ω]/g,g=>GREEK[g]+' ').replace(/(\d),(\d)/,'$1{,}$2').replace(' km/s','\\ \\text{km/s}'))})).join('');
// EQ(['LaTeX', …], [['symbol', 'meaning'], …]) prints equations and, below them, what each symbol means. A third value links to its section on The Math page. The Indonesian text explains the symbols itself
const EQ=(t,key=[],h)=>`<div class="eq">${t.map(q=>TX(q,true)).join('')}</div>${key.length&&lang!=='id'?`<dl class="key">${key.map(([q,e])=>`<div><dt>${TX(q)}</dt><dd>${TM(e)}</dd></div>`).join('')}</dl>`:''}${h?`<p class="apart"><a class="deep" href="#${h}">${T('Take this equation apart','Bongkar persamaan ini')}</a></p>`:''}`;
// changes an element only when its text is new
const put=(e,h)=>e.h!==h&&(e.h=h,e.innerHTML=h,true);
