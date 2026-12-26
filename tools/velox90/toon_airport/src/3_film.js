// Sample: one place, one joke. A proud bag, then a bigger one.
const TOTAL=8.3,T={drag:.9,stop:2.35,wind:3.0,toss:3.45,hit:3.95,land:4.55,tip:5.5,hop:5.85,snap:6.3,gulp:6.75,shrug:7.1};
const FL=1500,SX=540,PY=FL-62; // floor, scale centre, plate height
const GOLD='#ffc928',CUPC=['#ffc928','#dfe6f2'];
const BG=(()=>{const c=document.createElement('canvas');c.width=3000;c.height=4200;const m=g;g=c.getContext('2d');g.scale(2,2);g.translate(210,90);
 g.fillStyle='#8fd3e8';g.fillRect(-210,-90,1500,2100);let G=g.createLinearGradient(0,300,0,1150);G.addColorStop(0,'#6fc3e6');G.addColorStop(1,'#d9f3ee');g.fillStyle=G;g.fillRect(-210,-90,1500,1300);
 g.fillStyle='rgba(255,255,255,.75)';for(const[x,y,s]of[[60,620,1],[760,520,1.3],[1050,760,.8]])for(const[a,b,r]of[[0,0,52],[52,-18,64],[112,4,46]]){g.beginPath();g.arc(x+a*s,y+b*s,r*s,0,7);g.fill()}
 // parked plane, far away
 g.fillStyle='#f4f7fb';g.strokeStyle='rgba(50,60,90,.35)';g.lineWidth=5;g.beginPath();g.moveTo(120,1010);g.quadraticCurveTo(80,960,180,945);g.lineTo(560,945);g.lineTo(640,850);g.lineTo(690,850);g.lineTo(660,960);g.quadraticCurveTo(650,1010,560,1012);g.closePath();g.fill();g.stroke();g.fillStyle='#7a8bb5';for(let i=0;i<9;i++){g.beginPath();g.arc(210+i*38,972,8,0,7);g.fill()}g.fillStyle='#e94f64';g.beginPath();g.moveTo(560,945);g.lineTo(640,850);g.lineTo(690,850);g.lineTo(672,920);g.fill();
 g.fillStyle='#7fb08c';g.fillRect(-210,1050,1500,170);
 g.fillStyle='#4a5b8f';for(const x of[-210,130,500,870,1230])g.fillRect(x,240,34,900);g.fillRect(-210,240,1500,30);g.fillRect(-210,1120,1500,40);
 g.fillStyle='#313e6d';g.fillRect(-210,-90,1500,330);
 G=g.createLinearGradient(0,1160,0,2010);G.addColorStop(0,'#c9b6d9');G.addColorStop(1,'#9a83b8');g.fillStyle=G;g.fillRect(-210,1160,1500,900);g.strokeStyle='rgba(90,60,120,.25)';g.lineWidth=5;for(let i=0;i<7;i++){const y=1160+i*i*17+20;g.beginPath();g.moveTo(-210,y);g.lineTo(1290,y);g.stroke()}for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(540+i*95,1160);g.lineTo(540+i*330,2010);g.stroke()}
 // sun through the windows
 g.fillStyle='rgba(255,244,200,.26)';for(const x of[-190,170,540,910]){g.beginPath();g.moveTo(x,1160);g.lineTo(x+300,1160);g.lineTo(x+90,2010);g.lineTo(x-420,2010);g.fill()}
 G=g.createLinearGradient(0,1160,0,1330);G.addColorStop(0,'rgba(60,40,110,.38)');G.addColorStop(1,'rgba(60,40,110,0)');g.fillStyle=G;g.fillRect(-210,1160,1500,170);
 // ceiling lamps
 for(const x of[-60,1010]){g.fillStyle='#1f2950';g.fillRect(x,70,150,26);g.fillStyle='#fff3c4';g.fillRect(x+8,92,134,14)}
 g=m;return c})();
// things that keep moving behind: a plane climbing, bags on the belt
function life(V){const c='rgba(70,80,120,.45)';at(120+V*62,560-V*24,()=>{g.fillStyle='#f6f8fc';g.beginPath();g.ellipse(0,0,62,11,0,0,7);g.fill();g.beginPath();g.moveTo(-58,-2);g.lineTo(-76,-30);g.lineTo(-60,-30);g.lineTo(-36,-6);g.fill();g.fillStyle='#d5dcec';g.beginPath();g.moveTo(-4,2);g.lineTo(-34,30);g.lineTo(-18,30);g.lineTo(22,4);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=5;g.beginPath();g.moveTo(-90,2);g.lineTo(-330,6);g.stroke()},-.3);
 g.fillStyle='#4a5b8f';for(const x of[130,500])g.fillRect(x,240,34,900);
 const cs=['#e8825a','#5a8fd6','#e4b84c','#8a66b8','#58a889'];g.globalAlpha=.92;for(let i=0;i<8;i++){const x=((i*205+V*95)%1640)-260,h=76+38*hsh(i,2),w=88+34*hsh(i,5);rr(x+w*.35,1126-h-16,w*.3,22,8,'#4a5080',0);rr(x,1126-h,w,h,14,cs[i%5],0);rr(x+12,1126-h,9,h,0,'rgba(0,0,0,.14)',0);rr(x+w-21,1126-h,9,h,0,'rgba(0,0,0,.14)',0)}g.globalAlpha=1;
 g.fillStyle='#39436b';g.fillRect(-210,1122,1500,46);g.fillStyle='#5d6994';g.fillRect(-210,1122,1500,10);g.fillStyle='#2b3355';for(let i=0;i<34;i++)g.fillRect(((i*46+V*95)%1564)-230,1138,5,24)}
// close to the lens, out of focus
function lens(V){g.save();g.filter='blur(9px)';at(-10,1905,()=>{rr(-150,-190,330,420,40,'#e4703f',0);rr(-90,-250,30,80,8,'#463a5c',0);rr(60,-250,30,80,8,'#463a5c',0);rr(-100,-262,200,28,12,'#463a5c',0);for(const x of[-90,0,90])rr(x,-190,14,420,0,'rgba(120,30,10,.3)',0)});at(1090,1930,()=>{rr(-210,-150,380,420,60,'#2f7fb8',0);rr(-210,-60,380,24,0,'rgba(10,40,80,.35)',0);rr(-90,-196,130,56,22,'#22486e',0)});g.restore()}
function sign(s,col,jit){at(540+jit,118,()=>{line([[-250,-300],[-250,0]],12);line([[250,-300],[250,0]],12);rr(-330,-20,660,250,26,'#1a1430');rr(-306,4,612,202,16,'#0b0716',0);g.save();g.shadowColor=col;g.shadowBlur=34;word(s,0,112,150,col);g.restore()})}
function scale_(sq){const h=62*(1-.6*sq);rr(SX-270,FL-22,540,44,12,'#4a5270');rr(SX-215,FL-h+16,430,h-10,8,'#77819f');rr(SX-285,FL-h-16+0,570,34,12,'#c4cde0')}
const ball=(x,y,r)=>{ell(x,y,r,r,GOLD);g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='#b87a08';for(let i=0;i<6;i++){const a=i*1.2566+.3,R=i<5?r*.82:0;g.beginPath();g.arc(x+Math.cos(a)*R,y+Math.sin(a)*R,r*.27,0,7);g.fill()}g.restore();ell(x-r*.35,y-r*.4,r*.2,r*.13,'#fff6cf',0,-.6)};
const cup=(x,y,s,col,r=0)=>at(x,y,()=>{for(const k of[-1,1]){g.lineCap='round';for(const[w,c]of[[34,INK],[17,col]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(k*54,-150);g.bezierCurveTo(k*118,-160,k*104,-86,k*38,-76);g.stroke()}}shape([[-62,-172],[62,-172],[56,-108],[22,-62],[20,-20],[-20,-20],[-22,-62],[-56,-108]],col,{sh:1});ell(0,-172,64,14,col);line([[-30,-140],[-26,-108]],10,'#fff')},r,s);
// R's bag and M's bag, origin at bottom centre
const bagR=(x,y,r,q)=>at(x,y,()=>{cup(-52,-138,.72,CUPC[0],-.2);ball(40,-196,42);shape([[-126,-8],[-138,-90],[-104,-168],[0,-184],[104,-168],[138,-90],[126,-8],[0,4]],'#d9364a',{sh:1,sx:-22,in:()=>{line([[-140,-98],[0,-86],[140,-98]],10,'#8d1c33')}});line([[-60,-160],[-40,-110],[40,-110],[60,-160]],14,'#5c1024')},r,1+q*.35,1-q*.75);
const bagM=(x,y,r,qx,qy,no)=>at(x,y,()=>{
 for(const[a,b,s,c,k]of[[-150,-560,1.05,0,-.35],[150,-560,1.1,1,.32],[-54,-610,1.25,1,-.08],[70,-640,1.2,0,.12]])cup(a,b+40,s,CUPC[c],k);for(const[a,b,z]of[[-196,-548,58],[8,-600,66],[196,-552,54],[-96,-590,54],[110,-590,56]])if(!(no&&a==196))ball(a,b,z);
 shape([[-214,-10],[-262,-150],[-268,-330],[-218,-490],[-120,-560],[0,-540],[120,-560],[218,-490],[268,-330],[262,-150],[214,-10],[0,8]],'#3f7d5c',{sh:1,sx:-34,in:()=>{line([[-280,-180],[0,-150],[280,-180]],14,'#265a40');line([[-280,-390],[0,-366],[280,-390]],14,'#265a40');for(const[a,b]of[[-120,-270],[110,-90],[150,-450]]){at(a,b,()=>{rr(-46,-40,92,80,8,'#6fae86',5);g.setLineDash([12,10]);g.strokeStyle='#1d3d2d';g.lineWidth=4;g.strokeRect(-37,-31,74,62);g.setLineDash([])},.15)}}});
 for(const s of[-1,1])line([[s*110,-548],[s*60,-512],[0,-526]],16,'#c9a05a')},r,qx,qy);
const NE={open:1,lx:0,ly:0,lid:0};
function poseR(t){const b=Math.sin(t*4.2),hit=t-T.hit,air=cl((t-T.hit)/(T.land-T.hit)),fly=hit>0&&air<1?Math.sin(air*Math.PI):0,la=t-T.land;
 const sho=ss((t-T.hit-.02)/.12),see=ss((t-1.35)/.25),nerv=ss((t-2.7)/.3)*(1-sho);
 const p={x:836+key([[T.hit,0],[T.land,-8]],t),y:FL+30-fly*150,k:.86,lump:-1,cheek:0,sq:1+b*.006,rot:fly*.12*Math.sin(hit*16),lean:key([[0,.12],[1.35,.12],[1.6,-.28],[2.7,-.28],[3,.2],[T.hit,.3],[T.hit+.1,0]],t),dip:0,puff:1+.02*b,face:-1,near:-1,fl:[0,0],fr:[0,0],hx:-12,hy:0,hr:key([[0,.05],[1.4,.05],[1.6,-.16],[3,-.05],[T.toss,-.02]],t),turn:key([[0,-.35],[1.35,-.35],[1.55,-.9],[T.toss,-.9],[T.hit,-.6]],t),jaw:0,brow:0,angry:.6,my:0,mw:78,mh:46,mc:.75,gleam:t>.25&&t<.8?(t-.25)/.55:0,sweat:nerv>.1?t:0,
  eye:{...NE,lx:-.2,ly:0,lid:.18},ar:{p:[196,-560],via:[258,-690],r:2.7,o:.05,f:1},al:{p:[-260,-388],via:[-232,-610],r:1.75,o:.75,f:1},backArm:0};
 p.eye.lx=key([[0,-.3],[1.35,-.3],[1.5,-.8]],t);p.eye.ly=key([[0,0],[1.35,0],[1.5,.55],[2.35,.5],[2.75,-.35],[T.toss,.2],[T.hit-.12,-.7],[T.hit,0]],t);
 p.mw=L(L(78,58,see),40,nerv);p.mc=L(L(.75,.55,see),-.35,nerv);p.mh=L(L(46,30,see),16,nerv);p.angry=L(.6,-.7,nerv);p.brow=nerv*.8;p.eye.lid=L(.18,0,nerv);p.eye.open=1+nerv*.2;
 if(t<T.wind){const pat=Math.max(0,Math.sin(t*9))*(t<1.2?1:0);p.al.p[1]-=pat*26}
 // hands leave the bag when worry starts
 p.al.p=[L(p.al.p[0],-96,nerv),L(p.al.p[1],-690,nerv)];p.al.len=L(.46,.27,nerv);p.al.via=[L(-232,-300,nerv),L(-610,-590,nerv)];p.al.r=L(1.75,-.9,nerv);
 if(hit>0){p.eye={...NE,open:1.55+.08*Math.sin(t*60),lx:-.25,ly:la>0?.1:.4};p.brow=1.7;p.angry=-.8;p.mc=-.1;p.mw=52;p.mh=30;p.hr=-.05;p.turn=-.5;p.sweat=t;p.lean=0;
  if(fly>0){p.sq=1+.22*fly;const w=Math.sin(hit*34)*50;p.al={p:[-300,-1010+w],via:[-300,-840],r:-2.0,o:1,f:-1};p.ar={p:[300,-1010-w],via:[300,-840],r:-1.1,o:1,f:1};p.fl=[-70,-40+w*.6];p.fr=[60,-60-w*.6];p.jaw=60}
  else{const s=Math.exp(-la*7)*Math.cos(la*26);p.sq=1-.3*s;p.jaw=300*elas((la-.12)/.75)*(1-ss((t-T.snap)/.06));p.hy=40*elas((la-.12)/.6);p.al={p:[-250,-420],via:[-262,-640],r:1.6,o:.5+.3*Math.sin(t*30)*Math.exp(-la*3),f:1};p.ar={p:[250,-420],via:[262,-640],r:1.5,o:.5,f:-1}
   const c=t-T.snap;if(t>T.tip){p.eye.lx=key([[T.tip,-.25],[T.tip+.2,-.9],[T.hop+.2,-.5],[T.snap,-.1]],t);p.eye.ly=key([[T.tip,.1],[T.hop,-.1],[T.hop+.2,-.8],[T.snap,.6]],t)}
   if(c>0){const G=t-T.gulp;p.cheek=62*elas(c/.5)*(1-ss(G/.1));p.mw=26;p.mh=0;p.mc=-.5;p.sq=1-.08*Math.exp(-c*8)*Math.cos(c*30);p.hy=40+34*ss((G+.05)/.12)*(1-ss((G-.45)/.2));p.eye.open=1.45;p.eye.lx=0;p.eye.ly=.3;p.lump=G>0?G/.45:-1;if(G>.45){p.eye.open=G<.62?.06:1.5;p.brow=1.9}}}}
 return p}
function poseM(t){const x=key([[T.drag,-190],[T.stop,250,u=>u]],t),mv=t>T.drag&&t<T.stop,ph=t*13,st=mv?1:0,w=ss((t-T.wind)/.35)*(1-ss((t-T.toss)/.1)),up=back((t-T.toss)/.16)*(1-ss((t-T.hit-.15)/.3)),hit=t-T.hit,sh=ss((t-T.shrug)/.18)*(1-ss((t-T.shrug-.85)/.25));
 const p={x,y:FL+120,k:1.12,sq:1-w*.16+up*.12+(hit>0&&hit<.5?.1*Math.sin(hit*24)*Math.exp(-hit*6):0),rot:0,lean:mv?.75:-.5*w+.3*up,dip:mv?14+8*Math.sin(ph*2):w*26,face:1,near:1,fl:[st*Math.cos(ph)*46,-st*Math.max(0,Math.sin(ph))*34],fr:[-st*Math.cos(ph)*46,-st*Math.max(0,-Math.sin(ph))*34],hx:mv?22:0,hy:8,hr:mv?.1:-.06*w,turn:mv?.8:key([[T.stop,.8],[2.6,.5],[T.hit,.7],[T.shrug-.05,.6],[T.shrug+.12,0]],t),jaw:0,brow:mv?0:.2+sh*.8,angry:0,mw:34,mh:mv?20+8*Math.sin(ph*2):0,mc:mv?-.3:.35,eye:{...NE,lx:.45,ly:.1,lid:.42}};
 const bl=[2.62,5.1,6.95,7.75].some(q=>t>q&&t<q+.13);if(bl)p.eye.lid=1;if(t>T.tip){p.eye.ly=key([[T.tip,.1],[T.hop+.2,-.5],[T.snap,-.2],[T.shrug,.1]],t)}if(t>T.shrug){p.eye.lx=.05;p.mw=44;p.mc=.6};
 if(mv){p.al={p:[-150,-196],via:[-120,-250],r:2.6,o:0};p.ar={p:[-104,-150],via:[60,-150],r:2.9,o:0}}
 else{p.al={p:[-150,-120],r:1.8,o:.4};p.ar={p:[150,-120],r:1.3,o:.4};
  if(t<T.hit+.5){p.al.p=[L(-150,-196,w)+up*0,L(-120,-130,w)];const q=Math.max(w,0);p.ar={p:[L(L(150,-60,q),196,up),L(L(-120,-70,q),-420,up)],via:[L(L(140,60,q),190,up),L(L(-190,-110,q),-300,up)],r:L(1.3,-1.1,up),o:up>.5?1:.1}}
  if(sh>0){p.al={p:[L(-150,-190,sh),L(-120,-290,sh)],via:[-170,-190],r:L(1.8,-2.6,sh),o:.4+.6*sh};p.ar={p:[L(150,190,sh),L(-120,-290,sh)],via:[170,-190],r:L(1.3,-.5,sh),o:.4+.6*sh};p.dip-=10*sh;p.mc=.5}}
 return p}
function bigBag(t){const m=poseM(t);if(t<T.toss){const w=ss((t-T.wind)/.35),rk=t<T.stop?Math.sin(t*13)*.03:0,s=t-T.stop,j=s>0?.05*Math.exp(-s*7)*Math.sin(s*30):0;return[m.x-400,FL+118,rk-.05*w,1+j,1-j-.04*w]}
 if(t<T.hit){const u=(t-T.toss)/(T.hit-T.toss);return[L(-150,SX,u),L(FL+118,PY-14,u)-4*560*u*(1-u),u*6.283,.94,1.06]}
 const s=t-T.hit,q=Math.exp(-s*6)*Math.cos(s*25);return[SX,PY+24,.02*Math.sin(s*19)*Math.exp(-s*3),1+.2*q,1-.26*q]}
function film(V){const hit=V-T.hit,j=hit>0?Math.exp(-hit*4.5):0,z=key([[0,1.62],[.62,1.56],[1.2,1.0],[2.5,1.0],[2.95,1.07],[T.hit,1.05],[T.land,1.0],[4.75,1.0],[5.3,1.1],[T.shrug-.1,1.13],[TOTAL,1.09]],V),fx=key([[0,800],[.62,790],[1.2,540],[4.75,540],[5.3,545],[TOTAL,540]],V),fy=key([[0,790],[.62,790],[1.2,960],[2.5,960],[2.95,985],[T.land,960],[4.75,960],[5.3,935],[TOTAL,940]],V);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#313e6d';g.fillRect(0,0,W,H);
 const sx=Math.sin(V*95)*34*j,sy=Math.cos(V*83)*44*j;g.translate(W/2+sx,H/2+sy);g.scale(z,z);g.translate(-fx,-fy);
 g.drawImage(BG,-210,-90,1500,2100);life(V);
 let s='60 KG',c='#5dff9a';if(V>T.hit+.05){const u=hit;s=u<.55?String(Math.floor(60+u*u*30000*(.9+.1*hsh(Math.floor(V*30))))):'ERROR';c=u<.55?'#ffd84a':Math.sin(V*18)>-.3?'#ff4a5c':'#7a1c2c'}
 sign(s,c,j*20*Math.sin(V*120));
 const shd=(x,y,a,o)=>{g.fillStyle=`rgba(50,20,70,${o})`;g.beginPath();g.ellipse(x,y,a,a*.13,0,0,7);g.fill()};
 // cracks in the floor under the scale
 if(hit>0){const u=ss(hit/.12);g.strokeStyle='#4b3565';g.lineCap='round';for(let i=0;i<11;i++){const a=Math.PI*(i/10)*1.0,r=(300+190*hsh(i))*u;g.lineWidth=11-4*hsh(i,2);g.beginPath();g.moveTo(SX+Math.cos(a)*150,FL+22+Math.sin(a)*24);g.lineTo(SX+Math.cos(a+.07)*r*.7,FL+22+Math.sin(a+.07)*r*.24);g.lineTo(SX+Math.cos(a-.05)*r,FL+22+Math.sin(a-.05)*r*.36);g.stroke()}}
 const R=poseR(V),M=poseM(V),B=bigBag(V);shd(SX,FL+26,310,.3);shd(R.x,FL+46,150,.32);if(V<T.toss)shd(B[0],B[1]+8,290,.32);shd(M.x,M.y+18,130,.32);
 const sq=hit>0?1-.12*Math.exp(-hit*5)*Math.cos(hit*20):.0;scale_(sq);
 const pf=V-T.hit;if(pf<0)bagR(SX,PY-8,.015*Math.sin(V*9)*(V<1.2?1:0),0);else if(pf<1.1){at(0,0,()=>bagR(SX+140+pf*900,PY-120-pf*1500+pf*pf*2100,pf*9,0))}
 const front=V>T.hit+.3,off=V>T.hop;if(!front)ronaldo(R,V);if(V>=T.toss)bagM(...B,off);if(front)ronaldo(R,V);
 if(V>T.tip&&V<T.snap){const u=cl((V-T.hop)/(T.snap-T.hop)),w=V<T.hop?Math.sin((V-T.tip)*40)*7:0,x0=SX+196,y0=PY+24-552;if(off)ball(L(x0,R.x-14,u)+w,L(y0,R.y-655,u)-4*250*u*(1-u),54*(1-.12*u))}
 if(V<T.toss){bagM(...B);if(V<T.wind+.2){const a=[M.x-170,M.y-222];tube([[B[0]+150,B[1]-430],[L(B[0]+150,a[0],.5),L(B[1]-430,a[1],.5)+(V<T.stop?0:26)],a],14,'#c9a05a')}}
 messi(M,V);
 if(hit>0&&hit<.8)for(let i=0;i<16;i++){const a=Math.PI*(i/15),r=(200+520*ss(hit/.55))*(.8+.4*hsh(i)),q=74*(1-hit/.8)*(.6+.6*hsh(i,4));ell(SX+Math.cos(a)*r,FL+30-Math.sin(a)*r*.22-hit*60*hsh(i,5),q,q*.85,'#f3ebfa',5)}
 lens(V);
 if(V>T.drag&&V<T.stop+.1)for(let i=0;i<5;i++){const u=(V*2.2+i/5)%1;g.globalAlpha=1-u;ell(B[0]-200-u*90,B[1]-20-u*60,20+34*u,18+28*u,'#f3ebfa',4);g.globalAlpha=1}}
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,T});
const fast=V=>(V>T.toss-.03&&V<T.hit-.01)||(V>T.hop&&V<T.snap);
window.draw=V=>{const n=fast(V)?7:1;for(let k=0;k<n;k++){g=MG;g.save();film(V+k*.5/60/n);g.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;g=AX;g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(30,10,60,0)');v.addColorStop(1,'rgba(30,10,60,.38)');g.fillStyle=v;g.fillRect(0,0,W,H);word('@Velox90',540,1770,36,'rgba(255,255,255,.85)',7);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>draw(0);
