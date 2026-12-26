// Rank ladder, name, fact cards, confetti
const sh_h=h=>h=='#ffffff'?'#8fd0f7':'#ffffff',sh_h2=h=>{const m=sh_(h,-.12).match(/\d+/g).map(Number);return'#'+m.map(v=>v.toString(16).padStart(2,'0')).join('')};
const RR=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function txt(s,x,y,z,col,o=0,mw){g.font='italic 400 '+z+'px Anton';if(mw){const w=g.measureText(s).width;if(w>mw){z*=mw/w;g.font='italic 400 '+z+'px Anton'}}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle='#0a1020';g.lineWidth=o;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)}
const KC={Z:'#c9d3ea',L:'#d3202e',S:'#6fb7ea',H:'#d8202b',N:'#ffd92e'},SHOW=.3;
function ladder(i,v,V){ // slots 5..1, filled as they are revealed
 g.fillStyle='rgba(8,14,32,.9)';RR(40,130,1000,196,40);g.fill();g.strokeStyle='#f2c14e';g.lineWidth=5;g.stroke();
 SC.forEach((s,k)=>{const x=140+k*200,on=k<i||(k==i&&v>SHOW),cur=k==i,e=k==i?v-SHOW:9,pp=on?1+.5*Math.exp(-e*8):cur?1+.05*Math.sin(V*14):1,R=(k==4?84:74)*pp;
  g.beginPath();g.arc(x,216,R,0,7);g.fillStyle=on?KC[s.id]:'#1a2546';g.fill();g.lineWidth=cur?9:5;g.strokeStyle=k==4?'#ffd84a':cur?'#fff':'#5a6a94';g.stroke();
  if(on)face(s.id,x,226,R*.72,0,cur?1:0);else txt('?',x,218,cur?96:74,k==4?'#ffd84a':'#8fa0cc');
  g.fillStyle=k==4?'#ffd84a':'#0a1430';RR(x-36,288,72,44,14);g.fill();g.lineWidth=3;g.strokeStyle='#f2c14e';g.stroke();txt('#'+s.rk,x,311,30,k==4?'#0a1430':'#fff')})}
function hud(i,v,V){const s=SC[i];ladder(i,v,V);const u=v-SHOW;
 if(u<0){const k=1+.6*Math.exp(-v*14);g.save();g.translate(540,440);g.scale(k,k);txt('#'+s.rk+' IS...',0,0,150,'#fff',26);g.restore();return}
 const k=1+.35*Math.exp(-u*10);g.save();g.translate(540,440);g.scale(k,k);txt('#'+s.rk+' '+s.nm,0,0,s.rk==1?158:146,'#ffd84a',28,Math.min(940,1010/k));g.restore();
 s.f.forEach((q,n)=>{const w=u-.35-n*.75;if(w<0)return;const X=L(n?1100:-1100,0,ss(w/.18));g.save();g.translate(540+X,1385+n*116);g.fillStyle='rgba(8,14,32,.93)';RR(-450,-52,900,104,26);g.fill();g.lineWidth=5;g.strokeStyle=KC[s.id];g.stroke();txt(q,0,2,72,'#fff',0,800);g.restore()})}
function conf(v,col){seed=99;for(let i=0;i<80;i++){const x=rnd()*W,s=300+rnd()*420,y=(rnd()*H+v*s)%H,r=8+rnd()*12;g.save();g.translate(x+Math.sin(v*3+i)*30,y);g.rotate(v*5+i);g.fillStyle=col[i%4];g.fillRect(-r,-r/2,r*2,r);g.restore()}}
