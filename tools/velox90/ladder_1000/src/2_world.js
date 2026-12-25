// Sky, clouds, the ladder, the golden 1,000 and the rocket.
// One rung = one goal: rung 992 is y=0, 937 is 55 rungs lower, 1,000 is 8 rungs higher.
const mkc=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};
const hsh=(a,b,c=0)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5;return h-Math.floor(h)};
const RS=.36,HWL=.98,TOPY=8*RS,YR=n=>(n-992)*RS;
function goal(){}
let SWAY=0,BROKEN=[]; // sideways shake at the top; rungs that snapped: {n,t,x}
const sway=y=>SWAY*(1+.12*y)*Math.sin(y*.5+1.2);
const blob=(p,r,col)=>{const G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,col+')');G.addColorStop(1,col.replace(/[\d.]+$/,'0')+')');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2)};
// cloud sprites, drawn once
const CLD=[0,1,2,3].map(i=>{const c=mkc(640,360),q=c.getContext('2d');const B=[];for(let k=0;k<9;k++){const u=k/8;B.push([90+u*460,235-Math.sin(u*Math.PI)*(60+50*hsh(k,i)),50+62*Math.sin(u*Math.PI)*(.6+.6*hsh(k,i,2))])}
 const pass=(d,dy,k,col)=>{q.fillStyle=col;for(const[x,y,r]of B){q.beginPath();q.arc(x,y+dy,r*k+d,0,7);q.fill()}q.beginPath();q.roundRect(70-d,215+dy-d,500+d*2,75+d*2,38);q.fill()};
 pass(0,0,1,'#9fc4ea');q.save();q.globalCompositeOperation='source-atop';pass(0,-16,.97,'#dcecfb');pass(0,-36,.9,'#ffffff');q.restore();return c});
function cloud(p,s,i,al=1){const q=P(p);if(!q||q[2]>2600)return;const w=q[2]*s,x=q[0],y=q[1];if(x<-w||x>W+w||y<-w||y>H+w)return;g.save();g.globalAlpha=al*cl((vw(p)[2]-1)/2.5);g.drawImage(CLD[i&3],x-w/2,y-w*.28,w,w*.5625);g.restore()}
function sky(t){
 const pt=C.w[1],G=g.createLinearGradient(0,0,0,H),down=cl(-pt*1.6);const mx=(a,b)=>a.map((v,i)=>Math.round(L(v,b[i],down)));
 G.addColorStop(0,`rgb(${mx([28,92,214],[104,186,246])})`);G.addColorStop(.5,`rgb(${mx([92,178,250],[70,150,226])})`);G.addColorStop(1,`rgb(${mx([214,240,255],[38,104,190])})`);g.fillStyle=G;g.fillRect(-400,-400,W+800,H+800);
 // golden light round the sign
 const p=P([0,TOPY+1.1,-.4]);if(p){const r=cl(p[2]*5,500,1700);g.save();g.globalCompositeOperation='screen';blob(p,r,'rgba(255,226,130,.95');g.translate(p[0],p[1]);g.rotate(t*.18);for(let i=0;i<12;i++){g.rotate(Math.PI/6);const q=g.createLinearGradient(0,0,r*1.6,0);q.addColorStop(0,'rgba(255,238,170,.55)');q.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(r*1.6,-r*.13);g.lineTo(r*1.6,r*.13);g.fill()}g.restore()}
 // a tiny football pitch far, far below
 const Y=-95,PT=(x,z,w,h,c)=>poly([[x-w,Y,z-h],[x+w,Y,z-h],[x+w,Y,z+h],[x-w,Y,z+h]],c);
 if(pt<-.25){PT(0,2,60,60,'rgba(74,150,96,.55)');for(let i=0;i<26;i++)PT((hsh(i,1)-.5)*96,(hsh(i,2)-.5)*96,3+4*hsh(i,3),3+4*hsh(i,4),i%3?'rgba(120,170,120,.5)':'rgba(196,186,160,.55)');PT(0,2,13,18,'#e8eef4');PT(0,2,10,15,'#2fa354');for(let i=0;i<5;i++)PT(0,-10+i*6,10,1.5,'#3cb865');for(const[x,z,w,h]of[[0,2,10,.2],[-10,2,.2,15],[10,2,.2,15],[0,-13,10,.2],[0,17,10,.2]])PT(x,z,w,h,'#fff')}
}
const CL=[];for(let i=0;i<46;i++)CL.push([(hsh(i,1)-.5)*46,-32+hsh(i,2)*46,-7-hsh(i,3)*26,5+6*hsh(i,4),i]);
for(let i=0;i<30;i++){const a=hsh(i,9)*6.28,r=5+hsh(i,8)*17;CL.push([Math.cos(a)*r,-46+hsh(i,7)*30,Math.sin(a)*r,6+5*hsh(i,6),i+50])}
CL.sort((a,b)=>a[2]-b[2]);
function clouds(t){CL.map(c=>[c,vw([c[0],c[1],c[2]])[2]]).filter(q=>q[1]>1.4).sort((a,b)=>b[1]-a[1]).forEach(([c])=>cloud([c[0]+Math.sin(t*.12+c[4])*1.2,c[1],c[2]],c[3],c[4],.96))}
const pole=(a,b,r,col,hi)=>{const p=P(a),q=P(b);if(!p||!q)return;for(const[k,c2,dx]of[[1,O,0],[.74,col,0],[.24,hi,-.28]]){const e=dx*r*2;const nx=-(q[1]-p[1]),ny=q[0]-p[0],m=Math.hypot(nx,ny)||1;const w0=p[2]*r*k,w1=q[2]*r*k,ox=nx/m,oy=ny/m,s=ox>0?1:-1;const e0=e*p[2]*s,e1=e*q[2]*s;g.fillStyle=c2;g.beginPath();g.moveTo(p[0]+ox*(w0+e0),p[1]+oy*(w0+e0));g.lineTo(q[0]+ox*(w1+e1),q[1]+oy*(w1+e1));g.lineTo(q[0]-ox*(w1-e1),q[1]-oy*(w1-e1));g.lineTo(p[0]-ox*(w0-e0),p[1]-oy*(w0-e0));g.fill()}};
// rung number plates hang on the right rail
function plate(n,col='#fff',big=1){const y=YR(n),p=P([HWL+.03+sway(y),y,.05]);if(!p||p[2]<26||p[2]>1500)return;const h=p[2]*.24*big,w=h*2.05;g.save();g.translate(p[0]+w*.34,p[1]);g.fillStyle=O;RR(-w/2-h*.09,-h/2-h*.09,w+h*.18,h*1.18,h*.24);g.fill();g.fillStyle=col=='#fff'?'#20357a':col;RR(-w/2,-h/2,w,h,h*.18);g.fill();txt(n>=1000?'1,000':n,0,h*.04,h*.82,'#fff');g.restore()}
function rungs(y0,y1,V){const a=Math.ceil(y0/RS),b=Math.floor(y1/RS);
 // far ones first when looking down, near ones first when looking up
 const L_=[];for(let i=a;i<=b;i++)L_.push(i);if(C.w[1]>0)L_.reverse();
 for(const i of L_){const y=i*RS,n=992+i,s=sway(y),br=BROKEN.find(q=>q.n==n&&V>=q.t);
  if(br){const u=V-br.t,fall=4.9*u*u;for(const k of[-1,1])pole([k*HWL+s,y,0],[k*(HWL-(k<0&&n==995?.6:.16+.12*hsh(n,k)))+s,y-.04,0],.042,'#d98a35','#ffd08a');
   for(const k of[-1,1])if(u<2.5){const x=k*.3+k*u*.9,r=k*(.4+u*9),yy=y-fall+.5*u;pole([x-Math.cos(r)*.3+s,yy-Math.sin(r)*.3,.25],[x+Math.cos(r)*.3+s,yy+Math.sin(r)*.3,.25],.042,'#d98a35','#ffd08a')}
   for(let q=0;q<14;q++)if(u<1.2){const h=hsh(q,n),p=P([(h-.5)*1.1+(h-.5)*u*3+s,y+u*(1.6*hsh(q,2))-fall*.8,.2+hsh(q,4)*u]);if(p){g.fillStyle=q&1?'#8a4f1c':'#ffd08a';g.fillRect(p[0]-p[2]*.02,p[1]-p[2]*.012,p[2]*.04,p[2]*.024)}}continue}
  pole([-HWL+s,y,0],[HWL+s,y,0],.042,n%100==0?'#ffd84a':'#d98a35',n%100==0?'#fff6c4':'#ffd08a')}}
function rails(y0,y1){const st=.72;const n=Math.ceil((y1-y0)/st);for(const k of[-1,1])for(let q=0;q<n;q++){const i=C.w[1]>0?n-1-q:q,a=y0+i*st,b=Math.min(y1,a+st);pole([k*HWL+sway(a),a-.02,0],[k*HWL+sway(b),b,0],.062,'#b96a22','#f2b266')}}
function sign(V){const s=sway(TOPY+1),p=P([s,TOPY+1.02,-.05]);if(!p)return;const z=p[2]*(1+.02*Math.sin(V*3));
 g.save();g.translate(p[0],p[1]);g.rotate(Math.sin(V*1.7)*.015+SWAY*.25);g.font='italic 400 100px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.scale(z*.0125,z*.0125);
 for(let i=9;i>0;i--){g.fillStyle='#8a5200';g.strokeStyle='#5b3300';g.lineWidth=10;g.strokeText('1,000',i*.8,i*1.1);g.fillText('1,000',i*.8,i*1.1)}
 g.strokeStyle='#fff7cf';g.lineWidth=9;g.strokeText('1,000',0,0);const G=g.createLinearGradient(0,-50,0,50);G.addColorStop(0,'#fff3a6');G.addColorStop(.45,'#ffcf33');G.addColorStop(.55,'#f0a313');G.addColorStop(1,'#ffdf6b');g.fillStyle=G;g.fillText('1,000',0,0);g.restore();
 for(let i=0;i<16;i++){const u=(V*.7+hsh(i,1))%1,q=P([(hsh(i,2)-.5)*3.6+s,TOPY+.3+hsh(i,3)*1.7,.1]);if(!q)continue;const r=q[2]*.12*Math.sin(u*Math.PI);g.fillStyle='#fffbe0';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,R=k&1?r*.22:r;g.lineTo(q[0]+Math.cos(a)*R,q[1]+Math.sin(a)*R)}g.fill()}}
// cartoon rocket; drawn in the flat, nose up, origin at the seat
function rocket(p,z,V,rot,part){g.save();g.translate(p[0],p[1]);g.rotate(rot);g.scale(z,z);g.lineJoin='round';g.lineWidth=.035;g.strokeStyle=O;
 const sh=(c,f)=>{g.beginPath();f();g.closePath();g.fillStyle=c;g.fill();g.stroke()};
 if(part=='back'){for(let i=0;i<3;i++){const f=1.1+.28*Math.sin(V*60+i*2);g.fillStyle=['#ff5a1f','#ffb02e','#fff6c0'][i];const w=.36-.1*i,l=(1.5-.45*i)*f;g.beginPath();g.moveTo(-w,1.15);g.quadraticCurveTo(-w*.9,1.15+l*.6,0,1.15+l);g.quadraticCurveTo(w*.9,1.15+l*.6,w,1.15);g.fill()}
  sh('#ffd84a',()=>{g.moveTo(-.42,.35);g.quadraticCurveTo(-1.0,.7,-.95,1.35);g.quadraticCurveTo(-.7,1.05,-.34,1.05)});sh('#ffd84a',()=>{g.moveTo(.42,.35);g.quadraticCurveTo(1.0,.7,.95,1.35);g.quadraticCurveTo(.7,1.05,.34,1.05)});
  sh('#4a5270',()=>{g.rect(-.3,.98,.6,.2)})}
 else{sh('#e8323c',()=>{g.moveTo(-.46,-.12);g.quadraticCurveTo(-.56,.55,-.34,1.05);g.lineTo(.34,1.05);g.quadraticCurveTo(.56,.55,.46,-.12);g.quadraticCurveTo(0,.1,-.46,-.12)});
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-.3,.4,.06,.36,.06,0,7);g.fill();g.fillStyle='rgba(60,0,20,.25)';g.beginPath();g.moveTo(.46,-.1);g.quadraticCurveTo(.56,.55,.34,1.03);g.lineTo(.12,1.03);g.quadraticCurveTo(.34,.5,.3,-.03);g.fill();
  g.scale(.01,.01);txt('9',0,52,62,'#fff',9)}
 g.restore()}
function smoke(x,y,z,V,t0,n=26){for(let i=0;i<n;i++){const u=i/n,p=P([x+(hsh(i,1)-.5)*(.3+u*1.5),y-1.7-u*6.5,z+(hsh(i,2)-.5)*(.2+u)]);if(!p)continue;const r=p[2]*(.18+u*.75)*(1+.12*Math.sin(V*20+i));g.fillStyle=`rgba(${i%3?'255,255,255':'222,232,244'},${.95-u*.55})`;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()}}
