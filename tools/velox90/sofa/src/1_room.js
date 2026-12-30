// The living room, the television and the living faces
const Q=(v,n)=>Math.round(v*n)/n;
const live=e=>{const q={bl:(e.bl||[0,0]).map(v=>Q(cl(v),5)),gx:Q(e.gx||0,10),gy:Q(e.gy||0,10),sm:Q(cl(e.sm||0),10),jo:Q(cl(e.jo||0),10),br:Q(e.br||0,8),so:Q(e.so||0,5),wi:Q(e.wi||0,6)};q.k=Object.values(q).join('_');window.EXP=q;return q};
const key=(K,V,e=ss)=>{let i=0;if(V<=K[0][0])return K[0][1];while(i<K.length-1&&V>K[i+1][0])i++;return i==K.length-1?K[i][1]:L(K[i][1],K[i+1][1],e((V-K[i][0])/(K[i+1][0]-K[i][0])))};
const pop_=u=>u<=0?0:u>=1?1:1-Math.exp(-6*u)*Math.cos(8*u);
const lids=(V,ts,w)=>{const b=ts.reduce((a,t)=>Math.max(a,cl(1.25-Math.abs(V-t)/.085)),0),k=w?cl(1.6-Math.abs(V-w)/.13):0;return[b,Math.max(b,k)]};
const act=(q,V)=>{live(q.ex||{});fig({...q,mood:9},V,true)};
// the family: nobody famous. the father has a moustache and glasses
const mo=v=>{const{c,f,sm,st,fill,cur,ell,I,EX}=v,y=I.mouth[1]-.17,j=EX?EX.sm:0;sm([f(-.44,y+.13-.07*j,.05),f(-.26,y-.03,.12),f(0,y+.0,.2),f(.26,y-.03,.12),f(.44,y+.13-.07*j,.05),f(.24,y+.09,.12),f(0,y+.07,.18),f(-.24,y+.09,.12)]);fill('#3a261a');for(let i=0;i<26;i++){const x=-.36+i*.029;cur(f(x,y+.0+.1*Math.abs(x),.12),f(x*1.05,y+.06,.12),f(x*1.12,y+.13,.1),'#7a5a40',.016,.8)}
 for(const k of[-1,1]){const p=f(k*.43,.02,.05);c.beginPath();c.roundRect(p[0]-.3,p[1]-.2,.6,.44,.13);st('#1b1420',.055);fill('#cfe6ff',.13);cur([p[0]-.18,p[1]-.1],[p[0]-.1,p[1]-.14],[p[0]-.02,p[1]-.12],'#ffffff',.03,.6)}cur(f(-.14,-.02,.1),f(0,-.07,.2),f(.14,-.02,.1),'#1b1420',.05)};
const DAD=mkAlt({jt:.95,over:mo,tweak(D){Object.assign(D.K,{skin:'#e6ae7c',mid:'#c98c58',deep:'#7c4c2a',hi:'#f5c999',hair:'#19110d',h2:'#33241a',h3:'#54402f',bc:'#19110d'});D.K.face=D.K.face.map(([a,b])=>[a*1.07,b*.97]);D.K.nose=[.29,.64]}});
const SON=mkAlt({young:1,kid:1,jt:.78,tweak(D){young(D.K,.74,2.3,1.12);Object.assign(D.K,{skin:'#e2aa78',mid:'#c98a58',deep:'#c98a58',hi:'#ffd9ac',hair:'#2a1a12',h2:'#4a3020',h3:'#6d4a32',bc:'#2a1a12',iris:'#3a2010'});D.K.eye[2]=.2;D.K.eye[4]=0;D.K.brow=D.K.brow.map(([a,b],i)=>[a*.97,[-.3,-.36,-.41,-.41,-.3,-.35,-.36,-.31][i]])}});
for(const[id,v,ch,s]of[['D1',DAD,.98,'#d9a06e'],['S1',SON,.77,'#e2aa78']]){H4.ID[id]={...H4.ID.K,chin:H4.ID.K.chin*ch};H4.alt[id]=v.K;HD[id]={s,h:'#19110d'};H4.altBack[id]=H4.altBack.M}
// Our own caricatures: the few things everybody knows, made big. Messi: round nose, ginger beard. Ronaldo: long jaw, angry brows, the mole
const CARI=mkAlt({pr:.1,bd:['#94502d','#cc8450','#a35d35','#6b361c'],
 tweak(D){const m=D.M,r=D.R;m.face=m.face.map(([a,b],i)=>[a*(i>3?1.04:1.02),b>.5?b*.94:b]);m.eye=[.43,-.06,.25,.15,.0];m.brow=m.brow.map(([a,b])=>[a*1.03,b*1.05-.16]);m.nose=[.3,.6];m.mouth=[.4,1.08];Object.assign(m,{skin:'#f3b68e',mid:'#d98e64',hi:'#ffdfc2',hair:'#3a2317',h2:'#62402a',h3:'#94694a',bc:'#4a2c1c'});
  r.face=r.face.map(([a,b],i)=>[a*(b>.5?.93:.95),b>.5?b*1.07:b]);r.eye=[.42,-.03,.24,.135,.03];r.brow=r.brow.map(([a,b],i)=>[a*1.02,b*1.12-.1+(i>0&&i<5?-.045:.02)]);r.nose=[.25,.66];r.mouth=[.4,1.13];Object.assign(r,{skin:'#e6a871',hi:'#ffd6a6'})},
 over(v){const{id,c,f,sm,st,fill,cur,two,ell,soft,EX}=v,j=EX?EX.sm:0;
  if(id=='M'){ // the nose grows out of the bridge: a pear, not a ball
   const y=.43,q=(x,Y,d)=>f(x,Y,d),P=[q(-.07,-.04,.12),q(-.1,.16,.26),q(-.23,.36,.3),q(-.29,.52,.28),q(-.2,.68,.28),q(0,.73,.32),q(.2,.68,.28),q(.29,.52,.28),q(.23,.36,.3),q(.1,.16,.26),q(.07,-.04,.12)],p=q(0,.5,.36);
   soft(.05,()=>{ell([p[0]+.03,p[1]+.13],.31,.2);fill('#8a4526',.5)});const G=c.createLinearGradient(p[0]-.1,p[1]-.5,p[0]+.08,p[1]+.26);G.addColorStop(0,'#f3b68e');G.addColorStop(.45,'#f6b491');G.addColorStop(.75,'#ee9a7c');G.addColorStop(1,'#cf7657');sm(P);fill(G);
   soft(.05,()=>{ell([p[0]-.06,p[1]-.08],.11,.09);fill('#ffd9c2',.85)});sm(P.slice(2,9),false);st('#5a2817',.036,.95);two(k=>{ell(q(k*.13,.665,.3),.055,.028,k*.35);fill('#4a1c12',.95);cur(q(k*.24,.44,.28),q(k*.17,.52,.3),q(k*.2,.63,.28),'#a85a3c',.022,.7)});
   soft(.07,()=>two(k=>{ell(f(k*.66,.38),.17,.11);fill('#f0806a',.2+.25*j)}))}
  else{ell(f(.56,.72),.034,.034);fill('#4a2412');two(k=>{cur(f(k*.9,.55),f(k*.72,.95),f(k*.6,1.35),'#a8632f',.03,.6)})}}});
for(const[id,b,n]of[['MC','M',.94],['RC','R',1.07]]){H4.ID[id]={...H4.ID[b],chin:H4.ID[b].chin*n};H4.alt[id]=CARI[b];HD[id]={...HD[b],s:b=='M'?'#f3b68e':'#e6a871'}}
// 2006 as the photographs of 2006 and 2007 show them: Messi with long loose hair, Ronaldo with short tousled waves
// a lock of hair: thick at the root, a point at the tip
const lock=(v,P,col,w,a=1)=>{const n=P.length,A=[],B=[];P.forEach((p,i)=>{const q=P[Math.min(n-1,i+1)],o=P[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,t=w*(i==n-1?.1:1-.55*i/(n-1));A.push([p[0]-dy/l*t,p[1]+dx/l*t]);B.unshift([p[0]+dy/l*t,p[1]-dx/l*t])});v.sm([...A,...B]);v.fill(col,a)};
const tuft=(v,P,w)=>{lock(v,P,'#120a07',w+.02);lock(v,P,v.I.hair,w);const d=P.map(([x,y])=>[x-w*.2,y]);lock(v,d,v.I.h2,w*.42,.9);lock(v,P.map(([x,y])=>[x+w*.3,y]),v.I.h3,w*.14,.8)};
const Y06=mkAlt({young:1,jt:.9,
 top:{M:(h,hl)=>[h(-1.0,-.35),h(-1.1,-.8),h(-1.02,-1.25),h(-.76,-1.57),h(-.36,-1.77),h(.08,-1.8),h(.5,-1.72),h(.85,-1.48),h(1.07,-1.15),h(1.11,-.75),h(1.0,-.35),hl(.92,-.42),hl(.86,-.8),hl(.66,-1.06),hl(.36,-1.17),hl(.12,-1.24),hl(-.12,-1.14),hl(-.46,-1.02),hl(-.74,-.86),hl(-.92,-.42)],
  R:(h,hl)=>[h(-.98,-.55),h(-1.05,-.95),h(-1.0,-1.28),h(-.8,-1.5),h(-.45,-1.64),h(0,-1.68),h(.45,-1.64),h(.8,-1.48),h(1.0,-1.25),h(1.05,-.95),h(.98,-.55),hl(.87,-.62),hl(.8,-.88),hl(.5,-.95),hl(.2,-.9),hl(-.15,-.93),hl(-.5,-.9),hl(-.8,-.84),hl(-.87,-.62)]},
 back(v){if(v.id!='M')return;const{s,sm,st,fill,two,I,sn}=v,q=(x,y)=>[x-sn*.12,y];two(k=>{const L_=[[1.0,1.24,1.0,1.3],[1.06,1.16,1.12,1.52],[.92,1.02,1.02,1.7],[.78,.9,.84,1.72],[.66,.72,.62,1.66]];for(const p of[0,1]){const P=[q(k*.45,-1.2),q(k*1.05,-.95),q(k*1.13,-.2),q(k*1.12,.5),q(k*1.06,1.1),q(k*.8,1.3),q(k*.5,1.2)];sm(P);p?fill(I.hair):st('#170f12',.12);for(const[a,b,d,y]of L_){const T_=[q(k*a,.2),q(k*b,.8),q(k*d,y)];if(p)tuft(v,T_,.13);else lock(v,T_,'#170f12',.19)}}})},
 hair(v){const{id,c,h,hl,f,s,sm,st,fill,cur,two,soft,cap,I,rn,N,TOP}=v,n=N>400?1:.5;sm(TOP);fill(I.hair);
  if(id=='M'){ // parted a little off the middle, tucked behind the ears
   cap(TOP,()=>{soft(.08,()=>{sm([h(-.75,-1.2),h(-.4,-1.55),h(-.05,-1.62),h(-.25,-1.25)]);fill(I.h3,.75);sm([h(.35,-1.6),h(.75,-1.35),h(.6,-1.2),h(.3,-1.35)]);fill(I.h3,.45)});
    for(let i=0;i<520*n;i++){const k=rn()<.56?-1:1,t=rn(),a=h(.12+k*.02*rn(),-1.78+.54*t),b=k<0?hl(-.7-.42*(1-t)-.04*rn(),-.4-.1*rn()):hl(.7+.42*(1-t)+.04*rn(),-.4-.1*rn()),r=rn(),m=[a[0]+(b[0]-a[0])*.72,a[1]-.06+.16*t];cur(a,m,b,r<.16?I.h3:r<.5?I.h2:'#150c08',.026,.85)}});
   
   // a loose fringe swept to both sides, and hair falling in front of the ears
   for(const[P,w]of[[[hl(.34,-1.3),f(.52,-1.02),f(.66,-.74),f(.88,-.5)],.13],[[hl(.22,-1.32),f(.36,-1.02),f(.46,-.8),f(.62,-.52)],.1],[[hl(-.3,-1.3),f(-.6,-1.0),f(-.78,-.7),f(-.96,-.42)],.15],[[hl(-.12,-1.34),f(-.4,-1.04),f(-.62,-.76),f(-.72,-.46)],.13],[[hl(.06,-1.36),f(-.16,-1.04),f(-.36,-.78),f(-.42,-.46)],.12],[[hl(.16,-1.36),f(.08,-1.06),f(-.06,-.82),f(-.18,-.6)],.09]])tuft(v,P,w);
   two(k=>{tuft(v,[f(k*.9,-.85),f(k*.99,-.4),f(k*.97,.05),f(k*.86,.5)],.1);tuft(v,[f(k*.98,-.8),s(k*1.04,-.35),s(k*1.03,.0),s(k*.98,.34)],.08)})}
  else{ // choppy waves, catching the floodlights
   const W_=[];for(let r=0;r<5;r++)for(let i=0;i<9;i++){const x=.98-i*.24-(r%2)*.12+(rn()-.5)*.08,y=-1.5+r*.15+.36*Math.abs(x)**2.6+(rn()-.5)*.05;if(Math.abs(x)<1.02&&y<(Math.abs(x)>.78?-.66:-.93))W_.push([x,y,rn()])}
   for(const p of[0,1])for(const[x,y,q]of W_){const l=.26+.1*q,u=x>.45?.5:-1,T_=[h(x-u*.1,y+.14),h(x+u*.03,y-.02),h(x+u*.16,Math.max(-1.76,y-.12)),h(x+u*l,Math.max(-1.74,y-.1-.07*q))];if(p==0){if(y<-1.22+.3*x*x)lock(v,T_,'#170f12',.17)}else{lock(v,T_,'#08070a',.12);lock(v,T_.map(([a,b])=>[a,b-.025]),q<.4?I.h3:I.h2,.032,.9);lock(v,T_.map(([a,b])=>[a+.03,b+.045]),I.h2,.02,.8)}}
   for(let i=0;i<26;i++){const x=-.78+i*.0625,a=hl(x,-.98),d=i%3?1:-1;cur(a,[a[0]+.02,a[1]+.08],[a[0]+d*.06,a[1]+.13+.06*rn()],i%4?'#0b090d':I.h2,.05,.95)}}},
 tweak(D){young(D.M,.96,1.12,.92);young(D.R,.955,1.08,.95);
  Object.assign(D.M,{skin:'#f0b68f',mid:'#d28c63',deep:'#b06a45',hi:'#ffe0c4',lip:'#cf8a78',lipd:'#a5604f',hair:'#2a1a12',h2:'#4c3221',h3:'#7d583b',bc:'#3a251a',ul:.085,ll:.15});D.M.nose=[.285,.65];D.M.ear=[1.09,.3,.2,.4,.2];D.M.brow=D.M.brow.map(([a,b],i)=>[a,b+.015+(i>1&&i<4?.02:0)]);
  Object.assign(D.R,{skin:'#dfa06c',mid:'#bd7946',deep:'#8a4f2b',hi:'#fbcf9f',h2:'#3a3842',h3:'#85828f'});D.R.ear=[1.09,.24,.21,.42,.24];D.R.nose=[.25,.63];D.R.brow=D.R.brow.map(([a,b],i)=>[a,b+(i>0&&i<5?-.03:.012)]);D.R.mouth=[.4,1.0]}});
for(const[id,b]of[['M6','M'],['R6','R']]){H4.ID[id]={...H4.ID[b],chin:H4.ID[b].chin*.955};H4.alt[id]=Y06[b];HD[id]={...HD[b],...(b=='M'?{s:'#f0b68f'}:{})}}
KT.push(['#3f5f56','#3f5f56','#3a3f55','','#3a3f55']);const KD=KT.length-1; // the father's old jumper
// ---- the television: its picture is a little film of its own
const TW=900,TH=660,TV=mkc(TW,TH),TVX=TV.getContext('2d'),RL=mkc(W/4,H/4),RLX=RL.getContext('2d');
function tele(V,cast){const m=g,c0=C;g=TVX;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const G=g.createLinearGradient(0,0,0,TH);G.addColorStop(0,'#173a7a');G.addColorStop(.45,'#3f7fc4');G.addColorStop(1,'#2f9a4a');g.fillStyle=G;g.fillRect(0,0,TW,TH);
 for(let r=0;r<11;r++)for(let i=0;i<44;i++){const x=i*21+(r%2)*10+4*hsh(i,r),y=70+r*31+5*Math.abs(Math.sin(V*4+hsh(i,r)*7));g.fillStyle=['#e9eef7','#d8343c','#ffd84a','#75c4f2','#2c7a4c'][hsh(i,r,4)*5|0];g.beginPath();g.arc(x,y+9,9,0,7);g.fill();g.fillStyle=['#e9b991','#8a5a3c','#dba57c'][hsh(i,r,9)*3|0];g.beginPath();g.arc(x,y-4,6,0,7);g.fill()}
 for(let i=0;i<9;i++){const u=(V*1.1+i*.37)%1,k=Math.floor(V*1.1+i*.37);if(u<.12){g.fillStyle=`rgba(255,255,255,${.9*(1-u/.12)})`;star5_(hsh(k,i)*TW,80+hsh(i,k)*290,34)}}
 g.fillStyle='rgba(10,18,50,.34)';g.fillRect(0,0,TW,430);g.fillStyle='#2f9a4a';g.fillRect(0,430,TW,TH);g.fillStyle='#268540';for(let i=0;i<5;i++)g.fillRect(i*210-40,430,105,TH);
 g.save();g.translate(TW/2-540*.94,-610);g.scale(.94,.94);cast();g.restore();g=m;C=c0}
const star5_=(x,y,r)=>{g.save();g.translate(x,y);g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.16:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill();g.restore()};
// an old set: wooden box, round glass. at = centre in the room, s = half width in metres
function crt(V,x,y,z,s){flat(x,y,z,()=>{const w=s,h=s*.76;box(-w-.17,-h-.17,2*w+.34,2*h+.52,.12,'#5a3420',O,.06);box(-w-.13,-h-.13,2*w+.26,.12,.06,'rgba(255,220,170,.25)');box(-w-.07,-h-.07,2*w+.14,2*h+.14,.2,'#17131c',O,.03);
 g.save();g.beginPath();g.roundRect(-w,-h,2*w,2*h,.17);g.clip();g.drawImage(TV,-w,-h,2*w,2*h);g.fillStyle='rgba(8,10,40,.045)';for(let i=0;i<48;i++)g.fillRect(-w,-h+i*2*h/48,2*w,h/60);
 const G=g.createRadialGradient(0,0,w*.5,0,0,w*1.35);G.addColorStop(0,'rgba(0,0,20,0)');G.addColorStop(1,'rgba(0,0,20,.45)');g.fillStyle=G;g.fillRect(-w,-h,2*w,2*h);g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(-w*.95,-h);g.lineTo(-w*.45,-h);g.lineTo(-w*.8,h);g.lineTo(-w*1.3,h);g.fill();g.restore();
 for(let i=0;i<9;i++)box(-w+.02+i*.055,h+.15,.025,.12,.01,'#2a1810');for(const k of[0,1]){g.beginPath();g.arc(w-.12-k*.22,h+.21,.07,0,7);g.fillStyle='#caa070';g.strokeStyle=O;g.lineWidth=.025;g.stroke();g.fill()}g.beginPath();g.arc(w-.62,h+.21,.025,0,7);g.fillStyle='#ff4a3a';g.fill();
 g.strokeStyle=O;g.lineWidth=.05;for(const k of[-1,1]){g.beginPath();g.moveTo(k*.06,-h-.17);g.lineTo(k*.78,-h-.4);g.stroke()}g.strokeStyle='#b9bfcc';g.lineWidth=.022;for(const k of[-1,1]){g.beginPath();g.moveTo(k*.06,-h-.17);g.lineTo(k*.78,-h-.4);g.stroke()}box(-.16,-h-.25,.32,.1,.04,'#2b2330',O,.03)})}
// wallpaper, floor, window, pictures. everything here is lit afterwards
const RZ=-1.55;
function wallA(V,yr){g.fillStyle='#c98f6a';g.fillRect(-300,-300,W+600,H+600);const a=P([-3,0,RZ]),k=a[2];for(let i=-14;i<15;i++){const p=P([i*.24,4.6,RZ]);g.fillStyle=i%2?'#c78c66':'#d29a74';g.fillRect(p[0],-300,.24*k+1,H+600);for(let j=0;j<16;j++){const q=P([i*.24+.12,4.4-j*.32-(i%2)*.16,RZ]);g.fillStyle='rgba(120,54,44,.33)';for(let e=0;e<4;e++){g.beginPath();g.ellipse(q[0]+Math.cos(e*1.57)*7,q[1]+Math.sin(e*1.57)*7,6,3.6,e*1.57,0,7);g.fill()}}}
 // window: rain outside
 flat(-1.42,3.3,RZ+.02,()=>{box(-.52,-.72,1.04,1.44,.03,'#e9dcc4',O,.05);box(-.44,-.64,.88,1.28,.02,'#101a44');g.save();g.beginPath();g.rect(-.44,-.64,.88,1.28);g.clip();for(let i=0;i<7;i++)box(-.5+i*.17,.05+.25*hsh(i,2),.14,.9,.01,'#1b2759');for(let i=0;i<12;i++){g.fillStyle='rgba(255,214,120,.85)';g.fillRect(-.42+hsh(i,1)*.8,.32+hsh(i,2)*.3,.035,.05)}g.strokeStyle='rgba(170,200,255,.55)';g.lineWidth=.008;for(let i=0;i<26;i++){const u=(V*1.5+hsh(i,3))%1,x=-.46+hsh(i,4)*.95;g.beginPath();g.moveTo(x,-.7+u*1.4);g.lineTo(x-.02,-.6+u*1.4);g.stroke()}g.restore();box(-.02,-.64,.04,1.28,0,'#e9dcc4');box(-.44,-.05,.88,.04,0,'#e9dcc4');for(const s of[-1,1]){g.beginPath();g.moveTo(s*.72,-.86);g.lineTo(s*.2,-.86);g.quadraticCurveTo(s*.3,-.1,s*.5,.1);g.quadraticCurveTo(s*.4,.5,s*.46,.92);g.lineTo(s*.74,.92);g.closePath();g.strokeStyle=O;g.lineWidth=.045;g.stroke();g.fillStyle='#a13b3f';g.fill();g.strokeStyle='rgba(60,10,20,.4)';g.lineWidth=.02;for(let i=1;i<4;i++){g.beginPath();g.moveTo(s*(.2+i*.12),-.84);g.quadraticCurveTo(s*(.35+i*.08),-.1,s*(.5+i*.05),.1);g.stroke()}}box(-.86,-.94,1.72,.1,.04,'#7a4a2a',O,.03)});
 // bunting with the year, cut out of paper by a child
 const S_=String(yr);const y0=4.72;g.strokeStyle='#f6ead2';g.lineWidth=5;const A=P([-.95,y0+.12,RZ]),B=P([1.55,y0+.12,RZ]);g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo((A[0]+B[0])/2,A[1]+58,B[0],B[1]);g.stroke();
 for(let i=0;i<4;i++){const u=(i+.7)/4.4,x=L(-.95,1.55,u),s=4*u*(1-u);flat(x,y0+.12-.085*s,RZ,()=>{g.rotate((u-.5)*-.16+.03*Math.sin(V*1.6+i));g.beginPath();g.moveTo(-.25,0);g.lineTo(.25,0);g.lineTo(.25,.5);g.lineTo(0,.63);g.lineTo(-.25,.5);g.closePath();g.strokeStyle=O;g.lineWidth=.04;g.stroke();g.fillStyle=['#e8483f','#f7c93a','#3f9fe6','#38a865'][i];g.fill();T1(S_[i],0,.27,.44,'#fff',9)})}
 // pictures on the right
 const pic=(x,y,w,h,r,fn)=>flat(x,y,RZ+.02,()=>{g.rotate(r);box(-w/2,-h/2,w,h,.02,'#6b4128',O,.035);box(-w/2+.05,-h/2+.05,w-.1,h-.1,.01,'#efe4cd');g.save();g.beginPath();g.rect(-w/2+.05,-h/2+.05,w-.1,h-.1);g.clip();fn();g.restore()});
 pic(1.5,3.62,.62,.78,.03,()=>{g.fillStyle='#8fc7e8';g.fillRect(-.4,-.4,.8,.8);g.fillStyle='#5aa04c';g.fillRect(-.4,.12,.8,.4);for(const[x,s,c]of[[-.1,1,'#3f5f56'],[.12,.66,'#e8483f']]){g.fillStyle=c;g.fillRect(x-.07*s,.0+.2*(1-s),.14*s,.22);g.fillStyle='#dba57c';g.beginPath();g.arc(x,-.07*s+.2*(1-s),.085*s,0,7);g.fill();g.fillStyle='#241711';g.beginPath();g.arc(x,-.1*s+.2*(1-s),.085*s,3.2,6.2);g.fill()}});
 pic(1.55,2.72,.46,.46,-.05,()=>{g.fillStyle='#f4d58a';g.fillRect(-.3,-.3,.6,.6);g.fillStyle='#fff';g.strokeStyle=O;g.lineWidth=.02;g.beginPath();g.arc(0,0,.13,0,7);g.fill();g.stroke();g.fillStyle=O;g.beginPath();for(let i=0;i<5;i++){const t=i*1.257-1.57;g.lineTo(Math.cos(t)*.055,Math.sin(t)*.055)}g.fill()});
 const f=P([0,0,RZ]);g.fillStyle='#6d4430';g.fillRect(-300,f[1],W+600,H);g.fillStyle='#8a5a3e';g.fillRect(-300,f[1]-26,W+600,26)}
// the picture tube lights the room: cold, never quite still
const glow=V=>.86+.07*Math.sin(V*7.3)+.05*Math.sin(V*17.1)+.05*Math.sin(V*3.1+1);
function dim(V,x,y,z,s,col=[150,190,255]){const m=g,q=glow(V);g=RLX;g.setTransform(.25,0,0,.25,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#62507a';g.fillRect(-9,-9,W+20,H+20);g.globalCompositeOperation='lighter';const p=P([x,y,z]),R=s*p[2];
 let G=g.createRadialGradient(p[0],p[1],R*.3,p[0],p[1],R*2.7);G.addColorStop(0,`rgba(${col},${.62*q})`);G.addColorStop(.4,`rgba(${col[0]*.8},${col[1]*.75},${col[2]*.9},${.36*q})`);G.addColorStop(1,'rgba(40,30,90,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);
 // a warm lamp in the corner
 const l=P([1.62,1.62,RZ]);G=g.createRadialGradient(l[0],l[1],0,l[0],l[1],l[2]*1.5);G.addColorStop(0,'rgba(255,170,90,.85)');G.addColorStop(1,'rgba(200,90,50,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);const n=P([.3,4.3,RZ]);G=g.createRadialGradient(n[0],n[1],0,n[0],n[1],n[2]*1.9);G.addColorStop(0,'rgba(255,205,120,.75)');G.addColorStop(1,'rgba(200,110,60,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);g=m;g.save();g.globalCompositeOperation='multiply';g.drawImage(RL,0,0,W,H);g.restore()}
function halo(V,x,y,z,s){const p=P([x,y,z]),R=s*p[2];g.save();g.globalCompositeOperation='lighter';const G=g.createRadialGradient(p[0],p[1],R*.7,p[0],p[1],R*1.9);G.addColorStop(0,`rgba(120,170,255,${.2*glow(V)})`);G.addColorStop(1,'rgba(90,120,255,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);g.restore()}
// people on the sofa: dark towards us, a cold bright edge towards the screen
function sofaPeople(fn,V){const m=g;g=ALX;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.clearRect(0,0,W,H);fn();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';let G=g.createLinearGradient(0,950,0,1750);G.addColorStop(0,'rgba(32,24,78,.02)');G.addColorStop(1,'rgba(24,16,56,.62)');g.fillStyle=G;g.fillRect(0,0,W,H);
 g=RMX;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(AL,0,0);g.globalCompositeOperation='destination-out';g.drawImage(AL,0,9);g.globalCompositeOperation='source-in';g.fillStyle='#a9ccff';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g=m;g.drawImage(AL,0,0);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.75*glow(V);g.filter='blur(1.5px)';g.drawImage(RM,0,0);g.restore()}
// the sofa from behind, with patches
function sofa(sag){const z=.32,D=(x,y)=>{const p=P([x,y,z]);return p},top=x=>.93-.02*Math.cos(x*3)-sag.reduce((a,[u,k])=>a+k*Math.exp(-(((x-u)/.3)**2)),0);const pts=[];for(let i=0;i<=30;i++){const x=-1.12+i*2.24/30;pts.push(D(x,top(x)))}
 const path=()=>{g.beginPath();const a=D(-1.12,-.6),b=D(1.12,-.6);g.moveTo(a[0],a[1]);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(b[0],b[1]);g.closePath()};
 for(const s of[-1,1]){const p=D(s*1.12,.72);g.fillStyle=O;g.beginPath();g.roundRect(p[0]-88,p[1]-88,176,900,80);g.fill();g.fillStyle='#8d4a3a';g.beginPath();g.roundRect(p[0]-76,p[1]-76,152,900,70);g.fill()}
 path();g.lineJoin='round';g.strokeStyle=O;g.lineWidth=22;g.stroke();g.fillStyle='#a5573f';g.fill();g.save();path();g.clip();for(let i=0;i<9;i++){const p=D(-1.12+i*.28,.9);g.fillStyle='rgba(70,24,24,.18)';g.fillRect(p[0]-4,p[1],8,900)}
 g.strokeStyle='#c97a58';g.lineWidth=16;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]+22):g.moveTo(p[0],p[1]+22));g.stroke();const q=D(.62,.42);g.translate(q[0],q[1]);g.rotate(.12);g.fillStyle='#d9a24a';g.fillRect(-70,-60,140,120);g.setLineDash([16,12]);g.strokeStyle='#fff1d0';g.lineWidth=6;g.strokeRect(-60,-50,120,100);g.setLineDash([]);g.restore();
 const G=g.createLinearGradient(0,pts[15][1],0,H);G.addColorStop(0,'rgba(22,14,60,.35)');G.addColorStop(1,'rgba(16,8,40,.86)');path();g.fillStyle=G;g.fill()}

// the three-quarter heads take over for the two on television
{const old=H4.draw,cc={};H4.draw=function(G,id,x,y,R,yaw,mood,rot=0){if((id!='MC'&&id!='RC')||mood!=9)return old.apply(this,arguments);
 const m=id=='MC'?'M':'R',E=window.EXP,k=m+E.k;let im=cc[k];if(!im){if((cc.n=(cc.n||0)+1)>160){for(const q in cc)delete cc[q]}im=cc[k]=mkc(470,640);const t=im.getContext('2d');t.scale(.56,.56);t.translate(20,40);HQ.draw(t,m,{bl:E.bl[0],bl2:E.bl[1],gx:E.gx,gy:E.gy,sm:.1+.9*E.sm,op:E.jo,br:14*E.br-6*(E.so<.3?1:0)})}
 const s=1.14*R/1.72/(m=='M'?232:250),ch=m=='M'?944:968,cx=m=='M'?416:438,a=cl(Math.abs(yaw)/.12),d=yaw<0?-1:1;G.save();G.translate(x,y+1.14*R);G.rotate(rot);G.scale(d*s*(.8+.2*a),s);G.drawImage(im,-cx-20,-ch-40,470/.56,640/.56);G.restore()}}
