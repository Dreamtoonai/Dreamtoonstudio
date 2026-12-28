const GOLD='#ffc928';
// gloves for the keeper: while GLOVE is set every hand is a big padded glove
let GLOVE=null;{const h=hand;hand=(x,y,r,o,col,k=1,f=1)=>h(x,y,r,o,GLOVE||col,GLOVE?k*1.4:k,f)}
// Haaland: long heavy jaw, low pale brows, small close blue eyes, blond hair pulled back into a knot, a mouth made for eating
function hHead(p,S,Sd){const d=p.turn,J=p.jaw,C=p.cheek||0,X=d*28,hr='#efcf7c',hd='#b98d3c';
 // knot behind the crown and loose hair behind the neck
 shape([[-34,-318],[-46,-352],[-22,-384],[16,-388],[42,-362],[36,-322],[0,-306]].map(([x,y])=>[x-d*34,y]),hr,{sh:1,sx:-9,in:()=>{for(const x of[-18,2,22])line([[x-d*34,-316],[x-8-d*34,-350],[x+6-d*34,-382]],5,hd)}});
 line([[-34-d*32,-314],[-d*32,-306],[34-d*32,-314]],14,'#2b2b36');
 ear(-1,d,110,-116,27,42,S,Sd);ear(1,d,110,-116,27,42,S,Sd);
 shape(halfs([[0,-262],[60,-258],[98,-226],[108,-162],[110+C*.5,-96],[112+C*1.15,-28+J*.3],[104+C*.9,42+J*.8],[78+C*.3,90+J],[42,108+J],[0,112+J]],d,.06),S,{sh:1,sx:-20,in:()=>{
  g.fillStyle='rgba(240,110,95,.42)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*(70+C*.5),-52,28,18,0,0,7);g.fill()}
  // pale stubble
  for(let i=0;i<34;i++){const x=-96+i*5.9,y=58+44*hsh(i,2)+J*.95-Math.abs(x)*.25;line([[x+X*.6,y],[x+X*.6,y+9]],4,'rgba(196,140,80,.38)')}
  g.fillStyle='rgba(120,50,50,.14)';g.beginPath();g.ellipse(X*.6,-158,98,20,0,0,7);g.fill()}});
 line([[X-22,82+J],[X,90+J],[X+22,82+J]],5,Sd);
 // slicked back: hairline high, strands running to the knot
 shape([[-104,-172],[-112,-222],[-104,-276],[-70,-316],[-20,-334],[30,-334],[76,-314],[108,-274],[113,-220],[104,-172],[97,-214],[82,-242],[44,-258],[0,-262],[-44,-258],[-80,-242],[-96,-214]].map(([x,y])=>[x+d*(6-(y+172)*.02),y]),hr,{sh:1,sx:-12,in:()=>{for(const x of[-84,-58,-32,-8,16,42,68,90])line([[x+d*8,-222-Math.sqrt(Math.max(0,1-(x/100)**2))*38],[x*.72+d*2,-290],[x*.3-d*14,-334]],5.5,hd)}});
 for(const k of[-1,1])eyeA(X+k*39,-128,24,12.5,p.eye,k,{tilt:3,sd:Sd,iris:1,col:'#58a7dc',rim:'#24506f',lash:7});
 for(const k of[-1,1])browA(X,-151,k,p,'#c08f40',{x0:9,x1:82,w:21,arch:3,pk:.6,tail:9,an:15,ink:3});
 {const n=d*32,q=d<=0?1:-1;line([[X+q*8+d*4,-138],[X+q*9+d*10,-104],[X+q*15+n,-80]],5.5,Sd);shape([[X-12+n,-88],[X+12+n,-88],[X+26+n,-66],[X+12+n,-48],[X-12+n,-48],[X-26+n,-66]],S,{w:0});line([[X-22+n,-76],[X-28+n*.9,-60],[X-16+n,-50],[X+n,-43],[X+16+n,-50],[X+28+n*.9,-60],[X+22+n,-76]],6.5);ell(X+n-6,-68,8,6,'rgba(255,255,255,.5)',0)}
 // lips, then the mouth
 const x=X+d*8,y=4+p.my,w=p.mw,h=p.mh+J*.94,c=p.mc;
 if(h<5){shape([[x-w,y-c*w*.35],[x-w*.4,y-11],[x,y-7],[x+w*.4,y-11],[x+w,y-c*w*.35],[x+w*.5,y+16],[x,y+21],[x-w*.5,y+16]],'#df8a80',{w:3});line([[x-w,y-c*w*.35],[x-w*.4,y+4],[x,y+5],[x+w*.4,y+4],[x+w,y-c*w*.35]],6.5)}
 else mouth(x,y,w,h,c,{lines:p.mh>20&&J<20&&c>.3,teeth:J<20?p.mh*.75:42});
 if(J>60){const T=y+h+c*w*.2;g.fillStyle='#fffdf4';g.strokeStyle=INK;g.lineWidth=4;for(let i=-2;i<=1;i++){g.beginPath();g.roundRect(x+i*w*.3+2,T-30-Math.abs(i+.5)*7,w*.3-3,22,6);g.fill();g.stroke()}}
 if(C>14)for(const k of[-1,1])line([[X+k*(88+C*.9),-44],[X+k*(104+C*1.02),-14],[X+k*(100+C*.85),18]],5,Sd);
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
const HA={S:'#f8cdb4',Sd:'#cf8468',Y:'#7fc6ee',B:'#ffffff',sho:'#ffffff',tr:'#7fc6ee',num:'9',nc:'#17335e',q:1,fold:'rgba(10,50,110,.32)',head:hHead};
const GK={S:'#e3ab80',Sd:'#a8683f',Y:'#ff8a2a',B:'#26262f',sho:'#26262f',tr:'#ff8a2a',num:'1',nc:'#26262f',q:.86,fold:'rgba(120,40,0,.4)',head:gHead};
