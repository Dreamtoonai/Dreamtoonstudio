// The boy who owns the ball: every goal against him gets a new rule. All four faces stay in the frame.
const T={k1:.7,in1:1.12,back1:1.35,no1:2.0,give2:3.2,k2:4.3,in2:4.85,back2:5.05,rule:5.75,sq:6.25,sqe:6.9,give3:7.2,k3:8.95,in3:9.6,down:9.8,red:10.7,mine:11.4,walk:12.0,gone:13.5,night:15.3,nk:16.0,nin:16.45,quiet:17.4,roll:18.0,day:19.7,ok:19.95,yay:21.15,k4:22.2,in4:22.65,no4:24.35,card:25.3};const TOTAL=27.8;
const GB=1170,BAR=452,RX=550,RY=1205,RK=.62,HX=212,HY=1610,HK=.78,YX=872,YY=1620,YK=.77,MX=545,MY=1745,MK=.98;
const on=(V,a,b,f=.15)=>ss((V-a)/f)*(1-ss((V-b)/f)),hit=(V,t,k=6,w=26)=>V>t?Math.exp(-(V-t)*k)*Math.cos((V-t)*w):0,near=(V,t,a,b)=>V>t-a&&V<t+b;
const isN=V=>V>=T.night&&V<T.day;
const mix=(a,b,u)=>'#'+[1,3,5].map(i=>Math.round(L(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),u)).toString(16).padStart(2,'0')).join('');
const football=(x,y,r,a=0)=>at(x,y,()=>{ell(0,0,r,r,'#ffffff');g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();g.fillStyle='#262a3c';for(let i=0;i<6;i++){const q=i*1.2566,R=i<5?r*.95:0;g.beginPath();for(let j=0;j<5;j++){const b=q+j*1.2566+(i<5?.63:0);g.lineTo(Math.cos(q)*R+Math.cos(b)*r*.34,Math.sin(q)*R+Math.sin(b)*r*.34)}g.fill();if(i<5){g.strokeStyle='#262a3c';g.lineWidth=r*.07;g.beginPath();g.moveTo(Math.cos(q)*r*.3,Math.sin(q)*r*.3);g.lineTo(Math.cos(q)*r*.7,Math.sin(q)*r*.7);g.stroke()}}g.fillStyle='rgba(60,30,110,.16)';g.beginPath();g.arc(r*.3,r*.3,r*1.02,0,7);g.arc(-r*.12,-r*.12,r*.98,0,7,true);g.fill();g.restore()},a);
// a neighbourhood pitch: houses, washing, fence, worn grass
const mkBG=night=>{const c=document.createElement('canvas');c.width=1080*2;c.height=1920*2;const m=g;g=c.getContext('2d');g.scale(1.6,1.6);g.translate(135,240);
 let G=g.createLinearGradient(0,-240,0,800);G.addColorStop(0,night?'#0e1538':'#4db4ee');G.addColorStop(1,night?'#38407e':'#d3f1fb');g.fillStyle=G;g.fillRect(-300,-300,1700,1400);
 if(night){for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,'+(.3+.6*hsh(i,2))+')';g.beginPath();g.arc(-130+1340*hsh(i),-220+560*hsh(i,5),2+3*hsh(i,7),0,7);g.fill()}ell(850,130,72,72,'#fff3c4',0);ell(820,112,64,64,'#141b44',0)}
 else{ell(880,90,74,74,'#ffe066',0);for(const[x,y,s]of[[160,120,1],[640,40,.7],[1010,260,.8]])for(const[a,b,r]of[[-70,0,44],[-20,-24,58],[44,-6,48],[90,10,32]]){g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.arc(x+a*s,y+b*s,r*s,0,7);g.fill()}}
 const N=(d,n)=>night?n:d;
 [[-140,430,250,'#f2a65e','#3d3560'],[130,360,240,'#f6d98a','#46406e'],[390,470,230,'#e88b7d','#3b3260'],[640,340,260,'#9fd3c0','#3c4a74'],[920,440,300,'#f4bd6a','#443a66']].forEach(([x,y,w,d,n],i)=>{g.fillStyle=N(d,n);g.fillRect(x,y,w,700);g.fillStyle=N(['#b9503f','#8a5a3c','#7a4660','#c25b3e','#96503a'][i],'#262449');g.beginPath();g.moveTo(x-24,y);g.lineTo(x+w*.5,y-110);g.lineTo(x+w+24,y);g.fill();for(let r=0;r<4;r++)for(const q of[.18,.6]){const lit=night&&hsh(i*7+r,q*10)>.62;g.fillStyle=night?(lit?'#ffd76a':'#252a52'):'#eafaff';g.fillRect(x+w*q,y+46+r*120,w*.22,66);g.strokeStyle=N('rgba(70,40,40,.45)','rgba(10,10,40,.6)');g.lineWidth=6;g.strokeRect(x+w*q,y+46+r*120,w*.22,66)}});
 // hedge and fence
 g.fillStyle=N('#3f9a50','#1c3a4c');for(let i=0;i<18;i++){g.beginPath();g.arc(-150+i*82,960+14*hsh(i),66+16*hsh(i,3),0,7);g.fill()}g.fillRect(-300,960,1700,120);
 for(let i=0;i<24;i++){const x=-140+i*60;g.fillStyle=N('#c98d55','#40406c');g.beginPath();g.moveTo(x,1100);g.lineTo(x,940);g.lineTo(x+22,914);g.lineTo(x+44,940);g.lineTo(x+44,1100);g.fill();g.strokeStyle=N('rgba(90,45,20,.5)','rgba(12,12,40,.6)');g.lineWidth=4;g.stroke()}
 g.fillStyle=N('#a86f3d','#34345e');g.fillRect(-300,985,1700,22);
 G=g.createLinearGradient(0,1090,0,1950);G.addColorStop(0,N('#58b04b','#1d4a52'));G.addColorStop(1,N('#8bd45a','#2b6a58'));g.fillStyle=G;g.fillRect(-300,1090,1700,1200);
 for(const[x,y,a]of[[560,1230,250],[540,1700,330],[180,1590,170],[900,1600,180]]){g.fillStyle=N('rgba(196,150,86,.38)','rgba(90,90,90,.25)');g.beginPath();g.ellipse(x,y,a,a*.17,0,0,7);g.fill()}
 for(let i=0;i<70;i++){const x=-130+1340*hsh(i,11),y=1120+780*hsh(i,12);line([[x-8,y-16],[x,y],[x+6,y-19]],5,N('rgba(40,120,50,.45)','rgba(10,50,60,.6)'))}
 g=m;return c};
const BGD=mkBG(0),BGN=mkBG(1);
const MS={};
// goal: gw = half width, moves with its owner when he goes home
const gW=V=>isN(V)?150:V>=T.day?335:key([[T.sq,335],[T.sq+.2,300],[T.sq+.35,300],[T.sqe,150,back]],V);
const gXY=V=>{if(isN(V))return[700,0,0];if(V>=T.day)return[RX,0,0];const u=cl((V-T.walk-.15)/(T.gone-T.walk));return[RX+950*u*u*(.6+.4*u)+ (u>0?0:0),u>0&&u<1?-14*Math.abs(Math.sin(V*11)):0,u>0?.10*Math.sin(V*11):0]};
function goal(V){const w=gW(V),[x,dy,r]=gXY(V);if(x>1500)return;const sh=[T.in1,T.in2,T.in3,T.nin,T.in4].reduce((a,t)=>a+hit(V,t,4,28),0)*26;
 at(x,GB+dy,()=>{const h=GB-BAR;g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;const n=16;for(let i=1;i<n;i++){const q=-w+2*w*i/n;g.beginPath();g.moveTo(q,-h);g.quadraticCurveTo(q+sh*.4,-h*.5+sh,q*.93,-46);g.stroke()}for(let j=1;j<15;j++){g.beginPath();g.moveTo(-w,-h+j*46);g.quadraticCurveTo(0,-h+j*46+14+sh,w,-h+j*46);g.stroke()}
  tube([[-w,0],[-w,-h*.5],[-w,-h]],28,'#fff',{cap:'butt'});tube([[w,0],[w,-h*.5],[w,-h]],28,'#fff',{cap:'butt'});tube([[-w-14,-h],[0,-h],[w+14,-h]],28,'#fff',{cap:'butt'});line([[-w-6,-h+8],[0,-h+8],[w+6,-h+8]],6,'rgba(90,90,150,.3)')},r)}
const gait=(p,V,f=11,a=60)=>{const s=Math.sin(V*f),c=Math.cos(V*f);p.fl=[a*s,-46*Math.max(0,c)];p.fr=[-a*s,-46*Math.max(0,-c)];p.y-=9*Math.abs(c)};
const blink=(p,V,l)=>{if(l.some(q=>V>q&&V<q+.12))p.eye.open=.05};
// --- the owner
function poseR(V){const p=P0({x:RX,y:RY,k:RK,sq:1+.008*Math.sin(V*4),turn:0,mw:46,mh:0,mc:.2,angry:.4,dip:26,fl:[-34,0],fr:[34,0],eye:{open:1,lx:0,ly:.35,lid:.05}});p.red=0;
 p.al={p:[-262,-610],via:[-250,-540],r:-2.2,o:1,f:-1};p.ar={p:[262,-610],via:[250,-540],r:-.95,o:1,f:1};
 if(isN(V)){p.x=360;p.y=1590;p.k=.88;p.dip=0;p.fl=p.fr=[0,0];p.turn=.4;p.angry=0;p.eye={open:1,lx:.6,ly:-.1,lid:.1};p.al={p:[-226,-446],r:1.7,o:.4};p.ar={p:[226,-446],r:1.45,o:.4};
  const f=key([[T.nk-.4,0],[T.nk-.12,1],[T.nk+.06,-1],[T.nk+.5,0]],V);p.fr=f>0?[-70*f,-60*f]:[150*-f,-110*-f];p.lean=-.12*f;
  const u=on(V,T.nin+.02,T.quiet,.13);if(u){p.y-=80*Math.abs(Math.sin((V-T.nin)*8))*(1-cl((V-T.nin)/1.0));p.al={p:[L(-226,-250,u),L(-446,-1010,u)],via:[-300,-760],r:-1.8,o:.2,f:-1};p.ar={p:[L(226,250,u),L(-446,-1010,u)],via:[300,-760],r:-1.3,o:.2,f:1};p.turn=0;p.mw=74;p.mh=44*u;p.mc=.8;p.eye={open:1.1,lx:0,ly:0,lid:0};p.brow=.8}
  if(V>T.quiet){const q=ss((V-T.quiet)/.5),d=ss((V-T.roll-.4)/.4);p.turn=.75*Math.sin((V-T.quiet)*4.2)*(1-ss((V-T.roll-.2)/.3));p.eye={open:1,lx:p.turn,ly:.7*d,lid:.3*d};p.brow=1.1;p.angry=-.9*q;p.mw=40;p.mh=0;p.mc=-.55*q;p.hr=.09*d;p.dip=18*d;p.puff=1-.06*d;p.hy=-16*d}
  blink(p,V,[17.9,19.0]);return p}
 // ready for each shot
 const shot=(k,i,lx,ly)=>{if(V>k-.7&&V<i+.02){p.dip=40;p.x+=16*Math.sin(V*9);p.eye={open:1.05,lx:lx,ly:.45,lid:0};p.angry=.7}if(V>k&&V<i+.25){p.lean=lx*.35;p.eye={open:1.4,lx,ly,lid:0};p.mh=20;p.mc=-.3}};
 shot(T.k1,T.in1,-.8,-.4);shot(T.k2,T.in2,.8,-.5);
 // beaten: slow look over the shoulder, then at us
 const beat=(a,b)=>{if(V>a&&V<b){const u=(V-a)/(b-a);p.dip=0;p.turn=u<.5?.8:0;p.eye={open:u<.5?1.3:1,lx:u<.5?1:0,ly:0,lid:u<.5?0:.25};p.mw=36;p.mh=0;p.mc=-.4;p.angry=0;p.brow=u<.5?1.3:0;p.al={p:[-205,-440],r:1.7,o:.5};p.ar={p:[205,-440],r:1.5,o:.5}}};
 beat(T.back1,T.no1);beat(T.back2,T.rule);
 // NO GOAL: arms crossing over and over
 const no=(a,b,k)=>{const u=on(V,a,b,.1);if(u){const w=Math.sin((V-a)*17);p.dip=0;p.lean=0;p.turn=.25*Math.sin((V-a)*17);p.angry=1.2;p.brow=-.3;p.mw=62;p.mh=26;p.mc=-.5;p.jaw=(34+22*Math.sin((V-a)*24))*k;p.eye={open:1.05,lx:0,ly:.1,lid:0};p.al={p:[-150+130*w,-560],via:[-262,-580],r:-1.3,o:1,f:-1};p.ar={p:[150-130*w,-540],via:[262,-560],r:-1.8,o:1,f:1};p.sq+=.02*w;p.red=.35*k*u}};
 no(T.no1,T.give2-.1,1);
 // hands the ball back, sulking
 for(const[t,s]of[[T.give2,1],[T.give3,.1]])if(near(V,t,.1,.6)){p.dip=0;p.eye={open:1,lx:s*.7,ly:.7,lid:.2};const f=on(V,t-.05,t+.15,.1);if(s>.5)p.fr=[70*f,-40*f];else p.fr=[40*f,-20*f]}
 if(V>T.give2+.5&&V<T.k2-.6)p.mc=.4;
 // NEW RULE: a finger, then both posts pulled in
 {const u=on(V,T.rule,T.sq-.05,.1);if(u){p.dip=0;p.turn=0;p.ar={p:[L(205,190,u),L(-440,-1010,u)],via:[290,-740],r:-1.57,o:0,f:1};p.al={p:[-120,-500],via:[-262,-560],r:.3,o:.5,f:1};p.mw=52;p.mh=22;p.mc=.5;p.angry=.6;p.jaw=26+18*Math.sin(V*22);p.eye={open:1.1,lx:0,ly:0,lid:0}}
  if(V>T.sq-.05&&V<T.give3+.05){const w=(gW(V)-10)/RK,s=Math.min(330,w);p.dip=20;p.al={p:[-s,-610],via:[-270,-560],r:3.1,o:.7,f:-1};p.ar={p:[s,-610],via:[270,-560],r:0,o:.7,f:1};p.eye={open:V<T.sqe?.35:1,lx:0,ly:0,lid:0};p.angry=V<T.sqe?1.2:.5;p.mw=56;p.mh=V<T.sqe?16:22;p.mc=V<T.sqe?-.2:.8;p.sweat=V<T.sqe?V:0;p.sq+=.02*Math.sin(V*50)*(V<T.sqe)}
  if(V>=T.give3+.05&&V<T.k3+.2){p.dip=10;p.fl=[-74,0];p.fr=[74,0];p.al={p:[-170,-560],via:[-270,-570],r:.4,o:.3,f:1};p.ar={p:[170,-560],via:[270,-570],r:2.7,o:.3,f:1};p.mw=64;p.mh=22;p.mc=.9;p.angry=.6;p.brow=.4;p.turn=.12*Math.sin(V*5);p.eye={open:.95,lx:0,ly:.35,lid:.3};p.gleam=cl((V-7.9)/.5)}}
 // through the legs
 if(V>=T.k3+.2&&V<T.red){const d=ss((V-T.k3-.25)/.2);p.dip=0;p.fl=[-96,0];p.fr=[96,0];p.hr=.05;p.eye={open:1.45,lx:0,ly:.95*d,lid:0};p.brow=1.7;p.angry=-.8;p.mw=30;p.mh=12;p.mc=-.4;p.jaw=V>T.in3?70*ss((V-T.in3)/.15):0;p.al={p:[-160,-420],via:[-262,-540],r:1.2,o:1,f:1};p.ar={p:[160,-420],via:[262,-540],r:1.9,o:1,f:1};if(V>T.down+.45){p.eye.ly=.95-1.0*ss((V-T.down-.45)/.3)}}
 if(V>=T.red&&V<T.mine){const u=ss((V-T.red)/.6);p.red=u;p.dip=0;p.x+=5*u*Math.sin(V*75);p.angry=1.6*u;p.brow=-.4*u;p.cheek=26*u;p.mw=34;p.mc=-.6;p.hy=16*u;p.eye={open:1.1,lx:0,ly:0,lid:.1};p.al={p:[-190,-400],r:1.6,o:0};p.ar={p:[190,-400],r:1.5,o:0}}
 if(V>=T.mine&&V<T.night){const u=ss((V-T.mine)/.15),w=V-T.walk;p.red=1-.4*ss((V-T.walk)/.5);p.dip=0;p.angry=1.4;p.mw=60;p.mh=24;p.mc=-.5;p.jaw=V<T.walk?46+20*Math.sin(V*24):0;p.eye={open:1.1,lx:0,ly:0,lid:0};p.al={p:[L(-190,-60,u),L(-400,-530,u)],via:[-268,-520],r:.2,o:.6,f:1};p.ar={p:[L(190,120,u),L(-400,-500,u)],via:[268,-520],r:2.9,o:.6,f:1};
  if(w>0){const x=gXY(V)[0];p.x=x-60*ss(w/.2)+(V>T.gone?900:0);gait(p,V,11,58);p.turn=.7;p.face=1;p.mh=0;p.mw=40;p.eye={open:.12,lx:0,ly:0,lid:0};p.hr=-.12;p.lean=.12;p.hy=12;p.near=-1;p.ar={p:[300,-520],via:[262,-560],r:0,o:.3,f:1}}}
 if(V>=T.day){p.dip=0;p.al={p:[-205,-440],r:1.7,o:.5};p.ar={p:[205,-440],r:1.5,o:.5};p.angry=-.5;p.brow=.6;p.mc=.5;p.mw=50;p.eye={open:1,lx:0,ly:.3,lid:.15};
  if(V<T.yay){p.al={p:[-70,-520],via:[-262,-520],r:-.3,o:.8,f:1};p.ar={p:[70,-520],via:[262,-520],r:-2.8,o:.8,f:1};p.hr=.07;p.mh=V>T.ok&&V<T.yay-.2?12+9*Math.sin(V*20):0;p.eye.ly=-.05}
  if(V>=T.yay&&V<T.k4){p.mw=70;p.mh=28;p.mc=.9;p.dip=20*Math.abs(Math.sin(V*8));p.al={p:[-262,-610],via:[-250,-540],r:-2.2,o:1,f:-1};p.ar={p:[262,-610],via:[250,-540],r:-.95,o:1,f:1}}
  if(V>=T.k4){p.mw=64;p.mh=22;p.mc=.8;p.eye={open:1.2,lx:-.4*(V<T.in4),ly:V<T.in4?-.8:0,lid:0};p.angry=0}
  // the smile stays, the eye does not agree
  if(V>=T.in4&&V<T.no4){const u=(V-T.in4)/(T.no4-T.in4);p.mc=.8-1.1*ss((u-.55)/.4);p.mh=22*(1-ss((u-.5)/.3));p.eye={open:1.05-(u>.35?.45*Math.max(0,Math.sin(V*26)):0),lx:0,ly:0,lid:0};p.red=.7*ss((u-.5)/.5);p.angry=1.3*ss((u-.5)/.4);p.cheek=20*ss((u-.6)/.3);p.x+=4*ss((u-.6)/.3)*Math.sin(V*75)}
  no(T.no4,30,1.7);if(V>T.no4)p.red=1}
 blink(p,V,[1.62,5.4,20.6]);return p}
// --- shooters
const side=(p,s)=>{p.al={p:[-224,-446],r:1.7,o:.45};p.ar={p:[224,-446],r:1.45,o:.45};p.face=s;p.near=s;p.turn=.55*s;p.eye={open:1,lx:.6*s,ly:-.15,lid:.05}};
const kick=(p,V,t,s)=>{const f=key([[t-.45,0],[t-.12,1],[t+.06,-1],[t+.5,0]],V),q=f>0?[-90*f*s,-80*f]:[170*-f*s,-150*-f];if(s>0)p.fr=q;else p.fl=q;p.lean+=-.16*f*s;if(near(V,t,.45,.1)){p.angry=.8;p.eye.ly=.6}};
const cheer=(p,V,a,b,s)=>{const u=on(V,a,b,.13);if(!u)return;p.y-=60*Math.abs(Math.sin((V-a)*8))*u;p.al={p:[L(-224,-240,u),L(-446,-990,u)],via:[-296,-750],r:-1.8,o:.15,f:-1};p.ar={p:[L(224,240,u),L(-446,-990,u)],via:[296,-750],r:-1.3,o:.15,f:1};p.mw=72;p.mh=42*u;p.mc=.85;p.brow=.8;p.angry=0;p.turn=.1*s};
const huh=(p,V,a,b,s)=>{const u=on(V,a,b,.12);if(!u)return;p.al={p:[-300,-600],via:[-262,-500],r:3.0,o:.9,f:1};p.ar={p:[300,-600],via:[262,-500],r:.1,o:.9,f:-1};p.mw=34;p.mh=20;p.mc=-.5;p.brow=1.6;p.angry=-.7;p.eye={open:1.4,lx:.7*s,ly:-.25,lid:0};p.turn=.5*s;p.jaw=34*u;p.sq+=.05*hit(V,a,7,24)};
// everybody left on an empty pitch
const alone=(p,V,s)=>{if(V<T.mine||V>=T.night)return;const a=V-T.gone;p.brow=1;p.angry=-.4;p.mc=-.25;p.mw=36;p.mh=0;if(a<0){p.eye={open:1.35,lx:s>0?.8*cl((V-T.walk)/.8)+.2:-.6+1.5*cl((V-T.walk)/1.2),ly:-.2,lid:0};p.mh=V<T.walk?16:0}else{const u=ss((a-.75)/.25);p.eye={open:1,lx:L(.8*s,0,u),ly:L(.05,.05,u),lid:.15};p.turn=L(.6*s,0,u)}};
const stare=(p,V,s)=>{if(V<T.in4+.5||V>T.no4)return;const u=ss((V-T.in4-.5)/.25);p.mh*=1-u;p.mc=L(p.mc,-.1,u);p.eye={open:1.35,lx:.8*s,ly:-.35,lid:0};p.brow=1.4;p.angry=-.5;p.lean+=.16*s*u;p.sweat=u>.5?V:0;p.mw=34};
function poseH(V){const p=P0({x:HX,y:HY,k:HK,sq:1+.008*Math.sin(V*3.1),mw:40,mc:.3,jawTop:1});side(p,1);kick(p,V,T.k1,1);cheer(p,V,T.in1+.05,T.no1-.05,1);huh(p,V,T.no1+.05,T.give2-.1,1);cheer(p,V,T.in2+.05,T.rule-.1,1);huh(p,V,T.sq,T.give3,1);if(near(V,T.in3,-.1,1.0)){p.mh=34;p.mc=.9;p.mw=66;p.turn=.2;p.hr=.06*Math.sin(V*26);p.eye.open=.4}alone(p,V,1);cheer(p,V,T.yay,T.k4-.5,1);cheer(p,V,T.in4+.03,T.in4+.5,1);stare(p,V,1);
 if(V>T.no4+.15){const u=cl((V-T.no4-.15)/.4);p.rot=-1.35*u*u;p.x+=60*u;p.eye={open:.06,lx:0,ly:0,lid:0};p.mw=50;p.mh=22;p.mc=-.6;p.turn=0;p.al={p:[-300,-760],r:-2.4,o:1,f:-1};p.ar={p:[300,-760],r:-.7,o:1,f:1}}blink(p,V,[3.7,8.2,14.3]);return p}
function poseY(V){const p=P0({x:YX,y:YY,k:YK,sq:1+.008*Math.sin(V*3.6+1),mw:42,mc:.5});side(p,-1);kick(p,V,T.k2,-1);cheer(p,V,T.in1+.1,T.no1,-1);huh(p,V,T.no1+.1,T.give2-.2,-1);if(near(V,T.give2,-.3,.9)&&V<T.k2-.4)p.eye={open:1,lx:-.6,ly:.8,lid:.1};cheer(p,V,T.in2+.03,T.rule-.1,-1);huh(p,V,T.sq+.05,T.give3,-1);if(near(V,T.in3,-.1,1.0)){p.mh=40;p.mc=.9;p.mw=70;p.turn=-.2;p.hr=.07*Math.sin(V*24);p.eye.open=.35;p.al={p:[-40,-520],via:[-262,-560],r:.2,o:.6,f:1}}alone(p,V,-1);cheer(p,V,T.yay+.05,T.k4-.45,-1);cheer(p,V,T.in4+.06,T.in4+.5,-1);stare(p,V,-1);
 if(V>T.no4+.2){const u=back((V-T.no4-.2)/.25);p.al={p:[L(-224,-50,u),L(-446,-860,u)],via:[-280,-660],r:-.9,o:.7,f:1};p.eye.open=.06;p.mc=-.5;p.mw=40;p.mh=0;p.hr=-.1*u;p.turn=-.1}blink(p,V,[2.9,7.4,14.4]);return p}
function poseM(V){const p=P0({x:MX-228*(V<T.night?ss((V-T.give3-.05)/.5):0),y:MY,k:MK,sq:1+.01*Math.sin(V*3.9+2),mw:40,mc:.3,turn:0,near:1,al:{p:[-140,-150],r:1.7,o:.45},ar:{p:[140,-150],r:1.4,o:.45},eye:{open:1,lx:0,ly:-.6,lid:.15}});
 const up=(a,b)=>{const u=on(V,a,b,.13);if(u){p.y-=46*Math.abs(Math.sin((V-a)*8.5))*u;p.al={p:[L(-140,-150,u),L(-150,-440,u)],via:[-190,-300],r:-1.8,o:.15,f:-1};p.ar={p:[L(140,150,u),L(-150,-440,u)],via:[190,-300],r:-1.3,o:.15,f:1};p.mw=62;p.mh=34*u;p.mc=.85;p.brow=.7;p.eye.ly=0}};
 const wh=(a,b)=>{const u=on(V,a,b,.12);if(u){p.brow=1.4;p.angry=-.5;p.mw=30;p.mc=-.5;p.mh=10;p.eye={open:1.3,lx:0,ly:-.8,lid:0};p.al={p:[-190,-250],via:[-150,-160],r:3,o:.9,f:1};p.ar={p:[190,-250],via:[150,-160],r:.1,o:.9,f:-1}}};
 up(T.in1+.08,T.no1);wh(T.no1+.1,T.give2-.1);up(T.in2+.08,T.rule-.05);wh(T.sq,T.give3-.1);
 if(near(V,T.give3+.05,0,.5))gait(p,V,20,26);
 // his turn: looks at the tiny goal, at us, and does it anyway
 if(V>T.give3&&V<T.k3){const a=ss((V-T.give3-.75)/.15);p.eye={open:1,lx:V<T.give3+1.1?.55:0,ly:V<T.give3+.65?.7:V<T.give3+1.1?-.8:.05,lid:.3*a};p.mc=.2+.5*a;p.mw=44;p.brow=.6*a}
 const f3=(t)=>{const f=key([[t-.35,0],[t-.1,1],[t+.06,-1],[t+.45,0]],V);if(f){p.fr=f>0?[-40*f,-40*f]:[t==T.k3?110*-f:-10,-70*-f];p.lean+=.1*f}};f3(T.k3);f3(T.k4);
 if(near(V,T.in3,-.1,1.1)){p.mc=.8;p.mw=52;p.mh=0;p.eye={open:.9,lx:0,ly:.05,lid:.35};p.brow=.8;p.al={p:[-86,-190],via:[-150,-210],r:.3,o:.2,f:1};p.ar={p:[86,-190],via:[150,-210],r:2.8,o:.2,f:1}}
 if(V>=T.mine&&V<T.night){const a=V-T.gone;p.brow=1;p.mc=-.25;p.mw=32;p.eye={open:1.3,lx:.9*cl((V-T.walk)/1.2)*(a<.7),ly:a<.7?-.6:.05,lid:a<.7?0:.15};p.turn=.4*cl((V-T.walk)/1.2)*(a<.7)}
 up(T.yay,T.k4-.55);up(T.in4+.05,T.in4+.5);if(V>T.in4+.5&&V<T.no4){p.eye={open:1.3,lx:0,ly:-.85,lid:0};p.brow=1.4;p.mw=28;p.mc=-.1;p.sweat=V;p.dip=20}
 if(V>T.no4+.1){const u=back((V-T.no4-.1)/.22);p.ar={p:[L(140,34,u),L(-150,-385,u)],via:[190,-280],r:-2.2,o:.7,f:1};p.eye={open:.06,lx:0,ly:0,lid:0};p.mw=36;p.mc=-.6;p.hr=.08*u}blink(p,V,[3.4,8.5,14.5]);return p}
// --- ball: where, how big, in front of whom
const bz=(a,b,h,u,r0,r1,cx=0)=>[L(a[0],b[0],u)+cx*4*u*(1-u),L(a[1],b[1],u)-4*h*u*(1-u),L(r0,r1,u)];
const B1=[355,1585],B2=[720,1600],B3=[545,1762],BN=[478,1764];
function ball(V){const z=(a,b)=>cl((V-a)/(b-a));
 if(isN(V)){const S=[545,1570];if(V<T.nk)return[...S,56,1,.2];if(V<T.nin)return[...bz(S,[690,900],120,z(T.nk,T.nin),56,38),V<T.nin?1:0,V*14];const u=z(T.nin,T.nin+.5);if(V<T.roll)return[690,L(900,1140,u*u),36,0,3];const r=ss(z(T.roll,T.roll+.85));return[L(690,500,r),L(1140,1585,r),L(36,56,r),1,-r*9]}
 if(V>=T.day){if(V<T.yay)return[RX,RY-RK*560,40,1,.3];if(V<T.yay+.45)return[...bz([RX,RY-RK*560],B3,70,z(T.yay,T.yay+.45),40,54),2,V*9];if(V<T.k4)return[...B3,54,2,.4];if(V<T.in4)return[...bz(B3,[330,570],110,z(T.k4,T.in4),54,32,-60),z(T.k4,T.in4)<.8?2:0,V*14];const u=z(T.in4,T.in4+.5);return[330,L(570,1140,u*u),32,0,2]}
 if(V<T.k1)return[...B1,52,2,.2];if(V<T.in1)return[...bz(B1,[300,560],60,z(T.k1,T.in1),52,32,-30),z(T.k1,T.in1)<.75?2:0,V*14];if(V<T.no1)return[300,L(560,1140,z(T.in1,T.in1+.5)**2),32,0,2];if(V<T.give2)return[L(300,RX+50,ss(z(T.no1,T.give2-.2))),L(1140,1190,ss(z(T.no1,T.give2-.2))),36,V>T.no1+.7?1:0,V*4];
 if(V<T.give2+.6){const u=ss(z(T.give2,T.give2+.6));return[L(RX+50,B2[0],u),L(1190,B2[1],u),L(36,52,u),1,u*9]}if(V<T.k2)return[...B2,52,2,.7];if(V<T.in2)return[...bz(B2,[800,555],40,z(T.k2,T.in2),52,32,110),z(T.k2,T.in2)<.75?2:0,V*14];if(V<T.rule)return[800,L(555,1140,z(T.in2,T.in2+.5)**2),32,0,2];
 if(V<T.give3){const u=ss(z(T.rule,T.sqe));return[L(800,RX,u),L(1140,1185,u),36,u>.6?1:0,-u*8]}if(V<T.give3+.5){const u=ss(z(T.give3,T.give3+.5));return[L(RX,BN[0],u),L(1185,BN[1],u),L(36,54,u),1,u*8]}if(V<T.k3)return[...BN,54,2,.4];
 if(V<T.in3){const u=z(T.k3,T.in3);return[L(BN[0],RX,u),L(BN[1],1140,u**.8),L(54,30,u),u<.72?1:0,V*12]}if(V<T.mine-.1)return[RX,1145-10*hit(V,T.in3,5,14),30,0,4];
 return null}
const boom=(s,x,y,h,c,V,t,d,r)=>{if(V<t||V>t+d)return;const u=back((V-t)/.14),o=1-ss((V-t-d+.12)/.12);g.save();g.globalAlpha=o;at(x+4*Math.sin(V*70),y+4*Math.cos(V*61),()=>word(s,0,0,h,c,26),r,Math.max(.01,u));g.restore()};
const shd=(x,y,a,o=.26)=>{g.fillStyle=`rgba(20,50,30,${o})`;g.beginPath();g.ellipse(x,y,a,a*.14,0,0,7);g.fill()};
function film(V){const N=isN(V),R=poseR(V),b=ball(V);
 const j=[[T.no1,.3],[T.sqe,.5],[T.in3,.3],[T.mine,.6],[T.no4,1]].reduce((a,[t,k])=>a+(V>t?k*Math.exp(-(V-t)*6):0),0);
 const c1=Math.max(on(V,T.back1+.1,T.give2-.15,.22),on(V,T.back2+.1,T.sq-.05,.22)),c2=on(V,T.down,T.mine-.15,.3),c3=N?0:V>T.day?ss((V-T.in4-.35)/(T.no4-T.in4-.45))*(1-ss((V-T.no4)/.12)):0,z=N?1.12+.08*ss((V-T.quiet)/2):1.03+.15*c1+.35*c2+.5*c3,q=Math.max(c1*.8,c2,c3),fx=N?L(560,460,ss((V-T.quiet)/1.2)):L(540,RX,q),fy=N?1010:L(1000,760,q);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#4db4ee';g.fillRect(0,0,W,H);g.translate(W/2+Math.sin(V*95)*20*j,H/2+Math.cos(V*83)*24*j);g.scale(z,z);g.translate(-fx,-fy);g.drawImage(N?BGN:BGD,-135,-240,1350,2400);
 const B=l=>{if(b&&b[3]==l){if(b[1]>1100&&b[1]<1800&&(b[1]>1500||V>0))shd(b[0],Math.min(b[1]+b[2],1830),b[2]*.9,.2);football(b[0],b[1],b[2],b[4])}};
 goal(V);B(0);if(R.x<1420){shd(R.x,R.y+8,150*R.k/.8);const K={...CR,S:mix(CR.S,'#e2482f',R.red*.75),Sd:mix(CR.Sd,'#8e2017',R.red*.7)};ronaldo(R,V,K);
  if(R.red>.55)for(let i=0;i<4;i++){const u=(V*1.7+i*.25)%1,s=i&1?1:-1;g.globalAlpha=(1-u)*R.red;ell(R.x+s*(86+50*u),R.y-RK*1010-90*u,14+22*u,12+18*u,'#ffffff',4);g.globalAlpha=1}
  if(V>=T.mine-.1&&V<T.gone+.3){const u=ss((V-T.mine+.1)/.2);football(R.x+RK*30*u+20,L(1140,R.y-RK*545,u),40,.5+V*.0);}}
 B(1);
 if(!N){const h=poseH(V),y=poseY(V),m=poseM(V);shd(HX,HY+14,150);shd(YX,YY+14,145);ronaldo(h,V,HA);ronaldo(y,V,YM);shd(MX,MY+12,120);if(b&&b[3]==2&&V>T.k1-1&&(near(V,T.k3,1.7,0)||near(V,T.k4,.8,0))){messi(m,V);B(2)}else{messi(m,V);B(2)}
  // tumbleweed silence: three dots
  if(V>T.gone+.55&&V<T.night)for(let i=0;i<3;i++){const u=back((V-T.gone-.55-i*.22)/.2);if(u>0)ell(RX-70+i*70,760,20*u,20*u,'#ffffff',9)}}
 else{g.fillStyle='rgba(255,226,140,.10)';g.beginPath();g.moveTo(300,-240);g.lineTo(900,1800);g.lineTo(-160,1800);g.fill()}
 g.setTransform(1,0,0,1,0,0);
 boom('HIS BALL. HIS RULES.',540,255,128,'#fff',V,-.2,1.95,-.02);boom('NO GOAL!',540,250,210,'#ff6a55',V,T.no1,1.05,-.05);boom('NEW RULE!',540,250,200,GOLD,V,T.rule,1.15,.04);boom('MY BALL!',540,265,230,'#ff6a55',V,T.mine,.95,-.05);
 boom('GOAL!',640,330,150,'#fff',V,T.nin+.03,.75,-.04);boom('OK… YOUR RULES.',540,255,142,'#fff',V,T.ok,1.15,-.02);boom('NO GOAL!!!',540,270,240,'#ff4a38',V,T.no4,.95,-.05);
 // a cut to night and back, soft
 for(const t of[T.night,T.day]){const u=1-Math.abs(V-t)/.16;if(u>0){g.globalAlpha=u;g.fillStyle='#0e1538';g.fillRect(0,0,W,H);g.globalAlpha=1}}}
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,T});
const fast=V=>[T.k1,T.k2,T.k3,T.k4,T.nk].some(t=>near(V,t,.1,.55));
window.draw=V0=>{const V=V0,n=fast(V)?6:1;for(let k=0;k<n;k++){g=MG;g.save();film(V+k*.5/60/n);g.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;g=AX;g.setTransform(1,0,0,1,0,0);
 if(V>T.card){const u=back((V-T.card)/.25);at(540,222,()=>{word('DID YOU KNOW',0,-76,140,'#fff',32);word('THIS KID?',0,80,185,GOLD,36)},-.03,Math.max(.01,u));if(V>T.card+.35)at(540,1600,()=>word('YES  or  NO',0,0,130,'#fff',28),.02,Math.max(.01,back((V-T.card-.35)/.2)));if(V>T.card+.5)word('Just for fun.',540,1735,40,'#fff',9)}
 word('@Velox90',190,1850,36,'rgba(255,255,255,.9)',7);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{draw(0);return AC.toDataURL('image/jpeg',.94)};
