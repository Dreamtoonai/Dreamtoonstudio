// The pitch, the goal seen from behind its net, the score board
const GRD=[['#d9a066','#c98e55'],['#5fb552','#51a446'],['#2f9a4a','#268540'],['#a08a3e','#8f7a36']];
function land(w,scroll){g.fillStyle=['#4fb7ea','#3a9be6','#0d2050','#3a2470'][w];g.fillRect(-300,-300,W+600,H+600);const im=bg(w==3?2:w,1),wd=15,hh=18.3,z=-17;
 for(const k of[-1,1]){const A=P([0,0,z]),B=P([k*wd,hh,z]);if(!A||!B)continue;g.save();g.translate(A[0],B[1]);g.scale((B[0]-A[0])/900,(A[1]-B[1])/1100);g.drawImage(im,-1,0,902,1100);g.restore()}
 if(w==3){const G=g.createLinearGradient(0,0,0,1150);G.addColorStop(0,'rgba(74,40,130,.82)');G.addColorStop(.6,'rgba(232,110,90,.62)');G.addColorStop(1,'rgba(255,180,90,.6)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600)}
 const[c1,c2]=GRD[w],o=((scroll||0)%4+4)%4;quad([-40,0,z],[40,0,z],[40,0,8],[-40,0,8],c1);for(let i=-1;i<7;i++){const a=Math.max(z,z+i*4+o),b=Math.max(z,Math.min(8,z+i*4+2+o));if(b>a)quad([-40,0,a],[40,0,a],[40,0,b],[-40,0,b],c2)}
 if(w==0)for(let i=0;i<60;i++){const Z=z+((i*.41+(scroll||0))%24+24)%24,p=P([(hsh(i,4)-.5)*14,0,Z]);if(p){g.fillStyle='rgba(120,70,35,.5)';g.beginPath();g.ellipse(p[0],p[1],p[2]*.07,p[2]*.025,0,0,7);g.fill()}}
 line([-40,0,z],[40,0,z],.06,O)}
function lines(){for(const[a,b]of[[[-9,.0,0],[9,.0,0]],[[-3.6,.0,0],[-3.6,.0,-3.4]],[[3.6,.0,0],[3.6,.0,-3.4]],[[-3.6,.0,-3.4],[3.6,.0,-3.4]]])line(a,b,.09,'rgba(255,255,255,.85)')}
const GW=1.75,GH=2.35;
function net(al,hit,e){ // hit = [x,y] where the ball struck, e = seconds since
 if(al<=.02)return;const A=e>=0&&hit?.75*Math.exp(-e*3)*Math.cos(Math.min(e*9,14)):0,bz=(x,y)=>1.15+(hit&&e>=0?A*Math.exp(-((x-hit[0])**2+(y-hit[1])**2)*1.6):0);g.save();g.globalAlpha=al;
 const run=pts=>{g.beginPath();let on=0;for(const q of pts){const p=P(q);if(!p){on=0;continue}on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=1}g.stroke()};g.strokeStyle='#ffffff';g.lineWidth=3;g.lineCap='round';
 for(let i=0;i<=11;i++){const x=-GW+i*GW*2/11;run([...Array(13)].map((_,j)=>[x,j*GH/12,bz(x,j*GH/12)]));run([[x,GH,0],[x,GH,bz(x,GH)]])}
 for(let j=0;j<=8;j++){const y=j*GH/8;run([...Array(17)].map((_,i)=>{const x=-GW+i*GW/8;return[x,y,bz(x,y)]}));for(const k of[-1,1])run([[k*GW,y,0],[k*GW,y,1.15]])}g.restore()}
function posts(){for(const[w,c]of[[.17,O],[.11,'#ffffff']]){line([-GW,0,0],[-GW,GH,0],w,c);line([GW,0,0],[GW,GH,0],w,c);line([-GW,GH,0],[GW,GH,0],w,c)}}
// clock and score
function hud(min,sR,sM,flip,popR,popM){g.save();g.translate(540,170);box(-470,-62,940,124,30,'#101a38',O,20);box(-470,-62,940,124,30,'#101a38','#ffd84a',5);
 box(-456,-48,330,96,20,'#d9202c');box(126,-48,330,96,20,'#3f9fe6');txt('RONALDO',-291,4,66,'#fff',10,300);txt('MESSI',291,4,66,'#fff',10,300);
 const n=(s,x,e)=>{const k=1+(e>=0?1.1*Math.exp(-e*6):0);g.save();g.translate(x,4);g.scale(k,k);txt(String(s),0,0,96,e>=0&&e<.7?'#ffd84a':'#fff',12);g.restore()};n(sR,-68,popR);n(sM,68,popM);txt('-',0,0,70,'#ffd84a',0);
 g.translate(0,112);g.scale(1,Math.max(.06,Math.abs(Math.cos(flip))));box(-112,-46,224,92,20,'#ffd84a',O,12);txt(min,0,4,76,'#101a38',0,190);g.restore()}
function star5(x,y,r,rot,c){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=i*Math.PI/5;g.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}g.closePath();g.fillStyle=c;g.strokeStyle=O;g.lineWidth=r*.22;g.lineJoin='round';g.stroke();g.fill();g.restore()}
