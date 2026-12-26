// Crowd, floodlights, grass, depth of field, ball, impact effects
// ---- upgraded look: crowd sprites, floodlights, depth of field, rim light, bloom
const mkc=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};
const cid={},spr=(col,sk,up,dk)=>{const k=col+sk+up+dk;if(cid[k])return cid[k];const q=mkc(48,72),x=q.getContext('2d');x.lineCap='round';
 const sk1=sk?'#c98f68':'#6f452c';x.fillStyle=col;x.beginPath();x.roundRect(9,34,30,40,10);x.fill();x.strokeStyle=col;x.lineWidth=8;
 x.beginPath();if(up){x.moveTo(12,40);x.lineTo(5,18);x.moveTo(36,40);x.lineTo(43,18)}else{x.moveTo(11,42);x.lineTo(7,60);x.moveTo(37,42);x.lineTo(41,60)}x.stroke();
 if(up){x.fillStyle=sk1;for(const a of[5,43]){x.beginPath();x.arc(a,13,5,0,7);x.fill()}}
 x.fillStyle=sk1;x.beginPath();x.arc(24,23,10,0,7);x.fill();x.fillStyle='#1b1210';x.beginPath();x.arc(24,20,10.5,Math.PI,0);x.fill();
 x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(5,10,32,${dk*.17+.1})`;x.fillRect(0,0,48,72);const l=x.createLinearGradient(0,8,0,50);l.addColorStop(0,'rgba(190,215,255,.4)');l.addColorStop(1,'rgba(190,215,255,0)');x.fillStyle=l;x.fillRect(0,0,48,72);return cid[k]=q};
const LAMP=[[-40,27,-24],[-14,30,-31],[14,30,-31],[40,27,-24],[-56,26,30],[56,26,30],[-24,27,92],[24,27,92]];
function stadium(t,hype){
 const s=g.createLinearGradient(0,0,0,1100);s.addColorStop(0,'#030716');s.addColorStop(.6,'#0b1e48');s.addColorStop(1,'#1d4684');g.fillStyle=s;g.fillRect(-400,-400,W+800,H+800);
 poly([[-60,0,-6],[60,0,-6],[60,20,-30],[-60,20,-30]],'#0a1226');poly([[-60,0,65],[60,0,65],[60,17,88],[-60,17,88]],'#0a1226');
 for(const k of[-1,1])poly([[k*38,0,-6],[k*38,0,90],[k*60,19,90],[k*60,19,-6]],'#091022');
 for(const q of crowd){const j=Math.sin(t*(4+q[5]*3)+q[4]),y=q[1]+Math.abs(j)*(.1+hype*.6),p=P([q[0],y,q[2]]);if(!p||p[0]<-60||p[0]>W+60||p[1]<-60||p[1]>H+40)continue;
  const h=p[2]*1.25,up=(hype>.5?q[5]<.75:q[5]<.12)?1:0,row=cl(Math.floor((q[1]-2)/3.4),0,4);g.drawImage(spr(q[3],q[5]>.45?1:0,up,row),p[0]-h*.33,p[1]-h*.4,h*.67,h)}
 for(let i=0;i<26;i++)if(((t*4+i*3.7)%8)<.14+hype*.12){const p=P([-34+(i*7.3)%68,4+(i*5)%12,-10-(i*5)%12*1.3]);if(p){const r=p[2]*1.1,G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.25,'rgba(220,235,255,.6)');G.addColorStop(1,'rgba(200,225,255,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2)}}
 // roof edge
 poly([[-60,21,-31],[60,21,-31],[60,23,-20],[-60,23,-20]],'#060b1a');
 poly([[-90,0,-6],[90,0,-6],[90,0,100],[-90,0,100]],'#14612a');
 for(let i=-1;i<18;i++){poly([[-38,0,i*5.5],[38,0,i*5.5],[38,0,i*5.5+5.5],[-38,0,i*5.5+5.5]],i%2?'#2ba04a':'#1f8238')}
 // grass texture near the lens
 {const cx=Math.round(C.p[0]+C.w[0]*5),cz=Math.round(C.p[2]+C.w[2]*5);for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let n=0;n<3;n++){const X=cx+a,Z=cz+b,h=Math.sin(X*127.1+Z*311.7+n*74.7)*43758.5,r=h-Math.floor(h),r2=(r*97)%1;if(Z<.2)continue;const p=P([X+r,0,Z+r2]);if(!p||p[2]<50||p[1]<0)continue;const l=p[2]*.05*(1+r2);g.strokeStyle=r>.5?'rgba(150,235,130,.32)':'rgba(6,60,24,.34)';g.lineWidth=Math.max(1,p[2]*.009);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(r-.5)*l,p[1]-l);g.stroke()}}
 gl(-34,0,34,0);gl(-34,0,-34,90);gl(34,0,34,90);gl(-20.15,0,-20.15,16.5);gl(20.15,0,20.15,16.5);gl(-20.15,16.5,20.15,16.5);gl(-9.16,0,-9.16,5.5);gl(9.16,0,9.16,5.5);gl(-9.16,5.5,9.16,5.5);gl(-34,52.5,34,52.5);
 let o=null;for(let a=-.93;a<=.94;a+=.055){const q=[Math.sin(a)*9.15,11+Math.cos(a)*9.15];if(o)gl(o[0],o[1],q[0],q[1]);o=q}
 poly([[-.13,0,10.87],[.13,0,10.87],[.13,0,11.13],[-.13,0,11.13]],'#fff');
 for(let i=0;i<9;i++){const x=-36+i*8,on=i%2;poly([[x,0,-4.6],[x+7.8,0,-4.6],[x+7.8,1.1,-4.6],[x,1.1,-4.6]],on?'#0d1f55':'#0a1430');poly([[x,1.02,-4.59],[x+7.8,1.02,-4.59],[x+7.8,1.1,-4.59],[x,1.1,-4.59]],on?'#ffd84a':'#37dcff');
  const p=P([x+3.9,.52,-4.55]),q=P([x+4.9,.52,-4.55]);if(p&&q&&q[0]>p[0]){g.fillStyle=on?'#ffd84a':'#7deaff';g.font='italic 400 '+(p[2]*.8)+'px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('VELOX 90',p[0],p[1],p[2]*7)}}
}
function lamps(){g.save();g.globalCompositeOperation='screen';for(const l of LAMP){const p=P(l);if(!p||p[0]<-500||p[0]>W+500||p[1]<-900||p[1]>H)continue;const r=cl(p[2]*13,240,760),G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);G.addColorStop(0,'rgba(235,245,255,.95)');G.addColorStop(.06,'rgba(200,225,255,.6)');G.addColorStop(.3,'rgba(110,160,255,.2)');G.addColorStop(1,'rgba(60,110,255,0)');g.fillStyle=G;g.fillRect(p[0]-r,p[1]-r,r*2,r*2);
  g.fillStyle='rgba(255,255,255,.95)';const w=p[2]*.55;for(let a=-2;a<3;a++)for(let b=0;b<2;b++){g.beginPath();g.arc(p[0]+a*w,p[1]+b*w,w*.4,0,7);g.fill()}
  // beam
  const e=[W/2+(p[0]-W/2)*.2,H*.8],B=g.createLinearGradient(p[0],p[1],e[0],e[1]);B.addColorStop(0,'rgba(170,205,255,.16)');B.addColorStop(1,'rgba(170,205,255,0)');g.fillStyle=B;g.beginPath();g.moveTo(p[0]-12,p[1]);g.lineTo(p[0]+12,p[1]);g.lineTo(e[0]+330,e[1]);g.lineTo(e[0]-330,e[1]);g.fill()}g.restore()}
const LY=mkc(W,H),LX=LY.getContext('2d'),RM=mkc(W,H),RX=RM.getContext('2d'),HB=mkc(W/2,H/2),HX=HB.getContext('2d'),BL=mkc(W/4,H/4),BX=BL.getContext('2d');
let LMAIN=g;function lit(fn,z){const m=g.getTransform(),main=g;LMAIN=main;LX.setTransform(1,0,0,1,0,0);LX.clearRect(0,0,W,H);LX.setTransform(m);g=LX;fn();g=main;
 const d=cl(z*.022,2,13);LX.setTransform(1,0,0,1,0,0);
 RX.globalCompositeOperation='source-over';RX.clearRect(0,0,W,H);RX.drawImage(LY,0,0);RX.globalCompositeOperation='destination-out';RX.drawImage(LY,-d,d*.7);RX.globalCompositeOperation='source-in';RX.fillStyle='#bfe0ff';RX.fillRect(0,0,W,H);
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(LY,0,0);g.globalAlpha=.8;g.drawImage(RM,0,0);g.restore()}
let CAMX={roll:0,zoom:1,dof:0};
function world(v,t,hype,items){const main=g,k=CAMX,rot=q=>{q.translate(W/2,H/2);q.rotate(k.roll);const z=k.zoom*(1+Math.abs(k.roll)*1.7);q.scale(z,z);q.translate(-W/2,-H/2)};
 main.save();
 if(k.dof){g=HX;HX.setTransform(.5,0,0,.5,0,0);HX.save();rot(HX);stadium(v,hype);HX.restore();g=main;g.save();g.filter=`blur(${k.dof}px)`;g.drawImage(HB,-20,-20,W+40,H+40);g.restore();rot(g)}else{rot(g);stadium(v,hype)}
 lamps();
 items.push({p:[0,-.05],d:()=>goal(t)});items.map(i=>({z:vw([i.p[0],.8,i.p[1]])[2],d:i.d,star:i.star})).filter(i=>i.z>(i.star&&k.near||.75)).sort((a,b)=>b.z-a.z).forEach(i=>i.star?lit(i.d,C.f/i.z):i.d());
 main.restore();
 // bloom + grade
 BX.filter='blur(5px) brightness(.9) contrast(1.5)';BX.drawImage(g.canvas,0,0,W/4,H/4);BX.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.24;g.drawImage(BL,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='soft-light';const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'rgba(40,90,255,.35)');G.addColorStop(.55,'rgba(255,255,255,.05)');G.addColorStop(1,'rgba(255,190,90,.28)');g.fillStyle=G;g.fillRect(0,0,W,H);g.restore();
 const q=g.createRadialGradient(W/2,H/2,640,W/2,H/2,1230);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,4,20,.68)');g.fillStyle=q;g.fillRect(0,0,W,H)}
function drawBall(t){const b=ball(t),s=P([b[0],0,b[2]]),p=P(b);if(!p||!s)return;const l=S.ball.at(-1);
 if(t>l[1]&&t<S.tg+.05){g.save();g.globalCompositeOperation='screen';for(let i=26;i>0;i--){const q=P(ball(Math.max(l[1],t-i*.009)));if(q){g.fillStyle=`rgba(255,${200-i*4},60,${.013*(27-i)/2})`;g.beginPath();g.arc(q[0],q[1],q[2]*.21*(1-i/34),0,7);g.fill()}}g.restore()}
 g.fillStyle='rgba(0,25,8,.45)';g.beginPath();g.ellipse(s[0],s[1],s[2]*.2,s[2]*.07,0,0,7);g.fill();ballAt(p[0],p[1],p[2]*.19,(b[0]+b[2])*3.2+t*2)}
function ballAt(x,y,R,a){g.save();g.translate(x,y);g.fillStyle='#fff';g.strokeStyle=O;g.lineWidth=Math.max(2,R*.1);g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();g.clip();g.save();g.rotate(a);g.fillStyle='#15171f';g.strokeStyle='#8b93a5';g.lineWidth=R*.035;const pent=(cx,cy,r,q)=>{g.beginPath();for(let i=0;i<5;i++){const u=q+i*Math.PI*.4;g.lineTo(cx+Math.cos(u)*r,cy+Math.sin(u)*r)}g.closePath();g.fill()};
 for(let i=0;i<5;i++){const u=i*Math.PI*.4;g.beginPath();g.moveTo(Math.cos(u)*R*.3,Math.sin(u)*R*.3);g.lineTo(Math.cos(u)*R*.62,Math.sin(u)*R*.62);g.moveTo(Math.cos(u)*R*.62,Math.sin(u)*R*.62);g.lineTo(Math.cos(u+.63)*R*.8,Math.sin(u+.63)*R*.8);g.lineTo(Math.cos(u+1.257)*R*.62,Math.sin(u+1.257)*R*.62);g.stroke();pent(Math.cos(u+.0)*R*.93,Math.sin(u)*R*.93,R*.3,u+Math.PI)}pent(0,0,R*.32,0);g.restore();
 const G=g.createRadialGradient(-R*.35,-R*.4,R*.1,0,0,R*1.05);G.addColorStop(0,'rgba(255,255,255,.35)');G.addColorStop(.5,'rgba(120,140,190,.08)');G.addColorStop(1,'rgba(10,18,60,.62)');g.fillStyle=G;g.fillRect(-R,-R,R*2,R*2);g.restore()}
function burst(pt,dt,grass){const p=P(pt);if(!p||dt<0)return;if(dt<.3){const u=dt/.3;g.save();g.globalCompositeOperation='screen';g.strokeStyle=`rgba(255,240,190,${.9*(1-u)})`;g.lineWidth=p[2]*.1*(1-u);g.beginPath();g.arc(p[0],p[1],p[2]*(.15+u*.95),0,7);g.stroke();g.lineWidth=p[2]*.025*(1-u);for(let i=0;i<12;i++){const a=i*.5236+.2,r=p[2]*(.3+u*.9);g.beginPath();g.moveTo(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r);g.lineTo(p[0]+Math.cos(a)*r*1.35,p[1]+Math.sin(a)*r*1.35);g.stroke()}g.restore()}
 if(grass&&dt<.9)for(let i=0;i<34;i++){const a=i*2.4,s=.5+(i*37%10)/6,q=P([pt[0]+Math.cos(a)*s*dt,Math.max(0,(1.6+(i*13%10)/5)*dt-4.9*dt*dt),pt[2]+Math.sin(a)*s*dt]);if(q){g.fillStyle=i%3?'#2f9e45':'#6b4a2a';const r=q[2]*.018*(1+i%3*.4);g.save();g.translate(q[0],q[1]);g.rotate(i+dt*9);g.fillRect(-r,-r*.5,r*2,r);g.restore()}}}
