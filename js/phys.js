// Physics shared by the labs. All models are synthetic.
const TAU=2*Math.PI;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){return Math.sqrt(-2*Math.log(1-r()))*Math.cos(TAU*r())}
const cPh=f=>.5+1.2*(1-Math.exp(-1/(6*f)));                       // phase velocity, km/s
// Rayleigh motion in a uniform Poisson solid at z wavelengths depth: [horizontal, vertical], vertical = 1 at the surface
const rayl=z=>{const a=Math.exp(-.8475*TAU*z),b=Math.exp(-.3933*TAU*z);return[(a-.5773*b)/.6204,(1.4679*b-.8475*a)/.6204]};
const kOf=f=>TAU*f/cPh(f);
const uGr=f=>TAU*2e-4/(kOf(f+1e-4)-kOf(f-1e-4));                   // group velocity dω/dk
// Conjugate gradient on (GᵀG + ε²LᵀL + μ²I) m = Gᵀd, G dense rows, n×n grid
function solve(G,d,n,eps,mu,it=80){
  const N=n*n,A=p=>{
    const o=new Float64Array(N);
    for(const g of G){let s=0;for(let i=0;i<N;i++)s+=g[i]*p[i];for(let i=0;i<N;i++)o[i]+=s*g[i]}
    const lap=q=>{const r=new Float64Array(N);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;let v=0;
      if(x)v+=q[i-1]-q[i];if(x<n-1)v+=q[i+1]-q[i];if(y)v+=q[i-n]-q[i];if(y<n-1)v+=q[i+n]-q[i];r[i]=v}return r};
    const l=lap(lap(p));for(let i=0;i<N;i++)o[i]+=eps*eps*l[i]+mu*mu*p[i];return o};
  const m=new Float64Array(N),r=new Float64Array(N);
  G.forEach((g,k)=>{for(let i=0;i<N;i++)r[i]+=g[i]*d[k]});
  let p=r.slice(),rs=r.reduce((a,b)=>a+b*b,0);
  for(let k=0;k<it&&rs>1e-18;k++){const Ap=A(p);let pa=0;for(let i=0;i<N;i++)pa+=p[i]*Ap[i];const a=rs/pa;let rn=0;
    for(let i=0;i<N;i++){m[i]+=a*p[i];r[i]-=a*Ap[i];rn+=r[i]*r[i]}
    const b=rn/rs;rs=rn;for(let i=0;i<N;i++)p[i]=r[i]+b*p[i]}
  return m}
const GN=20,GD=2;                                                   // 20×20 cells of 2 km
function stations(){const r=rng(11),s=[];while(s.length<30){const p=[3+34*r(),3+34*r()];if(s.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>3.6))s.push(p)}return s}
const STA=stations();
function rowRay(a,b){const g=new Float64Array(GN*GN),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.2);
  for(let i=0;i<n;i++){const t=(i+.5)/n;g[Math.floor((a[1]+t*(b[1]-a[1]))/GD)*GN+Math.floor((a[0]+t*(b[0]-a[0]))/GD)]+=L/n}return g}
function knum(x,y,a,b,dl){const D=Math.hypot(b[0]-a[0],b[1]-a[1]),v=2*(dl*D)**2,e=(u,w)=>Math.exp(-(u*u+w*w)/v);
  return (e(x-(a[0]+b[0])/2,y-(a[1]+b[1])/2)/3+e((x-a[0])/2,(y-a[1])/2)+e((x-b[0])/2,(y-b[1])/2))/(Math.PI*v)}
function rowKer(a,b,dl=.2){const g=new Float64Array(GN*GN);let s=0;
  for(let i=0;i<g.length;i++)s+=g[i]=knum((i%GN+.5)*GD,(Math.floor(i/GN)+.5)*GD,a,b,dl);
  for(let i=0;i<g.length;i++)g[i]/=s;return g}
function truth(kind){const o=new Float64Array(GN*GN);for(let i=0;i<o.length;i++){const x=(i%GN+.5)*GD,y=(Math.floor(i/GN)+.5)*GD;
  o[i]=kind==='field'?1.0*Math.exp(-((x-14)**2+(y-15)**2)/40)-.8*Math.exp(-((x-28)**2+(y-27)**2)/32):
    ((Math.floor(x/kind)+Math.floor(y/kind))%2?1:-1)}return o}
// Station pairs at least `min` km apart and their averaging rows (thin ray for ANT, soft cloud for ANAT)
function pairs(mode,s,min=6,dl=.2){const G=[],P=[];for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){if(Math.hypot(s[i][0]-s[j][0],s[i][1]-s[j][1])<min)continue;P.push([i,j]);G.push(mode==='ray'?rowRay(s[i],s[j]):rowKer(s[i],s[j],dl))}return{G,P}}
const lapOf=(q,n=GN)=>{let t=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;let v=0;if(x)v+=q[i-1]-q[i];if(x<n-1)v+=q[i+1]-q[i];if(y)v+=q[i-n]-q[i];if(y<n-1)v+=q[i+n]-q[i];t+=v*v}return Math.sqrt(t)};
// data from map t plus noise, inverted with one smoothing value. Map unit: 1 = full anomaly
function tomoRun(mode,{G},t,smooth,noise=1,it=80){const r=rng(5),N=GN*GN,ray=mode==='ray';
  const d=G.map(g=>{let v=0;for(let i=0;i<N;i++)v+=g[i]*t[i];return v+gauss(r)*noise*(ray?.8:.01)});
  const m=!G.length?new Float64Array(N):ray?solve(G,d,GN,smooth*6,.4,it):solve(G,d,GN,smooth*.12,.02,it);
  let a=0,b=0,c=0,e=0;for(let i=0;i<N;i++){a+=t[i]*m[i];b+=t[i]**2;c+=m[i]**2}G.forEach((g,k)=>{let v=-d[k];for(let i=0;i<N;i++)v+=g[i]*m[i];e+=v*v});
  return{m,d,corr:b*c?a/Math.sqrt(b*c):0,misfit:Math.sqrt(e/(G.length||1)),rough:lapOf(m)}}
function tomo(mode,kind,nst,smooth){const s=STA.slice(0,nst),q=pairs(mode,s),t=truth(kind);return{t,s,P:q.P,...tomoRun(mode,q,t,smooth)}}

// ---------- two stations in a field of distant noise sources: stacked cross-spectrum ----------
const NF=104,DF=.005,FR=Array.from({length:NF},(_,i)=>.08+i*DF),KW=FR.map(kOf),TW=FR.map((_,i)=>Math.sin(Math.PI*(i+.5)/NF)**.7);
const NL=401,LAG=i=>(i-200)*.25;let CT,ST;
const synth=(R,I)=>{if(!CT){CT=new Float64Array(NL*NF);ST=new Float64Array(NL*NF);for(let i=0;i<NL;i++)for(let k=0;k<NF;k++){CT[i*NF+k]=Math.cos(TAU*FR[k]*LAG(i));ST[i*NF+k]=Math.sin(TAU*FR[k]*LAG(i))}}
  const o=new Float64Array(NL);for(let i=0;i<NL;i++){let s=0;for(let k=0,j=i*NF;k<NF;k++,j++)s+=R[k]*CT[j]-I[k]*ST[j];o[i]=s}return o};
const UMIN=.52,UMAX=1.35;
const pickAz=(r,kap)=>{for(;;){const a=TAU*r();if(r()<(.15+Math.exp(kap*(Math.cos(a)-1)))/1.15)return a}};
class Virtual{constructor(D,kap=0,seed=3){this.D=D;this.kap=kap;this.r=rng(seed);this.n=0;this.R=new Float64Array(NF);this.I=new Float64Array(NF)}
  win(){const{D,kap,r}=this,A=this.A=new Float64Array(NF),a=this.a=new Float64Array(NF),B=this.B=new Float64Array(NF),b=this.b=new Float64Array(NF);
    for(let s=0;s<50;s++){const z=pickAz(r,kap),q=50+20*r(),x=q*Math.cos(z),y=q*Math.sin(z),ra=Math.hypot(x+D/2,y),rb=Math.hypot(x-D/2,y);
      for(let k=0;k<NF;k++){const p=TAU*r(),w=TW[k];A[k]+=w*Math.cos(p-KW[k]*ra);a[k]+=w*Math.sin(p-KW[k]*ra);B[k]+=w*Math.cos(p-KW[k]*rb);b[k]+=w*Math.sin(p-KW[k]*rb)}}
    for(let k=0;k<NF;k++){this.R[k]+=A[k]*B[k]+a[k]*b[k];this.I[k]+=A[k]*b[k]-a[k]*B[k]}this.n++}
  run(n){while(this.n<n)this.win();return this}
  // peak and noise level of a trace on the LAG axis
  static snr(c,D){const t1=D/UMAX,t2=D/UMIN;let pc=0,pa=0,n=0,q=0;c.forEach((v,i)=>{const t=LAG(i),u=Math.abs(t);if(u>=t1&&u<=t2){t>0?pc=Math.max(pc,Math.abs(v)):pa=Math.max(pa,Math.abs(v))}else if(u>t2+3||u<t1-3){n+=v*v;q++}});return{pc,pa,snr:Math.max(pc,pa)/Math.sqrt(n/q)}}}
const gaussF=(T,al)=>FR.map(q=>Math.exp(-al*((q-1/T)*T)**2));
// envelope of the symmetric EGF, filtered around period T, at times ts
function envAt(R,T,al,ts,wave){const g=gaussF(T,al);return ts.map(t=>{let r=0,s=0;for(let k=0;k<NF;k++)if(g[k]>.002){const p=TAU*FR[k]*t,q=g[k]*R[k]/TW[k]**2;r+=q*Math.cos(p);s+=q*Math.sin(p)}return wave?r:Math.hypot(r,s)})}

// ---------- synthetic coda with a noise floor ----------
const CDT=.1,CTM=140,CNT=CTM/CDT,CT0=10,FLOOR=2e-6;
// K > 1 averages the energy of K independent recordings
function codaTrace(q,f,seed=21,K=1,FL=FLOOR){const r=rng(seed),w=Math.round(.8/f/CDT),sm=()=>{const n=Array.from({length:CNT+2*w},()=>gauss(r)),o=new Float64Array(CNT);let s=0;for(let i=0;i<n.length;i++){s+=n[i];if(i>=2*w)s-=n[i-2*w];if(i>=2*w)o[i-2*w]=s/Math.sqrt(4*w)}return o};
  const a=sm(),b=sm(),c=sm(),d=sm(),E=new Float64Array(CNT),u=new Float64Array(CNT),F=Math.sqrt(FL);
  for(let i=0;i<CNT;i++){const t=(i+1)*CDT,A=Math.sqrt(t<CT0?0:(CT0/t)**2*Math.exp(-TAU*f*(t-CT0)/q)*.05),dir=Math.exp(-(((t-CT0-2)*f/1.2)**2)),re=A*a[i]+F*c[i]+dir,im=A*b[i]+F*d[i];E[i]=(re*re+im*im)/2;u[i]=re*Math.cos(TAU*f*t)-im*Math.sin(TAU*f*t)}
  for(let k=1;k<K;k++)E.set(codaTrace(q,f,seed*50+k,1,FL).E.map((v,i)=>v+E[i]));
  const h=Math.round(2/f/CDT),S=new Float64Array(CNT),cs=[0];for(const v of E)cs.push(cs[cs.length-1]+v);for(let i=0;i<CNT;i++){const p=Math.max(0,i-h),z=Math.min(CNT,i+h);S[i]=(cs[z]-cs[p])/(z-p)}
  return{q,f,u,S,E}}
// straight-line fit of ln(E·t^α) on any window, constant time per window through running sums
function codaFit({S,f},al){const Y=Array.from(S,(v,i)=>Math.log(v*((i+1)*CDT)**al)),c=[[0],[0],[0],[0]];Y.forEach((y,i)=>{const t=(i+1)*CDT;c[0].push(c[0][i]+t);c[1].push(c[1][i]+y);c[2].push(c[2][i]+t*t);c[3].push(c[3][i]+t*y)});
  return{Y,fit(tw,lw){const a=Math.round(tw/CDT),b=Math.min(CNT,Math.round((tw+lw)/CDT)),n=b-a,[sx,sy,xx,xy]=c.map(q=>q[b]-q[a]),m=(n*xy-sx*sy)/(n*xx-sx*sx);return{m,c:(sy-m*sx)/n,q:-TAU*f/m}}}}

// ---------- Rayleigh waves in a layered Earth, 5×5 compound matrix after Dunkin (1965) ----------
// d thickness (km), b Vs (km/s), last layer is the half-space. Vp and density follow Vs with fixed rules.
const vpOf=b=>1.8*b,rhoOf=b=>1.74*(vpOf(b))**.25;
const EG=new Float64Array(5);                                      // scratch: r, pe, cos, sin/r, r·sin
function eig(s,h){const r=Math.sqrt(Math.abs(s))||1e-9,q=r*h;EG[0]=r;
  if(s>=0){const f=q<16?Math.exp(-2*q):0;EG[1]=q;EG[2]=(1+f)/2;EG[3]=(1-f)/2/r;EG[4]=(1-f)/2*r}else{const n=Math.sin(q);EG[1]=0;EG[2]=Math.cos(q);EG[3]=n/r;EG[4]=-n*r}}
function secular(c,T,d,b){
  const w=TAU/T,k2=(w/c)**2,n=b.length,B=b[n-1],R=rhoOf(B),ra=Math.sqrt(Math.abs(k2-(w/vpOf(B))**2)),rb=Math.sqrt(Math.abs(k2-(w/B)**2)),G=2*(B/w)**2,H=G*k2-1;
  let e0=R*R*(H*H-G*k2*G*ra*rb),e1=-R*ra,e2=R*(H-G*ra*rb),e3=R*rb,e4=k2-ra*rb;
  for(let m=n-2;m>=0;m--){
    const v=b[m],r=rhoOf(v);eig(k2-(w/vpOf(v))**2,d[m]);const pe=EG[1],cp=EG[2],W=EG[3],X=EG[4];eig(k2-(w/v)**2,d[m]);const qe=EG[1],cq=EG[2],Y=EG[3],Z=EG[4];
    const gk=2*(v/w)**2,g=gk*k2,h=g-1,a0=Math.exp(-pe-qe),cc=cp*cq,D=a0-cc,xz=X*Z,wy=W*Y,s=g+h;
    const a00=cc-2*g*h*D-g*gk*xz-k2*h*h*wy,a01=(k2*cp*Y-cq*X)/r,a02=-(s*D+gk*xz+k2*h*wy)/r,a03=(cp*Z-k2*cq*W)/r,a04=-(2*k2*D+xz+k2*k2*wy)/r/r;
    const a10=(g*gk*cp*Z-h*h*cq*W)*r,a12=gk*cp*Z-h*cq*W,a13=-W*Z,a30=(h*h*cp*Y-g*gk*cq*X)*r,a31=-X*Y,a32=h*cp*Y-gk*cq*X;
    const a40=-(2*g*gk*h*h*D+g*g*gk*gk*xz+h*h*h*h*wy)*r*r,a42=-(gk*h*s*D+g*gk*gk*xz+h*h*h*wy)*r,t=-2*k2,a22=a0+2*(cc-a00);
    const o0=e0*a00+e1*a10+e2*t*a42+e3*a30+e4*a40,o1=e0*a01+e1*cc+e2*t*a32+e3*a31+e4*a30,o2=e0*a02+e1*a12+e2*a22+e3*a32+e4*a42,o3=e0*a03+e1*a13+e2*t*a12+e3*cc+e4*a10,o4=e0*a04+e1*a03+e2*t*a02+e3*a01+e4*a00;
    const q=1/(Math.max(Math.abs(o0),Math.abs(o1),Math.abs(o2),Math.abs(o3),Math.abs(o4))||1);e0=o0*q;e1=o1*q;e2=o2*q;e3=o3*q;e4=o4*q}
  return e0}
function phaseC(T,d,b,c0){
  let lo=c0||.7*Math.min(...b),f0=secular(lo,T,d,b);const top=b[b.length-1]*.9995,st=.03;
  for(let c=lo+st;;c+=st){if(c>top)c=top;const f1=secular(c,T,d,b);
    if(f0*f1<=0){let a=c-st<lo?lo:c-st,z=c,fa=f0;for(let i=0;i<18;i++){const m=(a+z)/2,fm=secular(m,T,d,b);if(fa*fm<=0)z=m;else{a=m;fa=fm}}return(a+z)/2}
    if(c>=top)return NaN;f0=f1}}
function groupU(T,d,b){const h=.01,c1=phaseC(T*(1-h),d,b),c2=phaseC(T*(1+h),d,b),w1=TAU/T/(1-h),w2=TAU/T/(1+h);return(w1-w2)/(w1/c1-w2/c2)}
// ---------- radix-2 FFT, in place ----------
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let s=2;s<=n;s<<=1){const a=TAU/s*(inv?1:-1),wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=s){let ur=1,ui=0;for(let k=0;k<s/2;k++){const p=i+k,q=p+s/2,xr=re[q]*ur-im[q]*ui,xi=re[q]*ui+im[q]*ur;re[q]=re[p]-xr;im[q]=im[p]-xi;re[p]+=xr;im[p]+=xi;const t=ur*wr-ui*wi;ui=ur*wi+ui*wr;ur=t}}}
  if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}

// ---------- continuous records with earthquakes, for the preparation lab ----------
const PN=1024,PDT=.25,PW=90,PD=8,PF=k=>k/(PN*PDT);
const srcAmp=f=>f<.05||f>1?0:Math.exp(-.5*(Math.log(f/.18)/.5)**2)+.25*Math.exp(-.5*(Math.log(f/.6)/.5)**2);
const NA=Float64Array.from({length:256},(_,k)=>srcAmp(PF(k))),QA=Float64Array.from({length:256},(_,k)=>90*PF(k)**2*Math.exp(-((PF(k)/.45)**2)));
const QK=[10,34],QLAG=()=>(Math.hypot(QK[0]-PD/2,QK[1])-Math.hypot(QK[0]+PD/2,QK[1]))/uGr(.4);
const KT=Float64Array.from({length:256},(_,k)=>k?kOf(PF(k)):0);
// yields one window at a time so that the page can stay responsive
function* recordMaker(){const r=rng(9);for(let w=0;w<PW;w++){const s=[[-PD/2,0],[PD/2,0]].map(()=>[new Float64Array(PN),new Float64Array(PN)]),qk=r()<.3,t0=60+120*r();
    const add=(x,y,ph,A0)=>{for(let i=0;i<2;i++){const d=Math.hypot(x-(i?PD/2:-PD/2),y),[a,b]=s[i];for(let k=15;k<230;k++){const A=A0[k],p=ph[k]-KT[k]*d;a[k]+=A*Math.cos(p);b[k]+=A*Math.sin(p)}}};
    for(let j=0;j<28;j++){const a=TAU*r(),d=50+20*r(),ph=Float64Array.from({length:256},()=>TAU*r());add(d*Math.cos(a),d*Math.sin(a),ph,NA)}
    if(qk)add(QK[0],QK[1],Float64Array.from({length:256},(_,k)=>-TAU*PF(k)*t0),QA);
    yield{q:qk,s:s.map(([a,b])=>{fft(a,b,true);return a})}}}
function prep(x,o){let y=Float64Array.from(x);
  if(o.norm==='bit')y=y.map(Math.sign);
  if(o.norm==='ram'){const n=Math.max(0,Math.round(o.win/2/PDT)),c=new Float64Array(PN+1);for(let i=0;i<PN;i++)c[i+1]=c[i]+Math.abs(x[i]);y=y.map((v,i)=>{const a=Math.max(0,i-n),b=Math.min(PN,i+n+1);return v/((c[b]-c[a])/(b-a)||1)})}
  const re=y,im=new Float64Array(PN);fft(re,im);
  for(let k=0;k<PN;k++){const f=PF(Math.min(k,PN-k)),t=f<.05||f>1?0:1;if(!t){re[k]=im[k]=0;continue}}
  if(o.white){const A=re.map((v,k)=>Math.hypot(v,im[k])),n=8;for(let k=1;k<PN/2;k++){let s=0,q=0;for(let j=-n;j<=n;j++){const i=k+j;if(i>0&&i<PN/2){s+=A[i];q++}}s=s/q;if(!s)continue;const f=PF(k),w=Math.min(1,Math.max(0,(f-.05)/.04))*Math.min(1,Math.max(0,(1-f)/.2))/s;for(const i of[k,PN-k]){re[i]*=w;im[i]*=w}}}
  return[re,im]}
function prepStack(R,o){const a=new Float64Array(PN),b=new Float64Array(PN);let n=0;for(const w of R){if(o.drop&&w.q)continue;n++;const[ar,ai]=prep(w.s[0],o),[br,bi]=prep(w.s[1],o);for(let k=0;k<PN;k++){a[k]+=ar[k]*br[k]+ai[k]*bi[k];b[k]+=ar[k]*bi[k]-ai[k]*br[k]}}
  fft(a,b,true);const m=160,c=new Float64Array(2*m+1);for(let i=-m;i<=m;i++)c[i+m]=a[(i+PN)%PN];return{c,n}}

// ---------- coda by random walk: energy packets that scatter and get absorbed ----------
// box 0..W × 0..H km, speed v, mean free path l (km), absorption 2πf/Q per second (Q lower inside the patch)
class Coda{constructor(o){Object.assign(this,{W:40,H:24,v:1.5,f:1,Q:60,Qp:12,l:4,patch:[22,13,5],on:true,n:2600,rx:[32,12],rr:1.6},o);this.r=rng(4);this.t=0;this.E=[];this.p=null}
  fire(x,y){const n=this.n;this.t=0;this.E=[];this.src=[x,y];this.p=new Float32Array(n*4);this.k=new Float32Array(n);for(let i=0;i<n;i++){const a=TAU*(i+this.r())/n;this.p.set([x,y,Math.cos(a),Math.sin(a)],i*4);this.k[i]=1}}
  step(dt){const p=this.p;if(!p)return;const{W,H,v,f,Q,Qp,l,r,patch:[px,py,pr],rx,rr}=this,ps=1-Math.exp(-v*dt/l),a0=Math.exp(-TAU*f*dt/Q),a1=Math.exp(-TAU*f*dt/Qp);let e=0;
    for(let i=0;i<this.n;i++){const j=i*4;let x=p[j]+p[j+2]*v*dt,y=p[j+1]+p[j+3]*v*dt;if(x<0||x>W){p[j+2]*=-1;x=Math.max(0,Math.min(W,x))}if(y<0||y>H){p[j+3]*=-1;y=Math.max(0,Math.min(H,y))}p[j]=x;p[j+1]=y;
      if(r()<ps){const a=TAU*r();p[j+2]=Math.cos(a);p[j+3]=Math.sin(a)}this.k[i]*=this.on&&(x-px)**2+(y-py)**2<pr*pr?a1:a0;if((x-rx[0])**2+(y-rx[1])**2<rr*rr)e+=this.k[i]}
    this.t+=dt;this.E.push(e/this.n)}}
// ---------- depth: how a frequency averages 1/Qc over depth ----------
const NZD=22,DZ=Array.from({length:NZD},(_,i)=>.12*1.12**i),ZC=DZ.map((d,i)=>DZ.slice(0,i).reduce((a,b)=>a+b,0)+d/2);   // layers thicken downward to 11 km
const vsAt=z=>.9+2.1*(1-Math.exp(-z/2.6)),VSP=[...ZC.map(vsAt),3.05];
const KF=Array.from({length:22},(_,i)=>.09*(4.4/.09)**(i/21));         // kernels are tabulated on this frequency grid
function kernelAt(i){const T=1/KF[i],c=phaseC(T,DZ,VSP),g=DZ.map((d,j)=>{const w=VSP.slice();w[j]*=1.03;return Math.abs(phaseC(T,DZ,w,c*.9)-c)}),s=g.reduce((a,b)=>a+b,0);return g.map(q=>q/s)}
// scaling every velocity by s is the same as reading the kernel at f/s
function kernelFor(tab,f,s=1){const u=Math.log(f/s/.09)/Math.log(4.4/.09)*21,i=Math.max(0,Math.min(20,Math.floor(u))),t=Math.max(0,Math.min(1,u-i));return tab[i].map((v,j)=>v*(1-t)+tab[i+1][j]*t)}
function smallSolve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let p=i;for(let j=i;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];for(let j=i+1;j<n;j++){const f=M[j][i]/M[i][i];for(let k=i;k<=n;k++)M[j][k]-=f*M[i][k]}}
  const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=M[i][n];for(let j=i+1;j<n;j++)s-=M[i][j]*x[j];x[i]=s/M[i][i]}return x}
function depthInv(K,d,eps){const n=K[0].length,m=d.reduce((a,b)=>a+b,0)/d.length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>K.reduce((s,k)=>s+k[i]*k[j],0)+(i===j?eps*eps*(1+(i>0)*3+(i<n-1)*3):0)-(Math.abs(i-j)===1?eps*eps*3:0)));
  return smallSolve(A,Array.from({length:n},(_,i)=>K.reduce((s,k,q)=>s+k[i]*(d[q]-m),0))).map(v=>v+m)}
