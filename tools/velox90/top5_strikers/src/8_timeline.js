// Order of the video: intro, goals, celebrations, ending, transitions
const CC={Z:['#fff','#c9d3ea','#ffd84a','#8a9cc8'],L:['#d3202e','#fff','#ffd84a','#fff'],S:['#6fb7ea','#fff','#ffd84a','#2b6cb0'],H:['#d8202b','#fff','#ffd84a','#2458c4'],N:['#ffd92e','#0c9a53','#2458c4','#fff']};
const wv=(s,v)=>{let k=0;while(s.warp[k+1][0]<=v)k++;const w=s.warp;return L(w[k][1],w[k+1][1],(v-w[k][0])/(w[k+1][0]-w[k][0]))};
const iw=(s,t)=>{let k=0;while(s.warp[k+1][1]<=t)k++;const w=s.warp;return L(w[k][0],w[k+1][0],(t-w[k][1])/(w[k+1][1]-w[k][1]))};
const CEL=.42;
window.META=()=>({total:TOTAL,intro:IN,end:T0,sc:SC.map(s=>({t0:s.t0,len:s.len,goal:s.t0+s.goalV,hit:s.t0+iw(s,HIT[s.id]),kicks:s.kicks.map(t=>s.t0+iw(s,t))}))});
function pose_(s,c){const J={mood:1,stance:1};if(s.cel=='up')Object.assign(J,{up:ss(c/.2),hop:Math.abs(Math.sin(c*7))*.22,stance:0});if(s.cel=='wide')Object.assign(J,{wide:ss(c/.2),hop:Math.abs(Math.sin(c*6))*.12});if(s.cel=='hips')Object.assign(J,{hips:ss(c/.2)});return J}
const pit=(p,t,o)=>({p:o&&o.at||pos(p,t),star:H4.has(p.id),d:()=>player(p,t,o)});
function scene(V){let i=SC.findIndex(s=>V<s.t0+s.len);
 if(V<IN){S=IS;const t=V*.62,z=pos(S.pl[0],t)[1],u=V/IN;CAMX={roll:Math.sin(V*3)*.02,zoom:1,dof:3};setCam([L(-.35,.3,ss(u)),L(1.05,1.45,ss(u)),z-L(3.7,3.0,ss(u))],[0,1.32,z],1500);
  world(V,t,.6,S.pl.map(p=>pit(p,t,{mood:p.id=='S'||p.id=='N'?1:0,hd:Math.PI+Math.atan2(-pos(p,t)[0],3)*-.6})));
  const kt=1.2,w=cl((V-kt)/(IN-kt)),R=L(105,1500,w**2.2);ballAt(540+Math.sin(V*9)*60*(1-w),L(1600-Math.abs(Math.sin(V*9))*30,960,ss(w)),R,V*9)
 }else if(i>=0){S=SC[i];const v=V-S.t0,t=wv(S,v),cel=S.goalV+CEL;
  if(v<cel){applyShot(S.id,t);const hb=ball(HIT[S.id]);const st=S.pl[0];
   world(V,t,v>S.goalV?1:.15,[...S.pl.map(p=>({...pit(p,t),star:p===st})),{p:[ball(t)[0],ball(t)[2]],d:()=>drawBall(t)},{p:[hb[0],hb[2]-.01],d:()=>burst(hb,v-iw(S,HIT[S.id]),hb[1]<.4)}]);
   // speed lines while time is slowed
   const w=S.warp;let k=0;while(w[k+1][0]<=v)k++;const sp=(w[k+1][1]-w[k][1])/(w[k+1][0]-w[k][0]);const dt=v-iw(S,HIT[S.id]);
   if(dt>0&&dt<.35){g.save();g.globalCompositeOperation='screen';for(let q=0;q<46;q++){const a=q*2.399+Math.floor(V*30),r=L(620,760,(q*7%10)/10);g.strokeStyle=`rgba(255,255,255,${.5*(1-dt/.35)})`;g.lineWidth=2+q%5*2;g.beginPath();g.moveTo(540+Math.cos(a)*r,960+Math.sin(a)*r*1.5);g.lineTo(540+Math.cos(a)*1300,960+Math.sin(a)*1950);g.stroke()}g.restore()}
   if(v>S.goalV&&v-S.goalV<.1){g.fillStyle=`rgba(255,255,255,${.75*(1-(v-S.goalV)/.1)})`;g.fillRect(0,0,W,H)}}
  else{const q=v-cel,p=S.pl[0],at=[0,24],a=(i%2?-1:1)*L(-.75,.3,ss(q/1.0)),r=L(4.1,2.75,ss(q/.9));CAMX={roll:(i%2?-1:1)*L(.09,-.03,ss(q)),zoom:1,dof:4};setCam([Math.sin(a)*r,L(.75,1.4,ss(q)),at[1]+Math.cos(a)*r],[0,L(1.25,1.42,q),at[1]],1450);const tt=S.tg+1.5;world(V,tt,1,[pit(p,tt+q,{at,hd:a*.65,...pose_(S,q)})])}
  if(v>S.goalV)conf(V,CC[S.id]);
 }else{const e=V-T0;S=SC[4];CAMX={roll:Math.sin(e)*.015,zoom:1,dof:3};setCam([L(-1.0,.35,ss(e/2)),L(1.0,1.6,ss(e/2)),24+L(6.2,4.9,ss(e/2))],[0,1.12,24],1500);const q=(id,x,J,z=24)=>pit(SC.find(s=>s.id==id).pl[0],5+e,{at:[x,z],hd:-x*.15,...J});
  world(V,5,1,[q('N',0,{up:1,hop:Math.abs(Math.sin(e*5))*.1,mood:1},24.5),q('H',-1.12,{hips:1,stance:1,mood:0}),q('S',1.12,{hips:1,stance:1,mood:2})]);conf(V,CC.N)}
 return i}
function over(V,i){
 if(V<IN){txt('AI RANKED THESE 5',540,205,112,'#fff',26,960);const k=1+.05*Math.sin(V*12);g.save();g.translate(540,365);g.scale(k,k);txt('WHO IS #1?',0,0,196,'#ffd84a',34,980);g.restore()}
 else if(i>=0){const s=SC[i],v=V-s.t0;hud(i,v,V);const u=v-s.goalV;if(u>0&&u<CEL+.2){const k=u<.12?L(2.2,1,u/.12):1+u*.1;g.save();g.translate(540,900);g.rotate(-.06);g.scale(k,k);g.globalAlpha=1-ss((u-CEL)/.2);txt('GOAL!',0,0,330,'#ffd84a',46);g.restore()}}
 else{const e=V-T0;ladder(5,9,V);const k=1+.3*Math.exp(-e*7);g.save();g.translate(540,440);g.scale(k,k);txt('AI SAYS R9. AGREE?',0,0,118,'#ffd84a',24,980);g.restore();txt('YOUR #1? COMMENT!',540,1440,108,'#fff',24,940)}
 if(V>=IN)txt('@Velox90',540,1600,36,'rgba(255,255,255,.75)')}
const AC=mkc(W,H),AX=AC.getContext('2d'),MG=g;
window.draw=(V,sub=2)=>{let i;for(let k=0;k<sub;k++){g=MG;const vv=V+k/(60*sub);const e=x=>SC.findIndex(s=>x<s.t0+s.len);const u=(vv<IN)==(V<IN)&&e(vv)==e(V)?vv:V;MG.save();i=scene(u);MG.restore();AX.globalAlpha=1/(k+1);AX.drawImage(c,0,0)}AX.globalAlpha=1;g=AX;
 // whip-pan between scenes
 for(const q of SC.slice(1).concat({t0:T0})){const d=V-q.t0;if(d>-.13&&d<.13){const s=1-Math.abs(d)/.13,X=(d<0?-1:1)*-s*s*620;MG.setTransform(1,0,0,1,0,0);MG.drawImage(AC,0,0);AX.fillStyle='#0a1430';AX.fillRect(0,0,W,H);const n=14;for(let k=0;k<n;k++){AX.globalAlpha=1/(k+1);const x=X+(k/n-.5)*s*760;for(const o of[-W,0,W])AX.drawImage(c,x+o,0)}AX.globalAlpha=1}}
 i=V<IN?0:SC.findIndex(s=>V<s.t0+s.len);over(V,i);return AC.toDataURL('image/jpeg',.94)};

window.sheet=()=>{g=MG;g.setTransform(1,0,0,1,0,0);const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#24487e');G.addColorStop(1,'#2c66a8');g.fillStyle=G;g.fillRect(0,0,W,H);['Z','L','S','H','N'].forEach((id,k)=>{const y=205+k*380;[[0,0],[0,1],[.5,0],[3,0]].forEach(([w,m],i)=>face(id,150+i*262,y,150,w,m))});return c.toDataURL('image/jpeg',.92)};
