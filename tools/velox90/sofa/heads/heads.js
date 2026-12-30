// Three-quarter caricature heads, looking right. Own drawings: hand-placed shapes on a 600 x 800 sheet.
// draw(c,id,e)  e: {bl,gx,gy,sm smile -1..1, op open mouth 0..1, br brows}
const HQ=(()=>{
const OUT='#1c1013';let c,z;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
const sm=(P,close=true)=>{const n=P.length,q=i=>close?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];c.beginPath();c.moveTo(...P[0]);for(let i=0;i<(close?n:n-1);i++){const a=q(i-1),b=q(i),d=q(i+1),e=q(i+2),t=6;c.bezierCurveTo(b[0]+(d[0]-a[0])/t,b[1]+(d[1]-a[1])/t,d[0]-(e[0]-b[0])/t,d[1]-(e[1]-b[1])/t,d[0],d[1])}if(close)c.closePath()};
const fill=(x,a=1)=>{c.globalAlpha=a;c.fillStyle=x;c.fill();c.globalAlpha=1},st=(x,w,a=1)=>{c.globalAlpha=a;c.strokeStyle=x;c.lineWidth=w;c.stroke();c.globalAlpha=1};
const soft=(b,fn)=>{c.save();c.filter=`blur(${b*(c.getTransform().a)}px)`;fn();c.restore()};
const clip=(P,fn)=>{c.save();sm(P);c.clip();fn();c.restore()};
const ell=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7)};
const cur=(a,m,b,col,w,al=1)=>{c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);st(col,w,al)};
const hair=(P,n,fn)=>clip(P,()=>{for(let i=0;i<n;i++)fn()});
const mane=(T,tf,n,fn)=>{c.save();c.beginPath();const p=new Path2D();const N=T.length;p.moveTo(...T[0]);for(let i=0;i<N;i++){const a=T[(i+N-1)%N],b=T[i],d=T[(i+1)%N],e=T[(i+2)%N];p.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}for(const t of tf){const q=new Path2D();q.moveTo(...t[0]);q.quadraticCurveTo((t[0][0]+t[1][0])/2,t[1][1]+12,...t[1]);q.quadraticCurveTo(t[1][0]+4,t[1][1]+22,...t[2]);q.closePath();p.addPath(q)}c.clip(p,'nonzero');for(let i=0;i<n;i++)fn();c.restore()};
const eye=(x,y,w,h,I,e,far)=>{const b=e.bl||0,L_=[[x-w,y+6],[x-w*.45,y-h*.85],[x+w*.2,y-h],[x+w*.8,y-h*.45],[x+w,y+4]],D_=[[x+w*.5,y+h*.6],[x-w*.1,y+h*.75],[x-w*.65,y+h*.5]];
 if(b>.8){soft(5,()=>{ell(x,y-4,w,h*.9);fill(I.mid,.5)});cur([x-w,y+2],[x,y+h*.7],[x+w,y],OUT,7);return}
 sm([...L_,...D_]);fill('#f7efe6');clip([...L_,...D_],()=>{const p=[x+w*(.22+.4*(e.gx||0)),y-2+h*.4*(e.gy||0)],r=h*.72;ell(...p,r*(far?.86:.95),r);fill(I.iris);ell(p[0],p[1]+r*.35,r*.6,r*.45);fill(I.ir2,.8);ell(...p,r*.45,r*.48);fill('#080405');ell(p[0]-r*.3,p[1]-r*.38,r*.24,r*.24);fill('#fff');soft(4,()=>{c.beginPath();c.rect(x-w*1.2,y-h*1.5,w*2.4,h*.85);fill('#2a120c',.55)})});
 sm(L_,false);st(OUT,7);sm(D_,false);st(I.line,2.6,.7);cur([x-w*.9,y-h*.75],[x,y-h*1.75],[x+w*.95,y-h*.6],I.line,3,.75);cur([x-w*.7,y+h*1.25],[x,y+h*1.75],[x+w*.7,y+h*1.15],I.deep,3,.5)};
const brow=(P,I,n)=>{soft(1.2,()=>{sm(P);fill(I.bc)});clip(P,()=>{for(let i=0;i<n;i++){const a=P[0],b=P[(P.length/2)|0],u=rn(),x=a[0]+(b[0]-a[0])*u,y=Math.min(a[1],b[1])-22+rn()*50;cur([x,y+10],[x+6,y],[x+18,y-8],rn()<.4?I.b2:I.bc,2.2,.8)}})};
const mouth=(x,y,w,I,e)=>{const s=e.sm||0,o=e.op||0,A=[x-w,y-22*s],B=[x+w*.86,y-20*s];
 if(o>.05){const h=74*o,U=[A,[x-w*.4,y-4*s+4],[x+w*.05,y+4],[x+w*.45,y],B],D_=[[x+w*.62,y+h*.62],[x+w*.1,y+h],[x-w*.45,y+h*.78]];sm([[A[0]-8,A[1]-6],[x-w*.4,y-14],[x,y-20],[x+w*.12,y-14],[x+w*.3,y-20],[B[0]+8,B[1]-6],[x+w*.68,y+h*.68+12],[x+w*.1,y+h+20],[x-w*.5,y+h*.84+14]]);fill(I.lip);st(I.lipd,4,.8);sm([...U,...D_]);fill('#320a0c');clip([...U,...D_],()=>{ell(x+w*.05,y+h*1.02,w*.5,h*.32);fill('#c25a60');sm([[A[0]-6,A[1]-14],[x,y-12],[B[0]+6,B[1]-14],[x+w*.68,y+h*.3],[x+w*.05,y+h*.52],[x-w*.62,y+h*.32]]);fill('#fffaf2');for(let i=-3;i<4;i++)cur([x+w*(.06+i*.2),y-14],[x+w*(.07+i*.2),y+h*.2],[x+w*(.06+i*.18),y+h*.5],'#b9aba0',2,.6)});sm([...U,...D_]);st(OUT,4.5)}
 else{sm([A,[x-w*.45,y-15],[x-w*.02,y-25],[x+w*.12,y-18],[x+w*.28,y-24],[x+w*.6,y-12],B,[x+w*.4,y+4],[x,y+3],[x-w*.5,y+4]]);fill(I.lip);fill(I.lipd,.3);sm([A,[x-w*.4,y+4],[x+w*.1,y+5],[x+w*.5,y+2],B,[x+w*.52,y+25],[x+w*.08,y+34],[x-w*.5,y+24]]);fill(I.lip);soft(3,()=>{ell(x+w*.05,y+17,w*.42,6);fill('#ffd0c0',.75)});sm([[A[0]-6,A[1]-3],A,[x-w*.42,y+3],[x+w*.1,y+5],[x+w*.5,y+1],B,[B[0]+5,B[1]-4]],false);st('#3a120f',6);}
 if(s>.2){cur([A[0]-16,A[1]-14],[A[0]-20,A[1]+4],[A[0]-6,A[1]+14],I.line,4,.7*s)}};
const ear=(x,y,k,I)=>{const P=[[x+22,y-62],[x-14,y-84],[x-48,y-58],[x-46,y-4],[x-26,y+44],[x+2,y+70],[x+22,y+52]].map(([a,b])=>[x+(a-x)*k,y+(b-y)*k]);sm(P);st(OUT,15);fill(I.skin);clip(P,()=>{soft(6,()=>{ell(x-8*k,y,22*k,42*k,-.15);fill(I.deep,.75)})});cur([x+6*k,y-60*k],[x-44*k,y-70*k],[x-30*k,y+8*k],I.deep,5,.8);cur([x-6*k,y-24*k],[x-26*k,y+6*k],[x+2*k,y+34*k],I.line,5,.65)};
const face=(F,I)=>{sm(F);st(OUT,16);const G=c.createLinearGradient(140,0,480,0);G.addColorStop(0,I.mid);G.addColorStop(.42,I.skin);G.addColorStop(.8,I.hi);G.addColorStop(1,I.skin);fill(G)};
const IM={skin:'#f1b48c',mid:'#dc9468',deep:'#a9603c',hi:'#ffd7b6',line:'#5c2a1a',lip:'#d98a7c',lipd:'#9c4f45',iris:'#3c2013',ir2:'#8a5530',bc:'#3c2114',b2:'#6b4128',hair:'#2f1b0d'};
const IR={skin:'#dfa06a',mid:'#c17e48',deep:'#874c26',hi:'#f8cb96',line:'#4a220f',lip:'#c87a68',lipd:'#8a4238',iris:'#33190b',ir2:'#7a4822',bc:'#120c0b',b2:'#3a302e',hair:'#100d12'};
function messi(e){z=771;const I=IM,b=e.br||0,F=[[206,250],[300,196],[410,206],[462,262],[466,326],[480,392],[478,470],[462,556],[420,634],[352,664],[270,640],[206,574],[176,470],[178,340]];
 ear(158,398,1.02,I);
 face(F,I);
 clip(F,()=>{soft(22,()=>{sm([[150,300],[215,320],[232,470],[262,600],[330,690],[150,700]]);fill(I.mid,.8);ell(300,262,90,34);fill(I.hi,.55)});soft(16,()=>{ell(285,425,44,26);fill('#ee8c70',.55);ell(462,420,22,24);fill('#ee8c70',.45)});
  // forehead lines
  cur([262,268],[340,250],[430,270],I.deep,3,.35);cur([280,242],[345,228],[415,244],I.deep,3,.25);
  // beard, three layers: soft base, dark roots, bright tips
  const B=[[166,330],[208,338],[222,420],[246,484],[292,496],[318,478],[368,470],[418,466],[452,474],[486,440],[500,560],[430,690],[330,700],[220,650],[160,520]],hole=(x,y)=>Math.hypot((x-372)/82,(y-548)/((e.op||0)>.05?62:30))<1;
  soft(9,()=>{sm(B);fill('#8a4a28',.94)});soft(12,()=>{sm([[160,480],[220,560],[300,640],[420,650],[420,700],[160,700]]);fill('#542613',.75)});
  hair(B,1500,()=>{const x=160+rn()*340,y=330+rn()*370;if(hole(x,y))return;const q=rn(),dx=(x-370)*.07,l=16+rn()*14;cur([x,y],[x+dx*.3+3,y+l*.5],[x+dx,y+l],q<.2?'#cf8850':q<.52?'#a35c30':'#52240f',2.8,.85)});
  soft(4,()=>{ell(368,598,20,14);fill(I.skin,.25)})});
 // moustache over the lip
 mouth(370,548,84,I,e);
 for(let i=0;i<150;i++){const u=rn()*2-1,x=368+u*92,y=502+18*u*u+rn()*20;if(y>531-(1-u*u)*3)continue;cur([x,y],[x+u*4,y+8],[x+u*13,y+15+4*rn()],rn()<.2?'#cf8850':rn()<.5?'#9a552b':'#52240f',3,.9)}
 // eyes
 soft(9,()=>{ell(286,352,50,30);fill(I.deep,.4);ell(425,350,36,28);fill(I.deep,.4)});
 eye(284,356,40,25,I,e);eye(424,354,30,24,I,{...e,bl:e.bl2??e.bl},1);
 brow([[226,322-b],[254,300-b],[300,298-b],[344,316-b*.6],[340,332-b*.6],[298,318-b],[256,320-b]],I,60);brow([[388,316-b*.6],[416,296-b],[446,298-b],[468,314-b],[446,314-b],[418,314-b],[392,331-b*.6]],I,40);
 // the nose
 {const N=[[352,330],[346,392],[326,436],[328,474],[356,492],[398,498],[438,484],[446,450],[424,418],[398,378],[386,332]];soft(9,()=>{ell(384,496,60,16);fill('#7a3418',.5)});const G=c.createLinearGradient(340,340,430,500);G.addColorStop(0,I.skin);G.addColorStop(.55,'#f5ab88');G.addColorStop(1,'#df7f62');sm(N);fill(G);soft(7,()=>{ell(396,434,24,20);fill('#ffd9c6',.95);ell(372,372,8,34);fill(I.hi,.8)});sm([[386,334],[398,378],[426,418],[448,450],[440,484],[398,499],[362,492]],false);st(OUT,7);cur([334,440],[318,468],[346,490],I.line,6,.9);ell(372,487,15,7,.15);fill('#451810');ell(420,484,10,6,-.2);fill('#451810')}
 // hair: short sides, longer top brushed over to one side
 const S=[[188,356],[166,350],[136,300],[134,220],[170,180],[230,210],[214,280],[206,352]];sm(S);st(OUT,14);fill('#5a3820');hair(S,260,()=>{const x=130+rn()*100,y=180+rn()*170;cur([x,y],[x-2,y+8],[x-3,y+16],rn()<.3?'#7a5232':'#24130a',2.6,.8)});
 const T=[[150,250],[132,186],[158,122],[226,78],[318,60],[408,76],[470,112],[492,160],[482,214],[462,258],[446,226],[410,212],[340,218],[270,226],[214,262],[180,258]];const tf=[[[226,84],[290,44],[322,74]],[[300,70],[372,38],[396,82]],[[372,74],[446,54],[462,112]],[[160,130],[200,76],[256,86]],[[440,90],[506,104],[490,168]],[[474,140],[512,170],[476,214]]];
 for(const p of[0,1]){sm(T);p?fill(I.hair):st(OUT,15);for(const t of tf){c.beginPath();c.moveTo(...t[0]);c.quadraticCurveTo((t[0][0]+t[1][0])/2,t[1][1]+8,...t[1]);c.quadraticCurveTo(t[1][0]+6,t[1][1]+20,...t[2]);p?fill(I.hair):st(OUT,15)}}
 mane(T,tf,620,()=>{const u=rn(),x=150+350*u,y=250-rn()*205,q=rn();cur([x-34,y+34],[x-4,y-8],[x+46,y-6+20*u],q<.14?'#97683f':q<.5?'#5c3a20':'#1f1007',4.5,.85)});
 for(let i=0;i<34;i++){const x=214+i*7.6;cur([x+10,190],[x-2,206],[x-6+rn()*8,228+rn()*14-(x>300?8:0)],rn()<.4?'#6e4727':'#2c170b',5,.95)}}
function ronaldo(e){z=313;const I=IR,b=e.br||0,F=[[200,240],[300,190],[408,198],[458,250],[460,330],[474,390],[468,470],[456,560],[436,634],[398,684],[326,690],[246,640],[196,556],[182,470],[178,330]];
 ear(160,392,.98,I);ell(150,464,11,11);fill('#eef8ff');st(OUT,4);
 face(F,I);
 clip(F,()=>{soft(20,()=>{sm([[150,300],[212,320],[226,450],[262,570],[330,720],[150,720]]);fill(I.mid,.9);ell(310,258,90,32);fill(I.hi,.6)});
  soft(13,()=>{sm([[196,440],[262,470],[300,560],[290,620],[230,600]]);fill(I.deep,.55);ell(282,430,50,22,.25);fill(I.hi,.7);ell(460,440,16,30);fill(I.hi,.4)});
  soft(16,()=>{sm([[190,520],[260,560],[300,510],[440,505],[470,560],[430,720],[250,700]]);fill('#4a3327',.32)});for(let i=0;i<260;i++){ell(230+rn()*230,510+rn()*180,1.7,1.7);fill('#2b1a12',.35)}
  soft(3,()=>cur([368,652],[374,668],[366,686],I.deep,8,.8));cur([270,262],[340,246],[424,262],I.deep,3,.3)});
 cur([318,486],[284,512],[272,560],I.line,5,.55);cur([448,488],[462,508],[460,536],I.line,4,.5);
 mouth(364,556,86,I,e);
 soft(9,()=>{ell(282,356,52,28);fill(I.deep,.55);ell(422,354,36,26);fill(I.deep,.5)});
 eye(280,360,41,22,I,e);eye(420,358,30,21,I,{...e,bl:e.bl2??e.bl},1);
 brow([[214,326-b],[236,292-b],[284,290-b],[344,322-b*.5],[346,342-b*.5],[288,318-b],[246,314-b]],I,80);brow([[386,340-b*.5],[388,320-b*.5],[420,292-b],[452,290-b],[472,318-b],[448,312-b],[420,318-b]],I,50);
 {soft(9,()=>{ell(380,496,46,12);fill(I.deep,.5)});soft(6,()=>{sm([[352,350],[352,420],[340,470],[372,480],[380,420],[372,350]]);fill(I.deep,.35);ell(394,420,9,56);fill(I.hi,.95);ell(398,468,17,13);fill(I.hi,.95)});sm([[388,338],[402,392],[420,440],[430,468],[418,488],[392,496]],false);st(OUT,6.5);cur([350,456],[336,476],[354,492],I.line,6,.9);ell(372,490,14,6,.1);fill('#38140a');ell(410,487,8,5);fill('#38140a')}
 ell(296,476,7,7);fill('#4a2010');
 const S=[[184,352],[160,340],[136,290],[138,210],[180,170],[244,204],[214,270],[204,344]];sm(S);st(OUT,14);const G=c.createLinearGradient(0,190,0,350);G.addColorStop(0,'#1d181c');G.addColorStop(1,'#8a5f42');fill(G);hair(S,260,()=>{const x=130+rn()*110,y=170+rn()*180;cur([x,y],[x-1,y+6],[x-2,y+12],'#120e10',2.4,.7*(1-(y-170)/260))});
 const T=[[148,236],[138,170],[170,110],[240,78],[330,64],[412,58],[474,82],[492,130],[478,190],[458,246],[448,214],[404,206],[320,206],[262,212],[218,244],[180,240]];const tf=[[[172,112],[214,62],[262,80]],[[236,82],[292,42],[326,70]],[[300,70],[368,30],[396,66]],[[368,64],[444,30],[462,82]],[[436,72],[508,58],[490,130]],[[474,110],[520,122],[482,180]]];
 for(const p of[0,1]){sm(T);p?fill(I.hair):st(OUT,15);for(const t of tf){c.beginPath();c.moveTo(...t[0]);c.quadraticCurveTo((t[0][0]+t[1][0])/2-8,t[1][1]+18,...t[1]);c.quadraticCurveTo(t[1][0]+2,t[1][1]+26,...t[2]);p?fill(I.hair):st(OUT,15)}}
 mane(T,tf,460,()=>{const u=rn(),x=150+350*u,y=240-rn()*215,q=rn();cur([x-14,y+46],[x-10,y+6],[x+26,y-24],q<.2?'#8d8a9e':q<.5?'#3b3844':'#050406',5,.85)});
 for(let i=0;i<30;i++){const x=226+i*7.6;cur([x+6,176],[x-2,196],[x-2,212+rn()*8],rn()<.3?'#4a4654':'#0b090c',5,.95)}}
return{draw(ctx,id,e){c=ctx;c.save();c.lineCap=c.lineJoin='round';(id=='M'?messi:ronaldo)(e);c.restore()}}})();
