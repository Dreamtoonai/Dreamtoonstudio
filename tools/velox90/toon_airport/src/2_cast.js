// Our own two characters. Feet at (0,0), y up is negative.
// R: a chest on stilts, small waist, jaw like a brick. p: all the pose numbers
function ronaldo(p,t){const S='#d9955f',Sd='#a9663a',Y='#ffd21f',B='#1d3fa8';
 at(p.x,p.y,()=>{const hip=[p.lean*20,-470+p.dip],ch=[hip[0]+p.lean*70,hip[1]-330*p.puff];
  // long thin legs
  for(const s of[-1,1]){const f=[s*62+(s<0?p.fl:p.fr)[0],(s<0?p.fl:p.fr)[1]],h=[hip[0]+s*40,hip[1]+20],K=bow(h,f,s*(-14-p.dip*.55));tube(K,40,S);const k2=[L(K[1][0],f[0],.35),L(K[1][1],f[1],.35)];tube([k2,[L(k2[0],f[0],.5)+s*3,L(k2[1],f[1],.5)],f],42,Y);line([[k2[0]-20,k2[1]+4],[k2[0]+20,k2[1]+4]],8,B);
   shape([[f[0]-36,f[1]-26],[f[0]+4,f[1]-40],[f[0]+40,f[1]-24],[f[0]+92,f[1]-10],[f[0]+96,f[1]+14],[f[0],f[1]+18],[f[0]-38,f[1]+14]].map(([x,y])=>[p.face<0?2*f[0]-x:x,y]),'#ffffff',{sh:1,sy:-10});}
  shape([[hip[0]-74,hip[1]-46],[hip[0]+74,hip[1]-46],[hip[0]+104,hip[1]+88],[hip[0]+14,hip[1]+96],[hip[0],hip[1]+50],[hip[0]-14,hip[1]+96],[hip[0]-104,hip[1]+88]],B,{sh:1});
  const arm=(s,A)=>{const a=[ch[0]+s*168,ch[1]+44];tube([a,...A.via?[A.via]:[bow(a,A.p,s*(A.k??40))[1]],A.p],44,S);const m=A.via||bow(a,A.p,s*(A.k??40))[1];tube([[a[0]-s*10,a[1]+4],[L(a[0],m[0],.55),L(a[1],m[1],.55)]],70,Y);hand(A.p[0],A.p[1],A.r,A.o,S,1.12,A.f??s)};
  if(p.backArm)arm(-p.near,p.near>0?p.al:p.ar);
  // the chest
  shape([[hip[0]-62,hip[1]-26],[hip[0]-78,hip[1]-120],[ch[0]-168,ch[1]+110],[ch[0]-196,ch[1]+20],[ch[0]-120,ch[1]-34],[ch[0],ch[1]-28],[ch[0]+120,ch[1]-34],[ch[0]+196,ch[1]+20],[ch[0]+168,ch[1]+110],[hip[0]+78,hip[1]-120],[hip[0]+62,hip[1]-26],[hip[0],hip[1]-14]],Y,{sh:1,sx:-26,in:()=>{line([[ch[0]-120,ch[1]+120],[ch[0]-50,ch[1]+146],[ch[0]-6,ch[1]+118]],7,'rgba(150,90,0,.55)');line([[ch[0]+120,ch[1]+120],[ch[0]+50,ch[1]+146],[ch[0]+6,ch[1]+118]],7,'rgba(150,90,0,.55)')}});
  word('7',L(ch[0],hip[0],.42),L(ch[1],hip[1],.45),120,B);
  if(!p.backArm)arm(-p.near,p.near>0?p.al:p.ar);
  // neck and head
  const nk=[ch[0]+p.hx*.5,ch[1]-46-p.hy*.6],hd=[ch[0]+p.hx,ch[1]-62-p.hy];tube([[ch[0],ch[1]-4],nk,[hd[0],hd[1]-20]],86,S);line([[ch[0]-58,ch[1]-34],[ch[0],ch[1]-8],[ch[0]+58,ch[1]-34]],16,B);
  at(hd[0],hd[1],()=>rHead(p,S,Sd),p.hr);
  arm(p.near,p.near>0?p.ar:p.al)},p.rot||0,p.k*(1/p.sq**.5),p.k*p.sq)}
function rHead(p,S,Sd){const d=p.turn,J=p.jaw,hair='#1a1016',e=p.hs||1;
 ell(-116+d*16,-150,28,44,S);ell(116+d*16,-150,28,44,S);line([[-122+d*16,-168],[-108+d*16,-150],[-120+d*16,-132]],6,Sd);line([[122+d*16,-168],[108+d*16,-150],[120+d*16,-132]],6,Sd);
 // flat-top quiff behind the face line
 shape([[-112,-190],[-118,-262],[-92,-300],[-60+d*20,-352],[-6+d*24,-330],[40+d*26,-372],[84+d*22,-330],[112,-286],[116,-190]],hair,{in:()=>{for(const x of[-50,-8,36,74])line([[x+d*20,-236],[x+16+d*24,-300],[x+34+d*26,-336]],7,'#5a4a63')}});
 shape([[-104,-226],[-60,-248],[0,-240],[60,-248],[104,-226],[110,-150],[116,-60+J*.25],[118,6+J*.62],[92,54+J],[40,72+J],[0,68+J],[-40,72+J],[-92,54+J],[-118,6+J*.62],[-116,-60+J*.25],[-110,-150]],S,{sh:1,sx:-20,in:()=>{
  g.fillStyle='rgba(40,20,20,.16)';g.beginPath();g.ellipse(d*18,34+J,124,80,0,0,7);g.fill();for(const k of[-1,1])line([[k*92+d*14,-40+J*.2],[k*74+d*14,0+J*.5],[k*80+d*14,30+J*.8]],7,Sd)}});
 line([[-104,-226],[-60,-246],[0,-238],[60,-246],[104,-226]],16,hair);
 line([[d*30-3,50+J],[d*30+3,64+J]],7,Sd);
 const X=d*30,E=k=>({...p.eye,skin:S});
 eye(X-46,-140,32*(1+(-d)*.12),30,E(),-1);eye(X+46,-140,32*(1+d*.12),30,E(),1);
 for(const k of[-1,1]){const by=-196-p.brow*30,an=p.angry*18;line([[X+k*14,by+an],[X+k*46,by-10-an*.2],[X+k*84,by+8-an*.7]],20,hair)}
 shape([[X+d*4-8,-136],[X+d*34+10,-92],[X+d*36+8,-74],[X+d*14,-68],[X-18+d*10,-74],[X-14+d*6,-96]],S,{w:0});line([[X+d*4+(d<0?6:-6),-134],[X+d*38+(d<0?-10:10),-88],[X+d*30,-70],[X-d*4+(d<0?14:-14),-74]],8);
 mouth(X+d*8,-32+p.my,p.mw,p.mh+J*.92,p.mc,{lines:p.mh>20&&J<20&&p.mc>.3,teeth:J<20?p.mh*.72:40});
 if(p.gleam>0){const r=44*Math.sin(p.gleam*Math.PI);at(X+d*8+46,-26,()=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i&1?r*.2:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()},p.gleam*1.2)}
 if(p.sweat>0)for(let i=0;i<4;i++){const u=(p.sweat*1.6+i*.27)%1,k=i&1?1:-1;at(k*(140+60*u),-210-50*Math.sin(u*3)+70*u*u,()=>shape([[0,-20],[10,2],[0,14],[-10,2]],'#9fdcff',{w:5}),k*.7)}}
// M: a small bean with a very large beard and eyes that never quite open
function messi(p,t){const S='#f0b387',Sd='#c67a52',K='#f58fbb',D='#1d1822',hr='#5b3219',bd='#8a4a22';
 at(p.x,p.y,()=>{const b=-150+p.dip,lx=p.lean*60;
  for(const s of[-1,1]){const f=[s*44+(s<0?p.fl:p.fr)[0],(s<0?p.fl:p.fr)[1]];tube(bow([s*34,-104+p.dip*.5],f,s*-10),44,S);tube([[L(s*34,f[0],.55),L(-104+p.dip*.5,f[1],.55)],f],46,K);shape([[-34,-26],[4,-38],[36,-24],[74,-10],[76,14],[0,18],[-36,14]].map(([x,y])=>[f[0]+x*p.face,f[1]+y]),'#fff',{sh:1,sy:-9})}
  const T=[lx*.6,b-110],arm=(s,A)=>{const a=[T[0]+s*78,T[1]+26];const m=A.via||bow(a,A.p,s*(A.k??26))[1];tube([a,m,A.p],40,S);tube([a,[L(a[0],m[0],.6),L(a[1],m[1],.6)]],58,K);hand(A.p[0],A.p[1],A.r,A.o,S,.95,A.f??s)};
  arm(-p.near,p.near>0?p.al:p.ar);
  shape([[-84,-150+p.dip*.6],[84,-150+p.dip*.6],[98,-74+p.dip*.4],[10,-66+p.dip*.4],[-10,-66+p.dip*.4],[-98,-74+p.dip*.4]],D,{});
  shape([[-88,-140+p.dip*.7],[-104+lx*.3,b-60],[T[0]-92,T[1]+20],[T[0]-50,T[1]-20],[T[0]+50,T[1]-20],[T[0]+92,T[1]+20],[104+lx*.3,b-60],[88,-140+p.dip*.7],[0,-126+p.dip*.7]],K,{sh:1});word('10',lx*.3,b-14,72,D);
  at(T[0]+p.hx,T[1]-20-p.hy,()=>mHead(p,S,Sd,hr,bd),p.hr);
  arm(p.near,p.near>0?p.ar:p.al)},p.rot||0,p.k*(1/p.sq**.5),p.k*p.sq)}
function mHead(p,S,Sd,hr,bd){const d=p.turn,J=p.jaw;
 ell(-128+d*14,-116,28,38,S);ell(128+d*14,-116,28,38,S);
 shape([[-120,-120],[-138,-190],[-150,-214],[-112,-232],[-104,-272],[-62,-262],[-30,-296],[4,-268],[52,-292],[70,-254],[116,-262],[112,-222],[148,-200],[126,-170],[122,-120]],hr,{in:()=>{for(const x of[-84,-40,6,50,90])line([[x,-176],[x+10,-214],[x-6,-246]],7,'#8a5530')}});
 shape([[-112,-176],[0,-196],[112,-176],[124,-90],[96,20],[0,50],[-96,20],[-124,-90]],S,{});
 // hair falling over the forehead
 shape([[-116,-150],[-118,-200],[0,-222],[118,-200],[116,-150],[92,-178],[58,-160],[36,-184],[-6,-158],[-34,-184],[-66,-160],[-92,-180]],hr,{w:0});line([[-116,-150],[-92,-180],[-66,-160],[-34,-184],[-6,-158],[36,-184],[58,-160],[92,-178],[116,-150]],7);
 // the beard is half the head
 const x=d*24;shape([[-126,-104],[-108,-70],[-74+x,-62],[-44+x,-66],[0+x,-76],[44+x,-66],[74+x,-62],[108,-70],[126,-104],[132,-30],[112,44+J*.6],[66,84+J],[26,78+J],[0,96+J],[-26,78+J],[-66,84+J],[-112,44+J*.6],[-132,-30]],bd,{sh:1,sx:-20,in:()=>{for(let i=0;i<13;i++){const a=-102+i*17,y=4+36*hsh(i,3);line([[a,y],[a+4,y+24]],6,i&1?'#6b3516':'#b56a35')}}});
 const X=d*26,E={...p.eye,skin:S};eye(X-42,-118,30,28,E,-1);eye(X+42,-118,30,28,E,1);
 for(const k of[-1,1])line([[X+k*16,-160-p.brow*20+p.angry*12],[X+k*44,-168-p.brow*20],[X+k*74,-156-p.brow*20-p.angry*8]],15,hr);
 shape([[X-18+d*8,-84],[X+d*20,-108],[X+20+d*18,-84],[X+14+d*16,-62],[X+d*12,-56],[X-14+d*8,-62]],S,{w:6});
 mouth(X+d*6,-26,p.mw,p.mh+J,p.mc,{teeth:Math.max(16,p.mh*.55)});
 if(p.eye.lid>.2)for(const k of[-1,1])line([[X+k*42-24,-82],[X+k*42,-76],[X+k*42+24,-84]],5,Sd)}
