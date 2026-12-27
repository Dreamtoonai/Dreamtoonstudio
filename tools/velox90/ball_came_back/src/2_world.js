// Two worlds with one wall between them: backdrops, ground, bricks, year sign, ball
const LX=null,LMAIN=null;
const mkc=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};
const hsh=(a,b,c=0)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5;return h-Math.floor(h)};
function goal(){}
// 10 child red, 11 child blue, 12 young green, 13 claret and blue, 14 old wine, 15 old blue, 16 new child
KT.push(['#e8523f','#ffffff','#3b4468','','#ffffff'],['#5bb4f0','#ffffff','#f4f1e6','','#ffffff'],['#17a264','#ffffff','#17131c','','#17a264'],['#a3224a','#ffd84a','#23408f','','#23408f'],['#96303f','#ffffff','#39415a','','#e8e3d6'],['#3d68a8','#ffffff','#39415a','','#e8e3d6'],['#ffd21f','#1b2852','#2b3c7a','','#ffffff']);
const quad=(a,b,c,d,f)=>poly([a,b,c,d],f);
function flat(x,y,z,fn){const p=P([x,y,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.scale(p[2],p[2]);g.lineJoin=g.lineCap='round';fn();g.restore()}
const T1=(s,x,y,h,col,o,w,mw)=>{g.save();g.translate(x,y);g.scale(h/100,h/100);txt(s,0,0,100,col,o||0,mw?mw/h*100:0);g.restore()};
const box=(x,y,w,h,r,f,l,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(l){g.strokeStyle=l;g.lineWidth=lw;g.stroke()}g.fillStyle=f;g.fill()};
const line=(a,b,w,col)=>{const p=P(a),q=P(b);if(!p||!q)return;g.strokeStyle=col;g.lineCap='round';g.lineWidth=w*(p[2]+q[2])/2;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
// ---- backdrops: 900 x 1100, 100 px a metre, x runs from the wall outwards, y=1100 is the ground
const SKY=[[['#ff8a4a','#ffd38a'],['#4fb7ea','#d8f3ff']],[['#f2a25a','#ffe9b0'],['#3a9be6','#c9ecff']],[['#141a4a','#4a3a96'],['#0d2050','#2a62a8']],[['#5b3b8c','#ff9a6b'],['#5b3b8c','#ff9a6b']]];
const BGC={};
function bg(w,s){const key=w+'|'+s;if(BGC[key])return BGC[key];const q=mkc(900,1100),x=q.getContext('2d'),G=x.createLinearGradient(0,100,0,1050);G.addColorStop(0,SKY[w][s][0]);G.addColorStop(1,SKY[w][s][1]);x.fillStyle=G;x.fillRect(0,0,900,1100);x.lineJoin=x.lineCap='round';
 const R=(a,b,c,d,f,l=5)=>{x.beginPath();x.rect(a,b,c,d);x.fillStyle=f;x.fill();if(l){x.strokeStyle=O;x.lineWidth=l;x.stroke()}},C=(a,b,r,f,l=0)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill();if(l){x.strokeStyle=O;x.lineWidth=l;x.stroke()}},Po=(p,f,l=5)=>{x.beginPath();p.forEach((v,i)=>i?x.lineTo(...v):x.moveTo(...v));x.closePath();x.fillStyle=f;x.fill();if(l){x.strokeStyle=O;x.lineWidth=l;x.stroke()}};
 const cloud=(a,b,k)=>{x.globalAlpha=.75;for(const[dx,dy,r]of[[0,0,34],[38,-14,42],[84,0,32],[42,10,36]])C(a+dx*k,b+dy*k,r*k,'#fff');x.globalAlpha=1};
 if(w<2){C(s?260:250,s?330:470,70,s?'#fff3b0':'#fff0a8');cloud(90,s?470:330,1);cloud(380,s?300:240,1.2)}
 if(w==0){ // the street
  const col=s?['#f4e2c0','#ef9f86','#a9d6c8','#f0cf6e','#d8a7c9']:['#f7d9a0','#e8735a','#f2ead8','#d99a4a','#c96a7a'];
  for(let i=0,a=-10;a<900;i++){const W_=150+hsh(i,s)*70,h=300+hsh(i,s,2)*190,y=1100-h;R(a,y,W_,h,col[i%5]);Po([[a-14,y],[a+W_/2,y-70-hsh(i,3)*30],[a+W_+14,y]],s?'#b5563c':'#a8442f');
   for(let r=0;r<Math.floor(h/125);r++)for(let k=0;k<2;k++){const wx=a+W_*(.16+k*.44),wy=y+34+r*122;if(r==Math.floor(h/125)-1&&k==0&&h>300){R(wx,wy+10,W_*.28,1100-wy-10,'#6b3b2a');continue}R(wx,wy,W_*.26,62,hsh(i,r,k+s)>.45?'#fff0a0':'#4a6a90',4);x.strokeStyle=O;x.lineWidth=3;x.beginPath();x.moveTo(wx+W_*.13,wy);x.lineTo(wx+W_*.13,wy+62);x.stroke();R(wx-5,wy+62,W_*.26+10,9,'#fff',3)}a+=W_+4}
  x.strokeStyle=O;x.lineWidth=4;x.beginPath();x.moveTo(0,790);x.quadraticCurveTo(300,850,620,760);x.stroke();['#ffffff','#ff6a5a','#5ab0ff','#ffd84a','#ffffff'].forEach((c,i)=>{const a=70+i*95,b=806+22*Math.sin(i*.8);Po([[a,b],[a+52,b+4],[a+48,b+68],[a+4,b+66]],c,4)})}
 if(w==1){ // the training ground
  for(let i=0;i<8;i++){const a=i*125+30,b=900-hsh(i,s)*60;R(a-8,b,16,200,'#7a4a2a',4);for(const[dx,dy,r]of[[-34,10,46],[34,8,46],[0,-34,56]])C(a+dx,b+dy,r+3,O);for(const[dx,dy,r]of[[-34,10,46],[34,8,46],[0,-34,56]])C(a+dx,b+dy,r,s?'#3fae62':'#6fae3f')}
  R(0,985,900,115,'#e9e4d2');for(let i=0;i<12;i++)R(i*78,985,4,115,'#b9b29a',0);x.strokeStyle=O;x.lineWidth=5;x.strokeRect(0,985,900,115);
  for(const a of[230,640]){R(a-7,420,14,680,'#8f9ab5',4);R(a-62,380,124,62,'#39415a');for(let i=0;i<6;i++)C(a-40+(i%3)*40,396+(i/3|0)*30,11,'#fff6c8')}}
 if(w==2){ // the stadium
  Po([[0,330],[900,250],[900,1100],[0,1100]],s?'#17346e':'#3a2a6e');const P_=s?['#7cc9ff','#ffffff','#ffd84a','#c23a5e']:['#ffffff','#ff5a4a','#ffd84a','#8fd6a0'];
  for(let r=0;r<17;r++)for(let i=0;i<34;i++){const a=i*27+(r%2)*13+hsh(i,r)*8,b=385+r*37-a*.05;C(a,b+10,12,P_[hsh(i,r,s+4)*4|0]);C(a,b-6,7,['#e9b991','#8a5a3c','#dba57c'][hsh(i,r,9)*3|0])}
  for(const b of[360,690]){R(-5,b,910,20,'#0f142c',0);R(-5,b,910,5,'#ffd84a',0)}
  for(const a of[200,560]){const H_=x.createRadialGradient(a,190,10,a,190,260);H_.addColorStop(0,'rgba(255,250,210,.75)');H_.addColorStop(1,'rgba(255,250,210,0)');x.fillStyle=H_;x.fillRect(a-260,0,520,460);R(a-90,150,180,80,'#39415a');for(let i=0;i<10;i++)C(a-68+(i%5)*34,172+(i/5|0)*36,13,'#fffbe0')}
  R(-5,1020,910,80,s?'#2a62a8':'#a3224a');for(let i=0;i<6;i++){x.fillStyle='rgba(255,255,255,.85)';x.fillRect(40+i*150,1050,90,14)}}
 if(w==3){ // the old field at sunset
  const H_=x.createRadialGradient(60,900,30,60,900,520);H_.addColorStop(0,'rgba(255,240,170,1)');H_.addColorStop(.25,'rgba(255,205,120,.85)');H_.addColorStop(1,'rgba(255,170,110,0)');x.fillStyle=H_;x.fillRect(0,300,900,800);
  cloud(300,480,1.3);cloud(560,330,1);x.fillStyle='#7a4a7e';x.beginPath();x.moveTo(0,960);x.quadraticCurveTo(220,850,430,940);x.quadraticCurveTo(640,820,900,900);x.lineTo(900,1100);x.lineTo(0,1100);x.fill();x.fillStyle='#5a3a66';x.beginPath();x.moveTo(0,1030);x.quadraticCurveTo(300,950,900,1010);x.lineTo(900,1100);x.lineTo(0,1100);x.fill();
  if(s){R(478,780,22,300,'#3a2440',0);for(const[dx,dy,r]of[[0,-20,90],[-70,20,60],[72,18,62]])C(489+dx,770+dy,r,'#3a2440')}else{x.strokeStyle='#f3e6e0';x.lineWidth=10;x.strokeRect(330,930,210,170)}}
 return BGC[key]=q}
const GR=[[['#c98a5a','#a86a42'],['#c7b694','#a89873']],[['#6fb04a','#5c9a3c'],['#4fb35a','#419c4c']],[['#2f9a4a','#268540'],['#2f9a4a','#268540']],[['#b58a4a','#9a713a'],['#b58a4a','#9a713a']]];
const BZ=-6;
// one side of the wall: s 0 left, 1 right; a = opacity, rise = how far it still has to come up
function side(w,s,a,rise=0){if(a<=0)return;const k=s?1:-1;g.save();g.globalAlpha=a;const A=P([0,-rise,BZ]),B=P([k*9,11-rise,BZ]);
 if(A&&B){g.save();g.translate(A[0],B[1]);g.scale((B[0]-A[0])/900,(A[1]-B[1])/1100);g.drawImage(bg(w,s),0,0);g.restore()}
 const[c1,c2]=GR[w][s];quad([0,0,BZ],[k*12,0,BZ],[k*12,0,5],[0,0,5],c1);for(let i=0;i<6;i++){const z=BZ+i*2;if(w)quad([0,0,z],[k*12,0,z],[k*12,0,z+1],[0,0,z+1],c2);else{line([0,0,z],[k*12,0,z],.03,c2);line([0,0,z+1],[k*12,0,z+1],.03,c2);for(let j=0;j<10;j++)line([k*(j+(i%2)*.5),0,z],[k*(j+(i%2)*.5),0,z+1],.03,c2)}}
 line([0,0,BZ],[k*12,0,BZ],.05,O);g.restore()}
function dusk(){const G=g.createLinearGradient(0,0,0,1250);G.addColorStop(0,'#4a3286');G.addColorStop(.55,'#c4657c');G.addColorStop(1,'#ffb070');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);
 const s=P([-2,3.2,-40]);if(s){const q=g.createRadialGradient(s[0],s[1],20,s[0],s[1],900);q.addColorStop(0,'rgba(255,244,190,1)');q.addColorStop(.1,'rgba(255,236,170,.95)');q.addColorStop(.14,'rgba(255,214,130,.6)');q.addColorStop(1,'rgba(255,170,110,0)');g.fillStyle=q;g.fillRect(-300,-300,W+600,H+600)}
 for(const[x,y,k]of[[-13,15,1],[9,18,1.3],[-3,23,.9],[20,13,1]])for(const[a,b,r]of[[0,0,1.2],[1.4,.5,1.6],[3,0,1.2],[1.5,-.3,1.5]]){const p=P([x+a*k,y+b*k,-40]);if(p){g.fillStyle='rgba(255,214,200,.55)';g.beginPath();g.arc(p[0],p[1],p[2]*r*k,0,7);g.fill()}}
 for(const[z,h0,a,f,c]of[[-38,2.6,1.5,.16,'#8d5488'],[-30,1.0,.8,.27,'#5f3c6c']]){const p=[];for(let x=-50;x<=50;x+=2)p.push(P([x,h0+a*Math.sin(x*f+z),z]));g.fillStyle=c;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));const e=P([50,-1,z]),b=P([-50,-1,z]);g.lineTo(e[0],e[1]);g.lineTo(b[0],b[1]);g.fill()}
 for(let i=0;i<20;i++)quad([-40,0,-30+i*2],[40,0,-30+i*2],[40,0,-28+i*2],[-40,0,-28+i*2],i%2?'#b88c4c':'#a87e42');line([-50,0,-30],[50,0,-30],.06,'#4a2c58');}
const BR=['#c8553d','#b8472f','#d4674a','#c04f38','#a93f2b'],MO='#6e2a20';
const BH=.2,BL_=.5;
// the wall: hw half thickness, H_ height, zf front end; from = -1 seen from the left, 1 from the right; crack 0..1; fall seconds since it burst
function wall(hw,H_,zf,from,crack,fall,thin){
 if(fall>=0){ // loose bricks
  const n=Math.round(H_/BH),B=[];for(let r=0;r<n;r++)for(let i=0;i<13;i++){if(thin&&hsh(r,i,8)>.3)continue;const z=zf-(i+.5+(r%2)*.5)*BL_,y=(r+.5)*BH,d=Math.hypot(z+.2,y-1.25),u=fall-d*.09-.0;let X=0,Y=y,Z_=z,a=0;if(u>0){const vx=(hsh(r,i,1)-.55)*3.4/(1+d*.4),vy=1.6*hsh(r,i,2)/(1+d*.5),vz=(hsh(r,i,3)-.5)*1.4,tf=(vy+Math.sqrt(vy*vy+19.6*(y-.07)))/9.8,q=Math.min(u,tf);X=vx*q;Y=y+vy*q-4.9*q*q;Z_=z+vz*q;a=(hsh(r,i,4)-.5)*9*q;if(u>=tf)Y=.07+.05*hsh(r,i,5)}if(thin){if(Z_>-.7)continue;X*=2.4}B.push([X,Y,Z_,a,BR[(r*3+i*7)%5]])}
  B.sort((a,b)=>vw([b[0],b[1],b[2]])[2]-vw([a[0],a[1],a[2]])[2]);for(const[X,Y,Z_,a,c]of B){const p=P([X,Y,Z_]);if(!p)continue;g.save();g.translate(p[0],p[1]);g.rotate(a);const s=p[2];g.fillStyle=c;g.strokeStyle=O;g.lineWidth=s*.02;g.beginPath();g.rect(-.2*s,-.09*s,.4*s,.18*s);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.16)';g.fillRect(-.2*s,-.09*s,.4*s,.05*s);g.restore()}return}
 if(from){const x=from*hw,n=Math.ceil(H_/BH-.01);quad([x,0,BZ],[x,0,zf],[x,H_,zf],[x,H_,BZ],MO);for(let r=0;r<n;r++)for(let i=0;i<15;i++){let a=zf-(i-(r%2)*.5)*BL_-.015,b=a-BL_+.03;a=Math.min(a,zf);b=Math.max(b,BZ);if(b>=a)continue;const y0=r*BH+.012,y1=Math.min(H_,(r+1)*BH-.012);quad([x,y0,a],[x,y0,b],[x,y1,b],[x,y1,a],BR[(r*3+i*7)%5]);line([x,y1-.02,a-.03],[x,y1-.02,b+.03],.016,'rgba(255,220,190,.3)')}
  if(crack>0)for(let k=0;k<9;k++){let p=[1.3,-.15];const an=k*.7+hsh(k,2)*.4,L_=(.5+.75*hsh(k,5))*crack;for(let j=0;j<5;j++){const q=[p[0]+Math.sin(an+(hsh(k,j)-.5)*1.5)*L_/5,p[1]+Math.cos(an+(hsh(k,j)-.5)*1.5)*L_/5];line([x,p[0],p[1]],[x,q[0],q[1]],.045*(1-j*.17),'#1c0b08');p=q}}line([from*hw,H_,zf],[from*hw,H_,BZ],.03,O)}
 quad([-hw,0,zf],[hw,0,zf],[hw,H_,zf],[-hw,H_,zf],MO);const n=Math.ceil(H_/BH-.01);for(let r=0;r<n;r++){const y0=r*BH+.012,y1=Math.min(H_,(r+1)*BH-.012);for(const[a,b]of r%2?[[-hw,-.012],[.012,hw]]:[[-hw,hw]])quad([a,y0,zf],[b,y0,zf],[b,y1,zf],[a,y1,zf],BR[(r*3)%5+(a>-.05?0:0)])}
 for(const[a,b]of[[[-hw,0,zf],[-hw,H_,zf]],[[hw,0,zf],[hw,H_,zf]]])line(a,b,.03,O);
 quad([-hw-.05,H_,zf+.04],[hw+.05,H_,zf+.04],[hw+.05,H_+.1,zf+.04],[-hw-.05,H_+.1,zf+.04],'#efe3cc');for(const y of[H_,H_+.1])line([-hw-.05,y,zf+.04],[hw+.05,y,zf+.04],.03,O)}
// the year board on top of the wall, flips when the time jumps
function board(y,z,k,txt_,flip){flat(0,y,z,()=>{g.scale(k,k);for(const s of[-1,1])box(s*.24-.03,-.12,.06,.2,.01,'#6b4a2a',O,.03);g.translate(0,-.36);g.scale(1,Math.max(.05,Math.abs(Math.cos(flip))));box(-.56,-.27,1.12,.54,.07,'#12203f',O,.07);box(-.52,-.23,1.04,.46,.05,'#1d3468','#ffd84a',.03);T1(txt_,0,.02,.4,'#fff',9)})}
function footy(p3,r,spin,sh=1){const s=P([p3[0],0,p3[2]]);if(s&&sh){g.fillStyle=`rgba(20,10,30,${.35/(1+p3[1]*.6)})`;g.beginPath();g.ellipse(s[0],s[1],s[2]*r*1.2,s[2]*r*.35,0,0,7);g.fill()}
 const p=P(p3);if(!p)return;const q=p[2]*r;g.save();g.translate(p[0],p[1]);g.beginPath();g.arc(0,0,q*1.09,0,7);g.fillStyle=O;g.fill();g.beginPath();g.arc(0,0,q,0,7);g.fillStyle='#fff';g.fill();g.save();g.clip();g.rotate(spin);g.fillStyle='#1a1d2b';g.strokeStyle='#1a1d2b';g.lineWidth=q*.07;
 const pen=(x,y,k,a)=>{g.beginPath();for(let i=0;i<5;i++){const t=a+i*Math.PI*.4;g.lineTo(x+Math.cos(t)*k,y+Math.sin(t)*k)}g.closePath();g.fill()};pen(0,0,q*.34,0);for(let i=0;i<5;i++){const t=i*Math.PI*.4;g.beginPath();g.moveTo(Math.cos(t)*q*.34,Math.sin(t)*q*.34);g.lineTo(Math.cos(t)*q*.72,Math.sin(t)*q*.72);g.stroke();pen(Math.cos(t)*q*.95,Math.sin(t)*q*.95,q*.3,t+Math.PI)}g.restore();g.beginPath();g.arc(q*.35,q*.4,q*1.1,0,7);g.save();g.beginPath();g.arc(0,0,q,0,7);g.clip();g.beginPath();g.rect(-q,-q,q*2,q*2);g.arc(-q*.25,-q*.3,q*1.05,0,7,true);g.fillStyle='rgba(30,30,80,.25)';g.fill();g.restore();g.restore()}
function puff(x,y,z,e,k,col='#fff6e6'){if(e<0||e>.5)return;const u=e/.5;for(let i=0;i<15;i++){const a=i*.72,r=i>8?k*.24*(i%3)/2:k*(.25+.5*Math.sqrt(u)),p=P([x+Math.cos(a)*r,y+Math.sin(a)*r*.9,z]);if(!p)continue;g.globalAlpha=.8*(1-u);g.fillStyle=col;g.beginPath();g.arc(p[0],p[1],p[2]*k*.26*(1-u*.4),0,7);g.fill()}g.globalAlpha=1}
function vign(a){const G=g.createRadialGradient(540,960,520,540,960,1300);G.addColorStop(0,'rgba(20,6,40,0)');G.addColorStop(1,`rgba(20,6,40,${a})`);g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600)}
