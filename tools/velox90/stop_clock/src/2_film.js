// New Year's Eve, 11:59. Two men hang on the minute hand so that the year cannot end; the party below understands, and joins.
const T={three:2.4,two:2.95,one:3.5,zero:4.05,huh:4.55,back:5.2,tick:5.45,slip:6.25,yam:7.2,see:7.6,sad:8.0,off:8.45,leap:8.85,up:9.25,grab:9.65,laugh:10.2,ney:10.75,haa:11.45,wide:12.15,ask:12.6,loop:14.55};
const CUT=[T.three-.1,T.back,T.slip,T.yam,T.up];const CAST=['M','R','Y','J','E'];
const CAP=[[0,2.1,235,170,'#ffd84a','11:59 PM'],[T.three,T.two,420,430,'#ffffff','3'],[T.two,T.one,420,430,'#ffffff','2'],[T.one,T.zero,420,430,'#ffd84a','1'],[T.huh,T.back,420,300,'#ffffff','…?'],[T.tick+.05,T.slip,235,170,'#ff6a55','NOT YET!'],[T.ask,T.loop+.1,250,165,'#ffd84a','ONE MORE YEAR?']];
// the clock: centre, radius. ANG = how far the minute hand leans back from twelve; every tick steals some, every friend wins some back
const HC=[.95,1.35],HR=6.1,HL_=4.55;
const elast=(V,t)=>V<t?0:1-Math.exp(-(V-t)*9)*Math.cos((V-t)*20);
const ANG=V=>{let a=.235-.02*pulse(V,.55,5)-.02*pulse(V,1.35,5)-.06*elast(V,T.tick)-.075*elast(V,T.slip)+.07*elast(V,T.grab)+.05*elast(V,T.ney)+.05*elast(V,T.haa);return L(a,.235,at(V,T.loop,TOTAL))+.004*Math.sin(V*31)};
const tip=V=>{const a=ANG(V);return[HC[0]-Math.sin(a)*HL_,HC[1]+Math.cos(a)*HL_,-.05]};
const flip=V=>(.2*elast(V,T.tick)+.22*elast(V,T.slip)+(V>T.slip?.02*Math.sin(V*40):0))*(1-at(V,T.grab,T.grab+.35));
function year(f){const S_=t=>T1(t,-.03,.0,.6,'#ffffff',0),half=(top,fn)=>{g.save();g.beginPath();g.rect(-.76,top?-.34:0,1.52,.34);g.clip();fn();g.restore()};
 half(1,()=>S_(f>.01?'2027':'2026'));half(0,()=>S_('2026'));if(f>.01&&f<.5){g.save();g.scale(1,Math.cos(f*Math.PI));g.fillStyle='#262c46';g.fillRect(-.76,-.34,1.52,.34);half(1,()=>S_('2026'));g.restore()}g.fillStyle='rgba(0,0,0,.55)';g.fillRect(-.76,-.015,1.52,.03)}
const ROM=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
function night(V){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#0a1238');G.addColorStop(.6,'#2b2a72');G.addColorStop(1,'#6b3f86');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);
 for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.25+.6*hsh(i,3)})`;g.beginPath();g.arc(hsh(i,1)*W,hsh(i,2)*H,1.5+hsh(i,4)*2.5,0,7);g.fill()}}
function town(y0=0){flat(0,y0,-9,()=>{for(let i=-16;i<17;i++){const h=2.2+hsh(i,7)*3.6,x=i*1.15;box(x,-h+1,1.2,h+9,.02,i%2?'#1b2050':'#232864',O,.05);for(let r=0;r<Math.floor(h/.55);r++)for(let c=0;c<3;c++)if(hsh(i*7+c,r)>.35){g.fillStyle='#ffcf6a';g.fillRect(x+.16+c*.32,-h+1.25+r*.55,.17,.25)}}})}
function clock(V){flat(HC[0],HC[1],-.6,()=>{const R=HR;
 const ring=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
 ring(R+.62,O);ring(R+.55,'#7a4a2a');ring(R+.36,'#d99a3c');ring(R+.2,'#8a5a2c');ring(R+.06,O);
 const G=g.createRadialGradient(-.8,-3.6,.4,0,0,R);G.addColorStop(0,'#fffbe6');G.addColorStop(.6,'#ffeeb8');G.addColorStop(1,'#eebf6c');ring(R,G);
 for(let i=0;i<60;i++){g.save();g.rotate(i*Math.PI/30);g.fillStyle='#3b2416';g.fillRect(-(i%5?.03:.07),-R+.14,i%5?.06:.14,i%5?.2:.34);g.restore()}
 for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.translate(0,-R+1.0);T1(ROM[i],0,.3,.85,'#3b2416',0);g.restore()}
 // the year in its window: the next one is already on its way
 g.save();g.translate(-2.28,-2.0);g.rotate(-.05);g.scale(.8,.8);box(-.86,-.44,1.72,.88,.1,'#7a4a2a',O,.1);box(-.76,-.34,1.52,.68,.05,'#14182c',O,.03);year(flip(V));g.restore()});
 }
function hand(V){const t=tip(V),a=Math.atan2(HC[0]-t[0],t[1]-HC[1]);
 const one=(ang,l,w,z)=>flat(HC[0],HC[1],z,()=>{g.rotate(ang);g.beginPath();g.moveTo(-w,.6);g.lineTo(-w*.8,-l+.62);g.lineTo(-w*2.6,-l+.55);g.lineTo(0,-l-.12);g.lineTo(w*2.6,-l+.55);g.lineTo(w*.8,-l+.62);g.lineTo(w,.6);g.closePath();g.strokeStyle=O;g.lineWidth=.09;g.stroke();g.fillStyle='#2a3560';g.fill();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-w*.6,-l+.65,w*.4,l)});
 one(-.05,2.3,.1,-.35);one(-a,HL_,.085,-.12)}
function sweat(x,y,z,V,n=4){for(let i=0;i<n;i++){const u=(V*1.3+i/n)%1,s=i%2?1:-1,p=P([x+s*(.36+u*.35),y+.25+u*.25-u*u*.7,z]);if(!p)continue;const r=p[2]*.045*(1-u*.4);g.fillStyle='#8fe0ff';g.strokeStyle=O;g.lineWidth=p[2]*.014;g.beginPath();g.moveTo(p[0],p[1]-r*1.8);g.quadraticCurveTo(p[0]+r*1.3,p[1]+r*.2,p[0],p[1]+r);g.quadraticCurveTo(p[0]-r*1.3,p[1]+r*.2,p[0],p[1]-r*1.8);g.stroke();g.fill()}}
// a party hat, base at x,y
function hat(x,y,z,k,rot,c){const p=P([x,y,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.rotate(rot);g.scale(p[2]*k,p[2]*k);g.lineJoin='round';g.beginPath();g.moveTo(-.2,0);g.lineTo(0,-.52);g.lineTo(.2,0);g.quadraticCurveTo(0,.08,-.2,0);g.closePath();g.strokeStyle=O;g.lineWidth=.06;g.stroke();g.fillStyle=c;g.fill();g.save();g.clip();g.strokeStyle='#fff';g.lineWidth=.06;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-.3,-.02-i*.16);g.lineTo(.3,-.16-i*.16);g.stroke()}g.restore();for(let i=0;i<7;i++){g.fillStyle=i%2?'#ffd84a':'#fff';g.beginPath();g.arc(Math.cos(i*.9)*.06,-.54+Math.sin(i*.9)*.06,.045,0,7);g.fill()}g.restore()}

// the chain: hands of one hold the feet of the one above
const STEP=2.22,REACH=2.42,WHO=[{id:'R',kt:1,n:7},{id:'M',kt:0,n:10},{id:'Y',kt:13,n:10,t:T.grab},{id:'J',kt:8,n:10,t:T.ney},{id:'E',kt:6,n:9,t:T.haa}];
const jolt=V=>[.55,1.35,T.tick,T.slip,T.grab,T.ney,T.haa].reduce((a,t)=>a+(V>t?Math.exp(-(V-t)*6)*Math.cos((V-t)*22):0),0);
function nodes(V){const t=tip(V),N=[[t[0]-.02,t[1]-.5]],amp=.05+.16*pulse(V,T.slip,.9)+.1*pulse(V,T.grab,1.5);for(let i=0;i<5;i++){const p=N[i];N.push([p[0]+Math.sin(V*4.2-i*.7)*amp,p[1]-STEP-.05*Math.abs(jolt(V))])}return N}
const face_=(i,V)=>{ // mood, extra head turn
 if(V>=T.loop+.1)return[8,i?-.3:.25];if(V>=T.wide)return[i%2&&V<T.ask+.3?8:1,i%2?-.2:.2];
 if(V<T.back)return[8,i?-.3:.25];if(V<T.slip)return[V<T.tick?8:3,i?-.25:.2];if(V<T.up)return[i?7:3,i?0:.1];
 if(i==0)return V<T.laugh?[V<T.grab+.1?8:3,.1]:[1,.15];if(i==1)return V<T.grab?[8,-.2]:V<T.laugh?[3,.2]:[1,.2];
 const e=V-WHO[i].t;return e<.75?[8,-.1]:[1,i%2?.2:-.2]};
function link(V,i,N){const q=WHO[i];let dy=0;if(q.t){const e=V-q.t;if(e<-.4)return;if(e<0)dy=-6*(e/.4)**2}const A=N[i],B=N[i+1],y=A[1]-REACH+dy,x=L(A[0],B[0],.35),z=.12+i*.05,F=bf(x,z,0),free=i==0&&V>T.slip&&V<T.grab+.5,[mood,hyaw]=face_(i,V);
 const hx=free?1-at(V,T.grab+.2,T.grab+.5):0,kick=i==4||(V<T.grab&&i==1)||dy?Math.sin(V*13)*.16:Math.sin(V*6+i)*.03;
 const o={at:[x,z],sky:true,hd:0,hyaw,mood,hop:y,run:0,ph:0,tilt:Math.sin(V*4.2-i)*.04+(free?-.1*hx:0),arm:1.75,grip:s=>s>0&&hx>.3?1:.02,
  hand:s=>{const h=[A[0]+s*(i?.13:.2),A[1]+dy,z-.02];if(s>0&&hx){const w=F(.75+.1*Math.sin(V*21),1.75+.25*Math.sin(V*17),.2);w[1]+=y;return h.map((v,k)=>L(v,w[k],hx))}return h},
  foot:s=>[B[0]+s*.1,y+.06+Math.max(0,kick*s),z-.06]};
 player({id:q.id,k:0,kt:q.kt,n:q.n,hz:1.3},V,o);
 if(mood==8||mood==3)sweat(x,y+1.85,z+.2,V+i*.37)}
function rope(V){const N=nodes(V);for(let i=0;i<5;i++)link(V,i,N)} // upper ones first, so the hands below close over their ankles
function tower(){const y=HC[1];quad([HC[0]-4.6,y,-.9],[HC[0]+4.6,y,-.9],[HC[0]+5.2,-14,-.9],[HC[0]-5.2,-14,-.9],'#5b4a78');for(let r=0;r<14;r++)for(let c=0;c<9;c++){const x=HC[0]-4.5+c*1.05+(r%2)*.5,Y=-5.2-r*.62;if(hsh(r,c)>.45)quad([x,Y,-.88],[x+.9,Y,-.88],[x+.9,Y-.5,-.88],[x,Y-.5,-.88],hsh(c,r)>.5?'#655387':'#52426d')}}
// ---- the party
function lamps(y,z){for(let i=-14;i<15;i++){const p=P([i*.42,y-.35*Math.cos(i*.42*1.4)-.1,z]);if(!p)continue;const c=['#ffd84a','#ff6a8a','#7cc9ff','#8df0a0'][(i+16)%4];g.fillStyle=c;g.globalAlpha=.25;g.beginPath();g.arc(p[0],p[1],p[2]*.13,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(p[0],p[1],p[2]*.055,0,7);g.fill()}}
function plaza(){town(0);quad([-30,0,-8],[30,0,-8],[30,0,6],[-30,0,6],'#3a3568');for(let i=0;i<7;i++)quad([-30,0,-7.6+i*2],[30,0,-7.6+i*2],[30,0,-6.8+i*2],[-30,0,-6.8+i*2],'#443f78');lamps(3.35,-2.5)}
const PT=[{id:'J',kt:8,n:10,x:-.92,z:-.25,c:'#ffd84a'},{id:'Y',kt:13,n:10,x:0,z:.25,c:'#ff4f6d'},{id:'E',kt:6,n:9,x:.92,z:-.25,c:'#59d98c'}];
function party(V,i,close){const q=PT[i],me=v=>{const b=[T.three,T.two,T.one].reduce((a,t)=>a+pulse(v,t,7)*.14,0);let mood=1,pose='up',h=b,hyaw=0;
  if(!close){if(v>T.zero)h=jump(v,T.zero,T.zero+.36,.35);if(v>T.zero+.36){mood=v<T.huh+.1?0:5;pose=v<T.huh?'wide':'shrug';hyaw=[.35,0,-.35][i]*(v<T.huh?at(v,T.zero+.36,T.zero+.5):1)}}
  else if(i==1){mood=v<T.see-.15?5:v<T.sad?7:v<T.off-.1?2:8;pose=v<T.see?'shrug':v<T.sad?'head':v<T.off?'idle':'up';h=v>T.leap?6*((v-T.leap)/.4)**1.5:-.12*at(v,T.off+.12,T.leap)*0}
  else{mood=v<T.leap?5:3;pose=v<T.leap?'shrug':'head';hyaw=i?-.4:.4;if(v<T.off)hyaw=0}
  return{id:q.id,kt:q.kt,n:q.n,x:q.x*(close?1.05:1),z:q.z-(close&&i!=1?.9:0),mood,pose,h,hyaw}};
 const m=me(V);if(m.h>5.5)return;actor(V,me);
 const e=V-T.off;if(close&&i==1&&e>0)hat(m.x-.1-e*2.4,2.17+e*3.2-7*e*e,m.z+.2,1.15,-e*9,q.c);else hat(m.x+Math.sin(m.hyaw)*.05,2.17+m.h,m.z+.05,1.05,m.hyaw*.25,q.c)}
function confetti(V){const e=V-T.zero;if(e<0||e>1.2)return;for(let i=0;i<60;i++){const u=e-hsh(i,5)*.1;if(u<0)continue;const x=540+(hsh(i,1)-.5)*1500*Math.min(1,u*2.5),y=1050-1500*u*(.5+hsh(i,2)*.6)+1500*u*u;g.save();g.translate(x,y);g.rotate(V*7+i);g.fillStyle=['#ffd84a','#ff5a7a','#7cc9ff','#fff'][i%4];g.fillRect(-13,-7,26,14);g.restore()}}
function film(V){const j=jolt(V)*(V>T.slip&&V<T.yam?.05:.03),hx=Math.sin(V*71)*j*.5,hy=j;night(V);
 const sc=(cx,cy,d,t=0)=>setCam([cx+hx,cy+hy,d],[cx+hx,cy+hy+.03+t,0],1380);
 if(shotOf(V)==0||shotOf(V)==2){const u=at(V,0,2.3);shotOf(V)?sc(-.2,3.45,L(5.0,4.7,at(V,T.back,T.slip))):sc(-.38,3.57,L(4.95,4.6,u));clock(V);hand(V);rope(V)}
 else if(shotOf(V)==1){const u=at(V,T.three,T.back);setCam([0,1.55,L(4.9,4.4,u)],[0,1.62,0],1380);plaza();for(const i of[0,2,1])party(V,i,0);confetti(V)}
 else if(shotOf(V)==3){const N=nodes(V);sc(N[0][0]+.12,N[0][1]-.95,L(3.0,2.75,at(V,T.slip,T.yam)));clock(V);hand(V);rope(V)}
 else if(shotOf(V)==4){const u=at(V,T.yam,T.off),k=at(V,T.off,T.leap);setCam([0,1.62,L(3.1,2.6,u)+k*.7],[0,1.68+k*.05,0],1380);plaza();for(const i of[0,2,1])party(V,i,1);const e=V-T.leap;puff(0,.15,.4,e,.8)}
 else{const y1=L(2.3,.1,at(V,T.ney-.35,T.ney+.15)),y2=L(y1,-2.1,at(V,T.haa-.35,T.haa+.15)),w=at(V,T.wide,T.wide+.55),b=at(V,T.loop,TOTAL),cy=L(L(y2,.0,w),3.57,b),d=L(L(5.7,11.2,w),4.95,b),cx=L(-.38,-.1,w*(1-b));
  sc(cx,cy,d);if(w>0||cy<0){town(-13);tower()}clock(V);hand(V);rope(V);}
 vign(.4)}
// fast moments get more slices, so the blur is smooth
window.BLUR=V=>[[T.leap,T.up],[T.up,T.grab+.25],[T.ney-.4,T.ney+.25],[T.haa-.4,T.haa+.25],[T.wide,T.wide+.5],[T.loop,TOTAL]].some(q=>V>=q[0]&&V<q[1])?8:3;
window.EXTRA=V=>{if(V>T.ask+.3&&V<T.loop)txt('Just for fun.',850,1740,40,'#fff',9,900)};
