// Second pass on the four heads: each has its own proportions, eyes, brows, nose and mouth
// almond eye; turns into the round cartoon eye when shocked
function eyeA(x,y,w,h,E,k,o){if(E.open>1.25)return eye(x,y,w*1.02,w*.94,E,k);w*=1.1;h*=1.24;const t=(o.tilt||0),op=E.open*(1-cl(E.lid)*.5);
 if(E.open<.15||E.lid>.95){line([[x-w,y+2],[x,y+h*.55],[x+w,y+2]],9);return}
 const Hh=h*op,P=[[x-k*w,y+t+3],[x-k*w*.45,y-Hh*.92+t*.4],[x+k*w*.25,y-Hh-t*.2],[x+k*w,y-t],[x+k*w*.4,y+Hh*.72],[x-k*w*.4,y+Hh*.78+t*.4]];
 g.save();sm(P);g.fillStyle='#fff';g.fill();g.clip();const r=h*(o.iris||.92),ix=x+E.lx*w*.42,iy=y+E.ly*h*.45-1;ell(ix,iy,r,r,o.rim||'#1a0f0c',0);ell(ix,iy,r*.82,r*.82,E.col||o.col||'#4a2a17',0);ell(ix,iy,r*.42,r*.42,'#0d0808',0);ell(ix-r*.32,iy-r*.36,r*.26,r*.26,'#fff',0);g.fillStyle='rgba(40,20,40,.22)';g.fillRect(x-w*2,y-Hh-20,w*4,20+Hh*.42);g.restore();
 line([P[5],P[4],P[3]].map(([a,b])=>[a,b+1]),4,o.sd);line([P[0],P[1],P[2],P[3]],o.lash||9);line([[x-k*w*.7,y-Hh-9+t*.4],[x+k*w*.2,y-Hh-15-t*.2],[x+k*w*.95,y-t-15]],4,o.sd)}
// brow: thickness w, inner end x0, outer end x1, height of the arch
function browA(X,y,k,p,c,o){const by=y-p.brow*15,a=p.angry*(o.an??14);shape([[X+k*o.x0,by+a+o.w*.45],[X+k*(o.x0+2),by+a-o.w*.55],[X+k*L(o.x0,o.x1,o.pk||.6),by-o.arch-o.w*.5-a*.35],[X+k*o.x1,by+(o.tail||0)-a*.6],[X+k*L(o.x0,o.x1,o.pk||.6),by-o.arch+o.w*.5-a*.35]],c,{w:o.ink??1.5})}
const gleamAt=(x,y,p)=>{if(p.gleam>0){const r=60*Math.sin(p.gleam*Math.PI);at(x,y,()=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i&1?r*.16:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()},p.gleam*1.2)}};
const sweatOf=p=>{if(p.sweat>0)for(let i=0;i<4;i++){const u=(p.sweat*1.6+i*.27)%1,k=i&1?1:-1;at(k*(140+60*u),-210-50*Math.sin(u*3)+70*u*u,()=>shape([[0,-22],[11,2],[0,15],[-11,2]],'#9fdcff',{w:5}),k*.7)}};
const ear=(k,d,x,y,a,b,S,Sd,o)=>{if(k*d<.75){const X=k*(x-Math.max(0,k*d)*10)-d*8;ell(X,y,a,b,S,LW,k*.12);line([[X-k*3,y-b*.55],[X+k*a*.42,y-b*.2],[X+k*a*.2,y+b*.2],[X-k*3,y+b*.42]],6,Sd);if(o)ell(X+k*3,y+b*.86,8,8,'#f4fbff',4)}};

// Ronaldo: high wide cheekbones, hollow cheeks, small square chin, thin arched brows, narrow eyes
rHead=function(p,S,Sd){const d=p.turn,J=p.jaw,C=p.cheek||0,hr='#1d1217',X=d*30;
 ear(-1,d,114,-128,23,42,S,Sd,1);ear(1,d,114,-128,23,42,S,Sd,1);
 shape(halfs([[0,-250],[62,-246],[100,-216],[111,-164],[116+C*.4,-108],[102+C,-46+J*.3],[80+C*.6,14+J*.72],[60+C*.2,52+J],[36,70+J],[0,72+J]],d),S,{sh:1,sx:-20,in:()=>{
  for(const k of[-1,1]){const q=g.createLinearGradient(0,-240,0,-100);q.addColorStop(0,'rgba(29,18,23,.92)');q.addColorStop(1,'rgba(29,18,23,0)');g.fillStyle=q;g.beginPath();g.moveTo(k*140,-270);g.lineTo(k*80+d*6,-270);g.lineTo(k*92+d*6,-196);g.lineTo(k*98+d*6,-104);g.lineTo(k*140,-90);g.fill();
   // the hollow under the cheekbone
   g.fillStyle='rgba(120,50,30,.30)';g.beginPath();g.moveTo(k*122,-92);g.quadraticCurveTo(k*88+d*12,-84,k*64+d*16,-56+J*.2);g.quadraticCurveTo(k*72+d*10,-10+J*.5,k*70+d*8,30+J*.8);g.lineTo(k*122,20+J*.6);g.fill();}
  g.fillStyle='rgba(60,30,30,.13)';g.beginPath();g.ellipse(X*.6,44+J,84,48,0,0,7);g.fill()}});
 line([[X-16,36+J],[X,42+J],[X+16,36+J]],5,Sd);line([[X+1,50+J],[X+2,64+J]],7,Sd);
 // short gelled hair, parted, swept up and across; clean straight hairline
 shape([[-104,-188],[-112,-236],[-104,-280],[-78,-308],[-46,-318],[-20,-338],[20,-344],[58,-338],[92,-314],[110,-276],[112,-232],[104,-188],[95,-222],[84,-234],[40,-238],[-8,-234],[-48,-226],[-60,-238],[-84,-230],[-95,-218]].map(([x,y])=>[x+d*(6+(-y-190)*.12),y]),hr,{in:()=>{line([[-58+d*10,-238],[-54+d*14,-276],[-40+d*18,-310]],6,'#7b5a55');for(const[x,l]of[[-34,62],[-4,76],[28,78],[58,68],[84,46]])line([[x+d*9,-246],[x-2+d*14,-246-l*.6],[x+16+d*18,-246-l]],7,'#5b4350')}});
 for(const k of[-1,1])eyeA(X+k*43,-140,30,17,p.eye,k,{tilt:4,sd:Sd,iris:.95,col:'#4b2a18'});
 for(const k of[-1,1])browA(X,-176,k,p,hr,{x0:17,x1:82,w:13,arch:9,pk:.66,tail:6,an:12});
 {const n=d*32,q=d<=0?1:-1;line([[X-q*13+d*4,-152],[X-q*9+d*8,-128]],5,Sd);line([[X+q*9+d*4,-150],[X+q*8+d*10,-120],[X+q*14+n*.9,-94]],6,Sd);shape([[X-15+n,-96],[X+13+n,-96],[X+25+n,-76],[X+24+n*.9,-64],[X+9+n,-59],[X+n,-54],[X-9+n,-59],[X-24+n*.9,-64],[X-25+n,-76]],S,{w:0});line([[X-22+n,-82],[X-28+n*.9,-70],[X-20+n*.9,-61],[X-9+n,-62],[X+n,-55],[X+9+n,-62],[X+20+n*.9,-61],[X+28+n*.9,-70],[X+22+n,-82]],6.5);ell(X+n-5,-80,7,5,'rgba(255,255,255,.4)',0)}
 for(const k of[-1,1])line([[X+k*32+d*8,-60],[X+k*(Math.max(44,p.mw)+2)+d*6,-42],[X+k*(Math.max(44,p.mw)+8)+d*6,-16+J*.2]],5,Sd);
 mouth(X+d*8,-24+p.my,p.mw,p.mh+J*.94,p.mc,{lines:p.mh>20&&J<20&&p.mc>.3,teeth:J<20?p.mh*.78:40});if(p.mh<5&&!C)line([[X+d*8-20,-4],[X+d*8,0],[X+d*8+20,-4]],5,Sd);
 gleamAt(X+d*8+40,-20,p);sweatOf(p)};

// Messi: short wide face, big soft nose, sleepy close-set eyes, fringe pushed to one side, trimmed ginger beard
mHead=function(p,S,Sd){const d=p.turn,J=p.jaw,hr='#5f3a22',bd='#9a5a34',X=d*27;
 ear(-1,d,121,-100,27,37,S,Sd);ear(1,d,121,-100,27,37,S,Sd);
 shape(halfs([[0,-208],[70,-204],[112,-168],[120,-100],[117,-40],[101,14+J*.6],[64,50+J],[30,64+J],[0,66+J]],d,.06),S,{sh:1,sx:-20,in:()=>{
  const B=[[-140,-118],[-110,-108],[-103,-56],[-86,-18],[-62,-12],[-46,-34],[-22,-46],[0,-40],[22,-46],[46,-34],[62,-12],[86,-18],[103,-56],[110,-108],[140,-118],[150,120+J],[-150,120+J]].map(([x,y])=>[x+(Math.abs(x)<95?X:X*.35),y]);
  shape(B,bd,{w:0,in:()=>{for(let i=0;i<26;i++){const x=-112+i*9,y=-6+Math.max(0,56-Math.abs(x)*.6)*hsh(i,3)+34*hsh(i,7)+J*.7;line([[x+X*.6,y],[x+X*.6-x*.05,y+15]],4.5,i%3?'#794122':'#c68050')}
   g.fillStyle='rgba(243,189,148,.55)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*20,24+J,9,7,0,0,7);g.fill()}}});
  g.fillStyle='rgba(235,110,90,.22)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*78,-58,20,13,0,0,7);g.fill()}}});
 // hair: short sides, long top combed over to the right, falling a little on the forehead
 shape([[-112,-122],[-124,-176],[-120,-224],[-96,-258],[-58,-280],[-14,-292],[34,-296],[80,-286],[114,-262],[134,-226],[138,-196],[128,-158],[116,-122],[110,-156],[102,-180],[74,-166],[44,-162],[8,-168],[-26,-182],[-54,-200],[-70,-186],[-88,-178],[-102,-156]].map(([x,y])=>[x+d*(4+(-y-120)*.07),y]),hr,{sh:1,sx:-14,in:()=>{for(const[a,b,c]of[[[-52,-206],[-20,-250],[40,-268]],[[-46,-200],[4,-228],[72,-246]],[[-24,-188],[30,-204],[98,-222]],[[8,-176],[52,-184],[114,-196]],[[-60,-214],[-50,-250],[-10,-278]]])line([a,b,c].map(([x,y])=>[x+d*9,y]),7,'#8d5f3f');for(const k of[-1,1])line([[k*108+d*8,-190],[k*112+d*6,-150]],5,'#43271a')}});
 for(const k of[-1,1])eyeA(X+k*39,-112,27,17,{...p.eye,lid:p.eye.lid*.8},k,{tilt:-3,sd:Sd,iris:.98,col:'#5a3a20'});
 for(const k of[-1,1])browA(X,-148,k,p,'#5b3721',{x0:15,x1:72,w:14,arch:5,pk:.5,tail:9,an:9});
 if(p.eye.lid>.2)for(const k of[-1,1])line([[X+k*39-20,-88],[X+k*39,-83],[X+k*39+20,-89]],4.5,Sd);
 {const n=d*32,q=d<=0?1:-1;line([[X-q*-10+d*4,-116],[X+q*13+n*.7,-88]],6,Sd);shape([[X-14+n*.9,-92],[X+14+n*.9,-92],[X+32+n,-66],[X+30+n*.95,-50],[X+12+n,-42],[X-12+n,-42],[X-30+n*.95,-50],[X-32+n,-66]],S,{w:0});line([[X-27+n,-76],[X-34+n*.95,-60],[X-25+n*.95,-48],[X-11+n,-50],[X+n,-42],[X+11+n,-50],[X+25+n*.95,-48],[X+34+n*.95,-60],[X+27+n,-76]],7);ell(X+n-8,-70,10,7,'rgba(255,255,255,.45)',0)}
 mouth(X+d*6,-10,p.mw,p.mh+J,p.mc,{teeth:Math.max(16,p.mh*.55)});if(p.mh<5&&J<5)line([[X+d*6-17,7],[X+d*6,12],[X+d*6+17,7]],7,'#c9705f')};

// Yamal: narrow young face, long lashes, straight thick brows, wide nose, full lips, bleached curls over dark roots
yHead=function(p,S,Sd){const d=p.turn,J=p.jaw,X=d*26,dk='#1b1113';
 ear(-1,d,104,-112,23,34,S,Sd,1);ear(1,d,104,-112,23,34,S,Sd,1);
 shape(halfs([[0,-240],[62,-234],[96,-200],[104,-140],[101,-78],[88,-18+J*.4],[62,34+J*.9],[32,58+J],[0,64+J]],d,.06),S,{sh:1,sx:-18,in:()=>{for(const k of[-1,1]){const q=g.createLinearGradient(0,-250,0,-110);q.addColorStop(0,dk);q.addColorStop(.45,'rgba(27,17,19,.75)');q.addColorStop(1,'rgba(27,17,19,0)');g.fillStyle=q;g.beginPath();g.moveTo(k*130,-260);g.lineTo(k*70+d*6,-260);g.lineTo(k*82+d*6,-196);g.lineTo(k*90+d*6,-104);g.lineTo(k*130,-90);g.fill()}
  g.fillStyle=dk;g.beginPath();g.moveTo(-120,-206);g.quadraticCurveTo(d*10,-196,120,-206);g.lineTo(120,-280);g.lineTo(-120,-280);g.fill()}});
 // curls: tight rows, dark at the roots, bleached at the tips
 const cu=[];for(let r=0;r<4;r++){const n=[8,8,7,5][r],w=[86,92,84,62][r];for(let i=0;i<n;i++){const a=i/(n-1);cu.push([L(-w,w,a)+d*(8+r*4)+8*(hsh(i,r)-.5),-224-r*20-Math.sin(a*Math.PI)*(9+r*3)+7*hsh(r,i),21+5*hsh(i,r+4),r,i])}}
 for(const[x,y,z]of cu)ell(x,y,z,z,dk);const cc=['#a87632','#d3a044','#ecc565','#f6d98a'];for(const[x,y,z,r]of cu)ell(x,y,z,z,cc[r],0);
 for(const[x,y,z,r,i]of cu){g.strokeStyle=r?'rgba(120,75,20,.75)':'rgba(50,28,16,.85)';g.lineWidth=5;g.lineCap='round';g.beginPath();for(let q=0;q<=14;q++){const a=q*.62+i,k=z*(.85-q*.045);g.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}g.stroke()}
 for(const k of[-1,1])eyeA(X+k*41,-124,29,19,p.eye,k,{tilt:4,sd:Sd,iris:.98,col:'#2e1a12',lash:11});
 for(const k of[-1,1])browA(X,-162,k,p,dk,{x0:15,x1:76,w:17,arch:3,pk:.55,tail:4,an:7});
 {const n=d*26;line([[X-26+n*.9,-80],[X-34+n*.9,-66],[X-23+n*.9,-56],[X-9+n,-60],[X+n,-53],[X+9+n,-60],[X+23+n*.9,-56],[X+34+n*.9,-66],[X+26+n*.9,-80]],6.5);ell(X+n-6,-76,9,6,'rgba(255,255,255,.35)',0)}
 line([[X-26+d*8,-40],[X-10+d*8,-43]],4,'rgba(30,15,15,.55)');line([[X+26+d*8,-40],[X+10+d*8,-43]],4,'rgba(30,15,15,.55)');
 // lips
 const lx=X+d*8,ly=-16,w=p.mw,h=p.mh+J*.94,c=p.mc,lp='#b5615a';
 if(h<5){shape([[lx-w,ly-c*w*.3],[lx-w*.3,ly-13],[lx,ly-9],[lx+w*.3,ly-13],[lx+w,ly-c*w*.3],[lx+w*.45,ly+19],[lx,ly+24],[lx-w*.45,ly+19]],lp,{w:3});line([[lx-w,ly-c*w*.3],[lx-w*.4,ly+4],[lx,ly+5],[lx+w*.4,ly+4],[lx+w,ly-c*w*.3]],6)}
 else{shape([[lx-w-6,ly-c*w*.44-3],[lx-w*.4,ly-12+c*w*.04],[lx,ly-7+c*w*.12],[lx+w*.4,ly-12+c*w*.04],[lx+w+6,ly-c*w*.44-3],[lx+w*.88,ly+h*.7+4],[lx+w*.44,ly+h+13],[lx,ly+h+c*w*.2+14],[lx-w*.44,ly+h+13],[lx-w*.88,ly+h*.7+4]],lp,{w:0});mouth(lx,ly,w,h,c,{lines:p.mh>20&&J<20&&c>.3,teeth:J<20?p.mh*.75:36})}
 gleamAt(X-30,-8,p)};

// Kane: long face, tall forehead, small deep-set blue eyes, thin nose, long chin that sticks out
kHead=function(p,S,Sd){const d=p.turn,J=p.jaw,X=d*26,hr='#8f6238',bd='#b98350';
 ear(-1,d,102,-116,28,40,S,Sd);ear(1,d,102,-116,28,40,S,Sd);
 shape(halfs([[0,-256],[58,-252],[92,-222],[100,-160],[99,-90],[92,-24+J*.4],[80,40+J*.9],[62,86+J],[38,106+J],[0,110+J]],d,.06),S,{sh:1,sx:-20,in:()=>{
  shape([[-140,-104],[-95,-98],[-88,-30],[-70,8],[-52,10],[-34,-22],[-14,-30],[0,-25],[14,-30],[34,-22],[52,10],[70,8],[88,-30],[95,-98],[140,-104],[150,160+J],[-150,160+J]].map(([x,y])=>[x+(Math.abs(x)<92?X:X*.4),y]),bd,{w:0,in:()=>{for(let i=0;i<22;i++){const x=-92+i*9;line([[x+X*.6,24+46*hsh(i)+J*.6],[x+X*.6,36+46*hsh(i)+J*.6]],4,'#94643a')}}});
  g.fillStyle='rgba(236,100,84,.34)';for(const k of[-1,1]){g.beginPath();g.ellipse(X+k*66,-58,22,14,0,0,7);g.fill()}}});
 line([[X-20,74+J],[X,82+J],[X+20,74+J]],5,'#8d5c32');for(const y of[-214,-200])line([[X-34,y],[X,y-4],[X+34,y]],3.5,'rgba(197,128,92,.55)');
 // hair combed back off a high forehead, parting on one side
 shape([[-97,-164],[-107,-214],[-102,-262],[-74,-292],[-30,-306],[24,-308],[70,-296],[100,-266],[107,-216],[99,-164],[93,-206],[80,-238],[46,-250],[0,-250],[-36,-240],[-54,-252],[-78,-236],[-92,-204]].map(([x,y])=>[x+d*8,y]),hr,{sh:1,sx:-12,in:()=>{line([[-54+d*8,-248],[-46+d*8,-276],[-24+d*8,-302]],5,'#5f3c1f');for(const x of[-26,0,26,52,74])line([[x+d*8,-256],[x+8+d*8,-276],[x+30+d*8,-298]],6,'#bd9160')}});
 for(const k of[-1,1])eyeA(X+k*37,-130,24,14,p.eye,k,{tilt:-2,sd:Sd,iris:1,col:'#3f86b8',rim:'#1c4059',lash:7});
 for(const k of[-1,1])browA(X,-158,k,p,'#7d5430',{x0:14,x1:68,w:12,arch:3,pk:.5,tail:7,an:9,ink:.8});
 {const n=d*30,q=d<=0?1:-1;line([[X+q*7+d*4,-138],[X+q*7+d*10,-104],[X+q*12+n,-82]],5.5,Sd);line([[X-18+n,-74],[X-22+n*.9,-62],[X-14+n,-54],[X+n,-48],[X+14+n,-54],[X+22+n*.9,-62],[X+18+n,-74]],6.5)}
 mouth(X+d*8,-2,p.mw,p.mh+J*.94,p.mc,{teeth:p.mh*.6});if(p.mh<5&&J<5)line([[X+d*8-20,15],[X+d*8,20],[X+d*8+20,15]],6,'#d08a78');
 if(p.tear>0)for(const k of[-1,1])for(let i=0;i<2;i++){const u=(p.tear*1.1+i*.5+(k>0?.25:0))%1;at(X+k*(46+26*u),-106+120*u,()=>shape([[0,-18],[10,3],[0,14],[-10,3]],'#9fdcff',{w:4}),0,.6+.5*u)}};
YM.head=yHead;KN.head=kHead;YM.S='#b87d54';YM.Sd='#74452b';
