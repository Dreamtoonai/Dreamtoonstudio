# Joins the shared engine from ../top5_strikers with this video's own files into out/video.html
import base64,os,re
TOTAL=6.0   # length of the video in seconds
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
js='\n'.join([rd(B+'src/1_engine.js'),rd(B+'src/2_faces.js'),P,rd('../ball_came_back/src/1_ages.js'),rd('../one_match/src/1_more_ages.js'),"const IN=0,SC=[],IS={pl:[]},K=1,TOTAL=%s;let S={pl:[{},{}],tg:1e9,to:[0,1,-1e6],ball:[['p',0,1e9,[0,0,-1e6]]],w:''};const add=(a,b)=>a.map((v,i)=>v+b[i]);"%TOTAL,'\n'.join(player),rd(B+'src/6_hud.js'),rd('../ball_came_back/src/2_world.js'),rd('../one_match/src/2_pitch.js'),rd('src/1_kit.js'),rd('src/2_film.js')])
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
