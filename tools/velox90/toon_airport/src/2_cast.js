// Our own two characters. Feet at (0,0), up is negative y. p holds every pose number.
// sleeve that grows out of the shirt: no line where it meets the shoulder
function armOf(a,A,k,S,Y,trim,w,ink){const P=[a,A.via||bow(a,A.p,k)[1],A.p];limb(P,w.arm,S,ink?{in:()=>{for(let i=0;i<9;i++){const q=quad(P,.42+i*.06);line([[q[0]-15,q[1]-7+5*hsh(i)],[q[0]-2,q[1]+7-9*hsh(i,2)],[q[0]+15,q[1]-4]],5,'rgba(38,48,84,.62)')}}}:{});hand(A.p[0],A.p[1],A.r,A.o,S,w.hand,A.f);
 const Q=part(P,A.len||w.len);limb(Q,w.sl,Y,{cap:0,in:()=>{const e=Q[2],m=quad(P,(A.len||w.len)-.07),n=[e[1]-m[1],m[0]-e[0]],q=Math.hypot(...n)||1;line([[m[0]-n[0]/q*70,m[1]-n[1]/q*70],m,[m[0]+n[0]/q*70,m[1]+n[1]/q*70]],11,trim)}})
 if((A.len||1)<.4){limb([quad(P,.44),quad(P,.72),P[2]],[60,56,40],S);hand(A.p[0],A.p[1],A.r,A.o,S,w.hand,A.f)}}
function ronaldo(p,t){const S='#dc9b68',Sd='#a35f38',Y='#ffd21f',B='#1d3fa8',w={arm:[60,62,40],sl:[92,98],hand:1.08,len:.46};
 at(p.x,p.y,()=>{const hip=[p.lean*20,-456+p.dip],ch=[hip[0]+p.lean*70,hip[1]-316*p.puff];
  for(const s of[-1,1]){const q=s<0?p.fl:p.fr,f=[s*60+q[0],q[1]],h=[hip[0]+s*42,hip[1]+30],K=bow(h,[f[0],f[1]-24],s*(-14-p.dip*.55)),k=quad(K,.56);limb(K,[84,58,42,36],S,{in:()=>line([[k[0]-15,k[1]-20],[k[0],k[1]-12],[k[0]+15,k[1]-20]],5,Sd)});limb([k,quad(K,.78),K[2]].map((q,i)=>i?q:[q[0],q[1]+10]),[50,56,38],Y,{cap:0,in:()=>{line([[k[0]-40,k[1]+28],[k[0]+40,k[1]+28]],9,B)}});
   shape([[-38,-24],[-12,-44],[14,-38],[48,-24],[94,-14],[104,8],[92,18],[0,18],[-36,16]].map(([x,y])=>[f[0]+x*p.face,f[1]+y]),'#fff',{sh:1,sy:-9,in:()=>{line([[f[0]-60,f[1]+14],[f[0]+110*p.face,f[1]+14]],10,GOLD);for(const i of[0,1,2])line([[f[0]+(18+i*16)*p.face,f[1]-38+i*6],[f[0]+(8+i*16)*p.face,f[1]-18+i*5]],5,B)}})}
  shape([[hip[0]-72,hip[1]-46],[hip[0]+72,hip[1]-46],[hip[0]+104,hip[1]+96],[hip[0]+16,hip[1]+104],[hip[0],hip[1]+58],[hip[0]-16,hip[1]+104],[hip[0]-104,hip[1]+96]],B,{sh:1,in:()=>{for(const s of[-1,1])line([[hip[0]+s*70,hip[1]-40],[hip[0]+s*92,hip[1]+110]],13,Y)}});
  const sh=s=>[ch[0]+s*146,ch[1]+42],arm=(s,A)=>armOf(sh(s),{...A,f:A.f??s},s*(A.k??40),S,Y,B,w),far=-p.near,A=s=>s>0?p.ar:p.al;
  arm(far,A(far));
  // V-shaped chest on a tiny waist
  shape([[hip[0]-60,hip[1]-24],[hip[0]-76,hip[1]-116],[ch[0]-150,ch[1]+124],[ch[0]-186,ch[1]+34],[ch[0]-150,ch[1]-14],[ch[0]-62,ch[1]-40],[ch[0],ch[1]-34],[ch[0]+62,ch[1]-40],[ch[0]+150,ch[1]-14],[ch[0]+186,ch[1]+34],[ch[0]+150,ch[1]+124],[hip[0]+76,hip[1]-116],[hip[0]+60,hip[1]-24],[hip[0],hip[1]-12]],Y,{sh:1,sx:-26,in:()=>{const c='rgba(160,95,0,.5)';line([[ch[0]-124,ch[1]+112],[ch[0]-60,ch[1]+142],[ch[0]-8,ch[1]+116]],7,c);line([[ch[0]+124,ch[1]+112],[ch[0]+60,ch[1]+142],[ch[0]+8,ch[1]+116]],7,c);line([[hip[0]-60,hip[1]-70],[hip[0]-20,hip[1]-58]],6,c);line([[hip[0]+66,hip[1]-96],[hip[0]+24,hip[1]-76]],6,c)}});
  for(const s of[far,p.near])ell(sh(far)[0]-far*14,sh(far)[1]+2,40,42,Y,0);
  at(L(ch[0],hip[0],.45),L(ch[1],hip[1],.47),()=>word('7',0,0,136,B),0,1.12,1);
  const hd=[ch[0]+p.hx,ch[1]-64-p.hy],N=[[ch[0],ch[1]+6],[ch[0]+p.hx*.5,ch[1]-40-p.hy*.5],[hd[0],hd[1]-24]];limb(N,[104,92,96],S,{});if(p.lump>=0&&p.lump<1){const q=quad(N,1-p.lump*.95);ell(q[0]-6,q[1],40,30,S);ell(q[0]-6,q[1]-6,38,30,S,0)}
  line([[ch[0]-64,ch[1]-38],[ch[0]-30,ch[1]-8],[ch[0]+30,ch[1]-8],[ch[0]+64,ch[1]-38]],18,B);
  at(hd[0],hd[1],()=>rHead(p,S,Sd),p.hr,1.12);
  arm(p.near,A(p.near));if((A(p.near).len||1)>=.4)ell(sh(p.near)[0]-p.near*20,sh(p.near)[1]+4,38,42,Y,0)},p.rot||0,p.k*(1/p.sq**.5),p.k*p.sq)}
function browS(x,y,k,by,an,hair,w){shape([[x+k*8,y+by+an+7],[x+k*14,y+by+an-9],[x+k*50,y+by-24-an*.35],[x+k*88,y+by-4-an*.7],[x+k*52,y+by-6-an*.3]],hair,{w:w})}
function rHead(p,S,Sd){const d=p.turn,J=p.jaw,C=p.cheek||0,hair='#1b1116',X=d*28;
 for(const k of[-1,1])if(k*d<.75){const x=k*(112-Math.max(0,k*d)*10)+d*-8;ell(x,-124,24,40,S);line([[x-k*2,-146],[x+k*9,-128],[x-k*2,-108]],6,Sd);ell(x+k*4,-88,8,8,'#f4fbff',4)}
 shape(halfs([[0,-252],[64,-248],[100,-214],[106,-150],[109+C*.4,-92],[100+C,-24+J*.35],[88+C*.5,34+J*.82],[54,68+J],[0,70+J]],d),S,{sh:1,sx:-20,in:()=>{
  // shaved sides, stubble, cheekbones, chin
  for(const k of[-1,1]){const q=g.createLinearGradient(0,-240,0,-120);q.addColorStop(0,'rgba(27,17,22,.85)');q.addColorStop(1,'rgba(27,17,22,0)');g.fillStyle=q;g.beginPath();g.moveTo(k*130,-260);g.lineTo(k*78+d*6,-260);g.lineTo(k*86+d*6,-190);g.lineTo(k*92+d*6,-116);g.lineTo(k*130,-110);g.fill();
   g.fillStyle='rgba(120,50,30,.22)';g.beginPath();g.moveTo(k*116,-84);g.quadraticCurveTo(k*70+d*14,-64+J*.1,k*62+d*14,-6+J*.5);g.quadraticCurveTo(k*88,0+J*.4,k*116,-30+J*.3);g.fill()}
  g.fillStyle='rgba(60,30,30,.15)';g.beginPath();g.ellipse(X*.6,42+J,112,62,0,0,7);g.fill()}});
 line([[X-20,40+J],[X,48+J],[X+20,40+J]],5,Sd);line([[X,50+J],[X+2,62+J]],7,Sd);
 // gelled quiff
 shape([[-100,-196],[-108,-246],[-98,-292],[-62,-326],[-34,-322],[-18,-352],[18,-344],[40,-376],[72,-346],[96,-336],[108,-290],[108,-240],[100,-196],[88,-226],[44,-240],[0,-230],[-46,-242],[-86,-226]].map(([x,y])=>[x+d*(6+(-y-196)*.12),y]),hair,{in:()=>{for(const[x,l]of[[-66,60],[-28,84],[12,90],[50,84],[82,56]])line([[x+d*8,-248],[x+10+d*14,-248-l*.6],[x+30+d*20,-248-l]],8,'#54404e')}});
 const E={...p.eye,skin:S};for(const k of[-1,1]){const a=30*(1-k*-d*.1);eye(X+k*42,-138,a,25,E,k);if(p.eye.open<1.2&&p.eye.open>.3)line([[X+k*42-a,-142],[X+k*42,-138-25*p.eye.open-1],[X+k*42+a,-142]],9)}
 for(const k of[-1,1])browS(X,-172,k,-p.brow*15,p.angry*17,hair,2);
 // straight nose with a wide tip
 {const n=d*30;shape([[X-10+d*6,-132],[X+8+d*6,-132],[X+16+n,-92],[X+27+n*.9,-72],[X+12+n*.8,-60],[X-12+n*.6,-60],[X-27+n*.5,-72],[X-14+n*.6,-92]],S,{w:0});const q=d<=0?1:-1;line([[X-q*-7+d*8,-128],[X+q*13+n,-90],[X+q*27+n*.8,-72],[X+q*14+n*.8,-60]],6,Sd);line([[X-24+n*.55,-68],[X-10+n*.7,-59],[X+n*.8,-63],[X+12+n*.8,-59],[X+25+n*.9,-68]],7)}
 if(p.mc>.3)for(const k of[-1,1])line([[X+k*34+d*8,-66],[X+k*(p.mw+4)+d*6,-48],[X+k*(p.mw+10)+d*6,-22]],6,Sd);
 mouth(X+d*8,-26+p.my,p.mw,p.mh+J*.94,p.mc,{lines:p.mh>20&&J<20&&p.mc>.3,teeth:J<20?p.mh*.72:40});
 if(p.gleam>0){const r=60*Math.sin(p.gleam*Math.PI);at(X+d*8+40,-22,()=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i&1?r*.16:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()},p.gleam*1.2)}
 if(p.sweat>0)for(let i=0;i<4;i++){const u=(p.sweat*1.6+i*.27)%1,k=i&1?1:-1;at(k*(140+60*u),-210-50*Math.sin(u*3)+70*u*u,()=>shape([[0,-22],[11,2],[0,15],[-11,2]],'#9fdcff',{w:5}),k*.7)}}
function messi(p,t){const S='#f3bd94',Sd='#c47b55',K='#f58fbb',D='#1d1822',w={arm:[52,50,36],sl:[80,86],hand:.98,len:.52};
 at(p.x,p.y,()=>{const b=-150+p.dip,lx=p.lean*60;
  for(const s of[-1,1]){const q=s<0?p.fl:p.fr,f=[s*46+q[0],q[1]],P=bow([s*38,-110+p.dip*.5],[f[0],f[1]-20],s*-10);limb(P,[62,52,42],S);limb([quad(P,.4),quad(P,.7),P[2]],[56,54,42],K,{cap:0});shape([[-36,-24],[-12,-44],[12,-38],[42,-24],[78,-12],[84,8],[74,18],[0,18],[-36,16]].map(([x,y])=>[f[0]+x*p.face,f[1]+y]),'#fff',{sh:1,sy:-9,in:()=>{line([[f[0]-60,f[1]+14],[f[0]+95*p.face,f[1]+14]],9,K);for(const i of[0,1])line([[f[0]+(18+i*16)*p.face,f[1]-36+i*6],[f[0]+(8+i*16)*p.face,f[1]-16+i*5]],5,D)}})}
  const T=[lx*.6,b-122],sh=s=>[T[0]+s*74,T[1]+30],arm=(s,A)=>armOf(sh(s),{...A,f:A.f??s},s*(A.k??26),S,K,D,w,s<0),A=s=>s>0?p.ar:p.al,far=-p.near;
  arm(far,A(far));
  shape([[-84,-158+p.dip*.6],[84,-158+p.dip*.6],[102,-74+p.dip*.4],[12,-66+p.dip*.4],[0,-92+p.dip*.4],[-12,-66+p.dip*.4],[-102,-74+p.dip*.4]],D,{sh:1});
  shape([[-86,-142+p.dip*.7],[-104+lx*.3,b-60],[T[0]-96,T[1]+30],[T[0]-62,T[1]-16],[T[0],T[1]-26],[T[0]+62,T[1]-16],[T[0]+96,T[1]+30],[104+lx*.3,b-60],[86,-142+p.dip*.7],[0,-126+p.dip*.7]],K,{sh:1,sx:-20});
  for(const s of[far,p.near])ell(sh(far)[0]-far*12,sh(far)[1]+4,30,34,K,0);at(lx*.3,b-34,()=>word('10',0,0,92,D),0,1.1,1);
  const hd=[T[0]+p.hx,T[1]-34-p.hy];limb([[T[0],T[1]+6],[L(T[0],hd[0],.5),T[1]-24],[hd[0],hd[1]-10]],[80,72,76],S);line([[T[0]-46,T[1]-22],[T[0],T[1]+4],[T[0]+46,T[1]-22]],14,D);
  at(hd[0],hd[1],()=>mHead(p,S,Sd),p.hr,1.14);
  arm(p.near,A(p.near));ell(sh(p.near)[0]-p.near*16,sh(p.near)[1]+5,29,34,K,0)},p.rot||0,p.k*(1/p.sq**.5),p.k*p.sq)}
function mHead(p,S,Sd){const d=p.turn,J=p.jaw,hr='#6a3d20',bd='#9c5229',X=d*26;
 for(const k of[-1,1])if(k*d<.7){const x=k*(122-Math.max(0,k*d)*12)-d*8;ell(x,-100,27,38,S);line([[x-k*4,-120],[x+k*9,-102],[x-k*4,-82]],6,Sd)}
 const F=halfs([[0,-206],[70,-202],[114,-166],[121,-96],[118,-36],[100,18+J*.6],[58,54+J],[0,64+J]],d,.06);
 shape(F,S,{sh:1,sx:-20,in:()=>{
  // trimmed ginger beard: jaw band plus moustache, cheeks stay bare
  const B=[[-140,-112],[-106,-104],[-98,-52],[-76,-28],[-50,-34],[-26,-50],[0,-42],[26,-50],[50,-34],[76,-28],[98,-52],[106,-104],[140,-112],[150,120+J],[-150,120+J]].map(([x,y])=>[x+(Math.abs(x)<90?X:X*.35),y]);
  shape(B,bd,{w:0,in:()=>{for(let i=0;i<17;i++){const x=-112+i*14,y=-14+Math.max(0,60-Math.abs(x)*.7)*hsh(i,3)+26*hsh(i,7)+J*.7;line([[x+X*.6,y],[x+X*.6-x*.05,y+22]],6,i%3?'#7a3b1a':'#c9773f')}}});line(B.slice(1,12),6,'#6d3417');
  g.fillStyle='rgba(235,110,90,.28)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*74,-66,22,14,0,0,7);g.fill()}}});
 // short sides, thick top brushed across
 shape([[-116,-120],[-128,-176],[-122,-222],[-88,-262],[-52,-262],[-26,-288],[16,-280],[46,-298],[82,-272],[116,-262],[130,-218],[132,-170],[118,-120],[108,-162],[88,-184],[52,-172],[18,-190],[-22,-170],[-58,-186],[-92,-172],[-106,-152]].map(([x,y])=>[x+d*(4+(-y-120)*.07),y]),hr,{sh:1,sx:-14,in:()=>{for(const[x,y]of[[-94,-196],[-62,-206],[-26,-200],[12,-208],[48,-204],[84,-206]])line([[x+d*8,y],[x+18+d*10,y-34],[x+48+d*12,y-54]],8,'#95603a')}});
 const E={...p.eye,skin:S};for(const k of[-1,1])eye(X+k*42,-112,29,26,E,k);
 for(const k of[-1,1])browS(X,-146,k,-p.brow*20,p.angry*10-3,hr,1);
 // the nose gets there first
 {const n=d*24;shape([[X-11+d*6,-112],[X+11+d*6,-112],[X+20+n,-84],[X+30+n,-64],[X+16+n,-46],[X-12+n,-46],[X-28+n*.7,-62],[X-18+n*.8,-84]],S,{w:0});line([[X-24+n*.7,-78],[X-29+n*.7,-60],[X-12+n,-46],[X+2+n,-50],[X+16+n,-46],[X+31+n,-62],[X+22+n,-82]],7);ell(X+n+8,-72,8,6,'rgba(255,255,255,.5)',0)}
 mouth(X+d*6,-14,p.mw,p.mh+J,p.mc,{teeth:Math.max(16,p.mh*.55)});if(p.mh<5)line([[X+d*6-12,4],[X+d*6,8],[X+d*6+12,4]],5,'#6d3417');
 if(p.eye.lid>.2)for(const k of[-1,1])line([[X+k*42-24,-80],[X+k*42,-74],[X+k*42+24,-82]],5,Sd)}
