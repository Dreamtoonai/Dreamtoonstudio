// Body, arms, legs, hands, kits (KT), ball path
let T0=IN;SC.forEach(s=>{s.t0=T0;T0+=s.len});const END=2.0,TOTAL=T0+END;
SC.concat(IS).forEach(s=>s.pl.forEach(p=>{p.tab=[];let q=p.n;for(let i=0;i<=1100;i++){const t=-1+i/100,a=pos(p,t),b=pos(p,t+.01);q+=Math.hypot(b[0]-a[0],b[1]-a[1]);p.tab.push(q)}}));
function pos(pl,t){const a=pl.p;t=cl(t,a[0][0],a.at(-1)[0]-1e-4);let i=0;while(a[i+1][0]<=t)i++;const m=(j,c)=>{const p=a[Math.max(0,j-1)],q=a[Math.min(a.length-1,j+1)];return(q[c]-p[c])/(q[0]-p[0])},d=a[i+1][0]-a[i][0],u=(t-a[i][0])/d;
 return[1,2].map(c=>(2*u**3-3*u*u+1)*a[i][c]+(u**3-2*u*u+u)*d*m(i,c)+(-2*u**3+3*u*u)*a[i+1][c]+(u**3-u*u)*d*m(i+1,c))}
function drib(t){const p=S.pl[0],a=pos(p,t),b=pos(p,t+.05),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=.75+.25*Math.sin(t*10);return[a[0]+(b[0]-a[0])/d*k,.17,a[1]+(b[1]-a[1])/d*k]}
function ball(t){if(t>S.tg){const u=t-S.tg,z0=S.pl.length&&S.ball.at(-1)[4]?.at?S.ball.at(-1)[4][2]:0;if(u<.1)return[S.to[0],S.to[1],-u*18];return[S.to[0]*(1-Math.min(u,.8)*.12),Math.max(.17,S.to[1]-4.9*(u-.1)**2),-1.8+Math.min(u,.8)*.6]}
 for(const q of S.ball){if(t>q[2])continue;if(q[0]=='d')return drib(t);if(q[0]=='p')return q[3];const u=cl((t-q[1])/(q[2]-q[1]));let a,e,h,cv;if(q[0]=='f'){a=drib(q[1]);e=[...S.to,0];h=q[3];cv=q[4]}else{a=q[3][0]||q[3][2]?q[3]:drib(q[1]);e=q[2]==S.tg?[...S.to,0]:q[4];h=q[5];cv=q[6]||0}
  return[L(a[0],e[0],u)+Math.sin(u*Math.PI)*cv,L(a[1],e[1],u)+h*4*u*(1-u),L(a[2],e[2],u)]}return[...S.to,0]}
const KT=[['#8fd0f7','#0f2f6e','#ffffff','#14264f','#ffffff'],['#d9202c','#ffffff','#0b7a43','#ffffff','#a3141d'],['#f5c231','#1b1b22','#1b1b22','#f5c231','#f5c231'],['#36c275','#0d1b14','#0d1b14','#36c275','#36c275'],['#f7f8fb','#1a2a55','#f7f8fb','','#f7f8fb'],['#d3202e','#ffffff','#d3202e','','#d3202e'],['#6fb7ea','#141a2c','#15182a','','#15182a'],['#d8202b','#ffffff','#ffffff','','#d8202b','#ffffff'],['#ffd92e','#0c7a43','#2458c4','','#ffffff'],['#39415a','#ffffff','#262c40','','#39415a']]; // shirt,num,shorts,?,socks
function player(pl,t,o={}){
 const star=H4.has(pl.id),kt=pl.kt??pl.k;const a=o.at||pos(pl,t),b=o.at||pos(pl,t+.04);const vx=(b[0]-a[0])/.04,vz=(b[1]-a[1])/.04,sp=Math.hypot(vx,vz),B=o.at?[0,0,0]:ball(t);
 const BD=({M:[.99,1.02,1.04],R:[1.05,1.09,1.12],N:[1,1.1,1.14],H:[1.06,1.04,1.02],L:[1.05,1.08,1.08],S:[1,1.06,1.08],Z:[1.03,1.05,1.04]})[pl.id]||[1,1,1];let hd=Math.atan2(vx,vz);const tb=Math.atan2(B[0]-a[0],B[2]-a[1]);if(sp<1.5||pl.k>1)hd=tb;if(pl.wall)hd=0;if(o.hd!==undefined)hd=o.hd;
 const j=pl.jump,hop=o.hop??(j&&t>j[0]&&t<j[1]?Math.sin((t-j[0])/(j[1]-j[0])*Math.PI)*j[2]:0),air=o.at?0:hop>.02?1:0;
 let bk=0;if(pl.bike&&!o.at){const u=(t-pl.bike[0])/(pl.bike[1]-pl.bike[0]);if(u>0)bk=u<1?ss(u/.42):1;hd=t>.8?L(Math.atan2(vx,vz),.15,ss((t-.7)/.3)):hd;if(t>.95)hd=.15}
 const bikeUp=bk&&t<pl.bike[1]?Math.sin(cl((t-pl.bike[0])/(pl.bike[1]-pl.bike[0]))*Math.PI)*.95:0;
 const f=[Math.sin(hd),0,Math.cos(hd)],r=[f[2],0,-f[0]],run=o.run??(o.at?0:cl(sp/6)*(air||bk?0:1));
 const ph=o.ph??(pl.tab?pl.tab[cl(Math.round((t+1)*100),0,1100)|0]*1.75:0);
 const gk=pl.k>1&&!o.at,dive=gk?ss((t-(S.tg-.5))/.4)*(pl.rush?.0:1):0,spread=pl.rush?ss((t-1.7)/.25):0;
 const slide=pl.sl?ss((t-pl.sl+.15)/.2)*(1-ss((t-pl.sl-.7)/.3)):0;
 const bob=o.at?Math.sin(t*5+pl.n)*.012:Math.abs(Math.sin(ph))*.07*run,hipY=.95+bob+hop-slide*.55-(o.crouch||0)*.12;
 const M=(R,U,F)=>{R*=BD[0];U*=BD[0];F*=BD[0];let u,ff,rr=R;if(bk){const an=-bk*(t<pl.bike[1]?1.75:1.5),c=Math.cos(an),n=Math.sin(an);const drop=t>1.75?ss((t-1.75)/.25)*.62:0;u=hipY+bikeUp-drop+U*c-F*n;ff=F*c+U*n}
  else{const ln=run*.16-slide*.9;ff=F+U*Math.sin(ln);u=hipY+U*Math.cos(ln)}
  if(dive){const s=(S.to[0]-a[0])*r[0]>0?1:-1,an=dive*1.3,c=Math.cos(an),n=Math.sin(an),q=rr*s,u2=u*c-q*n;rr=(q*c+u*n)*s;u=u2+Math.sin(cl((t-S.tg+.5)/.8)*Math.PI)*.85+.2*dive}
  u+=(BD[0]-1)*.93*(1-dive);return[a[0]+r[0]*rr+f[0]*ff,o.sky?u:Math.max(.05,u),a[1]+r[2]*rr+f[2]*ff]};
 // world point -> the local units of M (only for poses with o.hand / o.foot)
 const inv=w=>{const x=w[0]-a[0],z=w[2]-a[1];return[(x*r[0]+z*r[2])/BD[0],(w[1]-hipY-(BD[0]-1)*.93)/BD[0],(x*f[0]+z*f[2])/BD[0]]};
 const ik=(A,T,l1,l2,bend)=>{let d=T.map((v,i)=>v-A[i]),m=Math.hypot(...d)||1e-6;const mx=(l1+l2)*.995;if(m>mx){T=A.map((v,i)=>v+d[i]/m*mx);m=mx;d=T.map((v,i)=>v-A[i])}const n=d.map(v=>v/m),q=(l1*l1-l2*l2+m*m)/(2*m),h=Math.sqrt(Math.max(0,l1*l1-q*q)),k=bend[0]*n[0]+bend[1]*n[1]+bend[2]*n[2];let b=bend.map((v,i)=>v-n[i]*k);const bm=Math.hypot(...b)||1;b=b.map(v=>v/bm);return[A.map((v,i)=>v+n[i]*q+b[i]*h),T]};
 const sh=P([a[0],o.sky?hipY:0,a[1]]);if(!sh)return;const Z=sh[2],lw=Math.max(1.6,Z*.02);
 if(!o.sky){const gs=g;if(g===LX)g=LMAIN;for(const[dx,al,w]of[[0,.38,1],[-.28,.16,1.25],[.28,.16,1.25]]){g.fillStyle=`rgba(0,25,8,${al})`;g.beginPath();g.ellipse(sh[0]+dx*Z,sh[1],Z*(.34+dive*.5)*w,Z*.1,0,0,7);g.fill()}g=gs}
 let kick=null;const kk=pl===S.pl[0]&&S.kick&&!o.at?S.kick[0]:pl.kick;if(kk&&!o.at&&t>kk-.28&&t<kk+.4)kick=t<kk?L(0,-1.15,ss((t-kk+.28)/.18))+(t>kk-.1?L(0,1.9,(t-kk+.1)/.1):0):1.2*(1-ss((t-kk)/.4));
 const leg=s=>{if(o.foot){const A=[s*.1,0,0],[k,q]=ik(A,inv(o.foot(s)),.46,.45,[s*.75,.1,1]);return[M(...A),M(...k),M(...q),M(q[0]+s*.05,q[1]-.045,q[2]+.17)]}let th=Math.sin(ph+(s>0?0:Math.PI))*.95*run,kn=(.25+.95*Math.max(0,Math.cos(ph+(s>0?0:Math.PI))))*run+.08,sp=o.stance?s*.16:0;
  if(kick!==null&&s>0){th=kick;kn=kick<0?1.1:.1}if(slide){th=L(th,s>0?1.45:.9,slide);kn=L(kn,s>0?.05:1.2,slide)}if(dive){th=L(th,s>0?.4:-.2,dive);kn=.6}
  if(air&&!o.at){th=s>0?-.25:.15;kn=s>0?1.1:.7}
  if(bk){const u=(t-pl.bike[0])/(1.45-pl.bike[0]);th=s>0?L(-.3,1.5,ss((u-.45)/.55)):L(1.5,.3,ss((u-.35)/.6));kn=s>0?L(1.3,.05,ss((u-.5)/.45)):.6;if(t>1.9){th=.7;kn=1}}
  const k=[s*.12+sp*.5,-Math.cos(th)*.46,Math.sin(th)*.46],q=[s*.115+sp,k[1]-Math.cos(th-kn)*.45,k[2]+Math.sin(th-kn)*.45];return[M(s*.1,0,0),M(...k),M(...q),M(q[0]+(o.stance?s*.05:0),q[1]-.025,q[2]+.17)]};
 const arm=s=>{if(o.hand){const A=[s*.235*BD[1]/BD[0],.51,0],[k,q]=ik(A,inv(o.hand(s)),.3,.29,o.elbow||[s,-.55,.1]);return[M(...A),M(...k),M(...q)]}const th=-Math.sin(ph+(s>0?0:Math.PI))*.85*run,m=(x,y,u)=>x.map((v,i)=>L(v,y[i],u));let e=[s*.34,.52-Math.cos(th)*.3,Math.sin(th)*.29],h=[s*(.36-.08*run),e[1]-.25*(1-run)+.06*run,e[2]+.25*run+.05];
  const to=(E,Hh,u)=>{e=m(e,E,u);h=m(h,Hh,u)};
  if(pl.wall&&!o.at)to([s*.36,.2,.15],[s*.07,-.02,.24],1);if(air&&!pl.wall&&!o.wide)to([s*.55,.6,-.1],[s*.75,.75,.05],1);if(bk)to([s*.6,.35,-.1],[s*.85,.15,-.2],bk);if(dive)to([s*.3,.8,.05],[s*.2,1.15,.05],dive);if(spread)to([s*.6,.5,.1],[s*.95,.6,.15],spread);
  if(o.up)to([s*.4,.76,.05],[s*.36,1.05,.1],o.up);if(o.wide)to([s*.54,.6,0],[s*.86,.72,.06],o.wide);if(o.siu)to([s*.44,.26,-.1],[s*.62,.03,-.2],o.siu);if(o.hips)to([s*.5,.27,-.08],[s*.235,.05,-.0],o.hips);
  return[M(s*.235*BD[1],.51,0),M(...e),M(...h)]};
 const [jr,nc,so,,sk,sl_]=KT[kt],jl=sl_||jr,D=HD[pl.id];g.lineCap=g.lineJoin='round';
 const L3=(a,b,t)=>a.map((v,i)=>L(v,b[i],t)),mu=BD[2];
 // tapered, cel-shaded limb: list of [3D point, radius]
 const band=(a,b,t,w,h,col)=>{const p=P(L3(a,b,t-h)),q=P(L3(a,b,t));if(!p||!q)return;g.strokeStyle=col;g.lineCap='butt';g.lineWidth=w*2*Z;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();g.lineCap='round'};
 const limb=(pr,col,cut,no)=>{const q=pr.map(([p,w])=>{const v=P(p);return v&&[v[0],v[1],w*Z]});if(q.some(v=>!v))return;
  const draw=(e,ox,oy,kr)=>{q.forEach((v,i)=>{const R=v[2]*kr+e;if(!(cut&&i==q.length-1)){g.beginPath();g.arc(v[0]+ox*v[2],v[1]+oy*v[2],R,0,7);g.fill()}if(i){const u=q[i-1],Q=u[2]*kr+e,dx=v[0]-u[0],dy=v[1]-u[1],m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m,X=cut&&i==q.length-1?e/m:0;g.beginPath();g.moveTo(u[0]+ox*u[2]+nx*Q,u[1]+oy*u[2]+ny*Q);g.lineTo(v[0]+dx*X+ox*v[2]+nx*R,v[1]+dy*X+oy*v[2]+ny*R);g.lineTo(v[0]+dx*X+ox*v[2]-nx*R,v[1]+dy*X+oy*v[2]-ny*R);g.lineTo(u[0]+ox*u[2]-nx*Q,u[1]+oy*u[2]-ny*Q);g.fill()}})};
  if(!no){g.fillStyle=O;draw(lw,0,0,1)}g.fillStyle=sh_(col,-.24);draw(0,0,0,1);g.fillStyle=col;draw(0,-.2,-.06,.78)};
 const vd=[C.p[0]-a[0],C.p[2]-a[1]],vl=Math.hypot(...vd),fc=(f[0]*vd[0]+f[2]*vd[1])/vl,sd=f[0]*C.r[0]+f[2]*C.r[2],near=(r[0]*vd[0]+r[2]*vd[1])>0?1:-1;
 // several joined shapes sharing one outline: [[[p,r],...],...]
 const multi=(shapes,col,ow=lw)=>{const Q=shapes.map(s=>s.map(([p,w])=>{const v=P(p);return v&&[v[0],v[1],w*Z]}));if(Q.some(s=>s.some(v=>!v)))return;
  const pass=(e,ox,oy,kr)=>Q.forEach(q=>q.forEach((v,i)=>{const R=v[2]*kr+e;g.beginPath();g.arc(v[0]+ox*v[2],v[1]+oy*v[2],R,0,7);g.fill();if(i){const u=q[i-1],r0=u[2]*kr+e,dx=v[0]-u[0],dy=v[1]-u[1],m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m;g.beginPath();g.moveTo(u[0]+ox*u[2]+nx*r0,u[1]+oy*u[2]+ny*r0);g.lineTo(v[0]+ox*v[2]+nx*R,v[1]+oy*v[2]+ny*R);g.lineTo(v[0]+ox*v[2]-nx*R,v[1]+oy*v[2]-ny*R);g.lineTo(u[0]+ox*u[2]-nx*r0,u[1]+oy*u[2]-ny*r0);g.fill()}}));
  g.fillStyle=O;pass(ow,0,0,1);g.fillStyle=sh_(col,-.27);pass(0,0,0,1);g.fillStyle=col;pass(0,-.2,-.08,.77);g.fillStyle=sh_(col,.2);g.save();g.globalAlpha*=.45;pass(0,-.42,-.16,.26);g.restore()};
 const V=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),df=(a,b)=>a.map((v,i)=>v-b[i]),dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nz=a=>{const m=Math.hypot(...a)||1;return a.map(v=>v/m)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const ink=(pts,w,col)=>{const q=pts.map(P);if(q.some(v=>!v))return;g.strokeStyle=col;g.lineWidth=Math.max(1,w*Z);g.lineCap='round';g.beginPath();g.moveTo(q[0][0],q[0][1]);if(q.length==3)g.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]);else for(const v of q.slice(1))g.lineTo(v[0],v[1]);g.stroke()};
 const crease=sh_(D.s,-.48);
 // ---- hand: palm, four jointed fingers and a thumb. open 0 = relaxed curl, 1 = spread
 const hand=(e,h,s,open,col,big)=>{let d=nz(df(h,e));if(o.hips)d=nz(V(V(f.map(v=>v*.75),r,-s*.28),[0,1,0],-.55));let t=nz(V(f,d,-dt3(f,d)));if(Math.abs(dt3(f,d))>.93)t=nz(V([0,1,0],d,-d[1]));let n=cr(d,t);if(dt3(n,r)*s>0)n=n.map(v=>-v);if(o.up||o.wide||(gk&&(dive||spread))){n=nz(V(f,d,-dt3(f,d)));t=cr(n,d);const want=o.wide||spread?[0,1,0]:r.map(v=>-v*s);if(dt3(t,want)<0)t=t.map(v=>-v)}
  const K=big*(star?1.16:1),pal=[],at=(a,b,c)=>V(V(V(h,d,a*K),t,b*K),n,c*K);
  const F=[];[[.036,1.0,.17],[.012,1.1,.05],[-.012,1.03,-.06],[-.035,.82,-.19]].forEach(([b,l,sp])=>{const c1=L(.75,.08,open),c2=L(1.55,.2,open),S_=sp*L(.25,1.25,open),b0=at(.088,b,0);const v1=(an)=>V(V(d.map(v=>v*Math.cos(an)*Math.cos(S_)),n,Math.sin(an)),t,Math.sin(S_)*Math.cos(an));
    const m=V(b0,v1(c1),.046*l*K),k=V(m,v1(c1+c2*.6),.032*l*K),z=V(k,v1(c1+c2),.024*l*K);F.push([[at(.05,b*.9,0),.0165*K],[b0,.0165*K],[m,.0155*K],[k,.0142*K],[z,.0115*K]])});
  const th=[[at(.02,.03,.004),.02*K],[at(.05,L(.052,.072,open),L(.02,.006,open)),.0175*K],[at(L(.086,.078,open),L(.055,.108,open),L(.036,.01,open)),.0155*K],[at(L(.108,.094,open),L(.045,.13,open),L(.046,.012,open)),.0125*K]];
  const palm=[[[h,.03*K],[at(.03,.012,0),.036*K],[at(.075,.02,0),.031*K]],[[h,.03*K],[at(.035,-.012,0),.034*K],[at(.075,-.018,0),.029*K]]];
  const out=dt3(n,df(C.p,h))<0,ow=lw*.62;
  if(Z<95){multi([...palm,...F.map(q=>q.slice(1)),th],col,ow);return}
  // fingers nearest the lens go last, each with its own line so they read separately
  multi(palm,col,ow);const zz=q=>vw(q[2][0])[2];F.sort((a,b)=>zz(b)-zz(a)).forEach(q=>multi([q],col,ow*.75));multi(palm.map(q=>q.map(([p,w])=>[p,w*.93])),col,0);
  multi([th],col,ow*.75);multi([[th[0],[L3(th[0][0],th[1][0],.5),.019*K]]],col,0);
  if(out)for(const q of F)ink([V(q[1][0],t,-.007*K),V(q[1][0],t,.007*K)],.006,crease);else ink([at(.07,.03,.03),at(.045,.0,.034),at(.02,.012,.03)],.006,crease)};
 const dl=s=>{const q=leg(s),k=q[1],an=q[2],tk=nz(df(k,q[0])),sn_=nz(df(an,k)),toe=q[3],ft=nz(df(toe,an)),bt=star?'#ffd84a':'#2b303b';
  const back=nz(V(cr(r,sn_),[0,0,0]));const cb=dt3(back,f)>0?back.map(v=>-v):back;
  // bare leg in one piece: thigh, knee, calf
  multi([[[q[0],.11*mu],[L3(q[0],k,.4),.104*mu],[L3(q[0],k,.78),.078*mu],[k,.068*mu],[L3(k,an,.14),.061*mu],[V(L3(k,an,.33),cb,.016),.078*mu],[V(L3(k,an,.52),cb,.01),.066*mu],[L3(k,an,.8),.045],[an,.041]]],D.s);
  // knee cap
  {const kf=V(k,cb,-.045);if(dt3(df(C.p,k),cb)<0||Z<60){ink([V(V(kf,r,-.034),sn_,.012),V(kf,sn_,.052),V(V(kf,r,.034),sn_,.012)],.011,crease);ink([V(V(kf,r,-.028),tk,-.03),V(kf,tk,-.05),V(V(kf,r,.02),tk,-.036)],.007,crease)}else ink([V(k,r,-.04),V(k,sn_,.012),V(k,r,.04)],.009,crease)}
  // sock over the calf, turned-down top and ribs
  multi([[[V(L3(k,an,.24),cb,.012),.079*mu],[V(L3(k,an,.38),cb,.015),.083*mu],[V(L3(k,an,.55),cb,.009),.069*mu],[L3(k,an,.8),.05],[an,.046]]],sk);
  band(k,an,.33,.083*mu,.085,sh_h(sk));ink([V(L3(k,an,.45),cb,.03),L3(k,an,.62),V(L3(k,an,.84),cb,.01)],.008,'rgba(10,14,40,.28)');
  // boot: heel, arch, toe box, sole, studs, laces
  const up_=nz(V([0,1,0],ft,-ft[1])),sd_=cr(up_,ft),B_=(a,b,c=0)=>V(V(V(an,ft,a),up_,b),sd_,c);
  const sole=[-.05,.02,.1,.18,.225].map((a,i)=>B_(a,[-.052,-.058,-.055,-.05,-.036][i]));
  for(const a of[-.035,.0,.12,.165,.2])multi([[[B_(a,-.066),.011],[B_(a,-.084),.008]]],'#c9ced9',lw*.45);
  multi([[[B_(-.045,-.012),.044],[B_(-.03,.02),.044],[B_(.03,.002),.05],[B_(.09,-.016),.046],[B_(.155,-.024),.041],[B_(.21,-.032),.03]]],bt);
  {const p=sole.map(P);if(!p.some(v=>!v)){g.lineJoin='round';for(const[w,co]of[[.036,O],[.02,'#ffffff']]){g.strokeStyle=co;g.lineWidth=w*Z;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.stroke()}}}
  for(let i=0;i<4;i++)ink([B_(.045+i*.026,.044-i*.011,-.02),B_(.055+i*.026,.046-i*.011,.02)],.008,star?'#15171f':'#ffffff');
  const cs=dt3(sd_,df(C.p,an))>0?1:-1;ink([B_(.02,-.03,cs*.045),B_(.07,.012,cs*.04)],.013,star?'#15171f':'#ffffff');
  ink([B_(-.045,.045),B_(-.005,.052),B_(.03,.044)],.01,O);
  // shorts leg with hem and fold
  limb([[q[0],.122*mu],[L3(q[0],k,.35),.13*mu],[L3(q[0],k,.7),.13*mu]],so,1);band(q[0],k,.7,.128*mu,.05,so=='#ffffff'||so=='#f7f8fb'?'#c8d0e2':sh_(so,.25));ink([V(L3(q[0],k,.12),r,s*.05),L3(q[0],k,.36),V(L3(q[0],k,.6),r,s*.05)],.009,'rgba(8,14,44,.3)')};
 const da=s=>{const q=arm(s),e=q[1],h=q[2],gl_=pl.k>1,ua=nz(df(e,q[0])),fa=nz(df(h,e));if(o.part=='top'){hand(e,h,s,o.grip?o.grip(s):.12,D.s,1.12);if(star&&s<0)band(e,h,.95,.034,.09,'#ffffff');return}
  // the whole arm in one piece: biceps, elbow, forearm, wrist
  const el=nz(V(ua,fa,-1)),bend=1-dt3(ua,fa);
  multi([[[q[0],.076*mu],[L3(q[0],e,.35),.066*mu],[V(L3(q[0],e,.62),el,-.008*Math.min(1,bend*3)),.067*mu],[L3(q[0],e,.86),.052*mu],[V(e,el,.006*Math.min(1,bend*3)),.049*mu],[L3(e,h,.22),.057*mu],[L3(e,h,.45),.05*mu],[L3(e,h,.8),.034],[h,.031]]],D.s);
  if(bend>.12)ink([V(L3(e,h,.1),el,-.034),V(e,el,-.012),V(L3(q[0],e,.9),el,-.036)],.009,crease);else ink([V(e,r,-.022),V(e,fa,.012),V(e,r,.022)],.007,crease);
  ink([V(L3(e,h,.18),el,.03),L3(e,h,.38),L3(e,h,.62)],.006,'rgba(60,20,10,.28)');
  const op=o.grip?o.grip(s):gl_?1:o.up?.95:o.wide?1:o.hips?.25:air?.75:pl.wall&&!o.at?.1:.12;
  if(gl_)multi([[[L3(e,h,.82),.044],[h,.043]]],'#e8edf7');
  hand(e,h,s,op,gl_?'#ffffff':D.s,gl_?1.5:1.12);
  if(star&&s<0)band(e,h,.95,.034,.09,'#ffffff');
  limb([[q[0],.09*mu],[L3(q[0],e,.3),.094*mu],[L3(q[0],e,.66),.092*mu]],jl,1);
  band(q[0],e,.66,.091*mu,.08,kt==0?'#ffffff':jl=='#ffffff'?'#d8202b':sh_h(jl));ink([V(L3(q[0],e,.15),r,s*.03),L3(q[0],e,.35),V(L3(q[0],e,.55),r,s*.05)],.008,'rgba(8,14,44,.25)')};
 if(!P(M(0,.52,0)))return;
 // torso as an elliptical body: [height, half width, half depth]
 const LV=[[-.1,.175,.125],[.03,.158,.112],[.16,.162,.11],[.32,.2*BD[1],.128*mu],[.44,.225*BD[1],.128*mu],[.52,.2*BD[1],.1],[.57,.1,.075]];
 const tr=LV.map(([u,w,d])=>{const p=P(M(0,u,0));return p&&[p[0],p[1],Z*Math.hypot(w*fc,d*sd)]});if(tr.some(v=>!v))return;
 const ax=[tr[6][0]-tr[0][0],tr[6][1]-tr[0][1]],am=Math.hypot(...ax)||1,nr=[-ax[1]/am,ax[0]/am]; // screen-right normal of the spine
 const at=(i,q)=>[tr[i][0]+nr[0]*tr[i][2]*q,tr[i][1]+nr[1]*tr[i][2]*q];
 const cv=(pts,first)=>{if(first)g.moveTo(...pts[0]);else g.lineTo(...pts[0]);for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];g.quadraticCurveTo(pts[i][0],pts[i][1],m[0],m[1])}g.lineTo(...pts.at(-1))};
 const tp=()=>{g.beginPath();cv(LV.map((_,i)=>at(i,1)),1);cv(LV.map((_,i)=>at(6-i,-1)));g.closePath()};
 const yaw=Math.atan2(sd,fc),wrap=(th)=>[Math.sin(yaw+th),Math.cos(yaw+th)];
 const drawTorso=()=>{
  // pelvis of the shorts
  limb([[M(-.07,.0,0),.125*mu],[M(.07,.0,0),.125*mu]],so);
  limb([[M(0,.5,0),.078*mu],[M(0,.74,.03),.064*mu]],sh_h2(D.s));
  tp();g.lineWidth=lw*2;g.strokeStyle=O;g.stroke();g.fillStyle=jr;g.fill();g.save();tp();g.clip();
  if(kt==0)for(let i=0;i<7;i++){const[x,c]=wrap(i*Math.PI*2/7+(i?0:0));if(c<.05)continue;g.strokeStyle='#ffffff';g.lineCap='butt';g.lineWidth=Z*.082*Math.max(.2,c);g.beginPath();cv(LV.map((_,k)=>at(k,x)),1);g.stroke()}
  if(kt==1){for(const th of[-1.57,1.57]){const[x,c]=wrap(th);if(c<-.05)continue;g.strokeStyle='#8f1019';g.lineWidth=Z*.05*Math.max(.3,c);g.beginPath();cv(LV.slice(0,5).map((_,k)=>at(k,x*.98)),1);g.stroke()}}
  // number
  {const bk2=fc<0,[x,c]=wrap(bk2?Math.PI:0);if(c>.3){const p=at(3,x*.85),q=at(2,x*.85),m=[L(q[0],p[0],bk2?.75:.35),L(q[1],p[1],bk2?.75:.35)];g.save();g.translate(...m);g.rotate(Math.atan2(nr[1],nr[0]));g.scale(c,1);g.font='400 '+Z*(bk2?.265:.2)+'px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=Z*.035;g.strokeStyle=kt==0?'#fff':jr;g.strokeText(pl.n,0,0);g.fillStyle=nc;g.fillText(pl.n,0,0);g.restore()}}
  // shadow side, chest and cloth folds
  g.fillStyle='rgba(8,14,44,.2)';g.beginPath();cv(LV.map((_,k)=>at(k,k<3?.38:.52)),1);cv(LV.map((_,k)=>at(6-k,1.4)));g.fill();
  g.strokeStyle='rgba(8,14,44,.24)';g.lineWidth=Z*.013;g.lineCap='round';for(const[i,j,u,w]of[[1,2,-.85,-.3],[1,2,.8,.35],[0,1,-.5,-.1]]){g.beginPath();g.moveTo(...at(i,u));g.quadraticCurveTo(...at(i,(u+w)/2),...at(j,w));g.stroke()}
  if(fc>.3){const x=wrap(0)[0];g.strokeStyle='rgba(8,14,44,.16)';g.lineWidth=Z*.014;for(const s of[-1,1]){g.beginPath();g.moveTo(...at(4,cl(x*.5+s*.72,-.95,.95)));g.quadraticCurveTo(...at(3,cl(x*.6+s*.5,-.95,.95)),...at(3,x*.7+s*.1));g.stroke()}}
  g.restore();
  // neck and collar
  const cp=at(6,0),cq=wrap(0)[0]*tr[6][2]*.5;if(fc>-.2){g.fillStyle=sh_h2(D.s);g.beginPath();g.ellipse(cp[0]-nr[0]*0,cp[1],tr[6][2]*.95,Z*.055,Math.atan2(nr[1],nr[0]),0,7);g.fill()}
  g.strokeStyle=O;g.lineWidth=Z*.032+lw;g.beginPath();g.ellipse(cp[0],cp[1],tr[6][2]*.98,Z*.045,Math.atan2(nr[1],nr[0]),fc>-.2?0:Math.PI,fc>-.2?Math.PI:Math.PI*2);g.stroke();g.strokeStyle=kt==0?'#ffffff':kt==8?'#0c7a43':sh_h(jr);g.lineWidth=Z*.03;g.stroke()};
 const drawHead=()=>{const hp=P(M(0,pl.id=='H'?.915:star?.94:.93,.04)),np=P(M(0,.6,0));if(!hp||!np)return;
  const hz=pl.hz||1,hR=Z*(star?.295:.195);face(pl.id,hp[0]+(hp[0]-np[0])/(Math.hypot(hp[0]-np[0],hp[1]-np[1])||1)*hR*(hz-1)*.95,hp[1]+(hp[1]-np[1])/(Math.hypot(hp[0]-np[0],hp[1]-np[1])||1)*hR*(hz-1)*.95,hR*hz,Math.atan2(sd,fc)+(o.hyaw||0),o.mood??(t>S.tg+.05?((pl.k==0)==(S.w=='M')&&pl.k<2?1:2):0),Math.atan2(hp[1]-np[1],hp[0]-np[0])+Math.PI/2+(o.tilt||0))};
 if(o.part=='top'){da(-near);da(near);drawHead();return}
 da(-near);dl(-near);dl(near);drawTorso();if(o.part=='body'){da(near);return}
 if(o.up){drawHead();da(near)}else{da(near);drawHead()}
}
