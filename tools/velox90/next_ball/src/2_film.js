// No words at all. One ball: fought over by two boys, golden for two champions, too heavy for two old men, passed on.
const T={yank:.5,fly:1.45,both:2.5,slip:3.3,gold:4.3,flash:4.85,hits:[5.2,5.72,6.2,6.64,7.04,7.4,7.72,8.0,8.25,8.48,8.7],off:[9.0,9.35,9.75],land:10.15,stop:11.0,walk:10.3,there:11.9,tryR:12.15,tryM:12.9,hush:13.85,ghost:14.1,look:14.85,smile:14.9,push:16.05,cut:16.8,feet:17.4,see:17.55,on:[17.8,18.0,18.2],clap:17.9,foot:19.15,grin:19.5};const TOTAL=20.6;
const on=(V,a,b,f=.15)=>ss((V-a)/f)*(1-ss((V-b)/f)),hit=(V,t,k=6,w=26)=>V>t?Math.exp(-(V-t)*k)*Math.cos((V-t)*w):0,z01=(V,a,b)=>cl((V-a)/(b-a)),near=(V,t,a,b)=>V>t-a&&V<t+b;
const mkc=(fn)=>{const c=document.createElement('canvas');c.width=2160;c.height=3840;const m=g;g=c.getContext('2d');g.scale(1.6,1.6);g.translate(135,240);fn();g=m;return c};
const put=c=>g.drawImage(c,-135,-240,1350,2400);
// football that can turn to gold (u 0..1); worn = the old street ball
function ball(x,y,r,a=0,u=0,worn=0){at(x,y,()=>{const hx=(A,B)=>'#'+[1,3,5].map(i=>Math.round(L(parseInt(A.substr(i,2),16),parseInt(B.substr(i,2),16),u)).toString(16).padStart(2,'0')).join('');
 if(u>0){const q=g.createRadialGradient(0,0,r*.8,0,0,r*3.4);q.addColorStop(0,`rgba(255,214,90,${.75*u})`);q.addColorStop(1,'rgba(255,214,90,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,r*3.4,0,7);g.fill()}
 ell(0,0,r,r,hx(worn?'#e2d6bd':'#ffffff','#ffcf3a'));g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();g.save();g.rotate(a);const d=hx(worn?'#4b4138':'#262a3c','#c98412');g.fillStyle=d;g.strokeStyle=d;g.lineWidth=r*.07;
 for(let i=0;i<6;i++){const q=i*1.2566,R=i<5?r*.95:0;g.beginPath();for(let j=0;j<5;j++){const b=q+j*1.2566+(i<5?.63:0);g.lineTo(Math.cos(q)*R+Math.cos(b)*r*.34,Math.sin(q)*R+Math.sin(b)*r*.34)}g.fill();if(i<5){g.beginPath();g.moveTo(Math.cos(q)*r*.3,Math.sin(q)*r*.3);g.lineTo(Math.cos(q)*r*.7,Math.sin(q)*r*.7);g.stroke()}}
 if(worn&&u<.5){g.strokeStyle='#8c7557';g.lineWidth=4;for(const[x1,y1]of[[-.5,.35],[.4,-.45],[.45,.4]]){g.beginPath();g.moveTo(x1*r-9,y1*r);g.lineTo(x1*r+9,y1*r+5);g.stroke()}g.fillStyle='rgba(110,80,45,.28)';g.beginPath();g.ellipse(-r*.3,r*.4,r*.5,r*.3,.4,0,7);g.fill()}g.restore();
 g.fillStyle='rgba(60,30,110,.18)';g.beginPath();g.arc(r*.3,r*.3,r*1.02,0,7);g.arc(-r*.12,-r*.12,r*.98,0,7,true);g.fill();if(u>.3){g.fillStyle=`rgba(255,250,215,${u*.9})`;g.beginPath();g.ellipse(-r*.38,-r*.42,r*.26,r*.15,-.7,0,7);g.fill()}g.restore()})}
const star=(x,y,r,a,c='#fff')=>at(x,y,()=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,s=i&1?r*.15:r;g.lineTo(Math.cos(q)*s,Math.sin(q)*s)}g.fill()},a);
function cup(x,y,k,v=0,r=0){at(x,y,()=>{const G='#ffc83a',D='#d98f1c';
 if(v==1){shape([[-26,0],[26,0],[20,-30],[-20,-30]],D,{w:6});shape([[-14,-28],[14,-28],[26,-80],[46,-118],[30,-160],[-30,-160],[-46,-118],[-26,-80]],G,{sh:1,w:6});ell(0,-172,38,36,G,6);line([[-26,-180],[0,-196],[24,-182]],6,'#fff0b0')}
 else{for(const s of[-1,1])tube([[s*46,-150],[s*(v==2?96:80),-138],[s*30,-84]],12,G);shape([[-40,0],[40,0],[34,-28],[-34,-28]],D,{w:6});shape([[-10,-26],[10,-26],[12,-70],[-12,-70]],G,{w:6});shape([[-58,-172],[58,-172],[52,-116],[24,-74],[-24,-74],[-52,-116]],G,{sh:1,sx:-14,w:6});line([[-36,-158],[-32,-122],[-20,-100]],8,'#fff2b8')}},r,k)}
const mountain=mkc(()=>{g.translate(-135,-240);g.translate(675,2200);const row=[7,6,5,4,3,2,1];row.forEach((n,r)=>{for(let i=0;i<n;i++)cup((i-(n-1)/2)*118+10*(hsh(i,r)-.5),-r*128,1+.12*hsh(r,i),Math.floor(hsh(i*3+1,r*5)*3),(hsh(i,r+9)-.5)*.2)})});
const pile=(x,y,k)=>at(x,y,()=>g.drawImage(mountain,-675,-2200,1350,2400),0,k);
// --- places
const street=mkc(()=>{let G=g.createLinearGradient(0,-240,0,1100);G.addColorStop(0,'#141a3c');G.addColorStop(1,'#39457c');g.fillStyle=G;g.fillRect(-300,-300,1700,1500);
 [[-140,250,330,'#3d3a62'],[200,420,230,'#4a4068'],[440,330,250,'#353a63'],[700,460,200,'#4c4570'],[890,220,360,'#3b375e']].forEach(([x,y,w,c],i)=>{g.fillStyle=c;g.fillRect(x,y,w,900);g.fillStyle='#262546';g.fillRect(x-12,y-20,w+24,26);for(let r=0;r<5;r++)for(const q of[.14,.58]){const lit=hsh(i*7+r,q*10)>.72;g.fillStyle=lit?'#ffcf66':'#1f2347';g.fillRect(x+w*q,y+56+r*132,w*.24,76);g.strokeStyle='#23213f';g.lineWidth=7;g.strokeRect(x+w*q,y+56+r*132,w*.24,76)}
  // bare brick where the plaster fell
  g.fillStyle='#7a4a4a';g.beginPath();const bx=x+w*(.3+.3*hsh(i)),by=y+200+260*hsh(i,2);for(let a=0;a<9;a++)g.lineTo(bx+Math.cos(a*.7)*(44+20*hsh(a,i)),by+Math.sin(a*.7)*(30+16*hsh(i,a)));g.fill()});
 g.fillStyle='#4e4a66';g.fillRect(-300,1040,1700,120);for(let r=0;r<3;r++)for(let i=0;i<22;i++){g.strokeStyle='#36334f';g.lineWidth=5;g.strokeRect(-160+i*66+(r%2)*33,1040+r*40,66,40)}
 G=g.createLinearGradient(0,1150,0,2000);G.addColorStop(0,'#3a3f5e');G.addColorStop(1,'#555b7c');g.fillStyle=G;g.fillRect(-300,1155,1700,1100);
 for(const P of[[[-60,1290],[120,1330],[200,1300],[330,1360]],[[700,1240],[840,1290],[930,1270],[1160,1330]],[[160,1720],[330,1690],[480,1750],[620,1720]],[[760,1650],[900,1700],[1100,1660]]]){g.strokeStyle='#23263f';g.lineWidth=9;g.lineJoin='round';g.beginPath();P.forEach(p=>g.lineTo(...p));g.stroke()}
 for(const[x,y,a]of[[140,1500,170],[900,1430,190],[560,1790,260]]){g.fillStyle='#262a48';g.beginPath();g.ellipse(x,y,a+12,a*.22+8,0,0,7);g.fill();g.fillStyle='#6f86c4';g.beginPath();g.ellipse(x,y,a,a*.2,0,0,7);g.fill();g.fillStyle='rgba(255,220,130,.55)';g.beginPath();g.ellipse(x+a*.15,y,a*.45,a*.07,0,0,7);g.fill()}
 // lamp
 tube([[1010,1180],[1010,500],[1010,330],[880,300]],20,'#22223c');shape([[836,296],[924,296],[904,262],[856,262]],'#22223c',{w:4});ell(880,304,34,14,'#ffe9a6',0)});
const stands=lit=>mkc(()=>{let G=g.createLinearGradient(0,-240,0,700);G.addColorStop(0,lit?'#17245e':'#070b20');G.addColorStop(1,lit?'#4767c4':'#18224a');g.fillStyle=G;g.fillRect(-300,-300,1700,1700);
 g.fillStyle=lit?'#2b3478':'#101736';g.beginPath();g.moveTo(-300,480);g.quadraticCurveTo(540,640,1400,480);g.lineTo(1400,1200);g.lineTo(-300,1200);g.fill();
 for(let r=0;r<12;r++)for(let i=0;i<36;i++){const x=-140+i*39+(r%2)*19,y=530+r*46+(1-((x-540)/800)**2)*110*(1-r/12);if(lit){g.fillStyle=['#ffd76a','#f0607a','#7fc6ee','#ffffff','#8fe0a0'][Math.floor(hsh(i*3,r)*5)];g.globalAlpha=.85;g.beginPath();g.ellipse(x,y+22,15,18,0,0,7);g.fill();g.fillStyle=['#f3c3a0','#b87d54','#7d4c30','#dc9b68'][Math.floor(hsh(r,i*5)*4)];g.beginPath();g.arc(x,y,11,0,7);g.fill();g.globalAlpha=1}else{g.fillStyle=r%3?'#1c2550':'#222d5c';g.beginPath();g.roundRect(x-14,y,28,30,7);g.fill()}}
 g.fillStyle=lit?'#1c2350':'#0a0f26';g.fillRect(-300,1062,1700,72)});
const LIT=stands(1),DARK=stands(0),LAMPS=[[110,190],[540,120],[970,190]];
function grass(phase,l){const y0=1130;let G=g.createLinearGradient(0,y0,0,2000);G.addColorStop(0,'#2f9448');G.addColorStop(1,'#62c94f');g.fillStyle=G;g.fillRect(-300,y0,1700,1200);g.fillStyle='rgba(255,255,255,.13)';for(let i=-2;i<14;i+=2){const a=Math.max(0,(i+phase%2)/9),b=Math.max(0,(i+1+phase%2)/9);g.fillRect(-300,y0+a*a*900,1700,(b*b-a*a)*900)}
 g.fillStyle=`rgba(6,10,40,${.74*(1-l)})`;g.fillRect(-300,y0,1700,1200)}
function lamps(ls,V){LAMPS.forEach(([x,y],i)=>{g.strokeStyle='#0d1330';g.lineWidth=16;g.beginPath();g.moveTo(x,y);g.lineTo(x,560);g.stroke();rr(x-86,y-52,172,104,12,'#1a2146',6);for(let r=0;r<2;r++)for(let c=0;c<4;c++){const l=ls[i];ell(x-60+c*40,y-24+r*48,15,15,l>.5?'#fffbe0':'#39406a',3)}
 if(ls[i]>0){g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,20,x,y,520);q.addColorStop(0,`rgba(255,246,205,${.5*ls[i]})`);q.addColorStop(1,'rgba(255,246,205,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,520,0,7);g.fill();g.fillStyle=`rgba(255,248,215,${.075*ls[i]})`;const e=540+(x-540)*-.35;g.beginPath();g.moveTo(x-50,y);g.lineTo(x+50,y);g.lineTo(e+430,1900);g.lineTo(e-430,1900);g.fill();g.globalCompositeOperation='source-over'}})}
const lampsAt=V=>V<T.cut?T.off.map(t=>V<t?1:(V<t+.12&&Math.sin(V*120)>0?.6:0)):T.on.map(t=>V<t?0:cl((V-t)/.12)*(V<t+.2&&Math.sin(V*110)<0?.5:1));
const shd=(x,y,a,o=.3)=>{g.fillStyle=`rgba(5,15,35,${o})`;g.beginPath();g.ellipse(x,y,a,a*.14,0,0,7);g.fill()};
const blink=(p,V,l)=>{if(l.some(q=>V>q&&V<q+.12))p.eye.open=.05};
// --- the children
// where the ball is dragged (-1 Messi's side, +1 Ronaldo's), how far it is stretched, who is off the ground
const tug=V=>key([[0,-.15],[.3,-.75,back],[T.yank,-.7],[T.yank+.28,.95,back],[T.fly,.9],[T.fly+.28,-.95,back],[T.both,-.85],[T.both+.2,0,back],[T.slip,0]],V);
const stretch=V=>V>T.slip?1:key([[0,1.95],[.25,1.3],[T.yank,1.2],[T.yank+.1,1.55],[T.yank+.35,1.1],[T.fly,1.15],[T.fly+.1,1.55],[T.fly+.35,1.1],[T.both+.1,1.15],[T.slip-.08,2.0],[T.slip,2.1]],V)+(V>T.both+.2?.03*Math.sin(V*70):0);
const liftM=V=>key([[T.yank+.04,0],[T.yank+.26,1,back],[T.fly-.14,1],[T.fly+.04,0]],V),liftR=V=>key([[T.fly+.04,0],[T.fly+.26,1,back],[T.both-.14,1],[T.both+.04,0]],V);
const BY0=1290,bpos=V=>[540+tug(V)*78+(V>T.both+.2&&V<T.slip?5*Math.sin(V*83):0),BY0-14*Math.abs(tug(V))];
function kid(V,s,happy){const u=tug(V),w=-u*s,lf=s<0?liftM(V):liftR(V),st=stretch(V),B=bpos(V),half=112*st,after=V-T.slip,p=P0({k:1.3,sq:1+.012*Math.sin(V*9+s),face:-s,near:-s,turn:-.5*s,mw:44,mh:0,mc:-.3,angry:1.1,eye:{open:1.05,lx:-.6*s,ly:.15,lid:0}});
 p.rot=-s*.5*lf;p.x=B[0]+s*(half+168+150*lf);p.y=1565-275*lf;p.lean=s*(.3+.35*Math.max(0,w))*(1-lf);
 const win=w>.35,all=V>T.both+.15&&V<T.slip;
 p.fl=[s<0?-34:-34,0];p.fr=[34,0];if(win){const q=s<0?'fr':'fl';p[q]=[-s*62,-6]}
 if(lf>.05){p.fl=[-20+44*Math.sin(V*24),-44*lf*Math.abs(Math.cos(V*24))];p.fr=[20-44*Math.sin(V*24),-44*lf*Math.abs(Math.sin(V*24))];p.eye={open:1.45,lx:-.4*s,ly:.2,lid:0};p.mw=36;p.mh=20;p.mc=-.4;p.jaw=54;p.angry=-.7;p.brow=1.5}
 else if(win){p.mw=64;p.mh=30;p.mc=.9;p.angry=.8;p.eye.open=.9}else{p.mw=50;p.mh=22;p.mc=-.4;p.angry=1.4;p.eye.open=.8}
 if(all){p.mw=56;p.mh=24;p.mc=-.5;p.angry=1.5;p.eye={open:.14,lx:0,ly:0,lid:0};p.x+=4*Math.sin(V*77+s);p.lean=.62*s;p.sweat=V;p.brow=-.2}
 const loc=(wx,wy)=>{const X=(wx-p.x)/p.k,Y=(wy-p.y)/p.k,c=Math.cos(-p.rot),n=Math.sin(-p.rot);return[X*c-Y*n,X*n+Y*c]};
 if(after<0){const hx=B[0]+s*(half+30),a={p:loc(hx,B[1]-40),r:(s>0?3.1:0)-p.rot,o:.8,f:s},b={p:loc(hx-s*4,B[1]+50),r:(s>0?2.9:.2)-p.rot,o:.8,f:-s};if(s>0){p.al=a;p.ar=b;p.ar.via=[100,-190]}else{p.ar=a;p.al=b;p.al.via=[-100,-190]}}
 else{ // the snap throws both on their backsides, then they look up
  const q=back(after/.3),l=ss((after-.42)/.25);p.x=540+s*L(330,300,q);p.rot=s*key([[0,0],[.16,.5],[.34,.2],[.7,.12]],after);p.y=1565+20*q-70*Math.sin(cl(after/.3)*Math.PI);p.dip=60*q;p.fl=[s<0?-40:-90,-16];p.fr=[s<0?90:40,-16];p.lean=0;p.eye={open:1.5,lx:-.35*s*l,ly:L(0,-1,l),lid:0};p.angry=-.7;p.brow=1.5;p.mw=34;p.mh=26;p.mc=.2;p.jaw=30*(1-l);p.al={p:[-150,L(-300,-130,l)],via:[-140,-180],r:L(-1.9,1.6,l),o:1,f:-1};p.ar={p:[150,L(-300,-130,l)],via:[140,-180],r:L(-1.2,1.5,l),o:1,f:1};p.near=s}
 return p}
const splash=(V,t,x,y,k=1)=>{const u=(V-t)/.55;if(u<=0||u>=1)return;for(let i=0;i<16;i++){const a=-Math.PI*(.08+.84*hsh(i,t)),v=(260+340*hsh(i,2))*k,X=x+Math.cos(a)*v*u,Y=y+Math.sin(a)*v*u+620*u*u*k;ell(X,Y,(16-11*u)*k,(20-14*u)*k,'#a9c6ff',4,a)}g.strokeStyle=`rgba(215,230,255,${1-u})`;g.lineWidth=7;g.beginPath();g.ellipse(x,y,60+230*u*k,14+38*u*k,0,0,7);g.stroke()};
function rain(V,n=90){g.lineCap='round';for(let i=0;i<n;i++){const v=1500+700*hsh(i,2),y=((V*v+hsh(i)*2300)%2300)-300,x=-120+1400*hsh(i,5)-y*.12;g.strokeStyle='rgba(190,215,255,'+(.28+.35*hsh(i,3))+')';g.lineWidth=3+2*hsh(i,4);g.beginPath();g.moveTo(x+9,y-76);g.lineTo(x,y);g.stroke()}
 for(let i=0;i<16;i++){const u=(V*1.9+hsh(i,8))%1,k=Math.floor(V*1.9+hsh(i,8)),x=-40+1160*hsh(i,k),y=1230+620*hsh(k,i+3);g.strokeStyle=`rgba(205,225,255,${.7*(1-u)})`;g.lineWidth=4;g.beginPath();g.ellipse(x,y,8+38*u,2+9*u,0,0,7);g.stroke()}}
// --- the champions run towards us
function champ(V,s){const slow=1-.65*ss((V-T.off[0])/.8),ph=V*11.5+(s>0?1.1:0),S=Math.sin(ph),C=Math.cos(ph),p=P0({x:540+s*238+12*Math.sin(V*2.1+s),y:1640-34*Math.abs(C)*slow,k:s>0?.93:.87,sq:1+.03*Math.cos(ph*2),face:-s,near:-s,turn:-.32*s+.12*Math.sin(V*3),lean:.05*S,mw:70,mh:40+8*Math.sin(V*15),mc:.9,brow:.7,hr:.05*Math.sin(V*5.6),eye:{open:.8,lx:-.5*s,ly:-.35,lid:0}});
 p.fl=[-6,-150*Math.max(0,S)];p.fr=[6,-150*Math.max(0,-S)];p.al={p:[-196+50*Math.max(0,-S),-500-150*-S],via:[-262,-560],r:-1.2+S*.4,o:.15,f:-1};p.ar={p:[196-50*Math.max(0,S),-500-150*S],via:[262,-560],r:-1.9+S*.4,o:.15,f:1};
 if(V>8.2&&V<9.0){const u=on(V,8.3,8.95,.15),q=s>0?'ar':'al';p[q]={p:[L(p[q].p[0],s*250,u),L(p[q].p[1],-1010,u)],via:[s*L(262,300,u),L(-560,-760,u)],r:-1.57+s*.3,o:L(.15,.6,u),f:s}}
 for(const t of T.hits){const i=T.hits.indexOf(t),me=(i%2?1:-1)==s;if(me){const h=Math.exp(-(((V-t)/.085)**2));p.y-=46*h;p.sq+=.05*h;p.eye.ly=-.8}}
 if(V>T.off[1]){const u=ss((V-T.off[1])/.3);p.mh*=1-.8*u;p.mc=L(.9,-.4,u);p.mw=L(70,36,u);p.brow=1.3;p.angry=-.7*u;p.eye={open:1.1,lx:0,ly:0,lid:.1}}
 blink(p,V,[6.1+s*.2]);return p}
// --- the old men
function old(V,s){const w=z01(V,T.walk,T.there+(s<0?.12:0)),near0=V<T.there+.12,p=P0({x:540+s*L(760,250,1-(1-w)**1.4),y:1560,k:s>0?.86:.82,face:-s,near:-s,turn:-.6*s,mw:36,mh:0,mc:-.25,brow:.8,angry:-.6,hy:-16,puff:.93,dip:30,eye:{open:.85,lx:-.5*s,ly:.5,lid:.3}});
 const br=Math.sin(V*(V<T.hush?7.5:3)+s),tired=V<T.hush?1:.35;p.sq=1+.018*br*tired;p.lean=-.17*s;p.hr=-.05*s;
 p.al={p:[-196,-400],via:[-232,-540],r:1.7,o:.4};p.ar={p:[196,-400],via:[232,-540],r:1.45,o:.4};
 if(w>0&&w<1){const f=V*7.5+s;p.fl=[34*Math.sin(f),-26*Math.max(0,Math.cos(f))];p.fr=[-34*Math.sin(f),-26*Math.max(0,-Math.cos(f))];p.y-=6*Math.abs(Math.cos(f));p.hr+=.04*Math.sin(f)}
 // hand on the back, mouth open for air
 const a=on(V,T.walk,T.hush+.3,.3);if(a){p.mh=16+9*br;p.mw=32;p.mc=-.1;p.brow=1.1;const back=s>0?'ar':'al';p[back]={p:[s*L(196,92,a),L(-400,-470,a)],via:[s*290,-520],r:s>0?2.8:.3,o:.4,f:s}}
 // each tries to shoot and the leg will not go
 const t=s>0?T.tryR:T.tryM,k=key([[t-.1,0],[t+.18,1],[t+.3,.8],[t+.55,0]],V);if(k){const q=s>0?'fl':'fr';p[q]=[s*70*k,-52*k];p.lean+=s*.12*k}
 const o=on(V,t+.24,T.hush-.05,.1);if(o){p.eye={open:.12,lx:0,ly:0,lid:0};p.mw=46;p.mh=22;p.mc=-.6;p.angry=1.1*o;p.dip=30+34*o;p.lean=-.27*s;p.sweat=V;const kn=s>0?'al':'ar';p[kn]={p:[-s*70,-320],via:[-s*230,-480],r:1.6,o:.6,f:-s}}
 // silence: the ball, each other, a smile
 if(V>T.hush){const lk=ss((V-T.look)/.35)*(1-ss((V-T.push+.45)/.3)),sm=ss((V-T.smile)/.5);p.mh=0;p.mw=L(34,56,sm);p.mc=L(-.1,.8,sm);p.eye={open:.95,lx:-.6*s,ly:L(.85,-.05,lk),lid:L(.3,.42,sm)};p.angry=-.7;p.brow=L(.5,.9,sm);p.turn=L(-.45,-.72,lk)*s;p.hr=L(-.07,.0,lk)*s;p.lean=-.12*s;p.dip=26}
 // together
 const u=key([[T.push-.4,0],[T.push-.14,1],[T.push+.08,-1],[T.push+.6,0]],V);if(u){const q=s>0?'fl':'fr';p[q]=u>0?[s*34*u,-22*u]:[-s*96*-u,-20*-u]}
 blink(p,V,[14.4,15.75]);return p}
function clapper(V,s){const c=V>T.clap?Math.abs(Math.sin((V-T.clap)*8.5+s)):1,o=ss((V-T.clap+.2)/.25),p=P0({x:540+s*362,y:1262,k:s>0?.62:.59,face:-s,near:-s,turn:-.3*s,mw:58,mh:18*o,mc:.9,brow:.8,angry:-.6,hy:-10,puff:.95,dip:18,hr:-.05*s+.03*Math.sin(V*6+s),sq:1+.012*Math.sin(V*8.5+s),eye:{open:.85,lx:-.45*s,ly:.3,lid:.35}});
 const x=L(30,135,c);p.al={p:[L(-196,-x,o),L(-400,-545,o)],via:[-275,-500],r:L(1.7,-.75,o),o:.25,f:1};p.ar={p:[L(196,x,o),L(-400,-545,o)],via:[275,-500],r:L(1.45,-2.4,o),o:.25,f:-1};blink(p,V,[17.6,19.3+s*.1]);return p}
function lamine(V){const a=V-T.see,p=P0({x:540,y:1690,k:.9,sq:1+.007*Math.sin(V*4),turn:.5,near:1,mw:40,mc:.2,eye:{open:1,lx:.7,ly:-.1,lid:.05},al:{p:[-224,-446],r:1.7,o:.4},ar:{p:[224,-446],r:1.45,o:.4}});
 if(V>T.feet){const d=ss((V-T.feet)/.2);p.turn=L(.5,-.12,d);p.eye.lx=L(.7,-.1,d);p.eye.ly=L(-.1,.95,d);p.hr=.06*d}
 if(a>0){const up=ss((a-.95)/.35);p.eye={open:1.5,lx:0,ly:L(.95,0,up),lid:0};p.brow=1.7;p.sq+=.06*hit(V,T.see,6,22);p.mw=L(34,64,up);p.mh=L(18,34,up);p.mc=L(.1,.9,up);p.turn=L(-.12,0,up);p.hr=.06*(1-up);const h=ss(a/.2);p.al={p:[L(-224,-216,h),L(-446,-400,h)],via:[-246,-570],r:2.3,o:1,f:1};p.ar={p:[L(224,216,h),L(-446,-400,h)],via:[246,-570],r:.8,o:1,f:-1}}
 {const c=ss((V-T.foot-.05)/.18),q=ss((V-T.grin)/.25);if(c>0){p.turn=L(0,-.6,c);p.eye={open:L(1.5,1,q),lx:-.75,ly:L(.7,-.1,q),lid:.22*q};p.mw=L(34,60,q);p.mh=L(10,24,q);p.mc=L(-.2,.85,q);p.brow=L(1.5,.4,q);p.angry=1.0*q;p.hr=-.05*q;p.sq+=.05*hit(V,T.foot,7,24)}}
 blink(p,V,[17.15]);return p}
const cam=(x,y,z,j,V)=>{g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b1130';g.fillRect(0,0,W,H);g.translate(W/2+Math.sin(V*95)*20*j,H/2+Math.cos(V*83)*24*j);g.scale(z,z);g.translate(-x,-y)};
function rays(x,y,V,o){g.save();g.translate(x,y);g.rotate(V*.7);g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){g.rotate(Math.PI/7);const q=g.createLinearGradient(0,0,1300,0);q.addColorStop(0,`rgba(255,215,100,${.42*o})`);q.addColorStop(1,'rgba(255,215,100,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(1300,-110);g.lineTo(1300,110);g.fill()}g.restore()}
const confetti=V=>{for(let i=0;i<64;i++){const y=((V*(250+160*hsh(i,2))+hsh(i)*2200)%2200)-250,x=-60+1200*hsh(i,5)+40*Math.sin(V*3+i);at(x,y,()=>{g.fillStyle=['#ffd24a','#ff6a7e','#6ec8ff','#fff','#7fe39a'][i%5];g.fillRect(-9,-14,18,28)},V*4+i,Math.cos(V*7+i),1)}};
function film(V){
 if(V<T.flash){ // 1. rain
  const e=V-T.slip,up=e>0?ss(e/(T.flash-T.slip)):0,j=[T.yank+.1,T.fly+.1].reduce((a,t)=>a+(V>t?.7*Math.exp(-(V-t)*8):0),e>0?1.3*Math.exp(-e*7):V>T.both+.2?.10+.25*ss((V-T.both-.2)/.55):0);
  const B=bpos(V),by=e<0?B[1]:L(BY0,430,1-(1-up)**2),bx=e<0?B[0]:540,G=ss((V-T.gold+.25)/.35),tight=V<T.slip?ss((V-T.both)/.75):1-ss(e/.25);cam(540,L(L(1110,1190,tight),600,up),L(.97,1.3,up)+.14*tight,j,V);put(street);
  g.globalCompositeOperation='lighter';const q=g.createRadialGradient(880,310,10,880,310,620);q.addColorStop(0,'rgba(255,220,130,.55)');q.addColorStop(1,'rgba(255,220,130,0)');g.fillStyle=q;g.fillRect(-300,-300,1700,1700);g.globalCompositeOperation='source-over';
  const M=kid(V,-1),R=kid(V,1);shd(M.x,1580,150,.4);shd(R.x,1580,150,.4);if(G>0)rays(bx,by,V,G);
  const O=[[M,KM,-1],[R,KR,1]];if(liftM(V)>.3)O.reverse();const st=stretch(V);
  if(e>=0)ball(bx,by,L(112,72,up),V*(6+8*up),G,1);for(const[p,K]of O)small(p,V,K);
  if(e<0){at(B[0],B[1],()=>ball(0,0,112,tug(V)*.6,0,1),0,st,1/Math.sqrt(st));if(st>1.6)for(const q of[-1,0,1])line([[B[0]-90*st,B[1]+q*34],[B[0],B[1]+q*20],[B[0]+90*st,B[1]+q*34]],4,'rgba(70,50,30,.5)');
   for(const[p,K,s]of O)at(p.x,p.y,()=>{const a=s>0?p.al:p.ar;hand(a.p[0],a.p[1],a.r,a.o,K.S,.98,a.f)},p.rot,p.k)}
  else if(e<.35){g.globalAlpha=1-e/.35;star(540,BY0,420*back(e/.12),.2,'#fff6c9');g.globalAlpha=1}
  splash(V,T.yank+.02,300,1580,.9);splash(V,T.fly+.02,800,1580,.9);splash(V,T.both-.02,820,1580,.8);splash(V,T.slip+.24,240,1590,1.25);splash(V,T.slip+.28,850,1590,1.25);splash(V,.12,760,1585,.7);
  rain(V);if(V>T.slip&&V<T.slip+.1){g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(225,235,255,.35)';g.fillRect(0,0,W,H)}
  const f=ss((V-T.flash+.3)/.28);if(f>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(255,248,215,${f})`;g.fillRect(0,0,W,H)}return}
 if(V<T.cut){ // 2 and 3. the same stadium, full and then empty
  const ls=lampsAt(V),l=ls.reduce((a,b)=>a+b,0)/3,run=V<T.land-.1,push=ss((V-T.hush)/1.0)*(1-ss((V-T.push+.35)/.4)),z=run?1.0+.05*z01(V,5,9):1.02+.27*push,sk=T.hits.reduce((a,t)=>a+(V>t?.14*Math.exp(-(V-t)*12):0),0)+T.off.reduce((a,t)=>a+(V>t?.3*Math.exp(-(V-t)*9):0),0);cam(540,run?980:L(980,925,push),z,run?sk:0,V);
  const li=run?l:0,moon=run?0:ss((V-T.land+.1)/.5);put(DARK);if(li>0){g.globalAlpha=li;put(LIT);g.globalAlpha=1}lamps(ls,V);const ph=run?(V-5)*3.2-(V>9?(V-9)**2*1.2:0):.4;grass(ph,Math.max(li,.42*moon));
  if(run){const cnt=T.hits.filter(t=>V>t+.22).length,last=T.hits.filter(t=>V>t+.22).pop()||0,gr=.34+.062*cnt+.03*hit(V,last+.22,7,24);shd(120,1290,300);shd(960,1290,300);pile(105,1285,gr);pile(975,1285,gr);
   const HP=[[322,560],[764,400]],H0=T.hits;let bx=540,by=430;if(V<H0[0]){const u=z01(V,T.flash,H0[0]);bx=L(540,HP[0][0],u);by=L(430,HP[0][1],u*u)}else for(let i=0;i<H0.length;i++)if(V>=H0[i]){const nx=H0[i+1]||T.off[1],u=z01(V,H0[i],nx),a=HP[i%2],b=H0[i+1]?HP[(i+1)%2]:[540,300];bx=L(a[0],b[0],u);by=L(a[1],b[1],u)-4*(H0[i+1]?130:40)*u*(1-u)}
   const fall=ss((V-T.off[1])/.75),gold=1-ss((V-T.off[1])/.5);if(V>T.off[1])by=L(300,1240,fall*fall);
   if(gold>0)rays(bx,by,V,.5*gold*l);const M=champ(V,-1),R=champ(V,1);shd(M.x,1655,170);shd(R.x,1655,170);{const o=V>T.off[1]+.02;ronaldo(M,V,o?OM:PM);ronaldo(R,V,o?OR:PR)}if(l>.3)confetti(V);T.hits.forEach((t,i)=>{const s=i%2?1:-1,h=HP[i%2],e=V-t;if(e>0&&e<.24){star(h[0],h[1]+50,170*back(e/.1)*(1-ss((e-.1)/.14)),.3,'#fff6c9');const u=e/.24;cup(L(h[0],540+s*440,u),L(h[1]+40,1285-880*gr,u)-120*Math.sin(u*3.14)+90,.75,i%3,s*u*6)}});ball(bx,by,62,V*5,gold,0);if(gold>.5)for(let i=0;i<5;i++)star(bx+130*Math.cos(V*2+i*1.26),by+120*Math.sin(V*2.6+i*1.26),26*Math.abs(Math.sin(V*5+i)),V);
   const dk=.62*(1-l)*1+.3*ss((V-T.off[2])/.3);g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(5,8,28,${Math.min(1,V>T.off[2]?.62+.38*ss((V-T.off[2]-.05)/.25):dk)})`;g.fillRect(0,0,W,H)}
  else{ // one pale pool of light, dust, the ball rolls out of its last bounce
   const q=g.createRadialGradient(540,1540,40,540,1500,760);q.addColorStop(0,'rgba(190,210,255,.42)');q.addColorStop(1,'rgba(190,210,255,0)');g.save();g.translate(0,900);g.scale(1,.4);g.translate(0,-0);g.fillStyle=g.createRadialGradient(540,1600,40,540,1600,760);g.fillStyle=q;g.restore();g.fillStyle='rgba(170,195,255,'+.10*moon+')';g.beginPath();g.moveTo(430,-300);g.lineTo(650,-300);g.lineTo(1120,1640);g.lineTo(-40,1640);g.fill();g.fillStyle='rgba(190,212,255,'+.20*moon+')';g.beginPath();g.ellipse(540,1585,560,120,0,0,7);g.fill();
   for(let i=0;i<22;i++){const x=200+680*hsh(i)+30*Math.sin(V*.6+i),y=(1500*hsh(i,4)+V*24)%1500;g.fillStyle='rgba(225,235,255,'+.4*moon*hsh(i,6)+')';g.beginPath();g.arc(x,y,3+3*hsh(i,7),0,7);g.fill()}
   const r=z01(V,T.land,T.stop),e=1-(1-r)**2,R_=old(V,1),M_=old(V,-1);let bx=L(250,540,e)-16*hit(V,T.tryR+.2,4,17)+16*hit(V,T.tryM+.2,4,17),by=1535-150*Math.abs(Math.sin(r*Math.PI*2.2))*(1-r)**1.6,br=50,ba=e*6;
   if(V>T.push){const u=z01(V,T.push,T.cut),k=u*u*.6+u*.4;by=L(1535,1800,k);br=L(50,92,k);ba+=u*6}
   {const o=on(V,T.ghost,T.push-.35,.35);if(o>0){const m=g;g=GX;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(.8,0,0,.8,108,0);const v=T.yank+.1+((V-T.ghost)*1.05);for(const[K,s]of[[KM,-1],[KR,1]]){const p=kid(Math.min(v,T.both-.2),s);p.angry=0;p.mc=.95;p.mw=64;p.mh=30;p.jaw=0;p.sweat=0;p.brow=.8;p.eye={open:.9,lx:-.5*s,ly:.1,lid:0};small(p,V,K)}const q=Math.min(v,T.both-.2),B=bpos(q),st=stretch(q);at(B[0],B[1],()=>ball(0,0,112,tug(q)*.6,0,1),0,st,1/Math.sqrt(st));g=m;
    const y=455-8*Math.sin(V*2);g.save();g.globalAlpha=o;const c=g.createRadialGradient(540,y,40,540,y,330);c.addColorStop(0,'rgba(255,232,165,.62)');c.addColorStop(.7,'rgba(255,225,150,.28)');c.addColorStop(1,'rgba(255,225,150,0)');g.fillStyle=c;g.beginPath();g.ellipse(540,y,430,250,0,0,7);g.fill();g.globalAlpha=.88*o;g.drawImage(GC,0,340,1080,960,540-252,y-250,504,448);g.restore()}}
   shd(M_.x,1572,150,.45);shd(R_.x,1572,150,.45);shd(bx,1535+(V>T.push?by-1535:0)+br-2,br*.95,.45);ronaldo(M_,V,OM);ronaldo(R_,V,OR);ball(bx,by,br,ba,0,1);
   // breath in the cold air
   if(V<T.hush+.4)for(const p of[M_,R_])for(let i=0;i<3;i++){const u=(V*1.2+i/3+(p===R_?.4:0))%1,s=p===R_?-1:1;g.fillStyle=`rgba(230,238,255,${.35*(1-u)*(p.mh>4)})`;g.beginPath();g.arc(p.x+s*(90+120*u),p.y-p.k*850-40*u,12+34*u,0,7);g.fill()}
   const f=1-ss((V-T.land+.1)/.45);if(f>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(5,8,28,${f})`;g.fillRect(0,0,W,H)}}
  const f=1-ss((V-T.flash)/.35);if(f>0){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(255,248,215,${f})`;g.fillRect(0,0,W,H)}return}
 // 4. the next one
 {const ls=lampsAt(V),l=ls.reduce((a,b)=>a+b,0)/3;cam(540,985,1.02+.05*z01(V,T.cut,TOTAL),.15*ls.reduce((a,b,i)=>a+(V>T.on[i]?Math.exp(-(V-T.on[i])*9):0),0)+(V>T.foot?.5*Math.exp(-(V-T.foot)*8):0),V);put(DARK);if(l>0){g.globalAlpha=l;put(LIT);g.globalAlpha=1}lamps(ls,V);grass(.4,Math.max(.45,l));
  const u=z01(V,T.cut,T.feet),e=1-(1-u)**1.8,bx=L(300,410,e),by=L(1290,1668,e),br=L(34,66,e),gl=.85*ss((V-T.see-.3)/.5);
  shd(178,1270,100);shd(902,1270,100);for(const[q,K]of[[-1,OM],[1,OR]]){const c=clapper(V,q);ronaldo(c,V,K);if(V>T.clap-.1)at(c.x,c.y,()=>{for(const a of[c.al,c.ar]){limb([[a.via[0]*.86,a.via[1]-8],[L(a.via[0],a.p[0],.55),L(a.via[1],a.p[1],.4)+14],a.p],[54,50,40],K.S);hand(a.p[0],a.p[1],a.r,a.o,K.S,1.08,a.f)}},0,c.k*(1/c.sq**.5),c.k*c.sq)}const p=lamine(V);shd(540,1705,180);shd(bx,by+br-2,br*.95);if(gl>0)rays(bx,by,V,.3*gl);ronaldo(p,V,YM);ball(bx,by,br,e*11,gl,1-gl>.5?1:0);if(gl>.4)for(let i=0;i<4;i++)star(bx+105*Math.cos(V*2+i*1.57),by-20+95*Math.sin(V*2+i*1.57),24*Math.abs(Math.sin(V*5+i)),V,'#fff3b8');if(l>.9)confetti(V);const F=back((V-T.foot+.16)/.2);if(V>T.foot-.16){const fx=L(40,404,F),fy=L(1470,1606,F)-(V<T.foot?40:0);limb([[-90,1150],[L(-20,120,F),1330],[fx-70,fy-70]],[104,86,62],'#c98a5e');limb([[L(-30,128,F),1352],[L(0,215,F),1440],[fx-64,fy-30]],[78,74,52],'#f2f4fb',{cap:0});at(fx-64,fy,()=>shape([[-38,-30],[-12,-52],[16,-44],[54,-28],[104,-16],[116,8],[104,20],[0,20],[-36,18]],'#ff5a4e',{sh:1,sy:-9}),.02)}}}
const GC=document.createElement('canvas');GC.width=W;GC.height=H;const GX=GC.getContext('2d');
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,T});
const fast=V=>near(V,T.slip,.05,.5)||near(V,T.push,.1,.3)||(V>5.3&&V<9.9);
window.draw=V=>{const n=fast(V)?4:1;for(let k=0;k<n;k++){g=MG;g.save();film(V+k*.5/60/n);g.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;g=AX;g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(540,960,720,540,960,1260);v.addColorStop(0,'rgba(5,5,30,0)');v.addColorStop(1,'rgba(5,5,30,.42)');g.fillStyle=v;g.fillRect(0,0,W,H);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#8fcfe6';g.fillRect(0,0,W,H);[[KM,KR],[PM,PR],[OM,OR]].forEach((r,j)=>r.forEach((C,i)=>{const p=P0({turn:i?-.2:.2,mw:50,mh:j==1?30:0,mc:.7,eye:{open:1,lx:0,ly:0,lid:j==2?.3:0}});at(290+i*500,430+j*600,()=>C.head(p,C.S,C.Sd),0,1.25)}));return cv.toDataURL('image/jpeg',.94)};
