// 2006. The man on television winks at the boy on the sofa.
const T={look:.55,smirk:.75,wink:1.35,freeze:1.5,turn:1.95,point:2.2,dad:2.75,act:2.8,shrug:3.35,wink2:3.95,both:4.35,laugh:4.6};
const CUT=[],CAST=[],CAP=[];
const TX=.1,TY=2.72,TZ=-1.0,TS=.99;
// on the screen: Ronaldo left of Messi, waiting for the match to start
function onTV(V){setCam([0,1.62,2.55],[0,1.62,0],1380);const down=at(V,T.look,T.look+.25)*(1-at(V,T.act,T.act+.12))+at(V,T.wink2-.3,T.wink2-.1),in_=at(V,T.act,T.act+.12)*(1-at(V,T.wink2-.35,T.wink2-.1));
 const lean=down*.07,br=Math.sin(V*2.6)*.006,sq=hit_(V,T.act)*.05;
 const R={id:'RC',kt:1,n:7,k:.95,x:-.43-lean*.3,z:.1+lean,hd:.12,hyaw:key([[0,.12],[T.look,.12],[T.look+.3,-.12],[T.act,-.12],[T.act+.15,.28],[T.wink2-.35,.28],[T.wink2,-.05]],V),tilt:-.09*down+.015*Math.sin(V*1.7),h:br-sq,hand:s=>[-.43+s*(.3+.03*in_),.93+br*2,.2],
  ex:{gx:-.55*down+.5*in_,gy:.55*down-.3*in_,sm:key([[T.smirk,0],[T.smirk+.4,.9],[T.act,.9],[T.act+.12,0],[T.wink2-.3,0],[T.wink2+.2,1]],V),so:key([[0,.2],[T.smirk,.2],[T.smirk+.4,.7],[T.act,.7],[T.act+.1,0],[T.wink2,.8]],V),br:.4*hit_(V,T.wink-.25)+.5*in_,bl:lids(V,[.3,T.act+.02,3.3,5.0],T.wink),jo:key([[T.laugh,0],[T.laugh+.35,.9]],V)}};
 const look=at(V,T.wink+.15,T.wink+.35)*(1-at(V,T.act-.05,T.act+.1)),wk=at(V,T.wink2-.35,T.wink2-.1);
 const M={id:'MC',kt:0,n:10,k:.92,x:.45,z:-.08,hd:-.12,hyaw:key([[0,-.05],[T.wink+.1,-.05],[T.wink+.35,-.45],[T.act,-.45],[T.act+.15,-.2],[T.wink2-.35,-.2],[T.wink2-.05,.0]],V),tilt:.02*Math.sin(V*1.9+1)+.07*wk,h:.05-br,hand:s=>[.45+s*.31,.93-br*2,.12],
  ex:{gx:-.6*look-.35*wk+.1*Math.sin(V*2)*(1-look),gy:.1*look+.5*wk-.2*in_,sm:Math.max(.5*look,key([[T.wink2-.3,0],[T.wink2+.1,1]],V)),so:.7*Math.max(look,wk),br:.9*look,wi:.4*look,bl:lids(V,[.95,2.6,3.2,5.1],T.wink2),jo:key([[T.laugh+.1,0],[T.laugh+.45,.8]],V)}};
 act(M,V);act(R,V);
 for(const[t,p]of[[T.wink,R],[T.wink2,M]]){const e=(V-t+.04)/.42;if(e>0&&e<1){const q=P([p.x+.2,2.08-(p==M?.12:0)+.12*e,.3]);g.fillStyle='#fffbe0';g.save();g.translate(q[0],q[1]);g.rotate(e*1.4);const r=95*Math.sin(e*3.14);g.shadowColor='#ffe48a';g.shadowBlur=30;star5_(0,0,r);g.restore()}}}
const hit_=(V,t,d=.22)=>V>t&&V<t+d?Math.sin((V-t)/d*Math.PI):0;
function film(V){const push=key([[0,3.02],[T.wink,2.8],[T.freeze+.5,2.8],[5.6,2.95]],V),cx=.02+.004*Math.sin(V*1.3);
 tele(V,()=>onTV(V));setCam([cx,2.03,push],[cx,2.03,0],1380);wallA(V,2006);
 // cabinet and a standing lamp
 flat(TX,1.2,TZ-.1,()=>{box(-1.15,.42,2.3,.9,.03,'#6f4227',O,.05);box(-1.08,.5,1.02,.5,.02,'#83502f',O,.03);box(.06,.5,1.02,.5,.02,'#83502f',O,.03)});
 flat(1.62,1.62,RZ+.1,()=>{g.strokeStyle=O;g.lineWidth=.07;g.beginPath();g.moveTo(0,0);g.lineTo(0,2);g.stroke();g.beginPath();g.moveTo(-.16,-.3);g.lineTo(.16,-.3);g.lineTo(.28,.14);g.lineTo(-.28,.14);g.closePath();g.lineWidth=.05;g.stroke();g.fillStyle='#ffdf9a';g.fill()});
 dim(V,TX,TY,TZ,TS);crt(V,TX,TY,TZ,TS);halo(V,TX,TY,TZ,TS);
 // the boy: bounces, freezes, turns, points, bounces again
 const free=1-at(V,T.freeze-.05,T.freeze+.05),b2=at(V,T.laugh,T.laugh+.05),bh=.13*Math.abs(Math.sin(V*7.2))*free+.17*Math.abs(Math.sin((V-T.laugh)*7.6))*b2,tn=pop_((V-T.turn)/.42)*(1-at(V,T.shrug+.1,T.shrug+.35)),t2=pop_((V-T.both-.12)/.42),tt=Math.max(tn,t2),pt=pop_((V-T.point)/.35)*(1-at(V,T.shrug+.2,T.shrug+.45)),kx=-.4+.05*pt;
 const cel=Math.max(free,at(V,T.both+.05,T.both+.25)),K={id:'S1',kt:1,n:7,k:.8,hz:1.42,x:kx,z:0,h:.42+bh+.05*hit_(V,T.freeze,.3),hd:Math.PI-.15-L(0,.75,tt),hyaw:-.62*tt,tilt:.05*Math.sin(V*7.2)*free-.07*pt,arm:1.25,grip:.6,
  hand:s_=>{const s=-s_,up=[kx+s*.36,2.32+.08*Math.sin(V*14+s)+bh,-.05],dn=[kx+s*.3,1.28,-.12],o=dn.map((v,i)=>L(v,up[i],cel));const p=s<0?[kx-.42,2.12+.03*Math.sin(V*18),-.4]:[kx+.5,1.5+.04*Math.sin(V*20),.05];return o.map((v,i)=>L(v,p[i],pt))},
  ex:{gx:.5*tn+.45*t2,gy:-.15*tn,wi:.9*tn,br:tn,so:1,sm:.4+t2,jo:Math.max(.75*tn*(.7+.3*Math.sin(V*16)),t2),bl:lids(V,[2.5,5.15])}};
 const dt=pop_((V-T.dad+.35)/.45)*(1-at(V,T.dad+.42,T.dad+.7)),d2=pop_((V-T.laugh-.05)/.45),dd=Math.max(dt,d2),shr=at(V,T.shrug-.1,T.shrug+.12)*(1-at(V,T.shrug+.45,T.shrug+.7)),ruf=at(V,T.laugh+.1,T.laugh+.3),dx=.5;
 const D={id:'D1',kt:KD,n:' ',hz:1.28,x:dx,z:-.02,h:-.43+.012*Math.sin(V*2.2)+.05*shr,hd:Math.PI+.12+L(0,.72,dd),hyaw:.66*dd,tilt:.03*Math.sin(V*1.1)+.06*dd,arm:1.2,grip:.5,
  hand:s_=>{const s=-s_,o=[dx+s*.34,.74,-.3],q=[dx+s*.58,1.22,-.05],r=[kx+.1+.09*Math.sin(V*19),1.86+bh,.02];const a=o.map((v,i)=>L(v,q[i],shr));return s<0?a.map((v,i)=>L(v,r[i],ruf)):a},
  ex:{gx:-.45*dd,gy:.1,sm:.3+.7*d2,jo:.85*d2,so:.9,br:.9*dt,wi:.3*dt,bl:lids(V,[T.dad+.1,5.2])}};
 sofaPeople(()=>{act(D,V);act(K,V)},V);
 sofa([[kx,.05+.12*bh],[dx,.03]]);vign(.55)}
window.BLUR=V=>3;
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#4f86bd';g.fillRect(0,0,W,H);const X=[{},{sm:1,so:.8},{sm:1,so:.8,bl:[0,1]},{jo:1,so:1}];[['M',0],['MC',0],['R',0],['RC',0]].forEach(([id],k)=>X.forEach((e,i)=>{live(e);face(id,150+i*262,230+k*475,112,i==3?-.4:0,9)}));return c.toDataURL('image/jpeg',.92)};
