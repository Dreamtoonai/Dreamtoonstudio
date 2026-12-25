// Camera, captions and score board
const RX_=v=>v<2?-.35:L(XR,-.35,ss((v-21.2)/1.5));
const RP={id:'R',hz:1.24,n:7,k:1,path:v=>[RX_(v),ZP('R',v)]},MP={id:'M',hz:1.24,n:10,k:0,path:v=>[XM,ZP('M',v)]};
const mix=(a,b,u)=>a.map((q,i)=>L(q,b[i],u));
// each shot: [until, fn(v,u,R,M) -> {c:[eye,look,zoom],roll,dof}]
const HK=.95; // the opening face-off lasts this long
const HOOK=(R,a)=>({c:[[Math.sin(a)*4.9+R[0]*.6,.8,ZG-Math.cos(a)*4.6+.4],[R[0]*.45,2.2,ZG+.3],1390],roll:a*.06,dof:0});
const SH=[
[HK,(v,u,R)=>HOOK(R,L(-.3,.0,u))],
[2.0,(v,u,R)=>{const q=1-(1-u)**2.2,a=L(-.75,.12,q),d=L(5.2,2.35,q);return{c:[[Math.sin(a)*d+R[0]*.7,L(.55,1.75,q),ZG-Math.cos(a)*d+.75],[R[0]*.95,L(1.9,2.3,q),R[1]],1180],roll:L(-.16,.04,q),dof:0}}],
[2.75,(v,u,R)=>({c:[[0,2.6,R[1]+6],[0,1.4,R[1]-8],L(900,620,Math.sin(u*Math.PI))],roll:Math.sin(u*Math.PI*2)*.12})],
[3.75,(v,u,R)=>({c:[[XR+L(1.5,2.3,u),L(.55,1.0,u),R[1]+L(3.0,2.2,u)],[XR+.15,1.15,R[1]-1.2],1050],roll:L(.08,-.02,u)})],
[WALL[0].t+.42,(v,u,R,M)=>({c:[[L(1.0,-.3,u),L(1.2,1.5,u),R[1]-L(3.4,4.4,u)],[L(.1,-.2,u),1.15,L(R[1],M[1],.35)],L(1150,1000,u)],roll:L(-.05,.03,u)})],
[8.2,(v,u,R,M)=>({c:[[L(2.2,1.3,ss(u)),L(.75,1.7,u),R[1]-L(3.2,3.9,u)],[L(-.34,-.45,u),1.2,R[1]+2.1],L(930,1050,u)],roll:L(.07,-.03,u)})],
[9.5,(v,u,R,M)=>({c:[[XM+L(.9,-.35,ss(u)),L(1.0,1.4,u),M[1]-L(2.9,2.3,u)],[XM,1.3,M[1]],L(1150,1250,u)],roll:L(.07,-.04,u),dof:5})],
[10.6,(v,u,R,M)=>({c:[[2.85,L(.7,1.0,u),(R[1]+M[1])/2-L(1.0,2.0,ss(u))],[-.1,1.2,(R[1]+M[1])/2],L(760,900,u)],roll:L(.08,.0,u)})],
[11.6,(v,u,R,M)=>({c:[[L(.55,.1,ss(u)),1.3,R[1]-L(3.6,3.1,ss(u))],[-.08,1.3,(R[1]+M[1])/2],L(1150,1230,ss(u))],roll:L(-.03,.03,u),dof:6})],
[13.0,(v,u,R,M)=>({c:[[L(-2.6,1.8,ss(u)),L(4.4,2.7,u),R[1]+L(5.4,6.6,u)],[0,.9,R[1]-2.0],L(980,1040,u)],roll:L(.1,-.05,u)})],
[14.35,(v,u,R,M)=>({c:[[L(.3,-.55,u),L(1.0,1.4,u),-500*K-L(5.2,5.0,u)],[-.25,1.62,-500*K],1060],roll:L(-.05,.03,u)})],
[16.0,(v,u,R,M)=>({c:[[L(-2.6,-1.6,u),L(.8,1.9,u),M[1]+L(2.5,3.3,u)],[L(.4,0,u),1.15,M[1]-3],1000],roll:L(-.07,.03,u)})],
[17.35,(v,u,R,M)=>({c:[[L(2.4,.5,ss(u)),L(.75,1.4,u),R[1]-L(2.6,3.3,ss(u))],[-.1,1.2,L(R[1],M[1],.5)],1080],roll:L(.08,-.03,u)})],
[19.65,(v,u,R,M)=>({c:[[L(2.4,.9,u),L(.8,1.7,u),M[1]+L(2.4,3.2,u)],[L(0,-.3,u),1.2,R[1]-1.5],1020],roll:L(-.06,.05,u)})],
[20.9,(v,u,R)=>({c:[[L(-1.2,-.5,u),L(.9,1.4,u),-900*K-L(5.2,5.0,u)],[-.25,1.62,-900*K],1060],roll:L(.06,-.03,u)})],
[22.9,(v,u,R)=>({c:[[R[0]+L(1.3,.5,u),L(.6,1.5,ss(u)),R[1]+L(2.7,4.2,u)],[L(R[0],0,u),L(1.2,2.0,u),R[1]-4],L(1000,1080,u)],roll:L(.07,0,u)})],
[TOTAL,(v,u,R)=>HOOK(R,L(.95,-.3,ss(u)))]];
const CUT=SH.slice(0,-1).map(s=>s[0]);
const SHAKE=[...WALL.map(w=>[w.t,w.n==500||w.n==900?1.4:.7]),[3.7,.6],[10.7,.8]];
// runners seen as growing shadows through the paper, just before the hit
const SQ=mkc(W,H),SX=SQ.getContext('2d');
function shade(w,V,showM){const m=g.getTransform(),main=g;SX.setTransform(1,0,0,1,0,0);SX.globalCompositeOperation='source-over';SX.clearRect(0,0,W,H);SX.setTransform(m);g=SX;
 if(showM)player(MP,V,{hd:Math.PI,run:1,ph:-MP.path(V)[1]*1.95+1});player(RP,V,{hd:Math.PI,run:1,ph:-RP.path(V)[1]*1.75});g=main;
 SX.setTransform(1,0,0,1,0,0);SX.globalCompositeOperation='source-in';SX.fillStyle='#1a0f3a';SX.fillRect(0,0,W,H);const d=cl(RP.path(V)[1]-w.z,0,6);
 g.save();poly([[-PW,.04,w.z],[PW,.04,w.z],[PW,PH,w.z],[-PW,PH,w.z]],'rgba(0,0,0,0)');g.clip();g.setTransform(1,0,0,1,0,0);g.globalAlpha=L(.72,.2,d/6);g.filter=`blur(${2+d*2.5}px)`;g.drawImage(SQ,0,0);g.restore()}
function film(V){VT=V;let k=0;while(V>=SH[k][0]&&k<SH.length-1)k++;const a=k?SH[k-1][0]:0,R=RP.path(V),M=MP.path(V),q=SH[k][1](V,cl((V-a)/(SH[k][0]-a)),R,M);
 let j=0;for(const[t,p]of SHAKE)if(V>t&&V>2.75)j+=p*Math.exp(-(V-t)*6);const air=V<=2.0||V>TOTAL-1.15,still=V<2;
 const h=[Math.sin(V*92)*.05*j+Math.sin(V*6.3)*.012,Math.cos(V*81)*.05*j+Math.sin(V*8.1)*.01,0];CAMX={roll:(q.roll||0),zoom:1+.05*j,dof:q.dof||0};setCam(add(q.c[0],h),add(q.c[1],h),q.c[2]);
 S={pl:[RP,MP],tg:1e9,to:[0,1,-1e6],ball:[['p',0,1e9,[0,0,-1e6]]],w:''};
 const lp=V<=2?1:ss((V-(TOTAL-1.15))/1.15),hop=air?.5*lp:0,W12=V>8&&V<11.6?ss((V-8)/.5):0,mp=W12||(V>16.3&&V<17.4?.7:.15),rp=V<=2||V>21?.9:V>12.7&&V<14.4?.8:.2;
 const rm=air?1:V>10.7&&V<11.6?2:0,mm=V>9.6&&V<11.6?1:V>19.3||V<2?2:0;
 const it=[{p:R,star:1,d:()=>player(RP,V,{hd:Math.PI,run:air?.0:1,ph:-R[1]*1.75,mood:rm,...(air&&hop>.02?{hop,wide:lp}:{})})}];
 const showM=yr(V)>=2004.95;if(showM)it.push({p:M,star:1,d:()=>player(MP,V,{hd:Math.PI,run:1,ph:-M[1]*1.95+1,mood:mm})});
 it.push({p:[R[0],R[1]+.05],d:()=>trail('R',V,rp)});if(showM)it.push({p:[M[0],M[1]+.05],d:()=>trail('M',V,mp)});
 if(!air)for(const[x,z,n]of[[R[0],R[1],1],...(showM?[[XM,M[1],2]]:[])])it.push({p:[x,z-.62],d:()=>{const e=.12*Math.sin(-z*1.75*.9+n),b=[x+.12,.17+Math.abs(e)*.3,z-.68+e],s=P([b[0],0,b[2]]),p=P(b);if(!p||p[2]>1500)return;g.fillStyle='rgba(0,25,8,.45)';g.beginPath();g.ellipse(s[0],s[1],s[2]*.2,s[2]*.07,0,0,7);g.fill();ballAt(p[0],p[1],p[2]*.18,-z*4)}});
 for(const w of WALL)if(Math.abs(w.z-C.p[2])<62)it.push({p:GOAL('R',V)*K<w.n*K-1e-6?[R[0],w.z-.45]:[0,w.z],d:()=>{wall(w,V);if(GOAL('R',V)*K<w.n*K-1e-6&&C.p[2]<w.z-.3)shade(w,V,showM)}});
 if(Math.abs(ZG-C.p[2])<75)it.push({p:[0,ZG],d:()=>gate(V)});
 if(showM&&V-3.7<.5&&V>3.7)it.push({p:[M[0],M[1]-.01],d:()=>burst([XM,1,M[1]],(V-3.7)*.6,0)});
 world(V*1,V,j>.15||air?1:.35,it.filter(i=>vw([i.p[0],.8,i.p[1]])[2]>.75))}
// ---------- score board
const CO={R:'#ff4650',M:'#46b9ff'};
function card(k,x,V){const n=V>10.7&&V<11.6?{R:329,M:319}[k]:Math.round(GOAL(k,V)),l=k=='M'?-1:1,big=V<2?1:0;g.fillStyle='rgba(7,8,34,.92)';RR(x,120,400,178,38);g.fill();g.lineWidth=6;g.strokeStyle=CO[k];g.stroke();const cx=k=='M'?x+88:x+312;g.beginPath();g.arc(cx,209,72,0,7);g.fillStyle=CO[k];g.fill();g.save();g.beginPath();g.rect(cx-90,100,180,197);g.clip();face(k,cx,212,60,0,V>9.6&&V<11.6&&k=='M'?1:V>20.9&&k=='R'?1:0);g.restore();
 const tx=k=='M'?x+272:x+128;txt(k=='M'?'MESSI':'RONALDO',tx,160,44,CO[k],0,215);txt(n,tx,235,96,'#fff',0,215)}
function board(V){card('M',30,V);card('R',650,V);const y=V<2||V>TOTAL-1.2?2026:Math.min(2026,Math.floor(yr(V)+(V>10.7&&V<11.6?-.5:0)));g.fillStyle='#ffd84a';RR(442,138,196,92,24);g.fill();txt(y,540,186,78,'#0a0930');
 const d=V>10.7&&V<11.6?10:Math.round(GOAL('R',V))-Math.round(GOAL('M',V));txt('GAP '+d,540,268,46,d<=12&&V>5?'#7dff8a':'#fff',10);
 // progress to 1,000
 const x0=60,w=960,yy=338;g.fillStyle='rgba(7,8,34,.85)';RR(x0-8,yy-12,w+16,24,12);g.fill();for(const k of['R','M']){g.fillStyle=CO[k];RR(x0,k=='R'?yy-8:yy,w*GOAL(k,V)/1000,8,4);g.fill()}for(const k of['M','R']){g.beginPath();g.arc(x0+w*GOAL(k,V)/1000,yy,13,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=6;g.strokeStyle=CO[k];g.stroke()}}
// [from, to, y, size, colour, text, second line, second colour]
const CAP=[
[2.8,3.68,1290,140,'#ff6a72','RONALDO STARTS','FIRST GOALS IN 2002'],
[3.72,4.9,1290,150,'#5cc4ff','MESSI JOINS','FIRST GOAL IN 2005'],
[WALL[0].t+.05,6.6,1290,140,'#ff6a72','RONALDO LEADS','60 AHEAD AFTER 2008'],
[6.68,8.0,1290,140,'#5cc4ff','MESSI CLOSES IN','GAP DOWN TO 37'],
[8.25,9.45,1290,176,'#5cc4ff','THEN... 2012','MESSI GOES CRAZY'],
[9.5,10.62,1290,200,'#5cc4ff','91 GOALS','IN ONE YEAR'],
[10.7,11.58,1290,176,'#7dff8a','ONLY 10','GOALS APART!'],
[11.7,13.0,1290,150,'#ff6a72','RONALDO: 69','ANSWERS IN 2013'],
[WALL[4].t+.03,14.35,1290,190,'#ffd84a','500!','RONALDO BREAKS IT FIRST'],
[16.3,17.35,1290,150,'#5cc4ff','2019','MESSI CUTS IT TO 24'],
[17.45,18.6,1290,122,'#ff6a72','RONALDO PULLS AWAY','45 AHEAD AFTER 2021'],
[18.68,19.62,1290,122,'#ff6a72','STILL SCORING AT 38','54 GOALS IN 2023'],
[WALL[8].t+.03,20.95,1290,190,'#ffd84a','900!','SEPTEMBER 2024'],
[21.2,22.85,1290,140,'#fff','THE LAST STEP','1,000 IS RIGHT THERE']];
function caps(V){for(const[a,b,y,s,co,t,u]of CAP){if(V<a||V>b)continue;const e=V-a,k=1+.7*Math.exp(-e*15),o=1-ss((V-b+.12)/.12);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.025);g.scale(k,k);txt(t,0,0,s,co,30,880);g.restore();if(u&&e>.14){const q=ss((e-.14)/.14);g.save();g.globalAlpha=o*q;g.translate(540+(1-q)*200,y+s*.5+58);txt(u,0,0,74,'#fff',20,860);g.restore()}}
 const hook=0,last=V>TOTAL-1.75;
 if(hook||last){const e=hook?9:V-(TOTAL-1.75),k=1+.6*Math.exp(-e*12);g.save();g.translate(540,1345);g.scale(k,k);txt('8 GOALS LEFT',0,0,190,'#ffd84a',34,890);g.restore();
  if(hook)txt(V<1.0?'RONALDO: 992 / 1,000':'BUT MESSI NEARLY CAUGHT HIM',540,1468,78,'#fff',20,880);else if(e>.35)txt('WHEN DOES HE HIT 1,000?',540,1468,78,'#fff',20,880)}
 if(last)txt('Goals: club + country, 24 Dec 2026. Counts vary by source.',540,1530,28,'rgba(255,255,255,.85)',6);else if(V>2.75)txt('@Velox90',540,1512,34,'rgba(255,255,255,.75)')}
// opening: both faces fill the screen from the very first frame
function faceoff(V){if(V>=HK)return;const e=Math.exp(-V*11),z=1+.2*e+V*.07,sh=22*Math.exp(-V*7),jx=Math.sin(V*95)*sh,jy=Math.cos(V*83)*sh,out=ss((V-HK+.13)/.13);
 g.save();g.setTransform(1,0,0,1,0,0);
 const half=(up,c1,c2,cx,cy)=>{g.save();g.translate(0,(up?-1:1)*out*1130);g.beginPath();if(up){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,820);g.lineTo(0,1040)}else{g.moveTo(0,1040);g.lineTo(W,820);g.lineTo(W,H);g.lineTo(0,H)}g.clip();
  const G=g.createRadialGradient(cx,cy,60,cx,cy,1050);G.addColorStop(0,c1);G.addColorStop(1,c2);g.fillStyle=G;g.fillRect(0,-1200,W,H+2400);
  g.globalCompositeOperation='screen';for(let i=0;i<34;i++){const a=i*.185+hsh(i,Math.floor(V*24))*.12,r0=330+hsh(i,3)*160,w=.012+hsh(i,Math.floor(V*24),4)*.03;g.fillStyle=`rgba(255,255,255,${.1+.2*hsh(i,7)})`;g.beginPath();g.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);g.lineTo(cx+Math.cos(a-w)*1700,cy+Math.sin(a-w)*1700);g.lineTo(cx+Math.cos(a+w)*1700,cy+Math.sin(a+w)*1700);g.fill()}g.restore()};
 half(1,'#ff5a4e','#7a0718',735,470);half(0,'#5cc8ff','#0b2f86',345,1370);
 const hd=(id,x,y,yaw,m,s)=>{g.save();g.beginPath();if(id=='R'){g.rect(-200,-900,W+400,1870)}else g.rect(-200,820,W+400,1700);g.clip();face(id,x+jx+s*e*30,y+jy+(id=='R'?-1:1)*out*1130,285*z,yaw,m,s*.05);g.restore()};
 hd('M',330,1395,.3,V>.42?1:0,-1);hd('R',745,505,-.3,V>.42?1:0,1);
 const o=(id)=>(id=='R'?-1:1)*out*1130;
 txt('992',285+jx-e*30,520+o('R'),290,'#fff',40,480);txt('RONALDO',285+jx-e*30,330+o('R'),92,'#ffe1dc',22,440);
 txt('937',765+jx+e*30,1400+o('M'),270,'#fff',40,420);txt('MESSI',765+jx+e*30,1215+o('M'),92,'#dff3ff',22,380);
 g.globalAlpha=1-out;g.save();g.translate(540,930);g.rotate(-.2);g.scale(1+.12*e,1+.12*e);g.fillStyle='#0a0930';g.fillRect(-900,-92,1800,184);g.fillStyle='#ffd84a';g.fillRect(-900,-92,1800,10);g.fillRect(-900,82,1800,10);txt('RACE TO 1,000',0,4,150,'#ffd84a',0,980);g.restore();
 if(V<.07){g.globalAlpha=.55*(1-V/.07)*(V>0?1:0);g.fillStyle='#fff';g.fillRect(0,0,W,H)}g.restore()}
function hookText(V){if(V<HK||V>2.75)return;const say=(t,y,s,co,a,b)=>{if(V<a||V>b)return;const q=V-a,k=1+.8*Math.exp(-q*16),o=1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.03);g.scale(k,k);txt(t,0,0,s,co,34,900);g.restore()};
 say('8 GOALS LEFT',1330,190,'#ffd84a',HK,1.5);say('BUT LOOK WHAT',1290,150,'#fff',1.52,2.75);say('MESSI DID...',1455,190,'#5cc4ff',1.6,2.75)}
function tape(V){const u=(V-2)/.75;if(u<0||u>1)return;const s=Math.sin(u*Math.PI);g.save();for(let i=0;i<26;i++){const y=hsh(i,Math.floor(V*60))*H,h=6+hsh(i,2)*46;g.drawImage(AC,0,y,W,h,(hsh(i,Math.floor(V*60),3)-.5)*170*s,y,W,h)}g.fillStyle=`rgba(20,30,90,${.25*s})`;g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<H;y+=8)g.fillRect(0,y,W,3);g.restore();txt('◀◀ REWIND',540,930,170,'#fff',28)}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,walls:WALL,cuts:CUT,caps:CAP.map(c=>c[0])});
window.draw=(V,sub=3)=>{const seg=x=>CUT.findIndex(c=>x<c);if(V<HK-.14)sub=1;for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=seg(vv)==seg(V)&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;
 for(const q of CUT){const d=V-q;if(q>2.8&&d>-.1&&d<.1){const s=1-Math.abs(d)/.1;MG.setTransform(1,0,0,1,0,0);MG.drawImage(AC,0,0);const n=10;for(let k=0;k<n;k++){AX.globalAlpha=1/(k+1);const x=(d<0?1:-1)*s*s*420+(k/n-.5)*s*560;for(const o of[-W,0,W])AX.drawImage(c,x+o,0)}AX.globalAlpha=1}}
 for(const w of WALL){const d=V-w.t;if(d>=0&&d<.09&&V>2.8){g.fillStyle=`rgba(255,255,255,${(w.n==500||w.n==900?.8:.3)*(1-d/.09)})`;g.fillRect(0,0,W,H)}}
 tape(V);faceoff(V);hookText(V);{const b=V<2?0:V<2.75?ss((V-2)/.3):1-ss((V-22.95)/.3);if(b>0){g.save();g.translate(0,-(1-b)*400);board(V);g.restore()}}caps(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#2c5a96';g.fillRect(0,0,W,H);['M','R'].forEach((id,k)=>[[0,0],[0,1],[.5,0],[3.1,0]].forEach(([w,m],i)=>face(id,280+(i%2)*520,260+k*960+(i>1)*470,190,w,m)));return c.toDataURL('image/jpeg',.92)};
