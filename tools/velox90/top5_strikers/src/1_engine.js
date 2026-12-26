// Canvas, 3D camera, pitch lines, crowd seats, goal
let g=c.getContext('2d'),W=1080,H=1920;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,t)=>a+(b-a)*t,ss=t=>{t=cl(t);return t*t*(3-2*t)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// ---------- camera
let C;
function setCam(p,l,f){const s=(a,b)=>a.map((v,i)=>v-b[i]),n=a=>{const m=Math.hypot(...a);return a.map(v=>v/m)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const w=n(s(l,p)),r=n(x(w,[0,1,0]));C={p,w,r,u:x(r,w),f}}
const vw=q=>{const d=q.map((v,i)=>v-C.p[i]),D=a=>d[0]*a[0]+d[1]*a[1]+d[2]*a[2];return[D(C.r),D(C.u),D(C.w)]};
const sc=v=>[W/2+v[0]/v[2]*C.f,H*.56-v[1]/v[2]*C.f,C.f/v[2]];
const P=q=>{const v=vw(q);return v[2]<.4?null:sc(v)};
function poly(pts,fill){let v=pts.map(vw),o=[];const N=.4;for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length];if(a[2]>=N)o.push(a);if((a[2]>=N)!=(b[2]>=N)){const t=(N-a[2])/(b[2]-a[2]);o.push(a.map((k,j)=>L(k,b[j],t)))}}
 if(o.length<3)return;g.beginPath();o.forEach((k,i)=>{const s=sc(k);i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1])});g.closePath();g.fillStyle=fill;g.fill()}
function gl(x1,z1,x2,z2,w=.12){const d=Math.hypot(x2-x1,z2-z1),nx=-(z2-z1)/d*w/2,nz=(x2-x1)/d*w/2;poly([[x1+nx,0,z1+nz],[x2+nx,0,z2+nz],[x2-nx,0,z2-nz],[x1-nx,0,z1-nz]],'rgba(255,255,255,.88)')}
function seg(a,b,w,col){const p=P(a),q=P(b);if(!p||!q)return;g.strokeStyle=col;g.lineWidth=Math.max(1,w*(p[2]+q[2])/2);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
// ---------- crowd
const crowd=[];const cc=['#1f6fd6','#2f86ff','#e9eef7','#d8343c','#b3262e','#f2c14e','#26324a','#8fa3c4'];
for(let r=0;r<17;r++){for(let x=-46;x<46;x+=.95)crowd.push([x+rnd()*.5,2+r*.85,-7-r*1.15,cc[rnd()*8|0],rnd()*7,rnd()]);
 for(let z=-6;z<62;z+=1.3)for(const s of[-1,1])crowd.push([s*(39+r*1.15),2+r*.85,z+rnd()*.6,cc[rnd()*8|0],rnd()*7,rnd()])}
for(let r=0;r<14;r++)for(let x=-46;x<46;x+=1.25)crowd.push([x+rnd()*.5,2+r*.95,66+r*1.3,cc[rnd()*8|0],rnd()*7,rnd()]);
function goal(t){ // net bulges after the ball arrives
 const b=t>S.tg?Math.exp(-(t-S.tg)*1.6)*Math.cos((t-S.tg)*9)*.55+.12:0,N='rgba(235,242,255,.42)',G=3.66,h=2.44;
 const bk=(x,y)=>{const d=Math.hypot(x-S.to[0],y-S.to[1]);return[x,y,-1.9-b*Math.exp(-d*d*.8)]};
 for(let i=0;i<=20;i++){const x=-G+i*G/10;for(let j=0;j<8;j++)seg(bk(x,j*h/8),bk(x,(j+1)*h/8),.025,N);seg([x,h,0],bk(x,h),.025,N)}
 for(let j=0;j<=8;j++){for(let i=0;i<20;i++)seg(bk(-G+i*G/10,j*h/8),bk(-G+(i+1)*G/10,j*h/8),.025,N);for(const s of[-G,G])seg([s,j*h/8,0],bk(s,j*h/8),.025,N)}
 for(let k=1;k<5;k++)for(const s of[-G,G])seg([s,0,-k*.4],[s,h,-k*.4],.025,N);
 g.lineCap='round';seg([-G,0,0],[-G,h,0],.14,'#fff');seg([G,0,0],[G,h,0],.14,'#fff');seg([-G,h,0],[G,h,0],.14,'#fff')}
