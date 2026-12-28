// Home page: overview of passive seismic methods.
{
/* ---------- virtual source simulation ---------- */
let tickN=0,V,run=!still,D=12,kap=0;const MAX=400,restart=n=>{V=new Virtual(D,kap).run(n)};
function drawCC(){const[x,w,h]=fit('cc'),c=synth(V.R,V.I),a=synth(V.A,V.a),b=synth(V.B,V.b),X=t=>w/2+t/50*(w/2-4),t1=D/UMAX,t2=D/UMIN;
  const nm=v=>v.reduce((m,q)=>Math.max(m,Math.abs(q)),0)||1,ma=nm(a),mb=nm(b),mc=nm(c),mid=h*.66;
  x.fillStyle=K.bg;x.globalAlpha=.55;for(const s of[-1,1])x.fillRect(X(s>0?t1:-t2),h*.38,X(t2)-X(t1),h*.52);x.globalAlpha=1;
  line(x,[...a].map((v,i)=>[X(LAG(i)),h*.09-v/ma*h*.07]),K.sunink,1);line(x,[...b].map((v,i)=>[X(LAG(i)),h*.27-v/mb*h*.07]),K.sunink,1);
  const lab=(s,y)=>{const m=x.measureText(s).width;x.fillStyle=K.sun;x.fillRect(0,y-4-h*.08,m+10,h*.16);txt(x,s,0,y,K.sunink)};lab(L('A records','Rekaman A'),h*.09+4);lab(L('B records','Rekaman B'),h*.27+4);
  line(x,[...c].map((v,i)=>[X(LAG(i)),mid-v/mc*h*.23]),K.sunink,2.4);
  line(x,[[X(0),h*.4],[X(0),h*.9]],K.sunink,1);
  txt(x,'B→A',X(-(t1+t2)/2),h*.45,K.sunink,'center');txt(x,'A→B',X((t1+t2)/2),h*.45,K.sunink,'center');
  for(const t of[-40,-20,0,20,40])txt(x,num(t)+(t===40?' s':''),X(t),h-3,K.sunink,'center');
  if(w>560)txt(x,L('Stacked correlation','Korelasi hasil stacking'),2,mid-h*.12,K.sunink);
  const{pc,pa,snr}=Virtual.snr(c,D),N=V.n;
  $('h-n').textContent=num(N);$('h-s').textContent=num(snr,1);$('h-r').textContent=num(pc/pa,2);
  $('h-do').textContent=D+' km';$('h-ko').textContent=kap?(kap<1.5?L('more from the east','lebih banyak dari timur'):L('mostly from the east','dominan dari timur')):L('all around','merata');
  $('h-go').textContent=N>=MAX?L('Stack complete','Stacking selesai'):run?L('Pause stacking','Jeda stacking'):L('Continue stacking','Lanjutkan stacking')}
const isl=(cx,cy,r,j)=>Array.from({length:73},(_,i)=>{const a=i/72*TAU,q=1+.1*Math.sin(2*a+.6)+.07*Math.sin(3*a+2)+.035*Math.sin(5*a+j*.4)+.02*Math.sin(9*a);return[cx+1.45*r*q*Math.cos(a),cy+r*q*Math.sin(a)]});
const er=rng(8);let waves=[];
function drawMap(t){const[x,w,h]=fit('map'),cx=w/2,cy=h/2,S=w*.4/20,R=Math.hypot(w,h),ir=h*.36;
  if(!waves.length)waves=Array.from({length:6},(_,i)=>({a:TAU*(i+.35)/6,o:i/6}));
  const src=a=>[cx+w*.47*Math.cos(a),cy+h*.45*Math.sin(a)];
  const arcs=c=>{for(const v of waves){const ph=t/9+v.o,p=ph%1,cyc=Math.floor(ph);if(v.c!==cyc){if(v.c!==undefined){let a;do a=TAU*er();while(er()>(.15+Math.exp(kap*(Math.cos(a)-1)))/1.15);v.a=a}v.c=cyc}
      const[sx,sy]=src(v.a);for(let i=0;i<4;i++){const r=p*R*.95-i*13;if(r<2)continue;x.beginPath();x.arc(sx,sy,r,0,TAU);x.globalAlpha=(1-p)*(1-i*.2)*.9;x.strokeStyle=c;x.lineWidth=2.2;x.stroke()}
      x.globalAlpha=1;x.beginPath();x.arc(sx,sy,5,0,TAU);x.fillStyle=c;x.fill()}};
  const ax=cx-D/2*S,bx=cx+D/2*S;
  const wedge=()=>{x.fillStyle=K.ant;for(const[s,d]of[[ax,-1],[bx,1]]){x.beginPath();x.moveTo(s,cy);x.lineTo(d<0?0:w,cy-h*.17);x.lineTo(d<0?0:w,cy+h*.17);x.fill()}};
  wedge();arcs(K.sunink);
  const p=isl(cx,cy,ir,0);x.beginPath();p.forEach(q=>x.lineTo(...q));x.fillStyle=K.isle;x.fill();
  x.save();x.clip();for(let j=1;j<6;j++){const g=isl(cx+w*.012*j,cy-h*.02*j,ir*(1-j*.165),j);x.globalAlpha=.4;line(x,g,K.isleline,1)}x.globalAlpha=.75;wedge();x.globalAlpha=1;arcs(K.isleline);x.restore();
  x.setLineDash([7,5]);line(x,[[ax,cy],[bx,cy]],K.isleline,2.5);x.setLineDash([]);
  x.font='750 17px Archivo,Helvetica,sans-serif';for(const[s,n]of[[ax,'A'],[bx,'B']]){x.beginPath();x.moveTo(s-12,cy-9);x.lineTo(s+12,cy-9);x.lineTo(s,cy+13);x.closePath();x.fillStyle=K.isleline;x.fill();x.strokeStyle=K.isle;x.lineWidth=2;x.stroke();const on=Math.abs(s-cx)<ir*1.25;x.lineWidth=4;x.strokeStyle=on?K.isle:K.sun;x.textAlign='center';x.strokeText(n,s,cy-18);txt(x,n,s,cy-18,on?K.isleline:K.sunink,'center')}
  x.font='600 14px Archivo,Helvetica,sans-serif';const cap=L('Noise from the blue zones builds the signal','Noise dari zona biru membentuk sinyal'),m=x.measureText(cap).width;x.fillStyle=K.sun;x.fillRect(0,h-22,m+12,22);txt(x,cap,2,h-6,K.sunink)}
$('h-go').onclick=()=>{if(V.n>=MAX)return;run=!run;$('h-go').classList.toggle('on',run);drawCC()};
$('h-re').onclick=()=>{restart(1);run=true;$('h-go').classList.add('on');drawCC();drawFt()};
slide(['h-d','h-k'],()=>{D=val('h-d');kap=val('h-k');restart(60);drawCC();drawFt();drawMap(clock)});

/* ---------- Earth: ray paths are simplified, shadow limits are the usual 104° and 140° ---------- */
const E0={x:320,y:235,r:205};
function earth(){const{x:cx,y:cy,r:R}=E0,s=R/6371,d=val('e-d'),a=d*Math.PI/180,at=(r,b)=>[cx+R*r*Math.sin(b),cy-R*r*Math.cos(b)],p=q=>q.map(v=>v.toFixed(1)).join(' ');
  const C=(r,f)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`,Q=[at(1,0),at(1,a)];
  const TT=(x,y,t,c='var(--ink)',an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${c}">${t}</text>`;
  const ray=(rt,off,col)=>{const c=2*rt-Math.cos(a/2);return`<path d="M${p(Q[0])}Q${p(at(c-off,a/2))} ${p(Q[1])}" fill="none" stroke="${col}" stroke-width="4"/>`};
  const direct=d<=104,core=d>=140;let g='';
  if(direct){const rt=Math.cos(a/2)*(1-.12*d/104);g=ray(rt,.05,'var(--ant)')+ray(rt,-.03,'var(--anat)')}
  if(core){const t=(180-d)/40,m=at(.36*t,a/2),e1=at(.546,.16+.3*t),e2=at(.546,a-.16-.3*t);g=`<path d="M${p(Q[0])}Q${p(at(.8,.03+.1*t))} ${p(e1)}Q${p(m)} ${p(e2)}Q${p(at(.8,a-.03-.1*t))} ${p(Q[1])}" fill="none" stroke="var(--ant)" stroke-width="4"/>`}
  if(!direct){const e=at(.6,.62),f=at(.555,.75);g+=`<path d="M${p(Q[0])}Q${p(at(.8,.22))} ${p(at(.553,.66))}" fill="none" stroke="var(--anat)" stroke-width="4"/><path d="M${p(at(.553,.56))}L${p(at(.553,.76))}" stroke="var(--anat)" stroke-width="8"/>`}
  const arc=(b1,b2,c)=>[1,-1].map(k=>`<path d="M${p(at(1.05,k*b1))}A${R*1.05} ${R*1.05} 0 0 ${k>0?1:0} ${p(at(1.05,k*b2))}" fill="none" stroke="${c}" stroke-width="7"/>`).join(''),D2=Math.PI/180;
  $('earth').innerHTML=C(R,'var(--ink)')+C(R-3,'light-dark(#f3b58c,#6b3a1f)')+C(3480*s,'light-dark(#f6d51f,#b79a08)')+C(1221*s,'light-dark(#fff6bd,#f3e27a)')+arc(104*D2,140*D2,'var(--soft)')+
    TT(cx-R*.72,cy+4,L('Mantle','Mantel'))+TT(cx,cy+68,L('Liquid outer core','Inti luar, cair'),'#15140c')+TT(cx,cy+5,L('Inner core','Inti dalam'),'#15140c')+g+
    TT(cx+R*1.12,cy+R*1.06,L('P shadow','Bayangan P'),'var(--soft)')+TT(cx-R*1.12,cy+R*1.06,L('P shadow','Bayangan P'),'var(--soft)')+
    `<path transform="translate(${p(at(1.03,0))}) scale(1.5)" d="M0-10l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="var(--ink)"/>`+TT(cx+24,20,L('Earthquake','Gempa'),'var(--ink)','start')+
    `<g transform="translate(${p(at(1.06,a))}) rotate(${d})"><path d="M-15-22h30L0 6z" fill="var(--anat)" stroke="var(--bg)" stroke-width="3"/></g>`;
  $('e-do').textContent=d+'°';const y=L('arrives','tiba'),n=L('no arrival','tidak tiba');$('e-p').textContent=direct||core?y:n;$('e-s').textContent=direct?y:n;
  $('e-t').textContent=direct?L('Both waves reach the station through the mantle. The farther the station, the deeper the path.','Kedua gelombang mencapai stasiun melalui mantel. Semakin jauh stasiun, semakin dalam lintasannya.'):core?L('P waves cross the liquid core and arrive bent. S waves stop at the core, because liquid cannot be sheared.','Gelombang P menembus inti cair dan tiba dengan arah terbelokkan. Gelombang S berhenti di inti, karena cairan tidak dapat digeser.'):L('The shadow zone. The core bends direct P waves away from here, and S waves are stopped by the liquid.','Zona bayangan. Inti membelokkan gelombang P langsung menjauh dari wilayah ini, dan gelombang S dihentikan oleh cairan.')}
slide(['e-d'],earth);drag('earth',{move(x,y,w,h){const u=x/w*640-E0.x,v=y/h*470-E0.y;$('e-d').value=Math.abs(Math.atan2(u,-v))*180/Math.PI;earth()}});
/* ---------- question finder ---------- */
$('q-s').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const was=b.getAttribute('aria-pressed')==='true';press('q-s',was?'':b.dataset.v);document.querySelectorAll('#doors>*').forEach(d=>{const on=!was&&d.dataset.v===b.dataset.v;d.classList.toggle('hit',on);d.classList.toggle('dim',!was&&!on)})});
/* ---------- wave types ---------- */
let wt='R';const WT={P:['Particles move back and forth along the direction of travel. P waves are the fastest and pass through solids and liquids.','Partikel bergerak maju mundur searah rambatan. Gelombang P paling cepat dan dapat merambat di zat padat maupun cair.'],
S:['Particles move across the direction of travel. S waves are slower than P, exist only in solids, and are sensitive to fractures and fluid. ANT aims at their speed, Vs.','Partikel bergerak tegak lurus arah rambat. Gelombang S lebih lambat daripada P, hanya merambat di zat padat, serta peka terhadap rekahan dan fluida. Kecepatannya, Vs, adalah target ANT.'],
R:['Particles roll in ellipses in the vertical plane, and the motion fades with depth. Rayleigh waves dominate correlations of vertical records, so ANT and ANAT are usually built on them.','Partikel bergerak elips pada bidang vertikal, dan gerakannya berkurang terhadap kedalaman. Gelombang Rayleigh mendominasi korelasi komponen vertikal, sehingga ANT dan ANAT umumnya menggunakannya.'],
L:['Particles slide sideways, parallel to the surface, and the motion fades with depth. Measuring Love waves needs horizontal components.','Partikel bergerak menyamping sejajar permukaan, dan gerakannya berkurang terhadap kedalaman. Gelombang Love diukur dengan komponen horizontal.']};
function drawWave(t){const[x,w,h]=fit('wav'),nx=32,ny=8,nz=9,u=w/(nx+ny*.5+3),k=TAU/13,a=u*.75,X0=u*1.2,Y0=h*.42;
  const P=(i,j,z)=>{const p=k*i-t*2.4,d=Math.exp(-z/3.2);let ux=0,uy=0,uz=0;if(wt==='P')ux=Math.sin(p);if(wt==='S')uz=Math.sin(p);if(wt==='R'){ux=.75*Math.sin(p)*d;uz=1.15*Math.cos(p)*d}if(wt==='L')uy=1.5*Math.sin(p)*d;
    ux*=a;uz*=a;uy*=a;return[X0+i*u+j*u*.5+ux+uy*.7,Y0-j*u*.42+z*u*(h*.5/(nz*u))-uz-uy*.55]};
  const face=(pts,c)=>{x.beginPath();pts.forEach(q=>x.lineTo(...q));x.closePath();x.fillStyle=c;x.fill()},rg=n=>Array.from({length:n+1},(_,i)=>i);
  face([...rg(nx).map(i=>P(i,0,0)),...rg(nx).reverse().map(i=>P(i,ny,0))],K.sun);
  face([...rg(nx).map(i=>P(i,0,0)),...rg(nz).map(z=>P(nx,0,z)),...rg(nx).reverse().map(i=>P(i,0,nz))],K.pan);
  face([...rg(ny).map(j=>P(nx,j,0)),...rg(nz).map(z=>P(nx,ny,z)),...rg(ny).reverse().map(j=>P(nx,j,nz)),...rg(nz).reverse().map(z=>P(nx,0,z))],K.line);
  for(let i=0;i<=nx;i++){line(x,rg(ny).map(j=>P(i,j,0)),K.ink,1);line(x,rg(nz).map(z=>P(i,0,z)),K.ink,1)}
  for(let j=0;j<=ny;j++)line(x,rg(nx).map(i=>P(i,j,0)),K.ink,1);for(let z=0;z<=nz;z++)line(x,rg(nx).map(i=>P(i,0,z)),K.ink,z?1:2);
  for(const q of[P(8,0,0),P(8,0,4)]){x.beginPath();x.arc(...q,6,0,TAU);x.fillStyle=K.anat;x.fill()}
  txt(x,L('Direction of travel →','Arah rambat →'),X0,18,K.ink)}
seg('wv',v=>{wt=v;wtext();drawWave(clock)});const wtext=()=>{$('wt').innerHTML=LH(...WT[wt])};
/* ---------- noise periods ---------- */
function spec(){const P=p=>Math.log10(p/.1)/Math.log10(5000)*100;
  $('spec').innerHTML=[[.1,1,'var(--ink)',L('People: traffic, machines, power plants','Aktivitas manusia: lalu lintas, mesin, pembangkit')],[1,30,'light-dark(#d9b800,#f6d51f)',L('Ocean waves: microseisms','Gelombang laut: mikroseisme')],[30,500,'var(--soft)',L("Very long ocean waves: the Earth's hum",'Gelombang laut sangat panjang: dengung Bumi (hum)')],
  [1/3.3,1/.3,'var(--anat)','ANAT, La Palma: 0'+L('.','')+L('3–3.3 Hz',',3–3,3 Hz')],[1,10,'var(--anat)','ANAT, Lusi: '+L('0.1–1.0 Hz','0,1–1,0 Hz')],[7.5,15,'var(--ant)',L('ANT, California: 7.5 and 15 s','ANT, California: 7,5 dan 15 s')]]
  .map(([a,b,c,s])=>`<div class="row"><span class="t">${s}</span><div class="bar" style="margin-left:${P(a)}%;width:${P(b)-P(a)}%;background:${c}"></div></div>`).join('')+
  `<div class="ax"><span>${L('0.1','0,1')} s</span><span>${L('period, log scale','periode, skala log')}</span><span>500 s</span></div><p class="note">${L('Bands after McNamara & Boaz (2019).','Rentang menurut McNamara & Boaz (2019).')}</p>`}

/* ---------- dispersion ---------- */
function drawFt(){const[x,w,h]=fit('ft'),l=40,b=36,W=w-l-4,H=h-b-8,nT=44,nU=56,u0=.35,u1=1.6,X=T=>l+(T-2)/8*W,Y=u=>8+(u1-u)/(u1-u0)*H;
  for(let i=0;i<nT;i++){const T=2+8*(i+.5)/nT,f=1/T,g=FR.map(q=>Math.exp(-16*((q-f)/f)**2)),col=[];let m=0;
    for(let j=0;j<nU;j++){const t=D/(u1-(u1-u0)*(j+.5)/nU);let r=0,s=0;for(let k=0;k<NF;k++)if(g[k]>.002){const p=TAU*FR[k]*t,q=g[k]*V.R[k]/TW[k]**2;r+=q*Math.cos(p);s+=q*Math.sin(p)}col[j]=Math.hypot(r,s);m=Math.max(m,col[j])}
    col.forEach((v,j)=>{x.fillStyle=mix(K.pan,K.ant,(v/m)**2.2);x.fillRect(l+i*W/nT,8+j*H/nU,W/nT+.6,H/nU+.6)})}
  let tc=2;while(tc<10&&D>=3*cPh(1/tc)*tc)tc+=.05;if(tc<10){x.save();x.beginPath();x.rect(X(tc),8,l+W-X(tc),H);x.clip();x.globalAlpha=.55;for(let q=-H;q<W+H;q+=11)line(x,[[l+q,8+H],[l+q+H,8]],K.ink,1.5);x.restore()}
  line(x,Array.from({length:60},(_,i)=>{const T=2+8*i/59;return[X(T),Y(uGr(1/T))]}),K.ink,3);
  const T=val('d-t');x.setLineDash([5,4]);line(x,[[X(T),8],[X(T),8+H]],K.anat,2);x.setLineDash([]);x.beginPath();x.arc(X(T),Y(uGr(1/T)),6,0,TAU);x.fillStyle=K.anat;x.fill();
  for(const q of[2,4,6,8,10])txt(x,q,X(q)-(q===10?8:0),h-20,K.ink,q===2?'left':'center');for(const q of[.5,1,1.5])txt(x,num(q,1),l-6,Y(q)+5,K.ink,'right');
  txt(x,L('Period (s)','Periode (s)'),l+W/2,h-3,K.ink,'center');x.save();x.translate(12,8+H/2);x.rotate(-Math.PI/2);txt(x,'U (km/s)',0,0,K.ink,'center');x.restore()}
function drawDp(){const[x,w,h]=fit('dp'),T=val('d-t'),l=40,H=h-44,W=w-l-10,zm=8,Y=z=>8+z/zm*H;
  const cur=T=>{const la=cPh(1/T)*T,p=[];for(let i=0;i<=80;i++){const z=zm*i/80;p.push([l+W*.94*(3*z/la)*Math.exp(1-3*z/la),Y(z)])}return p},la=cPh(1/T)*T;
  for(const q of[2,4,6,8,10])line(x,cur(q),K.line,2);
  x.fillStyle=K.anat;x.globalAlpha=.18;x.fillRect(l,Y(la/3),W,Y(la/2)-Y(la/3));x.globalAlpha=1;line(x,cur(T),K.anat,4);line(x,[[l,8],[l+W,8]],K.ink,2);line(x,[[l,8],[l,8+H]],K.ink,1);
  for(const z of[0,2,4,6,8])txt(x,z,l-6,Y(z)+(z?5:8),K.ink,'right');txt(x,'λ/3–λ/2',l+W,Y(la/2)+18,K.anat,'right');
  txt(x,L('Sensitivity →','Sensitivitas →'),l,h-6,K.ink);x.save();x.translate(12,8+H/2);x.rotate(-Math.PI/2);txt(x,L('Depth (km)','Kedalaman (km)'),0,0,K.ink,'center');x.restore();
  $('d-to').textContent=num(T,2)+' s';$('d-l').textContent=num(la,1)+' km';$('d-z').textContent=num(la/3,1)+'–'+num(la/2,1)+' km';$('d-m').textContent=num(3*la,1)+' km'}
slide(['d-t'],()=>{drawFt();drawDp()});

/* ---------- tomography ---------- */
let aK='field',kK='field';const kd=v=>v==='field'?v:+v;
function drawA(){const n=val('a-n'),s=10**val('a-s'),r=tomo('ray',kd(aK),n,s);grid('a1',r.t,cV,[]);grid('a2',null,null,r.s,{P:r.P});grid('a3',r.m,cV,r.s);
  $('a-no').textContent=n;$('a-so').textContent=num(s,2);$('a-p').textContent=r.P.length;$('a-c').textContent=num(r.corr,2)}
let kR,kKey;
function drawK(){const n=val('k-n'),key=kK+n;if(kKey!==key){kR=tomo('ker',kd(kK),n,.3);kKey=key}const r=kR,i=Math.min(r.P.length-1,Math.floor(val('k-p')/100*r.P.length)),[a,b]=r.P[i];
  const g=rowKer(r.s[a],r.s[b]),m=Math.max(...g);grid('k1',r.t,cQ,[]);grid('k2',g.map(v=>v/m*2-1),cQ,r.s,{pair:[a,b]});grid('k3',r.m,cQ,r.s);
  $('k-no').textContent=n;$('k-po').textContent='D = '+num(Math.hypot(r.s[a][0]-r.s[b][0],r.s[a][1]-r.s[b][1]),0)+' km';$('k-c').textContent=r.P.length;$('k-r').textContent=num(r.corr,2)}
seg('a-k',v=>{aK=v;drawA()});seg('k-k',v=>{kK=v;drawK()});slide(['a-n','a-s'],drawA);slide(['k-n','k-p'],drawK);

/* ---------- coda ---------- */
let al=2;let cT,cK;
function drawC(){const q=val('c-q'),f=val('c-f');if(cK!==q+'/'+f){cT=codaTrace(q,f);cK=q+'/'+f}const{Y,fit:fitQ}=codaFit(cT,al),u=cT.u,TM=CTM,dt=CDT,T0=CT0,[x,w,h]=fit('co'),tw=val('c-w'),lw=val('c-l'),l=44,W=w-l-6,X=t=>l+t/TM*W,te=Math.min(TM,tw+lw),r=fitQ(tw,lw),h1=h*.24,y2=h*.32,h2=h*.33,y3=h*.755,h3=h*.17;
  x.fillStyle=K.anat;x.globalAlpha=.15;x.fillRect(X(tw),20,X(te)-X(tw),y2+h2-20);x.globalAlpha=1;
  // display gain: cube root keeps direct wave and coda visible together
  line(x,Array.from(u,(v,i)=>[X((i+1)*dt),20+(h1-14)/2-Math.sign(v)*Math.abs(v)**.42*(h1-14)/2]),K.ink,1);
  txt(x,L('EGF (amplitude compressed)','EGF (amplitudo dikompresi)'),l+W,14,K.ink,'right');
  const a=Y,lo=Math.min(...a.slice(150)),hi=Math.max(...a),yy=v=>y2+h2-(v-lo)/(hi-lo)*h2;
  line(x,a.map((v,i)=>[X((i+1)*dt),Math.min(y2+h2,yy(v))]).slice(60),K.ink,1.6);line(x,[tw,te].map(t=>[X(t),yy(r.c+r.m*t)]),K.anat,4);
  txt(x,'ln(E tᵅ)',l+W,y2+12,K.ink,'right');txt(x,L('direct wave','gelombang langsung'),l,y2-7,K.ink);
  for(const t of[20,40,60,80,100,120])txt(x,t+(t===120?' s':''),X(t),y2+h2+19,K.ink,'center');
  const X3=v=>l+(v-8)/82*W,qm=q*2.2,Y3=v=>y3+h3-Math.max(0,Math.min(qm,v<0?qm:v))/qm*h3,p=[];for(let v=8;v<=90&&tw+v<=TM;v+=1)p.push([X3(v),Y3(fitQ(tw,v).q)]);
  x.setLineDash([5,4]);line(x,[[l,Y3(q)],[l+W,Y3(q)]],K.ink,1.5);x.setLineDash([]);line(x,p,K.anat,3);line(x,[[l,y3+h3],[l+W,y3+h3]],K.ink,1);
  const v=Math.min(lw,TM-tw);x.beginPath();x.arc(X3(v),Y3(r.q),7,0,TAU);x.fillStyle=K.anat;x.fill();txt(x,num(q),l-6,Y3(q)+5,K.ink,'right');txt(x,'Qc',l-6,y3+4,K.ink,'right');
  for(const t of[10,30,50,70,90])txt(x,t+(t===90?' s':''),X3(t)-(t===90?10:0),h-6,K.ink,'center');txt(x,'Lw',l-6,h-6,K.ink,'right');
  $('c-qo').textContent=num(q);$('c-fo').textContent=num(f,1)+' Hz';$('c-wo').textContent=tw+' s';$('c-lo').textContent=lw+' s';
  const ok=r.q>0&&r.q<2000,e=(r.q/q-1)*100;$('c-m').textContent=ok?num(r.q):L('not valid','tidak valid');$('c-i').textContent=ok?num(1/r.q,3):'–';$('c-e').textContent=ok?(e>0?'+':'')+num(e)+' %':'–'}
seg('c-a',v=>{al=+v;drawC()});slide(['c-q','c-f','c-w','c-l'],drawC);

/* ---------- workflow chart, black on white ---------- */
function flow(){const cx=[70,200,330,460],cy=[118,268,418,568],B=84,o=[];
  const t=(x,y,s)=>{const a=s.split('|');return a.map((q,i)=>`<text x="${x}" y="${y+5+(i-(a.length-1)/2)*15}" text-anchor="middle" stroke="none" fill="#000">${q}</text>`).join('')};
  const box=(c,r,s)=>`<rect x="${cx[c]-42}" y="${cy[r]-42}" width="84" height="84" fill="#fff"/>`+t(cx[c],cy[r],s),par=(c,r,s)=>`<path d="M${cx[c]-36} ${cy[r]-32}H${cx[c]+54}L${cx[c]+36} ${cy[r]+32}H${cx[c]-54}Z" fill="#fff"/>`+t(cx[c],cy[r],s),
   el=(x,y,s)=>`<ellipse cx="${x}" cy="${y}" rx="44" ry="20" fill="#fff"/>`+t(x,y,s),ar=d=>`<path d="${d}" fill="none" marker-end="url(#ah)"/>`,E=(c,r,p)=>cx[c]+(p?45:42);
  const st=[L('Shared|processing','Pengolahan|bersama'),'ANT','ANAT',L('Resolution and|interpretation','Resolusi dan|interpretasi')];
  st.forEach((s,r)=>o.push(`<rect x="8" y="${cy[r]-56}" width="532" height="112" fill="none" stroke-dasharray="3 4"/><g font-weight="700" font-size="15">${t(652,cy[r],s)}</g>`));
  o.push(ar(`M70 42V${cy[0]-32}`),el(70,22,L('Start','Mulai')),par(0,0,L('Continuous|noise','Noise|kontinu')),box(1,0,L('Pre-|processing','Pra-|pengolahan')),box(2,0,L('Correlate|and stack','Korelasi|dan|stacking')),par(3,0,'EGF'),
   box(0,1,L('FTAN|dispersion','Dispersi|FTAN')),box(1,1,L('Group|velocity|maps','Peta|kecepatan|grup')),box(2,1,L('Vs depth|inversion','Inversi|kedalaman|Vs')),par(3,1,L('3-D Vs','Vs 3D')),
   box(0,2,L('Coda|Qc','Qc|koda')),box(1,2,L('1/Qc maps|(kernel)','Peta 1/Qc|(kernel)')),box(2,2,L('Depth|inversion','Inversi|kedalaman')),par(3,2,L('3-D 1/Qc','1/Qc 3D')),
   box(3,3,L('Resolution|tests','Uji|resolusi')),box(2,3,L('Joint|reading','Interpretasi|gabungan')),el(cx[1],cy[3],L('End','Selesai')));
  for(let r=0;r<3;r++)o.push(ar(`M${E(0,r,!r)} ${cy[r]}H${E(1,r)-84}`),ar(`M${E(1,r)} ${cy[r]}H${E(2,r)-84}`),ar(`M${E(2,r)} ${cy[r]}H${cx[3]-45}`));
  o.push(ar(`M460 ${cy[0]+32}V193H70V${cy[1]-42}`),ar(`M70 193H-8V${cy[2]}H28`),ar(`M460 ${cy[1]+32}V343H330V${cy[2]-42}`),ar(`M460 ${cy[2]+32}V${cy[3]-42}`),ar(`M505 ${cy[1]}H560V${cy[3]}H502`),ar(`M418 ${cy[3]}H372`),ar(`M288 ${cy[3]}H244`));
  $('flow').innerHTML=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#000"/></marker></defs><g transform="translate(24 0)" stroke="#000" stroke-width="1.5" font-family="Helvetica,Arial,sans-serif" font-size="13">${o.join('')}</g>`}
/* ---------- geothermal section ---------- */
let sm=0,sz=2;const Z=[
 {n:['Host rock','Batuan samping'],d:'M0 150L120 140L230 95L330 52L380 40L420 50L520 95L640 135L800 150V480H0Z',f:['light-dark(#cfc8b4,#4a4638)',.62,.12],b:['Relatively intact rock. Moderate to high Vs and little absorption. This is the background that anomalies are compared with.','Batuan yang relatif utuh. Vs sedang sampai tinggi dan penyerapan kecil. Zona ini menjadi latar pembanding anomali.']},
 {n:['Clay cap','Clay cap'],d:'M170 178Q260 112 380 108Q520 112 640 182L628 226Q510 166 385 164Q270 166 184 222Z',f:['light-dark(#a9824f,#8a6636)',.25,.45],b:['Altered, low-permeability rock that seals the system. Vs is low because clay minerals hold water. Its attenuation is not settled: ANAT is reported to separate it from permeable zones, yet at La Palma high attenuation coincided with an alteration zone. Low resistivity helps to identify it.','Batuan teralterasi berpermeabilitas rendah yang menjadi penudung sistem. Vs rendah karena mineral lempung menyimpan air. Nilai atenuasinya belum pasti: ANAT dilaporkan dapat membedakannya dari zona permeabel, tetapi di La Palma atenuasi tinggi bertepatan dengan zona alterasi. Resistivitas rendah membantu mengenalinya.']},
 {n:['Fluid-filled reservoir','Reservoir berisi fluida'],d:'M205 232Q280 178 385 176Q505 180 606 236Q596 330 480 338Q380 346 290 334Q214 322 205 232Z',f:['light-dark(#4aa3b8,#2f7f94)',.22,.92],b:['Low Vs with high attenuation. Lupi et al. (2025) relate this pair to liquid, and at Ebeko it is read as fractured rock saturated with fluid. This is the main exploration target.','Vs rendah dengan atenuasi tinggi. Lupi dkk. (2025) mengaitkan pasangan ini dengan fase cair, dan di Ebeko pasangan ini diinterpretasikan sebagai batuan berekahan yang jenuh fluida. Zona ini menjadi target utama eksplorasi.']},
 {n:['Gas-rich zone','Zona kaya gas'],d:'M318 206Q380 178 452 208Q446 246 384 250Q322 244 318 206Z',f:['light-dark(#f6d51f,#d8b90f)',.24,.16],b:['Low Vs with low attenuation. At Lusi this combination was linked to exsolved gas such as CO₂ and CH₄. Velocity alone would look the same as the liquid zone.','Vs rendah dengan atenuasi rendah. Di Lusi kombinasi ini dikaitkan dengan gas yang terlepas dari larutan, misalnya CO₂ dan CH₄. Jika hanya melihat kecepatan, zona ini tampak sama dengan zona cair.']},
 {n:['Cooled intrusion','Intrusi yang mendingin'],d:'M300 480Q296 392 350 372Q400 354 452 376Q500 398 498 480Z',f:['light-dark(#b8391f,#a53820)',.9,.1],b:['Consolidated magmatic rock. Dense and stiff, so Vs is high and attenuation low. A low-attenuation core at 4 to 6 km beneath Ebeko was read this way, near the limit of what that model resolves.','Batuan magmatik yang telah terkonsolidasi. Batuannya kaku, sehingga Vs tinggi dan atenuasi rendah. Inti beratenuasi rendah pada kedalaman 4 sampai 6 km di bawah Ebeko diinterpretasikan demikian, dekat batas resolusi modelnya.']}];
function sect(){const fill=z=>sm===0?z.f[0]:sm===1?`color-mix(in oklab,light-dark(#1539c4,#8ea6ff) ${z.f[1]*100}%,light-dark(#d33a22,#8f2414))`:`color-mix(in oklab,light-dark(#96084e,#ff7cb8) ${z.f[2]*100}%,light-dark(#fbe6f0,#2d1a24))`;
  const faults='M262 150L300 470M520 150L470 470M392 60L386 380';
  $('sec').innerHTML=`<rect width="800" height="480" fill="light-dark(#dfeef2,#0c1418)"/>`+Z.map((z,i)=>`<path class="z" data-i="${i}" d="${z.d}" fill="${fill(z)}"/>`).join('')+
   `<g fill="none" stroke="light-dark(#15140c,#f3f0e2)" stroke-width="1.6" stroke-dasharray="9 6" opacity=".55" pointer-events="none"><path d="${faults}"/></g><path d="${Z[sz].d}" fill="none" stroke="var(--ink)" stroke-width="4" pointer-events="none"/>`+
   [120,190,250,320,440,510,580,680].map(x=>{const y=x<230?140-(x-120)*.41:x<330?95-(x-230)*.43:x>520?95+(x-520)*.33:x>420?50+(x-420)*.45:45;return`<path d="M${x-9} ${y-17}h18l-9 17z" fill="var(--ink)"/>`}).join('')+
   `<g pointer-events="none" fill="none" stroke="light-dark(#7d8f94,#9fb3b8)" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M384 32q-9-7 1-13q8-5 1-11"/></g>`+
   `<text x="12" y="24" fill="var(--ink)">${L('Seismometers on the surface','Seismometer di permukaan')}</text>`+(sm?`<text x="788" y="24" text-anchor="end" fill="var(--ink)">${sm===1?L('red slow, blue fast','merah lambat, biru cepat'):L('strong colour = absorbs more','warna kuat = menyerap lebih banyak')}</text>`:'');
  $('s-z').innerHTML=Z.map((z,i)=>`<button data-v="${i}" aria-pressed="${i===sz}">${L(...z.n)}</button>`).join('');
  $('s-v').style.width=Z[sz].f[1]*100+'%';$('s-q').style.width=Z[sz].f[2]*100+'%';$('s-t').innerHTML=LH(...Z[sz].b)}
$('s-z').onclick=e=>{const b=e.target.closest('button');if(b){sz=+b.dataset.v;sect();$('s-z').children[sz].focus({preventScroll:true})}};
$('sec').onclick=e=>{const p=e.target.closest('.z');if(p){sz=+p.dataset.i;sect()}};seg('s-m',v=>{sm=+v;sect()});

/* ---------- tables ---------- */
// p place, c colour, m method, r reference, n stations, b period band (s), k tags: i Indonesia, g geothermal or volcanic, q ANAT
const CS=[
{p:['California'],c:'ant',m:'ANT',r:'Shapiro et al., 2005',n:62,b:[7,16],k:'',d:['30 quiet days, 1,891 paths, maps at 7.5 and 15 s.','30 hari tanpa gempa besar, 1.891 lintasan, peta pada 7,5 dan 15 s.'],f:['Slow sedimentary basins and fast granitic mountains appear on the maps. One month of noise was enough.','Cekungan sedimen yang lambat dan pegunungan granit yang cepat terlihat pada peta. Data noise satu bulan sudah mencukupi.']},
{p:['Central Java','Jawa Tengah'],c:'ant',m:'ANT',r:'Zulfakriza et al., 2014',n:134,b:[2,12],k:'ig',d:['MERAMEX network, 150 days in 2004, more than 5,000 Green\'s functions, 1-hour segments.','Jaringan MERAMEX, 150 hari pada 2004, lebih dari 5.000 fungsi Green, segmen 1 jam.'],f:['The Kendeng Basin and several active volcanoes have very low group velocities. A transdimensional inversion let the data choose the level of detail.','Cekungan Kendeng dan beberapa gunung api aktif memiliki kecepatan grup sangat rendah. Inversi transdimensional membiarkan data menentukan tingkat kerincian model.']},
{p:['Jakarta Basin','Cekungan Jakarta'],c:'ant',m:'ANT',r:'Saygin et al., 2016',n:96,b:[.5,5],k:'i',d:['52 broadband sensors moved across 96 locations, October 2013 to February 2014, more than 3,000 Green\'s functions.','52 sensor broadband dipindahkan ke 96 lokasi, Oktober 2013 sampai Februari 2014, lebih dari 3.000 fungsi Green.'],f:['Very slow sediment covers most of the city, up to 1.5 km thick. Such a basin can amplify shaking from a large earthquake.','Sedimen yang sangat lambat menutupi sebagian besar kota dengan ketebalan sampai 1,5 km. Cekungan seperti ini dapat memperkuat guncangan gempa besar.']},
{p:['East Java and Bali','Jawa Timur dan Bali'],c:'ant',m:'ANT',r:'Martha et al., 2017',n:80,b:[.5,12.2],k:'i',d:['24 permanent and 56 portable stations used in stages, about 1,500 pairs.','24 stasiun permanen dan 56 stasiun portabel secara bertahap, sekitar 1.500 pasangan.'],f:['Vs is high in the Southern Mountains, very low in the Kendeng zone and medium in the Rembang zone. The Neighbourhood Algorithm gave the depth profiles.','Vs tinggi di Pegunungan Selatan, sangat rendah di zona Kendeng, dan sedang di zona Rembang. Profil kedalaman diperoleh dengan Neighbourhood Algorithm.']},
{p:['Agung and Batur, Bali'],c:'ant',m:'ANT',r:'Zulfakriza et al., 2020',n:25,b:[1,12],k:'ig',d:['60 days in early 2019. 158 of 300 correlograms passed quality control.','60 hari pada awal 2019. Sebanyak 158 dari 300 korelogram lolos kendali mutu.'],f:['Vs of about 1 km/s down to 2 km between the two volcanoes, read as volcanic deposits plus a shallow hydrothermal system.','Vs sekitar 1 km/s sampai kedalaman 2 km di antara kedua gunung api, diinterpretasikan sebagai endapan vulkanik dan sistem hidrotermal dangkal.']},
{p:['Lombok'],c:'ant',m:'ANT',r:'Sarjan et al., 2021',n:20,b:[1,6],k:'ig',d:['3 August to 9 September 2018, 185 Rayleigh waves, pairs at least 1.5 wavelengths apart.','3 Agustus sampai 9 September 2018, 185 gelombang Rayleigh, jarak pasangan minimal 1,5 panjang gelombang.'],f:['Low Vs reaches 4 km beneath Rinjani and is linked to Quaternary volcanic products. Higher Vs to the northeast may be intrusive rock.','Vs rendah mencapai 4 km di bawah Rinjani dan dikaitkan dengan produk vulkanik Kuarter. Vs yang lebih tinggi di timur laut mungkin berupa batuan intrusi.']},
{p:['Merapi and Merbabu','Merapi dan Merbabu'],c:'ant',m:'ANT',r:'Yudistira et al., 2021',n:46,b:[3,12],k:'ig',d:['10 months of daily correlations, October 2013 to July 2014.','10 bulan korelasi harian, Oktober 2013 sampai Juli 2014.'],f:['A strong high-velocity body beneath both volcanoes is read as old lava. A slow zone on the southwest flank of Merapi is read as an active intrusion.','Tubuh berkecepatan tinggi di bawah kedua gunung api diinterpretasikan sebagai lava tua. Zona lambat di lereng barat daya Merapi diinterpretasikan sebagai intrusi aktif.']},
{p:['Hululais, Bengkulu'],c:'ant',m:'ANT',r:'Dwikorianto et al., 2023',n:18,b:[.5,12.5],k:'ig',d:['18 seismometers over 12 km², 125 to 500 m apart, 1 month.','18 seismometer pada area 12 km², jarak 125 sampai 500 m, 1 bulan.'],f:['Low velocity at short periods read as clay cap, and at long periods as a permeable zone. Velocity alone left the two hard to separate.','Kecepatan rendah pada periode pendek diinterpretasikan sebagai clay cap dan pada periode panjang sebagai zona permeabel. Keduanya sulit dipisahkan hanya dari kecepatan.']},
{p:['Way Ratai, Lampung'],c:'ant',m:'ANT',r:'Karyanto et al., 2025',n:4,b:[.2,5],k:'ig',d:['4 low-cost PiGraf stations about 5 km apart, 7 days.','4 stasiun PiGraf berbiaya rendah, jarak sekitar 5 km, 7 hari.'],f:['Group velocity of 0.3 to 0.8 km/s. The authors suggest more stations and longer recording, because the correlograms were partly unclear.','Kecepatan grup 0,3 sampai 0,8 km/s. Penulisnya menyarankan lebih banyak stasiun dan perekaman lebih lama, karena sebagian korelogram kurang jelas.']},
{p:['La Palma, Canary Islands','La Palma, Kepulauan Canary'],c:'anat',m:'ANAT',r:'Cabrera-Pérez et al., 2024',n:44,b:[.303,3.33],k:'gq',d:['424 pairs with a stable Qc, 0.3 to 3.3 Hz.','424 pasangan dengan Qc stabil, 0,3 sampai 3,3 Hz.'],f:['Mean 1/Qc falls from 0.039 to 0.012 with frequency. Two strong anomalies read as hydrothermal alteration, a third as fractured rock. Well resolved to 2 km, partly to 3 km.','Rata-rata 1/Qc turun dari 0,039 menjadi 0,012 terhadap frekuensi. Dua anomali kuat diinterpretasikan sebagai alterasi hidrotermal dan satu sebagai batuan berekahan. Resolusi baik sampai 2 km dan sebagian sampai 3 km.']},
{p:['Lusi, East Java','Lusi, Jawa Timur'],c:'anat',m:'ANT + ANAT',r:'Lupi et al., 2025',n:31,b:[1,10],k:'igq',d:['10 months, 461 EGFs, 0.1 to 1.0 Hz.','10 bulan, 461 EGF, 0,1 sampai 1,0 Hz.'],f:['1/Qc reaches 1.00 around Lusi in the top 2 km. Low Vs with high attenuation linked to liquid, low Vs with low attenuation to gas. Resolution drops below 2.5 to 3 km.','1/Qc mencapai 1,00 di sekitar Lusi pada kedalaman 0 sampai 2 km. Vs rendah dengan atenuasi tinggi dikaitkan dengan fase cair, Vs rendah dengan atenuasi rendah dengan gas. Resolusi menurun di bawah 2,5 sampai 3 km.']},
{p:['Ebeko, Kuril Islands','Ebeko, Kepulauan Kuril'],c:'anat',m:'ANAT',r:'Cabrera-Pérez et al., 2026',n:21,b:[1,10],k:'gq',d:['About one year, 0.1 to 1.0 Hz in steps of 0.05 Hz.','Sekitar satu tahun, 0,1 sampai 1,0 Hz dengan langkah 0,05 Hz.'],f:['1/Qc above 0.45 at 0.5 to 2 km, read as fluid-filled fractures. A core below 0.1 at 4 to 6 km suggests magmatic storage. Reliable to 4 km.','1/Qc di atas 0,45 pada kedalaman 0,5 sampai 2 km, diinterpretasikan sebagai rekahan berisi fluida. Inti dengan nilai di bawah 0,1 pada 4 sampai 6 km diduga sebagai zona penyimpanan magma. Hasil dapat diandalkan sampai 4 km.']}];
let cF='all';const PX=v=>Math.log(v/.2)/Math.log(100)*100;
function studies(){$('cs').innerHTML=`<div class="h"><span>${L('Place','Lokasi')}</span><span class="t"><span>${L('0.2','0,2')} s</span><span>${L('period, log scale','periode, skala log')}</span><span>20 s</span></span><span>${L('stations','stasiun')}</span></div>`+
  CS.filter(s=>cF==='all'||s.k.includes(cF)).map(s=>`<details><summary><span><b>${L(s.p[0],s.p[1]||s.p[0])}</b><span class="${s.c==='ant'?'ta':'tg'}">${s.m}</span></span><span class="pb"><i style="left:${PX(s.b[0])}%;width:${PX(s.b[1])-PX(s.b[0])}%;background:var(--${s.c})"></i></span><span class="n">${s.n}</span></summary><p>${LH(...s.f)} ${LH(...s.d)} <span class="note">${lang==='id'?s.r.replace('et al.','dkk.'):s.r}</span></p></details>`).join('')}
seg('c-s',v=>{cF=v;studies()});
const GL=[['Ambient noise',['Continuous ground vibration with no single source.','Getaran tanah yang terus-menerus tanpa satu sumber tertentu.']],['EGF',["Empirical Green's Function. The response between two stations, recovered from noise.",'Empirical Green\'s Function. Respons medium di antara dua stasiun yang diperoleh dari noise.']],['Coda',['The fading tail of a seismogram, made of scattered waves.','Ekor seismogram yang meluruh, tersusun dari gelombang terhambur.']],['Vs',['Shear-wave velocity. Drops in soft, fractured or fluid-bearing rock.','Kecepatan gelombang geser. Nilainya turun pada batuan lunak, berekahan, atau berisi fluida.']],['Q, 1/Q',['Quality factor and its inverse. High 1/Q means strong attenuation.','Faktor kualitas dan kebalikannya. Nilai 1/Q tinggi berarti atenuasi kuat.']],['Qc, Qi',['Q measured from coda, and Q from intrinsic loss alone.','Q yang diukur dari koda, dan Q dari kehilangan intrinsik saja.']],['Dispersion',['Wave speed that changes with period.','Kecepatan gelombang yang berubah terhadap periode.'],'Dispersi'],['Kernel',['A weight that shows how much each place affects a measurement.','Bobot yang menunjukkan besar pengaruh setiap lokasi terhadap suatu pengukuran.']],['Clay cap',['Altered, low-permeability rock above a reservoir.','Batuan teralterasi berpermeabilitas rendah di atas reservoir.']],['Checkerboard',['A test pattern used to see which structures the data can recover.','Pola uji untuk mengetahui struktur yang dapat dikembalikan oleh data.']]];
const SR=[['Zulfakriza et al. (2014). Upper crust of central Java. Geophys. J. Int.','10.1093/gji/ggu016'],['Saygin et al. (2016). Architecture of the Jakarta Basin. Geophys. J. Int.','10.1093/gji/ggv466'],['Martha et al. (2017). Upper crust beneath East Java and Bali. Geosci. Lett.','10.1186/s40562-017-0080-9'],['Zulfakriza et al. (2020). Agung-Batur Volcano Complex. Front. Earth Sci.','10.3389/feart.2020.00043'],['Sarjan et al. (2021). Upper crust beneath Lombok. Front. Earth Sci.','10.3389/feart.2021.560428'],['Yudistira et al. (2021). Magma system beneath Merapi. Geophys. J. Int.','10.1093/gji/ggab104'],['Magrini & Boschi (2021). Surface-wave attenuation from noise. JGR Solid Earth','10.1029/2020JB019865'],['Fichtner & Tsai (2019). Theoretical foundations of noise interferometry. In Nakata et al., 2019'],['Cupillard et al. (2011). The one-bit noise correlation. Geophys. J. Int. Cited through Cabrera-Pérez et al., 2024'],['Biot (1956) and Mavko & Nur (1979). Fluid-related loss mechanisms. Cited through Cabrera-Pérez et al., 2024'],['Weaver (2011). Cited through Zhou et al., 2020'],['Aki & Chouet (1975). Origin of coda waves. J. Geophys. Res.','10.1029/jb080i023p03322'],['Bensen et al. (2007). Processing seismic ambient noise data. Geophys. J. Int.','10.1111/j.1365-246X.2007.03374.x'],['Cabrera-Pérez et al. (2023). La Palma imaged by ambient noise tomography. Sci. Rep.','10.1038/s41598-023-39910-z'],['Cabrera-Pérez et al. (2024). 3-D intrinsic attenuation tomography, La Palma. Sci. Rep.','10.1038/s41598-024-79076-w'],['Cabrera-Pérez et al. (2026). Beneath Ebeko Volcano. Sci. Rep.','10.1038/s41598-026-43820-1'],['Dwikorianto et al. (2023). Hululais group velocity. J. Geosci. Eng. Environ. Technol.','10.25299/jgeet.2023.8.02-2.13883'],['Karyanto et al. (2025). Way Ratai with PiGraf prototypes. Rud.-geol.-naft. zb.','10.17794/rgn.2025.2.1'],['Lupi et al. (2025). The Lusi geothermal system with ANAT. Geothermics','10.1016/j.geothermics.2025.103369'],['Shapiro et al. (2005). High-resolution surface-wave tomography. Science','10.1126/science.1108339'],['Soergel et al. (2020). Coda-Q from seismic noise. Geophys. J. Int.','10.1093/gji/ggz443'],['Xia et al. (1999). Near-surface shear-wave velocity. Geophysics','10.1190/1.1444578'],['Zhou et al. (2020). Amplitude and attenuation from noise. Geophys. J. Int.','10.1093/gji/ggaa194'],['Calvet & Margerin (2013). Lapse-time dependence of coda Q. Bull. Seismol. Soc. Am.'],['Del Pezzo & Ibáñez (2020). Coda-wave imaging with sensitivity kernels. Geosciences'],['Nakata, Gualtieri & Fichtner, eds. (2019). Seismic Ambient Noise. Cambridge University Press']];
function tables(){studies();
  $('gl').innerHTML=GL.map(([t,d,i])=>`<div><dt>${lang==='id'&&i||t}</dt><dd>${LH(...d)}</dd></div>`).join('');
  $('src').innerHTML=SR.sort((a,b)=>a[0].localeCompare(b[0])).map(([t,u])=>`<li>${t}${u?`${t.endsWith('.')?'':'.'} <a href="https://doi.org/${u}">doi.org/${u}</a>`:''}</li>`).join('')}

/* ---------- start ---------- */
document.querySelectorAll('#p-home span[lang=id]').forEach(e=>{if(!e.querySelector('i'))e.innerHTML=ital(e.innerHTML)});
restart(still?MAX:40);$('h-go').classList.toggle('on',run);
START.home=()=>{anim('map',()=>{drawMap(clock);if(run&&V.n<MAX&&tickN++%4===0){V.win();drawCC();if(V.n%40===0||V.n===MAX)drawFt()}});anim('wav',()=>drawWave(clock));
  if(still){anims.length=0}};
onDraw('home',earth,wtext,spec,()=>drawMap(clock),drawCC,()=>drawWave(clock),drawFt,drawDp,drawA,drawK,drawC,flow,sect,tables);
}
