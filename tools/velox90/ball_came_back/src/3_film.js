// Two boys, one wall. The ball goes over, comes back, and every few passes years have gone by.
// flights: leaves, lands, from (0 left Ronaldo, 1 right Messi), era after the jump (if time jumps in the middle)
const FL=[[.5,1.5,0],[3.0,3.95,1],[4.75,5.65,0,1],[6.45,7.2,1],[7.65,8.4,0,2],[8.85,9.45,1],[9.8,10.4,0,3],[10.75,11.25,1],[11.5,12.0,0],[12.2,12.7,1],[13.0,14.0,0,4]];
const T={cut:13.95,tear:14.9,touch:15.3,th1:16.1,th2:16.8,burst:17.5,face:18.6,know:19.2,roll:20.0,kick:20.75,kid:21.45,land:22.0,joy:22.75};
const ER=[{y:'1996',k:.62,hz:1.5,x:.6,w:0,H:1.7,R:['R1',10],M:['M1',11]},{y:'2004',k:.85,hz:1.38,x:.8,w:1,H:2.2,R:['R2',12],M:['M2',13]},{y:'2012',k:1,hz:1.3,x:.95,w:2,H:2.5,R:['R',4],M:['M2',13]},{y:'2022',k:1,hz:1.3,x:.95,w:2,H:2.5,R:['R',1],M:['M',0]},{y:'20??',k:1,hz:1.3,x:.95,w:3,H:2.5,R:['R4',14],M:['M4',15]}];
const JM=FL.filter(f=>f[3]).map(f=>[(f[0]+f[1])/2,f[3]]);
const era=t=>{let e=0;for(const[a,i]of JM)if(t>=a)e=i;return e},since=t=>{let s=99;for(const[a]of JM)if(t>=a)s=t-a;return s};
const blend=(t,key)=>{const e=era(t),s=since(t);return e?L(ER[e-1][key],ER[e][key],ss(s/.4)):ER[0][key]};
const HDG=.95,FX=Math.sin(HDG),FZ=Math.cos(HDG);
const spot=(d,t)=>{const k=ER[era(t)].k,x=ER[era(t)].x;return[-d*x+d*FX*.4*k,.12,.0+FZ*.4*k]}; // where the ball lies, d=1 left man
const BR0=.125;
function ballAt(V){
 if(V<T.cut+.06){let i=-1;FL.forEach((f,k)=>{if(V>=f[0])i=k});if(i<0)return[...spot(1,V),0];const f=FL[i],d=f[2]?-1:1,A=spot(d,f[0]),k=ER[era(V)].k;let B=spot(-d,f[1]);if(i==0)B=[ER[0].x-.02,1.36,.12];
  if(V<f[1]){const u=(V-f[0])/(f[1]-f[0]),h=blend(V,'H')+1.2-(A[1]+B[1])/2;return[L(A[0],B[0],u),L(A[1],B[1],u)+h*4*u*(1-u),L(A[2],B[2],u),V*14*d]}
  const e=V-f[1];if(i==0){const Q=spot(-1,V);const u=cl(e/.55);return[L(B[0],Q[0],u),u<1?B[1]+1.3*e-(B[1]-.12+1.3*.55)*(u*u):.12,L(B[2],Q[2],u),f[1]*14+e*3*(u<1)]}
  return[B[0],B[1]+Math.abs(Math.sin(e*13))*.14*Math.exp(-e*6),B[2],f[1]*14*d]}
 if(V<T.burst)return null;
 const Q=[-.62,.12,.34];if(V<T.roll){const u=V-T.burst,v=cl(u/.5);return[L(.15,Q[0],v),L(1.3,.12,v*v)+(v>=1?Math.abs(Math.sin((u-.5)*8))*.4*Math.exp(-(u-.5)*4):0),L(-.15,Q[2],v),-u*16*Math.exp(-u)]}
 if(V<T.kick){const v=ss((V-T.roll)/.45);return[L(Q[0],0,v),.12,L(Q[2],.55,v),5*v]}
 if(V<T.kid){const u=V-T.kick;return[0,.12+5.2*u-1.5*u*u,.55-7*u,-u*14]}
 const u=V-T.kid,l=T.land-T.kid,G=[.2,.11,1.42];if(u<l){const v=u/l;return[L(-.35,G[0],v),L(3.4,.11,v*v),L(.2,G[2],v),u*10]}const e=u-l;return[G[0],.11+Math.abs(Math.sin(e*7.5))*.38*Math.exp(-e*4),G[2],l*10+1.2*(1-Math.exp(-e*4))]}
// a figure of any size: drawn at full size, then shrunk towards its feet
function guy(id,kt,n,x,z,k,hz_,V,o){const p=P([x,0,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.scale(k,k);g.translate(-p[0],-p[1]);o.at=[x,z];player({id,k:0,kt,n,hz:hz_},V,o);g.restore()}
// body frame helpers: side s, up y, forward f
const bf=(x,z,hd)=>(s,y,f)=>[x+Math.cos(hd)*s+Math.sin(hd)*f,y,z-Math.sin(hd)*s+Math.cos(hd)*f];
// swing of the kicking foot around time k0
const swing=(e)=>e<-.3||e>.45?null:e<-.08?[L(0,-.45,ss((e+.3)/.22)),L(.08,.38,ss((e+.3)/.22))]:e<.1?[L(-.45,.62,ss((e+.08)/.18)),e<0?L(.38,.12,(e+.08)/.08):L(.12,.6,e/.1)]:[L(.62,0,ss((e-.1)/.35)),L(.6,.08,ss((e-.1)/.35))];
// hands never jump: the mean of where they were over the last eighth of a second
const softH=(mk,V)=>{const o=mk(V),i=CUT.findIndex(c=>V<c),S=[0,1,2,3,4,5].map(e=>{const v=V-e*.024;return e&&v>0&&era(v)==era(V)&&CUT.findIndex(c=>v<c)==i?mk(v).hand:o.hand});return{...o,hand:s=>S.map(h=>h(s)).reduce((a,b)=>a.map((v,j)=>v+b[j])).map(v=>v/6)}};
const rally=(d,V)=>{const o=softH(v=>rally0(d,v),V);return()=>guy(...o.g,V,o)};
function rally0(d,V){const E=ER[era(V)],who=d>0?'R':'M',[id,kt]=E[who],x=-d*E.x;let hd=d*HDG,z=0;const o={hyaw:-d*.42,mood:0,hop:0,run:0,ph:0},me=d>0?0:1;
 let ke=null,next=null,inc=null,last=null;FL.forEach((f,i)=>{if(f[2]==me){if(Math.abs(V-f[0])<.5)ke=V-f[0];if(f[0]>V&&!next)next=f}else{if(V>=f[0]&&V<f[1])inc=f;if(V>=f[1])last=f}if(f[2]==me&&V>=f[0]&&V<f[1])o.fly=f});
 const late=V>8.4;o.mood=late?1:0;
 let pose='idle';
 if(me==1&&V<1.5){hd=-.15;o.hyaw=.1*Math.sin(V*2);o.mood=5}
 if(me==1&&V>=1.5&&V<2.0){hd=-.15;o.mood=3;o.tilt=.25*Math.exp(-(V-1.5)*5)*Math.sin((V-1.5)*26);o.hop=-.0;pose='head'}
 if(me==1&&V>=2.0&&V<2.55){hd=L(-.15,-HDG,ss((V-2)/.3));o.mood=V<2.3?6:5}
 if(me==1&&V>=2.55&&V<3)o.mood=1;
 if(me==0){if(V<.45)o.mood=1;if(V>.95&&V<3.35){o.mood=V<2.2?3:2;pose=V<2.2?'head':'idle';hd=L(HDG,.35,ss((V-1)/.3)*(1-ss((V-3.1)/.2)));o.hyaw=V<2.2?.1:-.1}if(V>3.35&&V<4.0)o.mood=5;if(V>=4.0&&V<4.6){o.mood=1;pose='up';o.hop=Math.abs(Math.sin((V-4)*Math.PI/.3))*.22}}
 if(o.fly&&V>o.fly[0]+.3&&V>4)o.mood=1;if(inc&&V>4&&!late)o.mood=5;if(V>4.6&&V<8.4&&!inc)o.mood=1;
 if(V>13.1)o.mood=me?0:1;
 if(late&&!inc&&ke===null&&last&&V-last[1]<.3){pose='up'}
 const F=bf(x,z,hd),b=Math.sin(V*4+me*2)*.02,sw=ke!==null&&ke>-.3?swing(ke):null,lean=sw?1:0;
 o.foot=s=>{const q=F(s*.13,.08,s>0==d>0?.03:-.03);if(sw&&s==(d>0?1:-1)){return F(s*.1,sw[1],sw[0])}return[q[0],q[1]+(o.hop||0),q[2]]};
 o.hand=s=>pose=='head'?F(s*.42,1.72,.12):pose=='up'?F(s*.55,1.95+Math.sin(V*24+s)*.05+(o.hop||0),.1):sw?F(s*.66,1.12+(s==d?-.1:.2),-.12):F(s*.38,.9+b,.12);
 o.grip=()=>pose=='idle'?.2:.95;o.hd=hd;
 const s=since(V),pp=s<1?1+.22*Math.exp(-s*7)*Math.sin(s*17):1;o.g=[id,kt,d>0?7:10,x,z,E.k*pp,E.hz];return o}
const wait=V=>{const q=wait0(V);q.o=softH(v=>wait0(v).o,V);return q};
function wait0(V){ // the old man on the left
 const u=ss((V-T.touch)/.5)*(1-ss((V-T.th1)/.12)),jolt=[T.th1,T.th2,T.burst].reduce((a,q)=>{const d=V-q;return d>0&&d<.5?a+Math.exp(-d*8):a},0),bk=ss((V-T.th1)/.25)*.22+ss((V-T.burst)/.25)*.1;const x=L(-.95,-.68,u)-bk*.6,z=.1,hd=L(.75,1.05,u),F=bf(x,z,hd);
 const o={hd,hyaw:V<T.touch?-.25+.2*Math.sin((V-T.cut)*2.2):V<T.th1?-.5:-.35,mood:V<T.tear-.2?5:V<T.touch+.4?2:V<T.th1?6:V<T.burst+.6?3:V<T.know?0:1,hop:.06*jolt,run:0,ph:0};
 o.hand=s=>s>0&&u>.02?F(L(.38,.0,u),L(.9,1.42,u),L(.12,.52,u)):V>T.th1?F(s*.5,1.25+.1*jolt,.25):F(s*.38,.9,.1);o.grip=s=>V>T.th1||s>0&&u>.3?.9:.15;return{x,z,o}}
function drop(x,y,z,t){const u=(t*.8)%1,p=P([x,y-.42*u*u,z]);if(!p)return;const r=p[2]*.03;g.fillStyle='#bfeaff';g.strokeStyle='#2b7fc4';g.lineWidth=r*.35;g.beginPath();g.arc(p[0],p[1],r,0,Math.PI);g.quadraticCurveTo(p[0]-r,p[1]-r*.8,p[0],p[1]-r*2.1);g.quadraticCurveTo(p[0]+r,p[1]-r*.8,p[0]+r,p[1]);g.fill();g.stroke()}
const CUT=[T.cut,T.face-.35,T.kid];
function film(V){let j=0;for(const q of[1.5,...FL.slice(4).map(f=>f[0]),T.th1,T.th2,T.burst,T.kick]){const d=V-q;if(d>0&&d<.6)j+=Math.exp(-d*9)*(q==T.burst?3:q>=T.th1?1.6:.6)}
 const hx=Math.sin(V*71)*.018*j,hy=Math.cos(V*83)*.02*j;g.fillStyle='#1b1230';g.fillRect(-300,-300,W+600,H+600);
 const e=era(V),s=since(V),E=ER[e];
 if(V<T.cut){ // the rally, both sides in view
  const q=blend(V,'x'),u=(q-.6)/.35,cx=Math.sin(V*.7)*.12*(1+u),zo=V<.9?L(.22,0,ss(V/.9)):0,fin=ss((V-13.0)/.9)*.5;
  setCam([cx-zo*.5+hx,L(1.15,1.75,u)+hy,L(2.95,4.45,u)-zo*.9+fin*.3],[cx*.3-zo*.35+hx,L(.98,1.55,u)+hy-zo*.2+fin*.25,0],1380);
  const w0=e?ER[e-1].w:0,ch=w0!=E.w&&s<.45;if(E.w==3){if(ch)for(const k of[0,1])side(w0,k,1);g.save();g.globalAlpha=ch?ss(s/.4):1;dusk();g.restore()}else for(const k of[0,1]){if(ch)side(w0,k,1);side(E.w,k,ch?ss(s/.25):1,ch?1.6*Math.exp(-s*9)*Math.cos(s*16):0)}
  const hw=L(.09,.15,u),Hh=blend(V,'H'),B=ballAt(V),a=rally(1,V),b=rally(-1,V);
  if(e==3)conf3(V);
  wall(hw,Hh,.4,cx<-.03?-1:cx>.03?1:0,0,-1);a();b();
  board(Hh+.1,.42,L(.62,1,u),E.y,s<.5?(1-ss(s/.5))*Math.PI*3:0);
  if(s<.5)for(const d of[-1,1])puff(-d*E.x,.8*E.k,.3,s,E.k);if(V>1.5&&V<2)puff(ER[0].x,1.4,.3,(V-1.5),.35,'#ffe14a');
  footy(B,L(.105,.125,u),B[3]);
 }else if(V<CUT[1]){ // beside the wall, on Ronaldo's side
  const u=ss((V-T.cut)/(T.th1-T.cut)),f=V-T.burst;setCam([L(-2.7,-2.15,u)+hx,1.6+hy,L(3.6,2.75,u)],[L(-.62,-.5,u)+hx,1.38+hy,-.1],1280);
  dusk();const Q=wait(V);
  if(f>=0){const o=meet(-1,V);guy('M4',15,10,.95,0,1,1.3,V,o)}
  wall(.15,2.5,1.0,-1,V<T.th1?0:V<T.th2?.45*ss((V-T.th1)/.1):L(.45,1,ss((V-T.th2)/.1)),f);
  const dr=()=>guy('R4',14,7,Q.x,Q.z,1,1.3,V,Q.o);dr();if(V>T.tear&&V<T.th1)drop(Q.x+.02,1.78,Q.z+.5,V-T.tear);
  if(f>=0){const B=ballAt(V);footy(B,.125,B[3])}
  for(const q of[T.th1,T.th2])puff(-.2,1.3,-.1,V-q,.5,'#e8c9a8');if(f>0)for(let i=0;i<7;i++)puff(-.1-.25*hsh(i,1),.3+i*.33,.6-hsh(i,2)*1.8,f*.6-i*.02,.62,'#ecd2b2')
 }else if(V<T.kid){ // face to face
  const u=ss((V-CUT[1])/2.2),kf=cl((V-T.kick)/.7);setCam([L(.5,0,u)+hx,1.7+hy,L(4.7,3.9,u)],[hx,L(1.45,1.3,u)+hy+kf*.9,0],1330);dusk();wall(.15,2.5,1.0,-1,1,9,1);
  const B=ballAt(V),far=B[2]<-.3;if(far)footy(B,.125,B[3]);for(const d of[1,-1]){const o=meet(d,V);guy(d>0?'R4':'M4',d>0?14:15,d>0?7:10,-d*o.X,0,1,1.3,V,o)}if(!far)footy(B,.125,B[3])
 }else{ // the ball finds someone new
  const u=ss((V-T.kid)/2.6);setCam([.12,L(1.0,1.15,u),L(4.0,3.75,u)],[.06,L(1.05,.98,u),0],1380);dusk();
  for(const d of[1,-1]){const x=-d*1.4,z=-2.6,F=bf(x,z,0),wv=Math.sin(V*13+d)*.13,o={hd:0,hyaw:0,mood:1,run:0,ph:0};o.hand=s=>s==-d?F(s*.6+wv,1.98,.1):F(s*.38,.9,.1);o.grip=s=>s==-d?1:.2;guy(d>0?'R4':'M4',d>0?14:15,d>0?7:10,x,z,1,1.3,V,o)}
  const o=softH(kid0,V);
  const B=ballAt(V);guy('C0',16,{valueOf:()=>3,toString:()=>'?'},0,1,.6,1.55,V,o);footy(B,.115,B[3])}
 vign(V>T.cut&&V<T.burst?.62:.32)}
const meet=(d,V)=>softH(v=>meet0(d,v),V);
function kid0(V){const F=bf(0,1,0),jy=V-T.joy,hop=jy>0?Math.abs(Math.sin(jy*Math.PI/.36))*.2*(jy<1.08?1:0):0,o={hd:0,hyaw:V<T.land?-.15:V<T.joy?.15:0,mood:V<T.land-.1?0:V<T.land+.15?3:V<T.joy?6:1,run:0,ph:0,hop};
 o.hand=s=>jy>0?F(s*.58,1.95+hop+Math.sin(V*22+s)*.04,.1):V>T.land-.1&&V<T.land+.35?F(s*.55,1.3,.2):F(s*.38,.9,.1);o.grip=()=>jy>0?.95:.3;return o}
function meet0(d,V){ // old men looking at each other
 const st=ss((V-T.know-.1)/.6),X=L(.95,.72,st),hd=d*L(1.0,.75,st),F=bf(-d*X,0,hd),e=V-T.kick,sw=swing(e),o={X,hd,hyaw:-d*.3,mood:V<T.know?3:1,run:0,ph:0,hop:0};
 if(st>0&&st<1){o.run=.4;o.ph=V*10}else if(V>T.know+.7)o.foot=s=>sw&&s==d?[-d*X+d*(X-.12)*ss((e+.2)/.2)*(1-ss((e-.05)/.3)),sw[1],L(0,.45,ss((e+.2)/.2)*(1-ss((e-.05)/.3)))]:F(s*.13,.08,0);
 if(V>T.know+.7&&V<T.roll-.1)o.hop=Math.abs(Math.sin((V-T.know)*9))*.03;
 o.hand=s=>V<T.know?F(s*.45,V<T.know-.1?1.55:1.2,.25):sw?F(s*.6,1.25,.05):e>.2?F(s*.5,1.95,.1):F(s*.4,.95,.14);o.grip=()=>V<T.know||e>.2?.95:.25;return o}
function conf3(V){for(let i=0;i<70;i++){const p=P([(hsh(i,1)-.5)*8,6-((V*1.6+hsh(i,2)*6)%6),-1-hsh(i,3)*4]);if(!p)continue;g.save();g.translate(p[0],p[1]);g.rotate(V*5+i);g.fillStyle=['#ffd84a','#ff5a4a','#7cc9ff','#ffffff'][i%4];const r=p[2]*.05;g.fillRect(-r,-r*.5,r*2,r);g.restore()}}
const CAP=[[0,1.85,215,140,'#ffd84a','TWO KIDS. ONE WALL.',''],[T.cut+.45,T.touch+.5,300,150,'#ffffff','THIS TIME…',''],[T.know+.1,T.roll+.3,300,165,'#ffd84a','IT WAS YOU?!',''],[T.joy+.15,TOTAL,300,160,'#ffd84a',"WHO'S NEXT?",'']];
const TAG=[[1.95,4.6]];
function caps(V){for(const[a,b,y,s,co,t]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.2*Math.exp(-e*15),o=b==TOTAL?1:1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.02);g.scale(k,k);txt(t,0,0,s,co,32,900);g.restore()}
 for(const[a,b]of TAG)if(V>a&&V<b){const o=ss((V-a)/.15)*(1-ss((V-b+.15)/.15));g.save();g.globalAlpha=o;txt('RONALDO',262,1625,76,'#ff8a72',18);txt('MESSI',818,1625,76,'#8fd0ff',18);g.restore()}
 if(V>T.joy+.3)txt('A made-up story. Just for fun.',540,440,38,'#fff',9,900);else if(!(V>1.9&&V<4.7))txt('@Velox90',540,1700,34,'rgba(255,255,255,.8)',6)}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,cuts:CUT,T,fl:FL.map(f=>({a:f[0],b:f[1],s:f[2],j:f[3]||0})),jumps:JM.map(j=>j[0]),caps:CAP.map(c=>c[0])});
window.draw=(V,sub=FL.some(f=>V>f[0]-.12&&V<f[1])||V>T.burst&&V<T.burst+.5||V>T.kick-.1&&V<T.land||JM.some(j=>V>=j[0]&&V<j[0]+.4)?4:2)=>{const sg=x=>CUT.findIndex(c=>x<c);for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=sg(vv)==sg(V)&&era(vv)==era(V)&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;caps(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);['R1','M1','R2','M2','R4','M4','C0'].forEach((id,k)=>[0,1,3].forEach((m,i)=>face(id,170+i*180+(k%2)*540-(k==6?0:0),200+(k>>1)*470,92,i==1?.4:0,m)));return c.toDataURL('image/jpeg',.92)};
