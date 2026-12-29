// Shared tools: language, theme colours, canvas helpers, dragging, page router and menu.
const $=i=>document.getElementById(i),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang='en';try{lang=localStorage.getItem('lang')||(navigator.language.startsWith('id')?'id':'en')}catch{}
const L=(e,i)=>lang==='id'?i:e,num=(v,d=0)=>v.toLocaleString(lang==='id'?'id-ID':'en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
// English terms kept in italics inside Indonesian text
const EN=/\b(noise floor|temporal flattening|lapse time|misfit|slider|ambient noise(?: (?:attenuation )?tomography)?|noise|di-stack|stacking|stack|spectral whitening|whitening|temporal normalization|one-bit|running absolute mean|running mean|clay cap|checkerboard|damped least squares|lapse-time dependence|lapse-time|smoothing|damping|geometrical spreading|spreading|scattering|empirical green(?:'|&#39;)s function|frequency-time analysis|broadband|browser|squirt flow|fast marching|neighbourhood algorithm|transdimensional|causal|acausal|envelope|noise floor|mean free path|spectral width|sliding window|lag|picking|ridge|coda window|ring|trade-off)\b/gi;
const ital=h=>h.replace(EN,'<i>$1</i>'),LH=(e,i)=>lang==='id'?ital(i):e;
const T=(e,i)=>`<span lang="en">${e}</span><span lang="id">${ital(i)}</span>`;
document.querySelectorAll('main span[lang=id]').forEach(e=>{if(!e.querySelector('i'))e.innerHTML=ital(e.innerHTML)});
// markup builders for the pages
const sl=(id,e,i,a,b,s,v)=>`<label for="${id}">${T(e,i)}<output id="${id}o"></output><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
const sg=(id,o,on)=>`<div class="seg" id="${id}">${o.map(([v,e,i])=>`<button data-v="${v}" aria-pressed="${v===on}">${T(e,i??e)}</button>`).join('')}</div>`;
const rd=o=>`<div class="read">${o.map(([id,e,i,c])=>`<div${c?` style="color:var(--${c})"`:''}><b id="${id}"></b>${T(e,i??e)}</div>`).join('')}</div>`;
const cv=(id,h,e,cls='')=>`<canvas id="${id}" class="${cls}" role="img" aria-label="${e}" style="${h}"></canvas>`;
// the task line (.try) goes on top of the plate, next to the instrument it is about
const sec=(id,h,text,lab)=>{let t='';text=text.replace(/<p class="try">.*?<\/p>/s,m=>(t=m,''));return`<section class="band" id="${id}"><div class="in"><div class="lab"><div><h2>${T(...h)}</h2>${text}</div><div class="plate">${t}${lab}</div></div></div></section>`};
const P=(e,i,c='')=>`<p${c?` class="${c}"`:''}>${T(e,i)}</p>`,EQ=h=>`<div class="eq">${h}</div>`;

const PAGES={home:[],ant:[],anat:[],field:[]},START={},begun={};let cur='home';
const onDraw=(p,...f)=>PAGES[p].push(...f),redraw=()=>{theme();if(begun[cur])PAGES[cur].forEach(f=>f())};
// theme colours resolved for canvas
const probe=document.body.appendChild(document.createElement('i'));probe.hidden=true;let K={};
const theme=()=>{for(const n of['bg','ink','soft','line','sun','sunink','isle','isleline','ant','anat','pan','hot','key']){probe.style.color=`var(--${n})`;K[n]=getComputedStyle(probe).color}};
const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);t=Math.max(0,Math.min(1,t));return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`},dark=()=>rgb(K.bg)[0]<128;
function fit(id){const c=$(id),r=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
  const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);x.font='600 14px Archivo,Helvetica,Arial,sans-serif';x.lineJoin='round';x.globalAlpha=1;return[x,w,h]}
const line=(x,p,c,w=1.5)=>{x.beginPath();let up=true;for(const[a,b]of p){if(!isFinite(b)){up=true;continue}up?x.moveTo(a,b):x.lineTo(a,b);up=false}x.strokeStyle=c;x.lineWidth=w;x.stroke()};
const txt=(x,s,a,b,c,al='left')=>{x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b)};
const vtxt=(x,s,a,b,c)=>{x.save();x.translate(a,b);x.rotate(-Math.PI/2);txt(x,s,0,0,c,'center');x.restore()};
const dot=(x,a,b,r,c,o)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=c;x.fill();if(o){x.strokeStyle=o;x.lineWidth=2;x.stroke()}};
const tri=(x,a,b,r,c,o)=>{x.beginPath();x.moveTo(a-r,b-r*.8);x.lineTo(a+r,b-r*.8);x.lineTo(a,b+r);x.closePath();x.fillStyle=c;x.fill();if(o){x.strokeStyle=o;x.lineWidth=1.5;x.stroke()}};
const dash=(x,p,c,w)=>{x.setLineDash([6,5]);line(x,p,c,w);x.setLineDash([])};
const press=(id,v)=>$(id).querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o.dataset.v===String(v)));
const seg=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press(id,b.dataset.v);f(b.dataset.v)});
/* ---------- motion ---------- */
// one-off movement from 0 to 1. A new tween with the same key replaces the old one
const tw={},tween=(k,ms,f)=>{if(still){f(1);return}const me=tw[k]={},t0=performance.now(),go=t=>{if(tw[k]!==me)return;const p=clamp((t-t0)/ms,0,1);f(1-(1-p)**3);if(p<1)requestAnimationFrame(go)};requestAnimationFrame(go)};
// sliders: the lab follows the thumb smoothly, so val() returns the value on its way there
const shown={},was={},subs={},chasing={},val=i=>shown[i]??+$(i).value;
const slide=(ids,f)=>ids.forEach(i=>{if(subs[i]){subs[i].push(f);return}subs[i]=[f];$(i).addEventListener('input',()=>chase(i))});
const settle=(ids,f)=>ids.forEach(i=>$(i).addEventListener('change',()=>{delete shown[i];delete chasing[i];f()}));
function chase(i){const e=$(i),all=()=>subs[i].forEach(f=>f());if(still||was[i]===undefined||subs[i].slow>2){all();return}if(chasing[i])return;const me=chasing[i]={},a=+e.min,st=+e.step||1;let x=was[i],q;
  const go=()=>{if(chasing[i]!==me)return;const t=+e.value;x+=(t-x)*.26;const end=Math.abs(t-x)<st*.5,v=end?t:a+Math.round((x-a)/st)*st;if(end){delete shown[i];delete chasing[i];was[i]=t}else shown[i]=v;
    if(v!==q){q=v;const c=performance.now();all();subs[i].slow=performance.now()-c>28?(subs[i].slow||0)+1:0;if(subs[i].slow>2&&!end){delete shown[i];delete chasing[i];all();return}}if(!end)requestAnimationFrame(go)};go()}
const grabbed=e=>{const i=e.target.id;if(e.target.type==='range'){delete tw[i];if(!chasing[i])was[i]=+e.target.value}};addEventListener('pointerdown',grabbed,true);addEventListener('keydown',grabbed,true);
// a lab moves its own sliders: glide({id:target},draw)
const glide=(o,f,ms=650)=>{const a=Object.entries(o).map(([i,v])=>[$(i),+$(i).value,v]);tween(Object.keys(o)[0],ms,p=>{a.forEach(([e,x,v])=>e.value=x+(v-x)*p);f()})};
// the slider being moved is a plucked string: the filled part shakes and rings out
const strings=new Map();addEventListener('input',e=>{const r=e.target;if(still||r.type!=='range')return;let s=strings.get(r);if(!s){const c=document.createElement('canvas');c.className='string';r.before(c);r.classList.add('pl');strings.set(r,s={c,A:0,t:0,v:was[r.id]??+r.value})}
  s.A=Math.min(13,s.A+2+90*Math.abs(r.value-s.v)/(r.max-r.min));s.v=+r.value});
function ring(d){for(const[r,s]of strings){s.A*=Math.exp(-d*3.4);s.t+=d;const w=r.clientWidth,q=Math.min(devicePixelRatio||1,2),c=s.c;if(s.A<.35||!w){c.remove();r.classList.remove('pl');strings.delete(r);continue}
  c.width=w*q;c.height=40*q;c.style.cssText=`width:${w}px;left:${r.offsetLeft}px;top:${r.offsetTop}px`;const x=c.getContext('2d'),f=(r.value-r.min)/(r.max-r.min),e=10+(w-20)*f;r.style.setProperty('--v',f);r.seen=r.value;x.scale(q,q);x.beginPath();
  for(let i=0;i<=e;i+=1.5)x.lineTo(i,20+s.A*Math.sin(Math.PI*i/e)*Math.sin(i*.16-s.t*26)*(.6+.4*Math.sin(i*.043+s.t*9)));x.strokeStyle=getComputedStyle(r).color;x.lineWidth=3;x.lineJoin='round';x.stroke()}}
// every press is a small source: rings run out from the pointer
addEventListener('pointerdown',e=>{if(still||!e.target.closest('button,a,summary,canvas[role],svg[role],input[type=range]'))return;const r=document.createElement('i');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.append(r);setTimeout(()=>r.remove(),900)});
// a button that changes a picture: a scan line sweeps the old one away, maps fade into each other. OWN canvases bring their own movement
const OWN=new Set(['cc','f1','s1','s2']),tiny=c=>{const o=document.createElement('canvas');o.width=o.height=40;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,40,40);return x.getImageData(0,0,40,40).data};
addEventListener('click',e=>{const b=e.target.closest('.seg button');if(still||!b)return;const box=b.closest('.plate,.stage,.poster');if(!box)return;
  for(const c of box.querySelectorAll('canvas[role]')){if(!c.width||OWN.has(c.id)||anims.some(a=>a[0]===c.id))continue;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);
    requestAnimationFrame(()=>{const A=tiny(o),B=tiny(c);let d=0;for(let i=0;i<A.length;i++)d+=Math.abs(A[i]-B[i]);if(d<400||c.width!==o.width)return;let g=c.parentElement;while(g&&/^(transparent|rgba\(0, 0, 0, 0\))$/.test(getComputedStyle(g).backgroundColor))g=g.parentElement;
      const w=document.createElement('div');w.className='old'+(Math.abs(c.clientWidth-c.clientHeight)<4?' fade':'');w.style.cssText=`left:${c.offsetLeft}px;top:${c.offsetTop}px;width:${c.clientWidth}px;height:${c.clientHeight}px`;o.style.background=g?getComputedStyle(g).backgroundColor:'';w.append(o,document.createElement('i'));c.after(w);setTimeout(()=>w.remove(),720)})}},true);
const set=(i,t)=>{$(i).textContent=t},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Pointer dragging. hit(x,y,w,h) returns false where the page should scroll instead. key(dx,dy) handles arrow keys.
function drag(id,{hit,move,up,key}){const c=$(id);let on=false;const pos=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top,b.width,b.height]},ok=e=>!hit||hit(...pos(e))!==false;
  c.addEventListener('touchstart',e=>{if(ok(e.touches[0]))e.preventDefault()},{passive:false});
  c.addEventListener('pointerdown',e=>{if(e.button||!ok(e))return;on=true;try{c.setPointerCapture(e.pointerId)}catch{}move(...pos(e),true)});
  c.addEventListener('pointermove',e=>{if(on)move(...pos(e),false)});for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{if(on){on=false;up?.()}});
  if(key){c.tabIndex=0;c.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],' ':[0,0]}[e.key];if(d){e.preventDefault();key(...d);if(e.key!==' ')up?.()}})}}
const nearest=(pts,x,y,max)=>{let b=-1,m=max;pts.forEach(([a,c],i)=>{const d=Math.hypot(a-x,c-y);if(d<m){m=d;b=i}});return b};
// velocity and attenuation colours, −1…1
const cV=v=>{v=clamp(v,-1,1);const z=dark()?'rgb(40,40,36)':'rgb(247,246,240)';return v>0?mix(z,dark()?'rgb(255,96,72)':'rgb(204,32,24)',v):mix(z,dark()?'rgb(110,145,255)':'rgb(21,57,196)',-v)};
const cQ=v=>mix(dark()?'rgb(34,30,30)':'rgb(252,240,246)',dark()?'rgb(255,124,184)':'rgb(150,8,78)',(v+1)/2);
function grid(id,m,col,s,o={}){const[x,w]=fit(id),q=w/GN,S=w/(GN*GD);if(m)for(let i=0;i<m.length;i++){x.fillStyle=col(m[i]);x.fillRect((i%GN)*q,Math.floor(i/GN)*q,q+.6,q+.6)}else{x.fillStyle=o.back||K.pan;x.fillRect(0,0,w,w)}
  if(o.P){x.globalAlpha=Math.max(.16,.9-o.P.length/500);o.P.forEach(([a,b],i)=>line(x,[[s[a][0]*S,s[a][1]*S],[s[b][0]*S,s[b][1]*S]],o.col?o.col(i):K.ant,o.col?2.4:1));x.globalAlpha=1}
  s.forEach(([a,b],i)=>{const g=!o.pair||o.pair.includes(i),r=o.r||(o.pair?(g?6:3.5):5)*Math.min(1,.45+w/360);tri(x,a*S,b*S,r,o.sta||K.ink,g&&w>120?K.bg:0)});return[x,w,S]}
// animated canvases run only while visible
const seen={},anims=[];const io=new IntersectionObserver(es=>es.forEach(e=>seen[e.target.id]=e.isIntersecting));
const anim=(id,f)=>{io.observe($(id));anims.push([id,f])};let clock=2.2,last=0,frame=0;
// slider track fill, also when a lab moves the slider itself
const fillRanges=()=>{for(const r of document.querySelectorAll('#p-'+cur+' input[type=range]'))if(r.seen!==r.value){r.seen=r.value;r.style.setProperty('--v',(r.value-r.min)/(r.max-r.min))}};
requestAnimationFrame(function tick(t){if(frame%4===0)fillRanges();if(frame%20===0)rail();const d=Math.min(.05,(t-last)/1000);last=t;clock+=d;frame++;ring(d);for(const[id,f]of anims)if(seen[id])f(d);requestAnimationFrame(tick)});
// long work in slices so that the page keeps responding
const slices=(step,done)=>{const go=()=>{const t=performance.now();let more=true;while(more&&performance.now()-t<14)more=step();more?setTimeout(go,0):done?.()};setTimeout(go,0)};

/* ---------- pages ---------- */
const pageOf=h=>/^ant(-|$)/.test(h)?'ant':/^anat(-|$)/.test(h)?'anat':/^(field|read|cases|limits|sources|contact)$/.test(h)?'field':'home',keep={};let clicked=false;
function begin(p){if(!begun[p]){begun[p]=1;START[p]?.()}}
function route(first){const h=location.hash.slice(1),p=pageOf(h),was=cur,y=scrollY;if(!first&&p!==was){keep[was]=lastY;const c=$('curtain');c.style.background=`var(--${{home:'mark',ant:'antbg',anat:'anatbg',field:'fieldbg'}[p]})`;c.classList.remove('run');void c.offsetWidth;c.classList.add('run')}
  cur=p;root.dataset.page=p;theme();begin(p);redraw();rail();const el=h&&h!==p&&h!=='home'&&$(h);
  if(el&&(clicked||first||p===was||keep[p]===undefined))el.scrollIntoView();else if(p!==was||clicked)scrollTo(0,clicked||first?0:keep[p]||0);
  if(!first&&p!==was)$('p-'+p).focus({preventScroll:true});clicked=false}
let lastY=0;addEventListener('scroll',()=>{if(pageOf(location.hash.slice(1))===cur)lastY=scrollY;rail()},{passive:true});
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;shut();clicked=true;if(a.getAttribute('href')===location.hash){e.preventDefault();route()}});
addEventListener('hashchange',()=>route());
function rail(){const r=document.querySelector(`#p-${cur} .rail`);if(!r)return;let on;for(const a of r.querySelectorAll('a')){const s=$(a.getAttribute('href').slice(1));if(s&&s.getBoundingClientRect().top<innerHeight*.4)on=a}
  if(r.on!==on){r.on?.classList.remove('on');r.on=on;if(!on)r.firstElementChild.scrollLeft=0;if(on){on.classList.add('on');const b=r.firstElementChild;b.scrollLeft=on.offsetLeft-b.clientWidth/2+on.clientWidth/2}}}
/* ---------- menu ---------- */
const items=[...document.querySelectorAll('.menu>li')],wide=matchMedia('(min-width:981px)');
const open=(li,v)=>{for(const o of items)if(o!==li&&wide.matches)o.classList.remove('open');li?.classList.toggle('open',v);items.forEach(o=>o.firstElementChild.matches('button')&&o.firstElementChild.setAttribute('aria-expanded',o.classList.contains('open')))};
const shut=()=>{items.forEach(o=>o.classList.remove('open'));open();document.body.classList.remove('nav-on');$('burger').setAttribute('aria-expanded',false)};
let tm;for(const li of items){const b=li.firstElementChild;if(b.matches('button')){let byHover=0;b.onclick=()=>{if(wide.matches&&Date.now()-byHover<350)return;open(li,!li.classList.contains('open'))};
  li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wide.matches){clearTimeout(tm);if(!li.classList.contains('open')){byHover=Date.now();open(li,true)}}})}else li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wide.matches)open()});
  li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&wide.matches){clearTimeout(tm);tm=setTimeout(()=>open(),220)}})}
$('burger').onclick=()=>{const v=document.body.classList.toggle('nav-on');$('burger').setAttribute('aria-expanded',v)};
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});addEventListener('pointerdown',e=>{if(!e.target.closest('.top'))shut()});
/* ---------- language, theme, size ---------- */
function setLang(l){lang=l;root.lang=l;root.dataset.l=l;for(const b of['en','id'])$('l-'+b).setAttribute('aria-pressed',b===l);try{localStorage.setItem('lang',l)}catch{}redraw()}
$('l-en').onclick=()=>setLang('en');$('l-id').onclick=()=>setLang('id');
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(redraw,120)});
const mo=new MutationObserver(()=>redraw());mo.observe(root,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>redraw());
document.fonts?.ready.then(()=>redraw());

/* ---------- paint-and-recover lab, shared by the ANT and ANAT pages ---------- */
function paintLab(host,mode){const p=mode==='ray'?'pa':'pq',ray=mode==='ray',col=ray?cV:cQ,EPS=Array.from({length:9},(_,i)=>10**(-1.5+i*.35));
  $(host).innerHTML=`<div class="trio"><figure><canvas id="${p}1" class="draw" role="img" aria-label="Map to paint on"></canvas><figcaption>${T('Paint here','Lukis di sini')}</figcaption></figure><figure><canvas id="${p}2" role="img" aria-label="Stations and coverage"></canvas><figcaption>${ray?T('Paths, one per pair','Lintasan, satu per pasangan'):T('Coverage of all kernels','Cakupan semua kernel')}</figcaption></figure><figure><canvas id="${p}3" role="img" aria-label="Recovered map"></canvas><figcaption>${T('Recovered','Hasil inversi')}</figcaption></figure></div>`+
  sg(p+'b',ray?[['1','Paint slow','Lukis lambat'],['-1','Paint fast','Lukis cepat'],['0','Erase','Hapus']]:[['1','Paint absorbing rock','Lukis batuan penyerap'],['-1','Paint clear rock','Lukis batuan beratenuasi rendah'],['0','Erase','Hapus']],'1')+
  `<div class="ctl">${sl(p+'n','Stations','Jumlah stasiun',5,30,1,18)}${sl(p+'r','Brush radius','Ukuran kuas',1,7,.5,3.5)}${sl(p+'x','Measurement error','Galat pengukuran',0,4,.25,1)}${sl(p+'s','Checkerboard size','Ukuran checkerboard',4,14,2,8)}</div><div class="seg"><button class="go" id="${p}k">${T('Draw the checkerboard','Gambar checkerboard')}</button><button class="go" id="${p}c">${T('Clear the map','Kosongkan peta')}</button></div>
  <div class="two mid"><div><canvas id="${p}l" class="grab" style="height:230px" role="img" aria-label="L-curve: misfit against roughness. Drag to choose the smoothing."></canvas></div><div>${P('The L-curve. Drag the dot to choose ε.','L-curve. Geser titik untuk memilih ε.','note')}${rd([[p+'e','smoothing ε','bobot ε','hot'],[p+'m','match with your painting (1 is perfect)','kecocokan dengan lukisan (1 berarti sempurna)',ray?'ant':'anat'],[p+'q','pairs used','pasangan digunakan']])}</div></div>`;
  const N=GN*GN;let t=truth('field'),b=1,ie=3,Q,qn,LC;const need=()=>{const n=val(p+'n');if(qn!==n){Q=pairs(mode,STA.slice(0,n));qn=n;LC=null}};
  const one=()=>{need();const n=qn,s=STA.slice(0,n),e=EPS[ie],r=tomoRun(mode,Q,t,e,val(p+'x'));grid(p+'1',t,col,[]);
    if(ray)grid(p+'2',null,null,s,{P:Q.P});else{const c=new Float64Array(N);let m=0;Q.G.forEach(g=>g.forEach((v,i)=>{c[i]+=v}));c.forEach(v=>m=Math.max(m,v));grid(p+'2',c.map(v=>v/(m||1)*2-1),cQ,s)}
    grid(p+'3',r.m,col,s,{r:3.5});set(p+'no',n);set(p+'ro',num(val(p+'r'),1)+' km');set(p+'xo',ray?num(val(p+'x')*.13,2)+' s':num(val(p+'x')*1,1)+'%');set(p+'so',val(p+'s')+' km');set(p+'e',num(e,2));set(p+'m',num(r.corr,2));set(p+'q',Q.P.length)};
  const curve=()=>{need();LC=LC||EPS.map(e=>{const r=tomoRun(mode,Q,t,e,val(p+'x'),50);return[Math.log10(r.misfit+1e-9),Math.log10(r.rough+1e-9)]});const[x,w,h]=fit(p+'l'),f=k=>{const v=LC.map(q=>q[k]),a=Math.min(...v),z=Math.max(...v);return q=>(q-a)/(z-a||1)},fx=f(0),fy=f(1),pt=LC.map(q=>[34+fx(q[0])*(w-56),h-34-fy(q[1])*(h-52)]);curve.pt=pt;
    line(x,[[24,6],[24,h-24],[w-4,h-24]],K.ink,1);line(x,pt,K.ink,2);pt.forEach((q,i)=>dot(x,...q,i===ie?10:5,i===ie?K.hot:K.ink,K.pan));txt(x,L('misfit →','misfit →'),w-6,h-6,K.ink,'right');vtxt(x,L('roughness →','kekasaran →'),13,h/2,K.ink)};
  const all=()=>{one();LC=null;curve()};seg(p+'b',v=>b=+v);
  drag(p+'1',{move(x,y,w){const S=GD*GN/w,r=val(p+'r'),cx=x*S,cy=y*S;for(let i=0;i<N;i++){const d=Math.hypot((i%GN+.5)*GD-cx,(Math.floor(i/GN)+.5)*GD-cy);if(d<=Math.max(r,1.05))t[i]=b}one()},up:all});
  drag(p+'l',{move(x,y){const i=nearest(curve.pt,x,y,1e4);if(i!==ie){ie=i;one();curve()}},key(a,c){ie=clamp(ie+(a||c),0,EPS.length-1);one();curve()}});
  slide([p+'n',p+'x'],()=>one());slide([p+'r',p+'s'],()=>one());settle([p+'n',p+'x'],all);
  $(p+'k').onclick=()=>{t=truth(val(p+'s'));all()};$(p+'c').onclick=()=>{t=new Float64Array(N);all()};return all}
