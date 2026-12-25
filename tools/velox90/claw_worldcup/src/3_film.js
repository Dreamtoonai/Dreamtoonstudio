// Tries, players, camera, words. Real data: World Cups played / won (men, up to 2026)
const TR=[ // who, start, length, result, slip point
['R',-1.15,3.0,'slip',.73],['R',1.95,.5,'miss'],['R',2.45,.46,'miss'],['R',2.91,.42,'miss'],['R',3.33,.42,'miss'],['R',3.78,1.5,'slip',.6],
['N',6.7,.5,'miss'],['N',7.2,.46,'miss'],['N',7.66,.46,'miss'],['N',8.14,1.15,'slip',.56],
['M',10.3,.46,'miss'],['M',10.76,.44,'miss'],['M',11.22,1.3,'slip',.72],['M',12.55,.44,'miss'],['M',13.0,3.1,'win',.86],
['Y',18.2,1.35,'win',.84],['R',TOTAL-1.15,3.0,'slip',.73]].map(q=>({w:q[0],t:q[1],d:q[2],r:q[3],s:q[4]||0}));
const INFO={R:['RONALDO',6,'#ff5a64'],N:['NEYMAR',4,'#ffe14a'],M:['MESSI',5,'#5cc4ff'],Y:['YAMAL',1,'#ff8a3c']};
const HIT=q=>q.t+q.d*q.s; // the moment the cup slips or drops into the tube
const MW=HIT(TR[14]),YW=HIT(TR[15]);
const key=(K,t)=>{if(t<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const u=ss((t-K[i][0])/(K[i+1][0]-K[i][0]));return K[i].slice(1).map((v,j)=>L(v,K[i+1][j+1],u))}return K.at(-1).slice(1)};
// where the claw and the cup are
function rig(t){let i=TR.findLastIndex(q=>t>=q.t);const q=TR[Math.max(0,i)],u=(t-q.t)/q.d,top=REST+CH+.24,HI=2.88,slow=q.r!='miss',wob=Math.sin(t*5)*.03;
 let cl_={x:X0,y:HI,o:1,sw:wob},cp={x:X0,y:REST,r:0,on:1};
 const again=t>MW&&t<YW?MW+1.45:YW+1.35;let gone=0;
 if(u<=1){const dn=ss(u/.26),up=ss((u-.4)/(slow?.22:.45)),cls=ss((u-.27)/.1);cl_.y=L(L(HI,top-(slow?.02:.0),dn),HI,up);cl_.o=1-cls;cl_.x=X0+(slow?0:.16*(hsh(i,3)-.5)+.12);
  if(q.r=='miss'){const k=Math.exp(-Math.max(0,u-.3)*7)*(u>.3?1:0);cp.r=.28*k*Math.sin(u*26);cp.x+=.02*k*Math.sin(u*31)}
  else{const xx=L(X0,q.r=='win'?XC:.52,ss((u-.56)/.24));if(u<q.s){cl_.x=xx;if(u>.38){cp.x=xx;cp.y=cl_.y-top+REST;cp.r=wob*2.5*(u>.5?1:0);cl_.sw=wob}}
   else{const s=(u-q.s)*q.d;cl_.o=ss(s/.08);cl_.x=L(xx,X0,ss((s-.25)/.5));const xs=L(X0,q.r=='win'?XC:.52,ss((q.s-.56)/.24)),ys=HI-top+REST;
    if(q.r=='win'){cp.x=XC;cp.y=ys-6.5*s*s;cp.r=s*2;if(cp.y<.1)gone=1}
    else{const T0=.52,k=s/T0;if(k<1){cp.x=L(xs,X0,k);cp.y=ys+(REST-ys)*k*k;cp.r=-6.283*k}else{const b=s-T0;cp.y=REST+.3*Math.exp(-b*5)*Math.abs(Math.sin(b*11));cp.r=.3*Math.exp(-b*5)*Math.sin(b*16)}}}}}
 if((t>q.t+q.d||gone)&&q.r=='win')gone=1;
 if(gone){const s=t-again;if(s<0)cp.on=0;else cp={x:X0,y:REST+Math.max(0,2.2-6*s*s)+(s>.6?.25*Math.exp(-(s-.6)*6)*Math.abs(Math.sin((s-.6)*12)):0),r:0,on:1}}
 return{claw:cl_,cup:cp,q,u,i}}
const PL={R:{id:'R',hz:1.3,n:7,k:1},N:{id:'J',hz:1.32,n:10,k:0,kt:8},M:{id:'M',hz:1.3,n:10,k:0},Y:{id:'Y',hz:1.3,n:'',k:0,kt:10}};
const WAY={R:[[0,.12,0],[5.75,.12,0],[6.45,-1.0,-.9],[17.3,-1.0,-.9],[17.9,-1.22,-.8],[21.2,-1.22,-.8],[21.75,.12,0]],
 N:[[0,1.08,-1.1],[6.0,1.08,-1.1],[6.6,.12,0],[9.55,.12,0],[10.15,1.08,-.9],[30,1.08,-.9]],
 M:[[0,-.95,-1.1],[5.7,-.95,-1.1],[6.5,1.05,-1.5],[9.4,1.05,-1.5],[10.15,.12,0],[17.3,.12,0],[17.95,-.62,-.5],[21.2,-.62,-.5],[21.8,-.95,-1.0]],
 Y:[[0,2.9,-.4],[17.35,2.9,-.4],[18.0,.14,0],[21.0,.14,0],[21.6,2.9,-.3]]};
const FR=t=>t<5.95?'R':t<9.75?'N':t<17.55?'M':t<21.3?'Y':'R';
function who(id,t,rg){const w=WAY[id],a=key(w,t),b=key(w,t+.03),v=Math.abs(b[0]-a[0])/.03,front=FR(t)==id,o={at:[a[0],a[1]],hd:0,hyaw:0,tilt:0,hop:0,run:v>.3?.6:0,ph:t*11,mood:0},my=TR.filter(q=>q.w==id&&(id!='R'||q.t<20)),last=my.findLast(q=>t>=q.t),shy=-.06*Math.abs(Math.sin(t*3+a[0]));
 const cx=rg.cup.x-a[0];
 if(front){const n=my.indexOf(last);let m=0;
  if(last){const h=HIT(last);if(last.r=='slip')m=t<h?1:t<h+.75?3:2;else if(last.r=='win')m=t<last.t+last.d*.4?0:t<h?(id=='Y'?0:5):1;else m=n<2?0:n<4?2:3}
  if(id=='R'&&t>1.8&&t<3.8)m=[1,0,2,3,3][n]??0;if(id=='R'&&t>20)m=t>21.75?1:0;if(id=='N'&&(!last||n<1))m=1;if(id=='M'&&t>13&&t<13.9)m=2;
  if(id=='M'&&t>14.0&&t<MW)m=5;
  o.mood=m;o.hyaw=cl(cx*.35,-.3,.3)*(m==1?.6:1);
  // hands flat on the glass, one hand dips to the button at every try
  const pr=last?Math.max(0,1-Math.abs(t-last.t-.02)/.14):0,sadness=(id=='R'?ss((t-4.65-.7)/.35)*(1-ss((t-5.8)/.3)):id=='N'?ss((t-8.79-.55)/.3)*(1-ss((t-9.6)/.3)):0);
  o.hop=-.02-.34*sadness+(m==1&&t>.0?.025*Math.abs(Math.sin(t*9)):0);o.at=[a[0]+(m==3?.02*Math.sin(t*55):0),a[1]+.12];
  o.hand=s=>[a[0]+s*(.5+.02*Math.sin(t*4+s)),L(1.62+.05*Math.sin(t*3+s*2),1.05,s>0?pr:0)-.3*sadness+(m==3?.12:0),GZ-.06];o.grip=()=>.95;
  if(id=='M'&&t>MW+.12&&t<17.45||id=='Y'&&t>YW+.1&&t<21.1){const e=t-(id=='M'?MW:YW);if(id=='M'){o.hop=.22*Math.abs(Math.sin(e*7.5));o.hand=s=>[a[0]+s*.62,2.2+o.hop+.08*Math.sin(e*20+s),.12];o.mood=1}
   else{const sh=ss(e/.25);o.hop=0;o.mood=e<.5?0:1;o.hand=s=>[a[0]+s*.6,L(1.5,1.62+.06*Math.sin(e*8),sh),.3];o.tilt=.1*Math.sin(e*2.2);o.hyaw=.0}}}
 else{o.mood=0;const f=FR(t);o.hyaw=cl(-a[0]*.22,-.3,.3);
  if(id=='R'&&t>5.9&&t<MW-1.6)o.mood=2;if(id=='N'&&t>9.6&&t<MW-1.6)o.mood=2;
  if(t<5.9){const L1=TR[t<3.78?0:5],h=HIT(L1);o.mood=t>h&&t<h+.9?1:0} // rivals enjoy it
  else if(t<9.75&&t>8.79&&t<9.6)o.mood=id=='M'?0:1;
  else if(t>MW-1.5&&t<MW)o.mood=3;else if(t>=MW&&t<17.6)o.mood=id=='N'?3:t<MW+.7?3:2;
  else if(t>18&&t<YW-.5)o.mood=id=='M'?1:0;else if(t>=YW-.5&&t<21.4)o.mood=3;
  o.hop=(id=='N'?.06:0)+shy*.5}
 return{pl:PL[id],o,x:o.at[0],z:o.at[1]}}
function tears(x,y,z,t,n=6){for(const k of[-1,1])for(let i=0;i<n;i++){const u=(t*1.3+i/n+(k>0?.2:0))%1,p=P([x+k*(.17+.05*u+.12*Math.sin(u*2)),y-u*.75+.1*Math.sin(u*3),z]);if(!p)continue;const r=p[2]*.034*(1-u*.3);g.fillStyle='#bfeaff';g.strokeStyle='#2b7fc4';g.lineWidth=r*.3;g.beginPath();g.arc(p[0],p[1],r,0,Math.PI);g.quadraticCurveTo(p[0]-r,p[1]-r*.8,p[0],p[1]-r*2.1);g.quadraticCurveTo(p[0]+r,p[1]-r*.8,p[0]+r,p[1]);g.fill();g.stroke()}}
// ---- shots: [until, eye from, eye to, look from, look to, zoom from, zoom to, roll from, roll to]
const SH=[
[1.06,[.5,2.0,3.0],[.4,2.1,2.75],[.16,2.2,0],[.2,2.25,0],1180,1220,.05,-.02],
[1.93,[.2,1.85,2.6],[.1,1.85,2.25],[.08,1.85,0],[.06,1.85,0],1220,1250,-.05,.03],
[3.76,[-.3,2.0,3.2],[-.1,1.95,2.8],[-.02,1.98,0],[.02,1.95,0],1200,1200,.03,-.03],
[4.7,[-.25,1.9,2.9],[.3,2.15,2.6],[-.05,1.95,0],[.2,2.2,0],1180,1180,-.04,.04],
[5.95,[.1,1.85,2.35],[.12,1.6,2.1],[.1,1.8,0],[.1,1.6,0],1200,1250,.0,.03],
[8.1,[.3,2.0,3.2],[0,1.95,2.85],[.05,2.0,0],[0,1.95,0],1200,1200,-.04,.03],
[9.75,[-.1,2.05,2.9],[.15,1.8,2.35],[.05,2.1,0],[.1,1.8,0],1180,1220,.03,-.03],
[11.2,[-.3,2.0,3.2],[0,1.95,2.9],[.0,2.0,0],[.05,1.95,0],1200,1200,.04,-.02],
[12.5,[-.2,2.0,2.9],[.3,2.1,2.6],[0,2.0,0],[.15,2.05,0],1180,1200,-.03,.04],
[13.8,[-.45,1.5,2.7],[-.3,1.75,2.55],[-.25,1.55,.3],[-.2,1.75,.3],1180,1180,.05,0],
[14.9,[.0,2.0,2.35],[.08,1.98,2.0],[.08,1.98,0],[.1,1.97,0],1200,1220,.0,.03],
[MW-.05,[.5,2.2,2.9],[.75,2.3,2.7],[.25,2.25,0],[.4,2.2,0],1160,1160,.02,-.04],
[17.5,[.35,1.5,2.7],[.0,2.0,3.3],[.3,1.7,.2],[.03,2.1,0],1150,1180,-.05,.02],
[18.75,[.35,1.9,3.0],[.15,1.9,2.6],[.12,1.95,0],[.1,1.9,0],1200,1200,.04,-.01],
[YW+.02,[-.2,2.1,2.9],[.5,2.2,2.8],[0,2.1,0],[.25,2.15,0],1170,1170,-.03,.03],
[21.3,[.0,1.9,2.4],[-.12,2.05,3.25],[.1,1.9,0],[-.05,2.05,0],1180,1180,.02,-.02],
[TOTAL,[-.1,2.05,3.4],[.5,2.0,3.0],[0,2.0,0],[.16,2.2,0],1160,1180,.0,.05]];
const ZM=.83,CUT=SH.slice(0,-1).map(s=>s[0]);
const mx=(a,b,u)=>a.map((v,i)=>L(v,b[i],u));
function film(V){let k=0;while(V>=SH[k][0]&&k<SH.length-1)k++;const a=k?SH[k-1][0]:0,s=SH[k],u=ss((V-a)/(s[0]-a)),rgz=rig(V);
 let j=0,jolt=0;for(const q of TR){if(q.t>TOTAL-2)continue;const h=q.r=='miss'?q.t+q.d*.3:q.r=='slip'?HIT(q)+.52:HIT(q)+.3,d=V-h;if(d>0&&d<1){j+=(q.r=='miss'?.5:1)*Math.exp(-d*9);jolt+=Math.exp(-d*6)*Math.sin(d*28)}}
 const h=[Math.sin(V*92)*.03*j+Math.sin(V*2.3)*.008-.1,Math.cos(V*81)*.03*j+Math.sin(V*3.1)*.008,0];setCam(add(mx(s[1],s[2],u),h),add(mx(s[3],s[4],u),h),L(s[5],s[6],u)*ZM);
 const ro=L(s[7],s[8],u);g.translate(W/2,H/2);g.rotate(ro);const z=1+Math.abs(ro)*.75;g.scale(z,z);g.translate(-W/2,-H/2);
 arcade(V);const Q=['R','N','M','Y'].map(id=>who(id,V,rgz)).filter(q=>Math.abs(q.x)<2.6).sort((a,b)=>a.z-b.z);
 for(const q of Q){player(q.pl,V,q.o);if(q.o.mood==2&&q.pl.id!='M')tears(q.x,1.9+q.o.hop,q.z+.3,V)}
 if(V>MW&&V<17.5)conf2(V-MW,1);if(V>YW&&V<21)conf2(V-YW,.6);
 glass();const f=FR(V),mine=TR.filter(q=>q.w==f&&q.t<TOTAL-2),res=mine.map(q=>V>HIT(q)&&q.r!='miss'?(q.r=='win'?'o':'x'):q.r=='miss'&&V>q.t+q.d*.55?'x':'');if(V>21.3)res.fill('x');
 machine(V,{name:INFO[f][0],col:INFO[f][2],of:INFO[f][1],n:mine.findIndex((q,i)=>!res[i]),res});
 pile(0,1,jolt);tube(0);const c=rgz.cup,cw=rgz.claw;if(c.on)cup(c.x,c.y,c.r,V);claw(cw.x,cw.y,cw.o,cw.sw);tube(1);pile(2,9,jolt);
 {const G=g.createRadialGradient(540,1000,500,540,1000,1250);G.addColorStop(0,'rgba(10,4,40,0)');G.addColorStop(1,'rgba(10,4,40,.32)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600)}}
function conf2(v,a){g.save();g.globalAlpha=a*(1-ss((v-1.2)/.4));for(let i=0;i<70;i++){const x=hsh(i,1)*W,y=(hsh(i,2)*1.3-1.1)*H+v*(700+500*hsh(i,3)),r=9+13*hsh(i,4);g.save();g.translate(x+Math.sin(v*4+i)*40,y);g.rotate(v*6+i);g.fillStyle=NEON[i%5];g.fillRect(-r,-r/2*Math.abs(Math.cos(v*9+i))-1,r*2,r*Math.abs(Math.cos(v*9+i))+2);g.restore()}g.restore()}
const CAP=[
[0,1.02,1440,150,'#ffd84a','ALMOST...',''],
[4.95,5.9,1440,150,'#ff5a64','6 WORLD CUPS','0 WINS'],
[8.95,9.7,1440,150,'#ffe14a','4 WORLD CUPS','0 WINS'],
[13.05,13.75,1440,150,'#5cc4ff','LAST CHANCE?',''],
[MW+.12,17.4,1440,170,'#5cc4ff','5TH TRY!','2022'],
[YW+.15,21.2,1440,170,'#ff8a3c','1ST TRY!','2026'],
[21.45,TOTAL,1420,140,'#ffd84a','WHO GETS THE NEXT ONE?','']];
function caps(V){for(const[a,b,y,s,co,t,u]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.6*Math.exp(-e*15),o=b==TOTAL?1:1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.025);g.scale(k,k);txt(t,0,0,s,co,32,880);g.restore();if(u){const q=ss((e-.2)/.14);g.save();g.globalAlpha=o*q;txt(u,540,y+s*.5+58,92,'#fff',22,860);g.restore()}}
 if(V>21.45)txt("Men's World Cups up to 2026. Just for fun.",540,1520,30,'#fff',8,900);else if(!CAP.some(c=>V>=c[0]-.1&&V<c[1]+.1))txt('@Velox90',540,1560,34,'rgba(255,255,255,.8)',6)}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,cuts:CUT,tries:TR.map(q=>({...q,h:HIT(q)})),MW,YW,caps:CAP.map(c=>c[0])});
window.draw=(V,sub=2)=>{const sg=x=>CUT.findIndex(c=>x<c);for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=sg(vv)==sg(V)&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;
 for(const h of[MW+.02,YW+.02]){const d=V-h;if(d>=0&&d<.12){g.fillStyle=`rgba(255,245,200,${.75*(1-d/.12)})`;g.fillRect(0,0,W,H)}}
 caps(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);['Y','J'].forEach((id,k)=>[0,1,2,3].forEach((m,i)=>face(id,280+(i%2)*520,240+k*960+(i>1)*480,180,0,m)));return c.toDataURL('image/jpeg',.92)};
