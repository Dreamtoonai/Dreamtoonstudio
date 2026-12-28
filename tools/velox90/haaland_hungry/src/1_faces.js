const GOLD='#ffc928';
// gloves for the keeper: while GLOVE is set every hand is a big padded glove
let GLOVE=null;{const h=hand;hand=(x,y,r,o,col,k=1,f=1)=>h(x,y,r,o,GLOVE||col,GLOVE?k*1.4:k,f)}
// Haaland: broad cheekbones narrowing to a square chin, slit eyes under a heavy ridge, almost no brows, wide grin,
// blond hair scraped flat over the skull into a tail behind the neck
function hHead(p,S,Sd){const d=p.turn,J=p.jaw,C=p.cheek||0,X=d*28,hr='#e6c173',hd='#a97d35',hl='#f8e2a6',q0=d<=0?1:-1;
 // tail behind the neck, on the side away from the look
 {const tq=cl((.25-d)*4,-1,1),x=tq*96-d*20,w=(a,b)=>[x+tq*a,b],sw=10*Math.sin((p.x+p.lean*90+J)*.03);shape([w(-40,-190),w(16,-196),w(48,-150),w(66,-70),w(58+sw,10),w(40+sw,72),w(22+sw,20),w(4,-50),w(-26,-120)],hr,{sh:1,sx:-9,in:()=>{for(const a of[-6,14,32])line([w(a-14,-176),w(a+14,-100),w(a+18+sw*.6,10)],5.5,hd)}});line([w(-6,-196),w(22,-176),w(30,-146)],15,'#26262f')}
 ear(-1,d,117,-112,25,42,S,Sd);ear(1,d,117,-112,25,42,S,Sd);
 shape(halfs([[0,-276],[62,-268],[100,-232],[113,-170],[121+C*.5,-100],[118+C*1.1,-44+J*.25],[101+C*.95,28+J*.7],[80+C*.4,78+J],[48,104+J],[0,108+J]],d,.06),S,{sh:1,sx:-20,in:()=>{
  // ruddy cheeks, high bone, hollow under it
  g.fillStyle='rgba(232,92,78,.27)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*(76+C*.5),-72,34,20,k*-.25,0,7);g.fill()}
  if(C<14){g.fillStyle='rgba(150,60,45,.20)';for(const k of[-1,1]){g.beginPath();g.moveTo(X*.6+k*126,-58);g.quadraticCurveTo(X+k*92,-40,X+k*78,20+J*.4);g.quadraticCurveTo(X+k*90,30+J*.6,X*.6+k*122,20+J*.6);g.fill()}}
  // the ridge above the eyes throws a shadow
  g.fillStyle='rgba(150,70,55,.24)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*42,-139,40,15,k*.12,0,7);g.fill()}
  for(let i=0;i<30;i++){const x=-84+i*5.8,y=56+40*hsh(i,2)+J*.95-Math.abs(x)*.25;line([[x+X*.6,y],[x+X*.6,y+7]],3.5,'rgba(190,140,80,.34)')}}});
 line([[X-20,78+J],[X,85+J],[X+20,78+J]],5,Sd);
 for(const y of[-206,-192])line([[X-36,y],[X,y-4],[X+36,y]],3.5,'rgba(200,125,100,.5)');
 // hair lies flat: very high hairline with corners, every strand runs back
 shape([[-110,-150],[-118,-206],[-108,-260],[-76,-298],[-28,-314],[30,-314],[78,-297],[109,-260],[118,-206],[110,-150],[104,-196],[92,-228],[66,-240],[40,-262],[0,-268],[-40,-262],[-66,-240],[-92,-228],[-104,-196]].map(([x,y])=>[x+d*8,y]),hr,{sh:1,sx:-12,in:()=>{for(let i=0;i<13;i++){const x=-96+i*16,t=1-(x/104)**2;line([[x+d*8,-206-Math.sqrt(Math.max(0,t))*58],[x*.93+d*2,-252-t*24],[x*.8-d*10,-284-t*32]],i%3==1?7:5,i%3==1?hl:hd)}
  for(const k of[-1,1]){g.fillStyle='rgba(120,80,40,.35)';g.beginPath();g.moveTo(k*122+d*8,-150);g.lineTo(k*98+d*8,-150);g.lineTo(k*92+d*8,-226);g.lineTo(k*122+d*8,-240);g.fill()}}});
 // narrow eyes with a heavy lid and a fold below
 const wide=p.eye.open>1.25;for(const k of[-1,1])eyeA(X+k*42,-122,27,10.8,p.eye,k,{tilt:3,sd:Sd,iris:1.05,col:'#6fb2dc',rim:'#2d5674',lash:8});
 if(!wide)for(const k of[-1,1])line([[X+k*18,-104],[X+k*42,-98],[X+k*66,-106]],4.5,Sd);
 // brows: pale and flat, only just there
 for(const k of[-1,1])browA(X,-153,k,p,'#d6a85c',{x0:12,x1:80,w:13,arch:3,pk:.62,tail:8,an:12,ink:0});
 for(const k of[-1,1])line([[X+k*13,-146-p.brow*15+p.angry*12],[X+k*46,-151-p.brow*15],[X+k*80,-142-p.brow*15-p.angry*6]],4,'#a8713a');
 // long nose, wide soft tip
 {const n=d*34;line([[X+q0*9+d*4,-140],[X+q0*10+d*10,-104],[X+q0*17+n,-76]],6,Sd);shape([[X-14+n,-88],[X+14+n,-88],[X+32+n,-62],[X+15+n,-42],[X-15+n,-42],[X-32+n,-62]],S,{w:0});line([[X-27+n,-74],[X-34+n*.95,-58],[X-24+n*.95,-45],[X-10+n,-48],[X+n,-39],[X+10+n,-48],[X+24+n*.95,-45],[X+34+n*.95,-58],[X+27+n,-74]],7);ell(X+n-7,-64,10,7,'rgba(255,255,255,.5)',0)}
 const x=X+d*8,y=4+p.my,w=p.mw*1.12,h=p.mh+J*.94,c=p.mc;
 // deep folds from the nose around the mouth when he smiles
 if(C<14&&(c>.3||J>60))for(const k of[-1,1])line([[X+k*38+d*10,-52],[X+k*(w+14)+d*6,-22],[X+k*(w+20)+d*6,14+J*.25]],6,Sd);
 if(h<5){shape([[x-w,y-c*w*.35],[x-w*.4,y-10],[x,y-6],[x+w*.4,y-10],[x+w,y-c*w*.35],[x+w*.5,y+16],[x,y+21],[x-w*.5,y+16]],'#d98377',{w:3});line([[x-w,y-c*w*.35],[x-w*.4,y+4],[x,y+5],[x+w*.4,y+4],[x+w,y-c*w*.35]],6.5)}
 else mouth(x,y,w,h,c,{lines:p.mh>20&&J<20&&c>.3,teeth:J<20?p.mh*.85:46});
 if(J>60){const T=y+h+c*w*.2;g.fillStyle='#fffdf4';g.strokeStyle=INK;g.lineWidth=4;for(let i=-2;i<=1;i++){g.beginPath();g.roundRect(x+i*w*.3+2,T-30-Math.abs(i+.5)*7,w*.3-3,22,6);g.fill();g.stroke()}}
 if(C>14)for(const k of[-1,1])line([[X+k*(92+C*.9),-54],[X+k*(108+C*1.02),-24],[X+k*(104+C*.85),10]],5,Sd);
 if(p.drool>0){const u=p.drool,l=30+26*Math.sin(u*2.6),q=x+w*.72;tube([[q,y+h*.7],[q+3,y+h*.7+l*.5],[q,y+h*.7+l]],9,'#a9e0ff');ell(q,y+h*.7+l+4,10,13,'#a9e0ff',5);ell(q,y+h*.7+l+4,10,13,'#a9e0ff',0)}
 gleamAt(x+w*.6,y+6,p);sweatOf(p)}
// the keeper is nobody in particular: round face, moustache, worried eyes
function gHead(p,S,Sd){const d=p.turn,J=p.jaw,X=d*28,hr='#3a2620';
 ear(-1,d,116,-108,28,38,S,Sd);ear(1,d,116,-108,28,38,S,Sd);
 shape(halfs([[0,-220],[66,-214],[108,-172],[118,-104],[114,-34],[92,28+J*.7],[54,58+J],[0,66+J]],d,.06),S,{sh:1,sx:-20});
 shape([[-112,-126],[-124,-184],[-104,-236],[-58,-262],[0,-268],[58,-262],[104,-236],[124,-184],[112,-126],[98,-172],[56,-196],[0,-202],[-56,-196],[-98,-172]].map(([x,y])=>[x+d*8,y]),hr,{sh:1,sx:-12,in:()=>{for(const x of[-70,-30,12,54])line([[x+d*8,-206],[x+10+d*8,-236],[x+30+d*8,-256]],7,'#6d4a3e')}});
 for(const k of[-1,1])eyeA(X+k*42,-120,32,22,p.eye,k,{tilt:-4,sd:Sd,iris:.8,col:'#3a2417',lash:9});
 for(const k of[-1,1])browA(X,-162,k,p,hr,{x0:16,x1:80,w:18,arch:6,pk:.5,tail:8,an:12});
 {const n=d*32;shape([[X-16+n,-90],[X+16+n,-90],[X+36+n,-62],[X+20+n,-40],[X-20+n,-40],[X-36+n,-62]],S,{w:0});line([[X-28+n,-78],[X-36+n,-60],[X-20+n,-42],[X+20+n,-42],[X+36+n,-60],[X+28+n,-78]],7)}
 mouth(X+d*8,0,p.mw,p.mh+J,p.mc,{teeth:Math.max(14,p.mh*.5)});
 shape([[X+d*14,-40],[X+34+d*12,-42],[X+74+d*8,-16],[X+84+d*6,2],[X+44+d*10,0],[X+d*14,-14],[X-44+d*10,0],[X-84+d*6,2],[X-74+d*8,-16],[X-34+d*12,-42]],hr,{w:5});
 sweatOf(p)}
const HA={S:'#f6c4a8',Sd:'#c67759',Y:'#7fc6ee',B:'#ffffff',sho:'#ffffff',tr:'#7fc6ee',num:'9',nc:'#17335e',q:1,fold:'rgba(10,50,110,.32)',head:hHead};
const GK={S:'#e3ab80',Sd:'#a8683f',Y:'#ff8a2a',B:'#26262f',sho:'#26262f',tr:'#ff8a2a',num:'1',nc:'#26262f',q:.86,fold:'rgba(120,40,0,.4)',head:gHead};
