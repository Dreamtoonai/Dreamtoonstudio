// 2006. The man on television winks at the boy on the sofa.
const T={look:.55,smirk:.75,wink:1.35,freeze:1.5,turn:1.95,point:2.2,dad:2.75,act:2.8,shrug:3.35,wink2:3.95,both:4.35,laugh:4.6};
const C_=[0,5.1,7.5,9.9,12.1,14.5],KN=18.5,CUT=C_.slice(1),CAST=[],CAP=[];
KT.push(['#d8232f','#ffd84a','#1b2f6b','','#1b2f6b']);const KY=KT.length-1;
const TX=.1,TY=2.72,TZ=-1.0,TS=.99;
// on the screen: Ronaldo left of Messi, waiting for the match to start
function tv06(V){setCam([0,1.62,2.55],[0,1.62,0],1380);const down=at(V,T.look,T.look+.25)*(1-at(V,T.act,T.act+.12))+at(V,T.wink2-.3,T.wink2-.1),in_=at(V,T.act,T.act+.12)*(1-at(V,T.wink2-.35,T.wink2-.1));
 const lean=down*.07,br=Math.sin(V*2.6)*.006,sq=hit_(V,T.act)*.05;
 const R={id:'RC',kt:1,n:7,k:.95,x:-.37-lean*.3,z:.1+lean,hd:.12,hyaw:.3,tilt:-.09*down+.015*Math.sin(V*1.7),h:br-sq,hand:s=>[-.37+s*(.3+.03*in_),.93+br*2,.2],
  ex:{gx:-.75*down+.3*in_,gy:.6*down-.3*in_,sm:key([[T.smirk,0],[T.smirk+.4,.9],[T.act,.9],[T.act+.12,0],[T.wink2-.3,0],[T.wink2+.2,1]],V),so:key([[0,.2],[T.smirk,.2],[T.smirk+.4,.7],[T.act,.7],[T.act+.1,0],[T.wink2,.8]],V),br:.4*hit_(V,T.wink-.25)+.5*in_,bl:lids(V,[.3,T.act+.02,3.3,5.0],T.wink),jo:key([[T.laugh,0],[T.laugh+.35,.9]],V)}};
 const look=at(V,T.wink+.15,T.wink+.35)*(1-at(V,T.act-.05,T.act+.1)),wk=at(V,T.wink2-.35,T.wink2-.1);
 const M={id:'MC',kt:0,n:10,k:.92,x:.45,z:-.08,hd:-.12,hyaw:-.3,tilt:.02*Math.sin(V*1.9+1)+.07*wk,h:.05-br,hand:s=>[.45+s*.31,.93-br*2,.12],
  ex:{gx:.4*look-.5*wk+.1*Math.sin(V*2)*(1-look),gy:.1*look+.5*wk-.2*in_,sm:Math.max(.5*look,key([[T.wink2-.3,0],[T.wink2+.1,1]],V)),so:.7*Math.max(look,wk),br:.9*look,wi:.4*look,bl:lids(V,[.95,2.6,3.2,5.1],T.wink2),jo:key([[T.laugh+.1,0],[T.laugh+.45,.8]],V)}};
 act(M,V);act(R,V);
 for(const[t,p]of[[T.wink,R],[T.wink2,M]]){const e=(V-t+.04)/.42;if(e>0&&e<1){const q=P([p.x+.2,2.08-(p==M?.12:0)+.12*e,.3]);g.fillStyle='#fffbe0';g.save();g.translate(q[0],q[1]);g.rotate(e*1.4);const r=95*Math.sin(e*3.14);g.shadowColor='#ffe48a';g.shadowBlur=30;star5_(0,0,r);g.restore()}}}
const hit_=(V,t,d=.22)=>V>t&&V<t+d?Math.sin((V-t)/d*Math.PI):0;
function film06(V){const push=key([[0,3.02],[T.wink,2.8],[T.freeze+.5,2.8],[5.6,2.95]],V),cx=.02+.004*Math.sin(V*1.3);
 tele(V,()=>tv06(V));setCam([cx,2.03,push],[cx,2.03,0],1380);wallA(V,2006);
 // cabinet and a standing lamp
 flat(TX,1.2,TZ-.1,()=>{box(-1.15,.42,2.3,.9,.03,'#6f4227',O,.05);box(-1.08,.5,1.02,.5,.02,'#83502f',O,.03);box(.06,.5,1.02,.5,.02,'#83502f',O,.03)});
 flat(1.62,1.62,RZ+.1,()=>{g.strokeStyle=O;g.lineWidth=.07;g.beginPath();g.moveTo(0,0);g.lineTo(0,2);g.stroke();g.beginPath();g.moveTo(-.16,-.3);g.lineTo(.16,-.3);g.lineTo(.28,.14);g.lineTo(-.28,.14);g.closePath();g.lineWidth=.05;g.stroke();g.fillStyle='#ffdf9a';g.fill()});
 dim(V,TX,TY,TZ,TS);crt(V,TX,TY,TZ,TS);halo(V,TX,TY,TZ,TS);
 // the boy: bounces, freezes, turns, points, bounces again
 const free=1-at(V,T.freeze-.05,T.freeze+.05),b2=at(V,T.laugh,T.laugh+.05),bh=.13*Math.abs(Math.sin(V*7.2))*free+.17*Math.abs(Math.sin((V-T.laugh)*7.6))*b2,tn=pop_((V-T.turn)/.42)*(1-at(V,T.shrug+.1,T.shrug+.35)),t2=pop_((V-T.both-.12)/.42),tt=Math.max(tn,t2),pt=pop_((V-T.point)/.35)*(1-at(V,T.shrug+.2,T.shrug+.45)),kx=-.52+.05*pt;
 const cel=Math.max(free,at(V,T.both+.05,T.both+.25)),K={id:'S1',kt:1,n:7,k:.72,hz:1.42,x:kx,z:0,h:.4+bh+.05*hit_(V,T.freeze,.3),hd:Math.PI-.15-L(0,.75,tt),hyaw:-.62*tt,tilt:.05*Math.sin(V*7.2)*free-.07*pt,arm:1.25,grip:.6,
  hand:s_=>{const s=-s_,up=[kx+s*.36,2.32+.08*Math.sin(V*14+s)+bh,-.05],dn=[kx+s*.3,1.28,-.12],o=dn.map((v,i)=>L(v,up[i],cel));const p=s<0?[kx-.42,2.12+.03*Math.sin(V*18),-.4]:[kx+.5,1.5+.04*Math.sin(V*20),.05];return o.map((v,i)=>L(v,p[i],pt))},
  ex:{gx:.5*tn+.45*t2,gy:-.15*tn,wi:.9*tn,br:tn,so:1,sm:.4+t2,jo:Math.max(.75*tn*(.7+.3*Math.sin(V*16)),t2),bl:lids(V,[2.5,5.15])}};
 const dt=pop_((V-T.dad+.35)/.45)*(1-at(V,T.dad+.42,T.dad+.7)),d2=pop_((V-T.laugh-.05)/.45),dd=Math.max(dt,d2),shr=at(V,T.shrug-.1,T.shrug+.12)*(1-at(V,T.shrug+.45,T.shrug+.7)),ruf=at(V,T.laugh+.1,T.laugh+.3),dx=.5;
 const D={id:'D1',kt:KD,n:' ',hz:1.28,x:dx,z:-.02,h:-.43+.012*Math.sin(V*2.2)+.05*shr,hd:Math.PI+.12+L(0,.72,dd),hyaw:.66*dd,tilt:.03*Math.sin(V*1.1)+.06*dd,arm:1.2,grip:.5,
  hand:s_=>{const s=-s_,o=[dx+s*.34,.74,-.3],q=[dx+s*.58,1.22,-.05],r=[kx+.1+.09*Math.sin(V*19),1.86+bh,.02];const a=o.map((v,i)=>L(v,q[i],shr));return s<0?a.map((v,i)=>L(v,r[i],ruf)):a},
  ex:{gx:-.45*dd,gy:.1,sm:.3+.7*d2,jo:.85*d2,so:.9,br:.9*dt,wi:.3*dt,bl:lids(V,[T.dad+.1,5.2])}};
 sofaPeople(()=>{act(D,V);act(K,V)},V);
 sofa([[kx,.05+.12*bh],[dx,.03]]);vign(.55)}

// ---- 2010 to 2026. u is the time inside the year
const near6=(V,c,d)=>cl(1-Math.abs(V-c)/d),hopc=V=>C_.slice(1).reduce((a,c)=>Math.max(a,Math.abs(V-c)<.17?Math.cos((V-c)/.17*Math.PI/2):0),0);
const mix6=(a,b,t)=>a.map((v,i)=>L(v,b[i],t));
const RON=(V,o={})=>act({id:'RC',kt:1,n:7,k:.95,x:-.37,z:.1,hd:.12,hyaw:.3,tilt:.015*Math.sin(V*1.7),h:Math.sin(V*2.6)*.006,hand:s=>[(o.x??-.37)+s*.31,.93,.2],...o},V),MES=(V,o={})=>act({id:'MC',kt:0,n:10,k:.92,x:.45,z:-.08,hd:-.12,hyaw:-.3,tilt:.02*Math.sin(V*1.9+1),h:.05,hand:s=>[(o.x??.45)+s*.31,.93,.12],...o},V);
const tcam=()=>setCam([0,1.62,2.55],[0,1.62,0],1380);
// a gold cup of no real competition
const gcup=(x,y,z,k,a=0)=>flat(x,y,z,()=>{g.rotate(a);g.scale(k,k);const G=g.createLinearGradient(-.3,0,.3,0);G.addColorStop(0,'#b9741a');G.addColorStop(.35,'#fff0a0');G.addColorStop(.6,'#ffc83a');G.addColorStop(1,'#a8620f');g.lineJoin='round';
 for(const p of[0,1]){for(const s of[-1,1]){g.beginPath();g.ellipse(s*.3,-.42,.13,.16,0,0,7);g.strokeStyle=p?'#ffc83a':O;g.lineWidth=p?.05:.11;g.stroke()}g.beginPath();g.moveTo(-.3,-.66);g.lineTo(.3,-.66);g.quadraticCurveTo(.3,-.2,.07,-.14);g.lineTo(.06,.02);g.lineTo(.2,.07);g.lineTo(.22,.2);g.lineTo(-.22,.2);g.lineTo(-.2,.07);g.lineTo(-.06,.02);g.lineTo(-.07,-.14);g.quadraticCurveTo(-.3,-.2,-.3,-.66);g.closePath();if(p){g.fillStyle=G;g.fill()}else{g.strokeStyle=O;g.lineWidth=.07;g.stroke()}}});
// confetti, falling for ever; seed keeps two layers apart
const conf6=(V,n,seed,w,y0,y1,z)=>{for(let i=0;i<n;i++){const u=(V*(.35+.25*hsh(i,seed))+hsh(i,seed+1))%1,p=P([(hsh(i,seed+2)-.5)*w+.08*Math.sin(V*3+i),y0-(y0-y1)*u,z]);g.save();g.translate(p[0],p[1]);g.rotate(V*4*(hsh(i,5)-.5)+i);g.scale(1,Math.cos(V*7+i));g.fillStyle=['#ffd84a','#75c4f2','#ffffff','#ffb02e'][i%4];g.fillRect(-9,-6,18,12);g.restore()}};
function tvx(V){tcam();const i=shotOf(V),u=V-C_[i];
 if(i==1){ // 2010: the horn is too loud even for them
  const b=at(u,.75,.85)*(1-at(u,1.65,1.8)),sh=.012*b*Math.sin(V*95),l=at(u,1.75,2.0);
  const ears=(x,k)=>s=>mix6([x+s*.31,.93,.15],[x+s*.27,1.86,.2],b);
  MES(V,{x:.45+sh,hand:ears(.45),tilt:.1*b,ex:{bl:b>.4?[1,1]:lids(V,[C_[1]+.4]),br:b,so:.6,sm:-.4*b+.9*l,jo:.7*l,gx:-.3*l}});RON(V,{x:-.37-sh,hand:ears(-.37),tilt:-.12*b,ex:{bl:b>.4?[1,1]:[0,0],br:.6*b,sm:-.5*b+.9*l,jo:.8*l,so:.6*l,gy:.3*l}})}
 else if(i==2){ // 2014: the cup is there and he walks past it
  gcup(.86,1.62,-.9,.62);const g_=.25+.1*Math.sin(V*3),q=P([.86,1.75,-.9]);g.save();g.globalCompositeOperation='lighter';const G=g.createRadialGradient(...q.slice(0,2),0,...q.slice(0,2),210);G.addColorStop(0,`rgba(255,210,90,${g_})`);G.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=G;g.fillRect(q[0]-220,q[1]-220,440,440);g.restore();
  const p=at(u,.7,1.0),l=at(u,1.55,1.85),pat=.03*Math.sin(V*15)*p*(1-l);
  MES(V,{x:.3,tilt:-.16*(1-l),h:.0+pat*.3,ex:{gy:.9*(1-l),gx:-.3*l,so:1,br:.7,sm:-.6*(1-l)+.55*l,bl:[.3*(1-l),.3*(1-l)]}});
  RON(V,{x:-.42,tilt:.06*p,hand:s=>s>0?mix6([-.1,.93,.2],[.12,1.42+pat,.34],p):[-.73,.93,.2],ex:{gx:.8*(1-l),gy:.2,so:1,br:.4,sm:.15+.5*l,bl:lids(V,[C_[2]+1.3])}})}
 else if(i==3){ // 2018: do not wake him
  const f=at(u,.35,.6),l=at(u,1.5,1.7);const sh=(x,o)=>s=>s==o?mix6([x+s*.31,.93,.2],[x+(x<0?.16:-.12),1.3,.45],f*(1-l)):l>0&&s==o?[x+s*.2,1.1,.3]:[x+s*.31,.93,.15],m=.012*l*Math.sin(V*38);
  MES(V,{h:.05+m,hand:sh(.45,-1),ex:{gx:-.2,gy:.6,so:.6,br:.7,sm:.4+.6*l,jo:.35*l,bl:l>.5?[.6,.6]:lids(V,[C_[3]+.8])}});RON(V,{h:-m,hand:sh(-.37,1),ex:{gx:.5,gy:.6,so:.5,br:.8,sm:.4+.6*l,jo:.5*l,bl:l>.5?[.6,.6]:lids(V,[C_[3]+1.2])}});for(const[x,y,k,c]of[[-.25,1.64,1,'#dda273'],[.4,1.63,-1,'#e9b594']]){const e=f;if(e>.02)flat(x,y-.6*(1-e)+(k>0?-m:m),.4,()=>{g.scale(k,1);g.rotate(-.12);const q=(a,b,w,h,r)=>{g.beginPath();g.roundRect(a,b,w,h,r)};for(const p of[0,1]){for(const a of[[-.11,-.1,.22,.06,.03],[-.13,-.045,.24,.06,.03],[-.125,.01,.24,.06,.03],[-.1,.065,.21,.055,.027],[.04,-.09,.13,.2,.05]]){q(...a);if(p){g.fillStyle=c;g.fill()}else{g.strokeStyle=O;g.lineWidth=.035;g.stroke()}}}g.strokeStyle='rgba(90,40,20,.6)';g.lineWidth=.011;for(const y of[-.042,.013,.066]){g.beginPath();g.moveTo(-.11,y);g.lineTo(.05,y);g.stroke()}})}}
 else if(i==4){ // 2022: he gets it
  const up=pop_((u-.15)/.4),b=.05*Math.abs(Math.sin(V*8));
  RON(V,{x:-.52,k:.85,h:.12+b*.6,hand:POSE.clap(bf(-.52,.1,.12),V),ex:{gx:.6,so:1,sm:1,jo:.55,bl:lids(V,[C_[4]+1])}});
  MES(V,{x:.32,k:.78,h:-.06+b,arm:1.35,hand:s=>[.32+s*.24,1.3+1.05*up+b,.1],ex:{sm:1,jo:1,so:.8,br:.6,gy:-.5*(1-up),bl:lids(V,[C_[4]+.7,C_[4]+1.7])}});gcup(.32,1.15+.74*up+b*.8,.3,.42,.08*Math.sin(V*8));conf6(V,70,3,2.4,2.8,.9,.5)}
 else{const w=at(u,.95,1.15),t=u>1.95,go=ease_((u-1.95)/1.65);
  if(V>KN+2.55)yam(V);
  else if(!t){const wv=(x,o,ph)=>s=>s==o?mix6([x+s*.31,.93,.2],[x+s*(.5+.07*Math.sin(V*13+ph)),2.12,.25],w):[x+s*.31,.93,.15];
   MES(V,{x:.33,k:.84,h:.1,arm:1.6,hand:wv(.33,1,0),ex:{gx:-.25,gy:.45,so:1,br:.4,sm:.8,bl:lids(V,[C_[5]+.5,C_[5]+1.6])}});RON(V,{x:-.33,k:.87,h:.08,arm:1.6,hand:wv(-.33,-1,1),ex:{gx:.35,gy:.5,so:1,sm:.8,br:.3,bl:lids(V,[C_[5]+.75])}})}
  else if(go<1)for(const[id,kt,n,x,k]of[['M',0,10,.36,.92],['R',1,7,-.3,.97]])fig({id,kt,n,x:x*(1-.35*go),z:-.1-7*go,k,hd:Math.PI,run:.35,mood:0,hand:s=>[x*(1-.35*go)-s*.3,.95+.05*s*Math.sin(V*9),-.1-7*go]},V,true)}}
const ease_=x=>{x=cl(x);return x*(.55+.45*x)};
// the new one on the screen does what Ronaldo did
function yam(V){const u=V-KN-2.55,d=at(u,.35,.55);act({id:'Y',kt:KY,n:19,k:.93,x:0,z:.12+.05*d,hd:.05,hyaw:-.22*d,tilt:.07*d,h:.13,hand:s=>[s*.32,.95,.2],ex:{gx:-.6*d,gy:.5*d,sm:.2+.8*at(u,.5,.8),so:1,br:.35,jo:.7*at(u,1.25,1.5),bl:lids(V,[KN+2.8],KN+2.55+.95)}},V);
 const e=(u-.91)/.42;if(e>0&&e<1){const q=P([.24,2.1+.12*e,.3]);g.fillStyle='#fffbe0';g.save();g.translate(q[0],q[1]);g.rotate(e*1.4);g.shadowColor='#ffe48a';g.shadowBlur=30;star5_(0,0,95*Math.sin(e*3.14));g.restore()}}
const YR=[2006,2010,2014,2018,2022,2026];
function room6(V,i,push,tvb=1){const cx=.02+.004*Math.sin(V*1.3),yr=YR[i],s=[0,.98,1.0,1.03,1.06,1.1][i],ty=TY+[0,.0,.02,.03,.04,.04][i];
 tele(V,()=>tvx(V));setCam([cx,2.03,push],[cx,2.03,0],1380);wallA(V,yr);
 flat(TX,1.2,TZ-.1,()=>{const c=['','#6f4227','#4a3a3a','#4a3a3a','#e6e1d8','#e6e1d8'][i],d=['','#83502f','#5d4a48','#5d4a48','#f4f0e8','#f4f0e8'][i];box(-1.15,.42,2.3,.9,.03,c,O,.05);box(-1.08,.5,1.02,.5,.02,d,O,.03);box(.06,.5,1.02,.5,.02,d,O,.03)});
 flat(1.62,1.62,RZ+.1,()=>{g.strokeStyle=O;g.lineWidth=.07;g.beginPath();g.moveTo(0,0);g.lineTo(0,2);g.stroke();g.beginPath();g.moveTo(-.16,-.3);g.lineTo(.16,-.3);g.lineTo(.28,.14);g.lineTo(-.28,.14);g.closePath();g.lineWidth=.05;g.stroke();g.fillStyle='#ffdf9a';g.fill()});
 const c=[150,190,255].map(v=>v*tvb);dim(V,TX,ty,TZ,s,c);panel(V,TX,ty,TZ,s,i);if(tvb>.5)halo(V,TX,ty,TZ,s)}
// everybody on the sofa: dx their place, dd 0 looking at the screen .. 1 turned to us (sd: which way)
const sit=(id,kt,x,o={})=>{const sd=o.sd||-1,d=o.dd||0;return{id,kt,n:' ',hz:1.28,k:1,z:-.02,arm:1.2,grip:.5,...o,x,h:-.43+(o.up||0),hd:Math.PI-sd*(.1+.72*d),hyaw:-sd*.66*d,hand:s_=>{const s=-s_,b=o.hands&&o.hands(s);return b||[x+s*.34,.74+(o.up||0),-.3]}}};
function film(V){const i=shotOf(V);window.BF=Math.max(near6(V,TOTAL,.14),...C_.slice(1).map(c=>near6(V,c,.16)));window.NIGHT=0;const j=.2*hopc(V);
 if(i==0){film06(Math.min(5.6,V*1.1));flash(V);return}
 const u=V-C_[i];let sag=[];
 if(i==1){const b=at(u,.72,.82)*(1-at(u,1.62,1.75)),l=at(u,1.75,1.95),br=at(u,.2,.6)*(1-b),x=-.52,sh=b*Math.sin(V*80)*.01;room6(V,1,2.9-.06*b);
  sofaPeople(()=>{act(sit('D1',KD,.5,{sd:-1,dd:Math.max(b,l),up:j+.02*b,tilt:.16*b,hands:s=>b>.05?mix6([.5+s*.34,.74,-.3],[.5+s*.33,1.52,.0],b):l&&s<0?[x+.12,1.72,.05]:0,ex:{bl:b>.4?[1,1]:[0,0],br:b,sm:-.5*b+.8*l,jo:.7*l,so:.5,gx:-.3}}),V);
   act({id:'S2',kt:1,n:7,k:.86,hz:1.36,x:x+sh,z:0,h:-.1+j+.05*br,hd:Math.PI-1.15,hyaw:-.35,tilt:-.1*br+.05*b,arm:1.2,grip:.9,hand:s=>[x+(s>0?.42:.6),(s>0?1.56:1.7)+j+.03*b,.16],ex:{bl:b>.4?[1,1]:[0,0],sm:.3+l,jo:l,wi:.6*br,gx:.5,br:b}},V);
   horn(V,x+.27+sh,1.52+j,b)},V);sag=[[x,.06],[.5,.03]]}
 else if(i==2){const l=at(u,1.55,1.85),a=at(u,.8,1.1);room6(V,2,2.88);
  sofaPeople(()=>{act(sit('S3',0,-.4,{k:.95,hz:1.32,n:10,sd:1,dd:.0+.95*Math.max(at(u,.1,.3)*(1-l),0),up:j,tilt:.13*(1-l),hands:s=>l<1?mix6([-.4+s*.3,1.72,-.02],[-.4+s*.34,.74,-.3],l):0,ex:{so:1,br:.8,sm:-.6+1.2*l,gy:.5,bl:[.35,.35]}}),V);
   act(sit('D1',KD+0,.5,{sd:-1,dd:.8*a,up:j,tilt:-.05*a,hands:s=>s<0?mix6([.16,.74,-.3],[-.12,1.2+.02*Math.sin(V*13),.1],a):0,ex:{so:1,br:.5,sm:.25,gx:-.5}}),V)},V);sag=[[-.4,.05],[.5,.03]]}
 else if(i==3){const l=at(u,1.5,1.7),sn=Math.sin(u*4.2);room6(V,3,2.84);const n=[.55,.9,1.25].filter(t=>u>t).length,rch=[.55,.9,1.25].reduce((a,t)=>Math.max(a,near6(u,t-.03,.2)),0);
  sofaPeople(()=>{act(sit('D4',KD-2,.5,{sd:-1,dd:1,up:j-.09+.012*sn,tilt:.1+.015*sn,ex:{bl:[1,1],jo:.18+.16*Math.max(0,sn),so:1,br:.3}}),V);
   act(sit('S4',KD-3,-.42,{sd:1,dd:.95,up:j+.01*l*Math.sin(V*36),hands:s=>s>0?mix6([.02,1.35,.05],[.46,2.06+.09*n,.02],rch):l?[-.36,1.42,.3]:0,ex:{gx:.6,gy:-.3,sm:.7,so:.4,br:.5,jo:.6*l,bl:l>.5?[.8,.8]:[0,0]}}),V);
   for(let k=0;k<n;k++){const e=pop_((u-[.55,.9,1.25][k])/.3);popc(.44+[-.03,.05,.0][k]+.01*sn,1.92+.095*k+j+.012*sn,.05,e)}},V);
  const zz=P([.86,1.9,0]);for(let k=0;k<3;k++){const q=(u*.7+k/3)%1;g.save();g.globalAlpha=Math.sin(q*3.14);txt('Z',zz[0]+60*q,zz[1]-230*q,40+50*q,'#dfe8ff',10);g.restore()}sag=[[-.42,.05],[.5,.05]]}
 else if(i==4){const b=.22*Math.abs(Math.sin(u*6.6)),up=pop_((u-.1)/.3);room6(V,4,2.86+.12*up);conf6(V,60,20,3.4,4.6,.6,-.7);
  sofaPeople(()=>{act(sit('D4',KD-2,.5,{sd:-1,dd:up,k:.95,up:j-.02*up+b*.45,arm:1.3,hands:s=>mix6([.5+s*.34,.74,-.3],[.5+s*.42,1.98+b*.6+.06*Math.sin(V*20+s),-.05],up),ex:{jo:1,sm:1,so:1,br:.6}}),V);
   act(sit('S4',0,-.42,{n:10,sd:1,dd:up,k:.95,up:j+.0*up+b*.6,arm:1.3,hands:s=>mix6([-.42+s*.34,.74,-.3],[-.42+s*.42,2.02+b*.7+.06*Math.sin(V*22+s),-.05],up),ex:{jo:1,sm:1,so:.7,br:.8,bl:[.7,.7]}}),V)},V);conf6(V,34,40,2.6,3.6,.4,.5);sag=[[-.42,.1*(1-b*3)],[.5,.08*(1-b*3)]]}
 else return last6(V,u,j);
 sofa(sag);vign(.55);flash(V)}
const popc=(x,y,z,k)=>flat(x,y,z,()=>{g.scale(k,k);for(const p of[0,1])for(const[a,b,r]of[[-.045,.01,.045],[.045,.01,.045],[0,-.035,.05],[0,.03,.04]]){g.beginPath();g.arc(a,b,r+(p?0:.018),0,7);g.fillStyle=p?'#fff4cf':O;g.fill()}g.fillStyle='#f2c04a';g.beginPath();g.arc(.01,0,.02,0,7);g.fill()});
const horn=(V,x,y,b)=>flat(x,y,.2,()=>{g.rotate(-.62);const L_=.82,w=.1+.02*b*Math.sin(V*90);for(const p of[0,1]){g.beginPath();g.moveTo(0,-.022);g.lineTo(L_*.8,-.045);g.quadraticCurveTo(L_*.94,-.05,L_,-w);g.lineTo(L_,w);g.quadraticCurveTo(L_*.94,.05,L_*.8,.045);g.lineTo(0,.022);g.closePath();if(p){g.fillStyle='#ffcf2e';g.fill();g.fillStyle='#2fa35a';g.fillRect(L_*.3,-.034,.12,.068)}else{g.strokeStyle=O;g.lineWidth=.05;g.lineJoin='round';g.stroke()}}
 if(b>.1)for(let k=0;k<4;k++){const q=(V*3.2+k/4)%1;g.strokeStyle=`rgba(255,236,150,${.9*(1-q)*b})`;g.lineWidth=.035;g.beginPath();g.arc(L_-.12,0,.22+q*.75,-.5,.5);g.stroke()}});
// the light of the television jumps when the year turns
function flash(V){const f=window.BF;if(!f)return;const p=P([TX,TY,TZ]);g.save();g.globalCompositeOperation='lighter';const G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],1250);G.addColorStop(0,`rgba(225,238,255,${.95*f*f})`);G.addColorStop(.45,`rgba(150,190,255,${.55*f*f})`);G.addColorStop(1,'rgba(80,110,220,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);g.restore()}
// 2026: they wave, they leave, somebody knocks
const K_={door:KN+.62,in:KN+.75,stand:KN+1.65,sit:KN+2.1,yam:KN+2.55,wink:KN+3.5,fr:KN+3.65};
function last6(V,u,j){const e=at(V,C_[5]+3.35,C_[5]+3.75)*(1-at(V,K_.yam-.1,K_.yam)),door=at(V,K_.door,K_.door+.3)*(1-at(V,K_.sit+.1,K_.sit+.6));window.NIGHT=e;
 room6(V,5,2.92+.4*at(V,K_.door,K_.sit)-.12*at(V,K_.yam,K_.fr),1-.55*e);
 if(door>0){g.save();g.globalCompositeOperation='lighter';const G=g.createLinearGradient(W,0,140,0);G.addColorStop(0,`rgba(255,196,110,${.75*door})`);G.addColorStop(1,'rgba(255,150,70,0)');g.fillStyle=G;g.beginPath();g.moveTo(W,150);g.lineTo(W,H);g.lineTo(60,H);g.closePath();g.fill();g.restore()}
 const kn=[0,.16,.32].reduce((a,t)=>Math.max(a,hit_(V,KN+t,.12)),0),lk=at(V,KN+.3,KN+.5),wow=at(V,K_.in+.35,K_.in+.6),pl=.1*Math.exp(-Math.max(0,V-K_.sit-.28)*7)*Math.sin(Math.max(0,V-K_.sit-.28)*20),
  sad=at(u,2.4,2.9)*(1-lk),wave=at(u,1.25,1.45)*(1-at(u,2.7,3.1)),hap=at(V,K_.sit+.2,K_.sit+.45),ws=at(V,K_.wink+.35,K_.wink+.55),fz=V>K_.fr?1:0,tw=pop_((V-K_.fr-.3)/.35);
 // the two guests: in from the right, along the front, down on either side
 const guest=(id,kt,n,x1,dl,k)=>{const a=cl((V-K_.in-dl)/(K_.stand-K_.in)),e2=ss(a),x=L(1.9+dl,x1,e2),s=cl((V-K_.sit-dl*.3)/.3),sd=x1<0?1:-1;if(a<=0)return;
  const wv=at(V,K_.stand-.1,K_.stand+.1)*(1-at(V,K_.sit-.1,K_.sit)),jo=.8*wv+.35*hap;
  act({id,kt,n,k,hz:1.25,x,z:L(-.4,-.02,s),h:L(.26+.03*Math.abs(Math.sin(V*11))*(a<1),-.43,s)+.28*Math.sin(s*Math.PI)+pl,hd:s>.5?Math.PI-sd*.85:L(-1.1,0,at(a,.75,1)),hyaw:s>.5?-sd*1.35:L(1.1-.3,sd*.3,at(a,.75,1)),run:a<1?.45:0,tilt:.04*Math.sin(V*5)*wv,arm:1.2,
   hand:s_=>{const r=s>.5?-s_:s_,o=[x+r*.33,L(.95,.76,s),L(-.3,-.3,s)];return r==sd&&wv>0?mix6(o,[x+sd*(.36+.08*Math.sin(V*14)),1.95,-.3],wv):o},ex:{sm:1,jo,so:.7,br:.4,gx:.2,gy:s>.5?.35:.1,bl:lids(V,[K_.sit+.5,K_.yam+1.3])}},V)};
 const y=(id,kt,x,o)=>act(sit(id,kt,x,{...o,up:(o.up||0)+j+.015*kn+pl*.7}),V);
 const sq=at(V,K_.sit,K_.sit+.3),kx=-.5+.06*sq,mx=.12-.06*sq,ox=.72-.22*sq;
 sofaPeople(()=>{const st=V<K_.sit;if(st){guest('RC',1,7,-.95,0,.88);guest('MC',0,10,.97,.18,.86)}
  y('D6',KD-1,ox,{k:.88,sd:lk*(1-hap)>.3?1:-1,dd:Math.max(lk*(1-hap),hap*(1-at(V,K_.yam+.2,K_.yam+.45)),ws),hands:s=>s<0&&sad?mix6([ox-.3,.74,-.3],[mx+.25,1.25,.05],sad):0,ex:{wi:.8*wow*(1-hap),br:.8*wow,jo:.85*wow*(1-ws*.3),sm:.3+.5*wow,so:1,gx:.2,bl:lids(V,[KN+1,K_.sit+.3])}});
  y('S6',KD,mx,{k:.94,sd:lk*(1-hap)>.3?1:-1,dd:Math.max(lk*(1-hap),sad,hap*(1-at(V,K_.yam+.15,K_.yam+.4)),ws),tilt:.12*sad,hands:s=>wave>0&&s>0?mix6([mx+.34,.74,-.3],[mx+.44+.06*Math.sin(V*13),1.98,-.2],wave):wow>0&&hap<1?mix6([mx+s*.34,.74,-.3],[mx+s*.33,1.7,.05],wow*(1-hap)):0,ex:{so:1,br:.8*Math.max(sad,wow),sm:-.55*sad+.6*wow,gy:.6*sad,jo:.95*wow,wi:wow*(1-hap),bl:[.35*sad,.35*sad]}});
  const kt=Math.max(at(u,2.75,3.0)*(1-lk),lk*(1-at(V,K_.yam,K_.yam+.25)),tw),bo=.1*Math.abs(Math.sin(V*7.6))*wow*(1-fz)*(1-at(V,K_.yam,K_.yam+.3));
  act({id:'S1',kt:1,n:7,k:.7,hz:1.42,x:kx,z:.02,h:.3+j+bo+pl+.05*hit_(V,K_.fr,.3),hd:Math.PI-.15-.75*kt,hyaw:-.62*kt,arm:1.25,grip:.6,hand:s_=>{const s=-s_;return mix6([kx+s*.3,1.15+j,-.12],[kx+s*.36,2.2+.06*Math.sin(V*14+s)+bo,-.05],Math.max(wave,wow*(1-at(V,K_.yam,K_.yam+.3)),tw))},ex:{wi:.9*Math.max(wow,tw),br:.8,jo:.9*Math.max(wow,tw),sm:.5*(1-sad)+.4*tw,so:1,gx:.4,gy:-.2,bl:lids(V,[KN+1.3])}},V);
  if(!st){guest('RC',1,7,-.95,0,.88);guest('MC',0,10,.97,.18,.86)}},V);
 sofa([[kx,.05],[mx,.03],[ox,.03],...(V>K_.sit?[[-.95,.07*sq],[.97,.07*sq]]:[])]);vign(.55);flash(V)}
window.BLUR=V=>3;
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#4f86bd';g.fillRect(0,0,W,H);const X=[{},{sm:1,so:.8},{sm:1,so:.8,bl:[0,1]},{jo:1,so:1}];[['M',0],['MC',0],['R',0],['RC',0]].forEach(([id],k)=>X.forEach((e,i)=>{live(e);face(id,150+i*262,230+k*475,112,i==3?-.4:0,9)}));return c.toDataURL('image/jpeg',.92)};
