// Everyone leaves the lift in the year they retired. Two stay.
const T={go:1.55,s1:3.0,s2:6.0,s3:8.9,s4:11.9,out4:14.9,dark:15.6,ding:18.4,reveal:18.9,nod:20.5,shut:21.9};
// stops: arrival, year, who, side they leave to
const ST=[{t:T.s1,y:2011,id:'n',k:-1},{t:T.s2,y:2014,id:'h',k:1},{t:T.s3,y:2017,id:'K',k:-1},{t:T.s4,y:2023,id:'I',k:1}];
const HOLD=[2.25,2.1,2.05,2.75]; // doors open this long
// year on the display, and floors passed (same thing, so the slabs always match)
const YK=[[0,2005],[T.go,2005],[T.s1,2011],[T.s1+HOLD[0],2011],[T.s2,2014],[T.s2+HOLD[1],2014],[T.s3,2017],[T.s3+HOLD[2],2017],[T.s4,2023],[T.s4+HOLD[3],2023],[T.ding,2026],[T.shut+.55,2026],[TOTAL+1.2,2029]];
const yrAt=t=>{for(let i=0;i<YK.length-1;i++)if(t<YK[i+1][0]){const a=YK[i],b=YK[i+1],u=(t-a[0])/(b[0]-a[0]);return L(a[1],b[1],i==YK.length-2?u*u:ss(u))}return 2029};
const opn=t=>{if(t<.6)return 1-ss((t-.08)/.42);for(let i=0;i<4;i++){const u=t-ST[i].t;if(u>0&&u<HOLD[i])return ss(u/.3)*(1-ss((u-HOLD[i]+.32)/.3))}if(t>T.ding&&t<T.shut+.5)return ss((t-T.ding)/.35)*(1-ss((t-T.shut)/.45));return 0};
const light=t=>t<T.dark-.6?1:t<T.dark?(hsh(Math.floor(t*17),3)>.45?1:.35):t<T.ding+.1?.4+.05*Math.sin(t*9):L(.4,1,ss((t-T.ding-.1)/.3));
const PL={R:{id:'R',hz:1.3,n:7,k:1},M:{id:'M',hz:1.3,n:10,k:0},n:{id:'n',hz:1.3,n:9,k:0,kt:8},h:{id:'h',hz:1.3,n:14,k:0,kt:10},K:{id:'K',hz:1.3,n:8,k:0,kt:4},I:{id:'I',hz:1.4,n:10,k:0,kt:11}};
// home places: [x, z, extra height]
const HOME={R:[0,-.55],M:[.98,-1.62],n:[-.8,-.5],h:[.78,-.45],K:[-.52,-1.4],I:[.42,-1.45]};
const key=(K,t)=>{if(t<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const u=ss((t-K[i][0])/(K[i+1][0]-K[i][0]));return K[i].slice(1).map((v,j)=>L(v,K[i+1][j+1],u))}return K.at(-1).slice(1)};
const WAY={R:[[0,0,-.55],[T.s4+.1,0,-.55],[T.s4+.7,-.5,-.62],[T.out4,-.5,-.62],[T.out4+.9,-.1,-.5],[T.reveal+.2,-.1,-.5],[T.reveal+1,-.5,-.55]],
 M:[[0,.98,-1.62],[T.s2+2,.98,-1.62],[T.s3+HOLD[2],.98,-1.62],[T.s4-.3,-.68,-1.62],[T.s4+.35,-.68,-1.62],[T.s4+.36,.55,-1.35],[T.reveal+.05,.55,-1.35],[T.reveal+1.0,.52,-.62]],
 K:[[0,-.52,-1.4],[T.s1+HOLD[0],-.52,-1.4],[T.s2-.2,-.72,-.6]],
 I:[[0,.42,-1.45],[T.s2+HOLD[1],.42,-1.45],[T.s3-.2,.62,-.7]]};
const GAZE=[.3,.8,1.35]; // turn round, wave, walk
function who(id,t){if(id=='M'&&t>T.s4+.35&&t<T.ding+.02)return null; // hidden behind Ronaldo, then out of sight until the light comes back
 const w=WAY[id]||[[0,...HOME[id]]],s=ST.find(q=>q.id==id),e=s?t-s.t:-9,o={hd:0,hyaw:0,tilt:0,hop:0,run:0,ph:t*10,mood:0},near=ST.findLast(q=>t>=q.t-.1),ne=near?t-near.t:-9;
 let a=key(w,t),b=key(w,t+.04),v=Math.hypot(b[0]-a[0],b[1]-a[1])/.04;let[x,z]=a;
 // leaving: step out, turn back and wave, walk away
 if(s&&e>.25){const out=ss((e-.25)/.65),go=Math.max(0,e-(id=='I'?1.85:1.35));x=L(x,s.k*.72,out);z=L(z,.62,out);if(go>0){x+=s.k*(1.2*go+2.2*go*go);z+=.2*go}
  o.run=out<1&&e<.95?.55:go>0?.75:0;o.ph=t*11;o.hd=go>0?s.k*1.15:e>.9?-s.k*.35:0;o.mood=go>0?0:1;if(e>.95&&go<=0){o.hand=k=>k==s.k?[x+k*.55,1.72+.0,z+.12]:[x+k*.4,.86,z+.08];const wv=Math.sin(t*15)*.13;const h0=o.hand;o.hand=k=>{const q=h0(k);return k==s.k?[q[0]+wv,q[1],q[2]]:q};o.grip=k=>k==s.k?1:.15}
  o.hyaw=go>0?0:-s.k*.12;if(x*s.k>4)return null}
 else if(v>.25){o.run=.45;o.hd=0}
 // the ones who stay look at whoever is going
 if(!(s&&e>.25)){const lk=near&&ne>.2&&ne<2.2?cl((near.k*1.5-x)*.3,-.5,.5):Math.sin(t*.9+x*3)*.08;o.hyaw=lk;
  if(t<T.go)o.mood=id=='R'||id=='n'||id=='K'?1:id=='M'?(t>.5?1:0):id=='h'?1:0;else if(near&&ne<HOLD[ST.indexOf(near)]+.2){const n=ST.indexOf(near);o.mood=n==0?(ne>.9?0:1):n==1?(id=='R'?2:0):2}
  else o.mood=t<T.s1?5:0;
  if(id=='R'){if(t>T.s2-.6&&t<T.s2)o.mood=0;if(t>T.s3-.7&&t<T.s3)o.mood=5;if(t>T.s3+.6&&t<T.s4)o.mood=2;if(t>T.s4+.5)o.mood=2;if(t>T.ding+.05)o.mood=3;if(t>T.reveal+.5)o.mood=0;if(t>T.reveal+1.1)o.mood=1;
   if(t>T.dark-.2&&t<T.ding)o.hyaw=.28*Math.sin((t-T.dark)*1.7)*(t<T.dark+.8?1:.25);
   if(t>T.ding+.15)o.hyaw=L(0,.6,ss((t-T.ding-.25)/.3));if(t>T.shut-.35)o.hyaw=L(.6,0,ss((t-T.shut+.35)/.4));if(t>T.shut+1.6)o.hyaw=.5*ss((t-T.shut-1.6)/.2)}
  if(id=='M'){if(t>T.s4)o.mood=0;if(t>T.reveal)o.mood=1;if(t>T.reveal+.5)o.hyaw=-.6;if(t>T.shut-.35)o.hyaw=L(-.6,0,ss((t-T.shut+.35)/.4));if(t>T.shut+1.6)o.hyaw=-.5*ss((t-T.shut-1.6)/.2);if(t>T.shut+1.6)o.mood=0}
  if(id=='R'&&t>T.shut+1.6)o.mood=0;
  // the nod, then a fist bump
  const nd=t-T.nod;if((id=='M'||id=='R')&&nd>-.6&&nd<1.3){const k=id=='R'?1:-1,u=ss((nd+.15)/.3)*(1-ss((nd-1.0)/.25));if(u>.02){const jx=.02;o.hand=s=>s==k?[L(x+k*.38,jx-k*.05,u),L(.9,1.2+.05*Math.sin(cl(nd/.35)*Math.PI),u),L(z+.12,-.36,u)]:[x+s*.4,.86,z+.08];o.grip=()=>0}}
  // everybody waves back at the first stop
  if(near&&ne>.95&&ne<1.75&&ST.indexOf(near)<2&&(id=='R'||id=='K')){const k=id=='R'?(near.k<0?1:-1):-near.k;o.hand=s=>s==k?[x+s*.42+.08*Math.sin(t*14),1.62,z+.2]:[x+s*.4,.86,z+.08];o.grip=s=>s==k?1:.15}
 }
 // the cabin gives a small jolt at every stop
 for(const q of[...ST.map(q=>q.t),T.ding]){const d=t-q;if(d>0&&d<.5)o.hop+=.05*Math.exp(-d*8)*Math.sin(d*30)}
 o.at=[x,z];return{pl:t>=T.ding&&(id=='R'||id=='M')?{...PL[id],kt:id=='R'?12:13}:PL[id],o,x,z}} // club colours in 2026: both have left their national teams
function tear(x,y,z,t){const u=(t*.8)%1,p=P([x+.15,y-.42*u*u,z]);if(!p)return;const r=p[2]*.03;g.fillStyle='#bfeaff';g.strokeStyle='#2b7fc4';g.lineWidth=r*.35;g.beginPath();g.arc(p[0],p[1],r,0,Math.PI);g.quadraticCurveTo(p[0]-r,p[1]-r*.8,p[0],p[1]-r*2.1);g.quadraticCurveTo(p[0]+r,p[1]-r*.8,p[0]+r,p[1]);g.fill();g.stroke()}
// shots: until, eye, look, zoom, roll
const SH=[
[T.go,[0,1.75,4.3],[0,1.85,3.7],[0,1.8,-.5],[0,1.95,-.5],1180,1180,0,0],
[T.s1+.1,[.1,1.5,4.5],[0,1.6,4.2],[0,1.75,0],[0,1.7,0],1150,1150,.0,.015],
[T.s1+HOLD[0],[.3,1.65,4.5],[.15,1.65,4.1],[-.12,1.62,0],[-.2,1.62,0],1150,1190,.02,0],
[T.s2,[.0,1.7,4.4],[.0,1.7,4.1],[0,1.75,0],[0,1.7,0],1150,1150,0,0],
[T.s2+HOLD[1],[-.3,1.65,4.4],[-.15,1.65,4.0],[.12,1.62,0],[.2,1.62,0],1150,1190,-.02,0],
[T.s3,[0,1.75,3.7],[0,1.75,3.5],[0,1.8,0],[0,1.75,0],1150,1150,0,0],
[T.s3+HOLD[2],[.3,1.65,4.4],[.15,1.65,4.0],[-.12,1.62,0],[-.2,1.62,0],1150,1190,.02,0],
[T.s4,[0,1.75,3.9],[0,1.75,3.6],[0,1.8,0],[0,1.75,0],1150,1150,0,0],
[T.s4+HOLD[3],[-.3,1.6,4.4],[-.1,1.65,3.9],[.15,1.65,0],[.12,1.65,0],1150,1190,-.02,0],
[T.dark+.9,[0,1.75,4.2],[0,1.7,3.3],[0,1.6,0],[-.05,1.65,0],1150,1150,0,0],
[T.ding+.1,[-.05,1.65,1.9],[-.1,1.7,1.45],[-.12,1.68,-.5],[-.1,1.72,-.5],1050,1050,-.02,.02],
[T.reveal+.75,[-.75,1.8,1.9],[-.6,1.8,2.1],[.5,1.72,-1.0],[.45,1.72,-1.0],1050,1000,.03,0],
[T.shut-.1,[0,1.75,2.9],[0,1.7,2.55],[0,1.62,-.5],[0,1.62,-.5],1150,1150,0,0],
[TOTAL,[0,1.7,3.5],[0,1.7,4.4],[0,1.7,0],[0,1.75,0],1150,1150,0,0]];
const CUT=SH.slice(0,-1).map(s=>s[0]);
const mx=(a,b,u)=>a.map((v,i)=>L(v,b[i],u));
function film(V){let k=0;while(V>=SH[k][0]&&k<SH.length-1)k++;const a=k?SH[k-1][0]:0,s=SH[k],u=ss((V-a)/(s[0]-a)),Y=yrAt(V),sp=Math.abs(yrAt(V+.02)-Y)/.02,op=opn(V),l=light(V);
 let j=sp>.05?.25:0;for(const q of[...ST.map(q=>q.t),T.ding,T.shut+.45]){const d=V-q;if(d>0&&d<.6)j+=Math.exp(-d*9)}
 const h=[Math.sin(V*71)*.012*j+Math.sin(V*1.9)*.01,Math.cos(V*83)*.014*j,0];setCam(add(mx(s[1],s[2],u),h),add(mx(s[3],s[4],u),h),L(s[5],s[6],u)*(s[1][2]>2.4?1.2:1));
 const ro=L(s[7],s[8],u);g.translate(W/2,H/2);g.rotate(ro);g.scale(1+Math.abs(ro)*.6,1+Math.abs(ro)*.6);g.translate(-W/2,-H/2);
 g.fillStyle='#0f142c';g.fillRect(-300,-300,W+600,H+600);cabin(V,l);
 const Q=['R','M','n','h','K','I'].map(id=>who(id,V)).filter(Boolean).sort((a,b)=>a.z-b.z),dr=q=>{player(q.pl,V,q.o);if(q.pl.id=='R'&&q.o.mood==2||q.pl.id=='R'&&V>T.dark+.7&&V<T.ding)tear(q.x+.24*q.o.hyaw,1.9+(q.o.hop||0),q.z+.32,V)};
 const inn=Q.filter(q=>q.z<.05),out=Q.filter(q=>q.z>=.05);
 for(const q of inn){if(q.pl.id=='R'&&l<.95){dim(l);dr(q);g.save();g.globalAlpha=1;g.restore()}else dr(q)}
 // light pool round the one who is left
 if(l<.95){g.save();g.globalCompositeOperation='multiply';const p=P([-.1,1.5,-.5]),r=p[2]*1.5,G=g.createRadialGradient(p[0],p[1],r*.25,p[0],p[1],r*1.5);G.addColorStop(0,'#ffffff');G.addColorStop(1,`rgb(${Math.round(L(70,255,l))},${Math.round(L(74,255,l))},${Math.round(L(130,255,l))})`);g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);g.restore()}
 doors(op,V);shaft(V,Y,op);slabs(Y,i=>i>=2005&&i<=2026?i:i>2026?'20??':'',op);
 header(V,Math.round(Y),sp>.05,Y>2026.45?'20??':'');for(const q of out)dr(q);
 vign(.45+(1-l)*.35)}
const CAP=[
[0,1.5,1430,140,'#ffd84a','WHO GETS OFF LAST?',''],
...ST.map((s,i)=>[s.t+.55,s.t+HOLD[i]+.1,1420,150,['#ffe14a','#6aa8ff','#ffffff','#ff8a3c'][i],['R9 RONALDO','HENRY','KAKÁ','ZLATAN'][i],'RETIRED '+s.y]),
[T.reveal+.35,T.shut-.15,1440,160,'#5dffa0','STILL PLAYING','CLUB FOOTBALL, 2026'],
[T.shut+.75,TOTAL,1420,140,'#ffd84a','WHO GETS OFF FIRST?','']];
function caps(V){for(const[a,b,y,s,co,t,u]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.5*Math.exp(-e*15),o=b==TOTAL?1:1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.02);g.scale(k,k);txt(t,0,0,s,co,32,880);g.restore();if(u){const q=ss((e-.15)/.14);g.save();g.globalAlpha=o*q;txt(u,540,y+s*.5+55,84,'#fff',22,860);g.restore()}}
 if(V>T.shut+.75)txt('Years they retired from all football. Just for fun.',540,1520,32,'#fff',9,900);else if(!CAP.some(c=>V>=c[0]-.1&&V<c[1]+.1))txt('@Velox90',540,1560,34,'rgba(255,255,255,.8)',6)}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,cuts:CUT,T,stops:ST.map((s,i)=>({t:s.t,y:s.y,h:HOLD[i]})),caps:CAP.map(c=>c[0])});
window.draw=(V,sub=Math.abs(yrAt(V+.02)-yrAt(V))/.02>.9?5:2)=>{const sg=x=>CUT.findIndex(c=>x<c);for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=sg(vv)==sg(V)&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;caps(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);['n','h','K','I'].forEach((id,k)=>[0,1,2].forEach((m,i)=>face(id,190+i*350,240+k*480,170,0,m)));return c.toDataURL('image/jpeg',.92)};
