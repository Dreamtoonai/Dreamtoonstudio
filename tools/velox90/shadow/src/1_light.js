// A tunnel lit by hanging lamps: painted wall, light that really falls on things, and shadows that are drawn figures of their own.
const cvs=(k=1)=>{const q=mkc(W*k,H*k),x=q.getContext('2d');return[q,x]};
const[AL,ALX]=cvs(),[RM,RMX]=cvs(),[SHC,SHX]=cvs(.5),[LT,LTX]=cvs(.25);
const WZ=-1.7,FLOOR='#6f6a78';
// wall texture: 100 px a metre here is too soft, so 220; 5 m wide and it repeats
const WALL=(()=>{const S=220,w=5,h=6.6,q=mkc(w*S,h*S),x=q.getContext('2d');x.scale(S,S);x.fillStyle='#d8c6a8';x.fillRect(0,0,w,h);
 const Y=y=>h-y;for(let r=0;r<22;r++)for(let i=0;i<9;i++){const bw=w/8,a=(i-(r%2)*.5)*bw,b=Y((r+1)*.3),v=hsh(((i-(r%2))%8+8)%8,r);x.fillStyle=v>.66?'#dfcfb3':v>.33?'#d2bf9f':'#d9c8ab';x.fillRect(a+.012,b+.012,bw-.024,.276);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(a+.012,b+.012,bw-.024,.022);x.fillStyle='rgba(70,45,30,.16)';x.fillRect(a+.012,b+.262,bw-.024,.026)}
 for(let i=0;i<420;i++){x.fillStyle=`rgba(80,55,35,${.05+.08*hsh(i,3)})`;x.beginPath();x.ellipse(hsh(i,1)*w,hsh(i,2)*h,.01+.05*hsh(i,4),.006+.02*hsh(i,5),hsh(i,6)*3,0,7);x.fill()}
 // painted dado and one white line the children will use as their ground
 x.fillStyle='rgba(140,34,44,.93)';x.fillRect(0,Y(1.82),w,.2);x.fillStyle='#f3ead8';x.fillRect(0,Y(1.9),w,.07);x.fillStyle='#4a3b44';x.fillRect(0,Y(.24),w,.24);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,Y(.24),w,.025);
 return q})();
function room(){const a=P([C.p[0]-6,0,WZ]),k=1380/(C.p[2]-WZ),x0=C.p[0]-W*.75/k,n0=Math.floor(x0/5);g.fillStyle='#221c2c';g.fillRect(-300,-300,W+600,H+600);
 const fy=P([C.p[0],0,WZ])[1];for(let i=n0;i*5<C.p[0]+W*.75/k;i++){const p=P([i*5,6.6,WZ]);g.drawImage(WALL,p[0],p[1],5*k+1,6.6*k)}
 g.fillStyle=FLOOR;g.fillRect(-300,fy,W+600,H);for(let i=Math.floor(C.p[0])-6;i<C.p[0]+7;i++)line([i,0,WZ],[i,0,2.6],.012,'rgba(20,14,30,.35)');for(let z=WZ;z<2.6;z+=.9)line([C.p[0]-7,0,z],[C.p[0]+7,0,z],.012,'rgba(20,14,30,.35)');
 // pipes under the ceiling
 for(const[y,r,c]of[[4.62,.1,'#8d5a3a'],[4.95,.15,'#5b6273']]){line([C.p[0]-8,y,WZ+.2],[C.p[0]+8,y,WZ+.2],r*2+.05,O);line([C.p[0]-8,y,WZ+.2],[C.p[0]+8,y,WZ+.2],r*2,c);line([C.p[0]-8,y+r*.45,WZ+.2],[C.p[0]+8,y+r*.45,WZ+.2],r*.35,'rgba(255,255,255,.28)')}
 for(let i=Math.floor(C.p[0]/1.7)-3;i<C.p[0]/1.7+3;i++)line([i*1.7,4.4,WZ+.22],[i*1.7,5.2,WZ+.22],.07,'#2e2836')}
// figure on layer X; sil: no ground patch
function fig(q,V,sky){const p=P([q.x,0,q.z||0]);if(!p)return;const k=q.k||1,h=q.h||0,F=bf(q.x,q.z||0,q.hd||0),pose=q.hand||(q.pose&&POSE[q.pose](F,V,h));
 const o={at:[q.x,q.z||0],sky,hd:q.hd||0,hyaw:q.hyaw||0,mood:q.mood||0,hop:h,run:q.run||0,ph:q.ph||0,tilt:q.tilt||0,arm:q.arm||1,crouch:q.crouch||0};if(pose)o.hand=pose;if(q.grip!==undefined||pose)o.grip=()=>q.grip??.4;
 if(q.foot)o.foot=q.foot;else if(!q.run)o.foot=s=>{const p=F(s*.14,.08,0);return[p[0],p[1]+h,p[2]]};
 g.save();g.translate(p[0],p[1]);g.rotate(q.lean||0);g.scale(k,k);g.translate(-p[0],-p[1]);player({id:q.id,k:0,kt:q.kt??1,n:q.n||7,hz:q.hz||1.3},V,o);g.restore()}
// the shadow layer: whatever fn draws becomes one soft dark shape on the wall
function cast(fn,a=.84,blur=5){const m=g;g=SHX;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.setTransform(.5,0,0,.5,0,0);fn();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#17102a';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g=m;g.save();g.globalAlpha=a;g.filter=`blur(${blur}px)`;g.drawImage(SHC,0,0,W,H);g.restore()}
// darkness everywhere, except where a lamp reaches. lamps: [x, power, radius, y]
function light(lamps,amb){const m=g;g=LTX;g.setTransform(.25,0,0,.25,0,0);g.globalCompositeOperation='source-over';g.fillStyle=amb;g.fillRect(-9,-9,W+20,H+20);g.globalCompositeOperation='lighter';
 for(const[x,w,r,y=1.7]of lamps){if(w<.01)continue;const p=P([x,y,WZ]),R=r*p[2];let G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],R);G.addColorStop(0,`rgba(255,226,170,${w})`);G.addColorStop(.55,`rgba(255,196,120,${.78*w})`);G.addColorStop(.82,`rgba(220,120,70,${.25*w})`);G.addColorStop(1,'rgba(160,70,60,0)');g.fillStyle=G;g.save();g.translate(p[0],p[1]);g.scale(1,1.28);g.translate(-p[0],-p[1]);g.fillRect(p[0]-R,p[1]-R,R*2,R*2);g.restore();
  const f=P([x,0,.1]);G=g.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,`rgba(255,210,150,${.85*w})`);G.addColorStop(1,'rgba(200,110,70,0)');g.save();g.translate(f[0],f[1]);g.scale(r*1.05*f[2],r*.42*f[2]);g.fillStyle=G;g.fillRect(-1,-1,2,2);g.restore()}
 g=m;g.save();g.globalCompositeOperation='multiply';g.drawImage(LT,0,0,W,H);g.restore()}
// the lamp itself with its cone of dusty air
function lamp(x,w,V,y=3.72,z=-.9){const p=P([x,y,z]);if(!p||p[0]<-500||p[0]>W+500)return;const s=p[2];g.save();g.translate(p[0],p[1]);
 if(w>.01){g.globalCompositeOperation='lighter';const G=g.createLinearGradient(0,0,0,3.5*s);G.addColorStop(0,`rgba(255,220,150,${.26*w})`);G.addColorStop(.6,`rgba(255,190,110,${.05*w})`);G.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=G;g.filter='blur(14px)';g.beginPath();g.moveTo(-.2*s,0);g.lineTo(.2*s,0);g.lineTo(1.35*s,3.5*s);g.lineTo(-1.35*s,3.5*s);g.fill();g.filter='none';const b=g.createRadialGradient(0,.05*s,0,0,.05*s,.9*s);b.addColorStop(0,`rgba(255,240,200,${.9*w})`);b.addColorStop(.2,`rgba(255,215,140,${.4*w})`);b.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=b;g.fillRect(-s,-s,2*s,2*s);
  for(let i=0;i<22;i++){const u=(hsh(i,1)+V*.035*(1+hsh(i,2)))%1,a=(hsh(i,3)-.5)*2;g.fillStyle=`rgba(255,235,190,${w*.55*Math.sin(u*3.14)*hsh(i,5)})`;g.beginPath();g.arc(a*s*(.25+u*.95)+Math.sin(V+i)*8,u*3.1*s,1.5+3*hsh(i,4),0,7);g.fill()}g.globalCompositeOperation='source-over'}
 g.strokeStyle=O;g.lineWidth=.03*s;g.beginPath();g.moveTo(0,-.2*s);g.lineTo(0,-4*s);g.stroke();g.beginPath();g.moveTo(-.07*s,-.24*s);g.lineTo(.07*s,-.24*s);g.quadraticCurveTo(.12*s,-.08*s,.36*s,.02*s);g.lineTo(-.36*s,.02*s);g.quadraticCurveTo(-.12*s,-.08*s,-.07*s,-.24*s);g.closePath();g.lineWidth=.05*s;g.lineJoin='round';g.stroke();g.fillStyle='#2f4a46';g.fill();g.fillStyle=w>.05?`rgb(255,${200+40*w},${110+90*w})`:'#4a4450';g.beginPath();g.ellipse(0,.03*s,.24*s,.055*s,0,0,7);g.fill();g.restore()}
// people: drawn on their own layer, tinted by how much light reaches them, a bright edge on the lamp side, and a reflection in the floor
function people(fn,o){const m=g,{lum=1,rim=-1,fy=1650,rimA=.75,z=0}=o;g=ALX;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);fn();
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(22,14,52,${L(.74,.0,lum)})`;g.fillRect(0,0,W,H);let G=g.createLinearGradient(rim<0?0:W,0,rim<0?W:0,0);G.addColorStop(.25,'rgba(20,12,50,0)');G.addColorStop(.95,`rgba(20,12,50,${.26})`);g.fillStyle=G;g.fillRect(0,0,W,H);G=g.createLinearGradient(0,fy-1000,0,fy);G.addColorStop(.5,'rgba(16,10,44,0)');G.addColorStop(1,'rgba(16,10,44,.42)');g.fillStyle=G;g.fillRect(0,0,W,H);
 g=RMX;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(AL,0,0);g.globalCompositeOperation='destination-out';g.drawImage(AL,-rim*6,4);g.globalCompositeOperation='source-in';g.fillStyle='#ffd59a';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
 g=m;g.save();g.globalAlpha=.2*lum+.04;g.filter='blur(4px)';g.beginPath();g.rect(-300,fy-8,W+600,H);g.clip();g.translate(0,2*fy+6);g.scale(1,-1);g.drawImage(AL,0,0);g.restore();g.drawImage(AL,0,0);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=rimA*.8*lum;g.filter='blur(1.5px)';g.drawImage(RM,0,0);g.restore()}
// props that only exist as shadows
const sball=(x,y,r)=>{const p=P([x,y,WZ]);g.fillStyle='#000';g.beginPath();g.arc(p[0],p[1],r*p[2],0,7);g.fill()};
const scup=(x,y,k,a=0)=>flat(x,y,WZ,()=>{g.rotate(a);g.scale(k,k);g.fillStyle='#000';g.strokeStyle='#000';g.beginPath();g.moveTo(-.3,-.62);g.lineTo(.3,-.62);g.quadraticCurveTo(.3,-.2,.06,-.14);g.lineTo(.05,.02);g.lineTo(.2,.08);g.lineTo(.2,.2);g.lineTo(-.2,.2);g.lineTo(-.2,.08);g.lineTo(-.05,.02);g.lineTo(-.06,-.14);g.quadraticCurveTo(-.3,-.2,-.3,-.62);g.fill();g.lineWidth=.06;for(const s of[-1,1]){g.beginPath();g.ellipse(s*.33,-.42,.13,.15,0,0,7);g.stroke()}});
