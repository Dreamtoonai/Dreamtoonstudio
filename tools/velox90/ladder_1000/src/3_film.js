// Poses, shots, story
const Rp={id:'R',hz:1.3,n:7,k:1},Mp={id:'M',hz:1.3,n:10,k:0},Ep={id:'E',hz:1.24,n:9,k:0,kt:6};
const XR=.5,XM=-.5,ZB=-.2; // side of the ladder, body just behind the rungs, facing us
const stair=q=>{const u=q/2,f=Math.floor(u);return 2*(f+ss((u-f-.5)/.5))},lift=q=>{const f=(q/2)%1;return f>.5?Math.sin((f-.5)*2*Math.PI)*.12:0};
// q: {x,p (rung number), mood, over}. Hands and feet really hold rungs and move one at a time.
function climber(pl,q,t,part){const p=q.p-992,x=q.x,hop=p*RS-.46+(q.dy||0),o={at:[x+sway(p*RS+.8),ZB+(q.dz||0)],hd:q.hd||0,hyaw:q.look||0,tilt:q.tilt||0,hop,sky:1,run:0,ph:0,mood:q.mood||0,part};
 o.hand=s=>{if(q.hand&&q.hand[s])return q.hand[s](t);const a=p+(s>0?0:1)+200,r=Math.min(8,stair(a)-200-(s>0?0:1)+5);return[x+s*.43+sway(r*RS),r*RS,.03+lift(a)]};
 o.foot=s=>{if(q.foot&&q.foot[s])return q.foot[s](t);const a=p+(s>0?1:0)+200,r=stair(a)-200-(s>0?1:0);return[x+s*.17+sway(r*RS),r*RS+.1,-.08+lift(a)*.6]};
 if(q.grip)o.grip=q.grip;player(pl,t,o)}
function sweat(q,t,n=5){const y=(q.p-992)*RS+1.0+(q.dy||0);for(let i=0;i<n;i++){const u=(t*1.5+i/n)%1,k=i&1?1:-1,p=P([q.x+k*(.42+u*.42)+sway(y),y+.35+.5*u-1.5*u*u+hsh(i,2)*.2,.15]);if(!p)continue;const r=p[2]*.045*(1-u*.4);g.fillStyle='#dff5ff';g.strokeStyle='#2b7fc4';g.lineWidth=Math.max(1,r*.3);g.beginPath();g.arc(p[0],p[1],r,.0,Math.PI);g.quadraticCurveTo(p[0]-r,p[1]-r*.8,p[0],p[1]-r*2.1);g.quadraticCurveTo(p[0]+r,p[1]-r*.8,p[0]+r,p[1]);g.fill();g.stroke()}}
const key=(K,t)=>{let i=0;while(i<K.length-2&&K[i+1][0]<=t)i++;return L(K[i][1],K[i+1][1],(K[i+1][2]||ss)(cl((t-K[i][0])/(K[i+1][0]-K[i][0]))))},lin=u=>u;
// ---- story clock
const T={shake:1.35,down:2.25,panic:4.3,run:5.2,mm:6.8,snap:8.6,far:9.75,meet:11.4,grab:13.9,top:16.2,shake2:17.4,rocket:18.4,pass:20.75};
const rP=t=>key([[0,992],[T.run,992],[T.run+.2,992,lin],[T.snap,996,lin],[99,996]],t);
const mP=t=>key([[0,937],[T.down,937,lin],[T.panic,939.6,lin],[T.mm,968,lin],[T.snap,980,lin],[T.meet-.1,992.6,lin],[T.meet+.9,996],[99,996]],t);
function ronaldo(t){const q={x:XR,p:rP(t),mood:0};
 if(t<T.shake)q.mood=1;else if(t<T.down){q.mood=4;q.tilt=.1*Math.sin(t*9)}else if(t<T.run+.3)q.mood=t<T.panic+.45?4:3;else if(t<T.snap)q.mood=t>T.mm-.2?1:3;
 if(t<T.shake){q.look=.0;q.tilt=-.06}
 if(t>=T.snap&&t<99){const u=t-T.snap,k=ss(u/.28),up=ss((t-T.grab-.75)/1.0);
  const drop=L(-.9*k,RS,up),sw=(1-up)*k,a=Math.sin(u*3.1)*.13*Math.exp(-u*.12)*sw;
  q.dy=drop+Math.exp(-u*7)*.12*Math.sin(u*26)*k;q.x=XR+a-.06*sw;q.mood=t<T.grab-1.25?3:t<T.grab+.3?6:t<T.grab+1?3:1;q.tilt=-a*.8;
  const sh=YR(996)-.46+q.dy+.95+.55,wv=(s,f)=>Math.sin(t*f+s*1.7);
  if(up<1){q.hand={};
   const free=[q.x-.62+.1*wv(1,8),sh+.1+.2*wv(2,9),.22],G=MEET(t),gr=ss((t-T.grab)/.35),rel=ss((t-T.grab-1.45)/.3);
   q.hand[1]=()=>{const y=L(YR(998),YR(1000),rel);return[L(XR+.36,XR+.43,rel)+sway(y),y,.03+.12*Math.sin(rel*Math.PI)]};
   q.hand[-1]=()=>{let h=free.map((v,i)=>L(v,G[i],gr));const r=[XR-.43,YR(1000),.03];return h.map((v,i)=>L(v,r[i],rel))};
   q.grip=s=>s>0?.05:L(.9,.1,gr);
   const hy=YR(996)-.46+q.dy+.95;q.foot={};for(const s of[-1,1])q.foot[s]=()=>{const f=[q.x+s*.2+.13*wv(s,10-up*4)*(1-up),hy-.72+.16*wv(s+3,11)*(1-up),.22+.12*wv(s,9)],r=[XR+s*.17,YR(s>0?997:996)+.1,-.08];return f.map((v,i)=>L(v,r[i],ss((up-.45)/.5)))}}}
 if(t>T.top){q.x=XR;q.dy=0;q.mood=t<T.shake2?1:4;q.look=t<T.shake2?-.3*ss((t-T.top)/.4):0;q.hand=q.foot=null;q.p=997;q.tilt=t<T.shake2?.05*Math.sin(t*7):.0;if(t>T.rocket)q.mood=t>T.pass+.35?7:t>T.pass+.35?7:t>T.pass-.1?3:4}
 return q}
const MEET=t=>{const u=ss((t-T.grab-.75)/1.0);return[.0,L(YR(997.4),YR(999.1),u),.2]};
function messi(t){const q={x:XM,p:mP(t),mood:t<T.panic?1:t<T.meet?0:0};
 if(t>T.panic&&t<T.meet)q.mood=1;
 if(t>=T.meet){q.look=.38*ss((t-T.meet-.6)/.3);q.mood=t<T.grab-1.25?6:t<T.grab-.55?5:t<T.grab+.1?0:1;if(t>T.grab-1.3&&t<T.grab-.55){q.look=.05}
  const a=ss((t-T.grab+.5)/.45),b=1-ss((t-T.grab-1.5)/.35);if(a*b>0){const G=MEET(t),r=[XM+.43,YR(1000),.03],e=[-.04,YR(998),.22];q.hand={[1]:()=>{const h=e.map((v,i)=>L(v,G[i],ss((t-T.grab)/.3)));return r.map((v,i)=>L(v,h[i],a*b))}};q.grip=s=>s>0?(t<T.grab+.1?.8:.1):.12;q.tilt=.07*a*b}}
 if(t>T.top){q.look=t<T.shake2?.3:0;q.tilt=t<T.shake2?-.05*Math.sin(t*7):0;q.mood=t<T.shake2?1:t>T.pass+.35?7:t>T.pass-.1?3:4}
 return q}
const eY=t=>key([[T.rocket-.6,YR(945)],[T.rocket,YR(960),lin],[T.pass,YR(991),lin],[T.pass+.55,YR(1006),lin],[T.pass+1.6,YR(1050),lin]],t),eX=t=>L(-.2,0,ss((t-T.rocket)/2)),EZ=1.15;
// ---- shots: [until, fn(t,u)->{c:[eye,look,zoom],roll}]
const SH=[
[T.shake,(t,u)=>({c:[[L(.95,.75,u),L(-.05,.25,ss(u)),L(2.75,2.3,ss(u))],[L(.36,.42,u),L(1.75,1.5,ss(u)),0],1080],roll:L(.07,-.02,u)})],
[T.down,(t,u)=>({c:[[L(.9,.6,u),1.35,L(2.7,2.0,ss(u))],[.47,1.22,0],1250],roll:L(-.05,.05,u)})],
[T.panic,(t,u)=>({c:[[L(1.1,.35,ss(u)),L(4.2,-14.6,ss((t-T.down-.35)/1.1)),L(2.0,2.0,u)],[L(.1,-.35,ss(u)),L(-9,-19.4,ss((t-T.down-.35)/1.1)),L(-.3,-.1,u)],L(850,1000,u)],roll:L(.1,-.04,u)})],
[T.run,(t,u)=>({c:[[.55,1.35,L(2.3,1.55,u*u)],[.5,1.22,0],1250],roll:.03*Math.sin(t*30)})],
[T.mm,(t,u)=>({c:[[L(1.8,1.0,u),(rP(t)-992)*RS+L(.1,.9,u),3.5],[.35,(rP(t)-992)*RS+1.1,0],1100],roll:L(.06,-.03,u)})],
[T.mm+.95,(t,u)=>({c:[[L(-1.5,-.7,u),(mP(t)-992)*RS+L(-.2,.8,u),3.0],[-.35,(mP(t)-992)*RS+1.05,0],1100],roll:L(-.08,.02,u)})],
[T.snap+.02,(t,u)=>({c:[[L(1.3,.8,u),YR(995)+L(.55,.35,u),L(2.6,2.2,u)],[.45,YR(995)+L(1.1,.62,ss(u*1.2)),0],1150],roll:L(.0,.07,u)})],
[T.far,(t,u)=>({c:[[L(.9,1.1,u),YR(996)+L(.5,.9,u),L(2.7,3.4,u)],[.42,YR(996)+L(.4,.6,u),0],1080],roll:.12*Math.exp(-u*4)*Math.sin(t*28)})],
[T.meet,(t,u)=>({c:[[L(1.9,1.3,u),YR(996)+L(3.4,4.3,u),L(2.6,2.2,u)],[L(.3,.2,u),YR(996)-L(.6,1.2,u),-.2],L(900,820,u)],roll:L(-.1,.06,u)})],
[T.grab-1.25,(t,u)=>({c:[[L(-1.0,.0,ss(u)),YR(996)+L(.4,.7,u),L(3.5,3.1,u)],[L(-.2,.0,u),YR(996)+L(.55,.75,u),0],1100],roll:L(-.05,.02,u)})],
[T.grab-.45,(t,u)=>({c:[[-.65,YR(996)+L(.55,.7,u),L(2.1,1.8,u)],[-.48,YR(996)+L(.95,1.0,u),0],1180],roll:.02})],
[T.grab+.75,(t,u)=>({c:[[L(.35,.1,u),YR(996)+.6,L(3.1,2.6,ss(u))],[.05,YR(996)+L(.65,.75,u),0],1130],roll:L(.05,-.02,u)})],
[T.top,(t,u)=>({c:[[L(1.2,.0,ss(u)),YR(996)+L(-.5,.3,u),L(3.0,4.0,u)],[.0,YR(996)+L(.8,1.6,ss(u)),0],1080],roll:L(.09,.0,ss(u))})],
[T.rocket,(t,u)=>({c:[[L(-.3,.15,u),YR(996)+.9,L(3.3,2.6,ss(u))],[0,YR(996)+1.0,0],1100],roll:t>T.shake2?.03*Math.sin(t*31):0})],
[T.pass-.35,(t,u)=>({c:[[L(1.6,.55,ss(u)),eY(t)+L(3.6,1.35,ss(u)),EZ+L(3.6,2.45,ss(u))],[eX(t),eY(t)+L(-.6,.55,ss(u)),EZ],L(900,1080,u)],roll:L(.16,-.03,ss(u))})],
[TOTAL,(t,u)=>({c:[[L(.3,0,u),YR(996)+L(.7,.3,u),L(3.7,4.3,u)],[0,YR(996)+L(1.0,1.5,ss(u)),0],1100],roll:.03*Math.sin(t*27)*Math.exp(-u*2)})]];
const CUT=SH.slice(0,-1).map(s=>s[0]);
function film(V){let k=0;while(V>=SH[k][0]&&k<SH.length-1)k++;const a=k?SH[k-1][0]:0,q=SH[k][1](V,cl((V-a)/(SH[k][0]-a)));
 const bump=(t0,d,p)=>V>t0&&V<t0+d?p*(1-(V-t0)/d):0,amp=bump(T.shake,1.0,.09)+bump(T.shake2,1.3,.1)+bump(T.snap,.6,.05)+(V>T.pass-.3?bump(T.pass-.3,1.6,.13):0);
 SWAY=amp*Math.sin(V*26)+.012*Math.sin(V*1.9);BROKEN=[995,994,993].map((n,i)=>({n,t:T.snap+i*.09}));
 const j=amp*.5,h=[Math.sin(V*92)*.35*j+Math.sin(V*5)*.012,Math.cos(V*81)*.35*j+Math.sin(V*4.1)*.01,0];setCam(add(q.c[0],h),add(q.c[1],h),q.c[2]);
 g.translate(W/2,H/2);g.rotate(q.roll||0);const z=1+Math.abs(q.roll||0)*.75;g.scale(z,z);g.translate(-W/2,-H/2);
 sky(V);clouds(V);const y0=C.p[1]-(C.w[1]<-.3?34:9),y1=TOPY+.0,lo=Math.max(YR(890),y0),hi=Math.min(y1,C.p[1]+(C.w[1]>.3?30:14));
 const R=ronaldo(V),M=messi(V),vis=p=>{const v=vw([p.x,(p.p-992)*RS+1,0]);return v[2]>.8&&P([p.x,(p.p-992)*RS+1,0])};
 if(TOPY+2>lo)sign(V);const A=[[Rp,R],[Mp,M]].filter(q=>vis(q[1])).sort((a,b)=>vw([0,(b[1].p-992)*RS,0])[2]-vw([0,(a[1].p-992)*RS,0])[2]);
 for(const[p,s]of A)climber(p,s,V,'body');rails(lo,hi);rungs(lo,hi,V);for(let n=930;n<=1000;n++)if(n%10==0||n==992||n==937){const y=YR(n);if(y>lo&&y<hi)plate(n,n==992?'#e2303c':n==937?'#1e8fe0':'#fff',n==992||n==937?1.25:1)}
 for(const[p,s]of A)climber(p,s,V,'top');
 if((R.mood==3||R.mood==4||R.mood==7)&&vis(R))sweat(R,V);if((M.mood==3||M.mood==4||M.mood==7)&&vis(M))sweat(M,V+.4);
 if(V>T.rocket-.7){const y=eY(V),x=eX(V),p=P([x,y,EZ]);if(p&&vw([x,y,EZ])[2]>.8){smoke(x,y,EZ,V);const wb=.03*Math.sin(V*23);rocket(p,p[2],V,wb,'back');
   const hy=y-.62;player(Ep,V,{at:[x,EZ],hd:0,hop:hy-.0,sky:1,run:0,ph:0,mood:1,tilt:.05*Math.sin(V*9),hyaw:-.12,part:'body',grip:s=>s>0?.9:.15,hand:s=>s>0?[x+.62,y+1.25+.1*Math.sin(V*15),EZ+.1]:[x-.4,y+.25,EZ+.18],foot:s=>[x+s*.3,y-.35,EZ+.05]});
   rocket(p,p[2],V,wb,'front');
   {const h=P([x,y+1.22,EZ-.05]);if(h){const R=h[2]*.36,B=[];for(let i=0;i<=10;i++){const u=i/10*2-1,w=Math.sin(V*22+i*1.3)*.09;B.push([u*R*1.08+w*R*.7,R*(.86+.16*((i&1)?1:0)-.2*u*u+w*.7)])}g.save();g.translate(h[0],h[1]);g.beginPath();g.moveTo(-R*.86,-R*.7);g.quadraticCurveTo(-R*1.12,R*.2,...B[0]);for(const q of B.slice(1))g.lineTo(...q);g.quadraticCurveTo(R*1.12,R*.2,R*.86,-R*.7);g.closePath();g.lineJoin='round';g.lineWidth=R*.12;g.strokeStyle=O;g.stroke();g.fillStyle='#d9ab4a';g.fill();g.lineWidth=R*.03;for(let i=1;i<10;i++){g.strokeStyle=i&1?'#fbe6a2':'#a87628';g.beginPath();g.moveTo(B[i][0]*.8,-R*.1);g.quadraticCurveTo(B[i][0]*1.08,R*.5,B[i][0],B[i][1]-R*.1);g.stroke()}g.restore()}}
   player(Ep,V,{at:[x,EZ],hd:0,hop:hy,sky:1,run:0,ph:0,mood:1,tilt:.05*Math.sin(V*9),hyaw:-.12,part:'top',grip:s=>s>0?.9:.15,hand:s=>s>0?[x+.62,y+1.25+.1*Math.sin(V*15),EZ+.1]:[x-.4,y+.25,EZ+.18],foot:s=>[x+s*.3,y-.35,EZ+.05]})}}
 // speed lines while climbing in panic or riding the rocket
 if((V>T.run+.15&&V<T.mm+.95)||(V>T.rocket&&V<T.pass-.35)){g.save();g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<22;i++){const f=Math.floor(V*30),x=hsh(i,f)*W,y=((hsh(i,3)+V*2.2)%1.3-.15)*H,l=160+300*hsh(i,5);if(Math.abs(x-540)<300)continue;g.fillRect(x,y,4+4*hsh(i,f,2),l)}g.restore()}}
// ---- words: as few as possible. [from,to,y,size,colour,text,small line]
const CAP=[
[.0,T.shake,1400,170,'#ffd84a','8 GOALS LEFT',''],
[T.down+1.25,T.panic,1330,170,'#5cc4ff','MESSI?!',''],
[T.top+.15,T.shake2,1400,150,'#7dff8a','TOGETHER?',''],
[T.rocket+.55,T.pass-.35,1420,170,'#ffd84a','HAALAND?!',''],
[T.pass+.45,TOTAL,1395,140,'#ffd84a','WHO GETS TO 1,000 FIRST?','']];
function caps(V){for(const[a,b,y,s,co,t,u]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.5*Math.exp(-e*15),o=1-ss((V-b+.1)/.1);g.save();g.globalAlpha=b==TOTAL?1:o;g.translate(540,y);g.rotate(-.025);g.scale(k,k);txt(t,0,0,s,co,30,880);g.restore();if(u){const q=ss((e-.1)/.14);g.save();g.globalAlpha=o*q;txt(u,540,y+s*.5+50,72,'#fff',20,860);g.restore()}}
 if(V>T.pass+.45)txt('Just for fun. Real totals: Ronaldo 992, Messi 937 (club + country, 24 Dec 2026).',540,1500,28,'#fff',8,900),txt('Counts vary by source.',540,1538,28,'#fff',8,900);else if(!CAP.some(c=>V>=c[0]-.1&&V<c[1]+.1))txt('@Velox90',540,1540,34,'rgba(255,255,255,.85)',6)}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,cuts:CUT,T,caps:CAP.map(c=>c[0])});
window.draw=(V,sub=2)=>{if(V>T.pass-.1&&V<T.pass+.6)sub=6;const sg=x=>CUT.findIndex(c=>x<c);for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=sg(vv)==sg(V)&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;
 // crack flash
 {const d=V-T.snap;if(d>=0&&d<.08){g.fillStyle=`rgba(255,255,255,${.7*(1-d/.08)})`;g.fillRect(0,0,W,H)}}
 caps(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);['R','M','E'].forEach((id,k)=>(id=='E'?[0,1,1,2]:[3,4,5,6]).forEach((m,i)=>face(id,280+(i%2)*520,170+k*640+(i>1)*310,125,id=='E'&&i==2?-.3:0,m)));return c.toDataURL('image/jpeg',.92)};
