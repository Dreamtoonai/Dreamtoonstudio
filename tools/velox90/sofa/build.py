# Joins the shared engine from ../top5_strikers with this video's own files into out/video.html
import base64,os,re
TOTAL=23.6
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out/frames',exist_ok=True)
B='../top5_strikers/'
font=base64.b64encode(open(B+'font/anton-latin-400-normal.woff2','rb').read()).decode()
rd=lambda f:open(f).read()
player=[l for l in rd(B+'src/5_player.js').split('\n') if not l.startswith(('let T0=IN','SC.concat(IS)'))]
# The painted heads become a factory, so the same face can be a child, a young man or an old man
P=rd(B+'src/2b_portraits.js')
def sub(a,b,n=1):
    global P
    assert P.count(a)>=1,a
    P=P.replace(a,b) if n==0 else P.replace(a,b,n)
sub('H4.alt=(()=>{','const mkAlt=(VV={})=>{')
sub('\nconst ss=(a,b,x)','\nif(VV.tweak)VV.tweak(D);const CM=x=>VV.map&&VV.map[x]||x;\nconst ss=(a,b,x)')
sub('return cv}]))})();','return cv}]))};H4.alt=mkAlt();')
sub('y>.95?','y>(VV.jt||.95)?',0);sub('(y-.95)/.4','(y-(VV.jt||.95))/.4',0)
sub('n=I.nose[1];\n  const jaw','n=I.nose[1];if(VV.young)return 0;\n  const jaw')
sub('for(const y of M?','for(const y of VV.young?[]:VV.old?[-.68,-.56,-.44]:M?');sub('if(M&&!joy){','if(M&&!joy&&!VV.young){')
sub('r=fear?.062:.092;','r=VV.kid?(fear?.095:.135):fear?.062:.092;');sub("sm([E(-.95,-.45),E(-.4,-1.35)","if(!VV.kid)sm([E(-.95,-.45),E(-.4,-1.35)");sub('sm([E(-.8,1.5),E(-.1,2.1),E(.75,1.55)],false);st(I.deep,.02,.55);','if(!VV.kid){sm([E(-.8,1.5),E(-.1,2.1),E(.75,1.55)],false);st(I.deep,.02,.55)}');sub('c.fillStyle=x;c.fill()','c.fillStyle=CM(x);c.fill()');sub('c.strokeStyle=x;c.lineWidth=w','c.strokeStyle=CM(x);c.lineWidth=w')
sub("hr=M?'#2e1f17':'#0f0d12',col=M?","hr=window.GREYBACK?'#8b8c93':M?'#2e1f17':'#0f0d12',col=window.GREYBACK?['#b4b5bc','#e9e9ee','#77787f']:M?")
# arms can stretch (o.arm) so hands show above the big heads
for i,l in enumerate(player):
    if 'ik(A,inv(o.hand(s)),.3,.29,' in l:player[i]=l.replace('ik(A,inv(o.hand(s)),.3,.29,','ik(A,inv(o.hand(s)),.3*(o.arm||1),.29*(o.arm||1),');break
else:raise SystemExit('arm code moved')
# mood 8: teeth clenched, brows down
sub(" else if(joy){const w=mw*",""" else if(mood==8){const w=mw*1.22,h=.17,q=[m(-w,my-.05),m(-w*.5,my-.09),m(0,my-.075),m(w*.5,my-.09),m(w,my-.05),m(w*1.02,my+h*.8),m(w*.5,my+h*1.25),m(0,my+h*1.3),m(-w*.5,my+h*1.25),m(-w*1.02,my+h*.8)];
  sm(q);st(I.lip,.1);st(I.lipd,.02,.7);fill('#fbf7ef');c.save();sm(q);c.clip();for(let i=-4;i<=4;i++)cur(m(i*w*.2,my-.12),m(i*w*.2,my+.05),m(i*w*.2,my+h*1.5),'#8d8079',.016,.8);cur(m(-w*1.1,my+.05),m(0,my+.07),m(w*1.1,my+.05),'#3a1712',.03,.95);c.restore();sm(q);st(I.line,.024);
  two(k=>{cur(m(k*w*1.2,my-.1),m(k*w*1.36,my+.05),m(k*w*1.2,my+.24),I.deep,.03,.8)})}
 else if(joy){const w=mw*""")
sub("mood==2?.0:.012","mood==8?.07:mood==2?.0:.012");sub("mood==2?-.09*inn:","mood==8?.06*inn:mood==2?-.09*inn:")
# ---- living faces: mood 9 reads window.EXP {bl:[left,right] lids, gx,gy gaze, sm quiet smile, jo open laugh, br brows up, so soft brows, wi wide eyes}
sub("joy=mood==1,","EX=mood==9?window.EXP:null,joy=mood==1||!!(EX&&EX.jo>.05),")
sub("*Math.min(1,(y-.95)/.4):0;\n const f","*Math.min(1,(y-.95)/.4)*(EX?EX.jo:1):0;\n const f") if "*Math.min(1,(y-.95)/.4):0;\n const f" in P else sub("joy&&y>(VV.jt||.95)?.09*","joy&&y>(VV.jt||.95)?.09*(EX?EX.jo:1)*")
sub("const lipz=(x,y)=>{const mw=I.mouth[0]*(joy?1.25:1)","const lipz=(x,y)=>{const joy=mood==1,mw=I.mouth[0]*(joy?1.25:1)")
sub("eh=eh0*(joy?.68:","eh=eh0*(EX?1+.75*EX.wi-.26*EX.jo-.1*EX.sm:joy?.68:")
sub("two(k=>{const E=(a,b)=>f(k*(ex+a*ew),ey+b*eh-a*tilt),","two(k=>{const bk=EX?EX.bl[k<0?0:1]:0,E=(a,b)=>{if(EX){b=b<.5?b+(.78+.1*a*a*-1-b)*bk:b-(.3*EX.sm+.25*EX.jo)*(1-bk)}return f(k*(ex+a*ew),ey+b*eh-a*tilt)},")
sub("const p=E(sn*.25,-.12+gz)","const p=EX?f(k*ex+(sn*.25+EX.gx)*ew,ey+(-.12+EX.gy)*eh):E(sn*.25,-.12+gz)")
sub("ell([p[0]-.033,p[1]-.028],.02,.02);fill('#fff');","if(bk<.45){ell([p[0]-.033,p[1]-.028],EX?.027:.02,EX?.027:.02);fill('#fff')}")
sub("const lift=","const exb=EX?(x,y,inn)=>-.12*EX.br+(-.085*inn+.035*Math.sin(Math.min(1,x)*3.1))*EX.so-.03*EX.jo+.07*bk*(EX.bl[0]!=EX.bl[1]?1:0):()=>0,lift=")
sub("return[x,y+lift+(","return[x,y+exb(x,y,inn)+(EX?0:lift)+(EX?0:")
sub("(M?.27:.31)" if "(M?.27:.31)" in P else "o=M?.27:.31","o=(M?.27:.31)*(EX?.25+.75*EX.jo:1)")
sub("const w=mw*(I.joyw||1.3),","const w=mw*(EX?1.12+((I.joyw||1.3)-1.12)*EX.jo:I.joyw||1.3),")
sub("else{const d=mood==2?.045:M?.014:-.004,","else{const S_=EX?EX.sm:0,mw=I.mouth[0]*(1+.17*S_),d=(mood==2?.045:M?.014:-.004)-.115*S_,")
sub("if(M&&!joy&&!VV.young){","if(M&&!joy&&!VV.young&&!(EX&&EX.so>.3)){")
sub(" return cv}]))};"," if(VV.over)VV.over({id,c,f,s,sm,st,fill,cur,two,ell,soft,I,sn,EX});return cv}]))};")
# ---- own haircut for one age: VV.top = outline, VV.back = behind the ears, VV.hair = strands
sub("TOP=J?[","TOP=VV.top?VV.top[id](h,hl):J?[")
sub("if(M||RR)for(let i=0;i<12;i++)","if((M||RR)&&!VV.top)for(let i=0;i<12;i++)")
sub(" if(as>.12){ell([-sn*.4,-.4]"," if(VV.back)VV.back({id,c,h,hl,s,f,sm,st,fill,cur,two,soft,I,sn,rn,N});\n if(as>.12){ell([-sn*.4,-.4]")
sub(" if(M){const P=TOP;"," if(VV.hair)VV.hair({id,c,h,hl,s,f,sm,st,fill,cur,two,soft,cap,I,sn,rn,N,TOP});else if(M){const P=TOP;")
# ---- caricature switches: beard colours, pupil size
sub("fill('#5d3623',d*.66)","fill(VV.bd?VV.bd[0]:'#5d3623',d*(VV.bd?.95:.66))")
sub("r<.2?'#b98055':r<.42?'#7d4a2e':'#38200f'","VV.bd?(r<.3?VV.bd[1]:r<.6?VV.bd[2]:VV.bd[3]):r<.2?'#b98055':r<.42?'#7d4a2e':'#38200f'")
sub(":fear?.062:.092;",":fear?.062:VV.pr||.092;")
FA=rd(B+'src/2_faces.js')
def fs(a,b):
    global FA
    assert FA.count(a)==1,a;FA=FA.replace(a,b)
fs("*20)/20,N=","*(mood==9?40:20))/(mood==9?40:20),N=");fs("k=id+q+(bk?'b':mood)+N;","k=id+q+(bk?'b':mood==9?'x'+EXP.k:mood)+N;if(!cache[k]&&(cache.n=(cache.n||0)+1)>220){for(const z in cache)delete cache[z]}")
js='\n'.join([rd(B+'src/1_engine.js'),FA,P,rd('../ball_came_back/src/1_ages.js'),rd('../one_match/src/1_more_ages.js'),"const IN=0,SC=[],IS={pl:[]},K=1,TOTAL=%s;let S={pl:[{},{}],tg:1e9,to:[0,1,-1e6],ball:[['p',0,1e9,[0,0,-1e6]]],w:''};const add=(a,b)=>a.map((v,i)=>v+b[i]);"%TOTAL,'\n'.join(player),rd(B+'src/6_hud.js'),rd('../ball_came_back/src/2_world.js'),rd('../one_match/src/2_pitch.js'),rd('../stop_clock/src/1_kit.js'),rd('heads/heads.js'),rd('../shadow/src/1_light.js'),rd('src/1_room.js'),rd('src/2_film.js')])
a='bk2?.75:.35';assert js.count(a)==2;js=js.replace(a,"bk2?.75:pl.id=='MC'||pl.id=='RC'?1.02:.35") # shirt numbers above the heads in front
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
