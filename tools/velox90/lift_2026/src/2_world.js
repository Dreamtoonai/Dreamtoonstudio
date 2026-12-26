// The lift: a lit cabin with glass doors, floors that are years, and the shaft sliding past
const LX=null,LMAIN=null; // no separate player layer here
const mkc=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};
const hsh=(a,b,c=0)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5;return h-Math.floor(h)};
function goal(){}
KT.push(['#2548bd','#ffffff','#ffffff','','#d8202b'],['#1b2852','#ffffff','#1b2852','','#1b2852'],['#ffd21f','#1d3fa8','#1d3fa8','','#ffd21f'],['#f79ac0','#17131c','#f79ac0','','#f79ac0']); // 10 blue, 11 navy, 12 yellow and blue, 13 pink
const CW=1.3,CH=2.95,CD=2.1,FH=4.6; // cabin half width, height, depth; one floor
const quad=(a,b,c,d,f)=>poly([a,b,c,d],f);
const lin=(a,b,s)=>{const p=P(a),q=P(b);if(!p||!q)return s[0][1];const G=g.createLinearGradient(p[0],p[1],q[0],q[1]);for(const[o,c]of s)G.addColorStop(o,c);return G};
function flat(x,y,z,fn){const p=P([x,y,z]);if(!p)return;g.save();g.translate(p[0],p[1]);g.scale(p[2],p[2]);g.lineJoin=g.lineCap='round';fn();g.restore()}
const T1=(s,x,y,h,col,o,w,mw)=>{g.save();g.translate(x,y);g.scale(h/100,h/100);txt(s,0,0,100,col,o||0,mw?mw/h*100:0);g.restore()};
const box=(x,y,w,h,r,f,l,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(l){g.strokeStyle=l;g.lineWidth=lw;g.stroke()}g.fillStyle=f;g.fill()};
const line=(a,b,w,col)=>{const p=P(a),q=P(b);if(!p||!q)return;g.strokeStyle=col;g.lineCap='round';g.lineWidth=w*(p[2]+q[2])/2;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
// l: light 0..1
function cabin(t,l){
 quad([-CW,0,-CD],[CW,0,-CD],[CW,CH,-CD],[-CW,CH,-CD],lin([0,CH,-CD],[0,0,-CD],[[0,'#ffe9b8'],[.35,'#e9b56a'],[1,'#a9642f']]));
 for(const k of[-1,1])quad([k*CW,0,-CD],[k*CW,0,0],[k*CW,CH,0],[k*CW,CH,-CD],lin([k*CW,0,-CD],[k*CW,0,0],[[0,'#c98645'],[1,'#8a4c24']]));
 // wood panels
 for(let i=-2;i<=2;i++)line([i*.6,.06,-CD],[i*.6,CH-.05,-CD],.022,'rgba(90,42,16,.55)');for(const y of[1.0,1.12])line([-CW,y,-CD],[CW,y,-CD],.02,'rgba(90,42,16,.45)');
 for(const k of[-1,1]){for(const z of[-.55,-1.2,-1.75])line([k*CW,.05,z],[k*CW,CH-.05,z],.02,'rgba(60,28,12,.5)');for(const[w,c]of[[.085,O],[.05,'#ffd873']])line([k*(CW-.06),1.06,-CD+.1],[k*(CW-.06),1.06,-.12],w,c)}
 for(const[w,c]of[[.085,O],[.05,'#ffd873']])line([-CW+.1,1.06,-CD+.06],[CW-.1,1.06,-CD+.06],w,c);
 quad([-CW,0,-CD],[CW,0,-CD],[CW,0,0],[-CW,0,0],lin([0,0,-CD],[0,0,0],[[0,'#5d1430'],[1,'#a3254c']]));
 for(let i=0;i<5;i++)quad([-CW+.18+i*.02,.004,-CD+.2],[CW-.18,.004,-CD+.2],[CW-.18,.004,-CD+.24],[-CW+.18,.004,-CD+.24],'#ffd873');
 quad([-CW,CH,-CD],[CW,CH,-CD],[CW,CH,0],[-CW,CH,0],'#7a4420');quad([-CW+.35,CH-.01,-CD+.35],[CW-.35,CH-.01,-CD+.35],[CW-.35,CH-.01,-.3],[-CW+.35,CH-.01,-.3],l>.5?'#fffbe6':'#8a7a58')}
function dim(l){ // shade the cabin when the lamp fails
 if(l>.99)return;g.save();g.fillStyle=`rgba(8,8,40,${(1-l)*.72})`;g.fillRect(-300,-300,W+600,H+600);g.restore()}
const LEDC=(()=>{const c=mkc(8,8),x=c.getContext('2d');x.fillStyle='rgba(0,0,0,.42)';x.fillRect(0,6,8,2);x.fillRect(6,0,2,8);return c})();
function header(t,yr,move,ov){flat(0,CH+.42,.06,()=>{
 box(-CW-.35,-.42,CW*2+.7,.86,.04,'#3a4668',O,.05);box(-CW-.3,-.38,CW*2+.6,.1,.04,'#6b7ba8');
 box(-1.0,-.26,2.0,.6,.08,'#0c0a16','#ffd873',.05);
 g.save();g.shadowColor='#ff7a1e';g.shadowBlur=26;T1(ov||String(yr),.12,.045,.5,'#ffb03a',0);g.restore();
 for(let i=0;i<2;i++){const a=move?((t*2.6+i*.5)%1):.5;g.globalAlpha=move?Math.sin(a*Math.PI):.25;g.fillStyle='#ffb03a';const y=.13-a*.22;g.beginPath();g.moveTo(-.82,y+.05);g.lineTo(-.7,y-.09);g.lineTo(-.58,y+.05);g.fill();if(!move)break}g.globalAlpha=1})}
// one glass door that slides to the left, o 0 shut .. 1 open: nothing crosses a face when it is shut
function doors(o,t){if(o>.985)return;const z=.05,e=L(CW,-CW,o);g.save();quad([-CW,0,z],[e,0,z],[e,CH,z],[-CW,CH,z],'rgba(150,205,255,.10)');g.globalCompositeOperation='screen';
 for(const[x,w]of[[-.75,.26],[.62,.16],[.88,.06]]){const X=x-(CW-e);if(X-.55>-CW)quad([X,CH,z],[X+w,CH,z],[X+w-.5,0,z],[X-.5,0,z],'rgba(200,230,255,.14)')}g.restore();
 for(const[w,col]of[[.14,O],[.09,'#b9c6e2'],[.025,'#ffffff']])line([e-.05,.03,z],[e-.05,CH-.03,z],w,col)}
// outside of the shaft and the floor slabs; pf = lift position in floors
function shaft(t,pf,open,years){
 for(const k of[-1,1]){const x0=k*(CW+.02),x1=k*6;quad([x0,-6,.04],[x1,-6,.04],[x1,9,.04],[x0,9,.04],lin([x0,0,.04],[k*3.2,0,.04],[[0,'#33406a'],[1,'#141a36']]));
  for(let i=-6;i<14;i++){const y=((i*.62-pf*FH)%8.68+8.68)%8.68-3;line([k*(CW+.32),y,.05],[k*4,y,.05],.03,'rgba(10,14,34,.6)')}
  for(const[w,c]of[[.2,O],[.13,'#8c9bc4'],[.04,'#dfe8ff']])line([k*(CW+.1),-6,.06],[k*(CW+.1),9,.06],w,c)}}
function slabs(pf,years,open){for(let i=Math.floor(pf)-1;i<=Math.floor(pf)+2;i++){const y=(i-pf)*FH;if(y<-4||y>6)continue;
  quad([-6,y-.62,.12],[6,y-.62,.12],[6,y-.02,.12],[-6,y-.02,.12],'#232c50');line([-6,y-.02,.12],[6,y-.02,.12],.07,O);line([-6,y-.05,.12],[6,y-.05,.12],.035,'#ffd873');line([-6,y-.62,.12],[6,y-.62,.12],.05,O);
  if(Math.abs(y)<.02&&open>0){g.save();g.globalAlpha=Math.min(1,open*1.5);quad([-6,-.02,.12],[6,-.02,.12],[6,-.02,1.6],[-6,-.02,1.6],'#3a477a');quad([-CW,-.015,.14],[CW,-.015,.14],[CW*1.1,-.015,1.5],[-CW*1.1,-.015,1.5],'rgba(255,214,140,.4)');g.restore()}}}
function vign(a){const G=g.createRadialGradient(540,960,480,540,960,1250);G.addColorStop(0,'rgba(6,4,30,0)');G.addColorStop(1,`rgba(6,4,30,${a})`);g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600)}
