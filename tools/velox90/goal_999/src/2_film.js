// The last goal. 999 on the board, forty years later, an empty net, and somebody else's teeth
const T={creak:.35,kick:1.45,back:1.75,wide:2.45,snail:3.5,line:5.5,stop:7.1,face:7.9,jaw:8.5,mes:9.25,idea:10.0,inh:10.45,fly:11.95,arc:12.15,land:13.25,line2:13.35,bite:14.55,in:14.75,board:15.10,flip:15.35,joy:16.05,siu:16.50,siul:17.30,who:18.15,name:18.45,down:19.20,duo:19.75,crack:20.35,grin:20.95,end:21.75,drop:21.80,pick:22.15};
const TOTAL=23.2,CUT=[T.wide,T.line,T.face,T.mes,T.arc,T.line2,T.board,T.joy,T.who,T.duo,T.grin,T.end];
const GY=1500,BX=742,SX=238,IX=60,MX=462,BR=46;
const bx=V=>V<T.kick?BX:V<T.stop?L(BX,SX,(u=>1-Math.pow(1-u,1.55))((V-T.kick)/(T.stop-T.kick))):V<T.bite?SX:V<T.in+.5?L(SX,IX,ss((V-T.bite)/.6)):IX;
// ---- scenery
const BG=mk(W+800,H+600);{const m=g;g=BG.getContext('2d');g.translate(400,300);
 g.fillStyle=lg(0,-300,0,700,'#2f9fe8','#9fe0ff');g.fillRect(-400,-300,W+800,1500);
 for(const[x,y,k]of[[120,60,1],[820,-20,1.3],[1250,140,.9],[-220,170,1.1]]){g.fillStyle='#fff';for(const[a,b,r]of[[-70,10,46],[0,-14,66],[70,8,50],[20,24,54],[-30,26,50]]){el(x+a*k,y+b*k,r*k,r*k*.8);g.fill()}}
 // stands with sleepy old crowd
 g.fillStyle='#4a5f9a';g.fillRect(-400,330,W+800,800);for(let r=0;r<8;r++){const y=400+r*86;g.fillStyle=r%2?'#5b73b4':'#6480c4';g.fillRect(-400,y,W+800,86);for(let i=0;i<30;i++){if(hsh(i,r)<.42)continue;const x=-390+i*66+(r%2)*30,c=['#e0493f','#f1c944','#79c3ee','#e9ecf5','#48a56a'][hsh(i,r,2)*5|0],s=['#e9b991','#c98f63','#8a5a3c'][hsh(i,r,3)*3|0];g.fillStyle=c;rr(x-23,y+34,46,60,18);g.fill();g.fillStyle='#d9dbe2';el(x,y+10,21,22);g.fill();g.fillStyle=s;el(x+1,y+16,17,18);g.fill();g.fillStyle='#3a2a30';g.fillRect(x-9,y+14,6,2.5);g.fillRect(x+5,y+14,6,2.5)}}
 g.fillStyle='rgba(20,40,110,.28)';g.fillRect(-400,330,W+800,760);
 // hoarding
 g.fillStyle='#17223f';g.fillRect(-400,1070,W+800,96);for(let i=0;i<9;i++){g.fillStyle=i%2?'#f7c93a':'#e8483f';g.fillRect(-400+i*220,1080,212,76)}
 // grass, long uncut
 g.fillStyle=lg(0,1160,0,1700,'#6ccf4e','#2f9a3b');g.fillRect(-400,1160,W+800,1100);for(let i=0;i<9;i++){g.fillStyle='rgba(20,110,40,.16)';g.beginPath();g.moveTo(-400+i*260,2200);g.lineTo(-140+i*220,1160);g.lineTo(-20+i*220,1160);g.lineTo(-250+i*260,2200);g.fill()}
 g.strokeStyle='#f6fff2';g.lineWidth=15;ln([298,1240],[10,2100]);g.stroke();ln([298,1246],[1600,1246]);g.lineWidth=9;g.stroke();
 for(let i=0;i<420;i++){const x=-380+hsh(i,1)*1840,y=1185+hsh(i,2)*900,h=12+hsh(i,3)*22;g.strokeStyle=hsh(i,4)<.5?'#2c8a38':'#8be067';g.lineWidth=4;g.lineCap='round';qd([x,y],[x+3,y-h*.6],[x+10*(hsh(i,5)-.5),y-h]);g.stroke()}
 for(let i=0;i<34;i++){const x=-300+hsh(i,11)*1650,y=1220+hsh(i,12)*760;if(Math.abs(y-1540)<50)continue;for(let k=0;k<5;k++){el(x+Math.cos(k*1.257)*9,y+Math.sin(k*1.257)*7,7,6);g.fillStyle=i%3?'#fff':'#ffd9ef';g.fill()}el(x,y,6,5);g.fillStyle='#ffd23c';g.fill()}
 g=m}
// posts lean on the goal line; near post in front of the ball
const PN=[150,1680],PF=[290,1262],GH=500;
function goalBack(V,shake){const n=PN,f=PF,d=-250,q=8*shake;g.lineCap='round';
 const net=(a,b,c,e,nx,ny)=>{for(let i=0;i<=nx;i++){const u=i/nx;ln([L(a[0],b[0],u),L(a[1],b[1],u)],[L(c[0],e[0],u),L(c[1],e[1],u)]);st('#f4f9ff',3.5,.8)}for(let j=0;j<=ny;j++){const u=j/ny;ln([L(a[0],c[0],u),L(a[1],c[1],u)],[L(b[0],e[0],u),L(b[1],e[1],u)]);st('#f4f9ff',3.5,.8)}};
 net([f[0],f[1]-GH*.8],[f[0]+d*.8-q,f[1]-GH*.5],f,[f[0]+d*.8,f[1]],8,12);net([f[0]+d*.8-q,f[1]-GH*.5],[n[0]+d-q*2,n[1]-GH*.6],[f[0]+d*.8,f[1]],[n[0]+d,n[1]],12,10);net([f[0],f[1]-GH*.8],[n[0],n[1]-GH],[f[0]+d*.8,f[1]-GH*.5],[n[0]+d,n[1]-GH*.6],12,6);
 ln(f,[f[0],f[1]-GH*.8]);st(O,30);ln(f,[f[0],f[1]-GH*.8]);st('#eef1f7',19);
 // forty years of cobweb
 const w=[f[0]+4,f[1]-GH*.8+8];for(let i=0;i<5;i++){const a=.15+i*.32;ln(w,[w[0]+Math.cos(a)*120,w[1]+Math.sin(a)*120]);st('#fff',3,.8)}for(const r of[45,75,105]){g.beginPath();for(let i=0;i<5;i++){const a=.15+i*.32;g[i?'lineTo':'moveTo'](w[0]+Math.cos(a)*r,w[1]+Math.sin(a)*r)}st('#fff',3,.8)}
 const sy=w[1]+150+16*Math.sin(V*2);ln([w[0]+62,w[1]+72],[w[0]+62,sy]);st('#fff',2.5,.8);el(w[0]+62,sy,13,15);fl('#2a2330');for(const s of[-1,1])for(let i=0;i<3;i++){qd([w[0]+62,sy],[w[0]+62+s*20,sy-14+i*8],[w[0]+62+s*25,sy+6+i*8]);st('#2a2330',3)}}
function goalFront(){const n=PN,f=PF;ln([f[0],f[1]-GH*.8],[n[0],n[1]-GH]);st(O,32);ln([f[0],f[1]-GH*.8],[n[0],n[1]-GH]);st('#f8faff',21);ln(n,[n[0],n[1]-GH]);st(O,36);ln(n,[n[0],n[1]-GH]);st('#f8faff',25);ln([n[0]-5,n[1]],[n[0]-5,n[1]-GH]);st('#c3cbdc',7);for(const[y,s]of[[-60,1],[-130,.7],[-300,1.1]]){el(n[0]+3,n[1]+y,8*s,14*s);fl('#b5703a',.7)}
 for(let i=0;i<9;i++){qd([n[0]-34+i*9,n[1]+14],[n[0]-32+i*9,n[1]-20],[n[0]-44+i*13,n[1]-44-20*hsh(i,3)]);st(i%2?'#3aa342':'#79d455',7)}}
// the board. n is what the big figures say, f a flip 0..1, nm the line below
function board(V,n,f,nm){const x=690,y=600;for(const s of[-1,1]){ln([x+s*170,y+120],[x+s*170,1120]);st(O,34);ln([x+s*170,y+120],[x+s*170,1120]);st('#6b7388',22)}
 grp(x,y,()=>{rr(-290,-160,580,320,26);st(O,20);fl('#262c40');rr(-268,-138,536,276,16);fl('#0d101c');rr(-290,-160,580,320,26);st('#8a93ab',5,.7);for(const[a,b]of[[-275,-145],[275,-145],[-275,145],[275,145]]){el(a,b,7,7);fl('#b5703a')}
  g.textAlign='center';g.textBaseline='middle';g.font='50px Anton';g.fillStyle='#ffd23c';g.fillText('RONALDO',0,-100);
  g.font='172px Anton';const t=String(n),w=t.length>3?100:128;[...t].forEach((c,i)=>{const X=(i-(t.length-1)/2)*w;grp(X,38,()=>{g.fillStyle='#ff3b30';g.shadowColor='#ff2a20';g.shadowBlur=26;g.fillText(c,0,0);g.shadowBlur=0},0,1,Math.max(.04,1-f))});
  g.fillStyle='rgba(13,16,28,.55)';g.fillRect(-268,34,536,5);if(nm>0){g.save();rr(-268,-138,536,276,16);g.clip();g.fillStyle='#0d101c';g.fillRect(-268,-138,536,276*nm);if(nm>.98){g.fillStyle='#fff';g.font='58px Anton';g.fillText('GOAL BY',0,-82);if(Math.sin(V*16)>-.55){g.fillStyle='#7fd0ff';g.shadowColor='#4fb4ff';g.shadowBlur=26;g.font='150px Anton';g.fillText('MESSI',0,44)}}g.restore()}},.012*Math.sin(V*1.3));
 g.textAlign='left'}
// ---- people. origin between the feet, drawn facing right then turned. b = how bent
const SK={R:['#dcab84','#b98260'],M:['#ecc0a4','#cd9a80']};
const fist=(x,y,c,r=0)=>grp(x,y,()=>{rr(-24,-22,48,44,18);st(O,11);fl(c[0]);for(const i of[-8,3,14]){ln([i,-18],[i,2]);st(c[1],4)}el(-10,8,5,4);fl(c[1],.6)},r);
const palm=(x,y,c,r=0,up=0)=>grp(x,y,()=>{for(const p of[0,1]){for(const[a,l]of[[-.5,34],[-.17,42],[.16,41],[.5,33]]){ln([Math.sin(a)*14,-Math.cos(a)*10],[Math.sin(a)*(l+12),-Math.cos(a)*(l+8)]);st(p?c[0]:O,p?13:24)}ln([-14,6],[-36,-12]);st(p?c[0]:O,p?14:25);el(0,2,22,22);p?fl(c[0]):st(O,11)}},r);
const cane=(h,f)=>{for(const p of[0,1]){g.beginPath();g.moveTo(...f);g.lineTo(h[0],h[1]-6);g.bezierCurveTo(h[0]-6,h[1]-44,h[0]+44,h[1]-46,h[0]+42,h[1]-6);st(p?'#8a4a22':O,p?14:26)}ln(f,[h[0]-3,h[1]]);st('#c07a40',4,.8)};
// o: x,y,dir,b bend, leg:[swing of the kicking foot x,y], hop, arms:[front,back] targets in body space, cane 0/1, e face, hr head tilt, sq squash
function ron(V,o){const{x,y=GY,dir=-1,b=1,foot=[42,0],arms,e={},hr=0,hop=0,cn=1,jit=0}=o,c=SK.R;grp(x,y-hop,()=>{
 el(0,14+hop,150,20);fl('#0b3a14',.32);
 const hip=[L(0,-46,b)+jit,L(-262,-236,b)],nk=[L(4,132,b)+jit*2,L(-520,-398,b)],hm=[L(-34,-62,b),L(-400,-430,b)];
 // legs
 const leg=(ft,far)=>{const k=ik(hip,[ft[0],ft[1]-34],122,118,-1),m=k[0],a=k[1];tube([hip,m,a],30,far?'#c39a78':c[0]);tube([[L(m[0],a[0],.35),L(m[1],a[1],.35)],a],34,far?'#a81d26':'#d8232f');grp(a[0],a[1],()=>{sm([[-34,18],[-30,-10],[2,-12],[40,4],[66,18],[62,34],[-28,34]]);st(O,12);fl(far?'#d8dbe6':'#fff');ln([-26,27],[60,27]);st('#e0493f',6)},ft[2]||0);tube([hip,[L(hip[0],m[0],.72),L(hip[1],m[1],.72)]],66,far?'#127a3e':'#1a9a50')};
 leg([-46,0],1);
 if(arms&&arms[1])arm(arms[1],1);leg(foot,0);
 // shirt
 const P=[[hip[0]-46,hip[1]+22],[hip[0]-58,hip[1]-40],[hm[0]-26,hm[1]+20],[L(-52,20,b),L(-508,-470,b)],[nk[0]-8,nk[1]-34],[nk[0]+30,nk[1]+8],[L(66,96,b),L(-430,-322,b)],[hip[0]+52,hip[1]-52],[hip[0]+46,hip[1]+24]];sm(P);st(O,14);g.fillStyle=lg(hm[0],-520,hip[0]+90,-220,'#f0343a','#a8141f');g.fill();
 g.save();sm(P);g.clip();for(let i=0;i<3;i++){qd([hip[0]-40,hip[1]-20-i*44],[hip[0]+10,hip[1]-10-i*44],[hip[0]+60,hip[1]-52-i*40]);st('#7d0d17',6,.5)}g.restore();
 grp(L(4,-26,b),L(-388,-330,b),()=>{g.scale(dir,1);g.font='104px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#7d0d17';g.lineWidth=10;g.strokeText('7',0,0);g.fillStyle='#fff';g.fillText('7',0,0);g.textAlign='left'},b*.45);
 tube([[nk[0]-12,nk[1]-6],[nk[0]+L(2,34,b),nk[1]-L(44,30,b)]],40,c[0]);
 head('R',nk[0]+L(8,52,b),nk[1]-L(26,-26,b),.325,1,hr+L(0,.1,b),e);
 function arm(h,far){const s=[L(far?-20:-10,L(hm[0],nk[0],.72),b),L(-478,-408,b)],k=ik(s,h,112,112,h[2]||1),m=k[0],a=k[1];if(h[3]!==0&&cn&&!far)cane(a,[a[0]+(o.cf??-34),4+hop]);tube([s,m,a],26,far?'#c39a78':c[0]);tube([s,[L(s[0],m[0],.78),L(s[1],m[1],.78)]],52,far?'#a8141f':'#e42a33');(h[4]?palm:fist)(a[0],a[1],far?['#c39a78','#9a7050']:c,h[5]||0)}
 if(arms)arm(arms[0],0)},0,dir,1)}
// Messi in his rocking chair, a blanket over his knees
function mes(V,o){const{x,y=1412,k=.8,rock=0,e={},hr=0,arms=[],sh=0}=o,c=SK.M;grp(x,y,()=>{el(0,16,170,22);fl('#0b3a14',.32);g.rotate(rock);g.translate(0,sh);
 const wd=(P,w)=>{sm(P,false);st(O,w+12);sm(P,false);st('#9a5a2c',w);sm(P,false);st('#c98748',w*.3)};
 wd([[-170,-34],[-80,2],[40,6],[170,-34]],20);wd([[-104,0],[-96,-170]],16);wd([[96,2],[90,-170]],16);wd([[-104,-150],[-150,-420],[-160,-470]],22);wd([[-60,-160],[-112,-420],[-120,-476]],16);wd([[-170,-466],[-100,-482]],22);wd([[-110,-168],[110,-168]],24);
 // legs, slippers
 for(const s of[0,1]){tube([[70+s*20,-160],[112+s*22,-80],[104+s*26,-26]],30,s?'#fff':'#e4e8f2');grp(112+s*26,-14,()=>{sm([[-34,14],[-28,-14],[10,-16],[46,2],[48,16]]);st(O,12);fl('#5aa7e0');el(20,-10,13,10);fl('#fff')})}
 if(arms[1])arm(arms[1],1);
 const P=[[-78,-160],[-104,-250],[-96,-340],[-52,-392],[6,-396],[44,-350],[56,-260],[50,-160]];sm(P);st(O,14);fl('#fff');g.save();sm(P);g.clip();for(let i=0;i<4;i++){ln([-88+i*46,-420],[-94+i*48,-140]);st('#74bdf0',24)}g.restore();sm(P);
 grp(-20,-268,()=>{g.scale(o.dir||1,1);g.font='88px Anton';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#fff';g.lineWidth=14;g.lineJoin='round';g.strokeText('10',0,0);g.fillStyle='#1c3f82';g.fillText('10',0,0);g.textAlign='left'});
 // blanket
 const B=[[-86,-196],[20,-212],[104,-196],[140,-120],[134,-54],[60,-70],[-20,-58],[-88,-84]];sm(B);st(O,13);fl('#7a4fa8');g.save();sm(B);g.clip();for(let i=0;i<8;i++){ln([-90+i*34,-230],[-90+i*34,-30]);st('#ffd76a',7,.8)}for(let i=0;i<5;i++){ln([-100,-200+i*34],[150,-200+i*34]);st('#ffd76a',7,.8)}g.restore();
 tube([[-22,-390],[-14,-420]],36,c[0]);head('M',-2,-398,.33,o.hd||1,hr,e);
 function arm(h,far){const s=[far?20:-52,-352],q=ik(s,h,96,96,h[2]||1),m=q[0],a=q[1];tube([s,m,a],24,far?'#d4a88e':c[0]);tube([s,[L(s[0],m[0],.8),L(s[1],m[1],.8)]],46,far?'#d5e2f0':'#fff');(h[4]?palm:h[4]===2?0:fist)(a[0],a[1],far?['#d4a88e','#ad7d64']:c,h[5]||0);if(h[6])h[6](a)}
 if(arms[0])arm(arms[0],0)},0,k*(o.dir||1),k)}
const snail=(x,y,k,V)=>grp(x,y,()=>{const s=1+.09*Math.sin(V*7);el(0,8,70,9);fl('#0b3a14',.3);sm([[-66*s,4],[-40,-18],[20,-20],[44,-58],[66,-60],[72,-36],[52*s,4]]);st(O,10);fl('#f0c67a');for(const a of[52,68]){ln([a-2,-56],[a+4,-88]);st(O,9);el(a+5,-92,9,9);st(O,6);fl('#fff');el(a+8,-92,4,4);fl(O)}qd([56,-34],[62,-28],[68,-36]);st(O,4);el(-10,-44,44,42);st(O,11);g.fillStyle=lg(-40,-80,30,0,'#ff9a5a','#c14a2c');g.fill();g.beginPath();for(let i=0;i<40;i++){const a=i*.32,r=36-i*.88;g.lineTo(-10+Math.cos(a)*r,-44+Math.sin(a)*r)}st('#8a2c1a',6)},0,-k,k);
// the most faithful supporter
const bones=(x,y,k,V,j)=>grp(x,y,()=>{const b=14*Math.abs(Math.sin(V*9))*j,B=(P,w=13)=>{ln(...P);st(O,w+9);ln(...P);st('#f6f2e4',w)};g.translate(0,-b);B([[0,-20],[0,-150]]);for(let i=0;i<4;i++){qd([-46,-120+i*24],[0,-140+i*24],[46,-120+i*24]);st(O,18);qd([-46,-120+i*24],[0,-140+i*24],[46,-120+i*24]);st('#f6f2e4',10)}
  const h=[70,L(-120,-250,j)];B([[50,-128],[84,L(-60,-190,j)],h]);B([[-50,-128],[-84,L(-60,-190,j)],[-60,L(-20,-260,j)]]);
  // scarf and flag
  rr(-46,-168,92,26,12);st(O,9);fl('#d8232f');rr(16,-150,26,80,8);st(O,9);fl('#d8232f');for(const q of[-120,-92]){ln([18,q],[40,q]);st('#fff',7)}
  grp(h[0],h[1],()=>{ln([0,20],[0,-130]);st(O,14);ln([0,20],[0,-130]);st('#a86a34',7);sm([[4,-130],[54,-118+8*Math.sin(V*8)],[104,-132],[104,-62],[54,-48+8*Math.sin(V*8)],[4,-60]]);st(O,9);fl('#d8232f');g.font='52px Anton';g.fillStyle='#fff';g.textAlign='center';g.fillText('7',54,-70);g.textAlign='left'},.25*Math.sin(V*8)*j+.1);
  grp(0,-196,()=>{sm([[-42,-10],[-36,-50],[0,-66],[36,-50],[42,-10],[26,14],[22,L(30,38,j)],[-22,L(30,38,j)],[-26,14]]);st(O,12);fl('#fbf7ea');for(const s of[-1,1]){el(s*17,-14,11,13);fl(O)}ln([-4,8],[0,0],[4,8]);st(O,5);for(let i=-2;i<3;i++){ln([i*8,18],[i*8,28]);st(O,3.5)}ln([-20,22],[20,22]);st(O,3.5);
   for(const a of[-30,-10,12,30]){qd([a,-54],[a*1.2,-74],[a*1.6,-66]);st('#cfd2da',6)}},.12*Math.sin(V*9)*j)},0,k);
const conf=(V,t0)=>{const u=V-t0;if(u<0)return;for(let i=0;i<90;i++){const v=(u*(.26+.24*hsh(i,2))+hsh(i,3)*.5),y=-60+v*1900;if(y>1500)continue;grp(hsh(i,1)*W+40*Math.sin(u*3+i),y,()=>{rr(-13,-8,26,16,3);fl(['#ffd23c','#e8483f','#59b8f2','#fff','#4fc06c'][i%5])},u*5*(hsh(i,4)-.5)+i,1,Math.cos(u*8+i))}};
const star=(x,y,r,a,c='#ffe15a')=>grp(x,y,()=>{g.beginPath();for(let i=0;i<10;i++){const t=i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(Math.cos(t)*q,Math.sin(t)*q)}g.closePath();st(O,9);fl(c)},a);
const puff=(V,t,x,y,s=1)=>{const u=(V-t)/.55;if(u<0||u>1)return;for(let i=0;i<7;i++){const a=i*.9;el(x+Math.cos(a)*70*s*Math.sqrt(u),y-Math.abs(Math.sin(a))*44*s*u-10,26*s*(1-u),22*s*(1-u));st(O,6*(1-u)+1);fl('#fff8e6')}};
// ---- camera: centre and zoom
const shotOf=V=>{const i=CUT.findIndex(c=>V<c);return i<0?CUT.length:i};
const cam=V=>{const i=shotOf(V);return[
 ()=>key([[0,[715,1020,1.42]],[T.creak+.9,[735,1045,1.52]],[T.kick,[735,1045,1.52]],[T.wide,[700,1050,1.46]]],V),
 ()=>key([[T.wide,[540,1000,1.02]],[T.line,[500,1050,1.12]]],V,x=>x),
 ()=>key([[T.line,[330,1420,1.9]],[T.stop,[285,1440,2.25]],[T.face,[280,1445,2.32]]],V),
 ()=>key([[T.face,[790,985,2.3]],[T.jaw,[790,985,2.45]],[T.mes,[790,990,2.55]]],V),
 ()=>key([[T.mes,[490,1105,1.8]],[T.idea,[470,1130,1.82]],[T.fly-.2,[455,1125,1.98]],[T.fly+.2,[440,1130,1.75]]],V),
 ()=>key([[T.arc,[460,900,1.5]],[T.land,[390,1180,1.5]]],V),
 ()=>key([[T.line2,[320,1430,2.1]],[T.bite,[285,1440,2.3]],[T.board,[240,1420,2.1]]],V),
 ()=>key([[T.board,[690,620,1.6]],[T.flip+.1,[690,620,1.75]],[T.joy,[690,620,1.65]]],V),
 ()=>key([[T.joy,[600,980,1.06]],[T.siul,[640,1010,1.16]],[T.who,[650,1020,1.2]]],V),
 ()=>key([[T.who,[690,620,1.65]],[T.duo,[690,610,1.8]]],V),
 ()=>key([[T.duo,[680,1080,1.3]],[T.grin,[680,1080,1.4]]],V),
 ()=>key([[T.grin,[478,1085,2.15]],[T.end,[474,1070,2.4]]],V),
 ()=>key([[T.end,[690,1040,1.36]],[TOTAL,[715,1020,1.42]]],V)][i]()};
const shake=V=>[[T.kick,9,7],[T.back,8,9],[T.stop,3,9],[T.flip,14,6],[T.siul,22,6],[T.crack,14,7],[T.bite,8,8],[T.fly-.15,9,8]].reduce((a,[t,m,k])=>V>t?a+m*Math.exp(-(V-t)*k):a,0);
const GRIP=[128,-262,1];// where he holds the stick
function ronaldo(V){let o;const tr=2.2*Math.sin(V*38);
 if(V<T.wide){const back=at(V,T.creak,T.kick-.12),k=cl((V-T.kick+.1)/.16),f=at(V,T.kick+.12,T.kick+.6),kk=k*(1-f),ow=pop((V-T.back)/.25);
  const fx=42-150*back*(1-k)+96*kk,fy=-70*back*(1-k)-46*kk;
  o={x:905,foot:[fx,Math.min(0,fy),.5*back*(1-k)-.3*kk],jit:tr*(.5+.7*back),arms:[ow>0?mixa(GRIP,GRIP,1):GRIP,ow>0?[-70,-300,-1,0]:[118,-268,1]],b:1,hr:.05*back-.12*ow+.012*tr*.4,e:{gx:.5,gy:.75*(1-ow),sm:ow>0?-.7:-.1-.3*back,op:.75*ow,bl:V>T.kick&&!ow?.6:ow>.2?.15:.3+.6*near(V,.18,.1),wi:ow,br:ow*8-6*back}}}
 else if(V<T.joy){const s=at(V,T.stop,T.stop+.2),j=pop((V-T.jaw)/.35),tw=V>T.face&&V<T.jaw&&Math.sin(V*46)>.2?.55:0,hope=V<T.stop;
  o={x:905,jit:.5*tr,arms:[GRIP,V>T.bite?[210,-420,-1,0,1,.5]:[118,-268,1]],hr:.03*Math.sin(V*2)+.1*j,e:{gx:.7,gy:hope?.35:.3,sm:hope?.5:V>T.bite?.9:-.2-.4*j,op:V>T.bite?.8:hope?.12:.85*j*(1-at(V,T.mes-.45,T.mes-.2)),bl:.25*(1-s),bl2:.25*(1-s)+tw,br:hope?5:10*j,wi:Math.max(.9*j,V>T.bite?1:0)}}}
 else if(V<T.duo){const u=at(V,T.joy,T.joy+.25),a=cl((V-T.siu)/(T.siul-T.siu)),up=Math.sin(a*Math.PI)*330,l=V>T.siul?1:0,sq=.1*Math.exp(-Math.max(0,V-T.siul)*9)*l;
  o={x:905,b:1-u,dir:a>.25&&a<.75?1:-1,hop:up,cn:0,foot:l||a>.7?[74,0]:[42,-40*Math.sin(a*3.14)],arms:l?[[128,-296,1,0,1,2.5],[-138,-296,-1,0,1,-2.5]]:[[150,-640+60*(1-u),-1,0],[-120,-650,1,0]],e:V>T.name+.3?{sm:-.6,op:.85,br:10,wi:1,gy:-.9,gx:.1}:{sm:1,op:1,br:9,gy:V>T.who?-.8:-.2,gx:.1},hr:l?-.12:0};if(V>=T.who)o.y=GY+165}
 else{const c=cl((V-T.crack)/.12),p=at(V,T.pick,T.pick+.35),low=at(V,T.crack+.3,T.crack+.8);
  o={x:905,b:c,jit:c*tr*.6,cn:p>.5,foot:[L(74,42,at(V,T.crack+.4,T.crack+.9)),0],arms:[mixa([128,-296,1,0,1,2.5],GRIP,p>.02?1:low*.0+c*.6),mixa([-138,-296,-1],[118,-268,1],at(V,T.crack+.1,T.pick+.3))],hr:c?.05-.15*Math.exp(-(V-T.crack)*5):-.12,
   e:c?{gx:.5+.2*low,gy:L(.1,.75,p),sm:-.65+.5*p,ag:1,op:.8*Math.exp(-(V-T.crack-.2)*2.2)*(1-p),wi:0,br:-9*(1-p),bl:.15+.15*p}:{sm:-.6,op:.45,br:9,wi:.6,gx:at(V,T.duo+.1,T.duo+.3),gy:.4*at(V,T.duo+.1,T.duo+.3)}}}
 ron(V,o)}
const mixa=(a,b,t)=>a.map((v,i)=>i<2?L(v,b[i]??v,t):t>.5?b[i]:v);
function messi(V){let e,arms=[[60,-212,1],[96,-206,1]],hr=.02*Math.sin(V*2),sh=0,hd=1,r=.045*Math.sin(V*2.6);const oops=[40,-300,1,0,1,.2],lap=[96,-206,1];
 if(V<T.line)e={gx:key([[0,.6],[T.kick,.6],[T.wide,.2],[T.line,-.8]],V),gy:.55,sm:.35,br:7*at(V,T.kick,T.wide),bl:near(V,2.9,.09)+near(V,4.4,.09)},hr=.05*at(V,T.wide,T.line);
 else if(V<T.mes)e={gx:-.8,gy:.7,wi:.7,br:9,sm:-.3,op:.3*at(V,T.stop,T.stop+.2)},r*=.3;
 else if(V<T.fly){ // poor man. he looks at him, at the ball, and has a kind idea
  const id=at(V,T.idea,T.idea+.15),inh=at(V,T.inh,T.fly-.32),bw=at(V,T.fly-.2,T.fly-.05);hd=V>T.idea?-1:1;
  e=hd>0?{gx:.8,gy:-.1,so:1,sm:-.45,br:7,bl:.2}:{gx:.6,gy:.5,sm:.4*(1-inh),br:9*(1-bw),pf:inh>.12?inh:0,wi:.5*inh,bl:bw>.4?1:0};
  hr=hd<0?-.2*inh*(1-bw)+.2*bw+.03*Math.sin(V*50)*inh:-.03;sh=-12*inh*(1-bw);r=-.09*inh*(1-bw)+.07*bw;arms=[[60,-212-20*inh,1],lap]}
 else if(V<T.board)hd=-1,e={gx:.7,gy:.3,wi:1,br:10,op:.6,sm:-.4,nt:1},arms=[oops,lap],hr=.05;
 else if(V<T.duo)e={gx:.4,gy:-.7,wi:1,br:10,op:.6,sm:-.3,nt:1},arms=[oops,lap];
 else{const q=at(V,T.grin-.1,T.grin+.2)*(1-at(V,TOTAL-.45,TOTAL-.1));e={gx:q>.3?-.1:.7,gy:q>.3?-.5:.2,sm:-.3+.75*q,op:.35*(1-at(V,TOTAL-.5,TOTAL-.2)),nt:1,br:10*(1-at(V,TOTAL-.4,TOTAL)),wi:1-q};sh=-14*q;arms=[mixa(oops,[30,-318,1,0,1,.5],q),mixa(lap,[176,-300,-1,0,1,.6],q)];if(V>TOTAL-.3)arms=[[60,-212,1],lap];hr=.1*q}
 mes(V,{x:MX,rock:r,e,arms,hr,sh,hd})}
// flight of the teeth, then hop hop hop to the ball
const TP=V=>{if(V<T.fly)return null;if(V<T.land){const u=(V-T.fly)/(T.land-T.fly);return[L(432,404,u),L(1118,1530,u)-250*4*u*(1-u),.7+.15*u,(u<.8?.5:.2)+.4*Math.sin(V*24),-u*6.283]}
 if(V<T.bite+.02){const u=(V-T.land)/(T.bite-T.land),h=u*5%1;return[L(404,SX+90,u),1534-70*Math.sin(h*Math.PI)*(1-.3*u),.85,.25+.75*Math.abs(Math.sin(V*21)),-6.283-.1+.15*Math.sin(V*20)]}
 const u=cl((V-T.bite)/.3);return[SX+90-30*Math.sin(u*3.14),1534,.85,.5*Math.abs(Math.sin(V*15)),-6.283]};
function film(V){const[x,y,z]=cam(V),s=shake(V),q=s*Math.sin(V*71),r=s*Math.cos(V*63);g.setTransform(1,0,0,1,0,0);g.fillStyle='#6fc3ee';g.fillRect(0,0,W,H);g.translate(W/2+q,H/2+r);g.scale(z,z);g.translate(-x,-y);
 g.drawImage(BG,-400,-300);
 const won=V>T.flip&&V<T.down;bones(1010,1086,.95,V,V>T.flip&&V<T.crack?1:0);
 const f=Math.max(near(V,T.flip,.09),near(V,T.down+.12,.09)),n=V>T.flip&&V<T.down+.12?1000:999;board(V,n,f,V>T.name-.12&&V<T.down?at(V,T.name-.12,T.name):0);
 goalBack(V,V>T.bite+.25?Math.sin(V*20)*Math.exp(-(V-T.bite-.25)*5):0);
 messi(V);
 const sx=key([[T.wide,860],[T.line+.6,330],[T.line+1.9,140]],V,q=>q);if(V>T.wide&&V<T.face)snail(sx,1572,.9,V);
 let B=[bx(V),GY],a=-(BX-bx(V))/BR;if(V>T.duo){const u=cl((V-T.drop)/.4),h=[0,1,.0][0];const hh=u<1?900*(1-u*u):70*Math.abs(Math.sin(Math.min(1,(V-T.drop-.4)/.3)*Math.PI));B=[BX,GY-hh];a=0}
 const bl=()=>ball(B[0],B[1]-6,BR,a);if(V<T.duo||V>T.drop)bl();
 const tp=TP(V);if(tp&&V<T.board&&V>T.fly)teeth(tp[0],tp[1],tp[2],tp[3],tp[4]);
 {const u=(V-T.fly+.2)/.75;if(u>0&&u<1)for(let i=0;i<6;i++){const a=2.35+(i-2.5)*.13,q=60+190*u,p=q+90*(1-u)+20*hsh(i);ln([455+Math.cos(a)*q,1000+Math.sin(a)*q],[455+Math.cos(a)*p,1000+Math.sin(a)*p]);st('#fff',9*(1-u)+1,.9*(1-u))}}
 {const u=(V-T.grin-.05)/.75;if(u>0&&u<1){const X=535,Y=1000+70*u;g.beginPath();g.moveTo(X,Y-26);g.quadraticCurveTo(X+20,Y+4,X,Y+14);g.quadraticCurveTo(X-20,Y+4,X,Y-26);st(O,7);fl('#8fdcff')}}
 ronaldo(V);goalFront();
 puff(V,T.kick,BX+20,GY+30,.7);puff(V,T.siul,905,GY,1.7);puff(V,T.land,404,1550,.6);puff(V,T.bite,SX+66,1520,.8);puff(V,T.drop+.4,BX,GY+30,.7);
 for(const[t,X,Y]of[[T.back,990,1070],[T.crack,985,1080]]){const u=(V-t)/.6;if(u>0&&u<1)for(let i=0;i<5;i++){const A=-2.6+i*.55;star(X+Math.cos(A)*170*Math.sqrt(u),Y+Math.sin(A)*150*Math.sqrt(u),30*Math.sin(Math.min(1,u*1.2)*3.14)+1,u*4+i)}}
 // the stick flies away and comes home
 const cf=V>T.joy&&V<T.joy+1.1?[(V-T.joy)/1.1,0]:V>T.pick-.35&&V<T.pick+.18?[(V-T.pick+.35)/.53,1]:0;if(cf){const u=cf[0],X=cf[1]?L(1040,785,u):L(980,1120,u),Y=cf[1]?L(500,1240,u*u):1200-900*u+100*u*u;grp(X,Y,()=>cane([0,-120],[22,140]),cf[1]?(1-u)*8:u*11)}
 if(won&&V<T.who||V>T.board&&V<T.who){g.setTransform(1,0,0,1,0,0);conf(V,T.flip)}
 g.setTransform(1,0,0,1,0,0);const G=g.createRadialGradient(540,900,700,540,960,1250);G.addColorStop(0,'rgba(10,20,60,0)');G.addColorStop(1,'rgba(10,20,60,.34)');g.fillStyle=G;g.fillRect(0,0,W,H);
 g.font='34px Anton';g.lineWidth=7;g.lineJoin='round';g.strokeStyle=O;g.strokeText('@Velox90',84,1560);g.fillStyle='#fff';g.fillText('@Velox90',84,1560)}
const AC=mk(W,H),AX=AC.getContext('2d'),MG=g;
window.draw=V=>{const c0=shotOf(V);for(let k=0;k<3;k++){const v=V+k/180,u=shotOf(v)==c0&&v<TOTAL?v:V;MG.save();g=MG;film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(cv,0,0)}AX.globalAlpha=1;return AC.toDataURL('image/jpeg',.94)};
window.META=()=>({total:TOTAL,cuts:CUT,T});
