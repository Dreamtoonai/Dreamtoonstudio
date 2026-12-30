// One joke, one place, bigger every time: one ball, three balls, the whole bag, the goal, you. The camera stays still.
const T={g1:.35,flick:1.75,bite1:2.55,gulp1:4.05,look1:4.6,g2:5.5,th:[6.35,6.95,7.55],b2:[6.85,7.45,8.05],gulp2:9.35,g3:10.5,wind:11.2,toss:11.75,bite3:12.4,gulp3:13.9,burp:14.9,empty:15.9,g4:16.9,eye:17.7,turn:18.55,crunch:19.0,bonk:19.35,gulp4:20.7,you:21.5,come:22.3,shut:22.95};const TOTAL=25;
const HX0=725,HY0=1590,HK=.92,GX=300,GY=1175,GKK=.56,BX=425,BY=1545,BR=60,PL=70,PR=985,BAR=500,GB=1165;
const BG=(()=>{const c=document.createElement('canvas');c.width=1080*2;c.height=1920*2;const m=g;g=c.getContext('2d');g.scale(1.6,1.6);g.translate(135,240);
 let G=g.createLinearGradient(0,-240,0,700);G.addColorStop(0,'#2a2f6e');G.addColorStop(1,'#6a4fa0');g.fillStyle=G;g.fillRect(-300,-300,1700,1400);
 for(let r=0;r<13;r++)for(let i=0;i<30;i++){const x=-130+i*46+(r%2)*23+8*hsh(i,r),y=-150+r*82+12*hsh(r,i),c1=['#7fc6ee','#a9b4ea','#f2f4ff','#8f86d0','#ff9f5a'][Math.floor(hsh(i*3,r)*5)];g.globalAlpha=.34+.03*r;g.fillStyle=c1;g.beginPath();g.ellipse(x,y+38,23,28,0,0,7);g.fill();g.fillStyle=['#f3c3a0','#b87d54','#7d4c30','#dc9b68'][Math.floor(hsh(r,i*5)*4)];g.beginPath();g.arc(x,y,16,0,7);g.fill()}g.globalAlpha=1;
 g.fillStyle='rgba(30,24,80,.35)';g.fillRect(-300,-300,1700,1300);
 // boards, no brands
 g.fillStyle='#1c2350';g.fillRect(-300,905,1700,130);for(let i=0;i<9;i++){g.fillStyle=i%2?'#2c3a86':'#35489e';g.fillRect(-160+i*160,915,156,108)}
 G=g.createLinearGradient(0,1030,0,1900);G.addColorStop(0,'#3f9d45');G.addColorStop(1,'#5cc04a');g.fillStyle=G;g.fillRect(-300,1030,1700,1200);g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<5;i++){const y=1030+i*i*42+i*30;g.fillRect(-300,y,1700,20+i*26)}
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=11;g.beginPath();g.moveTo(-300,GB);g.lineTo(1400,GB);g.stroke();g.lineWidth=15;g.beginPath();g.moveTo(-300,1400);g.lineTo(1400,1400);g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(BX,BY+BR-6,48,13,0,0,7);g.fill();
 g=m;return c})();
const near=(V,t,a,b)=>V>t-a&&V<t+b,hit=(V,t,k=6,w=26)=>V>t?Math.exp(-(V-t)*k)*Math.cos((V-t)*w):0,on=(V,a,b,f=.15)=>ss((V-a)/f)*(1-ss((V-b)/f));
const grow=V=>[[T.g1,.7,1],[T.g2,.7,1.2],[T.g3,.6,1.5],[T.g4,.8,2],[T.you-.45,.4,1]].reduce((a,[t,d,k])=>a+k*on(V,t,t+d,.1),0);
const football=(x,y,r,a=0)=>at(x,y,()=>{ell(0,0,r,r,'#ffffff');g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();g.fillStyle='#262a3c';for(let i=0;i<6;i++){const q=i*1.2566,R=i<5?r*.95:0;g.beginPath();for(let j=0;j<5;j++){const b=q+j*1.2566+(i<5?.63:0);g.lineTo(Math.cos(q)*R+Math.cos(b)*r*.34,Math.sin(q)*R+Math.sin(b)*r*.34)}g.fill();if(i<5){g.strokeStyle='#262a3c';g.lineWidth=r*.07;g.beginPath();g.moveTo(Math.cos(q)*r*.3,Math.sin(q)*r*.3);g.lineTo(Math.cos(q)*r*.7,Math.sin(q)*r*.7);g.stroke()}}g.fillStyle='rgba(60,30,110,.16)';g.beginPath();g.arc(r*.3,r*.3,r*1.02,0,7);g.arc(-r*.12,-r*.12,r*.98,0,7,true);g.fill();g.restore()},a);
// sack of balls, origin at the bottom; n = how full
function sack(x,y,k,r,sx=1,n=0){at(x,y,()=>{const B=[[-92,-60],[0,-52],[92,-60],[-120,-150],[-40,-146],[44,-150],[122,-146],[-84,-236],[0,-240],[84,-236],[-40,-318],[44,-316]];const N=B.length-n;for(let i=0;i<N;i++)football(B[i][0],B[i][1],56,i*1.7);
 shape([[-128,-8],[-182,-120],[-160,-250],[-80,-360],[-26,-400],[26,-400],[80,-360],[160,-250],[182,-120],[128,-8],[0,8]],'rgba(255,255,255,.07)',{w:0});g.save();g.strokeStyle='rgba(255,196,60,.95)';g.lineWidth=6;sm([[-128,-8],[-182,-120],[-160,-250],[-80,-360],[-26,-400],[26,-400],[80,-360],[160,-250],[182,-120],[128,-8],[0,8]]);g.clip();for(let i=-5;i<6;i++){g.beginPath();g.moveTo(i*88-220,10);g.lineTo(i*88+220,-420);g.stroke();g.beginPath();g.moveTo(i*88+220,10);g.lineTo(i*88-220,-420);g.stroke()}g.restore();
 line([[-128,-8],[-182,-120],[-160,-250],[-80,-360],[-26,-400]],8);line([[26,-400],[80,-360],[160,-250],[182,-120],[128,-8],[0,8],[-128,-8]],8);tube([[-34,-400],[0,-392],[34,-400]],18,'#d9812c');shape([[-28,-404],[-52,-450],[0,-436],[52,-450],[28,-404]],'#ffc43c',{w:6})},r,k*sx,k/sx)}
const chewT=[[T.bite1,T.gulp1],[T.b2[2],T.gulp2],[T.bite3,T.gulp3],[T.crunch,T.gulp4]],BITES=[T.bite1,...T.b2,T.bite3,T.crunch],GULPS=[T.gulp1,T.gulp2,T.gulp3,T.gulp4];
const fat=V=>key([[0,0],[T.gulp1+.4,0],[T.gulp1+.6,14,elas],[T.gulp2+.4,14],[T.gulp2+.65,42,elas],[T.gulp3+.4,42],[T.gulp3+.7,118,elas],[T.gulp4+.4,118],[T.gulp4+.7,136,elas]],V);
function poseH(V){const gr=grow(V),b=Math.sin(V*3.4),p=P0({x:HX0,y:HY0,k:HK,sq:1+.008*b,face:-1,near:-1,turn:-.55,mw:40,mh:0,mc:.1,angry:.35,jawTop:1,hy:0,belly:fat(V)+gr*7*Math.sin(V*62),eye:{open:1,lx:-.7,ly:.75,lid:.12}});
 const F=p.belly;p.al={p:[-232-F*.5,-446],via:[-262-F*.45,-612],r:1.7,o:.35,f:1};p.ar={p:[232+F*.5,-446],via:[262+F*.45,-612],r:1.45,o:.35,f:1};
 // hungry: both hands on the belly
 const hun=Math.max(on(V,-1,T.flick-.35),on(V,T.g2,T.th[0]-.25),on(V,T.g3,T.wind),on(V,T.g4,T.turn-.1));
 if(hun>0){p.al={p:[L(p.al.p[0],-58-F*.35,hun),L(-446,-566,hun)],via:[-262-F*.5,-600],r:L(1.7,.35,hun),o:.6,f:L(1,1,hun),len:L(.46,.4,hun)};p.ar={p:[L(p.ar.p[0],58+F*.35,hun),L(-446,-540,hun)],via:[262+F*.5,-590],r:L(1.45,2.8,hun),o:.6,f:1,len:L(.46,.4,hun)};p.brow+=.7*hun;p.angry=L(.35,-.5,hun);p.mc=L(.1,-.25,hun)}
 if(V<T.flick+.1){p.drool=V+.6;p.mh=16;p.mw=46;p.mc=.4;p.eye.open=1.12;p.eye.lid=0}
 // foot back, then flick
 const f=key([[T.flick-.4,0],[T.flick-.12,1],[T.flick+.06,-1],[T.flick+.5,0]],V);p.fl=f>0?[70*f,-60*f]:[190*f,-130*-f];p.lean=.18*Math.max(0,f)-.1*Math.max(0,-f);
 const u1=cl((V-T.flick)/(T.bite1-T.flick));if(V>T.flick&&V<T.bite1){p.eye.ly=key([[0,.8],[.35,-1],[.8,-.8],[1,.1]],u1);p.eye.lx=-.5;p.hr=.12*u1}
 // throws from the keeper
 for(let i=0;i<3;i++)if(near(V,T.b2[i],.5,0)){p.eye.lx=-.9;p.eye.ly=.1}
 if(V>T.wind&&V<T.bite3){p.eye.open=1.5;p.eye.lid=0;p.eye.lx=-.8;p.eye.ly=-.1;p.brow=1.5;p.angry=-.5;p.mw=56;p.mh=30;p.mc=.8;p.drool=V}
 // jaw
 const open=(t,a)=>V<t?ss((V-t+.32)/.2)*a:a*(1-ss((V-t)/.05));p.jaw=Math.max(open(T.bite1,190),...T.b2.map(t=>open(t,150)),V>T.toss-.1?open(T.bite3,330):0,V>T.turn-.1?open(T.crunch,250):0);
 if(p.jaw>6){p.mw=L(p.mw,60+p.jaw*.07,cl(p.jaw/80));p.mh=16;p.mc=.1;p.brow=1.1;p.angry=.3}
 for(const t of BITES){p.sq+=.09*hit(V,t,9,30);p.dip+=26*hit(V,t,9,20)}
 // chewing
 const cs=[52,46,100,60];chewT.forEach(([a,e],i)=>{if(V>a+.05&&V<e+.1){const u=1-ss((V-e)/.09),c=Math.sin((V-a)*13);p.cheek=(cs[i]+12*c)*u;p.jaw=(9+9*c)*u;p.mw=30;p.mh=0;p.mc=-.2;p.brow=.5+.3*c;p.angry=0;p.hr=.05*Math.sin((V-a)*6.5);p.turn=L(p.turn,-.15+.18*Math.sin((V-a)*6.5),.8);p.eye={open:i==2?1.45:.85,lx:i==2?.25*c:-.2,ly:i==2?-.3:.15,lid:i==2?0:.35};if(i==2){p.sq+=.02*c;p.sweat=V}}});
 // small bites between the three throws keep the cheeks full
 if(V>T.b2[0]+.05&&V<T.b2[2]&&p.jaw<6){p.cheek=V<T.b2[1]?26:38;p.mw=30;p.mh=0}
 for(const t of GULPS){const G=V-t;if(G>0&&G<1){p.lump=G/.42;p.hy=34*ss(G/.12)*(1-ss((G-.4)/.18));p.hr=0;p.cheek=0;p.jaw=0;if(G>.1&&G<.45)p.eye.open=.05}}
 // content for a moment
 for(const[a,b]of[[T.gulp1+.45,T.g2],[T.gulp2+.45,T.g3-.1],[T.burp+.45,T.g4]]){const u=on(V,a,b,.18);if(u){p.mc=L(p.mc,.75,u);p.mw=L(p.mw,58,u);p.mh=0;p.eye.lid=L(.12,.45,u);p.eye.lx=L(p.eye.lx,-.75,u);p.eye.ly=L(p.eye.ly,.05,u);p.angry=0;p.brow=.5}}
 // burp
 {const u=on(V,T.burp,T.burp+.42,.05),pre=on(V,T.burp-.45,T.burp-.02,.12);if(pre){p.eye.open=1.4;p.eye.lid=0;p.cheek=40*pre;p.mw=22;p.hy=20*pre;p.sq+=.03*pre;p.eye.lx=0;p.eye.ly=0}if(u){p.jaw=110*u+14*Math.sin(V*90);p.mw=70;p.mc=0;p.turn=-.75;p.lean=-.35*u;p.eye.open=.1;p.brow=0;p.angry=.6;p.cheek=0}}
 // nothing left: the growl, the slow look at the post
 if(V>T.g4&&V<T.eye){p.eye={open:1.1,lx:-.5+1.2*ss((V-T.g4-.3)/.4),ly:.5,lid:0}}
 const s=ss((V-T.eye)/.55),tn=ss((V-T.turn+.1)/.3)*(1-ss((V-T.crunch-.12)/.3));
 if(V>T.eye&&V<T.crunch){p.turn=L(-.55,.75,s);p.eye={open:1.1,lx:L(.7,.9,s),ly:L(.5,-.05,s),lid:.1};p.brow=.3;p.angry=.5;p.mc=.5*s;p.mw=52;if(V<T.turn){p.mh=14*s;p.drool=s>.6?V:0}}
 if(tn>0){p.hx=108*tn;p.lean=.55*tn;p.x+=64*tn;p.turn=.85;p.ar={p:[L(232,300,tn),L(-446,-560,tn)],via:[300,-640],r:-.6,o:.9,f:1}}
 // your turn
 if(V>T.you-.5){const u=ss((V-T.you)/.4);p.turn=L(-.15,0,u);p.hr=.1*u;p.eye={open:1.08,lx:L(.6,0,u),ly:L(.2,.02,u),lid:.12};p.brow=.5*u;p.angry=.3;p.mw=L(40,74,u);p.mc=L(.1,.85,u);p.mh=V>T.you+.12?26:0;p.drool=V>T.you+.3?V:0;p.gleam=cl((V-T.you-.25)/.45);
  const c=ss((V-T.come)/.5);if(c>0){p.jaw=420*c;p.mw=L(74,112,c);p.mc=.1;p.drool=0;p.brow=1.2;p.gleam=0}}
 if([5.1,10.2,16.4].some(q=>V>q&&V<q+.12))p.eye.open=.05;
 return p}
const mouthAt=p=>[p.x+p.k*(p.lean*90+p.hx+1.12*p.turn*36),p.y+p.k*(-836+p.dip-p.hy+1.12*(20+(p.mh+p.jaw)*.45))];
function poseG(V){const s=V<T.flick+.1?Math.sin(V*7):0,p=P0({x:GX+s*26,y:GY-Math.abs(s)*10,k:GKK,sq:1+.012*Math.sin(V*5),face:1,near:1,turn:.45,lean:.1,dip:30,mw:34,mh:0,mc:-.3,angry:.5,eye:{open:1.1,lx:.6,ly:.35,lid:0}});
 p.al={p:[-262,-700],via:[-250,-560],r:-2,o:1,f:-1};p.ar={p:[262,-700],via:[250,-560],r:-1.1,o:1,f:1};
 if(V>T.flick&&V<T.bite1){const u=(V-T.flick)/(T.bite1-T.flick);p.eye.ly=key([[0,.4],[.4,-1],[1,-.3]],u);p.eye.open=1.3;p.dip=0;p.mc=-.4;p.mh=14}
 const shock=(a,b,k)=>{if(V>a&&V<b){const u=back((V-a)/.18);p.dip=0;p.sq+=.10*hit(V,a,6,24);p.eye={open:1.55,lx:.5,ly:.0,lid:0};p.brow=1.8;p.angry=-.9;p.mw=36;p.mh=18;p.mc=-.4;p.jaw=k*cl(u);p.turn=.4;p.al={p:[-215,-470],via:[-230,-620],r:1.6,o:.9,f:1};p.ar={p:[215,-470],via:[230,-620],r:1.5,o:.9,f:1}}};
 shock(T.bite1,T.g2+.25,40);
 // he hands over another, and another
 if(V>T.g2+.25&&V<T.b2[2]+.05){p.dip=0;p.turn=.4;p.angry=-.8;p.brow=1.1;p.sweat=V;p.eye={open:1.25,lx:.6,ly:-.1,lid:0};p.mw=36;p.mh=12;p.mc=-.5;let w=0,t=0;for(const q of T.th){w=Math.max(w,ss((V-q+.35)/.2)*(1-ss((V-q)/.08)));t=Math.max(t,ss((V-q)/.08)*(1-ss((V-q-.12)/.2)))}
  p.ar={p:[L(L(200,60,w),290,t),L(L(-460,-420,w),-820,t)],via:[250,-600],r:L(1.2,-.8,t),o:.8,f:1};p.al={p:[-190,-430],via:[-240,-590],r:1.7,o:.7,f:1};p.lean=-.25*w+.3*t}
 shock(T.b2[2]+.05,T.g3+.2,70);
 if(V>T.g3+.2&&V<T.bite3){const w=ss((V-T.wind)/.3)*(1-ss((V-T.toss)/.1)),t=ss((V-T.toss)/.1);p.dip=40*w;p.turn=.2;p.angry=-.8;p.brow=1.4;p.sweat=V;p.eye={open:1.4,lx:.5-w,ly:.2*w,lid:0};p.mw=40;p.mh=24;p.mc=-.4;p.lean=-.5*w+.45*t;
  p.al={p:[L(L(-190,-250,w),-235,t),L(L(-460,-330,w),-890,t)],via:[-255,L(-560,-720,t)],r:L(2,-1.4,t),o:.6,f:t>.5?-1:1};p.ar={p:[L(L(190,-90,w),270,t),L(L(-460,-340,w),-860,t)],via:[230,-600],r:L(1.4,-1,t),o:.6,f:1}}
 shock(T.bite3,T.burp,110);
 // the burp hits him
 {const u=on(V,T.burp,T.burp+.6,.08);if(u){p.lean=-.7*u;p.turn=-.3;p.eye={open:.08,lx:0,ly:0,lid:0};p.mw=60;p.mh=22;p.mc=-.7;p.jaw=0;p.brow=0;p.angry=.8;p.x-=34*u;p.al={p:[-330,-700+20*Math.sin(V*50)],via:[-250,-620],r:-2.8,o:1,f:-1};p.ar={p:[60,-900],via:[210,-760],r:-1.8,o:1,f:1}}}
 // nothing left, and relief
 if(V>T.burp+.6&&V<T.g4+.12){const u=ss((V-T.burp-.6)/.2),q=ss((V-T.empty-.35)/.2);p.dip=0;p.angry=-.7;p.brow=1;p.eye={open:L(1.2,.9,q),lx:.6,ly:0,lid:.25*q};p.mw=L(36,58,q);p.mh=L(0,24,q);p.mc=L(-.2,.8,q);p.sweat=0;
  p.al={p:[-260,-640],via:[-250,-560],r:-2.7,o:1,f:-1};p.ar={p:[L(260,86,q),L(-640,-1010,q)],via:[L(250,280,q),L(-560,-800,q)],r:L(-.4,-2.6,q),o:1,f:1};if(q)p.ar.p[0]+=30*Math.sin(V*12)*q}
 if(V>T.g4+.12){p.dip=0;const a=ss((V-T.eye-.25)/.35),B=V-T.bonk;p.eye={open:1.5,lx:L(.5,.95,a),ly:L(.2,-.15,a),lid:0};p.brow=1.8;p.angry=-.9;p.mw=34;p.mh=V>T.crunch?26:8;p.mc=-.5;p.jaw=V>T.crunch?80:0;p.turn=L(.4,.7,a);p.sweat=V;p.al={p:[-60,-560],via:[-240,-600],r:.2,o:.8,f:1};p.ar={p:[60,-540],via:[240,-600],r:2.9,o:.8,f:1};
  if(B>0){p.jaw=0;p.sq=.93-.16*hit(V,T.bonk,6,24);p.mh=0;p.mc=-.8;p.hr=.16;p.eye={open:1.35,lx:.5*Math.cos(V*9)*(1-ss((B-1.6)/.2)),ly:.5*Math.sin(V*9)*(1-ss((B-1.6)/.2)),lid:0};p.sweat=0;p.turn=.2;if(V>T.you){p.eye.lx=.1;p.eye.ly=.1;p.turn=0}}}
 return p}
// goal: the right post can be bitten through, then the bar swings down on the left hinge
function goal(V){const e=V-T.crunch,fall=V>T.crunch+.12?cl((V-T.crunch-.12)/(T.bonk-T.crunch-.12)):0,a=.225*(fall<1?fall*fall:1+.12*hit(V,T.bonk,5,22)),sh=hit(V,T.burp+.08,3,40)*7,B1=690,B2=900;
 g.strokeStyle='rgba(255,255,255,.42)';g.lineWidth=4;at(PL,BAR,()=>{for(let i=0;i<20;i++){const x=i*48;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+(sh*3),330,x+(457-x)*.12,GB-BAR-44);g.stroke()}for(let j=1;j<14;j++){g.beginPath();g.moveTo(4,j*46);g.quadraticCurveTo(457,j*46+18+sh,911,j*46);g.stroke()}},a*.5);
 const post=(P,w=30)=>{tube(P,w,'#ffffff',{cap:'butt'});line(P.map(([x,y])=>[x+8,y+(P[0][1]==P[1][1]?8:0)]),7,'rgba(90,90,150,.35)')};
 const jag=(x,y,s)=>shape([[x-17,y],[x-17,y+s*26],[x-6,y+s*8],[x+3,y+s*30],[x+10,y+s*10],[x+17,y+s*22],[x+17,y]],'#fff',{w:6});
 post([[PL,GB],[PL,BAR+300],[PL,BAR]]);
 if(e<0)post([[PR,GB],[PR,BAR+300],[PR,BAR]]);else{post([[PR,GB],[PR,GB-100],[PR,B2+18]]);jag(PR,B2+18,-1)}
 at(PL,BAR+sh,()=>{const w=PR-PL;if(e>=0){post([[w,0],[w,70],[w,B1-BAR]]);jag(w,B1-BAR,1)}post([[-14,0],[w/2,0],[w+14,0]])},a)}
const crumbs=(V,t,x,y,c,n=14)=>{const u=(V-t)/.75;if(u<=0||u>=1)return;for(let i=0;i<n;i++){const a=-Math.PI*hsh(i,t),v=260+420*hsh(i,2),X=x+Math.cos(a)*v*u,Y=y+Math.sin(a)*v*u+760*u*u;at(X,Y,()=>shape([[-13,-9],[10,-13],[14,7],[-7,13]],c[i%c.length],{w:4}),i+u*9,(1.1-u)*(.7+.7*hsh(i,7)))}};
const arc=(a,b,u,h)=>[L(a[0],b[0],u),L(a[1],b[1],u)-4*h*u*(1-u)];
const boom=(s,x,y,h,c,V,t,d,r)=>{if(V<t||V>t+d)return;const u=back((V-t)/.14),o=1-ss((V-t-d+.12)/.12);g.save();g.globalAlpha=o;at(x+5*Math.sin(V*70),y+5*Math.cos(V*61),()=>word(s,0,0,h,c,26),r,Math.max(.01,u));g.restore()};
function teeth(V){const u=cl((V-T.shut+.16)/.16),e=u*u,c=960;const row=(s)=>{const y=c+s*(1-e)*1150;g.save();g.translate(0,y);g.scale(1,s);g.fillStyle='#c94a56';g.fillRect(-20,150,1120,1500);g.fillStyle='#e8626e';g.fillRect(-20,150,1120,40);for(let i=0;i<6;i++){g.beginPath();g.roundRect(i*180+3,0,174,250,[34,34,60,60]);g.fillStyle='#fffdf4';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke();g.fillStyle='rgba(120,90,160,.14)';g.fillRect(i*180+130,20,38,200)}g.restore()};
 if(V>T.come+.25){g.globalAlpha=ss((V-T.come-.25)/.25);g.fillStyle='#3a0812';g.fillRect(0,0,W,H);g.globalAlpha=1}row(1);row(-1)}
function film(V){const j=[[T.bite1,.35],...T.b2.map(t=>[t,.25]),[T.bite3,.8],[T.crunch,1],[T.bonk,.6],[T.burp,.6],[T.gulp3+.4,.4]].reduce((a,[t,k])=>a+(V>t?k*Math.exp(-(V-t)*6):0),0)+.12*Math.max(0,grow(V)-1.1);
 const H_=poseH(V),G_=poseG(V),M=mouthAt(H_),c=ss((V-T.come+.25)/.75),z=L(1.1+.045*ss((V-T.eye)/1)*(1-ss((V-T.you+.3)/.5))+.12*ss((V-T.you)/.5),3.6,c*c),tr=ss((V-T.eye-.1)/.6)*(1-ss((V-T.gulp4+.1)/.6)),fx=L(L(530+92*tr,600,ss((V-T.you)/.5)),M[0],c),fy=L(L(1000,930,ss((V-T.you)/.5)),M[1],c);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#2a2f6e';g.fillRect(0,0,W,H);g.translate(W/2+Math.sin(V*95)*22*j,H/2+Math.cos(V*83)*28*j);g.scale(z,z);g.translate(-fx,-fy);g.drawImage(BG,-135,-240,1350,2400);
 const shd=(x,y,a,o=.28)=>{g.fillStyle=`rgba(10,50,30,${o})`;g.beginPath();g.ellipse(x,y,a,a*.14,0,0,7);g.fill()};
 goal(V);
 const taken=T.th.filter(t=>V>t-.15).length;if(V<T.wind+.15){shd(150,GB+18,95);sack(152,GB+30,.56,.02*Math.sin(V*2)+.05*hit(V,T.wind,5),1,taken)}
 shd(G_.x,GY+10,95);GLOVE='#f4f6ff';ronaldo(G_,V,GK);GLOVE=null;
 const gh=[G_.x+GKK*G_.ar.p[0],GY+GKK*G_.ar.p[1]];for(const t of T.th)if(V>t-.15&&V<t)football(gh[0]+6,gh[1]-20,40,1);
 // stars after the bonk
 {const e=V-T.bonk;if(e>0&&e<1.7)for(let i=0;i<4;i++){const a=V*5+i*1.57;at(G_.x+20+Math.cos(a)*105,GY-640+Math.sin(a)*26,()=>{g.beginPath();for(let q=0;q<10;q++){const b=q*.628-1.57,r=q&1?10:24;g.lineTo(Math.cos(b)*r,Math.sin(b)*r)}g.closePath();g.strokeStyle=INK;g.lineWidth=9;g.lineJoin='round';g.stroke();g.fillStyle=GOLD;g.fill()},V*3)}}
 shd(H_.x,HY0+16,170+fat(V)*.5);
 if(V<T.flick)football(BX,BY,BR,.2);
 // the full bag and the balls go into the mouth behind the front teeth, so draw them after the man but stop at the lips
 for(const t of[T.bite1,...T.b2])crumbs(V,t,HX0-30,HY0-770,['#ffffff','#262a3c'],10);crumbs(V,T.bite3,HX0-30,HY0-760,['#ffffff','#262a3c','#ffc43c'],22);crumbs(V,T.crunch,PR-10,800,['#ffffff','#dfe3f5'],22);for(const[a,b]of chewT)for(let q=a+.35;q<b-.2;q+=.48)crumbs(V,q,HX0-25,HY0-760,a==T.crunch?['#ffffff']:['#ffffff','#262a3c'],7);
 ronaldo(H_,V,HA);
 // the post stands inside the open mouth just before the bite
 if(V>T.turn&&V<T.crunch&&H_.jaw>30){g.save();g.beginPath();g.ellipse(M[0],M[1]+6,64,H_.jaw*.47,0,0,7);g.clip();tube([[PR,GB],[PR,BAR+300],[PR,BAR]],30,'#ffffff',{cap:'butt'});line([[PR+8,GB],[PR+8,BAR+300],[PR+8,BAR]],7,'rgba(90,90,150,.35)');g.restore()}
 if(V>=T.flick&&V<T.bite1){const u=(V-T.flick)/(T.bite1-T.flick),q=arc([BX,BY],M,u,820);football(q[0],q[1],BR*(1-.1*u),u*9)}
 T.th.forEach((t,i)=>{const b=T.b2[i];if(V>=t&&V<b){const u=(V-t)/(b-t),q=arc([GX+GKK*290,GY-GKK*820],M,u,150);football(q[0],q[1],L(40,54,u),u*8)}});
 if(V>=T.wind+.15&&V<T.bite3){const w=ss((V-T.wind-.15)/.25);if(V<T.toss)sack(L(150,GX-95,w)-12*w*Math.sin(V*20),GB+30-70*w,.56,-.35*w,1,3);else{const u=(V-T.toss)/(T.bite3-T.toss),q=arc([GX+60,GY-420],[M[0],M[1]+70],u,330),k=u>.82?L(.62,.36,(u-.82)/.18):L(.56,.64,u/.82);sack(q[0]+Math.sin(u*6.283)*60*(1-u),q[1]+k*170*(1-u),k,u*6.283,u>.82?.8:1,3)}}
 // burp cloud
 {const e=V-T.burp;if(e>0&&e<.75)for(let i=0;i<12;i++){const u=cl(e/.7-i*.02),a=Math.PI+(hsh(i)-.5)*.7,r=120+430*u*(.5+.6*hsh(i,3)),q=(24+50*hsh(i,5))*(1-u*.6);g.globalAlpha=(1-u)*.95;ell(M[0]+Math.cos(a)*r,M[1]+20+Math.sin(a)*r*.7,q,q*.85,'#d9f2a8',5);g.globalAlpha=1}}
 boom('BURP!',330,330,190,'#d9f26a',V,T.burp+.03,.85,-.1);boom('CHOMP!',380,330,150,'#ffffff',V,T.bite3,.6,-.08);boom('CRUNCH!',520,330,190,GOLD,V,T.crunch,.7,-.06);
 [[T.g1,.75,90],[T.g2,.75,105],[T.g3,.65,125],[T.g4,.85,165]].forEach(([t,d,h])=>boom('GRRRR…',HX0-40,HY0-330-10,h,'#ffb0a0',V,t,d,-.05));
 if(V>T.come+.2)g.setTransform(1,0,0,1,0,0),teeth(V)}
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,T});
const fast=V=>near(V,T.flick,.1,.8)||T.th.some(t=>near(V,t,0,.5))||near(V,T.toss,0,.65)||near(V,T.bonk,.25,0)||near(V,T.shut,.17,0);
window.draw=V=>{const n=fast(V)?6:1;for(let k=0;k<n;k++){g=MG;g.save();film(V+k*.5/60/n);g.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;g=AX;g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(20,10,60,0)');v.addColorStop(1,'rgba(20,10,60,.4)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(V>T.shut+.25){const u=back((V-T.shut-.25)/.25);at(540,500,()=>{word('WHAT SHOULD HE',0,-78,140,'#fff',32);word('EAT NEXT?',0,88,200,GOLD,36)},-.03,Math.max(.01,u));if(V>T.shut+.5)word('Just for fun.',540,1700,40,'#fff',9)}
 word('@Velox90',190,1800,36,'rgba(255,255,255,.85)',7);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#8fcfe6';g.fillRect(0,0,W,H);[[hHead,HA],[gHead,GK]].forEach(([h,c],i)=>[0,1,2,3].forEach(q=>{const p=P0([{turn:.2,mw:44,mh:0,mc:.2,angry:.4},{turn:-.5,mw:70,mh:44,mc:.8},{turn:-.3,cheek:60,mw:30,mc:-.2},{jaw:190,mw:70,mh:16,mc:.1,brow:1.2}][q]);p.eye={open:1,lx:-.2,ly:0,lid:.1};at(q%2?800:280,430+q*0+(q>1?480:0)+i*930,()=>h(p,c.S,c.Sd),0,1.1)}));return cv.toDataURL('image/jpeg',.94)};
