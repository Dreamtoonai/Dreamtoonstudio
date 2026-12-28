// New Year's Eve, 11:59. Two men hang on the minute hand so that the year cannot end. (concept stills for now)
const T={yam:5};const CUT=[T.yam];const CAST=['M','R','Y'];
const CAP=[[0,2.4,235,170,'#ffd84a','11:59 PM']];
// the clock: centre, radius; the minute hand leans back a little under their weight
const HC=[.95,1.35],HR=6.1,HAND=.235,HL_=4.55;
const tip=V=>{const a=HAND-.012*Math.sin(V*9);return[HC[0]-Math.sin(a)*HL_,HC[1]+Math.cos(a)*HL_,-.05]};
const ROM=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
function night(V){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#0a1238');G.addColorStop(.6,'#2b2a72');G.addColorStop(1,'#6b3f86');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);
 for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.25+.6*hsh(i,3)})`;g.beginPath();g.arc(hsh(i,1)*W,hsh(i,2)*H,1.5+hsh(i,4)*2.5,0,7);g.fill()}}
function town(){flat(0,0,-9,()=>{for(let i=-16;i<17;i++){const h=2.2+hsh(i,7)*3.6,x=i*1.15;box(x,-h+1,1.2,h+9,.02,i%2?'#1b2050':'#232864',O,.05);for(let r=0;r<Math.floor(h/.55);r++)for(let c=0;c<3;c++)if(hsh(i*7+c,r)>.35){g.fillStyle='#ffcf6a';g.fillRect(x+.16+c*.32,-h+1.25+r*.55,.17,.25)}}})}
function clock(V){flat(HC[0],HC[1],-.6,()=>{const R=HR;
 const ring=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
 ring(R+.62,O);ring(R+.55,'#7a4a2a');ring(R+.36,'#d99a3c');ring(R+.2,'#8a5a2c');ring(R+.06,O);
 const G=g.createRadialGradient(-.8,-3.6,.4,0,0,R);G.addColorStop(0,'#fffbe6');G.addColorStop(.6,'#ffeeb8');G.addColorStop(1,'#eebf6c');ring(R,G);
 for(let i=0;i<60;i++){g.save();g.rotate(i*Math.PI/30);g.fillStyle='#3b2416';g.fillRect(-(i%5?.03:.07),-R+.14,i%5?.06:.14,i%5?.2:.34);g.restore()}
 for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.translate(0,-R+1.0);T1(ROM[i],0,.3,.85,'#3b2416',0);g.restore()}
 // the year in its window: the next one is already on its way
 g.save();g.translate(-2.28,-2.0);g.rotate(-.05);g.scale(.8,.8);box(-.86,-.44,1.72,.88,.1,'#7a4a2a',O,.1);box(-.76,-.34,1.52,.68,.05,'#14182c',O,.03);T1('2026',-.03,.0,.6,'#ffffff',0);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(-.76,-.015,1.52,.03);g.restore()});
 }
function hand(V){const t=tip(V),a=Math.atan2(HC[0]-t[0],t[1]-HC[1]);
 const one=(ang,l,w,z)=>flat(HC[0],HC[1],z,()=>{g.rotate(ang);g.beginPath();g.moveTo(-w,.6);g.lineTo(-w*.8,-l+.62);g.lineTo(-w*2.6,-l+.55);g.lineTo(0,-l-.12);g.lineTo(w*2.6,-l+.55);g.lineTo(w*.8,-l+.62);g.lineTo(w,.6);g.closePath();g.strokeStyle=O;g.lineWidth=.09;g.stroke();g.fillStyle='#2a3560';g.fill();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-w*.6,-l+.65,w*.4,l)});
 one(-.05,2.3,.1,-.35);one(-a,HL_,.085,-.12)}
// a hanging figure: hands hold a point, legs swing. feet height = y
function hang(V,q){const F=bf(q.x,q.z||0,q.hd||0),sw=Math.sin(V*3.1+q.n)*.06,y=q.y;const o={at:[q.x,q.z||0],sky:true,hd:q.hd||0,hyaw:q.hyaw||0,mood:q.mood,hop:y,run:0,ph:0,tilt:(q.tilt||0),
 hand:s=>[q.g[0]+s*(q.gw||.2),q.g[1],q.g[2]],foot:s=>{const p=F(s*.1+sw,.06+(q.kick||0)*(s>0?.16:0),-.06);return[p[0],p[1]+y,p[2]]},grip:()=>.02,arm:q.arm||1.75};player({id:q.id,k:0,kt:q.kt,n:q.n,hz:q.hz||1.3},V,o)}
function sweat(x,y,z,V,n=4){for(let i=0;i<n;i++){const u=(V*1.3+i/n)%1,s=i%2?1:-1,p=P([x+s*(.36+u*.35),y+.25+u*.25-u*u*.7,z]);if(!p)continue;const r=p[2]*.045*(1-u*.4);g.fillStyle='#8fe0ff';g.strokeStyle=O;g.lineWidth=p[2]*.014;g.beginPath();g.moveTo(p[0],p[1]-r*1.8);g.quadraticCurveTo(p[0]+r*1.3,p[1]+r*.2,p[0],p[1]+r);g.quadraticCurveTo(p[0]-r*1.3,p[1]+r*.2,p[0],p[1]-r*1.8);g.stroke();g.fill()}}
// a party hat, base at x,y
function hat(x,y,z,k,rot,c){const p=P([x,y,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.rotate(rot);g.scale(p[2]*k,p[2]*k);g.lineJoin='round';g.beginPath();g.moveTo(-.2,0);g.lineTo(0,-.52);g.lineTo(.2,0);g.quadraticCurveTo(0,.08,-.2,0);g.closePath();g.strokeStyle=O;g.lineWidth=.06;g.stroke();g.fillStyle=c;g.fill();g.save();g.clip();g.strokeStyle='#fff';g.lineWidth=.06;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-.3,-.02-i*.16);g.lineTo(.3,-.16-i*.16);g.stroke()}g.restore();for(let i=0;i<7;i++){g.fillStyle=i%2?'#ffd84a':'#fff';g.beginPath();g.arc(Math.cos(i*.9)*.06,-.54+Math.sin(i*.9)*.06,.045,0,7);g.fill()}g.restore()}
const REACH=2.42;
function chain(V,ids){const t=tip(V);let gx=t[0],gy=t[1]-.5,L_=[];ids.forEach((q,i)=>{const y=gy-REACH;L_.push({...q,x:gx+(q.dx||0),y,z:.12+i*.16,g:[gx,gy,.1+i*.16]});gx+=(q.dx||0);gy=y+.2});return L_}
function film(V){night(V);
 if(V<T.yam){setCam([-.38,3.55,4.95],[-.38,3.6,0],1380);clock(V);hand(V);
  const C_=chain(V,[{id:'R',kt:1,n:7,mood:8,hyaw:.25,kick:1},{id:'M',kt:0,n:10,mood:8,hyaw:-.3,dx:.05}]);for(const q of C_)hang(V,q);for(const q of C_)sweat(q.x,q.y+1.85,q.z+.2,V+q.n)}
 else{setCam([-.38,2.1,5.9],[-.38,2.2,0],1380);town();clock(V);hand(V);
  const C_=chain(V,[{id:'R',kt:1,n:7,mood:1,hyaw:.1},{id:'M',kt:0,n:10,mood:3,hyaw:.2,dx:.05},{id:'Y',kt:13,n:10,mood:8,hyaw:-.1,dx:-.04}]);for(const q of C_)hang(V,q);sweat(C_[2].x,C_[2].y+1.85,.6,V);hat(-1.25,.75,.4,1.15,-.9,'#ff4f6d')}
 vign(.42)}
