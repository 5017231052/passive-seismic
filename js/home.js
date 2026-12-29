// Home page: eight lessons from the first wave to the virtual earthquake.
{
/* ---------- lessons 2 to 7: markup ---------- */
const go=(id,e,i,on)=>`<button class="go${on?' on':''}" id="${id}"${on===undefined?'':` aria-pressed="${!!on}"`}>${T(e,i)}</button>`;
$('lessons').innerHTML=sec('wave',['2. What a wave is made of','2. Bagian-bagian gelombang'],
P('Watch the two dots. The ground only goes up and down in place, while the pattern moves to the right. Four words describe it.','Amati kedua titik. Tanah hanya bergerak naik turun di tempatnya, sedangkan polanya merambat ke kanan. Ada empat istilah untuk menggambarkannya.')+
`<ol class="st one"><li><b>${TM('Amplitude','Amplitudo')}</b>${TM('How far the ground moves from rest.','Jarak gerakan tanah dari posisi diam.')}</li><li><b>${TM('Period, T','Periode, T')}</b>${TM('Seconds for one full up and down. Its inverse is the frequency, f = 1/T, in hertz (Hz).','Waktu untuk satu gerakan naik turun penuh, dalam detik. Kebalikannya adalah frekuensi, f = 1/T, dalam hertz (Hz).')}</li><li><b>${TM('Speed, v','Kecepatan, v')}</b>${TM('How fast the pattern travels. The rock decides this.','Laju perambatan pola. Nilainya ditentukan oleh batuan.')}</li><li><b>${TM('Wavelength, λ','Panjang gelombang, λ')}</b>${TM('Distance covered in one period:','Jarak yang ditempuh dalam satu periode:')} ${TX('\\lambda=v\\,T')}</li></ol>`+
P('Slide the period up. The wave gets longer, and the record below changes from that moment on.','Perbesar periodenya. Gelombang menjadi lebih panjang, dan rekaman di bawahnya berubah sejak saat itu.','try')+deeper('b-wave'),
cv('hwav','height:250px','A wave travelling through the ground with two dots one wavelength apart')+cv('hrec','height:150px','Up and down motion of the first dot against time')+
`<div class="ctl">${sl('hw-T','Period T','Periode T',1,8,.1,4)}${sl('hw-v','Speed v','Kecepatan v',1,4,.1,3)}${sl('hw-a','Amplitude','Amplitudo',.2,1,.05,.7)}</div>`+
rd([['hw-l','wavelength λ = v T','panjang gelombang λ = v T','ant'],['hw-f','frequency f = 1/T','frekuensi f = 1/T']])+P('Shown at twice the real speed.','Ditampilkan dua kali lebih cepat dari aslinya.','note'))

+sec('waves',['3. Four ways the ground can move','3. Empat cara tanah bergerak'],
P('P and S waves travel through the body of the Earth. Rayleigh and Love waves stay near the surface. In every case the rock only wiggles in place. The pattern and its energy are what travel.','Gelombang P dan S merambat di dalam tubuh Bumi. Gelombang Rayleigh dan Love merambat di dekat permukaan. Pada semua jenis, batuan hanya bergetar di tempatnya. Yang merambat adalah pola getaran dan energinya.')+
`<p id="wt" style="min-height:8em"></p>`+P('Switch between the four and follow the two marked grains.','Ganti di antara keempat jenis dan ikuti dua butir yang ditandai.','try')+deeper('b-types'),
sg('wv',[['P','P'],['S','S'],['R','Rayleigh'],['L','Love']],'R')+cv('wav','','Animated block of ground deformed by the chosen wave type'))

+sec('seismometer',['4. How a seismometer listens','4. Cara kerja seismometer'],
P('Hang a heavy mass on a soft spring. When the ground jumps, the frame jumps with it, but the mass stays behind for a moment because it is heavy. The gap between the two is the recording.','Gantungkan massa yang berat pada pegas yang lunak. Ketika tanah bergerak, rangka ikut bergerak, tetapi massa tertinggal sejenak karena berat. Selisih gerak keduanya adalah rekaman.')+
P('The spring has its own natural period. Movements much slower than that carry the mass along, and nothing is recorded. The sea shakes the ground slowly, every few seconds, so noise studies need instruments with a long natural period.','Pegas memiliki periode alaminya sendiri. Gerakan yang jauh lebih lambat akan membawa massa ikut bergerak, sehingga tidak ada yang terekam. Laut menggetarkan tanah secara perlahan, setiap beberapa detik, sehingga studi noise memerlukan alat dengan periode alami yang panjang.')+
P('Drag the frame up and down yourself. Then play the ocean swell with a natural period of 1 s, and again with 12 s.','Tarik rangkanya naik turun. Setelah itu, putar gelombang laut dengan periode alami 1 s, lalu dengan 12 s.','try')+deeper('b-sensor'),
cv('hsei','height:400px','A mass on a spring inside a frame that follows the ground, with the ground motion and the recording. Drag the frame, or use the up and down arrow keys.','grab')+
`<div class="seg">${go('hs-tap','Stamp your foot','Hentakkan kaki')}${go('hs-eq','Small earthquake','Gempa kecil')}${go('hs-sea','Ocean swell, 6 s','Gelombang laut, 6 s')}</div><div class="ctl">${sl('hs-T','Natural period of the instrument','Periode alami alat',.5,15,.5,1)}</div>`+
rd([['hs-u','largest ground movement (10 s)','gerakan tanah terbesar (10 s)'],['hs-r','of it was recorded','di antaranya terekam','ant']]))

+sec('earth-lab',['5. Waves show the inside of the Earth','5. Gelombang memperlihatkan interior Bumi'],
P('The deepest borehole reaches about 12 km. The centre of the Earth is 6,371 km down. Almost everything known about the interior comes from seismic waves, whose speed and strength depend on the rock they pass through.','Lubang bor terdalam hanya mencapai sekitar 12 km, sedangkan pusat Bumi berada pada kedalaman 6.371 km. Sebagian besar pengetahuan tentang interior Bumi diperoleh dari gelombang seismik, karena kecepatan dan kekuatannya bergantung pada batuan yang dilalui.')+
P('Shear (S) waves cannot travel through liquid, which is how the liquid outer core was recognised.','Gelombang geser (S) tidak dapat merambat dalam cairan. Dari sifat inilah inti luar yang cair dikenali.')+
P('Drag the station around the globe. Where do the two waves stop arriving?','Geser stasiun mengelilingi Bumi. Di mana kedua gelombang tidak lagi tiba?','try')+deeper('b-earth'),
`<svg class="grab" id="earth" viewBox="0 0 640 470" role="img" aria-label="${tr('Cross-section of the Earth with mantle, liquid outer core and solid inner core. P and S wave paths run from an earthquake to a movable station.')}"></svg>
<div class="ctl">${sl('e-d','Distance from the earthquake','Jarak dari gempa',10,180,1,75)}</div>`+rd([['e-p','P wave','Gelombang P','ant'],['e-s','S wave','Gelombang S','anat']])+`<p id="e-t" aria-live="polite" style="min-height:4.6em"></p>`)

+sec('rock',['6. Rock changes a wave in two ways','6. Batuan mengubah gelombang dengan dua cara'],
P('Send the same shear wave through two blocks of rock. A soft or cracked block lets it through more slowly. It also takes away some of its energy, so the wave comes out smaller.','Kirimkan gelombang geser yang sama melalui dua blok batuan. Blok yang lunak atau retak dilalui lebih lambat. Blok itu juga mengambil sebagian energinya, sehingga gelombang yang keluar lebih kecil.')+
P('These are two separate clues. <b>How late</b> is velocity, and ANT maps it. <b>How weak</b> is attenuation, and ANAT maps it. Water in cracks matters for both in a geothermal field: it does not resist shearing, and moving it costs the wave energy.','Keduanya adalah petunjuk yang berbeda. <b>Seberapa terlambat</b> menunjukkan kecepatan, dan ini dipetakan oleh ANT. <b>Seberapa lemah</b> menunjukkan atenuasi, dan ini dipetakan oleh ANAT. Air di dalam rekahan berpengaruh pada keduanya di lapangan panas bumi. Air tidak menahan geseran, dan menggerakkannya menghabiskan energi gelombang.')+
P('Add cracks, then fill them with water. Which clue changes most?','Tambahkan rekahan, lalu isi dengan air. Petunjuk mana yang paling berubah?','try')+deeper('b-rock'),
cv('hroc','height:360px','Two blocks of rock crossed by the same wave, and what a sensor records behind each')+
`<div class="ctl">${sl('hr-c','Cracks in the lower block','Rekahan di blok bawah',0,100,1,50)}</div>`+sg('hr-f',[['dry','Dry cracks','Rekahan kering'],['wet','Filled with water','Berisi air']],'dry')+`<div class="seg">${go('hr-go','Send the wave again','Kirim gelombang lagi')}</div>`+
rd([['hr-d','later than solid rock','lebih lambat dari batuan padat','ant'],['hr-a','of the solid-rock strength is left','kekuatan tersisa dibandingkan batuan padat','anat']])+P('Illustrative values for a 1 Hz wave over 12 km.','Nilai ilustratif untuk gelombang 1 Hz sepanjang 12 km.','note'))

+sec('passive',['7. The ground is never quiet','7. Tanah tidak pernah diam'],
P('Active surveys bring their own source, such as a vibrator truck or explosives. They give sharp images and are costly on steep volcanic terrain. Passive surveys leave seismometers in the ground and use whatever arrives: earthquakes, or the continuous background called ambient noise.','Survei aktif menggunakan sumber buatan, misalnya truk vibrator atau bahan peledak. Citranya tajam, tetapi biayanya besar di medan vulkanik yang terjal. Survei pasif menempatkan seismometer dan menggunakan gelombang yang datang sendiri, yaitu gempa bumi atau getaran latar yang disebut ambient noise.')+
P('Noise has different makers at different periods. Between 1 and 30 seconds the ocean dominates, and that is the part ANT and ANAT mostly use.','Sumber noise berbeda pada setiap periode. Pada periode 1 sampai 30 detik, sumber utamanya adalah laut, dan rentang inilah yang paling banyak digunakan ANT dan ANAT.')+
P('Slide through the periods and see who is shaking the ground.','Geser periodenya dan lihat apa yang menggetarkan tanah.','try')+deeper('b-noise'),
cv('hnoi','height:340px','A car, ocean waves and the whole Earth above a curve of noise strength against period')+
`<div class="ctl">${sl('hn-p','Period','Periode',-1,2.7,.01,.84)}</div><div class="seg">${go('hn-1','People','Manusia')}${go('hn-2','Colliding ocean waves','Pertemuan gelombang laut')}${go('hn-3','Swell on the coast','Gelombang di pantai')}${go('hn-4','The hum of the Earth','Dengung Bumi')}</div><h3 id="hn-h" style="margin-top:4px"></h3><p id="hn-t" aria-live="polite" style="min-height:5em"></p>`+
P('The curve is schematic. Bands after McNamara & Boaz (2019).','Kurvanya skematis. Rentang menurut McNamara & Boaz (2019).','note'));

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
$('h-re').onclick=()=>{restart(1);run=true;$('h-go').classList.add('on');drawCC()};
slide(['h-d','h-k'],()=>{D=val('h-d');kap=val('h-k');restart(60);drawCC();drawMap(clock)});

/* ---------- lesson 1: tap the island ---------- */
const TG=[['A',11.5,14.5],['B',28.5,8.5],['C',25,17]],GT=20;let gs=[17,7.5],gt=0,gl=0,gk=0,gUser=false,gWait=0,ig=-1;
const gD=()=>TG.map(([,x,y])=>Math.max(.3,Math.hypot(x-gs[0],y-gs[1]))),wig=q=>q<0||q>7?0:Math.exp(-q/1.5)*Math.sin(TAU*q/1.1)*Math.min(1,q/.25)*1.5,gA=d=>1/Math.sqrt(Math.max(1,d/3));
function drawTap(){const[x,w,h]=fit('htap'),S=w/40,v=val('hg-v'),cx=w/2,cy=h/2,ir=h*.36,X=q=>q*S,Y=q=>q/21.5*h,sx=X(gs[0]),sy=Y(gs[1]),D=gD(),H=h/21.5;
  const rings=c=>{for(let i=0;i<5;i++){const r=(gt*v-i*1.5);if(r<=0)continue;x.globalAlpha=clamp(1.15-r/42,0,1)*(1-i*.17);x.beginPath();x.ellipse(sx,sy,r*S,r*H,0,0,TAU);x.strokeStyle=c;x.lineWidth=i?2:3.4;x.stroke()}x.globalAlpha=1};
  rings(K.sunink);const p=isl(cx,cy,ir,0);x.beginPath();p.forEach(q=>x.lineTo(...q));x.fillStyle=K.isle;x.fill();x.save();x.clip();for(let j=1;j<6;j++){x.globalAlpha=.35;line(x,isl(cx+w*.012*j,cy-h*.02*j,ir*(1-j*.165),j),K.isleline,1)}x.globalAlpha=1;rings(K.isleline);x.restore();
  if(gl>0)TG.forEach(([,a,b],i)=>{const r=D[i]*gl;x.beginPath();x.ellipse(X(a),Y(b),r*S,r*H,0,0,TAU);x.setLineDash([7,6]);x.strokeStyle=K.anat;x.lineWidth=3;x.stroke();x.setLineDash([])});
  if(gl>.97){dot(x,sx,sy,13,K.anat,K.bg);dot(x,sx,sy,4,K.bg)}else{x.strokeStyle=K.isle;dot(x,sx,sy,8,K.sun,K.anat)}
  x.font='750 17px Archivo,Helvetica,sans-serif';TG.forEach(([n,a,b],i)=>{const q=wig(gt-D[i]/v)*gA(D[i])*11,px=X(a)+q,py=Y(b);x.lineWidth=2;tri(x,px,py,i===ig?16:13,K.isleline,K.isle);x.lineWidth=4;x.strokeStyle=K.isle;x.textAlign='center';x.strokeText(n,px,py-17);txt(x,n,px,py-17,K.isleline,'center')})}
function drawTrc(){const[x,w,h]=fit('htrc'),v=val('hg-v'),D=gD(),l=30,X=t=>l+t/GT*(w-l-8),rh=(h-34)/3;
  TG.forEach(([n],i)=>{const y=rh*(i+.55),ta=D[i]/v,A=gA(D[i]),e=Math.min(GT,gt);line(x,[[l,y],[X(GT),y]],K.sunink,.6);const p=[];for(let t=0;t<=e;t+=.06)p.push([X(t),y-wig(t-ta)*A*rh*.4]);line(x,p,K.sunink,2.4);x.font='750 18px Archivo,Helvetica,sans-serif';txt(x,n,4,y+6,K.sunink);x.font='600 14px Archivo,Helvetica,Arial,sans-serif';
    if(gt>=ta){line(x,[[X(ta),y-rh*.42],[X(ta),y+rh*.42]],K.anat,2.5);txt(x,num(D[i],0)+' km',w-8,y-9,K.sunink,'right')}});
  if(gt<GT)line(x,[[X(gt),4],[X(gt),h-28]],K.anat,1.5);for(const t of[0,5,10,15,20])txt(x,t+(t===20?' s':''),X(t)-(t===20?14:0),h-6,K.sunink,t?'center':'left');
  D.forEach((d,i)=>set('hg-'+'abc'[i],num(d/v,1)+' s'));set('hg-vo',num(v,1)+' km/s')}
const shake=(x,y)=>{gs=[x,y];gt=still?GT:0;gl=0;delete tw.loc;$('hg-loc').classList.remove('on');drawTap();drawTrc()};
drag('htap',{move(x,y,w,h,first){gUser=true;const a=x/w*40,b=y/h*21.5;if(first)ig=TG.findIndex(q=>Math.hypot(q[1]-a,q[2]-b)<2);if(ig<0){if(first)shake(a,b)}else{TG[ig][1]=clamp(a,1,39);TG[ig][2]=clamp(b,1.5,20.5);drawTap();drawTrc()}},up(){if(ig>=0){ig=-1;shake(...gs)}},key(a,b){gUser=true;shake(clamp(gs[0]+a*2,1,39),clamp(gs[1]+b*2,1,20.5))}});
$('hg-go').onclick=()=>{gUser=true;shake(...gs)};$('hg-loc').onclick=()=>{gUser=true;gt=GT;const on=gl>0;$('hg-loc').classList.toggle('on',!on);if(on){gl=0;delete tw.loc;drawTap()}else tween('loc',1300,p=>{gl=p;drawTap()});drawTrc()};
slide(['hg-v'],()=>{gUser=true;drawTap();drawTrc()});

/* ---------- lesson 2: anatomy ---------- */
let wph=0,wh=[],wt0=0;
function drawPW(d=0){const T=val('hw-T'),v=val('hw-v'),A=val('hw-a'),la=v*T,s=d*2;wph+=TAU*s/T;wt0+=s;if(!wh.length)for(let t=-24;t<0;t+=.04)wh.push([t,A*Math.sin(TAU*t/T+wph)]);if(s)wh.push([wt0,A*Math.sin(wph)]);while(wh.length&&wh[0][0]<wt0-24)wh.shift();
  const[x,w,h]=fit('hwav'),X=q=>q/38*w,y0=h*.52,am=h*.24,x0=3.5,U=q=>A*Math.sin(wph-TAU*(q-x0)/la),Y=u=>y0-u*am;
  x.beginPath();x.moveTo(0,h);for(let i=0;i<=200;i++)x.lineTo(w*i/200,Y(U(38*i/200)));x.lineTo(w,h);x.fillStyle=K.sun;x.fill();for(let j=1;j<6;j++){x.globalAlpha=.5-j*.08;line(x,Array.from({length:101},(_,i)=>[w*i/100,Y(U(38*i/100)*(1-j*.16))+j*h*.075]),K.sunink,1)}x.globalAlpha=1;line(x,Array.from({length:201},(_,i)=>[w*i/200,Y(U(38*i/200))]),K.ink,3);
  dash(x,[[0,y0],[w,y0]],K.sunink,1);const br=(a,b,y,s,c)=>{line(x,[[a,y-7],[a,y+7]],c,2.5);line(x,[[b,y-7],[b,y+7]],c,2.5);line(x,[[a,y],[b,y]],c,2.5);const m=x.measureText(s).width,q=clamp((a+b)/2,m/2+6,w-m/2-6);x.fillStyle=K.pan;x.fillRect(q-m/2-6,y-11,m+12,21);txt(x,s,q,y+5,c,'center')};
  const bx=Math.min(X(x0+la),w-4);br(X(x0),bx,15,'λ = '+num(la,1)+' km',K.ant);line(x,[[X(x0),22],[X(x0),Y(U(x0))]],K.ant,1);if(x0+la<38)line(x,[[bx,22],[bx,Y(U(x0+la))]],K.ant,1);dot(x,X(x0),Y(U(x0)),9,K.anat,K.bg);if(x0+la<38)dot(x,X(x0+la),Y(U(x0+la)),9,K.anat,K.bg);
  const[r,W,H]=fit('hrec'),RX=t=>W-14-(wt0-t)/24*(W-14),ry=H*.56,ra=H*.3;line(r,[[0,ry],[W,ry]],K.line,1);line(r,wh.map(([t,u])=>[RX(t),ry-u*ra]),K.anat,2.6);dot(r,W-14,ry-A*Math.sin(wph)*ra,8,K.anat,K.pan);
  const tw2=T/24*(W-14);line(r,[[W-14-tw2,12],[W-14,12]],K.ink,2.5);for(const q of[W-14-tw2,W-14])line(r,[[q,6],[q,18]],K.ink,2.5);txt(r,'T = '+num(T,1)+' s',W-22-tw2,17,K.ink,'right');txt(r,L('time →','waktu →'),2,H-4,K.ink);
  set('hw-To',num(T,1)+' s');set('hw-vo',num(v,1)+' km/s');set('hw-ao',num(A*100)+'%');set('hw-l',num(la,1)+' km');set('hw-f',num(1/T,2)+' Hz')}
slide(['hw-T','hw-v','hw-a'],()=>{if(still){wh=[];drawPW()}});

/* ---------- lesson 4: mass on a spring ---------- */
let sU=0,sG=0,sM=0,sV=0,sH=[],sT=0,sE=[],sP=0;const SRC={tap:q=>.9*Math.exp(-(((q-.25)/.09)**2))-.5*Math.exp(-(((q-.5)/.12)**2)),eq:q=>q>14?0:Math.min(1,q)*Math.exp(-q/4)*(.8*Math.sin(TAU*q/.9)+.4*Math.sin(TAU*q/.55+1)),sea:q=>q>30?0:.75*Math.min(1,q/4)*Math.min(1,(30-q)/4)*Math.sin(TAU*q/6)};
function stepS(d){const w0=TAU/val('hs-T'),n=Math.ceil(d/.004),e=d/n;for(let i=0;i<n;i++){sT+=e;sG+=(sP-sG)*Math.min(1,e*16);const u=sG+sE.reduce((a,[k,t])=>a+SRC[k](sT-t),0),du=(u-sU)/e;sU=u;sV+=(-w0*w0*(sM-u)-1.4*w0*(sV-du))*e;sM+=sV*e}sE=sE.filter(q=>sT-q[1]<31);sH.push([sT,sU,sU-sM]);while(sH.length&&sH[0][0]<sT-20)sH.shift()}
function drawSei(){const[x,w,h]=fit('hsei'),fw=Math.min(210,w*.36),k=h*.13,g=h*.8,uy=-sU*k,my=-sM*k,L0=8,t=14+k*1.05,fy=t+uy,fh=g-t-10,cx=L0+fw/2,mm=h*.36+k*.5+my,mh=h*.13;
  x.fillStyle=K.sun;x.fillRect(0,g+uy,fw+26,h-g+k*1.3);line(x,[[0,g+uy],[fw+26,g+uy]],K.ink,3);
  x.strokeStyle=K.ink;x.lineWidth=6;x.lineJoin='miter';x.strokeRect(L0+10,fy,fw-10,fh+10);x.lineJoin='round';
  const s0=fy+4,s1=mm,sp=[[cx,s0]];for(let i=0;i<=16;i++)sp.push([cx+(i%2?1:-1)*(i===0||i===16?0:13),s0+8+(s1-s0-16)*i/16]);sp.push([cx,s1]);line(x,sp,K.ink,2.6);
  x.fillStyle=K.anat;x.fillRect(cx-fw*.22,mm,fw*.44,mh);x.font='700 15px Archivo,Helvetica,sans-serif';txt(x,L('mass','massa'),cx,mm+mh/2+5,K.bg,'center');x.font='600 14px Archivo,Helvetica,Arial,sans-serif';
  const mid=mm+mh/2;line(x,[[cx+fw*.22,mid],[L0+fw-6,mid]],K.anat,4);dot(x,L0+fw-6,mid,6,K.anat,K.pan);txt(x,L('ground','tanah'),L0+4,Math.min(h-6,g+uy+24),K.sunink);
  const l=fw+44,W=w-l-6,X=q=>l+W-(sT-q)/20*W,row=(y,i,c,s)=>{line(x,[[l,y],[l+W,y]],K.line,1);line(x,sH.map(q=>[X(q[0]),y-clamp(q[i],-1.7,1.7)*h*.115]),c,2.6);if(sH.length)dot(x,l+W,y-clamp(sH[sH.length-1][i],-1.7,1.7)*h*.115,6,c,K.pan);txt(x,s,l,y-h*.17,K.ink)};
  row(h*.25,1,K.ink,L('What the ground did','Gerakan tanah'));row(h*.72,2,K.anat,L('What was recorded','Hasil rekaman'));txt(x,L('time →','waktu →'),l,h-4,K.ink);
  const c=sH.filter(q=>q[0]>sT-10),mu=c.reduce((a,q)=>Math.max(a,Math.abs(q[1])),0),mr=c.reduce((a,q)=>Math.max(a,Math.abs(q[2])),0);if(sH.n!==Math.floor(sT*6)){sH.n=Math.floor(sT*6);set('hs-u',mu>.02?num(mu,2)+' mm':L('still','diam'));set('hs-r',mu>.05?num(Math.min(1,mr/mu)*100)+'%':'–')}set('hs-To',num(val('hs-T'),1)+' s')}
const src=k=>()=>{sE=sE.filter(q=>k==='tap'||q[0]==='tap');sE.push([k,sT]);if(still){sH=[];sE=[];sU=sM=sV=0;sE.push([k,sT]);for(let i=0;i<600;i++)stepS(.03);drawSei()}};for(const k of['tap','eq','sea'])$('hs-'+k).onclick=src(k);
drag('hsei',{hit:(x,y,w)=>x<Math.min(210,w*.36)+26,move(x,y,w,h,first){if(first)drawSei.o=y+sP*h*.13;sP=clamp((drawSei.o-y)/(h*.13),-1,1)},up(){sP=0},key(a,b){sP=clamp(-b,-1,1);setTimeout(()=>sP=0,160)}});
slide(['hs-T'],drawSei);

/* ---------- lesson 6: two blocks ---------- */
const CR=(()=>{const r=rng(17);return Array.from({length:110},()=>[r(),r(),r()*TAU,.5+r()])})(),RT=11;let rF='dry',rt=RT,rAuto=true;
// illustrative: cracks slow the shear wave, and water in them raises the loss
const rockOf=()=>{const c=val('hr-c')/100,v=3*(1-(rF==='wet'?.5:.42)*c),iq=.005+(rF==='wet'?.065:.012)*c;return[[3,.005,0],[v,iq,c]].map(([v,i,c])=>({v,c,t:12/v,a:Math.exp(-Math.PI*12*i/v)}))};
function drawRock(){const[x,w,h]=fit('hroc'),R=rockOf(),bw=w*.6,bh=h*.36,pls=q=>Math.exp(-((q/.55)**2))*Math.cos(TAU*q);
  R.forEach((r,i)=>{const y=i?h*.53:h*.075,cy=y+bh/2;x.fillStyle=i?mix(K.sun,K.pan,.15):K.line;x.fillRect(0,y,bw,bh);x.save();x.beginPath();x.rect(0,y,bw,bh);x.clip();
    if(i)CR.forEach(([a,b,t,l],j)=>{if(j/110>=r.c)return;const u=Math.cos(t)*l*13,q=Math.sin(t)*l*13;line(x,[[a*bw-u,y+b*bh-q],[a*bw+u,y+b*bh+q]],rF==='wet'?(dark()?'#7fd0ea':'#1f7fa3'):K.ink,rF==='wet'?4:1.6)});
    const f=rt*r.v/12;for(let k=0;k<9;k++){const yy=y+bh*(k+.5)/9,fade=1-Math.abs(k-4)/8;x.globalAlpha=.25+.75*fade;line(x,Array.from({length:90},(_,j)=>{const s=j/89,dt=(f-s)*12/r.v;return[s*bw,yy-pls(dt)*bh*.16*Math.pow(r.a,s)]}),i?K.anat:K.ink,k===4?3.4:1.6)}x.restore();x.globalAlpha=1;
    tri(x,bw+13,cy,10,i?K.anat:K.ink);const l=bw+34,W=w-l-4,X=t=>l+t/RT*W;line(x,[[l,cy],[l+W,cy]],K.line,1);const p=[];for(let t=0;t<=Math.min(rt,RT);t+=.04)p.push([X(t),cy-pls(t-r.t)*r.a*bh*.46]);line(x,p,i?K.anat:K.ink,2.6);if(rt<RT&&rt>0)dot(x,X(rt),cy-pls(rt-r.t)*r.a*bh*.46,5,i?K.anat:K.ink);
    txt(x,i?L('Your rock','Batuan Anda'):L('Solid rock','Batuan padat'),2,y-6,K.ink)});
  const l=bw+34,W=w-l-4,X=t=>l+t/RT*W;if(rt>=R[1].t){const y=h*.485;line(x,[[X(R[0].t),h*.255],[X(R[0].t),y]],K.ant,1.6);line(x,[[X(R[1].t),y],[X(R[1].t),h*.71]],K.ant,1.6);line(x,[[X(R[0].t),y],[X(R[1].t),y]],K.ant,5)}txt(x,L('time →','waktu →'),l,h-6,K.ink);
  set('hr-co',num(val('hr-c'))+'%');set('hr-d',num(R[1].t-R[0].t,1)+' s');set('hr-a',num(R[1].a/R[0].a*100)+'%')}
const send=()=>{rt=still?RT:0;drawRock()};$('hr-go').onclick=send;slide(['hr-c'],drawRock);settle(['hr-c'],send);seg('hr-f',v=>{rF=v;send()});

/* ---------- lesson 7: who shakes the ground ---------- */
const NX=[[1,['People','Manusia'],['Traffic, machines and footsteps shake the ground quickly, many times a second. These waves are short and fade within a few kilometres.','Lalu lintas, mesin, dan langkah kaki menggetarkan tanah dengan cepat, beberapa kali dalam satu detik. Gelombangnya pendek dan meluruh dalam beberapa kilometer.']],
 [10,['Colliding ocean waves','Pertemuan gelombang laut'],['The strongest noise on Earth, around 5 to 10 s. Ocean waves running into each other from opposite directions press on the sea floor, at half the period of the waves themselves.','Noise terkuat di Bumi, pada sekitar 5 sampai 10 s. Gelombang laut yang bertemu dari arah berlawanan menekan dasar laut, dengan periode setengah dari periode gelombangnya.']],
 [30,['Swell on the coast','Gelombang di pantai'],['Long swell pushes directly on the shallow sea floor near the coast, around 10 to 20 s. These waves are tens of kilometres long and feel the deeper crust.','Gelombang laut yang panjang menekan langsung dasar laut dangkal di dekat pantai, pada sekitar 10 sampai 20 s. Panjang gelombang seismiknya puluhan kilometer dan peka terhadap kerak yang lebih dalam.']],
 [1e9,['The hum of the Earth','Dengung Bumi'],['Very long ocean waves keep the whole planet moving gently, with periods from half a minute to several minutes. Only sensitive instruments can record it.','Gelombang laut yang sangat panjang membuat seluruh planet terus bergerak pelan, dengan periode dari setengah menit sampai beberapa menit. Hanya alat yang peka yang dapat merekamnya.']]];
let nK=-1;function drawNoi(d=0){const[x,w,h]=fit('hnoi'),q=val('hn-p'),p=10**q,X=v=>(v+1)/3.7*w,lv=v=>.1+.42*Math.exp(-(((v+.55)/.33)**2))+.92*Math.exp(-(((v-.85)/.17)**2))+.42*Math.exp(-(((v-1.17)/.11)**2))+.2*Math.exp(-(((v-2.5)/.5)**2)),yb=h-28,Y=v=>yb-v*h*.33,t=clock,on=p<1?0:p<30?1:2;
  const zone=(a,b,c,i)=>{x.beginPath();x.moveTo(X(a),yb);for(let k=0;k<=60;k++){const v=a+(b-a)*k/60;x.lineTo(X(v),Y(lv(v)))}x.lineTo(X(b),yb);x.globalAlpha=i===on?1:.3;x.fillStyle=c;x.fill();x.globalAlpha=1},l1=Math.log10(30);zone(-1,0,K.ink,0);zone(0,l1,dark()?'#f6d51f':'#e6c200',1);zone(l1,2.7,K.soft,2);
  const amp=i=>i===on?1:.25,top=h*.29;                                       // the three makers, each above its own periods
  {const a=amp(0),cx=X(-.5),b=top-Math.abs(Math.sin(t*17))*5*a,s=Math.min(1,w/560);x.globalAlpha=on===0?1:.35;x.fillStyle=K.ink;x.beginPath();x.roundRect(cx-34*s,b-24*s,68*s,20*s,5);x.fill();x.beginPath();x.roundRect(cx-20*s,b-40*s,38*s,20*s,6);x.fill();for(const k of[-18,18]){dot(x,cx+k*s,top-3,8*s,K.ink,K.pan);const r=t*9*a;line(x,[[cx+k*s,top-3],[cx+k*s+6*s*Math.cos(r),top-3+6*s*Math.sin(r)]],K.pan,2)}line(x,[[X(-1)+4,top+6],[X(0)-8,top+6]],K.ink,2)}
  {const a=amp(1),x0=X(0)+6,x1=X(l1)-10,m=p<10?1:0;x.globalAlpha=on===1?1:.35;for(let k=0;k<3;k++){x.beginPath();x.moveTo(x0,top+8);for(let i=0;i<=60;i++){const z=i/60,W=m?.5*(Math.sin(z*22-t*3+k)+Math.sin(z*22+t*3+k*2)):Math.sin(z*(12-k)-t*2.4+k*1.3);x.lineTo(x0+(x1-x0)*z,top-30+k*13-W*(9+7*a))}x.lineTo(x1,top+8);x.fillStyle=mix(K.ant,K.pan,.55-k*.22);x.fill()}}
  {const a=amp(2),cx=X((l1+2.7)/2),r=Math.min(30,w*.06),e=.17*Math.sin(t*1.5)*a;x.globalAlpha=on===2?1:.35;x.beginPath();x.ellipse(cx,top-26,r*(1+e),r*(1-e),0,0,TAU);x.fillStyle=K.anat;x.fill();x.beginPath();x.ellipse(cx,top-26,r*.52*(1+e),r*.52*(1-e),0,0,TAU);x.fillStyle=dark()?'#f6d51f':'#f6d51f';x.fill()}x.globalAlpha=1;
  const mx=clamp(X(q),2,w-2),my=Y(lv(q));line(x,[[mx,top+16],[mx,yb]],K.hot,2.5);dot(x,mx,my-2+Math.sin(t*clamp(9/Math.pow(p,.45),.8,26))*8,9,K.hot,K.bg);
  line(x,[[0,yb],[w,yb]],K.ink,1.5);for(const[v,s]of[[-1,.1],[0,1],[1,10],[2,100]])txt(x,num(s,s<1?1:0)+' s',clamp(X(v),2,w),h-8,K.ink,v>-1?'center':'left');if(w>430)txt(x,L('period','periode'),w-2,h-8,K.ink,'right');
  set('hn-po',p<10?num(p,p<1?2:1)+' s':num(p)+' s');const k=NX.findIndex(z=>p<=z[0]*1.0001),key=k+lang;if(nK!==key){nK=key;$('hn-h').textContent=L(...NX[k][1]);const e=$('hn-t');e.innerHTML=LH(...NX[k][2]);e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');[1,2,3,4].forEach(j=>$('hn-'+j).classList.toggle('on',j===k+1))}}
slide(['hn-p'],()=>drawNoi());[-.55,.85,1.17,2.4].forEach((v,i)=>$('hn-'+(i+1)).onclick=()=>glide({'hn-p':v},drawNoi,900));

/* ---------- Earth: ray paths are simplified, shadow limits are the usual 104° and 140° ---------- */
const E0={x:320,y:235,r:205};
function earth(){const{x:cx,y:cy,r:R}=E0,s=R/6371,d=val('e-d'),a=d*Math.PI/180,at=(r,b)=>[cx+R*r*Math.sin(b),cy-R*r*Math.cos(b)],p=q=>q.map(v=>v.toFixed(1)).join(' ');
  const C=(r,f)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`,Q=[at(1,0),at(1,a)];
  const TT=(x,y,t,c='var(--ink)',an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${c}">${t}</text>`;
  const ray=(rt,off,col)=>{const c=2*rt-Math.cos(a/2);return`<path d="M${p(Q[0])}Q${p(at(c-off,a/2))} ${p(Q[1])}" fill="none" stroke="${col}" stroke-width="4" class="${off>0?'rp':'rs'}"/>`};
  const direct=d<=104,core=d>=140;let g='';
  if(direct){const rt=Math.cos(a/2)*(1-.12*d/104);g=ray(rt,.05,'var(--ant)')+ray(rt,-.03,'var(--anat)')}
  if(core){const t=(180-d)/40,m=at(.36*t,a/2),e1=at(.546,.16+.3*t),e2=at(.546,a-.16-.3*t);g=`<path d="M${p(Q[0])}Q${p(at(.8,.03+.1*t))} ${p(e1)}Q${p(m)} ${p(e2)}Q${p(at(.8,a-.03-.1*t))} ${p(Q[1])}" fill="none" stroke="var(--ant)" stroke-width="4" class="rp"/>`}
  if(!direct){const e=at(.6,.62),f=at(.555,.75);g+=`<path d="M${p(Q[0])}Q${p(at(.8,.22))} ${p(at(.553,.66))}" fill="none" stroke="var(--anat)" stroke-width="4" class="rs"/><path d="M${p(at(.553,.56))}L${p(at(.553,.76))}" stroke="var(--anat)" stroke-width="8"/>`}
  const arc=(b1,b2,c)=>[1,-1].map(k=>`<path d="M${p(at(1.05,k*b1))}A${R*1.05} ${R*1.05} 0 0 ${k>0?1:0} ${p(at(1.05,k*b2))}" fill="none" stroke="${c}" stroke-width="7"/>`).join(''),D2=Math.PI/180;
  $('earth').innerHTML=C(R,'var(--ink)')+C(R-3,'light-dark(#f3b58c,#6b3a1f)')+C(3480*s,'light-dark(#f6d51f,#b79a08)')+C(1221*s,'light-dark(#fff6bd,#f3e27a)')+arc(104*D2,140*D2,'var(--soft)')+
    TT(cx-R*.72,cy+4,L('Mantle','Mantel'))+TT(cx,cy+68,L('Liquid outer core','Inti luar, cair'),'#15140c')+TT(cx,cy+5,L('Inner core','Inti dalam'),'#15140c')+g+
    TT(cx+R*1.12,cy+R*1.06,L('P shadow','Bayangan P'),'var(--soft)')+TT(cx-R*1.12,cy+R*1.06,L('P shadow','Bayangan P'),'var(--soft)')+
    `<path transform="translate(${p(at(1.03,0))}) scale(1.5)" d="M0-10l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="var(--ink)"/>`+TT(cx+24,20,L('Earthquake','Gempa'),'var(--ink)','start')+
    `<g transform="translate(${p(at(1.06,a))}) rotate(${d})"><path id="e-sta" d="M-15-22h30L0 6z" fill="var(--anat)" stroke="var(--bg)" stroke-width="3"/></g><circle id="e-c1" fill="var(--ant)" stroke="var(--bg)" stroke-width="2.5" r="0"/><circle id="e-c2" fill="var(--anat)" stroke="var(--bg)" stroke-width="2.5" r="0"/>`;
  $('e-do').textContent=d+'°';const y=L('arrives','tiba'),n=L('no arrival','tidak tiba');$('e-p').textContent=direct||core?y:n;$('e-s').textContent=direct?y:n;$('e-p').dataset.ok=direct||core?1:'';$('e-s').dataset.ok=direct?1:'';
  $('e-t').textContent=direct?L('Both waves reach the station through the mantle. The farther the station, the deeper the path.','Kedua gelombang mencapai stasiun melalui mantel. Semakin jauh stasiun, semakin dalam lintasannya.'):core?L('P waves cross the liquid core and arrive bent. S waves stop at the core, because liquid cannot be sheared.','Gelombang P menembus inti cair dan tiba dengan arah terbelokkan. Gelombang S berhenti di inti, karena cairan tidak dapat digeser.'):L('The shadow zone. The core bends direct P waves away from here, and S waves are stopped by the liquid.','Zona bayangan. Inti membelokkan gelombang P langsung menjauh dari wilayah ini, dan gelombang S dihentikan oleh cairan.')}
slide(['e-d'],earth);drag('earth',{move(x,y,w,h){const u=x/w*640-E0.x,v=y/h*470-E0.y;$('e-d').value=Math.abs(Math.atan2(u,-v))*180/Math.PI;earth()}});
// a P and an S pulse leave the earthquake together, and the station shakes when one arrives
let eT=0;function pulses(d){eT=(eT+d/2.6)%2.5;let j=0;[['.rp','e-c1',1],['.rs','e-c2',.58]].forEach(([q,c,s])=>{const l=$('earth').querySelector(q),e=$(c);if(!e)return;const u=eT*s;if(!l||u>1){e.setAttribute('r',0)}else{const g=l.getPointAtLength(l.getTotalLength()*u);e.setAttribute('cx',g.x);e.setAttribute('cy',g.y);e.setAttribute('r',10)}
  if(l&&$(s===1?'e-p':'e-s').dataset.ok&&u>1&&u<1.35)j+=Math.sin(u*150)*(1.35-u)*(s===1?16:26)});$('e-sta')?.setAttribute('transform',`translate(${j.toFixed(1)} 0)`)}
/* ---------- question finder ---------- */
$('q-s').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const was=b.getAttribute('aria-pressed')==='true';press('q-s',was?'':b.dataset.v);document.querySelectorAll('#doors>*').forEach(d=>{const on=!was&&d.dataset.v===b.dataset.v;d.classList.toggle('hit',on);d.classList.toggle('dim',!was&&!on)})});
/* ---------- wave types ---------- */
let wt='R';const wW={P:0,S:0,R:1,L:0},WT={P:['Particles move back and forth along the direction of travel. P waves are the fastest and pass through solids and liquids.','Partikel bergerak maju mundur searah rambatan. Gelombang P paling cepat dan dapat merambat di zat padat maupun cair.'],
S:['Particles move across the direction of travel. S waves are slower than P, exist only in solids, and are sensitive to fractures and fluid. ANT aims at their speed, Vs.','Partikel bergerak tegak lurus arah rambat. Gelombang S lebih lambat daripada P, hanya merambat di zat padat, serta peka terhadap rekahan dan fluida. Kecepatannya, Vs, adalah target ANT.'],
R:['Particles roll in ellipses in the vertical plane. At the surface, a grain at the top of its loop moves against the direction of travel. About a fifth of a wavelength down it only moves up and down, and below that it rolls the other way (Shearer, 2019). Rayleigh waves dominate correlations of vertical records, so ANT and ANAT are usually built on them.','Partikel bergerak elips pada bidang vertikal. Di permukaan, partikel di puncak elips bergerak berlawanan dengan arah rambat. Pada kedalaman sekitar seperlima panjang gelombang, gerakannya hanya naik turun, dan di bawahnya arah putaran berbalik (Shearer, 2019). Gelombang Rayleigh mendominasi korelasi komponen vertikal, sehingga ANT dan ANAT umumnya menggunakannya.'],
L:['Particles slide sideways, parallel to the surface, and the motion fades with depth. Measuring Love waves needs horizontal components.','Partikel bergerak menyamping sejajar permukaan, dan gerakannya berkurang terhadap kedalaman. Gelombang Love diukur dengan komponen horizontal.']};
function drawWave(t){const[x,w,h]=fit('wav'),nx=32,ny=8,nz=9,u=w/(nx+ny*.5+3),k=TAU/13,a=u*.75,X0=u*1.2,Y0=h*.42;
  const P=(i,j,z,q=t)=>{const p=k*i-q*2.4,d=Math.exp(-z/3.2),[rh,rv]=rayl(z/13);const s=Math.sin(p);let ux=wW.P*s+wW.R*1.1*s*rh,uy=wW.L*1.5*s*d,uz=wW.S*s+wW.R*1.15*Math.cos(p)*rv;
    ux*=a;uz*=a;uy*=a;return[X0+i*u+j*u*.5+ux+uy*.7,Y0-j*u*.42+z*u*(h*.5/(nz*u))-uz-uy*.55]};
  const face=(pts,c)=>{x.beginPath();pts.forEach(q=>x.lineTo(...q));x.closePath();x.fillStyle=c;x.fill()},rg=n=>Array.from({length:n+1},(_,i)=>i);
  face([...rg(nx).map(i=>P(i,0,0)),...rg(nx).reverse().map(i=>P(i,ny,0))],K.sun);
  face([...rg(nx).map(i=>P(i,0,0)),...rg(nz).map(z=>P(nx,0,z)),...rg(nx).reverse().map(i=>P(i,0,nz))],K.pan);
  face([...rg(ny).map(j=>P(nx,j,0)),...rg(nz).map(z=>P(nx,ny,z)),...rg(ny).reverse().map(j=>P(nx,j,nz)),...rg(nz).reverse().map(z=>P(nx,0,z))],K.line);
  for(let i=0;i<=nx;i++){line(x,rg(ny).map(j=>P(i,j,0)),K.ink,1);line(x,rg(nz).map(z=>P(i,0,z)),K.ink,1)}
  for(let j=0;j<=ny;j++)line(x,rg(nx).map(i=>P(i,j,0)),K.ink,1);for(let z=0;z<=nz;z++)line(x,rg(nx).map(i=>P(i,0,z)),K.ink,z?1:2);
  for(const z of[0,6]){line(x,Array.from({length:41},(_,n)=>P(8,0,z,n*TAU/96)),K.anat,2);x.beginPath();x.arc(...P(8,0,z),4,0,TAU);x.fillStyle=K.anat;x.fill()}
  txt(x,L('Direction of travel →','Arah rambat →'),X0,18,K.ink)}
seg('wv',v=>{const a={...wW};wt=v;wtext();tween('wt',700,p=>{for(const k in wW)wW[k]=a[k]+((k===v)-a[k])*p;if(still)drawWave(clock)})});const wtext=()=>{$('wt').innerHTML=M(LH(...WT[wt]))};
/* ---------- start ---------- */
restart(still?MAX:40);$('h-go').classList.toggle('on',run);
if(still){gt=GT;sH=[];src('eq')()}
START.home=()=>{if(still)return;anim('htap',d=>{if(gt<GT){gt+=d*3;drawTap();drawTrc();gWait=0}else if(!gUser&&(gWait+=d)>2.5){const k=gk++%3;shake(...[[31,16],[9,6],[20,12]][k])}});
  anim('hwav',drawPW);anim('wav',()=>drawWave(clock));anim('hsei',d=>{if(d>0){stepS(d);drawSei()}});anim('earth',pulses);anim('hroc',d=>{if(rt<RT){rt+=d*2.4;drawRock()}});anim('hnoi',drawNoi);
  anim('map',()=>{drawMap(clock);if(run&&V.n<MAX&&tickN++%4===0){V.win();drawCC()}})};
onDraw('home',()=>{drawTap();drawTrc()},drawPW,()=>drawWave(clock),wtext,drawSei,earth,drawRock,()=>drawNoi(),()=>drawMap(clock),drawCC);
}
