// Ronaldo walks down the tunnel. His shadow on the wall is still the boy he was.
const T={bounce:1.45,hide:1.6,turn:1.7,back:2.65,show:2.95,teen:4.75,cup:6.35,old:8.35,halt:9.1,see:9.75,cutB:10.35,lift:10.95,touch:11.65,melt:12.45,boy:12.75,smile:13.1,cutC:14.1,enter:14.35,there:15.35,hop:15.6,hop2:16.0,pass:[16.35,16.9,17.4,17.9],shoot:18.4,land:19.05,look:19.45,grin:19.75};
const CUT=[T.cutB,T.cutC],CAST=['R','M','R1','R2','R4'],CAP=[];
const key=(K,V,e=ss)=>{let i=0;if(V<=K[0][0])return K[0][1];while(i<K.length-1&&V>K[i+1][0])i++;return i==K.length-1?K[i][1]:L(K[i][1],K[i+1][1],e((V-K[i][0])/(K[i+1][0]-K[i][0])))};
const pop_=u=>u<=0?0:u>=1?1:1-Math.exp(-7*u)*Math.cos(9*u);
// walking: speed integrated once, so feet and floor agree
const SPD=V=>key([[0,1.0],[1.5,1.0],[1.75,0],[2.7,0],[3.1,2.0],[7.4,2.0],[8.3,1.0],[T.halt,.75],[T.halt+.35,0]],V),XT=[0];for(let i=0;i<1100;i++)XT.push(XT[i]+SPD(i/100)*.01);
const X=V=>{const i=cl(V*100,0,1099),k=Math.floor(i);return L(XT[k],XT[Math.min(1099,k+1)],i-k)};
const OFF=-1.12,OX=V=>-.2*at(V,7.3,8.2),LAMPS=[1.2,T.teen,T.cup,T.old+.75].map(t=>X(t)+OFF+.12);LAMPS.unshift(LAMPS[0]-3.4);LAMPS.push(LAMPS[4]+3.6);
const flick=V=>V>7.75&&V<8.2?(Math.sin(V*90)>0?.25:1):1;
const RED=1;
// ---- the shadows of shot one
function juggle(V,x,k,id){const c=.52,u=(V/c)%1,n=Math.floor(V/c),s=n%2?1:-1,kick=Math.exp(-(((u<.5?u:u-1)/.13)**2)),F=bf(x,WZ,0);
 fig({id,x,z:WZ,k,hz:1.5,hd:.25,tilt:.08*Math.sin(V*6),h:.03*kick,hand:a=>F(a*(.5+.04*Math.sin(V*12)),(a>0?1.0:1.3)+.08*Math.sin(V*12+a),.05),foot:a=>a>0?F(.16+.5*kick,.08+.42*kick,.1):F(-.13,.08,0)},V,true);
 sball(x+.74*k,(.62+1.75*4*u*(1-u)*.8)*k,.16*k)}
const stage=V=>V<T.hide?0:V<T.show?1:V<(T.teen+T.show)/2+.05?0:V<(T.teen+T.cup)/2?2:V<(T.cup+T.old)/2+.15?3:4;
// the old man is cut out by hand: bent back, forward head, bent knees, a stick
function oldman(V,x,k,o={}){const w=o.walk??0,b=P([x,0,WZ]),S=b[2]*k,sw=Math.sin(V*4.4),br=.012*Math.sin(V*2.6);g.save();g.translate(b[0],b[1]);g.scale(S,S);g.fillStyle=g.strokeStyle='#000';g.lineCap=g.lineJoin='round';
 const ln=(p,w_)=>{g.lineWidth=w_;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],-q[1]):g.moveTo(q[0],-q[1]));g.stroke()};
 for(const q of[-1,1]){const st=q*sw*.13*w,l=Math.max(0,q*Math.cos(V*4.4))*.05*w,fx=-.06+q*.09+st;ln([[-.16,.86],[fx+.13,.46+l]],.19);ln([[fx+.13,.46+l],[fx,.09+l]],.125);ln([[fx,.06+l],[fx+.17,.05+l]],.1)}
 g.beginPath();g.moveTo(-.3,-.72);g.bezierCurveTo(-.42,-1.05,-.36,-1.5-br,.06,-1.57-br);g.bezierCurveTo(.3,-1.6-br,.36,-1.36,.24,-1.2);g.bezierCurveTo(.14,-1.04,.1,-.9,.09,-.7);g.closePath();g.fill();ln([[.16,1.42+br],[.36,1.56+br]],.17);
 ln([[-.08,1.3],[-.3,1.02],[-.16,.8]],.12); // one hand on the sore back
 const sh=.01*Math.sin(V*31),hx=.64+sh,hy=.93;let H_=[hx,hy];if(o.palm){const t=[(o.palm[0]-x)/k,o.palm[1]/k];H_=[L(hx,t[0],o.lift),L(hy,t[1],o.lift)]}
 const el=[L(.14,H_[0],.5),L(1.34,H_[1],.5)-.12*(1-(o.lift||0))];ln([[.14,1.36],el],.14);ln([el,H_],.11);
 if((o.lift||0)>.3)for(let i=0;i<5;i++)ln([H_,[H_[0]+.13*Math.cos(1.2-i*.6),H_[1]+.13*Math.sin(1.2-i*.6)]],.036);
 const fall=o.palm?ss(o.lift*2):0;g.save();g.translate(.7,0);g.rotate(fall*1.45);g.translate(-.7,0);if(fall<1){ln([[hx,hy],[.78,.02]],.05);g.lineWidth=.05;g.beginPath();g.arc(hx-.07,-hy,.07,Math.PI,0);g.stroke()}g.restore();
 g.restore();const hp=[b[0]+(.42+.01*Math.sin(V*2.6))*S,b[1]-(1.79+br)*S];face('R4',hp[0],hp[1],.325*S,.85,0,.22)}
function shadeA(V){const st=stage(V),r=X(V),sx=r+OFF+OX(V),ph=r*2.6;
 cast(()=>{
  if(st==0){const e=V>=T.show?pop_((V-T.show)/.5):1;juggle(V,sx,L(1.5,1.0,e),'R1')}
  if(st==1){const e=pop_((V-T.hide)/.4);fig({...ronA(V),hand:null,pose:'idle',x:sx,z:WZ,k:L(1.0,1.36,e)},V,true)}
  if(st==2){const F=bf(sx,WZ,1.2);fig({id:'R2',x:sx-.1,z:WZ,k:1.3,hz:1.36,hd:1.2,run:1,ph:V*13,lean:.1},V,true);const u=(V*2.1)%1;sball(sx+.6,.17+.12*Math.sin(u*3.14),.17)}
  if(st==3){const h=jump(V,T.cup-.35,T.cup+.3,.3)+.04*Math.abs(Math.sin(V*9)),F=bf(sx,WZ,0),k=1.0;fig({id:'R',x:sx,z:WZ,k,hz:1.2,h,arm:1.7,hand:s=>F(s*.24,2.5+h,.1),grip:.2},V,true);scup(sx,(2.62+h)*k,1.2,.06*Math.sin(V*8));
   for(let i=0;i<26;i++){const u=(V*.45+hsh(i,1))%1,p=P([sx+(hsh(i,2)-.5)*3+.15*Math.sin(V*4+i),5-u*5,WZ]);g.save();g.translate(p[0],p[1]);g.rotate(V*5+i);g.fillStyle='#000';g.fillRect(-9,-5,18,10);g.restore()}}
  if(st==4)oldman(V,sx,1.3,{walk:SPD(V)})},.86,st==4?4:5)}
function ronA(V){const x=X(V),sp=SPD(V),lk=at(V,T.turn,T.turn+.16)*(1-at(V,T.back,T.back+.2)),se=at(V,T.see,T.see+.3);
 const F=bf(x,0,L(L(.95,-.35,lk),-.9,se)),sw=Math.sin(x*2.75)*Math.min(1,sp*.75),lo=.93+.22*cl(sp-1);
 return{id:'R',x,z:0,grip:.15,arm:1.05,hand:s=>F(s*.39,lo+(V>T.see?jump(V,T.see,T.see+.22,.07):0),.1-s*sw*.42),hd:L(L(.95,-.35,lk),-.9,se),hyaw:L(L(-.4,-.4,lk),.1,se),run:sp*.42,ph:x*2.75,mood:lk>.5?5:V>T.see+.12?3:0,h:V>T.see?jump(V,T.see,T.see+.22,.07):0,tilt:.03*Math.sin(x*2.75)}}
function shotA(V){const x=X(V),pan=key([[0,0],[T.halt,0],[T.see+.1,-.12]],V),d=key([[0,3.35],[1.4,3.2],[T.turn+.2,3.02],[T.back,3.02],[3.6,3.35],[T.old,3.35],[T.cutB,2.95]],V);
 setCam([x-.5+pan+OX(V)*.6,1.62,d],[x-.5+pan+OX(V)*.6,1.62,0],1380);room();shadeA(V);
 const f=P([x,0,0]),q=P([x+OFF,0,WZ]);g.save();g.filter='blur(6px)';g.fillStyle='rgba(20,12,40,.5)';g.beginPath();g.moveTo(f[0]-90,f[1]+8);g.lineTo(f[0]+70,f[1]+8);g.lineTo(q[0]+80,q[1]);g.lineTo(q[0]-80,q[1]);g.fill();g.restore();
 const pw=LAMPS.map((l,i)=>i==0||i==5?.0:i==4?at(V,7.9,8.3)*flick(V)+(V<7.9?.12:0):flick(V));light(LAMPS.map((l,i)=>[l,pw[i],i==1?2.3:1.95]),'#241d44');
 const lum=LAMPS.reduce((a,l,i)=>a+pw[i]*Math.exp(-(((x+OFF*.55-l)/1.25)**2)),0);foot([x,0,0]);people(()=>fig(ronA(V),V,true),{lum:L(.62,1,cl(lum*1.15)),fy:f[1]+6});LAMPS.forEach((l,i)=>lamp(l,pw[i],V))}
// ---- shot two: hand on the wall
const BX=X(20)-.1;
function shotB(V){const u=at(V,T.cutB,T.touch+.3),cx=BX-.62;setCam([cx,1.66,L(2.55,2.3,u)],[cx,1.66,0],1380);room();const lift=at(V,T.lift,T.touch),m=at(V,T.melt,T.boy+.1),
 palm=[BX-.8,L(1.4,1.25,at(V,T.melt+.05,T.boy+.15)),WZ+.12],zR=-.98,dn=at(V,T.boy,T.smile+.2);
 cast(()=>{const sx=BX-1.5+(V<T.melt+.17?0:.16),wob=V>T.melt&&V<T.boy+.25;
  if(V<T.melt+.17)oldman(V,sx,L(1.3,1.0,at(V,T.melt,T.melt+.17)),{palm,lift});
  else{const k=L(.86,.98,pop_((V-T.melt-.17)/.5)),F=bf(sx,WZ,.3),w=at(V,T.smile+.25,T.smile+.4),hp=V>T.smile+.3?.07*Math.abs(Math.sin((V-T.smile)*9)):0;fig({id:'R1',x:sx,z:WZ,k,hz:1.5,hd:.3,h:hp,arm:1.7,tilt:.06*Math.sin(V*8)*w,hand:s=>s>0?[sx+(palm[0]-sx-.1)/k,palm[1]/k,WZ]:F(-.42,L(.85,1.75+.12*Math.sin(V*13),w),.05),grip:.95},V,true)}},.88,4);
 light([[BX-1.25,1,2.0,1.75]],'#241d44');
 const F=bf(BX,zR,-1.75),mood=V<T.lift+.15?3:V<T.smile?2:1;
 foot([BX,0,zR]);people(()=>fig({id:'R',x:BX,z:zR,hd:-1.55,hyaw:L(.62,.7,dn),tilt:-.05-.06*dn,mood,arm:1.3,crouch:dn*.6,hand:s=>{const r=[BX+(s>0?-.05:.15),.92,zR+(s>0?-.25:.2)];return s<0?r:r.map((v,i)=>L(v,palm[i],lift))},grip:.85},V,true),{lum:.96,fy:P([BX,0,zR])[1]+6});lamp(BX-1.25,1,V)}
// ---- shot three: two men, two boys
const CX=40,GY=1.9;
function kidC(V,who){const me=who?1:-1,up=who?T.hop2:T.hop,b=at(V,up,up+.35),P_=T.pass,hx=CX+me*.68,arc=.55*Math.sin(cl((V-up)/.35)*3.14);
 let kick=0;P_.concat(T.shoot).forEach((t,i)=>{const w=i==4?0:i%2;if(w==who)kick=Math.max(kick,Math.exp(-(((V-t)/.1)**2)))});const joy=V>T.shoot+.3?Math.abs(Math.sin((V-T.shoot-.3)*6))*.2:0;
 return{id:who?'M1':'R1',x:hx+.05*Math.sin(V*5+who),y:b*GY+arc+joy,k:.95,kick,b,joy}}
function ballC(V){const Q=T.pass,a=CX-.22,c=CX+.22;if(V<Q[0])return[a,GY+.13];for(let i=0;i<Q.length;i++){const t1=Q[i+1]||T.shoot;if(V<t1){const u=(V-Q[i])/(t1-Q[i]),f=i%2?[c,a]:[a,c];return[L(f[0],f[1],u),GY+.13+(.9+.25*i)*4*u*(1-u)]}}return[a,GY+.13]}
function shotC(V){const z=key([[T.cutC,4.0],[T.shoot,3.8],[T.land,3.75],[T.grin,3.35],[TOTAL,3.2]],V),cy=key([[T.cutC,2.1],[T.shoot,2.1],[T.land,1.95],[T.grin,1.52]],V);setCam([CX,cy,z],[CX,cy,0],1380);room();
 const ent=1-at(V,T.enter,T.there),mx=CX+.84+ent*1.9,sh=(V-T.shoot)/(T.land-T.shoot);
 cast(()=>{for(const w of[0,1]){const q=kidC(V,w),wx=w?mx-.84+.72:q.x;if(w&&V<T.enter+.1)continue;const F=bf(wx,WZ,0),me=w?1:-1,p=P([0,0,WZ]),y=q.y;g.save();g.translate(0,-y*p[2]);
   fig({id:q.id,x:wx,z:WZ,k:q.k,hz:1.5,hd:-me*.3,run:w&&ent>.02?.45:0,ph:mx*2.75,tilt:.07*Math.sin(V*7+w),...(w&&ent>.02?{}:{hand:s=>{const j=at(V,T.shoot+.15,T.shoot+.45);return F(s*.5,L(1.15+.12*Math.sin(V*9+s+w),1.85+.08*Math.sin(V*11),j),.05*(1-j))},foot:s=>s==-me?F(s*(.14+.3*q.kick),.08+.3*q.kick,.1):F(s*.13,.08,0)})},V,true);g.restore()}
  if(V>T.hop+.3&&V<T.shoot+.06){const b=ballC(V);sball(b[0],b[1],.135)}},.86,4);
 light([[CX,1,2.75,3.0]],'#2a2350');
 const wall_=V<T.shoot+.1,dn=at(V,T.land-.1,T.land+.12)*(1-at(V,T.look,T.look+.2)),lk=at(V,T.look,T.look+.22),g2=at(V,16.95,17.15)*(1-at(V,17.75,17.95)),fr=Math.max(g2,at(V,T.there-.1,T.there+.2)*(1-at(V,T.hop,T.hop+.2))),fy=P([CX,0,0])[1];
 const mk=w=>{const me=w?1:-1,see=Math.max(lk,fr),x=w?mx:CX-.84,F=bf(x,0,Math.PI+me*.35);return{id:w?'M':'R',kt:w?0:1,n:w?10:7,x,z:0,hd:me*L(-2.55,-1.75,Math.max(see,dn)),hyaw:me*L(L(.1,.75,see),.75,dn),tilt:me*(-.05)+(dn*me*-.1),run:w?ent>.01?.42*cl(ent*6):0:0,ph:mx*2.75,mood:V>T.grin?1:lk>.3||dn>.3?3:g2>0?1:0,h:V>T.land?.04*hit_(V,T.land):0,...(!w&&V>T.there||w&&ent<.01?{pose:V>T.grin+.1?'idle':'idle'}:{})}};
 foot([CX-.84,0,0]);foot([mx,0,0]);if(sh>.4)foot([CX,0,.35]);people(()=>{fig(mk(0),V,true);if(mx<CX+2.6)fig(mk(1),V,true);
  if(sh>0){const u=cl(sh),v=V-T.land,y=u<1?L(GY+.13,.17,u*u)+1.3*4*u*(1-u)*.6:.17+.42*Math.abs(Math.sin(cl(v/.5)*3.14))*(1-cl(v/.5))+0,z_=L(WZ,.35,u);footy([L(CX-.22,CX,u),y,z_],L(.15,.17,u),u<1?V*9:T.land*9+1.2*(1-Math.exp(-v*4)),0)}},{lum:.95,fy:fy+6,rimA:.6});
 if(sh>0&&sh<.5){const p=P([L(CX-.22,CX,sh),GY+.6,L(WZ,.35,sh)]);g.save();g.globalCompositeOperation='lighter';const G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],420);G.addColorStop(0,`rgba(255,230,170,${.8*(1-sh*2)})`);G.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=G;g.fillRect(0,0,W,H);g.restore()}
 lamp(CX,1,V,5.0)}
const hit_=(V,t)=>Math.sin(cl((V-t)/.2)*3.14);
function film(V){V<T.cutB?shotA(V):V<T.cutC?shotB(V):shotC(V);vign(.5)}
window.BLUR=V=>V>T.shoot-.05&&V<T.land+.5||V>T.enter&&V<T.hop2+.4?4:3;
const foot=q=>{const p=P(q);if(!p)return;const G=g.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,'rgba(10,6,24,.75)');G.addColorStop(1,'rgba(10,6,24,0)');g.save();g.translate(p[0],p[1]);g.scale(p[2]*.48,p[2]*.13);g.fillStyle=G;g.fillRect(-1,-1,2,2);g.restore()};
