// The arcade, the claw machine, the cup. We look out from inside the machine: cup in front, faces behind the glass.
const LX=null,LMAIN=null; // no separate player layer here
const mkc=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};
const hsh=(a,b,c=0)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5;return h-Math.floor(h)};
function goal(){}
KT.push(['#cf1730','#ffd84a','#1b2f6b','','#1b2f6b']); // 10: plain red and navy
const GZ=.62,CZ=.98,X0=-.4,XC=.82,REST=.98,CH=.62; // glass, cup depth, cup side, chute side, floor of the pile, cup height
const NEON=['#ff3d9a','#37dcff','#ffd84a','#8d5bff','#4dff9d'];
// blurred arcade behind the players, painted once and larger than the frame
const BG=(()=>{const c=mkc(1500,2100),x=c.getContext('2d'),G=x.createLinearGradient(0,0,0,2100);G.addColorStop(0,'#170a3c');G.addColorStop(.55,'#3b1470');G.addColorStop(1,'#120726');x.fillStyle=G;x.fillRect(0,0,1500,2100);
 x.filter='blur(16px)';for(let i=0;i<7;i++){const X=40+i*215,w=165,col=NEON[i%5];x.fillStyle='#0e0730';x.fillRect(X,560,w,1100);x.fillStyle=col;x.fillRect(X+14,600,w-28,86);x.globalAlpha=.75;x.fillRect(X+26,760,w-52,260);x.globalAlpha=1;x.fillStyle='#fff';x.globalAlpha=.4;x.fillRect(X+44,800,w-110,90);x.globalAlpha=1}
 x.filter='blur(7px)';x.lineWidth=12;for(let i=0;i<5;i++){x.strokeStyle=NEON[i];x.beginPath();x.moveTo(-50,120+i*62);x.quadraticCurveTo(750,300+i*70+(i&1?90:-60),1550,90+i*66);x.stroke()}
 x.filter='blur(4px)';for(let i=0;i<70;i++){x.globalAlpha=.25+.4*hsh(i,1);x.fillStyle=NEON[i%5];x.beginPath();x.arc(hsh(i,2)*1500,hsh(i,3)*1500,8+26*hsh(i,4),0,7);x.fill()}return c})();
function arcade(t){g.fillStyle='#170a3c';g.fillRect(-900,-900,W+1800,H+1800);const p=P([0,2,-6]),z=p[2]/140;g.drawImage(BG,p[0]-750*z*1.15,p[1]-1050*z*1.15,1500*z*1.15,2100*z*1.15);
 g.save();g.globalCompositeOperation='screen';for(let i=0;i<9;i++){const q=P([(hsh(i,1)-.5)*9,1+hsh(i,2)*5,-5]),a=.5+.5*Math.sin(t*(2+hsh(i,3)*4)+i),r=q[2]*.9,G=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r);G.addColorStop(0,NEON[i%5]+Math.round(a*90).toString(16).padStart(2,'0'));G.addColorStop(1,NEON[i%5]+'00');g.fillStyle=G;g.fillRect(q[0]-r,q[1]-r,r*2,r*2)}g.restore()}
// flat drawing in metres on a plane facing the lens, y up
function flat(x,y,z,fn,rot=0){const p=P([x,y,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.rotate(rot);g.scale(p[2],p[2]);g.lineJoin=g.lineCap='round';fn();g.restore()}
const T1=(s,x,y,h,col,o,w,mw)=>{g.save();g.translate(x,y);g.scale(h/100,h/100);txt(s,0,0,100,col,o||0,mw?mw/h*100:0);g.restore()};
const box=(x,y,w,h,r,f,l,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(l){g.strokeStyle=l;g.lineWidth=lw;g.stroke()}g.fillStyle=f;g.fill()};
// frame round the glass, sign and lamp board. q:{name,n,of,res[],col}
function machine(t,q){
 flat(0,0,GZ,()=>{ // y is down inside flat, so heights are negative
  for(const k of[-1,1]){box(k*1.32-.14,-3.42,.28,4,.06,'#d81e6c',O,.05);box(k*1.32-.05,-3.4,.07,3.9,.03,'#ff7fb4');for(let i=0;i<13;i++){const on=(i+Math.floor(t*7))%3;g.beginPath();g.arc(k*1.32,-3.2+i*.24,.042,0,7);g.fillStyle=on?'#ffe98a':'#8a2a52';g.fill();if(on){g.globalAlpha=.3;g.beginPath();g.arc(k*1.32,-3.2+i*.24,.085,0,7);g.fill();g.globalAlpha=1}}}
  box(-1.56,-4.35,3.12,1.42,.12,'#5a1fc4',O,.06);box(-1.5,-4.29,3.0,.16,.07,'#8f5bff');
  T1('WORLD CUP',0,-3.86,.42,'#ffd84a',16);
  box(-1.28,-3.58,2.56,.56,.07,'#0b0820','#ffd84a',.05);
  if(q){T1(q.name,-.72,-3.29,.27,q.col,0,0,1.0);for(let i=0;i<q.of;i++){const r=q.res[i],X=-.02+i*.205+(6-q.of)*.09,cur=i==q.n;g.beginPath();g.arc(X,-3.3,.083,0,7);g.fillStyle=r=='x'?'#ff3344':r=='o'?'#38e06b':cur&&Math.sin(t*24)>0?'#ffe98a':'#2c2550';g.fill();g.lineWidth=.018;g.strokeStyle='#fff';g.stroke();if(r)T1(r=='x'?'X':'✓',X,-3.29,.12,'#fff')}}})}
function glass(){g.save();g.globalCompositeOperation='screen';poly([[-1.18,2.95,GZ],[-.72,2.95,GZ],[-1.05,.9,GZ],[-1.18,.9,GZ]],'rgba(190,225,255,.10)');poly([[.55,2.95,GZ],[.72,2.95,GZ],[.3,.9,GZ],[.13,.9,GZ]],'rgba(190,225,255,.10)');poly([[.8,2.95,GZ],[.85,2.95,GZ],[.43,.9,GZ],[.38,.9,GZ]],'rgba(190,225,255,.12)');g.restore()}
// pile of footballs and toy stars; back rows first, front rows after the cup
const PILE=[];for(let r=0;r<7;r++)for(let i=-8;i<=8;i++)PILE.push([i*.21+(r&1)*.105+(hsh(i,r)-.5)*.05,.86-r*.028+(hsh(i,r,2)-.5)*.05-(r>4?.06:0),GZ+.1+r*.15,hsh(i,r,3),r]);
const FB=[0,1].map(k=>{const c=mkc(200,200),x=c.getContext('2d');x.translate(100,100);x.beginPath();x.arc(0,0,92,0,7);x.fillStyle=O;x.fill();x.beginPath();x.arc(0,0,85,0,7);x.fillStyle=k?'#ffd84a':'#f4f6fb';x.fill();x.save();x.clip();x.fillStyle=k?'#e8323c':'#232a3d';for(let i=0;i<6;i++){const a=i*1.2566,R=i<5?74:0;x.beginPath();for(let j=0;j<5;j++){const b=a+j*1.2566+(i<5?.628:0);x.lineTo(Math.cos(a)*R+Math.cos(b)*(i<5?30:27),Math.sin(a)*R+Math.sin(b)*(i<5?30:27))}x.fill()}const G=x.createRadialGradient(-30,-36,10,0,0,100);G.addColorStop(0,'rgba(255,255,255,.5)');G.addColorStop(.5,'rgba(255,255,255,0)');G.addColorStop(1,'rgba(20,10,60,.55)');x.fillStyle=G;x.fillRect(-100,-100,200,200);x.restore();return c});
function pile(a,b,jolt){for(const[x,y,z,h,r]of PILE){if(r<a||r>b)continue;const p=P([x,y+jolt*(.03+.06*h),z]);if(!p)continue;const R=p[2]*.135;g.save();g.translate(p[0],p[1]);g.rotate(h*6);g.drawImage(FB[h>.78?1:0],-R,-R,R*2,R*2);g.restore()}
 if(b>5)poly([[-2,.72,GZ+1.15],[2,.72,GZ+1.15],[2,-1,GZ+1.15],[-2,-1,GZ+1.15]],'#2a0f5e')}
// generic golden cup with a football on top (not a copy of any real trophy)
function cup(x,y,rot,t,s=1,z=CZ){flat(x,y+CH*.5*s,z,()=>{g.scale(s,s);g.translate(0,CH*.5);
 const G=g.createLinearGradient(-.22,0,.22,0);G.addColorStop(0,'#b87408');G.addColorStop(.25,'#ffe26a');G.addColorStop(.45,'#fff8d0');G.addColorStop(.6,'#ffc928');G.addColorStop(1,'#a55f00');
 const S=f=>{g.beginPath();f();g.closePath();g.strokeStyle=O;g.lineWidth=.045;g.stroke();g.fillStyle=G;g.fill()};
 for(const k of[-1,1]){for(const[w,c]of[[.085,O],[.045,'#ffcf33']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(k*.17,-.43);g.bezierCurveTo(k*.33,-.46,k*.31,-.24,k*.12,-.23);g.stroke()}}
 box(-.17,-.09,.34,.09,.02,'#0f7a45',O,.045);S(()=>g.roundRect(-.12,-.14,.24,.06,.02));S(()=>{g.moveTo(-.035,-.13);g.lineTo(-.03,-.23);g.lineTo(.03,-.23);g.lineTo(.035,-.13)});
 S(()=>{g.moveTo(-.2,-.47);g.quadraticCurveTo(-.2,-.21,0,-.2);g.quadraticCurveTo(.2,-.21,.2,-.47)});S(()=>g.roundRect(-.215,-.505,.43,.055,.025));
 g.drawImage(FB[0],-.105,-.66,.21,.21);g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-.1,-.37,.022,.075,.12,0,7);g.fill();
 for(let i=0;i<3;i++){const u=(t*.9+i/3)%1,r=.09*Math.sin(u*Math.PI),X=[-.17,.15,.03][i],Y=[-.42,-.5,-.12][i];g.fillStyle='#fff';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,R=k&1?r*.2:r;g.lineTo(X+Math.cos(a)*R,Y+Math.sin(a)*R)}g.fill()}},rot)}
// claw: hub at (x,y), open 0..1
function claw(x,y,open,sw){const top=P([x*.9,3.55,CZ]),p=P([x,y,CZ]);if(!top||!p)return;for(const[w,c]of[[.06,O],[.032,'#c9d3ea']]){g.strokeStyle=c;g.lineWidth=p[2]*w;g.beginPath();g.moveTo(top[0],top[1]);g.lineTo(p[0],p[1]);g.stroke()}
 flat(x,y,CZ,()=>{for(const k of[-1,1,0]){const a=k*(.18+.2*open);for(const[w,c]of[[.095,O],[.052,k?'#dfe6f5':'#aab6d2']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(k*.05,.03);g.lineTo(k*.13+a*.75,.17);g.lineTo(k*.07+a*.95,.37);if(k)g.lineTo(k*-.03+a*.95,.4);g.stroke()}}
  box(-.13,-.12,.26,.17,.05,'#ff3d9a',O,.045);box(-.09,-.095,.18,.04,.02,'#ffa3cd');g.beginPath();g.arc(0,-.03,.03,0,7);g.fillStyle='#ffe98a';g.fill()},sw)}
// clear prize tube on the right
function tube(front){if(front){poly([[XC-.29,.3,CZ+.3],[XC+.29,.3,CZ+.3],[XC+.29,1.3,CZ+.3],[XC-.29,1.3,CZ+.3]],'rgba(120,220,255,.20)');flat(XC,1.3,CZ+.3,()=>{box(-.32,-.05,.64,.1,.04,'#37dcff',O,.035);T1('PRIZE',0,.17,.13,'#fff',14)})}
 else{poly([[XC-.27,.3,CZ-.27],[XC+.27,.3,CZ-.27],[XC+.27,1.3,CZ-.27],[XC-.27,1.3,CZ-.27]],'#160a3a');flat(XC,1.3,CZ-.27,()=>box(-.29,-.04,.58,.08,.03,'#1c93b8',O,.03))}}
