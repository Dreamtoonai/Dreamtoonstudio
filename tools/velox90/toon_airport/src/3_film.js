// One place, one joke: every bag is bigger than the last, until the smallest cup breaks the floor.
// O: when the Ronaldo/Messi part starts; T counts from there, A counts from the start of the film
const TOTAL=20.4,O=4.3,A={drop:.35,plop:.6,ok:.85,shade:1.75,slam:2.75,cr:3.3,kane:12.45,kin:13.6,kiss:14.0,toss:14.85,tink:15.55,crack:16.2,fall:16.35,drop2:16.95,back:17.5,catch:18.15,ask:18.35},T={drag:.9,stop:2.35,wind:3.0,toss:3.45,hit:3.95,land:4.55,tip:5.5,hop:5.85,snap:6.3,gulp:6.75,shrug:7.1};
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
function sign(s,col,jit,sw=0,nm=''){at(290+jit,-60,()=>{g.translate(250,178);if(!sw)line([[250,-300],[250,0]],12);line([[-250,-300],[-250,0]],12);rr(-330,-20,660,250,26,'#1a1430');rr(-306,4,612,202,16,'#0b0716',0);g.save();g.shadowColor=col;g.shadowBlur=34;word(s,0,nm?144:112,nm?102:150,col);g.restore();if(nm)word(nm,0,46,58,'#fff')},sw)}
function scale_(sq){const h=62*(1-.6*sq);rr(SX-270,FL-22,540,44,12,'#4a5270');rr(SX-215,FL-h+16,430,h-10,8,'#77819f');rr(SX-285,FL-h-16+0,570,34,12,'#c4cde0')}
const ball=(x,y,r)=>{ell(x,y,r,r,GOLD);g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='#b87a08';for(let i=0;i<6;i++){const a=i*1.2566+.3,R=i<5?r*.82:0;g.beginPath();g.arc(x+Math.cos(a)*R,y+Math.sin(a)*R,r*.27,0,7);g.fill()}g.restore();ell(x-r*.35,y-r*.4,r*.2,r*.13,'#fff6cf',0,-.6)};
const cup=(x,y,s,col,r=0)=>at(x,y,()=>{for(const k of[-1,1]){g.lineCap='round';for(const[w,c]of[[34,INK],[17,col]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(k*54,-150);g.bezierCurveTo(k*118,-160,k*104,-86,k*38,-76);g.stroke()}}shape([[-62,-172],[62,-172],[56,-108],[22,-62],[20,-20],[-20,-20],[-22,-62],[-56,-108]],col,{sh:1});ell(0,-172,64,14,col);line([[-30,-140],[-26,-108]],10,'#fff')},r,s);
// bags, origin at bottom centre
const bagR=(x,y,r,q)=>at(x,y,()=>{for(const[a,b,z,c,k]of[[-120,-262,.95,0,-.3],[118,-262,.95,1,.28],[-10,-290,1.1,0,0]])cup(a,b+34,z,CUPC[c],k);for(const[a,b,z]of[[-168,-262,44],[-66,-290,48],[52,-292,50],[164,-262,44]])ball(a,b,z);
 shape([[-206,-8],[-232,-110],[-196,-232],[-90,-268],[0,-262],[90,-268],[196,-232],[232,-110],[206,-8],[0,6]],'#d9364a',{sh:1,sx:-30,in:()=>{line([[-240,-122],[0,-102],[240,-122]],13,'#8d1c33');for(const k of[-1,1])line([[k*120,-280],[k*126,0]],20,'#b3263c')}});line([[-92,-236],[-62,-160],[62,-160],[92,-236]],17,'#5c1024');rr(-122,-92,244,62,12,'#fff4d6',6);word('RONALDO',0,-59,52,'#8d1c33')},r,1+q*.35,1-q*.75);
const bagY=(x,y,r,q)=>at(x,y,()=>{cup(-34,-112,.6,CUPC[0],-.22);cup(38,-114,.55,CUPC[1],.2);ball(2,-140,30);shape([[-84,-6],[-94,-70],[-70,-130],[0,-142],[70,-130],[94,-70],[84,-6],[0,4]],'#3aa0c9',{sh:1,in:()=>line([[-100,-76],[0,-66],[100,-76]],9,'#1d6d92')});rr(-62,-60,124,42,10,'#fff4d6',5);word('YAMAL',0,-38,36,'#1d5470');line([[-28,-132],[0,-162],[28,-132]],11,'#1d5470')},r,1+q*.5,1-q*.8);
const bagM=(x,y,r,qx,qy,no)=>at(x,y,()=>{
 for(const[a,b,s,c,k]of[[-150,-560,1.05,0,-.35],[150,-560,1.1,1,.32],[-54,-610,1.25,1,-.08],[70,-640,1.2,0,.12]])cup(a,b+40,s,CUPC[c],k);for(const[a,b,z]of[[-196,-548,58],[8,-600,66],[196,-552,54],[-96,-590,54],[110,-590,56]])if(!(no&&a==196))ball(a,b,z);
 shape([[-214,-10],[-262,-150],[-268,-330],[-218,-490],[-120,-560],[0,-540],[120,-560],[218,-490],[268,-330],[262,-150],[214,-10],[0,8]],'#3f7d5c',{sh:1,sx:-34,in:()=>{line([[-280,-180],[0,-150],[280,-180]],14,'#265a40');line([[-280,-390],[0,-366],[280,-390]],14,'#265a40');for(const[a,b]of[[-120,-270],[-150,-90],[150,-450]]){at(a,b,()=>{rr(-46,-40,92,80,8,'#6fae86',5);g.setLineDash([12,10]);g.strokeStyle='#1d3d2d';g.lineWidth=4;g.strokeRect(-37,-31,74,62);g.setLineDash([])},.15)}}});
 rr(-68,-150,262,92,14,'#f4ead0',8);word('MESSI',63,-101,80,'#265a40');
 for(const s of[-1,1])line([[s*110,-548],[s*60,-512],[0,-526]],16,'#c9a05a')},r,qx,qy);
const NE={open:1,lx:0,ly:0,lid:0};
function poseR(t){const b=Math.sin(t*4.2),hit=t-T.hit,air=cl((t-T.hit)/(T.land-T.hit)),fly=hit>0&&air<1?Math.sin(air*Math.PI):0,la=t-T.land;
 const sho=ss((t-T.hit-.02)/.12),see=ss((t-1.35)/.25),nerv=ss((t-2.7)/.3)*(1-sho);
 const p={x:836+key([[T.hit,0],[T.land,-8]],t),y:FL+30-fly*150,k:.86,lump:-1,cheek:0,sq:1+b*.006,rot:fly*.12*Math.sin(hit*16),lean:key([[0,.12],[1.35,.12],[1.6,-.28],[2.7,-.28],[3,.2],[T.hit,.3],[T.hit+.1,0]],t),dip:0,puff:1+.02*b,face:-1,near:-1,fl:[0,0],fr:[0,0],hx:-12,hy:0,hr:key([[0,.05],[1.4,.05],[1.6,-.16],[3,-.05],[T.toss,-.02]],t),turn:key([[0,-.35],[1.35,-.35],[1.55,-.9],[T.toss,-.9],[T.hit,-.6]],t),jaw:0,brow:0,angry:.6,my:0,mw:78,mh:46,mc:.75,gleam:t>.25&&t<.8?(t-.25)/.55:0,sweat:nerv>.1?t:0,
  eye:{...NE,lx:-.2,ly:0,lid:.18},ar:{p:[196,-560],via:[258,-690],r:2.7,o:.05,f:1},al:{p:[-236,-468],via:[-262,-640],r:1.75,o:.75,f:1},backArm:0};
 p.eye.lx=key([[0,-.3],[1.35,-.3],[1.5,-.8]],t);p.eye.ly=key([[0,0],[1.35,0],[1.5,.55],[2.35,.5],[2.75,-.35],[T.toss,.2],[T.hit-.12,-.7],[T.hit,0]],t);
 p.mw=L(L(78,58,see),40,nerv);p.mc=L(L(.75,.55,see),-.35,nerv);p.mh=L(L(46,30,see),16,nerv);p.angry=L(.6,-.7,nerv);p.brow=nerv*.8;p.eye.lid=L(.18,0,nerv);p.eye.open=1+nerv*.2;
 if(t<T.wind){const pat=Math.max(0,Math.sin(t*9))*(t<1.2?1:0);p.al.p[1]-=pat*26}
 // hands leave the bag when worry starts
 p.al.p=[L(p.al.p[0],-96,nerv),L(p.al.p[1],-690,nerv)];p.al.len=L(.46,.27,nerv);p.al.via=[L(-262,-300,nerv),L(-640,-590,nerv)];p.al.r=L(1.75,-.9,nerv);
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
function poseY(V){const lo=ss((V-1.85)/.2),fl=V-A.slam,wk=Math.sin(V*8),p=P0({x:836,y:FL+30,k:.76,sq:1+.012*wk,lean:-.15,puff:1,face:-1,near:-1,hr:.05*Math.sin(V*5),turn:-.45,mw:64,mh:44,mc:.8,brow:.2,angry:.1,gleam:cl((V-1.05)/.55)*(V<1.6?1:0),eye:{open:1,lx:-.3,ly:.2,lid:.1}});
 const up=ss((V-A.drop+.05)/.2);p.al={p:[L(-330,-250,up),L(-640,-700,up)],via:[L(-230,-300,up),L(-620,-590,up)],r:L(2.4,-1.9,up),o:L(.05,.9,up),f:1,len:L(.46,.3,up)};p.ar={p:[176,-470],via:[252,-600],r:2.6,o:.05,f:1};
 if(V<A.drop)p.eye.ly=.6;p.al.p[1]+=up*(1-lo)*26*Math.sin(V*16);
 if(lo>0){p.turn=L(-.45,-.5,lo);p.hr=-.12*lo;p.eye={open:1+.5*lo,lx:-.5,ly:-.85*lo,lid:0};p.mw=L(64,34,lo);p.mh=L(44,30,lo);p.mc=L(.8,-.3,lo);p.angry=-.8*lo;p.brow=1.6*lo;p.sweat=V;p.al={p:[L(-250,-210,lo),-700],via:[-290,-590],r:-1.6,o:1,f:1,len:.3};p.dip=26*ss((V-2.45)/.2);p.sq=1-.1*ss((V-2.45)/.2)}
 if(fl>0){p.x+=-fl*330;p.y-=fl*3300;p.rot=-fl*2.6;p.sq=1.12;p.jaw=90;p.al={p:[-300,-900],via:[-270,-760],r:-2,o:1,f:-1};p.ar={p:[300,-900],via:[270,-760],r:-1,o:1};p.fl=[-90,-60];p.fr=[90,-60]}
 return p}
function poseK(V){const u=cl((V-A.kane)/(A.kin-A.kane)),mv=u>0&&u<1,ph=V*11,kiss=ss((V-A.kiss)/.18)*(1-ss((V-A.kiss-.5)/.18)),wind=ss((V-A.toss+.3)/.2),th=ss((V-A.toss)/.12),st=mv?1:0,scare=ss((V-A.fall)/.12),bk=ss((V-A.drop2-.15)/.2),got=ss((V-A.catch)/.15),see=ss((V-A.back)/.15);
 const p=P0({x:L(1330,548,1-(1-u)**1.7),y:FL+262,k:.76,sq:1+.01*Math.sin(V*5)+(got?.05*Math.exp(-(V-A.catch)*6)*Math.sin((V-A.catch)*26):0),lean:mv?-.5:0,dip:mv?8+8*Math.sin(ph*2):0,face:-1,near:1,fl:[st*Math.cos(ph)*56,-st*Math.max(0,Math.sin(ph))*44],fr:[-st*Math.cos(ph)*56,-st*Math.max(0,-Math.sin(ph))*44],turn:mv?-.7:0,mw:58,mh:34,mc:.8,brow:.7,eye:{open:1.05,lx:mv?-.5:0,ly:0,lid:.05}});
 p.al={p:[-236,-420+(mv?16*Math.sin(ph*2):0)],via:[-226,-600],r:1.6,o:0,f:1};
 const H=[[196,-800],[120,-846],[236,-660],[250,-1040]];let h=[L(H[0][0],H[1][0],kiss),L(H[0][1],H[1][1],kiss)];h=[L(h[0],H[2][0],wind),L(h[1],H[2][1],wind)];h=[L(h[0],H[3][0],th),L(h[1],H[3][1],th)];const rest=ss((V-A.toss-.45)/.3);h=[L(h[0],216,rest),L(h[1],-440,rest)];
 p.ar={p:h,via:[L(270,236,rest),L(L(-600,-820,th*(1-rest)),-610,rest)],r:L(-1.2,1.5,rest),o:L(.1,.7,th),f:1,len:rest>.5?.46:.32};
 if(kiss>0){p.turn=.5*kiss;p.mw=L(58,24,kiss);p.mh=L(34,0,kiss);p.mc=L(.8,-.2,kiss);p.eye.open=L(1.05,.06,kiss)}
 if(V>A.toss){p.eye.lid=.25;p.mh=26}
 if(V>A.tink+.15){const q=ss((V-A.tink-.15)/.15);p.eye={open:1+.35*q,lx:.7*Math.sin((V-A.tink)*7)*(1-scare),ly:-.2,lid:0};p.mw=L(58,34,q);p.mh=L(26,0,q);p.mc=L(.8,-.1,q);p.brow=1}
 if(scare){p.eye={open:1.5,lx:0,ly:-.1,lid:0};p.mw=44;p.mh=26;p.mc=-.4;p.brow=1.8;p.angry=-.8;p.sweat=V;p.sq*=1-.05*Math.exp(-(V-A.fall)*5)*Math.sin((V-A.fall)*40);if(bk){p.turn=-.75*bk*(1-see);p.eye.lx=-.8*bk*(1-see);p.eye.ly=.7*bk*(1-see)}}
 if(see){p.eye.ly=-.9*see*(1-got);p.ar={p:[L(216,150,see),L(-440,-760,see)],via:[270,-600],r:L(1.5,-1.4,see),o:1,f:1,len:.32};p.al={p:[L(-236,-150,see),L(-420,-760,see)],via:[-270,-600],r:L(1.6,-1.7,see),o:1,f:-1,len:.32};p.mc=.3;p.sweat=0}
 if(got){const s=Math.sin(V*6);p.ar={p:[L(150,66,got),L(-760,-590,got)],via:[250,-560],r:L(-1.4,-2.6,got),o:.7,f:1,len:.34};p.al={p:[L(-150,-66,got),L(-760,-560,got)],via:[-250,-540],r:L(-1.7,-.5,got),o:.7,f:-1,len:.34};p.mw=64;p.mh=48;p.mc=.95;p.eye={open:.5,lx:0,ly:.2,lid:0};p.brow=1.2;p.angry=-.9;p.tear=V;p.hr=.09*s;p.lean=.12*s;p.puff=1.02}
 return p}
const HX=540,HY=FL+66,HA=505,HB=134;
function hole(V){const u=back((V-A.fall)/.16);g.save();const P=(k,o=0)=>{g.beginPath();for(let i=0;i<30;i++){const a=i/30*Math.PI*2,r=(i&1?1:.93+.05*hsh(i))*k;g.lineTo(HX+Math.cos(a)*HA*r,HY+o+Math.sin(a)*HB*r)}g.closePath()};P(u*1.05);g.fillStyle='#6d548c';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke();P(u);g.save();g.clip();g.fillStyle='#120a20';g.fillRect(0,HY-300,W,600);const G=g.createLinearGradient(0,HY-HB,0,HY+20);G.addColorStop(0,'#5b4478');G.addColorStop(1,'rgba(18,10,32,0)');g.fillStyle=G;g.fillRect(0,HY-HB*1.1,W,HB);g.restore();g.restore()}
const drop=(V,t0)=>V>t0?(V-t0)**2*3400:0;
function film(V){const t=V-O,hit=t-T.hit,sl=V-A.slam,fa=V-A.fall,j=(hit>0?Math.exp(-hit*4.5):0)+(sl>0?.8*Math.exp(-sl*5.5):0)+(fa>0?.8*Math.exp(-fa*3.5):0)+(V>A.tink+.25&&fa<0?.1:0);
 const o=O,z=key([[0,1.3],[.6,1.24],[1.05,1.5],[1.6,1.5],[1.95,1.0],[o-.05,1.0],[o+.3,1.32],[o+.75,1.32],[o+1.25,1.0],[o+2.5,1.0],[o+2.95,1.06],[o+T.hit,1.04],[o+T.land,1.0],[o+4.75,1],[o+5.3,1.1],[o+T.shrug-.1,1.13],[A.kane-.2,1.09],[A.kane+.5,1.0],[A.kiss,1.02],[A.toss,1.0],[A.fall,1.03],[A.catch-.2,1.0],[A.catch+.5,1.08],[TOTAL,1.13]],V);
 const fx=key([[0,640],[.6,660],[1.05,730],[1.6,730],[1.95,540],[o-.05,540],[o+.3,690],[o+.75,690],[o+1.25,540],[TOTAL,540]],V),fy=key([[0,1090],[.6,1080],[1.05,1000],[1.6,1000],[1.95,960],[o-.05,960],[o+.3,860],[o+.75,860],[o+1.25,960],[o+2.5,960],[o+2.95,985],[o+T.land,960],[o+4.75,960],[o+5.3,935],[A.kane-.2,940],[A.kane+.5,960],[A.catch-.2,960],[A.catch+.5,970],[TOTAL,960]],V);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#313e6d';g.fillRect(0,0,W,H);
 g.translate(W/2+Math.sin(V*95)*34*j,H/2+Math.cos(V*83)*44*j);g.scale(z,z);g.translate(-fx,-fy);g.drawImage(BG,-210,-90,1500,2100);life(V%9);
 let s='---',c='#5dff9a';if(V>A.ok)s='OK';if(sl>.12){s='HEAVY!';c=Math.sin(V*16)>-.5||sl>1.2?'#ffb02e':'#7a4a10'}if(V>A.catch){s='BEST BAG';c='#5dff9a'}else if(hit>.05){s=hit<.55?String(Math.floor(100+hit*hit*30000*(.9+.1*hsh(Math.floor(V*30))))):'ERROR';c=hit<.55?'#ffd84a':Math.sin(V*18)>-.3?'#ff4a5c':'#7a1c2c'}
 const sw=fa>.1?.2+.13*Math.exp(-(fa-.1)*1.2)*Math.sin((fa-.1)*7)-.2*Math.exp(-(fa-.1)*9):0;sign(s,c,j*20*Math.sin(V*120),sw,V>A.catch?'KANE':hit>.05?'MESSI':sl>.12?'RONALDO':'YAMAL');
 const shd=(x,y,a,o)=>{g.fillStyle=`rgba(50,20,70,${o})`;g.beginPath();g.ellipse(x,y,a,a*.13,0,0,7);g.fill()};
 if(hit>0&&fa<0){const u=ss(hit/.12),gr=1+.35*ss((V-A.tink-.2)/.7);g.strokeStyle='#4b3565';g.lineCap='round';for(let i=0;i<11;i++){const a=Math.PI*(i/10),r=(300+190*hsh(i))*u*gr;g.lineWidth=11-4*hsh(i,2);g.beginPath();g.moveTo(SX+Math.cos(a)*150,FL+22+Math.sin(a)*24);g.lineTo(SX+Math.cos(a+.07)*r*.7,FL+22+Math.sin(a+.07)*r*.24);g.lineTo(SX+Math.cos(a-.05)*r,FL+22+Math.sin(a-.05)*r*.36);g.stroke()}}
 if(fa>0){hole(V);g.save();g.beginPath();g.moveTo(-400,-2000);g.lineTo(1500,-2000);g.lineTo(1500,HY);g.lineTo(HX+HA,HY);g.ellipse(HX,HY,HA*.97,HB*.97,0,0,Math.PI);g.lineTo(-400,HY);g.closePath();g.clip()}
 // Yamal's turn
 if(sl<1.1){const Y=poseY(V);if(sl<0)shd(Y.x,Y.y+16,120,.32);if(V>A.shade&&sl<0){const u=cl((V-A.shade)/(A.slam-A.shade));shd(SX,FL+30,120+300*u,.22+.3*u)}}
 const R=poseR(t),M=poseM(t),B=bigBag(t);
 // Ronaldo strolls in to his own bag
 if(V>A.cr&&t<0){const u=cl((V-A.cr)/(O-A.cr-.12)),ph=V*12,q=u<1?1:0,a=ss((u-.72)/.28);R.x=L(1330,836,1-(1-u)**1.6);R.fl=[q*Math.cos(ph)*70,-q*Math.max(0,Math.sin(ph))*60];R.fr=[-q*Math.cos(ph)*70,-q*Math.max(0,-Math.sin(ph))*60];R.dip=q*(10+9*Math.sin(ph*2));R.al={p:[L(-190+q*70*Math.sin(ph),-236,a),L(-420,-468,a)],via:[L(-220,-262,a),-640],r:1.6,o:L(.1,.75,a),f:1};R.turn=-.6;R.gleam=0}
 // after the gulp they notice someone
 if(V>A.kane+.2&&V<A.fall){const u=ss((V-A.kane-.2)/.2),k=poseK(V),nx=(x)=>cl((k.x-x)/420,-1,1);R.sweat=0;const tk=V>A.toss&&V<A.tink+.1,ly=V>A.toss+.1?(tk?-.8:-.2):.6;for(const[q,l]of[[R,0],[M,.42]]){q.eye={open:l?1:1.2,lx:L(q.eye.lx,nx(q.x),u),ly:L(q.eye.ly,ly,u),lid:l*(V>A.tink?.2:1)};q.turn=L(q.turn,nx(q.x)*.7,u)}R.brow=.6;if(V>A.tink+.25){R.brow=1.6;R.mw=40;R.mh=22;M.brow=1.2;M.eye.open=1.3;M.eye.lid=0;M.mc=-.3}}
 // they hang in the air for a moment, look at us, and go
 if(fa>0){const y=drop(V,A.drop2),h=V>A.drop2?1:0;for(const q of[R,M]){q.y+=y;q.eye={open:1.5,lx:0,ly:h?-.6:0,lid:0};q.turn=0;q.brow=1.8;q.sweat=V;q.jaw=h?110:0;q.fl=[-16*Math.sin(V*38),-20*Math.max(0,Math.sin(V*38))];q.fr=[16*Math.sin(V*38),-20*Math.max(0,-Math.sin(V*38))];q.mh=h?30:0;q.mw=36;q.mc=-.4;q.sq=h?1.15:1}
  const w=20*Math.sin(V*40);if(h){R.al={p:[-240,-1000+w],via:[-270,-840],r:-1.8,o:1,f:-1};R.ar={p:[240,-1000-w],via:[270,-840],r:-1.3,o:1};M.al={p:[-190,-470+w],via:[-190,-330],r:-1.9,o:1,f:-1};M.ar={p:[190,-470-w],via:[190,-330],r:-1.2,o:1}}}
 const by=drop(V,A.fall);
 if(!(fa>0)&&V<A.fall){shd(SX,FL+26,310,.3);if(V>A.cr)shd(R.x,FL+46,150,.32);if(t<T.toss)shd(B[0],B[1]+8,290,.32);shd(M.x,M.y+18,130,.32)}
 if(by<900){const ps=[[sl,.1],[hit,.12]].reduce((q,[u,a])=>u>0?q+a-a*Math.exp(-u*5)*Math.cos(u*20):q,0);at(0,by,()=>scale_(Math.min(1,ps*2)),fa>0?.02*Math.sin(fa*20):0)}
 // small bag drops, then the red one flattens it
 if(sl<0){const Y=poseY(V),u=cl((V-A.drop)/(A.plop-A.drop)),q=V>A.plop?Math.exp(-(V-A.plop)*9)*Math.cos((V-A.plop)*30):0;poseY;const hx=836-330*.76,hy=FL+30-640*.76+150;if(V<A.plop)bagY(L(hx,SX,u),L(hy,PY-6,u*u),0,0);else bagY(SX,PY-6,.02*Math.sin(V*8),.25*q);ronaldo(Y,V,YM)}
 else if(sl<1){const Y=poseY(V);bagY(SX-150-sl*760,PY-60-sl*2300+sl*sl*1500,-sl*9,0);ronaldo(Y,V,YM)}
 if(V>A.slam-.16&&hit<1.1){if(sl<0)bagR(SX,L(-420,PY-6,1+sl/.16),0,-.2);else if(hit<0)bagR(SX,PY-6,.012*Math.sin(V*9)*(t<1.2&&t>0?1:0),.42*Math.exp(-sl*7)*Math.cos(sl*26));else bagR(SX+140+hit*1000,PY-160-hit*1700+hit*hit*2100,hit*8,0)}
 const front=hit>.3,off=t>T.hop;if(!front&&V>A.cr)ronaldo(R,V);if(t>=T.toss&&by<1700){const w=V>A.tink?.012*Math.sin(V*30)*ss((V-A.tink-.2)/.4):0;bagM(B[0],B[1]+by,B[2]+w+(fa>0?fa*.25:0),B[3],B[4],off);if(V>A.tink)cup(SX+20,PY+24-748+by,.55,GOLD,.1+w)}
 if(front&&R.y<3200)ronaldo(R,V);
 if(off&&t<T.snap){const u=(t-T.hop)/(T.snap-T.hop);ball(L(SX+196,R.x-14,u),L(PY+24-552,R.y-655,u)-4*250*u*(1-u),54*(1-.12*u))}
 if(t<T.toss&&t>0){bagM(...B);if(t<T.wind+.2){const a=[M.x-170,M.y-222];tube([[B[0]+150,B[1]-430],[L(B[0]+150,a[0],.5),L(B[1]-430,a[1],.5)+(t<T.stop?0:26)],a],14,'#c9a05a')}}
 if(t>T.drag&&M.y<3200)messi(M,V);if(fa>0)g.restore();
 for(const[u,k]of[[hit,1],[sl,.8],[fa,1.25]])if(u>0&&u<.8)for(let i=0;i<16;i++){const a=Math.PI*(i/15),r=(200+520*ss(u/.55))*(.8+.4*hsh(i)),q=74*k*(1-u/.8)*(.6+.6*hsh(i,4));ell(SX+Math.cos(a)*r,FL+30-Math.sin(a)*r*.22-u*60*hsh(i,5),q,q*.85,'#f3ebfa',5)}
 if(fa>.4)for(let i=0;i<7;i++){const u=(V*.55+i/7)%1;g.globalAlpha=(1-u)*.6;ell(HX-330+i*110,HY-u*230,34+40*u,30+34*u,'#cdbfe0',0);g.globalAlpha=1}
 // Kane, his cup, and four more in the pouch: five in all
 if(V>A.kane){const K=poseK(V),X=p=>[K.x+p[0]*K.k,K.y+p[1]*K.k];shd(K.x,K.y+16,130,.34);const b=X(K.al.p),keep=V<A.back;
  const pouch=(x,y)=>at(x,y,()=>{for(const[a,c]of[[-50,0],[-17,1],[17,0],[50,1]])cup(a,6,.42,CUPC[c],a*.005);shape([[-74,0],[-84,60],[-60,112],[0,120],[60,112],[84,60],[74,0],[0,8]],'#f2f2f7',{sh:1,in:()=>line([[-90,28],[90,28]],10,'#d8283c')});word('KANE',0,72,50,'#d8283c')});
  if(keep)line([[b[0]-50,b[1]+44],[b[0],b[1]+4],[b[0]+50,b[1]+44]],10);
  ronaldo(K,V,KN);if(keep)pouch(b[0],b[1]+46);else pouch(K.x-250,K.y-104);
  const h=X(K.ar.p);if(V<A.toss+.06)cup(h[0]+4,h[1]+6,.62,GOLD,.1),hand(h[0],h[1],K.ar.r,.05,KN.S,.8,1);
  else if(V<A.tink){const u=(V-A.toss-.06)/(A.tink-A.toss-.06),a=X([250,-1040]);cup(L(a[0],SX+20,u),L(a[1],PY+24-748,u)-4*230*u*(1-u),.6,GOLD,-u*12.466)}
  else if(V>A.back&&V<A.catch){const u=(V-A.back)/(A.catch-A.back),e=X([0,-700]);cup(L(620,e[0],u),L(HY+60,e[1],u)-4*560*u*(1-u),.7,GOLD,u*12.566)}
  else if(V>=A.catch){const e=X([0,-520]);cup(e[0]+K.lean*50,e[1],.95,GOLD,K.hr*1.5);for(const q of[K.al,K.ar]){const a=X(q.p);hand(a[0],a[1],q.r,q.o,KN.S,.8,q.f)}
   for(let i=0;i<4;i++){const u=((V-A.catch)*.7+i/4)%1,x=K.x+(i&1?1:-1)*(190+50*hsh(i)),y=K.y-560-u*260;at(x,y,()=>shape([[0,-14],[18,-32],[38,-20],[34,8],[0,40],[-34,8],[-38,-20],[-18,-32]],'#ff5a78',{w:5}),.2*Math.sin(V*4+i),Math.sin(u*Math.PI)*1.0+.01)}}}
 lens(V);
 if(t>T.drag&&t<T.stop+.1)for(let i=0;i<5;i++){const u=(V*2.2+i/5)%1;g.globalAlpha=1-u;ell(B[0]-200-u*90,B[1]-20-u*60,20+34*u,18+28*u,'#f3ebfa',4);g.globalAlpha=1}}
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,O,A,T:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v+O]))});
const fast=V=>(V-O>T.toss-.03&&V-O<T.hit-.01)||(V-O>T.hop&&V-O<T.snap)||(V>A.slam-.17&&V<A.slam-.01)||(V>A.toss&&V<A.tink-.02);
window.draw=V=>{const n=fast(V)?7:1;for(let k=0;k<n;k++){g=MG;g.save();film(V+k*.5/60/n);g.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;g=AX;g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(30,10,60,0)');v.addColorStop(1,'rgba(30,10,60,.38)');g.fillStyle=v;g.fillRect(0,0,W,H);if(V>A.ask){const u=back((V-A.ask)/.25);at(540,560,()=>{word('WHOSE BAG IS',0,-62,118,'#fff',26);word('THE HEAVIEST?',0,66,132,GOLD,28)},-.03,Math.max(.01,u))}word('@Velox90',540,1850,36,'rgba(255,255,255,.85)',7);return AC.toDataURL('image/jpeg',.94)};
// four faces, calm and laughing, for checking likeness
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#8fcfe6';g.fillRect(0,0,W,H);[[rHead,CR],[mHead,{S:'#f3bd94',Sd:'#c47b55'}],[yHead,YM],[kHead,KN]].forEach(([h,c],i)=>[0,1].forEach(q=>{const p=P0({turn:q?-.45:.3,mw:q?66:40,mh:q?44:0,mc:q?.75:.35,angry:h==rHead?.5:0,eye:{open:1,lx:q?-.2:.1,ly:0,lid:h==mHead?.4:.15}});at(q?800:280,400+i*470,()=>h(p,c.S,c.Sd),0,1.12)}));return cv.toDataURL('image/jpeg',.94)};
