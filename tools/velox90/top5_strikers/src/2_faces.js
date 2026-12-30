// Cartoon faces. C = one entry per player (face shape, hair, brows, beard, mouth)
// Hand-drawn vector caricatures. Units: 1 = half face width, y=0 eye line, y down.
const H4=(()=>{
const C={
Y:{chin:1.72,hs:'B',skin:'#b98058',sh:'#85532f',hi:'#dfab80',line:'#34160d',hair:'#1b1413',hh:'#a8834e',lip:'#b0665a',iris:'#2e1a10',bk:'#17100d',
 face:[[.93,-.75],[.95,-.2],[.94,.3],[.88,.8],[.7,1.25],[.42,1.6],[.18,1.72]],brow:[[.17,-.2],[.44,-.31],[.72,-.32],[.96,-.15],[.72,-.23],[.44,-.21],[.19,-.12]],
 eye:[.46,.04,.215,.1,.02],nose:[.26,.6,.13],mouth:[.4,1.05,.065,.11],ear:[.2,.34,.12]},
J:{chin:1.76,hs:'quiff',skin:'#d6a077',sh:'#9c633f',hi:'#f2c9a2',line:'#40201a',hair:'#1a1310',hh:'#57443a',lip:'#c07468',iris:'#5a6a38',bk:'#120c0a',bd:{a:.5,b:.72,c:'#5a3a28',c2:'#3a241a',n:300,h:['#6a4a38','#1a100c']},
 face:[[.92,-.75],[.94,-.2],[.93,.3],[.87,.82],[.72,1.28],[.44,1.64],[.19,1.76]],brow:[[.16,-.13],[.42,-.25],[.71,-.29],[.97,-.1],[.71,-.18],[.42,-.12],[.18,-.04]],
 eye:[.45,.07,.2,.085,.0],nose:[.24,.68,.12],mouth:[.38,1.1,.06,.09],ear:[.22,.37,.13]},
E:{chin:1.9,hs:'slick',skin:'#f6cdb0',sh:'#d8957a',hi:'#ffe9d6',line:'#6a3426',hair:'#e2b95a',hh:'#fbe6a2',lip:'#cf7d76',iris:'#4a92d0',bk:'#b98a45',cheek:1,cleft:1,
 face:[[.9,-.75],[.93,-.2],[.95,.3],[.9,.85],[.8,1.3],[.52,1.74],[.24,1.9]],brow:[[.15,-.1],[.42,-.16],[.7,-.2],[.94,-.1],[.7,-.12],[.42,-.07],[.17,-.02]],
 eye:[.42,.07,.19,.075,.01],nose:[.23,.76,.13],mouth:[.4,1.2,.055,.08],ear:[.2,.36,.14]},
Z:{chin:1.7,hs:'buzz',ba:1,hl:-.9,top:-1.5,sharp:1,full:1,skin:'#dca67c',sh:'#a4683f',hi:'#f3caa3',line:'#46231a',hair:'#1c1512',hh:'#4a3930',lip:'#c4776a',iris:'#3a2417',bk:'#120c0a',
 face:[[.96,-.75],[.98,-.2],[.95,.35],[.88,.85],[.72,1.28],[.44,1.6],[.18,1.7]],brow:[[.13,-.13],[.4,-.29],[.72,-.33],[1.0,-.12],[.72,-.17],[.42,-.1],[.15,.0]],
 eye:[.46,.09,.215,.085,-.015],nose:[.23,.7,.11],mouth:[.32,1.12,.055,.1],ear:[.22,.37,.14]},
L:{chin:1.92,hs:'quiff',skin:'#f4c6a5',sh:'#cd8d6a',hi:'#ffe3c9',line:'#5a2e20',hair:'#5a3d29',hh:'#a37a55',lip:'#c67f72',iris:'#3f97e0',bk:'#4f3522',cheek:1,cleft:1,
 face:[[.9,-.75],[.92,-.2],[.92,.3],[.82,.85],[.72,1.32],[.5,1.76],[.24,1.93]],brow:[[.15,-.12],[.42,-.2],[.7,-.24],[.94,-.13],[.7,-.14],[.42,-.09],[.17,-.02]],
 eye:[.44,.08,.215,.085,.015],nose:[.2,.8,.13],mouth:[.35,1.25,.04,.065],ear:[.19,.38,.12],bd:{a:.2,b:.24,c:'#9a6d50',c2:'#8a5f44',n:120,h:['#a87c5c','#7d5840']}},
S:{chin:1.72,hs:'M',spk:1,low:.13,skin:'#dda075',sh:'#a9693f',hi:'#f5c79f',line:'#4a2418',hair:'#120e0d',hh:'#4b413c',lip:'#bd6c5e',iris:'#2c190c',bk:'#0e0a09',tooth:1.9,grin:[1.0,.24],big:.5,
 face:[[.98,-.75],[1,-.2],[1.0,.35],[.96,.85],[.84,1.28],[.52,1.61],[.2,1.73]],brow:[[.13,-.12],[.42,-.29],[.74,-.32],[1.0,-.08],[.74,-.13],[.42,-.08],[.15,.03]],
 eye:[.47,.09,.2,.088,-.01],nose:[.28,.66,.15],mouth:[.45,1.05,.055,.08],ear:[.22,.38,.17],bd:{a:.26,b:.34,c:'#6b4634',c2:'#553526',n:110,h:['#5a3a2a','#3a241a']}},
H:{chin:1.84,hs:'buzz',ba:.0,hl:-.98,top:-1.62,shine:1,goat:1,skin:'#8a563c',sh:'#532c1d',hi:'#c28a66',line:'#25100a',hair:'#1a100c',hh:'#2c1d17',lip:'#b0695f',iris:'#24130b',bk:'#140b08',
 face:[[.94,-.75],[.94,-.2],[.93,.35],[.86,.85],[.7,1.32],[.42,1.72],[.18,1.85]],brow:[[.18,-.27],[.42,-.38],[.7,-.38],[.94,-.18],[.7,-.3],[.42,-.29],[.19,-.18]],
 eye:[.45,.05,.225,.105,.035],nose:[.29,.66,.15],mouth:[.39,1.14,.075,.12],ear:[.17,.32,.09]},
N:{chin:1.6,hs:'buzz',ba:.3,hl:-.86,top:-1.46,tuft:1,skin:'#c08455',sh:'#8a5230',hi:'#eab488',line:'#3a1a10',hair:'#120c0a',hh:'#4a3a32',lip:'#b56c5e',iris:'#2b170d',bk:'#120c0a',tooth:1.7,gap:1,grin:[1.22,.21],
 face:[[.99,-.75],[1.03,-.2],[1.07,.35],[1.06,.8],[.9,1.2],[.55,1.51],[.2,1.61]],brow:[[.2,-.23],[.44,-.31],[.72,-.31],[.95,-.13],[.72,-.21],[.44,-.21],[.21,-.13]],
 eye:[.47,.07,.19,.082,.01],nose:[.35,.6,.18],mouth:[.44,1.0,.065,.11],ear:[.18,.33,.1]},
M:{chin:1.74,skin:'#f0b98f',sh:'#c97f56',hi:'#ffdcbb',line:'#5a2c1c',hair:'#4a2f1d',hh:'#9a6c4a',lip:'#c4776a',iris:'#4a2c1a',cheek:1,
 bd:{a:.86,b:.96,c:'#96562f',c2:'#74401f',n:360,h:['#c98350','#4a2615']},
 face:[[.97,-.75],[.99,-.2],[.97,.35],[.91,.85],[.77,1.28],[.48,1.63],[.2,1.75]],
 brow:[[.14,-.12],[.4,-.23],[.7,-.27],[.95,-.12],[.7,-.15],[.4,-.09],[.16,.0]],
 eye:[.46,.09,.205,.085,.02],nose:[.23,.72,.13],mouth:[.33,1.14,.05,.085],ear:[.23,.39,.17]},
R:{chin:1.76,skin:'#d99a66',sh:'#a5622f',hi:'#f8c998',line:'#4a2314',hair:'#121017',hh:'#55525f',lip:'#bb6a5a',iris:'#6b4422',cheek:1,cleft:1,
 face:[[.95,-.75],[.97,-.2],[.96,.3],[.94,.85],[.86,1.26],[.56,1.68],[.27,1.82]],
 brow:[[.16,-.19],[.42,-.3],[.72,-.34],[.98,-.12],[.72,-.21],[.42,-.17],[.18,-.08]],
 eye:[.46,.08,.225,.095,.045],nose:[.21,.7,.1],mouth:[.38,1.12,.06,.095],ear:[.2,.35,.12]},
B:{chin:1.6,skin:'#a56c45',sh:'#7a452a',hi:'#cb9368',line:'#34160d',hair:'#1b1413',hh:'#4d3a33',lip:'#b0665a',iris:'#2e1a10',
 face:[[1,-.75],[1.03,-.2],[1.04,.3],[1,.75],[.83,1.17],[.5,1.5],[.2,1.61]],
 brow:[[.2,-.24],[.45,-.33],[.7,-.34],[.92,-.2],[.7,-.26],[.45,-.24],[.21,-.16]],
 eye:[.49,.02,.23,.1,.025],nose:[.3,.52,.13],mouth:[.44,.95,.075,.125],ear:[.17,.3,.05]}};
const OL='#14111a';
function make(id,yaw,mood,N){
 const I=C[id],cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),U=N*.24,sn=Math.sin(yaw),cs=Math.cos(yaw);
 let seed=id.charCodeAt(0)*77;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 c.translate(N/2,N*.5);c.scale(U,U);c.lineJoin=c.lineCap='round';
 const hs=I.hs||id,buzz=hs=='buzz',tp=I.top||-1.25,BD=I.bd||(id=='M'?{a:.62,b:.88,c:'#8a5231',c2:'#6b3a20',n:230,h:['#b06f42','#4a2615']}:null);
 const fear=mood==3||mood==4||mood==7,gz=mood==4?.5:mood==7||mood==5?-.5:0;const jy=y=>fear&&y>.95?.16*Math.min(1,(y-.95)/.4):mood==1?(y>1?.09*Math.min(1,(y-1)/.35):0):0;
 // f: feature on the curved front of the face; s: silhouette
 const f=(x,y,d=0)=>{const z=Math.sqrt(Math.max(.05,1.12-x*x))*.95+d;return[x*cs+z*sn*.82-.0,y]};
 const s=(x,y)=>{const k=Math.max(0,Math.min(1,(y+.3)/1.7));return[x*(1-.05*Math.abs(sn))+sn*.5*k,y+jy(y)]};
 const sm=(P,close=true)=>{const n=P.length,g=i=>close?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];c.beginPath();c.moveTo(...P[0]);for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}if(close)c.closePath()};
 const fill=x=>{c.fillStyle=x;c.fill()},st=(x,w)=>{c.strokeStyle=x;c.lineWidth=w;c.stroke()};
 const blur=(px,fn)=>{c.save();c.filter=`blur(${px*U}px)`;fn();c.restore()};
 const h0=(x,y)=>[x*(1-.04*Math.abs(sn))-sn*.2*Math.max(0,(-y-.7)),y];
 const W=.055,side=sn>=0?-1:1; // near side of the head
 const ear=k=>{const[ew,eh,out]=I.ear,x=k*(.98+out)*cs-sn*.12,y=.2,w=ew*(.75+.35*Math.abs(sn));
  c.beginPath();c.ellipse(x,y,w,eh,k*.16,0,7);fill(I.skin);st(OL,W);c.beginPath();c.ellipse(x+k*.02,y+.01,w*.52,eh*.62,k*.16,0,7);fill(I.sh);c.beginPath();c.ellipse(x-k*.02,y+.05,w*.3,eh*.36,k*.16,0,7);fill(I.skin)};
 // back of skull
 if(Math.abs(sn)>.12){c.beginPath();c.ellipse(-sn*.42,-.35,1.02,1.12,0,0,7);fill(hs=='M'||hs=='quiff'||hs=='slick'?I.hair:I.sh);st(OL,W*1.6);if(hs!='M'&&hs!='quiff'&&hs!='slick'){c.save();c.clip();blur(.12,()=>{c.beginPath();c.rect(-2.5,-2,5,2.05);c.globalAlpha=buzz?I.ba:.8;fill(I.hair)});c.restore()}}
 if(Math.abs(sn)<.45)ear(-side);
 if(Math.abs(sn)<.2)ear(side);
 const half=I.face,F=[...half.map(p=>s(...p)),...half.slice().reverse().map(p=>s(-p[0],p[1]))];buzz?F.push(s(-.87,tp*.74),s(-.5,tp*.965),s(0,tp*1.04),s(.5,tp*.965),s(.87,tp*.74)):F.push(s(-.72,-1.12),s(0,-1.25),s(.72,-1.12));
 const yy=(x,y)=>[f(x,y)[0],y+(y>1?jy(1.6):0)];
 const FB=I.full&&[s(-1.0,-.12),s(-.99,.35),s(-.92,.9),s(-.76,1.33),s(-.46,1.67),s(0,1.79),s(.46,1.67),s(.76,1.33),s(.92,.9),s(.99,.35),s(1.0,-.12),s(.92,-.1),s(.89,.45),s(.79,.86),yy(.54,1.0),yy(.36,.86),yy(.14,.85),yy(0,.9),yy(-.14,.85),yy(-.36,.86),yy(-.54,1.0),s(-.79,.86),s(-.89,.45),s(-.92,-.1)];
 if(FB){sm(FB);st(OL,W*2)}
 sm(F);st(OL,W*2);fill(I.skin);
 c.save();sm(F);c.clip();
 // form shading, light from upper left
 blur(.07,()=>{
  c.globalAlpha=.8;sm([s(1.2,-1),s(1.2,1.9),s(.1,1.95),s(.5,1.45),s(.74,.95),s(.76,.45),s(.92,.1),s(.84,-.6)]);fill(I.sh);
  c.globalAlpha=.5;sm([s(-1.2,.2),s(-1.2,1.7),s(-.4,1.8),s(-.68,1.15),s(-.86,.6)]);fill(I.sh);
  c.globalAlpha=.55;for(const k of[-1,1]){c.beginPath();const e=f(k*(I.eye[0]-.04),I.eye[1]-.05);c.ellipse(e[0],e[1],.27*cs+.03,.15,0,0,7);fill(I.sh)}
  c.globalAlpha=.6;sm([f(-.3,-.75),f(.3,-.75),f(.35,-.5),f(-.35,-.5)]);fill(I.hi);
  for(const k of[-1,1]){const e=f(k*.6,.42);c.beginPath();c.ellipse(e[0],e[1],.2*cs+.02,.13,k*-.4,0,7);fill(I.hi)}
  c.globalAlpha=.5;c.beginPath();const q=f(0,I.chin-.18);c.ellipse(q[0],q[1]+jy(1.6),.2,.09,0,0,7);fill(I.hi)});
 if(id=='R')blur(.05,()=>{c.globalAlpha=.5;for(const k of[-1,1]){sm([f(k*.85,.5),f(k*.62,.85),f(k*.6,1.2),f(k*.74,.95)]);fill(I.sh)}});
 // fades at the temples
 if(buzz){blur(I.sharp?.008:.035,()=>{c.globalAlpha=I.ba;const e=I.hl;sm([s(-1.2,-1.8),s(1.2,-1.8),s(1.2,-.0),s(.97,-.02),s(.9,-.55),s(.8,e+.16),s(.55,e-.06),s(0,e),s(-.55,e-.06),s(-.8,e+.16),s(-.9,-.55),s(-.97,-.02),s(-1.2,0)]);fill(I.hair)});blur(.09,()=>{c.globalAlpha=.3;c.beginPath();c.ellipse(-.35,tp*.87,.38,.13,-.3,0,7);fill(I.hi)});
  if(I.tuft){const e=I.hl;const T=[f(-.62,e+.0),f(-.32,e+.1),f(0,e+.14),f(.32,e+.1),f(.62,e+.0),f(.52,e-.27),f(.27,e-.47),f(0,e-.53),f(-.27,e-.47),f(-.52,e-.27)];sm(T);st(OL,.05);fill(I.hair);c.save();c.clip();for(let i=0;i<110;i++){const x=(rn()*2-1)*.6,y=e+.1-rn()*.6,a=f(x,y),b=f(x*.95,y+.09);c.beginPath();c.moveTo(...a);c.lineTo(...b);st(I.hh,.02)}c.restore()}}
 if(!buzz&&hs!='M'&&hs!='quiff'&&hs!='slick')blur(.07,()=>{c.globalAlpha=.8;for(const k of[-1,1]){sm([s(k*1.15,-1.2),s(k*.8,-1.15),s(k*.83,-.62),s(k*.93,-.1),s(k*1.15,-.05)]);fill(I.hair)}});
 // Messi beard: thin on cheeks, dense round the mouth
 const mo=mood==1?.03:0;
 if(BD){
  blur(.05,()=>{c.globalAlpha=BD.a;sm([s(-1.1,.3),s(-.93,.35),s(-.8,.85),f(-.5,.98),f(-.36,.8),f(0,.76),f(.36,.8),f(.5,.98),s(.8,.85),s(.93,.35),s(1.1,.3),s(1.1,2),s(-1.1,2)]);fill(BD.c)});
  blur(.03,()=>{c.globalAlpha=BD.b;sm([f(-.1,.76),f(-.36,.88),f(-.5,1.12),f(-.46,1.4),f(-.24,1.66),f(0,1.72),f(.24,1.66),f(.46,1.4),f(.5,1.12),f(.36,.88),f(.1,.76),f(0,.8)].map(p=>[p[0],p[1]+(p[1]>1?jy(1.5):0)]));fill(BD.c2)});
  c.globalAlpha=.55;for(let i=0;i<BD.n;i++){const x=(rn()*2-1)*.95,y=.45+rn()*1.35;if(y<.45+(.95-Math.abs(x))*.75||Math.abs(x)<.42&&Math.abs(y-1.1)<.13)continue;const a=f(x,y),b=f(x*.99,y+.07);c.beginPath();c.moveTo(...a);c.lineTo(...b);st(rn()<.35?BD.h[0]:BD.h[1],.016)}
  c.globalAlpha=1}
 c.restore();
 if(FB){sm(FB);fill(I.hair);c.save();c.clip();for(let i=0;i<260;i++){const x=(rn()*2-1)*1.0,y=-.05+rn()*1.95,a=s(x,y),b=s(x*.97,y+.1);c.beginPath();c.moveTo(...a);c.lineTo(...b);st(rn()<.4?I.hh:'#0c0807',.022)}c.restore();
  sm([yy(-.42,1.02),yy(-.2,.98),yy(0,1.0),yy(.2,.98),yy(.42,1.02),yy(.36,1.26),yy(0,1.32),yy(-.36,1.26)]);c.globalAlpha=.55;fill('#0d0807');c.globalAlpha=1}
 if(I.goat){const g1=[yy(-.12,.86),yy(-.4,.94),yy(-.55,1.16),yy(-.52,1.45),yy(-.3,1.72),yy(0,1.78),yy(.3,1.72),yy(.52,1.45),yy(.55,1.16),yy(.4,.94),yy(.12,.86),yy(0,.9)];c.save();sm(g1);c.globalAlpha=.86;fill('#22130d');c.clip();c.globalAlpha=.7;for(let i=0;i<150;i++){const x=(rn()*2-1)*.55,y=.85+rn()*.9,a=yy(x,y),b=yy(x*.98,y+.07);c.beginPath();c.moveTo(...a);c.lineTo(...b);st(rn()<.4?'#4a2f22':'#0e0705',.02)}c.globalAlpha=1;sm([yy(-.4,1.03),yy(0,1.0),yy(.4,1.03),yy(.36,1.34),yy(0,1.37),yy(-.36,1.34)]);fill(I.skin);c.restore()}
 if(I.cheek){c.globalAlpha=.75;for(const k of[-1,1]){sm([f(k*.82,.52),f(k*.66,.86),f(k*.6,1.16)],false);st(I.sh,.05)}c.globalAlpha=1}
 if(I.cleft){c.globalAlpha=.8;sm([yy(.0,1.66),yy(.015,1.74),yy(0,1.82)],false);st(I.sh,.045);c.globalAlpha=1}
 if(I.shine){c.save();c.globalAlpha=.75;c.lineCap='round';sm([h0(-.66,-1.12),h0(-.46,-1.34),h0(-.16,-1.46)],false);st('#e0b090',.075);c.beginPath();c.arc(...h0(-.76,-.95),.04,0,7);fill('#e0b090');c.restore()}
 // ---- nose
 const[nw,ny,br]=I.nose,far=sn>=0?1:-1;
 blur(.035,()=>{c.globalAlpha=.6;sm([f(.05,-.05,.05),f(.1,.3,.2),f(nw+.03,ny-.02,.1),f(nw-.02,ny+.07,.12),f(-nw*.6,ny+.08,.12),f(0,ny-.03,.3),f(.02,.2,.25)]);fill(I.sh)});
 blur(.02,()=>{c.globalAlpha=.85;sm([f(-.05,.0,.1),f(.0,.0,.1),f(.015,ny-.2,.32),f(-.055,ny-.2,.32)]);fill(I.hi);c.beginPath();const t=f(-.02,ny-.11,.34);c.ellipse(t[0],t[1],id=='B'?.1:.065,.055,0,0,7);fill(I.hi)});
 for(const k of[-1,1]){sm([f(k*(nw-.03),ny-.15,.12),f(k*(nw+.03),ny-.04,.1),f(k*(nw-.03),ny+.045,.12),f(k*nw*.55,ny+.03,.2)],false);st(I.line,.034);const h=f(k*nw*.5,ny+.025,.2);c.beginPath();c.ellipse(h[0],h[1],nw*.24,.024,k*.25,0,7);fill(I.line)}
 sm([f(-nw*.42,ny+.03,.24),f(0,ny+(id=='B'?.06:.085),.3),f(nw*.42,ny+.03,.24)],false);st(I.line,.03);
 if(Math.abs(sn)>.3){sm([f(far*.07,-.1,.03),f(far*.05,.2,.24),f(far*.07,ny-.12,.38)],false);st(I.line,.028)}
 // ---- eyes
 const[ex,ey,ew,eh,tilt]=I.eye,sq=mood==1?.72:fear?1.9:1;
 for(const k of[-1,1]){const E=(a,b)=>f(k*(ex+a*ew),ey+b*eh*sq-a*tilt);
  const lid=[E(-1,.35),E(-.55,-.65),E(.1,-1),E(.7,-.55),E(1.05,.1)],low=[E(.6,.75),E(0,1),E(-.6,.8)];
  sm([...lid,...low]);fill('#fbf6ef');c.save();c.clip();const p=E(-.02+sn*.25,-.02+gz),r=eh*(fear?.78:1.12);
  c.beginPath();c.ellipse(p[0],p[1],r*(.55+.45*cs),r,0,0,7);fill(I.iris);c.beginPath();c.ellipse(p[0],p[1],r*.5,r*.55,0,0,7);fill('#0b0708');
  c.globalAlpha=.35;sm([E(-1.1,-1.3),E(1.1,-1.3),E(1.1,-.35),E(-1.1,-.35)]);fill('#2a1410');c.restore();
  c.beginPath();c.arc(p[0]-.025,p[1]-.03,.022,0,7);fill('#fff');
  sm(lid,false);st('#1c0f0d',.05);sm(low.slice().reverse(),false);st(I.line,.018);
  sm([E(-.95,-.75),E(-.3,id=='M'?-1.35:-1.75),E(.5,id=='M'?-1.3:-1.6),E(1.15,-.45)],false);st(I.line,.022);
  c.globalAlpha=.55;sm([E(-.7,1.5),E(0,1.95),E(.75,1.5)],false);st(I.sh,.03);c.globalAlpha=1;
  // brow, mood shifts the inner end
  const B=I.brow.map(([x,y],i)=>{const inn=1-Math.min(1,(x-.15)/.5);return f(k*x,y+(mood==1?-.06:fear?-.17-.06*inn:0)+(mood==2?-.1*inn+.03:0)+(mood==0&&id!='B'?.02*inn:0))});
  sm(B);fill(I.bk||(id=='M'?'#4a2e1e':'#17110f'));for(let i=0;i<26;i++){const t=rn(),x=.2+t*.64,m=I.brow,yy=-.0;const u=Math.max(0,Math.min(1,(x-.17)/.73)),top=u<.35?m[0][1]+(m[1][1]-m[0][1])*u/.35:m[1][1]+(m[2][1]-m[1][1])*(u-.35)/.4;if(u>.78)continue;const a=f(k*x,top+.05+(mood==1?-.06:fear?-.2:0)+(mood==2?-.1*(1-u)+.03:0)),b=f(k*(x+.06),top-.012+(mood==1?-.06:fear?-.2:0)+(mood==2?-.1*(1-u)+.03:0));c.beginPath();c.moveTo(...a);c.lineTo(...b);st(I.hh,.016)}}
 // frown lines (Messi)/ smile folds
 if(id=='M'&&mood!=1){for(const k of[-1,1]){sm([f(k*.07,-.3),f(k*.055,-.2),f(k*.08,-.1)],false);st(I.sh,.026)}}
 c.globalAlpha=mood==1?.9:id=='M'?.35:.5;for(const k of[-1,1]){const z=mood==1?.12:0;sm([f(k*(nw+.08),ny-.03),f(k*(nw+.2+z),ny+.17),f(k*(I.mouth[0]+.1+z),I.mouth[1]-.02)],false);st(I.sh,.036)}c.globalAlpha=1;
 // ---- mouth
 const[mw,my,ul,ll]=I.mouth;
 const gr=mood==0&&I.grin;if(fear){const w=mw*.72,y=my+.12,o=.42,q=[f(-w,y+.1),f(-w*.7,y-.07),f(0,y-.1),f(w*.7,y-.07),f(w,y+.1),f(w*.8,y+o*.55),f(0,y+o*.72),f(-w*.8,y+o*.55)];sm(q);st(I.lip,.11);fill('#2c0709');c.save();sm(q);c.clip();c.beginPath();c.ellipse(...f(0,y+o*.8),w*.6,.13,0,0,7);fill('#b8505a');sm([f(-w,y-.2),f(w,y-.2),f(w*.9,y+.01),f(0,y+.03),f(-w*.9,y+.01)]);fill('#fbf7ef');c.restore();sm(q);st(I.line,.022)}
 else if(mood==1||gr){const w=mw*(gr?I.grin[0]:1.28),o=gr?I.grin[1]:id=='R'?.33:id=='S'?.4:.27,up=[f(-w,my-.09),f(-w*.5,my-.03),f(0,my-.01),f(w*.5,my-.03),f(w,my-.09)],dn=[f(w*.72,my+o*.62),f(w*.3,my+o),f(-w*.3,my+o),f(-w*.72,my+o*.62)];
  sm([...up.map(p=>[p[0],p[1]-ul*.75]),...dn.map(p=>[p[0],p[1]+ll*.75])]);fill(I.lip);st(I.line,.022);
  sm([...up,...dn]);fill('#4a0f16');c.save();c.clip();const t=f(0,my+o);c.beginPath();c.ellipse(t[0],t[1]+.03,w*.55,o*.42,0,0,7);fill('#d5606a');
  sm([f(-w*1.02,my-.14),f(0,my-.1),f(w*1.02,my-.14),f(w*.86,my+o*.25*(I.tooth||1)),f(w*.4,my+o*.46*(I.tooth||1)**.6),f(-w*.4,my+o*.46*(I.tooth||1)**.6),f(-w*.86,my+o*.25*(I.tooth||1))]);fill('#fffdf8');
  c.globalAlpha=.3;for(let i=-3;i<=3;i++){const a=f(i*w*.22,my-.08),b=f(i*w*.21,my+o*.45);c.beginPath();c.moveTo(...a);c.lineTo(...b);st('#9a8f8c',.012)}if(I.big){c.globalAlpha=1;for(const k of[-1,1]){const q=[f(0,my-.08),f(k*.17,my-.09),f(k*.155,my+o*(gr?.82:.7)),f(0,my+o*(gr?.86:.74))];c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();fill('#fffefa');st('#b3a8a2',.016)}}if(I.gap){c.globalAlpha=.9;const a=f(0,my-.02),b=f(0,my+o*.55);c.beginPath();c.moveTo(...a);c.lineTo(...b);st('#5a1a1c',.022)}c.restore();sm([...up,...dn]);st(I.line,.028)}
 else{const d=mood==2?.05:id=='B'?-.045:id=='R'?-.015:.0,mid=mood==2?-.02:.0,L=[f(-mw,my+d),f(-mw*.45,my+mid),f(0,my+.012+mid),f(mw*.45,my+mid),f(mw,my+d)];
  sm([L[0],f(-mw*.45,my-ul*.8),f(-mw*.14,my-ul*1.15),f(0,my-ul*.85),f(mw*.14,my-ul*1.15),f(mw*.45,my-ul*.8),L[4],L[3],L[2],L[1]]);fill(I.lip);c.save();c.clip();c.globalAlpha=.3;c.beginPath();c.rect(-2,my-.3,4,.6);fill(I.line);c.restore();
  sm([L[0],L[1],L[2],L[3],L[4],f(mw*.5,my+ll*.9),f(0,my+ll*1.2),f(-mw*.5,my+ll*.9)]);fill(I.lip);c.globalAlpha=.5;const g=f(-.04,my+ll*.6);c.beginPath();c.ellipse(g[0],g[1],mw*.3,ll*.2,0,0,7);fill(I.hi);c.globalAlpha=1;
  sm(L,false);st(I.line,.04);c.globalAlpha=.55;sm([f(-mw*.4,my+ll*1.75),f(0,my+ll*2),f(mw*.4,my+ll*1.75)],false);st(I.sh,.04);c.globalAlpha=1}
 // ---- hair
 const h=(x,y)=>[x*(1-.04*Math.abs(sn))-sn*.2*Math.max(0,(-y-.7)),y],hl=(x,y)=>{const q=f(x,y);return[q[0]*.92+x*.0,y]};
 const strands=(P,n,gen)=>{c.save();sm(P);c.clip();for(let i=0;i<n;i++)gen();c.restore()};
 const curve=(a,b,m,col,w)=>{c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);st(col,w)};
 let P;
 const nearIn=k=>k==side?Math.abs(sn)*.0:0;
 const lo=I.low||0;if(hs=='M'){P=[h(-1.03,.08),h(-1.07,-.45),h(-1.0,-1.02),h(-.76,-1.46),h(-.34,-1.68),h(.15,-1.76),h(.6,-1.62),h(.94,-1.16),h(1.07,-.5),h(1.03,.08),hl(1.04,-.02),hl(1.0,-.45),hl(.9,-.78),hl(.7,-1.1+lo),hl(.34,-.98+lo),hl(0,-1.0+lo),hl(-.34,-.97+lo),hl(-.7,-1.1+lo),hl(-.9,-.78),hl(-1.0,-.45),hl(-1.04,-.02)];
  sm(P);st(OL,W*1.7);fill(I.hair);strands(P,330,()=>{const x=(rn()*2-1)*1.05,y=-1.65+rn()*1.6;const up=y<-.8,l=up?.2:.13,a=h(x,y),b=h(x+(up?.1+x*.05:-Math.sign(x)*.02),up?y-l:y+l);curve(a,b,[(a[0]+b[0])/2-.03,(a[1]+b[1])/2],rn()<.42?I.hh:rn()<.5&&id=='M'?'#54392a':I.spk?'#0b0807':'#2a1a11',.026)});
  for(let i=0;i<15;i++){const x=-.6+i*.086,a=hl(x,-1.0+lo),b=hl(x+.07,-1.17+lo);curve(a,b,[a[0]-.01,a[1]-.1],I.hair,.05)}if(I.spk){const T=[];for(let i=0;i<9;i++){const x=-.86+i*.215,y=-1.62+.72*x*x;T.push([h(x-.17,y+.2),h(x+.07,y-.3+.1*Math.abs(x)),h(x+.17,y+.2)])}for(const p of[0,1])for(const[a,t,b]of T){c.beginPath();c.moveTo(...a);c.lineTo(...t);c.lineTo(...b);if(p)fill(I.hair);else st(OL,.09)}for(const[a,t,b]of T)curve([(a[0]+b[0])/2,a[1]],[t[0]-.02,t[1]+.09],[(a[0]+t[0])/2+.03,(a[1]+t[1])/2],I.hh,.028);for(let i=0;i<6;i++){const x=-.55+i*.22,a=hl(x-.09,-1.0+lo),b=hl(x+.09,-1.0+lo),t=hl(x+.03,-.84+lo);c.beginPath();c.moveTo(...a);c.lineTo(...t);c.lineTo(...b);fill(I.hair)}}}
 if(hs=='quiff'){P=[h(-.94,.05),h(-1.0,-.5),h(-.99,-1.05),h(-.84,-1.45),h(-.5,-1.68),h(0,-1.86),h(.5,-1.93),h(.88,-1.7),h(1.02,-1.2),h(1.0,-.5),h(.94,.05),hl(.93,-.4),hl(.84,-.88),hl(.62,-1.12),hl(.2,-1.1),hl(-.2,-1.16),hl(-.6,-1.3),hl(-.84,-.9),hl(-.93,-.4)];
  sm(P);st(OL,W*1.7);fill(I.hair);c.save();c.clip();blur(.05,()=>{c.globalAlpha=.55;for(const k of[-1,1]){sm([h(k*1.2,-1.05),h(k*.8,-1.1),h(k*.86,.1),h(k*1.2,.1)]);fill('#2e1e13')}});c.restore();
  strands(P,120,()=>{const x=(rn()*2-1)*.8,y=-1.12-rn()*.3,a=h(x,y),b=h(x*.8+.42,y-.5-rn()*.2);curve(a,b,[a[0]-.05,b[1]+.1],rn()<.5?I.hh:rn()<.5?'#c79b6f':'#3a2517',.034)})}
 // long blond hair combed straight back under a headband
 if(hs=='slick'){P=[h(-.98,.1),h(-1.05,-.45),h(-1.02,-.95),h(-.85,-1.35),h(-.5,-1.6),h(0,-1.68),h(.5,-1.6),h(.85,-1.35),h(1.02,-.95),h(1.05,-.45),h(.98,.1),hl(.97,-.3),hl(.9,-.62),hl(.72,-.9),hl(.36,-1.03),hl(0,-1.0),hl(-.36,-1.03),hl(-.72,-.9),hl(-.9,-.62),hl(-.97,-.3)];
  sm(P);st(OL,W*1.7);fill(I.hair);strands(P,260,()=>{const x=(rn()*2-1),t=rn(),a=hl(x*.97,-1.0+.5*Math.abs(x)**2.4-t*.5),b=[a[0]*.9,a[1]-.24];curve(a,b,[a[0]*.98,a[1]-.12],rn()<.45?I.hh:rn()<.5?'#c6943c':'#a87628',.022)});
  const B=[hl(-1.0,-.62),hl(-.72,-1.02),hl(-.3,-1.2),hl(.3,-1.2),hl(.72,-1.02),hl(1.0,-.62)];sm(B,false);st(OL,.2);sm(B,false);st('#ffffff',.12)}
 if(id=='R'){P=[h(-1.0,-.68),h(-1.07,-1.05),h(-.97,-1.42),h(-.7,-1.72),h(-.3,-1.9),h(.2,-1.93),h(.66,-1.76),h(.97,-1.42),h(1.05,-1.02),h(1.0,-.68),hl(.99,-.68),hl(.86,-.9),hl(.5,-.94),hl(.2,-.88),hl(-.1,-.93),hl(-.45,-.92),hl(-.86,-.9),hl(-.99,-.68)];
  sm(P);st(OL,W*1.7);fill(I.hair);strands(P,95,()=>{const x=(rn()*2-1)*1.0,y=-1.9+rn()*1.05,a=h(x,y),r=.07+rn()*.07,t=rn()*6;c.beginPath();c.arc(a[0],a[1],r,t,t+2.6);st(rn()<.55?I.hh:'#2c2a36',.032)});
  for(let i=0;i<7;i++){const x=-.6+i*.2,a=h(x,-1.98+.45*x*x);c.beginPath();c.arc(a[0],a[1]+.12,.125,Math.PI*1.05,Math.PI*1.95);st(OL,.06)}}
 if(hs=='B'){P=[h(-1.0,-.6),h(-1.08,-.95),h(-.99,-1.33),h(-.7,-1.62),h(-.3,-1.77),h(.2,-1.78),h(.68,-1.63),h(.98,-1.33),h(1.08,-.95),h(1.0,-.6),hl(1.02,-.6),hl(.9,-.84),hl(.4,-.9),hl(0,-.91),hl(-.4,-.9),hl(-.9,-.84),hl(-1.02,-.6)];
  for(let i=0;i<30;i++){const t=Math.PI*(1.02+.96*i/29),a=h(1.03*Math.cos(t),-.86+.9*Math.sin(t));c.beginPath();c.arc(a[0],a[1],.095,0,7);st(OL,W*1.4)}
  sm(P);st(OL,W*1.2);fill(I.hair);for(let i=0;i<30;i++){const t=Math.PI*(1.02+.96*i/29),a=h(1.03*Math.cos(t),-.86+.9*Math.sin(t));c.beginPath();c.arc(a[0],a[1],.095,0,7);fill(I.hair)}
  for(let i=0;i<330;i++){const t=rn()*6.3,q=Math.sqrt(rn()),x=q*Math.cos(t)*1.02,y=-1.28+q*Math.sin(t)*.5;if(y>-.95)continue;const a=h(x,y);c.beginPath();c.arc(a[0],a[1],.045,t,t+3.6);st(rn()<.5?I.hh:'#33251f',.022)}}
 if(Math.abs(sn)>=.2)ear(side);
 return cv}
function back(id,q,N){const I=C[id],cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),U=N*.24;c.translate(N/2,N/2);c.scale(U,U);c.lineWidth=.1;c.strokeStyle=OL;c.lineJoin='round';const sn=Math.sin(q),hs=I.hs||id;
 for(const k of[-1,1]){c.beginPath();c.ellipse(k*1.03*Math.max(.7,Math.abs(Math.cos(q)))+sn*.1,.2,.15,.32,k*.15,0,7);c.stroke();c.fillStyle=I.sh;c.fill()}
 const P=()=>{c.beginPath();c.moveTo(-1,.1);c.bezierCurveTo(-1.16,-2.05*(hs=='buzz'?.95:1.08),1.16,-2.05*(hs=='buzz'?.95:1.08),1,.1);c.bezierCurveTo(.98,.75,.7,1.15,.45,1.4);c.lineTo(-.45,1.4);c.bezierCurveTo(-.7,1.15,-.98,.75,-1,.1);c.closePath()};
 P();c.stroke();c.fillStyle=I.skin;c.fill();c.save();P();c.clip();const a=hs=='buzz'?I.ba:1;c.globalAlpha=a;c.fillStyle=I.hair;if(hs!='M'&&hs!='quiff'&&hs!='slick'){c.filter='blur('+.12*U+'px)'}c.beginPath();c.moveTo(-1.4,-2);c.lineTo(1.4,-2);c.lineTo(1.4,.3);c.quadraticCurveTo(.8,.95,0,.98);c.quadraticCurveTo(-.8,.95,-1.4,.3);c.fill();c.filter='none';
 let z=5;const rn=()=>(z=(z*16807)%2147483647)/2147483647;if(hs!='buzz'){c.lineWidth=.028;c.lineCap='round';for(let i=0;i<260;i++){const x=(rn()*2-1)*1.05,y=-1.6+rn()*2.3;c.strokeStyle=rn()<.5?I.hh:I.hair;c.beginPath();c.moveTo(x,y);c.lineTo(x+.03,y+.17);c.stroke()}}
 c.globalAlpha=.22;c.fillStyle='#000';c.beginPath();c.moveTo(1.3,-1.6);c.quadraticCurveTo(.45,-.2,.35,1.5);c.lineTo(1.4,1.5);c.fill();c.restore();return cv}
const cache={};
return{ID:C,make,has:id=>id in C,draw(g,id,x,y,R,yaw,mood,rot=0){
 yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));const a=Math.abs(yaw);const bk=a>1.7;
 const q=bk?Math.round(yaw*8)/8:Math.round(Math.sign(yaw)*Math.min(a,.65)*20)/20,N=R>150?1000:R>60?520:280,k=id+q+(bk?'b':mood)+N;const im=cache[k]||(cache[k]=bk?(H4.altBack&&H4.altBack[id]||back)(id,q,N):(H4.alt&&H4.alt[id]||make)(id,q,mood,N));
 const u=1.14*R/1.72,s=u/.24;g.save();g.translate(x,y);g.rotate(rot);g.drawImage(im,-s/2,-s/2+(1.14*R-C[id].chin*u),s,s);g.restore()}}})();
const O='#10131c';
// ---------- caricature heads, yaw 0 = looking at camera
const HD={K:{s:'#ebb38b',h:'#2a1a12'},I:{s:'#da9d70',h:'#17110e'},h:{s:'#8a573b',h:'#1a120e'},n:{s:'#c08759',h:'#1a120e'},J:{s:'#d29c74',h:'#1a1310'},Y:{s:'#b57c54',h:'#1b1413'},E:{s:'#f3c6a6',h:'#e2b95a'},Z:{s:'#dba57c',h:'#1a120e'},L:{s:'#f1c19f',h:'#1a120e'},S:{s:'#e0a880',h:'#1a120e'},H:{s:'#83523a',h:'#1a120e'},N:{s:'#bb8058',h:'#1a120e'},M:{s:'#efb891',h:'#5a3520',b:'#8a4c2c'},R:{s:'#d99d6c',h:'#17110e'},
 a:{s:'#8a5a3c',h:'#1a1210'},b:{s:'#e9b991',h:'#8a5526'},c:{s:'#5e3a26',h:'#0f0c0b'},d:{s:'#dba57c',h:'#33211a'}};
const sh_=(h,k)=>{const n=parseInt(h.slice(1),16),q=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return`rgb(${q(n>>16)},${q(n>>8&255)},${q(n&255)})`};
function face(id,x,y,R,yaw,mood,rot=0){if(H4.has(id))return H4.draw(g,id,x,y,R,yaw,mood,rot);
 const D=HD[id]||HD.a,fc=Math.cos(yaw),sd=Math.sin(yaw),isR=id=='R',isM=id=='M',star=isR||isM,lw=Math.max(1.4,R*.065),front=fc>-.25,dk=sh_(D.s,-.2),dk2=sh_(D.s,-.42);
 g.save();g.translate(x,y);g.rotate(rot);g.lineJoin=g.lineCap='round';g.strokeStyle=O;g.lineWidth=lw;
 for(const s of[-1,1]){const th=yaw+s*1.5,ex=Math.sin(th)*R*.86;if(Math.cos(th)<-.75)continue;g.fillStyle=D.s;g.beginPath();g.ellipse(ex,R*.1,R*.14,R*.23,s*.12,0,7);g.fill();g.stroke();g.strokeStyle=dk2;g.lineWidth=lw*.7;g.beginPath();g.arc(ex,R*.08,R*.08,s>0?-1.4:1.7,s>0?1.4:4.6);g.stroke();g.strokeStyle=O;g.lineWidth=lw}
 // skull + jaw, jaw follows the yaw a little
 const J=sd*R*.12,path=()=>{g.beginPath();g.moveTo(-R*.8,-R*.3);g.bezierCurveTo(-R*.86,-R*1.2,R*.86,-R*1.2,R*.8,-R*.3);
  if(isR){g.bezierCurveTo(R*.82,R*.2,R*.78,R*.52,R*.64+J,R*.74);g.quadraticCurveTo(R*.4+J,R*1.1,R*.2+J,R*1.14);g.lineTo(-R*.2+J,R*1.14);g.quadraticCurveTo(-R*.4+J,R*1.1,-R*.64+J,R*.74);g.bezierCurveTo(-R*.78,R*.52,-R*.82,R*.2,-R*.8,-R*.3)}
  else{g.bezierCurveTo(R*.84,R*.35,R*.72,R*.72,R*.46+J,R*.96);g.quadraticCurveTo(J,R*1.24,-R*.46+J,R*.96);g.bezierCurveTo(-R*.72,R*.72,-R*.84,R*.35,-R*.8,-R*.3)}g.closePath()};
 path();g.fillStyle=D.s;g.fill();g.stroke();g.save();path();g.clip();const hx=sd*R*.38,rx=R*(.4+.31*Math.max(0,fc));
 if(!front){g.fillStyle=D.h;g.beginPath();g.moveTo(-R*1.2,-R*1.4);g.lineTo(R*1.2,-R*1.4);g.lineTo(R*1.2,R*(isR?.12:.38));g.quadraticCurveTo(0,R*(isR?.42:.72),-R*1.2,R*(isR?.12:.38));g.fill();
  if(isR){g.strokeStyle='rgba(23,17,14,.45)';g.lineWidth=R*.18;g.beginPath();g.moveTo(-R*.9,R*.2);g.quadraticCurveTo(0,R*.5,R*.9,R*.2);g.stroke()}}
 else{
  // cel shadow on the far cheek and under the jaw
  g.fillStyle=dk;g.beginPath();g.moveTo(R*1.1,-R*1.2);g.lineTo(R*.62,-R*.4);g.quadraticCurveTo(R*.72,R*.3,R*.42+J,R*.72);g.quadraticCurveTo(R*.2+J,R*1.0,-R*.3+J,R*1.05);g.lineTo(-R*.2,R*1.5);g.lineTo(R*1.2,R*1.5);g.fill();
  if(isM){const bd=(c,o)=>{g.fillStyle=c;g.beginPath();g.moveTo(-R*1.1,R*.0);g.lineTo(hx-rx*1.02,R*.02);g.quadraticCurveTo(hx-rx*.98,R*.42,hx-rx*.62,R*.5);g.quadraticCurveTo(hx-rx*.3,R*.42,hx,R*.42);g.quadraticCurveTo(hx+rx*.3,R*.42,hx+rx*.62,R*.5);g.quadraticCurveTo(hx+rx*.98,R*.42,hx+rx*1.02,R*.02);g.lineTo(R*1.1,0);g.lineTo(R*1.1,R*1.5);g.lineTo(-R*1.1,R*1.5);g.fill()};bd(D.b);
   g.save();g.globalAlpha=.28;g.fillStyle='#2a120a';g.beginPath();g.moveTo(R*.95,0);g.quadraticCurveTo(R*.6,R*.7,-R*.2+J,R*1.12);g.lineTo(R,R*1.4);g.fill();g.restore();
   g.strokeStyle='rgba(60,28,14,.5)';g.lineWidth=R*.035;for(let i=-3;i<=3;i++){const bx=hx+i*rx*.27;g.beginPath();g.moveTo(bx,R*(.98-Math.abs(i)*.05));g.lineTo(bx+R*.02*i,R*(1.08-Math.abs(i)*.07));g.stroke()}}
  if(isR){g.strokeStyle=dk;g.lineWidth=R*.05;for(const s of[-1,1]){const a=yaw+s*.95;if(Math.cos(a)<.2)continue;g.beginPath();g.moveTo(Math.sin(a)*R*.8,R*.3);g.quadraticCurveTo(Math.sin(a)*R*.72,R*.5,Math.sin(yaw+s*.6)*R*.8,R*.66);g.stroke()}
   g.fillStyle='rgba(40,25,18,.13)';g.beginPath();g.ellipse(hx,R*.95,rx*.95,R*.42,0,0,7);g.fill()}
  // hair cap with temples, soft shadow under the fringe
  const cap=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(-R*1.2,-R*1.4);g.lineTo(R*1.2,-R*1.4);g.lineTo(R*1.2,o+(isR?-R*.06:R*.04));g.lineTo(hx+rx*1.04,o+(isR?-R*.06:R*.04));g.quadraticCurveTo(hx+rx*1.04,o-R*.36,hx+rx*.84,o-R*(isR?.5:.44));
   if(isM){g.quadraticCurveTo(hx+rx*.4,o-R*.66,hx+rx*.12,o-R*.45);g.quadraticCurveTo(hx-rx*.35,o-R*.74,hx-rx*.86,o-R*.4)}else g.quadraticCurveTo(hx,o-R*.72,hx-rx*.84,o-R*(isR?.5:.44));
   g.quadraticCurveTo(hx-rx*1.04,o-R*.36,hx-rx*1.04,o+(isR?-R*.06:R*.04));g.lineTo(-R*1.2,o+(isR?-R*.06:R*.04));g.fill()};
  cap(R*.07,dk);cap(0,D.h);
  const px=a=>Math.sin(yaw+a)*R*.8,vis=a=>Math.cos(yaw+a)>.14,k=a=>Math.max(.3,Math.cos(yaw+a));
  for(const s of[-1,1]){const a=s*.43;if(!vis(a))continue;const ex=px(a),K=k(a),ey=-R*.01,ew=R*.185*K,eh=R*(mood==1?.095:.12);
   g.fillStyle=dk;g.beginPath();g.ellipse(ex,ey-R*.03,ew*1.3,eh*1.75,0,0,7);g.fill();
   const eye=()=>{g.beginPath();g.moveTo(ex-ew,ey+R*.01);g.quadraticCurveTo(ex,ey-eh*1.75,ex+ew,ey+R*.01);g.quadraticCurveTo(ex,ey+eh*1.45,ex-ew,ey+R*.01);g.closePath()};
   eye();g.fillStyle='#fff';g.fill();g.save();g.clip();g.fillStyle='#5b3519';g.beginPath();g.arc(ex+sd*R*.04,ey-R*.005,R*.1,0,7);g.fill();g.fillStyle='#120b08';g.beginPath();g.arc(ex+sd*R*.04,ey-R*.005,R*.052,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+sd*R*.04+R*.035,ey-R*.045,R*.028,0,7);g.fill();g.restore();
   g.strokeStyle=O;g.lineWidth=R*.055;g.beginPath();g.moveTo(ex-ew*1.05,ey+R*.01);g.quadraticCurveTo(ex,ey-eh*1.8,ex+ew*1.05,ey+R*.01);g.stroke();
   const ti=mood==1?-.03:mood==2?-.09:.045,yy=-R*(mood==1?.31:.25);g.fillStyle=isR?'#17110e':sh_(D.h,-.15);g.beginPath();const ix=ex-s*R*.2*K,ox=ex+s*R*.24*K;g.moveTo(ix,yy+R*ti);g.quadraticCurveTo(ex+s*R*.04,yy-R*(ti*.4+.08),ox,yy+R*.02-R*ti*.4);g.quadraticCurveTo(ex+s*R*.04,yy+R*.02,ix,yy+R*(ti+.1));g.closePath();g.fill()}
  if(vis(0)){const nx=px(0),K=k(0),d=sd>=0?1:-1;
   g.fillStyle=dk;g.beginPath();g.moveTo(nx-d*R*.02,-R*.08);g.quadraticCurveTo(nx+d*R*.1,R*.12,nx+d*R*.15,R*.27);g.quadraticCurveTo(nx+d*R*.05,R*.36,nx-d*R*.1*K,R*.32);g.quadraticCurveTo(nx+d*R*.03,R*.2,nx-d*R*.02,-R*.08);g.fill();
   g.strokeStyle=dk2;g.lineWidth=R*.045;g.beginPath();g.moveTo(nx-R*.12*K,R*.29);g.quadraticCurveTo(nx,R*.37,nx+R*.12*K,R*.29);g.stroke();
   const my=R*.63;
   if(mood==1){const w=R*(isR?.4:.35)*K,h=R*(isR?.3:.28);g.fillStyle='#4a1014';g.strokeStyle=isM?'#5a2a18':dk2;g.lineWidth=R*.05;g.beginPath();g.moveTo(nx-w,my-R*.09);g.quadraticCurveTo(nx,my+R*.01,nx+w,my-R*.09);g.quadraticCurveTo(nx+w*.75,my+h,nx,my+h);g.quadraticCurveTo(nx-w*.75,my+h,nx-w,my-R*.09);g.closePath();g.fill();g.stroke();g.save();g.clip();g.fillStyle='#cf4d52';g.beginPath();g.ellipse(nx,my+h,w*.6,h*.42,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(nx-w,my-R*.12);g.quadraticCurveTo(nx,my-R*.02,nx+w,my-R*.12);g.lineTo(nx+w*.86,my+R*.05);g.quadraticCurveTo(nx,my+R*.15,nx-w*.86,my+R*.05);g.fill();g.restore();
    g.strokeStyle=isM?'rgba(60,28,14,.6)':dk2;g.lineWidth=R*.04;for(const s of[-1,1]){g.beginPath();g.moveTo(nx+s*w*1.12,my-R*.18);g.quadraticCurveTo(nx+s*w*1.32,my,nx+s*w*1.14,my+R*.12);g.stroke()}}
   else{const q=mood==2?-.09:.085,w=R*.24*K;g.fillStyle=isM?'#c47a62':sh_(D.s,-.28);g.beginPath();g.moveTo(nx-w,my+R*.01);g.quadraticCurveTo(nx,my+R*(q+.17),nx+w,my+R*.01);g.quadraticCurveTo(nx,my+R*(q-.1),nx-w,my+R*.01);g.fill();g.strokeStyle='#4a1a14';g.lineWidth=R*.045;g.beginPath();g.moveTo(nx-w*1.05,my+R*.01);g.quadraticCurveTo(nx,my+R*q,nx+w*1.05,my+R*.01);g.stroke()}
   if(isR){g.strokeStyle=dk;g.lineWidth=R*.045;g.beginPath();g.arc(nx,R*1.12,R*.09,-2.4,-.7);g.stroke()}}
 }
 g.restore();path();g.lineWidth=lw;g.strokeStyle=O;g.stroke();
 if(star||id=='b'||id=='d'){const q=hx*.45,outer=()=>{g.beginPath();
   if(isR){g.moveTo(-R*.81,-R*.36);g.bezierCurveTo(-R*.9,-R*.8,-R*.8,-R*1.08,-R*.52+q,-R*1.14);g.quadraticCurveTo(-R*.32+q,-R*1.36,-R*.02+q,-R*1.33);g.quadraticCurveTo(R*.22+q,-R*1.5,R*.46+q,-R*1.33);g.quadraticCurveTo(R*.78,-R*1.3,R*.78,-R*1.02);g.quadraticCurveTo(R*.9,-R*.74,R*.81,-R*.36)}
   else{g.moveTo(-R*.82,-R*.2);g.bezierCurveTo(-R*.98,-R*.8,-R*.72,-R*1.12,-R*.35+q,-R*1.13);g.quadraticCurveTo(-R*.1+q,-R*1.3,R*.2+q,-R*1.16);g.bezierCurveTo(R*.7,-R*1.18,R*.98,-R*.8,R*.82,-R*.2)}};
  const cl2=()=>{outer();g.quadraticCurveTo(R*.76,-R*.62,q+R*.1,-R*(front?.72:.3));g.quadraticCurveTo(-R*.7,-R*.64,-R*.8,-R*.28);g.closePath()};
  cl2();g.fillStyle=D.h;g.fill();g.save();g.clip();g.fillStyle=sh_(D.h,.14);g.beginPath();g.ellipse(-R*.3+q,-R*1.0,R*.42,R*.2,-.35,0,7);g.fill();g.strokeStyle=sh_(D.h,-.45);g.lineWidth=R*.045;for(const z of[-.55,-.28,0,.27,.5]){g.beginPath();g.moveTo(z*R+q*.6,-R*.62);g.quadraticCurveTo((z+.02)*R+q,-R*.95,(z+.22)*R+q,-R*1.25);g.stroke()}g.restore();outer();g.lineWidth=lw;g.strokeStyle=O;g.stroke()}
 g.restore()}
