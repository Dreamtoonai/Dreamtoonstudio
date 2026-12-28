// Helpers every film needs: a figure, its hands and feet, words on screen, motion blur.
const at=(V,a,b)=>ss((V-a)/(b-a));                       // 0 before a, 1 after b, smooth between
const pulse=(V,t,k=8)=>V>t?Math.exp(-(V-t)*k):0;         // 1 at t, then dies away: camera shake, squash
const jump=(V,a,b,h)=>V>a&&V<b?Math.sin((V-a)/(b-a)*Math.PI)*h:0;
const hops=(V,a,h=.25)=>V>a?Math.abs(Math.sin((V-a)*Math.PI/.42))*h:0;
// body frame: s = side (+1 is the figure's own left, screen right when hd is 0), y = up, f = forward. metres.
const bf=(x,z,hd)=>(s,y,f)=>[x+Math.cos(hd)*s+Math.sin(hd)*f,y,z-Math.sin(hd)*s+Math.cos(hd)*f];
const POSE={ // each returns s => where that hand is
 idle:(F,V)=>s=>F(s*.38,.9+Math.sin(V*4)*.02,.12), head:F=>s=>F(s*.42,1.74,.12), wide:(F,V,h=0)=>s=>F(s*.68,1.2+h,.05),
 up:(F,V,h=0)=>s=>F(s*.55,1.95+h+Math.sin(V*24+s)*.05,.1), shrug:F=>s=>F(s*.55,1.18,.3), sky:(F,V,h=0)=>s=>F(s*.22,2.25+h,.1),
 clap:(F,V)=>s=>F(s*(.07+.13*Math.abs(Math.sin(V*13))),1.25,.4)};
// one figure. id face, kt kit number in KT, n shirt number. hd body turn, hyaw extra head turn, mood 0..7, h height off the ground,
// k size (.62 child, .85 teenager), hz head size (1.3 grown, 1.55 child), hand / foot: your own s => [x,y,z] instead of a pose
function actor(V,mk){const q=mk(V),F=bf(q.x,q.z||0,q.hd||0),h=q.h||0,hands=v=>{const r=mk(v),G=bf(r.x,r.z||0,r.hd||0);return r.hand||POSE[r.pose||'idle'](G,v,r.h||0)};
 // hands are the mean of the last eighth of a second, so they glide when the pose changes
 const i=shotOf(V),S=[0,1,2,3,4,5].map(e=>{const v=V-e*.024;return v>0&&shotOf(v)==i?hands(v):hands(V)});
 const o={at:[q.x,q.z||0],hd:q.hd||0,hyaw:q.hyaw||0,mood:q.mood||0,hop:h,run:q.run||0,ph:q.run?V*11:0,tilt:q.tilt||0,hand:s=>S.map(f=>f(s)).reduce((a,b)=>a.map((v,j)=>v+b[j])).map(v=>v/6),grip:()=>(q.pose||'idle')=='idle'?.2:.95};
 if(!q.run)o.foot=q.foot||(s=>{const p=F(s*.14,.08,0);return[p[0],p[1]+h,p[2]]});
 const p=P([q.x,0,q.z||0]);if(!p)return;const k=q.k||1;g.save();g.translate(p[0],p[1]);g.scale(k,k);g.translate(-p[0],-p[1]);player({id:q.id,k:0,kt:q.kt,n:q.n,hz:q.hz||1.3},V,o);g.restore()}
const shotOf=V=>{const i=CUT.findIndex(c=>V<c);return i<0?CUT.length:i};
// words: [from, to, y, size, colour, text]. they pop in, and the last one stays
function words(V){for(const[a,b,y,z,co,t]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.3*Math.exp(-e*13),o=b==TOTAL?1:1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.03);g.scale(k,k);txt(t,0,0,z,co,34,900);g.restore()}
 if(window.EXTRA)EXTRA(V);txt('@Velox90',190,1740,34,'rgba(255,255,255,.8)',6)}
// draw(V) gives one finished frame. film() is drawn `blur` times inside the frame for motion blur; words stay sharp
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.draw=V=>{const c0=shotOf(V),blur=window.BLUR?BLUR(V):3;for(let k=0;k<blur;k++){g=MG;const v=V+k/(60*blur),u=shotOf(v)==c0&&v<TOTAL?v:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;words(V);return AC.toDataURL('image/jpeg',.94)};
window.META=()=>({total:TOTAL,cuts:CUT,T,caps:CAP.map(c=>c[0])});
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);CAST.forEach((id,k)=>[0,1,2,3].forEach((m,i)=>face(id,150+i*260,200+k*330,110,0,m)));return c.toDataURL('image/jpeg',.92)};
