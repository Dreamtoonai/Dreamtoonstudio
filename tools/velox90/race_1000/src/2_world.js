// The road to 1,000: endless stands, neon lanes, paper walls, golden gate
const hsh=(a,b,c=0)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5;return h-Math.floor(h)},ZG=-1000*K;
function goal(){}
function pos(pl,t){return pl.path?pl.path(t):[0,0]}
let VT=0;
function stadium(t,hype){
 const s=g.createLinearGradient(0,0,0,1150);s.addColorStop(0,'#050416');s.addColorStop(.55,'#1a1250');s.addColorStop(.85,'#5b2a86');s.addColorStop(1,'#ff8a5c');g.fillStyle=s;g.fillRect(-600,-600,W+1200,H+1200);
 const zc=C.p[2],dir=C.w[2]<0?-1:1,far=74,z0=zc+dir*far,z1=zc-dir*4;
 // golden light of the gate on the horizon
 {const p=P([0,3,ZG]);if(p){const r=cl(p[2]*16,330,1500),G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,'rgba(255,225,130,.95)');G.addColorStop(.25,'rgba(255,170,60,.5)');G.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2);
  g.save();g.globalCompositeOperation='screen';g.translate(p[0],p[1]);g.rotate(t*.12);for(let i=0;i<14;i++){g.rotate(Math.PI/7);const q=g.createLinearGradient(0,0,r*1.7,0);q.addColorStop(0,'rgba(255,215,120,.34)');q.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(r*1.7,-r*.1);g.lineTo(r*1.7,r*.1);g.fill()}g.restore()}}
 for(const k of[-1,1]){poly([[k*8.6,0,z1],[k*8.6,0,z0],[k*22,13,z0],[k*22,13,z1]],'#0d0c2a');poly([[k*23,16.5,z1],[k*23,16.5,z0],[k*15,17.4,z0],[k*15,17.4,z1]],'#080720')}
 poly([[-8.6,0,z1],[8.6,0,z1],[8.6,0,z0],[-8.6,0,z0]],'#14612a');
 const a=Math.floor(Math.min(z0,z1)/2.6),b=Math.ceil(Math.max(z0,z1)/2.6);
 for(let i=a;i<=b;i++)poly([[-8.6,0,i*2.6],[8.6,0,i*2.6],[8.6,0,i*2.6+2.6],[-8.6,0,i*2.6+2.6]],i&1?'#27a04c':'#1b7f3a');
 // lanes
 for(const[x,col]of[[XR,'255,60,70'],[XM,'70,190,255']]){poly([[x-.72,.0,z1],[x+.72,.0,z1],[x+.72,.0,z0],[x-.72,.0,z0]],`rgba(${col},.2)`);for(const e of[-.78,.78])poly([[x+e-.045,.01,z1],[x+e+.045,.01,z1],[x+e+.045,.01,z0],[x+e-.045,.01,z0]],`rgba(${col},.95)`)}
 // 10-goal ticks
 for(let n=0;n<=1000;n+=10){const z=-n*K;if((z-zc)*dir<-2||(z-zc)*dir>26)continue;poly([[-1.75,.01,z-.025],[1.75,.01,z-.025],[1.75,.01,z+.025],[-1.75,.01,z+.025]],'rgba(255,255,255,.5)')}
 // boards
 for(const k of[-1,1])for(let i=Math.floor(Math.min(z0,z1)/6);i<=Math.max(z0,z1)/6;i++){const on=i&1,q=(y)=>[[k*8.3,y,i*6],[k*8.3,y,i*6+5.9]];poly([...q(0),...q(1.05).reverse()],on?'#1a1a66':'#0b0b34');poly([...q(.96),...q(1.05).reverse()],on?'#ffd84a':'#37dcff');
  const m=[k*8.28,.5,i*6+2.95],p=P(m),e=(a=>{const b=P([m[0],.5,m[2]+1]),d=P([m[0],.5,m[2]-1]);return b&&d?(b[0]>d[0]?b:d):null})(),u=P([m[0],1.0,m[2]]);if(p&&e&&u&&p[2]>25){g.save();g.transform((e[0]-p[0])/100,(e[1]-p[1])/100,(p[0]-u[0])/50,(p[1]-u[1])/50,p[0],p[1]);g.fillStyle=on?'#ffd84a':'#8fefff';g.font='400 62px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('VELOX 90',0,4);g.restore()}}
 // crowd, far rows first
 const st=1.05,n=Math.floor(far/st);for(let i=n;i>=-2;i--){const zi=Math.round(zc/st)+dir*i;for(const k of[-1,1])for(let r=9;r>=0;r--){const h1=hsh(zi,r,k),h2=hsh(zi,r,k+5);if(i>34&&h2<.35)continue;const j=Math.sin(t*(5+h1*3)+h2*7),wave=Math.max(0,Math.sin(zi*.35+t*5))**6,y=.95+r*1.17+Math.abs(j)*(.1+hype*.5)+wave*.35,p=P([k*(9.3+r*1.28),y,zi*st+h1*.4]);
   if(!p||p[0]<-90||p[0]>W+90||p[1]<-90||p[1]>H+90)continue;const h=p[2]*1.5,up=h2<(hype>.5?.75:.2)||wave>.5?1:0;g.drawImage(spr(cc[h1*8|0],h2>.45?1:0,up,cl(Math.floor(r/2.4),0,4)),p[0]-h*.33,p[1]-h*.5,h*.67,h)}}
 // camera flashes
 for(let i=0;i<22;i++)if(((t*4+i*3.7)%6)<.13+hype*.12){const p=P([(i&1?1:-1)*(10+(i*5)%11),2.5+(i*5)%10,zc+dir*(8+(i*7.3)%40)]);if(p){const r=p[2]*1.1,G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,'#fff');G.addColorStop(.25,'rgba(220,235,255,.6)');G.addColorStop(1,'rgba(200,225,255,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2)}}
 LAMP.length=0;for(let i=1;i<4;i++)for(const k of[-1,1])LAMP.push([k*17,17.5,(Math.floor(zc/22)+dir*i)*22+(k>0?8:0)]);
}
// flat drawing on a wall facing the road; coordinates in metres, y up
function onWall(z,fn){const o=P([0,1.5,z]),e=P([1,1.5,z]),u=P([0,2.5,z]);if(!o||!e||!u)return;g.save();g.transform(e[0]-o[0],e[1]-o[1],o[0]-u[0],o[1]-u[1],o[0],o[1]);fn(e[0]<o[0]);g.restore()}
const wt=(s,x,y,h,col,mir,ol,lw)=>{g.save();g.translate(x,-(y-1.5));if(mir)g.scale(-1,1);g.scale(h/100,h/100);g.font='italic 400 100px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(ol){g.strokeStyle=ol;g.lineWidth=lw||12;g.strokeText(s,0,0)}g.fillStyle=col;g.fillText(s,0,0);g.restore()};
function frame(z,w,h,T,col,edge){const D=.35;for(const k of[-1,1]){poly([[k*w,0,z-D],[k*w,0,z+D],[k*w,h,z+D],[k*w,h,z-D]],sh_(col,-.35));poly([[k*(w+.5),0,z-D],[k*(w+.5),0,z+D],[k*(w+.5),h,z+D],[k*(w+.5),h,z-D]],sh_(col,-.5));for(const e of C.p[2]>z?[D]:[-D]){poly([[k*w,0,z+e],[k*(w+.5),0,z+e],[k*(w+.5),h,z+e],[k*w,h,z+e]],col);poly([[k*(w+.2),0,z+e*1.02],[k*(w+.3),0,z+e*1.02],[k*(w+.3),h,z+e*1.02],[k*(w+.2),h,z+e*1.02]],edge)}}
 const e=C.p[2]>z?D:-D;poly([[-w-.5,h,z-D],[w+.5,h,z-D],[w+.5,h,z+D],[-w-.5,h,z+D]],sh_(col,-.55));poly([[-w-.5,h,z+e],[w+.5,h,z+e],[w+.5,h+T,z+e],[-w-.5,h+T,z+e]],col);for(const y of[h+.03,h+T-.11])poly([[-w-.5,y,z+e*1.02],[w+.5,y,z+e*1.02],[w+.5,y+.08,z+e*1.02],[-w-.5,y+.08,z+e*1.02]],edge);return z+e*1.05}
const PW=3.1,PH=3.0,NX=9,NY=7;
function wall(q,v){const z=q.z,broken=GOAL('R',v)*K>=q.n*K-1e-6,dt=v-q.t,big=q.n==500||q.n==900,f=frame(z,PW,PH+.05,1.05,'#1b1a5e',big?'#ffd84a':'#37dcff');
 onWall(f,m=>wt(q.n+' GOALS',0,PH+.58,.82,big?'#ffd84a':'#fff',m,'#0a0930',10));
 const cell=(i,j,ox=0,oy=0,oz=0,ro=0,sc=1)=>{const x=-PW+(i+.5)*2*PW/NX,y=.04+(j+.5)*(PH-.04)/NY,w=PW/NX*sc,h=PH/NY/2*sc,c=Math.cos(ro),n=Math.sin(ro);return[[-w,-h],[w,-h*.8],[w*.8,h],[-w,h]].map(([a,b])=>[x+ox+a*c-b*n*.6,Math.max(.02,y+oy+a*n*.7+b*c),z+oz+a*n*.8])};
 if(!broken){poly([[-PW,.04,z],[PW,.04,z],[PW,PH,z],[-PW,PH,z]],'#f6f3ea');onWall(z,m=>{g.globalAlpha=.9;for(let i=-4;i<5;i++){g.fillStyle=i&1?'rgba(220,30,50,.13)':'rgba(40,120,230,.10)';g.beginPath();g.moveTo(0,.1);g.lineTo(i*1.3,-1.45);g.lineTo(i*1.3+.65,-1.45);g.fill()}g.globalAlpha=1;wt(q.n,0,1.5,2.5,'#e0202f',m,'#1b1a5e',9)});
  // the paper bulges just before he hits it
  if(dt>-.12&&dt<0&&v>2.8){const p=P([XR,1.2,z]);if(p){const r=p[2]*1.0*(1+dt*5),G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],Math.max(1,r));G.addColorStop(0,'rgba(120,20,30,.45)');G.addColorStop(1,'rgba(120,20,30,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2)}}return}
 // torn edge that stays on the frame
 for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const h=hsh(i,j,q.n),edge=(i<1||i>NX-2)?h>.25:j>NY-2?h>.68:0;if(edge)poly(cell(i,j,0,0,0,(h-.5)*.4+Math.sin(v*9+i+j)*.08,.9),h>.7?'#e6e1d3':'#f6f3ea')}
 if(dt<0||dt>1.5||v<2.8)return;const T=q.slow?dt*q.slow:dt;
 for(let i=1;i<NX-1;i++)for(let j=0;j<NY-1;j++)for(let k=0;k<(big?3:1);k++){const h=hsh(i,j,q.n+k),h2=hsh(j,i,q.n+k*3),x=-PW+(i+.5)*2*PW/NX-XR,y=(j+.5)*PH/NY-1.1,d=Math.hypot(x,y)+.35,p=3.6/d*(1+h);const c=cell(i,j,x/d*p*T*.8,y/d*p*T*.8+1.4*h*T-2.6*T*T,-(2.5+h2*5)*T,T*(h-.5)*16,k?.42:.72);poly(c,h2<.3?'#e0202f':h2<.42?'#1b1a5e':h>.5?'#fffdf5':'#e9e4d6')}
 if(dt<.35){const p=P([XR,1.3,z]);if(p){const r=p[2]*(1+dt*9);g.save();g.globalCompositeOperation='screen';const G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,`rgba(255,250,225,${.95*(1-dt/.35)})`);G.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2);g.restore()}}}
function gate(v){const w=2.05,h=2.95,f=frame(ZG,w,h,1.3,'#e2a21c','#fff3b0');onWall(f,m=>wt('1,000',0,h+.68,1.3,'#fff',m,'#7a4a00',13));
 // finishing tape
 const sag=x=>1.32+.05*Math.sin(x*1.5+v*3);for(let i=0;i<16;i++){const a=-w+i*w/8,b=a+w/8;poly([[a,sag(a)-.13,ZG],[b,sag(b)-.13,ZG],[b,sag(b)+.13,ZG],[a,sag(a)+.13,ZG]],i&1?'#ffd84a':'#fff6cf')}
 for(let i=0;i<46;i++){const a=hsh(i,3),b=hsh(i,8),y=((b*6-v*(.35+a*.5))%6+6)%6,p=P([(a-.5)*8,y,ZG+(hsh(i,5)-.3)*5]);if(p&&p[2]<900){const r=p[2]*.03*(1+Math.sin(v*6+i)*.5);g.save();g.globalCompositeOperation='screen';g.fillStyle='rgba(255,220,120,.9)';g.beginPath();g.arc(p[0],p[1],Math.max(1,r),0,7);g.fill();g.restore()}}}
// light trail behind a runner
function trail(k,v,power){const x=k=='R'?RX_(v):XM,col=k=='R'?'255,70,50':'60,180,255',z=ZP(k,v),n=16,len=2.2+power*3.4;g.save();g.globalCompositeOperation='screen';g.lineCap='round';
 for(let q=0;q<7+power*9;q++){const y=.15+(q*.37%1.55),ox=(hsh(q,2)-.5)*.62,l=len*(.45+hsh(q,Math.floor(v*22))*.8);let o=null;for(let i=0;i<=n;i++){const u=i/n,p=P([x+ox*(1-u*.3)+Math.sin(v*22+q+u*7)*.05*u*(1+power),y+Math.sin(v*17+q*2+u*5)*.06*u*(1+power*2),z+.12+u*l]);if(p&&o&&p[2]<1400){g.strokeStyle=`rgba(${col},${(1-u)*(.3+power*.38)})`;g.lineWidth=Math.max(1,p[2]*(.05+power*.05)*(1-u*.8));g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(p[0],p[1]);g.stroke()}o=p}}
 const p=P([x,.9,z]);if(p&&p[2]<1500){const r=p[2]*(1.0+power*.7),G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,`rgba(${col},${.3+power*.4})`);G.addColorStop(1,`rgba(${col},0)`);g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2)}g.restore()}
