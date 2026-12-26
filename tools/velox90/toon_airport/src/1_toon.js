// Flat cartoon drawing: every shape is a smooth outline, inked from outside, with one soft shade
const W=1080,H=1920,cv=document.getElementById('c');let g=cv.getContext('2d');
const INK='#20141f',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),L=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
const back=u=>{u=cl(u);const s=1.9;return 1+(s+1)*(u-1)**3+s*(u-1)**2},elas=u=>u<=0?0:u>=1?1:1-Math.exp(-6*u)*Math.cos(u*17);
const hsh=(a,b=0)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5;return h-Math.floor(h)};
const key=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const u=(t-K[i][0])/(K[i+1][0]-K[i][0]),e=(K[i+1][2]||ss)(u);return L(K[i][1],K[i+1][1],e)}return K.at(-1)[1]};
function sm(P,close=true){const n=P.length,q=i=>close?P[(i+n)%n]:P[cl(i,0,n-1)];g.beginPath();g.moveTo(...P[0]);for(let i=0;i<(close?n:n-1);i++){const a=q(i-1),b=q(i),d=q(i+1),e=q(i+2),k=6;g.bezierCurveTo(b[0]+(d[0]-a[0])/k,b[1]+(d[1]-a[1])/k,d[0]-(e[0]-b[0])/k,d[1]-(e[1]-b[1])/k,d[0],d[1])}if(close)g.closePath()}
const LW=8;
function shape(P,col,o={}){g.lineJoin=g.lineCap='round';sm(P);g.strokeStyle=INK;g.lineWidth=(o.w??LW)*2;if(o.w!==0)g.stroke();g.fillStyle=col;g.fill();if(o.sh||o.in){g.save();sm(P);g.clip();if(o.sh){g.save();g.translate(o.sx??-16,o.sy??-14);g.beginPath();g.rect(-3000,-3000,6000,6000);const Q=new Path2D();g.restore();g.globalAlpha=.26;g.fillStyle='#3a0a4a';g.beginPath();g.rect(-3000,-3000,6000,6000);trace(P,o.sx??-18,o.sy??-14);g.fill('evenodd');g.globalAlpha=.3;g.fillStyle='#fff';g.beginPath();g.rect(-3000,-3000,6000,6000);trace(P,(o.sx??-18)*-.42,(o.sy??-14)*-.42);g.fill('evenodd');g.globalAlpha=1}if(o.in)o.in();g.restore()}}
function trace(P,ox,oy){const n=P.length,q=i=>P[(i+n)%n];g.moveTo(P[0][0]+ox,P[0][1]+oy);for(let i=0;i<n;i++){const a=q(i-1),b=q(i),d=q(i+1),e=q(i+2);g.bezierCurveTo(ox+b[0]+(d[0]-a[0])/6,oy+b[1]+(d[1]-a[1])/6,ox+d[0]-(e[0]-b[0])/6,oy+d[1]-(e[1]-b[1])/6,ox+d[0],oy+d[1])}g.closePath()}
function tube(P,w,col,o={}){g.lineJoin='round';g.lineCap=o.cap||'round';sm(P,false);g.strokeStyle=INK;g.lineWidth=w+LW*2;g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()}
const line=(P,w,col=INK)=>{g.lineJoin=g.lineCap='round';sm(P,false);g.strokeStyle=col;g.lineWidth=w;g.stroke()};
const ell=(x,y,a,b,col,w=LW,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7);if(w){g.strokeStyle=INK;g.lineWidth=w*2;g.stroke()}g.fillStyle=col;g.fill()};
const rr=(x,y,w,h,r,col,l=LW)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(l){g.strokeStyle=INK;g.lineWidth=l*2;g.lineJoin='round';g.stroke()}g.fillStyle=col;g.fill()};
const at=(x,y,fn,r=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);fn();g.restore()};
const word=(s,x,y,h,col,o=0)=>{g.font=h+'px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=INK;g.lineWidth=o;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)};
// bent limb between two points; k = how far the middle bows out
const bow=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return[a,[(a[0]+b[0])/2-dy/m*k,(a[1]+b[1])/2+dx/m*k],b]};
// cartoon glove-free hand: palm and fingers fanned by o (0 fist .. 1 open), pointing along r
let hand;function _hand(x,y,r,o,col,k=1,f=1){at(x,y,()=>{const F=[-.75,-.25,.25,.7];
 for(const p of[0,1]){for(let i=0;i<4;i++){const a=F[i]*o*.75,l=(i==1||i==2?58:48)*(.35+.65*o);g.lineCap='round';g.strokeStyle=p?col:INK;g.lineWidth=p?21:21+LW*1.8;g.beginPath();g.moveTo(16,F[i]*22);g.lineTo(18+Math.cos(a)*l,F[i]*24+Math.sin(a)*l);g.stroke()}
  g.strokeStyle=p?col:INK;g.lineWidth=p?22:22+LW*1.8;g.beginPath();g.moveTo(0,-14);g.lineTo(18+12*o,-34-16*o);g.stroke();g.beginPath();g.ellipse(6,0,30,28,0,0,7);if(p){g.fillStyle=col;g.fill()}else{g.lineWidth=LW*1.8;g.stroke()}}
 for(const i of[-.5,0,.45]){g.strokeStyle='rgba(60,15,20,.45)';g.lineWidth=4;g.beginPath();g.moveTo(24,i*22);g.lineTo(38+10*o,i*24);g.stroke()}},r,k,k*f)}
// mouth from numbers, so any face can melt into any other: w half width, h opening, c smile (+) or frown (-)
function mouth(x,y,w,h,c,o={}){const up=[[x-w,y-c*w*.42],[x-w*.5,y+c*w*.06],[x,y+c*w*.2],[x+w*.5,y+c*w*.06],[x+w,y-c*w*.42]];
 if(h<5){line(up,9);return}
 const P=[...up,[x+w*.82,y+h*.62-c*w*.12],[x+w*.42,y+h*.96+c*w*.12],[x,y+h+c*w*.2],[x-w*.42,y+h*.96+c*w*.12],[x-w*.82,y+h*.62-c*w*.12]];
 shape(P,'#5a0f1c',{w:6,in:()=>{ell(x,y+h+c*w*.22,w*.62,Math.min(h*.42,60),'#e8626e',0);const T=o.teeth??Math.min(h*.45,44);g.fillStyle='#fffdf4';g.beginPath();g.moveTo(x-w*1.2,y-w);g.lineTo(x+w*1.2,y-w);g.lineTo(x+w*1.1,y+T*.4-c*w*.3);g.quadraticCurveTo(x,y+T*1.25+c*w*.5,x-w*1.1,y+T*.4-c*w*.3);g.fill();
  if(o.lines){g.strokeStyle='rgba(70,60,80,.3)';g.lineWidth=3;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(x+i*w*.2,y-w*.3);g.lineTo(x+i*w*.19,y+h*.9);g.stroke()}}}})}
// eye: open 0..1.6, look x/y -1..1, lid droop
function eye(x,y,a,b,E,s){const op=Math.max(.06,E.open);ell(x,y,a*(op>1?1+(op-1)*.35:1),b*op,'#ffffff',6);g.save();g.beginPath();g.ellipse(x,y,a*(op>1?1+(op-1)*.35:1),b*op,0,0,7);g.clip();const r=a*(op>1.15?.26:.46);ell(x+E.lx*a*.5,y+E.ly*b*.5*op,r,r*1.12,E.col||'#2a1712',0);if(E.col)ell(x+E.lx*a*.5,y+E.ly*b*.5*op,r*.5,r*.55,'#101820',0);ell(x+E.lx*a*.5-r*.35,y+E.ly*b*.5*op-r*.4,r*.32,r*.32,'#fff',0);
 if(E.lid>0){g.fillStyle=E.skin;g.fillRect(x-a*2,y-b*2*op-4,a*4,b*2*op*(.5+E.lid*.5)*1.0+4);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();const Y=y-b*2*op+b*2*op*(.5+E.lid*.5);g.moveTo(x-a*1.3,Y);g.lineTo(x+a*1.3,Y);g.stroke()}g.restore()}
// limb with changing thickness: P = start, middle, end; Wd = widths along it
function limbP(P,Wd,cap=1){const[a,m,b]=P,c=[2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2],A=[],B=[],n=5;let e0,e1;for(let i=0;i<=n;i++){const u=i/n,v=1-u,x=v*v*a[0]+2*u*v*c[0]+u*u*b[0],y=v*v*a[1]+2*u*v*c[1]+u*u*b[1];let dx=2*v*(c[0]-a[0])+2*u*(b[0]-c[0]),dy=2*v*(c[1]-a[1])+2*u*(b[1]-c[1]);const q=Math.hypot(dx,dy)||1;dx/=q;dy/=q;const f=u*(Wd.length-1),k=Math.min(Wd.length-2,Math.floor(f)),w=L(Wd[k],Wd[k+1],f-k)/2;A.push([x-dy*w,y+dx*w]);B.unshift([x+dy*w,y-dx*w]);if(!i)e0=[x-dx*w*.5,y-dy*w*.5];if(i==n)e1=[x+dx*w*(cap?.8:.12),y+dy*w*(cap?.8:.12)]}return[...A,e1,...B,e0]}
const limb=(P,Wd,col,o={})=>shape(limbP(P,Wd,o.cap??1),col,{sh:1,sx:-10,sy:-7,...o});
const quad=(P,u)=>{const[a,m,b]=P,c=[2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2],v=1-u;return[v*v*a[0]+2*u*v*c[0]+u*u*b[0],v*v*a[1]+2*u*v*c[1]+u*u*b[1]]};
const part=(P,u)=>[P[0],quad(P,u/2),quad(P,u)];
hand=function(x,y,r,o,col,k=1,f=1){at(x,y,()=>{
 if(o<.3){shape([[-24,-22],[4,-34],[34,-30],[46,-6],[40,24],[12,34],[-22,24]],col,{sh:1,sx:-9,sy:-8});for(const q of[-12,6,22])line([[24,q-2],[44,q]],5.5);tube([[-8,-22],[12,-14],[30,-18]],17,col);ell(-12,-14,15,13,col,0);return}
 ell(2,0,31,30,col);const F=[-.62,-.2,.22,.62],l=[50,62,60,46];
 tube([[-4,-18],[14,-38-8*o],[30+10*o,-48-14*o]],20,col);
 for(let i=0;i<4;i++){const a=F[i]*(.35+.65*o),q=l[i]*(.6+.4*o);tube([[14,F[i]*28],[16+Math.cos(a)*q*.55,F[i]*32+Math.sin(a)*q*.55],[18+Math.cos(a*1.15)*q,F[i]*32+Math.sin(a*1.15)*q]],18,col)}
 ell(1,0,30,28,col,0);line([[-6,10],[6,-2],[8,-16]],4,'rgba(80,25,20,.4)')},r,k,k*f)};
const halfs=(P,d,k=.07)=>{const R=P.map(([x,y])=>[x*(1+d*k)+d*5,y]),Q=P.slice(1,-1).reverse().map(([x,y])=>[-x*(1-d*k)+d*5,y]);return[...R,...Q]};
