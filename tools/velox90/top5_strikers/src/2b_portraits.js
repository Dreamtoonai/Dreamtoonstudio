// Painted portraits for Messi (M), Ronaldo (R), Neymar (J) and Yamal (Y). Hand-placed shapes, proportions measured by eye from reference pictures.
// Same units as 2_faces.js: 1 = half face width, y=0 eye line, y down.
// Kaka (K), Ibrahimovic (I), Henry (h) and Ronaldo Nazario (n); capital H and N stay the simpler heads of the Top 5 video.
Object.assign(H4.ID,{K:{...H4.ID.L,chin:1.8,skin:'#efb890',sh:'#c98a62',hair:'#2a1a12',hh:'#7a563c'},I:{...H4.ID.L,chin:1.95,hs:'slick',skin:'#dfa274',sh:'#a5683c',hair:'#17110e',hh:'#4a3a30'},h:{...H4.ID.H,chin:1.83},n:{...H4.ID.N,chin:1.7}});
H4.alt=(()=>{
const D={
M:{skin:'#e9ab82',mid:'#cf8557',deep:'#96502f',hi:'#ffd9b8',line:'#4a2115',lip:'#c27468',lipd:'#8f463f',iris:'#3a1f12',hair:'#2e1f17',h2:'#4d3628',h3:'#76583f',bc:'#4d3225',
 face:[[1.0,-.8],[1.01,-.3],[1.0,.25],[.965,.75],[.86,1.16],[.62,1.5],[.34,1.7],[.12,1.755]],
 ear:[1.1,.42,.21,.47,.16],eye:[.42,.01,.205,.066,.008],nose:[.27,.63],mouth:[.38,1.03],
 brow:[[.13,-.07],[.19,-.17],[.42,-.235],[.66,-.24],[.88,-.09],[.68,-.145],[.42,-.12],[.2,-.045]]},
R:{skin:'#e2a673',mid:'#c17c48',deep:'#7a4220',hi:'#fbcf9f',line:'#3a1a0d',lip:'#b9665a',lipd:'#833a33',iris:'#4a2a14',hair:'#0f0d12',h2:'#2c2a33',h3:'#6a6876',bc:'#15100f',
 face:[[.98,-.8],[1.0,-.3],[.99,.2],[.96,.65],[.92,1.0],[.8,1.27],[.53,1.58],[.27,1.75],[.09,1.78]],
 ear:[1.1,.26,.17,.4,.17],eye:[.43,.01,.22,.084,.022],nose:[.235,.61],mouth:[.395,1.03],
 brow:[[.15,-.085],[.17,-.15],[.42,-.245],[.69,-.33],[.96,-.1],[.71,-.24],[.42,-.155],[.21,-.075]]},
J:{skin:'#d89f70',mid:'#b57443',deep:'#71401f',hi:'#f6cb9b',line:'#3a1a0d',lip:'#bb6c62',lipd:'#84403a',iris:'#54602c',ir2:'#93a04e',hair:'#15100f',h2:'#3a2a20',h3:'#e0b468',bc:'#15100f',HL:-.98,ul:.095,ll:.15,gaunt:.3,joyw:1.38,
 face:[[.93,-.8],[.95,-.3],[.94,.2],[.9,.62],[.83,.98],[.68,1.32],[.44,1.62],[.22,1.79],[.08,1.82]],
 ear:[1.06,.27,.2,.42,.24],eye:[.42,.03,.2,.07,-.004],nose:[.285,.66],mouth:[.41,1.07],
 brow:[[.13,-.09],[.16,-.17],[.4,-.27],[.66,-.33],[.93,-.13],[.7,-.235],[.42,-.165],[.2,-.075]]},
Y:{skin:'#b97f55',mid:'#935a35',deep:'#5a321d',hi:'#e0ab7e',line:'#2c140b',lip:'#b06c62',lipd:'#74382f',iris:'#24120a',ir2:'#4d2c18',hair:'#17100d',h2:'#5d4024',h3:'#d9a85c',bc:'#120c0a',HL:-.8,ul:.1,ll:.165,gaunt:0,joyw:1.32,
 face:[[.93,-.8],[.96,-.3],[.95,.2],[.92,.6],[.85,.95],[.7,1.25],[.46,1.5],[.22,1.64],[.08,1.67]],
 ear:[1.07,.24,.21,.4,.28],eye:[.44,.02,.225,.098,.026],nose:[.3,.6],mouth:[.4,1.0],
 brow:[[.12,-.09],[.14,-.2],[.4,-.3],[.68,-.345],[.97,-.14],[.7,-.215],[.42,-.165],[.2,-.07]]},
K:{skin:'#efb890',mid:'#d08c60',deep:'#96573a',hi:'#ffdcbd',line:'#4a2115',lip:'#c87870',lipd:'#93473f',iris:'#3a2214',ir2:'#7a4c2a',hair:'#2a1a12',h2:'#4d3323',h3:'#7a563c',bc:'#2a1a12',HL:-.84,gaunt:0,joyw:1.3,
 face:[[.93,-.8],[.95,-.3],[.94,.2],[.9,.62],[.83,1.0],[.7,1.32],[.46,1.6],[.24,1.76],[.09,1.8]],
 ear:[1.06,.25,.19,.42,.18],eye:[.43,.02,.21,.08,.006],nose:[.23,.63],mouth:[.37,1.06],
 brow:[[.15,-.1],[.18,-.17],[.42,-.24],[.67,-.27],[.92,-.11],[.7,-.19],[.42,-.16],[.2,-.09]]},
I:{skin:'#dfa274',mid:'#b8743f',deep:'#75421f',hi:'#f8cd9f',line:'#3a1a0d',lip:'#b5685c',lipd:'#803c34',iris:'#2e1a0e',ir2:'#5d3a1e',hair:'#17110e',h2:'#3a2c24',h3:'#6b5445',bc:'#17110e',HL:-1.0,gaunt:.5,joyw:1.25,
 face:[[.9,-.8],[.92,-.3],[.92,.2],[.89,.65],[.85,1.05],[.74,1.42],[.5,1.74],[.27,1.92],[.1,1.95]],
 ear:[1.03,.27,.18,.42,.18],eye:[.4,.02,.19,.07,.004],nose:[.3,.76],mouth:[.38,1.2],
 brow:[[.12,-.05],[.15,-.15],[.4,-.23],[.66,-.27],[.9,-.08],[.7,-.17],[.42,-.12],[.2,-.02]]},
h:{skin:'#8f5b3e',mid:'#6d4029',deep:'#3e2012',hi:'#c48f69',line:'#200d07',lip:'#a8655a',lipd:'#64312a',iris:'#1e0f08',ir2:'#43260f',hair:'#5d3826',h2:'#2a1610',h3:'#7d543c',bc:'#140b08',HL:-.95,ul:.09,ll:.15,bald:1,joyw:1.3,
 face:[[.93,-.8],[.95,-.3],[.94,.2],[.9,.62],[.83,1.0],[.7,1.34],[.46,1.64],[.24,1.8],[.09,1.83]],
 ear:[1.06,.27,.18,.4,.18],eye:[.42,.03,.21,.075,.01],nose:[.3,.68],mouth:[.39,1.1],
 brow:[[.14,-.09],[.17,-.17],[.42,-.25],[.68,-.29],[.92,-.11],[.7,-.2],[.42,-.17],[.2,-.08]]},
n:{skin:'#c58c5f',mid:'#a0653c',deep:'#613619',hi:'#ecbd8e',line:'#301509',lip:'#b36c60',lipd:'#7a3a32',iris:'#24130a',ir2:'#4d2f18',hair:'#9a6641',h2:'#3a2115',h3:'#d29f72',bc:'#140d0a',HL:-.92,ul:.085,ll:.15,bald:1,tuft:1,gap:1,joyw:1.42,
 face:[[.98,-.8],[1.02,-.3],[1.04,.2],[1.04,.65],[.98,1.02],[.84,1.32],[.56,1.55],[.3,1.67],[.1,1.7]],
 ear:[1.13,.27,.18,.4,.18],eye:[.45,.05,.2,.075,.012],nose:[.33,.62],mouth:[.42,1.04],
 brow:[[.16,-.1],[.18,-.17],[.42,-.25],[.68,-.27],[.92,-.09],[.7,-.19],[.42,-.175],[.21,-.09]]}};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
return Object.fromEntries(['M','R','J','Y','K','I','h','n'].map(id=>[id,(_,yaw,mood,N)=>{
 const I=D[id],M=id=='M',J=id=='J',Yy=id=='Y',RR=id=='R',KK=id=='K',ZL=id=='I',HH=id=='h',NN=id=='n',BL=I.bald,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),U=N*.24,sn=Math.sin(yaw),cs=Math.cos(yaw),as=Math.abs(sn),side=sn>=0?-1:1,joy=mood==1,fear=mood==3||mood==4||mood==7,gz=mood==4?.55:mood==7?-.55:mood==5?-.5:mood==6?.6:0; // 3 scared, 4 scared looking down, 5 looks up, 6 looks down
 let seed=id.charCodeAt(0)*91;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 c.translate(N/2,N*.5);c.scale(U,U);c.lineJoin=c.lineCap='round';
 const jy=y=>fear&&y>.95?.2*Math.min(1,(y-.95)/.4):joy&&y>.95?.09*Math.min(1,(y-.95)/.4):0;
 const f=(x,y,d=0)=>{const z=Math.sqrt(Math.max(.05,1.12-x*x))*.95+d;return[x*cs+z*sn*.8,y+jy(y)]};
 const s=(x,y)=>{const k=Math.max(0,Math.min(1,(y+.3)/1.7));return[x*(1-.05*as)+sn*.5*k,y+jy(y)]};
 const h=(x,y)=>[x*(1-.04*as)-sn*.2*Math.max(0,-y-.7),y],hl=(x,y)=>[f(x,y)[0]*.95,y];
 const sm=(P,close=true)=>{const n=P.length,q=i=>close?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];c.beginPath();c.moveTo(...P[0]);for(let i=0;i<(close?n:n-1);i++){const a=q(i-1),b=q(i),d=q(i+1),e=q(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}if(close)c.closePath()};
 const fill=(x,a=1)=>{c.globalAlpha=a;c.fillStyle=x;c.fill();c.globalAlpha=1},st=(x,w,a=1)=>{c.globalAlpha=a;c.strokeStyle=x;c.lineWidth=w;c.stroke();c.globalAlpha=1};
 const soft=(px,fn)=>{c.save();c.filter=`blur(${px*U}px)`;fn();c.restore()};
 const ell=(p,w,hh,r=0)=>{c.beginPath();c.ellipse(p[0],p[1],w,hh,r,0,7)};
 const cur=(a,m,b,col,w,al=1)=>{c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);st(col,w,al)};
 const two=fn=>{fn(-1);fn(1)};
 const OUT='#170f12',W=.075;
 // ---- ears
 const ear=k=>{const[ex,ey,ew,eh,rot]=I.ear,x=k*ex*cs-sn*.12,w=ew*(.8+.3*as),P=[[-.35,-.9],[.45,-1],[1,-.62],[.92,.05],[.5,.62],[.12,1],[-.45,.85],[-.6,0]].map(([a,b])=>{const u=a*w,v=b*eh;return[x+k*(u*Math.cos(rot)-v*Math.sin(rot)*.6),ey+v]});
  sm(P);st(OUT,W*1.5);const G=c.createLinearGradient(x-k*w,0,x+k*w,0);G.addColorStop(0,I.mid);G.addColorStop(.6,I.skin);G.addColorStop(1,I.hi);fill(G);c.save();sm(P);c.clip();
  soft(.03,()=>{sm([[-.1,-.55],[.5,-.6],[.6,-.1],[.25,.35],[-.25,.4],[-.4,0]].map(([a,b])=>[x+k*a*w-k*b*eh*rot*.6,ey+b*eh]));fill(I.deep,.85)});
  sm([[-.2,-.7],[.45,-.78],[.72,-.4],[.6,.1],[.3,.42]].map(([a,b])=>[x+k*a*w-k*b*eh*rot*.6,ey+b*eh]),false);st(I.mid,.035);
  sm([[-.35,-.1],[.05,-.2],[.3,.05],[.05,.4]].map(([a,b])=>[x+k*a*w-k*b*eh*rot*.6,ey+b*eh]),false);st(I.skin,.06);c.restore();
  if(J){const p=[x-k*eh*rot*.45,ey+eh*.82];ell(p,.07,.07);fill(OUT);ell(p,.05,.05);fill('#dff4ff');ell([p[0]-.015,p[1]-.015],.02,.02);fill('#fff')}};
 if(as>.12){ell([-sn*.4,-.4],1.02,1.14);st(OUT,W*1.5);fill(I.hair);if(!M){c.save();c.clip();soft(.14,()=>{c.beginPath();c.rect(-2.5,-.35,5,2);fill(I.mid)});c.restore()}}
 if(as<.45)ear(-side);if(as<.2)ear(side);
 // ---- hair silhouette, outlined before the skin is painted
 const HL=I.HL??(M?-.97:-.87),TOP=J?[h(-.97,-.7),h(-.98,-1.05),h(-.88,-1.32),h(-.68,-1.5),h(-.56,-1.72),h(-.3,-1.9),h(.05,-1.95),h(.38,-1.87),h(.6,-1.68),h(.7,-1.48),h(.88,-1.3),h(.98,-1.05),h(.97,-.7),hl(.86,-.78),hl(.77,-1.02),hl(.5,HL-.05),hl(.2,HL+.01),hl(-.2,HL+.01),hl(-.5,HL-.05),hl(-.77,-1.02),hl(-.86,-.78)]
  :BL?[h(-.96,-.7),h(-.97,-1.05),h(-.86,-1.36),h(-.6,-1.57),h(-.3,-1.66),h(0,-1.68),h(.3,-1.66),h(.6,-1.57),h(.86,-1.36),h(.97,-1.05),h(.96,-.7),hl(.8,-.7),hl(.4,-.72),hl(0,-.72),hl(-.4,-.72),hl(-.8,-.7)]
  :KK?[h(-.99,-.45),h(-1.07,-.9),h(-1.02,-1.32),h(-.8,-1.62),h(-.4,-1.8),h(.05,-1.85),h(.5,-1.76),h(.85,-1.55),h(1.05,-1.2),h(1.07,-.8),h(.99,-.45),hl(.9,-.5),hl(.8,-.88),hl(.55,-1.0),hl(.2,-.94),hl(-.15,-.84),hl(-.45,-.72),hl(-.72,-.66),hl(-.88,-.5)]
  :ZL?[h(-.94,-.6),h(-.97,-1.0),h(-.88,-1.35),h(-.62,-1.58),h(-.3,-1.68),h(0,-1.7),h(.3,-1.68),h(.62,-1.58),h(.88,-1.35),h(.97,-1.0),h(.94,-.6),hl(.86,-.62),hl(.76,-.92),hl(.45,-1.04),hl(0,-.98),hl(-.45,-1.04),hl(-.76,-.92),hl(-.86,-.62)]
  :Yy?[h(-1.0,-.62),h(-1.09,-.95),h(-1.08,-1.32),h(-.86,-1.64),h(-.45,-1.82),h(.0,-1.87),h(.45,-1.82),h(.86,-1.64),h(1.08,-1.32),h(1.09,-.95),h(1.0,-.62),hl(.87,-.66),hl(.74,HL-.03),hl(.4,HL+.03),hl(0,HL),hl(-.4,HL+.03),hl(-.74,HL-.03),hl(-.87,-.66)]:M?[h(-1.02,-.7),h(-1.0,-1.12),h(-.8,-1.42),h(-.45,-1.62),h(.0,-1.72),h(.45,-1.7),h(.8,-1.48),h(1.0,-1.12),h(1.02,-.7),hl(.9,-.78),hl(.76,-1.1),hl(.48,-1.0),hl(.2,HL-.0),hl(-.1,HL),hl(-.4,-.97),hl(-.74,-1.12),hl(-.9,-.78)]
  :[h(-1.02,-.72),h(-1.06,-1.08),h(-1.0,-1.42),h(-.78,-1.68),h(-.4,-1.83),h(.05,-1.83),h(.45,-1.72),h(.78,-1.5),h(.98,-1.15),h(1.01,-.72),hl(.88,-.76),hl(.79,HL-.03),hl(.55,HL-.06),hl(.2,HL-.03),hl(-.2,HL-.0),hl(-.55,HL),hl(-.79,HL-.02),hl(-.88,-.76)];
 const CL=[];if(Yy)for(let i=0;i<17;i++){const a=Math.PI*(1.04-i/16*1.08),q=h(Math.cos(a)*1.02,-1.02-Math.sin(a)*.8);CL.push([q,.13+.05*rn()])}if(ZL)CL.push([[-sn*.5+.02,-1.78],.24])
 const SD=k=>[s(k*.9,-1.3),s(k*1.05,-1.0),s(k*(M?1.09:1.06),-.55),s(k*(M?1.07:1.02),-.05),s(k*1.0,M?.3:.05),s(k*.8,-.2),s(k*.7,-1)];
 const TF=[];if(J)for(let i=0;i<8;i++){const x=-.56+i*.16,y=-1.9+.75*Math.abs(x)**2.2;TF.push([h(x-.12,y+.24),h(x+.06,Math.max(-2.0,y-.12-.07*rn())),h(x+.13,y+.24)])}
 if(M||RR)for(let i=0;i<12;i++){const u=-1+i/5.5;if(M){const x=u*.86,y=-1.67+.55*u*u*Math.abs(u);TF.push([h(x-.12,y+.16),h(x+.07,y-.07-.08*rn()),h(x+.13,y+.16)])}else if(i<11){const x=-.9+i*.145,y=-1.79+.42*Math.abs(x+.18)**2.2;TF.push([h(x+.13,y+.2),h(x-.07,y-.09-.09*rn()),h(x-.11,y+.2)])}}
 for(const p of[0,1]){two(k=>{sm(SD(k));p?fill(I.hair):st(OUT,W*1.5);if(p&&M){c.save();c.clip();for(let i=0;i<150;i++){const x=k*(.86+.26*rn()),y=-1.3+rn()*1.6,a=s(x,y);cur(a,[a[0],a[1]+.05],[a[0]+k*.01,a[1]+.1],rn()<.3?'#8c7a6c':rn()<.5?I.h2:'#1d120c',.016,.8)}c.restore()}});sm(TOP);p?fill(I.hair):st(OUT,W*1.5);for(const[q,r]of CL){ell(q,r,r);p?fill(I.hair):st(OUT,W*1.4)}for(const t of TF){c.beginPath();c.moveTo(...t[0]);c.quadraticCurveTo(t[1][0]+(M?-.09:.09),t[1][1]+.06,...t[1]);c.lineTo(...t[2]);p?fill(I.hair):st(OUT,W*1.4)}}
 // ---- skin
 const F=[...I.face.map(p=>s(...p)),...I.face.slice().reverse().map(p=>s(-p[0],p[1])),s(-.75,-1.2),s(0,-1.32),s(.75,-1.2)];
 c.save();c.beginPath();c.rect(-3,M?.2:.0,6,3);c.clip();sm(F);st(OUT,W*1.6);c.restore();sm(F);fill(I.skin);c.save();sm(F);c.clip();
 soft(.13,()=>{two(k=>{sm([s(k*1.25,-1),s(k*1.25,1.9),s(k*.5,1.95),s(k*.74,1.25),s(k*.82,.7),s(k*.88,.1),s(k*.86,-.7)]);fill(I.mid,k>0?.95:.6)});
  sm([s(1.25,-.3),s(1.25,1.9),s(.55,1.9),s(.86,1.1),s(.95,.4)]);fill(I.deep,.55);
  sm([s(-.7,1.55),s(0,1.72),s(.7,1.55),s(.5,2),s(-.5,2)]);fill(I.deep,.55);
  sm([f(-.62,-.78),f(0,-.86),f(.5,-.78),f(.45,-.45),f(0,-.38),f(-.5,-.45)]);fill(I.hi,.6)});
 // cheekbones and hollows
 soft(.09,()=>{two(k=>{sm(M?[f(k*.88,.42),f(k*.62,.62),f(k*.56,.9),f(k*.72,1.05),f(k*.88,.8)]:[f(k*.94,.38),f(k*.66,.62),f(k*.54,.95),f(k*.62,1.28),f(k*.78,1.05),f(k*.88,.7)]);fill(M||Yy||KK||NN?I.mid:I.deep,M||Yy||KK||NN?.5:J||HH?.26:ZL?.4:k>0?.5:.38);
  ell(f(k*.62,.36),.24*cs+.02,.12,k*-.35);fill(I.hi,k<0?.85:.5)})});
 if(RR)soft(.05,()=>{two(k=>{ell(f(k*.7,1.38),.1,.09);fill(I.hi,.3)});ell(f(0,1.62),.17,.1);fill(I.hi,.6)});
 // eye sockets, sides of the nose bridge
 soft(.055,()=>{two(k=>{sm([f(k*.1,-.1),f(k*.3,-.15),f(k*.62,-.14),f(k*.78,.0),f(k*.6,.1),f(k*.3,.12),f(k*.13,.16)]);fill(I.deep,M?.62:.6);
   sm([f(k*.16,.2),f(k*.4,.2),f(k*.62,.15),f(k*.5,.27),f(k*.3,.29)]);fill(I.mid,.7)})});
 soft(.035,()=>{const n=I.nose[0],y=I.nose[1];
  two(k=>{sm([f(k*.1,-.12,.03),f(k*.13,.15,.14),f(k*.15,y-.24,.2),f(k*(n+.02),y-.12,.1),f(k*(n+.07),y+.06,.03),f(k*(n-.06),y-.0,.1),f(k*.085,y-.2,.26),f(k*.065,.1,.2)]);fill(k>0?I.deep:I.mid,k>0?.6:.75)});
  sm([f(-n*.8,y+.05,.1),f(0,y+.1,.2),f(n*.8,y+.05,.1),f(n*.6,y+.2),f(-n*.6,y+.2)]);fill(I.deep,.5);
  sm([f(-.045,-.08,.08),f(.035,-.08,.08),f(.05,y-.25,.3),f(-.06,y-.25,.3)]);fill(I.hi,.95);ell(f(-.015,y-.11,.34),M?.095:.1,M?.075:.08);fill(I.hi,.9);
  two(k=>{ell(f(k*(n-.04),y-.06,.12),.045,.05);fill(I.hi,.45)})});
 // folds from the nose to the mouth
 soft(.018,()=>two(k=>{sm([f(k*(I.nose[0]+.05),I.nose[1]-.06),f(k*(I.nose[0]+.17+(joy?.08:0)),I.nose[1]+.14),f(k*(I.mouth[0]+.13+(joy?.1:0)),I.mouth[1]-.05)],false);st(I.deep,.05,joy?.85:M?.4:.6)}));
 // ---- beard
 const lipz=(x,y)=>{const mw=I.mouth[0]*(joy?1.25:1);return Math.abs(x)<mw&&y>I.mouth[1]-.1*(1-(x/mw)**2)-.02&&y<I.mouth[1]+(joy?.38:.13)*(1-(x/mw)**2)+.02};
 const dens=(x,y)=>{const ax=Math.abs(x),n=I.nose[1];
  const jaw=Math.max(ss(-.04,.2,y-(1.24-.92*ss(.45,1,ax)))*.72,ss(.86,.95,ax)*ss(.2,.4,y)*.8),mou=ss(n+.08,n+.17,y)*(1-ss(.93,1.03,y))*(1-ss(.36,.5,ax))*(ax<.05?.7:1),side=ss(.36,.42,ax)*(1-ss(.5,.64,ax))*ss(.82,.95,y),chin=ss(1.27,1.4,y)*(1-ss(.42,.68,ax)),soul=(1-ss(.08,.2,ax))*ss(1.12,1.18,y)*(1-ss(1.36,1.45,y));
  if(Yy||KK||NN)return Yy?mou*.3:NN?jaw*.35:0;if(HH)return Math.max(mou*.75,side*.9,chin*1.1,soul);if(ZL)return Math.max(jaw*.2,mou*1.1,side*1.0,chin*1.4,soul);if(J)return Math.max(jaw*.28,mou*.8,side*.7,chin*.85,soul*.8);const patch=.55*Math.max(0,1-((ax-.27)/.13)**2)*Math.max(0,1-((y-1.24)/.12)**2);return Math.max(0,Math.max(jaw,mou,side,chin,soul*.9)-patch)};
 if(M){soft(.05,()=>{for(let y=.35;y<1.95;y+=.06)for(let x=-1.02;x<=1.02;x+=.06){const d=dens(x,y);if(d<.05||lipz(x,y))continue;ell(f(x,y),.05,.05);fill('#5d3623',d*.66)}});
  for(let i=0;i<(N>400?3800:1500);i++){const x=(rn()*2-1)*1.0,y=.3+rn()*1.6,d=dens(x,y);if(rn()>d||lipz(x,y))continue;const l=.05+rn()*.045,a=f(x,y),b=f(x+x*.02+(y<.98?Math.sign(x)*.035:0),y+l),r=rn();cur(a,[(a[0]+b[0])/2+.01,(a[1]+b[1])/2],b,r<.2?'#b98055':r<.42?'#7d4a2e':'#38200f',N>400?.013:.02,.75)}}
 else{soft(.07,()=>{for(let y=.68;y<1.95;y+=.08)for(let x=-1;x<=1;x+=.08){const d=dens(x,y);if(d<.05||lipz(x,y))continue;ell(f(x,y),.06,.06);fill(J?'#33211a':HH?'#1c0f0a':ZL?'#241811':'#3b2a22',d*(J||ZL?.55:HH?.6:Yy?.4:.22))}});
  if(J||Yy||HH||ZL)for(let i=0;i<(N>400?(!Yy?2300:500):(!Yy?900:200));i++){const x=(rn()*2-1)*.95,y=.6+rn()*1.25,d=dens(x,y);if(rn()>d||lipz(x,y))continue;const a=f(x,y),b=f(x*1.02+(y<.98?Math.sign(x)*.03:0),y+.05+rn()*.03);cur(a,[(a[0]+b[0])/2+.01,(a[1]+b[1])/2],b,rn()<.25?'#6a4630':'#1d120e',N>400?.012:.018,.65)}
  if(RR)for(let i=0;i<380;i++){const x=(rn()*2-1),y=.6+rn()*1.3;if(rn()>dens(x,y)||lipz(x,y))continue;ell(f(x,y),.007,.007);fill('#2a1a14',.28)}
  if(RR){soft(.012,()=>{sm([f(-.01,1.64),f(.012,1.72),f(-.005,1.8)],false);st(I.deep,.045,.7)});ell(f(.36,.66),.017,.017);fill('#5a2c18',.8)}}
 // forehead lines
 soft(.012,()=>{if(M&&!joy){two(k=>{sm([f(k*.05,-.42),f(k*.035,-.28),f(k*.09,-.14)],false);st(I.deep,.032,.75)})}for(const y of M?[-.62,-.5]:Yy||KK?[]:[-.6]){sm([f(-.5,y+.03),f(-.2,y),f(.15,y+.015),f(.45,y)],false);st(I.mid,.022,joy?.7:.4)}});
 c.restore();
 // ---- nostrils, wings
 {const[n,y]=I.nose;two(k=>{sm([f(k*(n-.03),y-.16,.1),f(k*(n+.03),y-.06,.08),f(k*(n+.0),y+.045,.08),f(k*n*.72,y+.04,.13)],false);st(I.line,.024,.85);sm([f(k*n*.24,y+.045,.22),f(k*n*.45,y-.0,.18),f(k*n*.8,y+.015,.14),f(k*n*.6,y+.055,.16)]);fill('#2a0f0a',.95)});
  sm([f(-n*.25,y+.055,.22),f(0,y+.095,.28),f(n*.25,y+.055,.22)],false);st(I.line,.022,.7);
  if(as>.3){const k=Math.sign(sn);sm([f(k*.09,-.08,.03),f(k*.07,.2,.22),f(k*.09,y-.1,.38)],false);st(I.line,.022,.8)}}
 // ---- eyes
 const[ex,ey,ew,eh0,tilt]=I.eye,eh=eh0*(joy?.68:fear?(M?2.9:2.3):gz?1.25:1);
 two(k=>{const E=(a,b)=>f(k*(ex+a*ew),ey+b*eh-a*tilt),lid=[E(-1.02,.45),E(-.6,-.5),E(-.05,-.95),E(.55,-.7),E(1.05,.2)],low=[E(.6,.72),E(0,.95),E(-.6,.8)];
  sm([...lid,...low]);fill('#efe4da');c.save();c.clip();const p=E(sn*.25,-.12+gz),r=fear?.062:.092;
  ell(p,r*(.6+.4*cs),r);fill(I.iris);c.beginPath();c.ellipse(p[0],p[1]+r*.3,r*.7,r*.5,0,0,7);fill(I.ir2||(M?'#6e4128':'#8a5528'),.7);ell(p,r*.5,r*.52);fill('#060304');
  if(!fear)soft(.02,()=>{sm([E(-1.1,-1.5),E(1.1,-1.5),E(1.1,-.35),E(0,-.55),E(-1.1,-.2)]);fill('#1c0c08',.65)});c.restore();
  ell([p[0]-.033,p[1]-.028],.02,.02);fill('#fff');
  sm(lid,false);st('#160a08',M?.04:.048);cur(E(.8,-.25),E(1.05,.0),E(1.2,.3),'#160a08',.03);sm(low,false);st(I.line,.016,.7);
  sm([E(-.95,-.45),E(-.4,-1.35),E(.25,-1.65),E(.85,-1.15),E(1.25,-.1)],false);st(I.line,.022,.85);
  sm([E(-.8,1.5),E(-.1,2.1),E(.75,1.55)],false);st(I.deep,.02,.55);if(joy||M){for(const q of[0,.7]){cur(E(1.2,.2+q),E(1.4,.1+q*1.6),E(1.58,.1+q*2.4),I.deep,.016,.5)}}
  // brows, hair by hair
  const lift=fear?-.17:joy?-.05:mood==2?.0:.012,B=I.brow.map(([x,y])=>{const inn=1-Math.min(1,(x-.12)/.45);return[x,y+lift+(mood==2?-.09*inn:fear?-.1*inn+.03:0)]}),top=B.slice(0,5),bot=[B[0],B[7],B[6],B[5],B[4]],at=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]||i==L.length-1){const u=(x-L[i-1][0])/(L[i][0]-L[i-1][0]||1);return L[i-1][1]+(L[i][1]-L[i-1][1])*Math.max(0,Math.min(1,u))}};
  soft(M?.018:.008,()=>{sm(B.map(q=>f(k*q[0],q[1])));fill(I.bc,M?.8:.97)});
  for(let i=0;i<(M?130:120);i++){const x=.13+rn()*.72,a=at(top,x),b=at(bot,x),v=b+(a-b)*rn(),P=f(k*x,v+.02),Q=f(k*(x+.055+.02*rn()),v-.035+(x>.6?.05:0));cur(P,[(P[0]+Q[0])/2,P[1]-.03],Q,M?(rn()<.4?'#7d573f':'#3a251a'):(rn()<.25?'#4a3f3c':'#0c0808'),.015,.8)}});
 // ---- mouth
 {const[mw,my]=I.mouth,g0=y=>y-jy(y),m=(x,y)=>f(x,y);
 if(fear){const w=mw*.86,o=.4,q=[m(-w,my+.1),m(-w*.7,my-.07),m(0,my-.1),m(w*.7,my-.07),m(w,my+.1),m(w*.8,my+o*.55),m(0,my+o*.72),m(-w*.8,my+o*.55)];sm(q.map(p=>[p[0],p[1]]));st(I.lip,.11);st(I.lipd,.02,.7);fill('#2c0709');c.save();sm(q);c.clip();ell(m(0,my+o*.78),w*.62,.13);fill('#b8505a');sm([m(-w,my-.2),m(w,my-.2),m(w*.9,my+.02),m(0,my+.035),m(-w*.9,my+.02)]);fill('#fbf7ef');c.restore();sm(q);st(I.line,.022)}
 else if(joy){const w=mw*(I.joyw||1.3),o=M?.27:.31,up=[m(-w,my-.1),m(-w*.5,my-.035),m(0,my-.015),m(w*.5,my-.035),m(w,my-.1)],dn=[m(w*.74,my+o*.5),m(w*.35,my+o*.86),m(0,my+o*.95),m(-w*.35,my+o*.86),m(-w*.74,my+o*.5)];
  sm([m(-w*1.03,my-.1),m(-w*.45,my-.1),m(-.05,my-.1),m(0,my-.085),m(.05,my-.1),m(w*.45,my-.1),m(w*1.03,my-.1),...dn.map(p=>[p[0]*1.0,p[1]+.075])]);fill(I.lip);st(I.lipd,.02,.8);
  sm([...up,...dn]);fill('#2c0709');c.save();c.clip();ell(m(0,my+o*1.0),w*.5,o*.3);fill('#b8505a');
  sm([m(-w*1.02,my-.16),m(0,my-.12),m(w*1.02,my-.16),m(w*.82,my+o*.22),m(w*.4,my+o*.5),m(0,my+o*.56),m(-w*.4,my+o*.5),m(-w*.82,my+o*.22)]);fill('#fbf7ef');
  for(let i=-4;i<=4;i++){const a=m(i*w*.17,my-.1),b=m(i*w*.165,my+o*.5);cur(a,[a[0],a[1]+.1],b,'#a79a92',.01,.6)}if(I.gap){const a=m(0,my-.1),b=m(0,my+o*.52);cur(a,[a[0],a[1]+.1],b,'#2c0709',.045)}soft(.03,()=>{two(k=>{ell(m(k*w,my),.12,.2);fill('#2c0709',.7)});c.beginPath();c.rect(-2,my-.17,4,.11);fill('#2c0709',.4)});c.restore();sm([...up,...dn]);st(I.line,.02)}
 else{const d=mood==2?.045:M?.014:-.004,dy=M?0:.0,op=M?0:.0;const L=[m(-mw,my+d),m(-mw*.5,my-.005),m(-.05,my-.012),m(0,my+.006),m(.05,my-.012),m(mw*.5,my-.005),m(mw,my+d)];
  const ul=I.ul||.075,ll=I.ll||(M?.115:.125);
  sm([m(-mw,my+d),m(-mw*.5,my-ul*.75),m(-.075,my-ul*1.18),m(0,my-ul*.88),m(.075,my-ul*1.18),m(mw*.5,my-ul*.75),m(mw,my+d),m(mw*.5,my),m(0,my+.01),m(-mw*.5,my)]);fill(I.lip);fill(I.lipd,.45);
  sm([m(-mw*.96,my+d),m(-mw*.5,my+.0),m(0,my+.008),m(mw*.5,my+.0),m(mw*.96,my+d),m(mw*.6,my+ll*.75),m(0,my+ll),m(-mw*.6,my+ll*.75)]);fill(I.lip);
  soft(.018,()=>{ell(m(-.04,my+ll*.52),mw*.45,.022);fill('#f0b9a8',.75)});sm(L,false);st('#3a120f',.034);two(k=>{ell(m(k*mw,my+d),.022,.022);fill(I.line,.7)});
  if(!M)soft(.03,()=>{ell(m(0,my+ll+.075),mw*.55,.035);fill(I.deep,.7)})}}
 // ---- hair: no line where it meets the skin, only strands
 const cap=(P,fn)=>{c.save();sm(P);c.clip();fn();c.restore()};
 c.save();sm(F);c.clip();soft(.05,()=>{sm([hl(-.88,-.8),hl(-.6,HL-.02),hl(0,HL),hl(.6,HL-.02),hl(.88,-.8),hl(.7,HL+.13),hl(0,HL+.13),hl(-.7,HL+.13)]);fill(I.deep,.4)});
 if(!BL)soft(M?.03:.07,()=>two(k=>{sm(M?[s(k*1.2,-1.3),f(k*.74,-1.15),f(k*.83,-.78),f(k*.87,-.3),f(k*.925,.12),f(k*.93,.5),s(k*1.2,.5)]:[s(k*1.2,-1.2),f(k*.76,-1.0),f(k*.83,-.72),f(k*.91,-.42),f(k*.97,-.02),s(k*1.2,.0)]);fill(I.hair,M?.92:.85)}));
 if(!BL)for(const k of[-1,1])for(let i=0;i<(N>400?420:160);i++){const y=-1.15+rn()*(M?1.6:1.0),u=(y+1.15)/1.6,v=rn(),e0=f(k*(.78+.15*u),y),e1=s(k*1.03,y),a=[e0[0]+(e1[0]-e0[0])*v,y],b=[a[0]+k*.015,y+.075],q=rn();cur(a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b,M?(q<.16?'#9c8878':q<.45?I.h3:q<.7?I.h2:'#1d120c'):(q<.3?I.h2:I.hair),.014,M?.8:.5*(1-u*.8))}c.restore();
 if(M){const P=TOP;sm(P);fill(I.hair);
  cap(P,()=>{soft(.09,()=>{sm([h(-.75,-1.3),h(-.3,-1.55),h(.3,-1.6),h(.25,-1.25),h(-.4,-1.1)]);fill(I.h3,.6);sm([h(.5,-1.7),h(1.1,-1.3),h(1.1,-.6),h(.8,-.9)]);fill('#150d09',.6)})});
  two(k=>{if(as>.2&&k!=side)return;for(let i=0;i<70+as*170;i++){const v=rn(),y=-1.4+rn()*.7,e=h(k*(1.02-.35*Math.max(0,-y-1.1)),y),q=y<-1.0?h(k*.62,y):f(k*.83,y),a=[e[0]+(q[0]-e[0])*v*(as>.2?1:.75),y];cur(a,[a[0]-k*.01,a[1]+.05],[a[0]+k*.015,a[1]+.11],rn()<.35?'#8c7a6c':rn()<.5?I.h3:'#1a100b',.018,.7)}});
  // strands rise from the hairline and sweep to one side
  for(let i=0;i<(N>400?900:380);i++){const x=(rn()*2-1)*.98,t=rn(),y0=HL-.12*Math.abs(x)**1.5-t*(.62-.42*x*x),l=.2+.12*rn(),a=h(x*.9,y0+.03),b=h(x*.9+.1+x*.05,y0-l*(1-.6*t)),r=rn();cur(a,[a[0]-.03,(a[1]+b[1])/2-.03],b,r<.3?I.h3:r<.62?I.h2:'#1a100b',.024,.85)}
  for(let i=0;i<34;i++){const x=-.66+i*.04,a=hl(x,HL-.14*Math.abs(x)**1.6+(rn()-.35)*.07),b=hl(x+.1,HL-.3-rn()*.08);cur(a,[a[0]-.01,a[1]-.12],b,rn()<.35?I.h3:I.hair,.03,.95)}
 }else if(J){sm(TOP);fill(I.hair);
  // skin fade on both sides, tall textured strip with light tips on top
  cap(TOP,()=>{soft(.07,()=>two(k=>{sm([h(k*1.2,-1.6),h(k*.78,-1.5),hl(k*.66,-1.15),hl(k*.7,-.95),h(k*1.2,-.5)]);fill(I.mid,.62)}));
   two(k=>{for(let i=0;i<120;i++){const y=-1.42+rn()*.75,x=.68+rn()*.34,a=h(k*x,y);cur(a,[a[0],a[1]+.03],[a[0]+k*.01,a[1]+.07],'#15100f',.015,.7)}});
   soft(.05,()=>{sm([h(-.5,-1.62),h(-.2,-1.82),h(.35,-1.8),h(.5,-1.6),h(.2,-1.5),h(-.3,-1.48)]);fill('#a87a3c',.75)})});
  for(let i=0;i<(N>400?520:240);i++){const x=(rn()*2-1)*.6,t=rn(),y0=HL-.03-t*(.72-.7*x*x),l=.2+.14*rn(),a=h(x*.95,y0),b=h(x*1.0+.05,Math.max(-1.98,y0-l)),q=rn(),tip=y0-l<-1.24+.12*rn();cur(a,[a[0]-.04,(a[1]+b[1])/2],b,tip&&q<.62?(q<.3?I.h3:'#b98743'):q<.8?I.h2:'#0a0706',.024,.92)}
  for(let i=0;i<46;i++){const x=-.6+i*.0267,a=hl(x,HL-.01+(rn()-.5)*.07+.1*x*x),b=hl(x*.96+.05,HL-.2-rn()*.1);cur(a,[a[0]-.03,a[1]-.1],b,rn()<.2?'#8a6432':rn()<.4?I.h2:I.hair,.02,.95)}
 }else if(BL){
  // shaved head: skin with a soft shadow of stubble and a shine
  sm(TOP);fill(I.skin);cap(TOP,()=>{soft(.12,()=>{two(k=>{sm([h(k*1.2,-1.7),h(k*.62,-1.62),h(k*.76,-1.2),h(k*.8,-.6),h(k*1.2,-.6)]);fill(I.mid,k>0?.9:.6)});sm([h(-1.2,-1.8),h(1.2,-1.8),h(.8,-1.5),h(0,-1.6),h(-.8,-1.5)]);fill(I.mid,.7)});
   soft(.07,()=>{ell(h(-.28,-1.38),.3,.11,-.2);fill(I.hi,HH?.95:.6)})});
  c.save();sm(F);c.clip();soft(.09,()=>{sm([f(-.72,-.98),f(0,-1.05),f(.72,-.98),f(.74,-.62),f(0,-.55),f(-.74,-.62)]);fill(I.skin,.9);sm([f(-.5,-.98),f(0,-1.05),f(.45,-.98),f(.4,-.55),f(0,-.48),f(-.45,-.55)]);fill(I.hi,.35)});c.restore();
  for(let i=0;i<(N>400?700:260);i++){const x=(rn()*2-1)*.97,y=-1.6+rn()*(.6+.35*x*x),a=h(x,y);if(y<-1.66+.5*x*x*x*x)continue;ell(a,.009,.009);fill(I.h2,NN?.5:.28)}
  if(NN){const T=[hl(-.5,-1.0),h(-.5,-1.3),h(-.28,-1.52),h(0,-1.58),h(.28,-1.52),h(.5,-1.3),hl(.5,-1.0),hl(.25,-.95),hl(0,-.93),hl(-.25,-.95)];soft(.012,()=>{sm(T);fill('#140d0a',.95)});for(let i=0;i<150;i++){const x=(rn()*2-1)*.48,y=-.96-rn()*.56*(1-x*x*1.6),a=h(x*.96,y);cur(a,[a[0],a[1]-.04],[a[0]+x*.04,a[1]-.09],rn()<.4?'#4d3a30':'#0a0605',.02,.9)}}
 }else if(ZL){sm(TOP);fill(I.hair);
  // long hair tied tight on top
  cap(TOP,()=>soft(.06,()=>{sm([h(-.6,-1.3),h(-.2,-1.55),h(.25,-1.5),h(-.1,-1.25)]);fill(I.h3,.5)}));
  for(let i=0;i<(N>400?300:150);i++){const x=(rn()*2-1),a=hl(x*.82,HL+.02-.02*rn()+(Math.abs(x)>.8?.35*(Math.abs(x)-.8)*rn()*4:0)),b=[h(x*.3,-1.66)[0],-1.66],q=rn();cur(a,[a[0]*.95+x*.1,(a[1]+b[1])/2-.12],b,q<.22?I.h3:q<.5?I.h2:'#0a0706',.02,.9)}
  {const[q,rr]=CL[0];ell(q,rr,rr);fill(I.hair);for(let i=0;i<26;i++){const a0=rn()*6.3,R_=rr*(.25+.7*rn());c.beginPath();c.arc(q[0],q[1],R_,a0,a0+1.6);st(rn()<.35?I.h3:I.h2,.018,.8)}cur([q[0]-.17,q[1]+.17],[q[0],q[1]+.24],[q[0]+.17,q[1]+.17],'#0a0706',.05)}
 }else if(KK){sm(TOP);fill(I.hair);cap(TOP,()=>soft(.08,()=>{sm([h(-.8,-1.25),h(-.4,-1.6),h(.25,-1.65),h(.2,-1.35),h(-.4,-1.15)]);fill(I.h3,.7)}));
  // soft fringe swept to one side
  cap(TOP,()=>{for(let i=0;i<(N>400?520:240);i++){const u=rn(),t=rn(),a=h(.62-.5*u,-1.72+.62*t),b=h(-.95+1.7*(1-u)*.55+.35*t-.3*u,-1.3+.62*u+.15*t),q=rn();cur(a,[(a[0]+b[0])/2-.12,Math.min(a[1],b[1])-.02],b,q<.3?I.h3:q<.62?I.h2:'#1a0f0a',.024,.85)}
   for(let i=0;i<90;i++){const t=rn(),a=h(.6+.1*t,-1.68+.3*t),b=h(.86+.14*rn(),-1.0+.5*rn()),q=rn();cur(a,[b[0]-.02,a[1]+.05],b,q<.3?I.h3:q<.6?I.h2:'#1a0f0a',.022,.85)}});
  for(let i=0;i<44;i++){const x=-.86+i*.034,Y0=x<.2?-.66-.28*(x+.86)/1.06:-.94-.06*Math.sin((x-.2)*4),a=hl(x-.05,Y0+(rn()-.4)*.09),b=hl(x+.13,Y0-.24);cur(b,[a[0]+.03,b[1]+.08],a,rn()<.35?I.h2:I.hair,.032,.95)}
 }else if(Yy){sm(TOP);fill(I.hair);for(const[q,r]of CL){ell(q,r,r);fill(I.hair)}
  // tight curls: dark at the root, blond on top
  for(let i=0;i<(N>400?360:230);i++){const x=(rn()*2-1),t=rn(),Yt=-1.86+.62*Math.abs(x)**2.6,y=HL-.02+(Yt-HL)*t,q=h(x*1.04,y),r=.05+.035*rn(),a0=rn()*6.3,lt=ss(.12,.55,t+rn()*.3-.1);
   c.beginPath();c.arc(q[0],q[1],r,a0,a0+4.2);st('#080504',.05,.85);c.beginPath();c.arc(q[0]-.008,q[1]-.01,r,a0,a0+4.0);st(rn()<lt*.85?(rn()<.45?'#f0c983':I.h3):rn()<.6?I.h2:'#2a1a11',.028,.95)}
 }else{sm(TOP);fill(I.hair);cap(TOP,()=>soft(.07,()=>{sm([h(-.85,-1.25),h(-.55,-1.62),h(.05,-1.7),h(.1,-1.45),h(-.45,-1.3)]);fill('#6a6c86',.55)}));
  // gelled locks: from the hairline up and over, away from the part
  for(let i=0;i<(N>400?430:200);i++){const u=rn(),x=.74-1.5*u,t=rn(),y0=HL-.02-t*(.62-.3*Math.abs(x)),l=(.3+.2*rn())*(1-.45*t),a=h(x*.93,y0+.02),b=h(x*.93-.13-.1*t-.05*rn(),Math.max(y0-l,-1.86+.42*Math.abs(x+.18)**2.2)),r=rn();cur(a,[a[0]+.045,(a[1]+b[1])/2-.05],b,r<.22?I.h3:r<.5?I.h2:'#030305',.018+.018*rn(),(r<.22?.85:.95)*(x>.45?.7:1))}
  for(let i=0;i<9;i++){const x=.52-i*.15,a=h(x,HL-.1),b=h(x-.16,HL-.62+.12*Math.abs(x));cur(a,[a[0]+.07,(a[1]+b[1])/2-.08],b,'#9a9cb4',.022,x<.35?.7:.35)}
  // clean front edge
  for(let i=0;i<54;i++){const x=-.77+i*.0292,a=hl(x,HL+.02+(rn()-.5)*.045),b=hl(x-.06,HL-.24),q=rn();cur(a,[a[0]+.025,a[1]-.12],b,q<.22&&x<.45?I.h3:q<.5?I.h2:I.hair,.026,.95)}
  two(k=>{if(as>.2&&k!=side)return;for(let i=0;i<90;i++){const y=-1.3+rn()*.62,e=h(k*1.02,y),q=y<-1?h(k*.78,y):f(k*.83,y),v=rn(),a=[e[0]+(q[0]-e[0])*v,y];cur(a,[a[0],a[1]+.04],[a[0]-k*.01,a[1]+.1],rn()<.45?I.h2:'#030305',.016,.8)}});
  // the part
  cur(hl(.6,HL-.03),h(.66,-1.15),h(.55,-1.42),'#7a5038',.016,.6)}
 if(as>=.2)ear(side);
 return cv}]))})();
H4.altBack=Object.fromEntries(['M','R'].map(id=>[id,(_,q,N)=>{const M=id=='M',cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),U=N*.24,sn=Math.sin(q),sk=M?'#e2a27a':'#d99c68',dk=M?'#a9663f':'#a5683a',hr=M?'#2e1f17':'#0f0d12',col=M?['#4d3628','#76583f','#1a100b']:['#2c2a33','#5a5866','#030305'];
 let z=77;const rn=()=>(z=(z*16807)%2147483647)/2147483647;c.translate(N/2,N/2);c.scale(U,U);c.lineJoin=c.lineCap='round';
 for(const k of[-1,1]){c.beginPath();c.ellipse(k*1.05*Math.max(.72,Math.abs(Math.cos(q)))+sn*.1,.3,.17,M?.45:.38,k*.15,0,7);c.strokeStyle='#170f12';c.lineWidth=.11;c.stroke();c.fillStyle=dk;c.fill()}
 const top=M?-1.72:-1.84,H=()=>{c.beginPath();c.moveTo(-1.04,-.2);c.bezierCurveTo(-1.12,top*1.13,1.12,top*1.13,1.04,-.2);c.bezierCurveTo(1.04,.6,.8,1.1,.5,1.45);c.lineTo(-.5,1.45);c.bezierCurveTo(-.8,1.1,-1.04,.6,-1.04,-.2);c.closePath()};
 H();c.strokeStyle='#170f12';c.lineWidth=.12;c.stroke();c.fillStyle=sk;c.fill();c.save();H();c.clip();
 const G=c.createLinearGradient(0,M?.45:-.35,0,M?1.02:.85);G.addColorStop(0,hr);G.addColorStop(1,hr+'00');c.fillStyle=G;c.fillRect(-1.5,-2.2,3,3.4);
 for(let i=0;i<(N>400?900:420);i++){const x=(rn()*2-1)*1.05,y=-1.75+rn()*(M?2.6:2.4),low=M?y>.55:y>-.15,l=low?.07:.2;c.globalAlpha=low?(M?.55:.4)*(1-Math.min(1,(y-(M?.55:-.15))/(M?.4:.8))):.85;c.strokeStyle=col[rn()*3|0];c.lineWidth=low?.014:.026;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.03*x,y+l*.5,x+.05*x+(M?.02:-.05),y+l);c.stroke()}
 c.globalAlpha=.3;c.fillStyle='#000';c.beginPath();c.moveTo(1.3,-1.6);c.quadraticCurveTo(.5,-.2,.45,1.5);c.lineTo(1.4,1.5);c.fill();c.restore();return cv}]));
