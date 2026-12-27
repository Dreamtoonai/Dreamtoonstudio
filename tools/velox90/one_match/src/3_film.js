// One match is a whole life: the clock runs, the players age, old greats drop in for one trick each
const T={fight:1.45,s1:2.6,spin:3.95,g1b:5.2,k1:5.75,n1:6.12,s2:7.5,p2:9.25,g2b:9.6,k2:10.2,n2:11.1,s3:12.2,z:13.0,g3b:13.9,h3:14.65,n3:14.95,s4:16.3,foul:17.0,g4b:18.7,k4:19.4,n4:20.05,s5:21.4,trip:22.7,g5b:23.4,stop:24.2,leave:24.95,reach:26.3,up:26.9,end:28.6};
const CUT=[T.s1,T.g1b,T.s2,T.g2b,T.s3,T.g3b,T.s4,T.g4b,T.s5,T.g5b];
const ERA=[[0,"1'"],[T.s1,"20'"],[T.s2,"45'"],[T.s3,"60'"],[T.s4,"75'"],[T.s5,"90'"]];
const at=(V,a,b)=>ss((V-a)/(b-a));
const bf=(x,z,hd)=>(s,y,f)=>[x+Math.cos(hd)*s+Math.sin(hd)*f,y,z-Math.sin(hd)*s+Math.cos(hd)*f];
const HO={n:['n',8,9],h:['h',10,14],K:['K',8,8],I:['I',11,10],J:['J',8,10]};
KT.push(['#1d2f63','#ffd21f','#1d2f63','','#ffd21f']);HO.I[1]=KT.length-1;KT.push(['#2548bd','#ffffff','#ffffff','','#d8202b']);HO.h[1]=KT.length-1;
// one figure. q: id kt n x z k hz rot piv o
function fig(q,V){const p=P([q.x,0,q.z]);if(!p)return;const k=q.k||1,o=q.o;o.at=[q.x,q.z];o.ph??=0;o.run??=0;
 if(q.rot){g.fillStyle='rgba(0,25,8,.3)';g.beginPath();g.ellipse(p[0],p[1],p[2]*.9*k,p[2]*.13,0,0,7);g.fill();o.sky=true}
 g.save();g.translate(p[0],p[1]);g.scale(k,k);if(q.rot){const h=(q.piv||.9)*p[2],l=(q.lift||0)*p[2];g.translate(0,-h-l);g.rotate(q.rot);g.translate(0,h0(q)*p[2])}g.translate(-p[0],-p[1]);player({id:q.id,k:0,kt:q.kt,n:q.n,hz:q.hz||1.35},V,o);g.restore()}
const h0=q=>q.c||.95;
// hands glide between poses
const soft=(mk,V)=>{const o=mk(V);if(!o||!o.o.hand)return o;const i=CUT.findIndex(c=>V<c),S=[0,1,2,3,4,5].map(e=>{const v=V-e*.024;if(!e||v<=0||CUT.findIndex(c=>v<c)!=i)return o.o.hand;const r=mk(v);return r&&r.o.hand||o.o.hand});o.o.hand=s=>S.map(h=>h(s)).reduce((a,b)=>a.map((v,j)=>v+b[j])).map(v=>v/6);return o};
const PO={idle:(F,V)=>s=>F(s*.38,.9+Math.sin(V*4)*.02,.12),head:F=>s=>F(s*.42,1.74,.12),up:(F,V,h=0)=>s=>F(s*.55,1.95+h+Math.sin(V*24+s)*.05,.1),wide:(F,h=0)=>s=>F(s*.68,1.2+h,.05),shrug:F=>s=>F(s*.55,1.18,.3),sky:(F,h=0)=>s=>F(s*.22,2.25+h,.1),clap:(F,V)=>s=>F(s*(.07+.13*Math.abs(Math.sin(V*13))),1.25,.4)};
const swing=e=>e<-.3||e>.45?null:e<-.08?[L(0,-.45,ss((e+.3)/.22)),L(.08,.38,ss((e+.3)/.22))]:e<.1?[L(-.45,.62,ss((e+.08)/.18)),e<0?L(.38,.12,(e+.08)/.08):L(.12,.6,e/.1)]:[L(.62,0,ss((e-.1)/.35)),L(.6,.08,ss((e-.1)/.35))];
const feet=(F,h=0,sw,ks)=>s=>{if(sw&&s==ks)return F(s*.1,sw[1]+h,sw[0]);const q=F(s*.14,.08,.0);return[q[0],q[1]+h,q[2]]};
const jump=(V,a,b,h)=>V>a&&V<b?Math.sin((V-a)/(b-a)*Math.PI)*h:0,hops=(V,a,h=.3)=>V>a?Math.abs(Math.sin((V-a)*Math.PI/.42))*h:0;
const mk=(id,kt,n,x,z,o,e={})=>({id,kt,n,x,z,o,...e});
const run=(V,sp=11,e={})=>({hd:0,run:1,ph:V*sp,mood:0,...e});
// stand, kick and then rejoice or grieve
function still(id,kt,n,x,z,V,{hd=0,mood=0,pose='idle',h=0,sw=null,ks=1,hyaw=0,e={}}={}){const F=bf(x,z,hd),o={hd,mood,hyaw,hop:h,foot:feet(F,h,sw,ks)};o.hand=sw?s=>F(s*.66,1.12+(s==ks?-.1:.2)+h,-.1):pose=='wide'||pose=='sky'?PO[pose](F,h):PO[pose](F,V,h);o.grip=()=>pose=='idle'?.2:.95;return mk(id,kt,n,x,z,o,e)}
const slide=(id,kt,n,x,z,V,k,mood=3)=>{const F=bf(x,z,0);return mk(id,kt,n,x,z,{hd:k*.5,mood,run:0,foot:s=>F(s*.25+k*.0,.1,.1+s*.1),hand:s=>F(s*.65,1.5,.1),grip:()=>.9},{rot:-k*1.15,piv:.42,c:.95})};
const fly=(V,a,b,A,B,h=0,cx=0)=>{const u=cl((V-a)/(b-a));return[L(A[0],B[0],u)+Math.sin(u*Math.PI)*cx,L(A[1],B[1],u)+h*4*u*(1-u),L(A[2],B[2],u),(V-a)*13]};
const innet=(V,t,H)=>{const e=V-t;return[H[0],Math.max(.12,H[1]-4.9*Math.max(0,e-.12)**2),L(1.2,.85,cl(e/.5)),t*13+e*2]};
const dribl=(x,z,V,f=5)=>[x+.05*Math.sin(V*f),.12+Math.abs(Math.sin(V*f*1.6))*.05,z,V*12];
const RN=(e)=>[['R1',10],['R2',12],['R',4],['R',1],['R',1],['R4',14]][e],MN=(e)=>[['M1',11],['M2',13],['M2',13],['M',0],['M',0],['M4',15]][e];
let A_=[],B_=null; // actors and ball of this instant
const R_=(e,x,z,V,o)=>still(...RN(e),7,x,z,V,o),M_=(e,x,z,V,o)=>still(...MN(e),10,x,z,V,o);
const add_=(f,V)=>{const q=soft(f,V);if(q)A_.push(q)};
const sceneOf=V=>{let i=CUT.findIndex(c=>V<c);return i<0?CUT.length:i};
const KD={k:.62,hz:1.55};
function cloud(V,e){const n=22;for(let i=0;i<n;i++){const a=i*2.4+V*3,r=.42*Math.sqrt((i+1)/n)*(1+.15*Math.sin(V*19+i)),p=P([Math.cos(a)*r*1.35,.62+Math.sin(a)*r,.35]);g.fillStyle=O;g.beginPath();g.arc(p[0],p[1],p[2]*(.23+.05*Math.sin(V*23+i)),0,7);g.fill()}
 for(let i=0;i<n;i++){const a=i*2.4+V*3,r=.42*Math.sqrt((i+1)/n)*(1+.15*Math.sin(V*19+i)),p=P([Math.cos(a)*r*1.35,.62+Math.sin(a)*r,.35]);g.fillStyle=i%3?'#f3dcb8':'#e2c193';g.beginPath();g.arc(p[0],p[1],p[2]*(.205+.05*Math.sin(V*23+i)),0,7);g.fill()}
 for(const[id,a0]of[['R1',2.6],['M1',.5]]){const a=a0+Math.sin(V*9+a0)*.5,p=P([Math.cos(a)*.62,.75+Math.sin(a)*.42,.4]);face(id,p[0],p[1],p[2]*.23,Math.sin(V*8)*.4,3,Math.sin(V*17+a0)*.5)}
 for(let i=0;i<5;i++){const a=V*4+i*1.26,p=P([Math.cos(a)*.95,.75+Math.sin(a)*.72,.4]);star5(p[0],p[1],p[2]*.09,V*7+i,'#ffe14a')}}
let AFTER=null,NET=null;
const SCN=[
// 0 two boys and a ball
V=>{setCam([0,1.0,2.85-.15*V],[0,.92,0],1380);AFTER=null;const d=at(V,.9,T.fight)*.16;if(V<T.fight+.05){for(const k of[-1,1])add_(v=>mk(...(k<0?RN(0):MN(0)),k<0?7:10,k*(.5-d),0,run(v,13,{mood:v<.8?1:2,hyaw:-k*.35*at(v,.5,.9),tilt:-k*.12*at(v,.6,1.3),ph:v*13+k}),KD),V);B_=dribl(.08*Math.sin(V*6),.55,V)}
 else{B_=null;AFTER=()=>cloud(V)}return{w:0,sc:V*4.5}},
// 1 R9 bewitches the young Messi
V=>{setCam([.15,1.5,3.9],[.12,1.45,0],1380);const go=Math.max(0,V-T.spin),e=V-T.s1;
 add_(v=>{const g_=Math.max(0,v-T.spin);const x=-.55+(g_>0?4.2*g_*g_+1.2*g_:0),F=bf(x,.35,.35),r=(v-T.s1)*9;if(x>3.4)return null;if(g_>0)return mk(...HO.n,x,.35,run(v,14,{hd:1.0,hyaw:-.5,mood:1}),{});const o={hd:.35,mood:1,hop:Math.abs(Math.sin(r))*.04,hand:s=>F(s*.62,1.05+.12*Math.sin(r+s),.1),grip:()=>.6,foot:s=>{const a=r+(s>0?0:Math.PI),c=Math.max(0,Math.sin(a));return F(s*(.16+.14*c),.09+.22*c,.12+.34*Math.sin(a)*c+.2*c)}};return mk(...HO.n,x,.35,o)},V);
 add_(v=>{const g_=v-T.spin,s=g_>0?cl(g_/1.0):0;const x=.85,o=still(...MN(1),10,x,-.1,v,{hd:-.7,mood:g_>0?3:2,pose:g_>0?'wide':'idle',hyaw:g_>0?0:.1*Math.sin(v*9)});if(g_>0){o.o.hd=-.7+s*Math.PI*4*(2-s);const F=bf(x,-.1,o.o.hd);o.o.hand=q=>F(q*.68,1.35,0);o.o.foot=feet(F)}return o},V);
 B_=go>0?[-.35+4.2*go*go+1.5*go,.12,.75,V*14]:[-.38,.12,.78,Math.sin(e*9)*.4];
 AFTER=go>.75?()=>{for(let i=0;i<4;i++){const a=V*6+i*1.57,p=P([.85+Math.cos(a)*.42,2.32+Math.sin(a)*.09,-.1+Math.sin(a)*.3]);star5(p[0],p[1],p[2]*.075,V*5+i,'#ffe14a')}}:null;return{w:1}},
// 2 first goal: Ronaldo
V=>shot(V,1,()=>{const s=V>T.n1;add_(v=>v<T.k1-.3?mk(...RN(1),7,-.75+.25*(v-T.g1b),-2.6+1.4*(v-T.g1b),run(v,13,{mood:1})):R_(1,-.6,-1.85+.6*at(v,T.n1,T.n1+.4),v,{hd:.25,mood:1,sw:swing(v-T.k1),pose:v>T.n1?'up':'idle',h:hops(v,T.n1+.1,.4)}),V);
 add_(v=>v<T.k1-.05?mk(...MN(1),10,1.7-1.1*(v-T.g1b),-1.6,run(v,13,{hd:-.7,mood:2})):v<T.n1+.35?slide(...MN(1),10,1.1-.9*at(v,T.k1-.05,T.n1),-.95,v,-1):M_(1,.72,-1.15,v,{mood:2,pose:'head'}),V);
 add_(v=>still(...HO.h,1.6,-2.3,v,{mood:v<T.n1?5:3,pose:v>T.n1?'head':'wide',h:jump(v,T.k1,T.k1+.55,.6)}),V);
 add_(v=>still(...HO.n,-1.75,-3.3,v,{mood:1,pose:v>T.n1?'up':'idle',h:hops(v,T.n1+.2,.25)}),V);
 const H=[1.05,1.75];B_=V<T.k1?[-.45+.1*(V-T.k1),.12,-1.5+1.6*Math.min(0,V-T.k1),V*12]:V<T.n1?fly(V,T.k1,T.n1,[-.45,.12,-1.45],[...H,1.2],.1):innet(V,T.n1,H);NET=[H,V-T.n1]}),
// 3 Kaka carries it
V=>{setCam([Math.sin(V*2)*.12,1.5,3.8],[0,1.42,0],1380);add_(v=>mk(...HO.K,.0+.12*Math.sin(v*4),.45,run(v,13,{mood:1,hyaw:.3*at(v,T.p2-.4,T.p2),tilt:.05*Math.sin(v*13)})),V);add_(v=>mk(...RN(2),7,-1.0,-.75-.25*(v-T.s2),run(v,12.3,{mood:v>8.4?3:2,hyaw:.25})),V);
 add_(v=>{const F=bf(1.05,-.35,0),o=run(v,12.6,{mood:1,hyaw:-.35});o.hand=s=>s>0?F(.5,2.0+.08*Math.sin(v*16),.1):F(-.42,1.05,.1+.2*Math.sin(v*12.6));o.grip=()=>.95;return mk(...MN(2),10,1.05,-.35,o)},V);
 B_=V<T.p2?dribl(.05+.12*Math.sin(V*4),1.0,V,6):fly(V,T.p2,T.p2+.45,[.05,.12,1.0],[2.6,.3,.3],.1);AFTER=null;return{w:2,sc:V*6.5}},
// 4 Messi's chip
V=>shot(V,2,()=>{add_(v=>v<T.k2-.3?mk(...MN(2),10,.75-.2*(v-T.g2b),-3+1*(v-T.g2b),run(v,13,{mood:0})):M_(2,.65-.2*at(v,T.n2,T.n2+.4),-2.4+1.1*at(v,T.n2,T.n2+.4),v,{hd:-.25,mood:v>T.k2+.3?1:0,sw:swing(v-T.k2),ks:-1,pose:v>T.n2?'sky':'idle',h:hops(v,T.n2+.1,.12)}),V);
 add_(v=>v<T.k2-.05?mk(...RN(2),7,-1.5+1.1*(v-T.g2b),-1.3,run(v,13,{hd:.6,mood:2})):v<T.n2+.2?slide(...RN(2),7,-.85+.5*at(v,T.k2-.05,T.k2+.5),-1.0,v,1):R_(2,-.85,-1.5,v,{mood:2,pose:'head'}),V);
 add_(v=>still(...HO.K,1.75,-3.4,v,{mood:1,pose:v>T.n2?'up':'idle',h:hops(v,T.n2+.15,.3)}),V);const H=[-.7,1.2];B_=V<T.k2?[.55,.12,-2.05,V*8]:V<T.n2?fly(V,T.k2,T.n2,[.55,.12,-2.0],[...H,1.2],1.9):innet(V,T.n2,H);NET=[H,V-T.n2]}),
// 5 Zlatan kicks it into the clouds
V=>{const e=V-T.z,up=at(V,T.z+.05,T.g3b);setCam([.1,L(1.4,1.7,up),4.0],[0,L(1.5,1.95,up),0],1380);
 add_(v=>{const u=v-T.z,h=jump(v,T.z-.35,T.z+.4,.55),x=0,F=bf(x,.2,.3),kk=cl((u+.22)/.2)*(1-cl((u-.12)/.25)),o={hd:.3,mood:u<-.3?2:u<.1?2:1,hop:h,foot:s=>{const q=F(s*.14,.08+h,0);return s>0?mx(q,F(.85,2.35,.45),kk):[q[0]-.1*kk,q[1]+.2*kk,q[2]]},hand:s=>F(s*L(.4,.75,cl(h*3)),L(.95,1.35,cl(h*3))+h,0),grip:()=>.4};if(u>.55){o.hand=PO.wide(F);o.grip=()=>1}return mk(...HO.I,x,.2,o,h>.02?{rot:-.32*cl(h*2.5),piv:.95,c:.95}:{})},V);
 add_(v=>R_(3,-1.12,-.6,v,{hd:.3,mood:v<T.z?0:5,pose:v>T.z+.1?'wide':'idle'}),V);add_(v=>M_(3,1.15,-.6,v,{hd:-.3,mood:v<T.z?2:3,pose:v>T.z+.05?'head':'idle'}),V);
 B_=V<T.z?fly(V,T.s3,T.z,[-3,1.4,1.0],[.7,1.95,.55],.7):[.7+.1*e,1.95+7.5*e,.55-1*e,V*20];AFTER=e>0&&e<.3?()=>{const p=P([.7,1.95,.6]);star5(p[0],p[1],p[2]*.45*(1-e/.3),e*3,'#ffe14a')}:null;return{w:2}},
// 6 the header
V=>shot(V,3,()=>{const h=v=>jump(v,T.h3-.45,T.h3+.55,1.35);add_(v=>R_(3,-.35,-1.5+.4*at(v,T.n3+.2,T.n3+.5),v,{mood:v<T.h3-.1?5:v<T.h3+.1?2:1,pose:v>T.n3+.35?'up':'wide',h:h(v)+hops(v,T.h3+.65,.3)}),V);
 add_(v=>M_(3,1.0,-1.5,v,{hd:-.2,mood:v<T.h3?5:v<T.n3+.3?3:2,pose:v>T.n3?'head':'idle'}),V);add_(v=>still(...HO.I,-1.7,-3.2,v,{mood:1,pose:v>T.n3?'wide':'idle'}),V);
 const H=[.85,.75],hd=[-.15,3.25,-1.2];B_=V<T.h3?fly(V,T.g3b-.1,T.h3,[.2,8,-1.6],hd):V<T.n3?fly(V,T.h3,T.n3,hd,[...H,1.2]):innet(V,T.n3,H);NET=[H,V-T.n3]}),
// 7 the softest foul in history
V=>{setCam([.05,1.4,4.0],[0,1.38,0],1380);const e=V-T.foul;add_(v=>{const u=v-T.foul;if(u<0)return mk(...HO.J,.2,.35,run(v,13,{mood:1}));const x=u<.9?.2+1.35*u*u:1.29-3.6*(u-.9),F=bf(x,.35,0);const lf=.35*Math.abs(Math.sin(u*11));return mk(...HO.J,x,.35,{hd:0,mood:3,hand:s=>s>0?F(.12,.55,.3):F(-.5,1.7,.1),grip:()=>.9,foot:s=>F(s*.2,s>0?.42:.1,.15)},{rot:1.2*cl(u/.12)+(x-.2)*4.6,piv:.5,lift:lf*.4,c:.95})},V);
 add_(v=>{const u=v-T.foul,F=bf(-.95,-.1,.45),q=R_(4,-.95,-.1,v,{hd:.45,mood:u<.1?0:3,pose:u>.35?'shrug':'idle'});if(u<.35)q.o.hand=s=>s>0?F(.1,1.25,L(.2,.66,at(v,T.foul-.3,T.foul))):F(-.38,.95,.1);if(u<0){const w=run(v,12,{hd:.45,mood:0});w.hand=q.o.hand;w.grip=()=>.1;q.o=w}return q},V);
 add_(v=>M_(4,1.15,-.9,v,{hd:-.35,mood:v>T.foul+.1?3:1,pose:v>T.foul+.15?'up':'idle'}),V);
 B_=e<0?dribl(.25,.95,V,6):[.25+.5*Math.min(e,.6),.12,.95+.2*Math.min(e,.6),e*4];AFTER=null;return{w:2,sc:e<0?e*6.5:0}},
// 8 the free kick
V=>shot(V,4,()=>{add_(v=>v<T.k4-.3?mk(...MN(4),10,.75-.25*(v-T.g4b)/.4,-4.0+.9*(v-T.g4b)/.4,run(v,12,{mood:0,hd:-.2})):M_(4,.5+.05*at(v,T.n4,T.n4+.5),-3.1+1.7*at(v,T.n4,T.n4+.5),v,{hd:-.2,mood:v>T.k4+.3?1:0,sw:swing(v-T.k4),ks:-1,pose:v>T.n4?'up':'idle',h:hops(v,T.n4+.1,.3)}),V);
 const J=v=>jump(v,T.k4,T.k4+.55,.22);add_(v=>R_(4,-.4-.12*at(v,T.n4,T.n4+.4),-1.6,v,{mood:v<T.n4?3:2,hyaw:v>T.n4-.2?.4:0,pose:v>T.n4+.1?'head':'idle',h:J(v)}),V);add_(v=>still(...HO.I,-1.25,-1.7,v,{mood:v<T.n4?0:2,pose:v>T.n4+.1?'shrug':'idle',h:J(v)}),V);
 add_(v=>{const u=v-T.g4b;return still(...HO.J,1.5,-3.0,v,{mood:1,pose:v>T.n4?'up':'idle',h:hops(v,T.n4+.05,.35)})},V);
 const H=[-1.1,1.85];B_=V<T.k4?[.42,.12,-2.75,0]:V<T.n4?fly(V,T.k4,T.n4,[.42,.12,-2.7],[...H,1.2],.55,1.35):innet(V,T.n4,H);NET=[H,V-T.n4]}),
// 9 ninety minutes in the legs
V=>{setCam([0,1.45,3.7],[0,1.42,0],1380);const f=v=>at(v,T.trip,T.trip+.45),sp=6.5;
 add_(v=>{const o=run(v,7.5,{mood:v>T.trip?3:2,tilt:.1*Math.sin(v*7.5),run:.6});const u=f(v);if(u<=0)return mk(...RN(5),7,-.62,0,o);const F=bf(-.62,-.6*u,0);return mk(...RN(5),7,-.62,-1.6*u,{hd:.3,mood:3,hand:s=>F(s*.6,1.6,.2),grip:()=>1,foot:s=>F(s*.15,.1,-.1)},{rot:-1.4*u,piv:L(.95,.38,u),c:.95})},V);
 add_(v=>mk(...MN(5),10,.62,0,run(v,7.5,{mood:v>T.trip+.25?3:2,run:.6,ph:v*7.5+1.5,hyaw:v>T.trip+.2?-.5:0,tilt:-.08*Math.sin(v*7.5)})),V);B_=dribl(.45,.6,V,4);
 AFTER=()=>{for(const x of[-.62,.62])if(x>0||V<T.trip)for(const k of[-1,1])drop(x+k*.42,1.95,.2,V*1.6+k*.3+x)};return{w:3,sc:V*2.6}},
// 10 an empty goal
V=>{const pu=at(V,T.leave,T.reach),zc=L(4.2,2.75,pu);setCam([L(.1,0,pu),L(1.5,1.1,pu),zc],[0,L(1.3,1.22,pu),-3],1380);AFTER=null;const w1=at(V,T.leave+.1,T.reach);
 const RX=-.5,RZ=-2.9;add_(v=>{const u=at(v,T.reach+.15,T.up);if(u<1){const F=bf(RX,RZ,.2);return mk(...RN(5),7,RX,RZ,{hd:.2,hyaw:.2,mood:v<T.reach?2:0,hand:s=>s>0?F(L(.45,.62,u),L(1.5,1.25,u),.15):F(-.45,L(1.4,.95,u),.1),grip:()=>.6,foot:s=>F(s*.16,.09,0)},{rot:-1.42*(1-u)-.0001,piv:L(.36,.95,u),c:.95})}
   const F=bf(RX+.08,RZ,.12),o=still(...RN(5),7,RX+.08,RZ,v,{hd:.12,mood:1,hyaw:v<T.end-.5?.35:0});o.o.hand=s=>s>0?F(.52,1.42,-.12):F(-.38,.92,.1);return o},V);
 add_(v=>{if(v<T.stop)return mk(...MN(5),10,.35,-3.6+2*(v-T.g5b)/.8,run(v,8,{mood:1,run:.7}));if(v<T.leave)return M_(5,.35,-1.6,v,{mood:v<T.stop+.25?1:0,hyaw:-.6*at(v,T.stop+.25,T.stop+.5)});if(v<T.reach){const u=at(v,T.leave,T.reach),tn=at(v,T.leave,T.leave+.3);return mk(...MN(5),10,L(.35,.35,u),L(-1.6,-2.9,u),run(v,9,{hd:-Math.PI*tn*.93,run:.7*(1-at(v,T.reach-.2,T.reach)),mood:0}))}
   const back=at(v,T.up,T.up+.35),F=bf(.35,-2.9,L(-1.1,-.12,back)),o=still(...MN(5),10,.35,-2.9,v,{hd:L(-1.1,-.12,back),mood:v>T.up-.2?1:0,hyaw:v>T.up+.4&&v<T.end-.5?-.35:0});if(v<T.up+.1)o.o.hand=s=>s<0?F(-.1,1.2,.45):F(.38,.95,.1);else o.o.hand=s=>s<0?F(-.52,1.42,-.12):F(.38,.92,.1);return o},V);
 const lg=[['n4',8,9,-2.2],['h4',HO.h[1],14,-1.48],['K4',8,8,1.2],['I4',HO.I[1],10,1.83],['J4',8,10,2.45]];for(const[id,kt,n,x]of lg)add_(v=>{const c=v>T.up+.15;return still(id,kt,n,x,-4.6,v,{hd:-x*.12,mood:c?1:v>T.leave?0:2,pose:c?'clap':'idle'})},V);
 const z0=-1.2;B_=V<T.stop?[.3,.12,-3.1+1.9*(V-T.g5b)/.8,V*9]:V<T.leave?[.3,.12,z0,T.stop*9]:(u=>[.3,.12,L(z0,-.13,u),T.stop*9+u*9])(1-(1-cl((V-T.leave)/(T.end-T.leave)))**1.5);
 NET=[null,-1];return{w:3,goal:1,na:.5*(1-pu)}}];
function shot(V,e,fn){const q=[0,.12,-.1,.12,.05][e]||0,u=at(V,CUT[sceneOf(V)-1],CUT[sceneOf(V)-1]+2);AFTER=null;setCam([q*5*(1-u*.4),e==3?1.7:1.5,L(4.3,3.9,u)],[q,e==3?1.95:1.4,-1.5],1470);fn();return{w:e==1?1:2,goal:1,na:.55}}
const mx=(a,b,u)=>a.map((v,i)=>L(v,b[i],u));
function drop(x,y,z,t){const u=((t*.8)%1+1)%1,p=P([x+(x>0?.1:-.1)*u,y-.42*u*u,z]);if(!p)return;const r=p[2]*.03;g.fillStyle='#bfeaff';g.strokeStyle='#2b7fc4';g.lineWidth=r*.35;g.beginPath();g.arc(p[0],p[1],r,0,Math.PI);g.quadraticCurveTo(p[0]-r,p[1]-r*.8,p[0],p[1]-r*2.1);g.quadraticCurveTo(p[0]+r,p[1]-r*.8,p[0]+r,p[1]);g.fill();g.stroke()}
const HITS=[[T.k1,.4],[T.n1,1],[T.n2,1],[T.z,1.2],[T.h3,.5],[T.n3,1],[T.foul,.3],[T.k4,.4],[T.n4,1],[T.trip+.35,.8]],GOALS=[[T.n1,0],[T.n2,1],[T.n3,0],[T.n4,1]];
function film(V){A_=[];B_=null;NET=null;AFTER=null;const S_=SCN[sceneOf(V)](V);let j=0;for(const[q,a]of HITS){const d=V-q;if(d>0&&d<.6)j+=a*Math.exp(-d*8)}
 C.p=add(C.p,[Math.sin(V*71)*.03*j,Math.cos(V*83)*.03*j,0]);land(S_.w,S_.sc);if(S_.goal)lines();
 const it=[...A_.map(q=>[q.z,()=>fig(q,V)])];if(B_)it.push([B_[2],()=>footy(B_,sceneOf(V)?.125:.105,B_[3],1)]);if(S_.goal)it.push([0,posts]);it.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 if(S_.goal)net(S_.na,NET&&NET[0],NET?NET[1]:-1);if(AFTER)AFTER();
 const gl=GOALS.find(q=>V>=q[0]&&V<q[0]+1.3);if(gl)for(let i=0;i<70;i++){const e=V-gl[0],a=hsh(i,1)*6.3,s=500+hsh(i,2)*900,x=540+Math.cos(a)*s*e*.7,y=900+Math.sin(a)*s*e*.6+500*e*e;g.save();g.globalAlpha=1-ss((e-.9)/.4);g.translate(x,y);g.rotate(V*6+i);g.fillStyle=(gl[1]?['#7cc9ff','#fff','#ffd84a']:['#ff4a4a','#ffd84a','#fff'])[i%3];g.fillRect(-13,-7,26,14);g.restore()}
 vign(S_.w==3?.42:.28)}
const CAP=[[0,1.4,460,150,'#ffd84a','ONE MATCH = ONE LIFE'],...GOALS.map(q=>[q[0]+.03,q[0]+1.1,530,225,q[1]?'#7cc9ff':'#ff6a55','GOAL!']),[T.g5b+.35,T.leave+.1,470,170,'#ffd84a','OPEN GOAL!'],[T.end+.12,TOTAL,470,165,'#ffd84a','SO… WHO WON?']];
const TAG=[[T.s1+.15,T.spin+.5,'R9 RONALDO','#ffe14a'],[T.g1b+.05,T.n1+.0,'HENRY','#7cb4ff'],[T.s2+.15,T.p2,'KAKÁ','#ffe14a'],[T.s3+.1,T.g3b-.1,'ZLATAN','#ffe14a'],[T.s4+.1,T.foul+1.4,'NEYMAR','#ffe14a']];
function over(V){const i=ERA.findLastIndex(e=>V>=e[0]),s=V-ERA[i][0],cnt=k=>GOALS.filter(q=>q[1]==k&&V>=q[0]).length,la=k=>{const q=GOALS.filter(q=>q[1]==k&&V>=q[0]).at(-1);return q?V-q[0]:-1};
 hud(V>T.end?'FT':ERA[i][1],cnt(0),cnt(1),i&&s<.5?(1-ss(s/.5))*Math.PI*3:V>T.end&&V<T.end+.3?(V-T.end)/.3*Math.PI:0,la(0),la(1));
 for(const[a,b,y,z,co,t]of CAP){if(V<a||V>=b)continue;const e=V-a+(a?0:.4),k=1+.35*Math.exp(-e*13),o=b==TOTAL?1:1-ss((V-b+.1)/.1);g.save();g.globalAlpha=o;g.translate(540,y);g.rotate(-.03);g.scale(k,k);txt(t,0,0,z,co,34,t=='GOAL!'?900:920);g.restore()}
 for(const[a,b,t,co]of TAG){if(V<a||V>=b)continue;const e=V-a,X=L(-900,0,ss(e/.2)),o=1-ss((V-b+.12)/.12);g.save();g.globalAlpha=o;g.translate(540+X,480);g.rotate(-.02);txt(t,0,0,150,co,30,880);g.restore()}
 if(V>T.end+.4)txt('Invented match, invented score. Just for fun.',540,575,36,'#fff',9,900);txt('@Velox90',540,1740,34,'rgba(255,255,255,.8)',6);
 for(const[a]of ERA.slice(1)){const e=Math.abs(V-a);if(e<.12){g.fillStyle=`rgba(255,250,235,${(1-e/.12)*.85})`;g.fillRect(0,0,W,H)}}}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.META=()=>({total:TOTAL,cuts:CUT,T,era:ERA.map(e=>e[0]),goals:GOALS,caps:CAP.map(c=>c[0]),tags:TAG.map(c=>c[0])});
window.draw=(V,sub=V>T.foul&&V<T.g4b?6:3)=>{const c0=sceneOf(V);for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub),u=sceneOf(vv)==c0&&vv<TOTAL?vv:V;MG.save();film(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;over(V);return AC.toDataURL('image/jpeg',.94)};
window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);g.fillStyle='#5a9be0';g.fillRect(0,0,W,H);['n4','h4','K4','I4','J4'].forEach((id,k)=>[0,1].forEach((m,i)=>face(id,270+i*500,230+k*370,130,0,m)));return c.toDataURL('image/jpeg',.92)};
