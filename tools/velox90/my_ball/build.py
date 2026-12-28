# Joins the flat cartoon engine and bodies from ../toon_airport with this film's own faces and story into out/video.html
import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out/frames',exist_ok=True)
font=base64.b64encode(open('../top5_strikers/font/anton-latin-400-normal.woff2','rb').read()).decode()
E='../toon_airport/src/';cast=open(E+'2_cast.js').read()
def sub(a,b):
    global cast
    assert cast.count(a)==1,(a,cast.count(a));cast=cast.replace(a,b)
# a belly that can grow (p.belly), pushing out the lower half of the shirt
sub('[[hip[0]-60,hip[1]-24],[hip[0]-76,hip[1]-116],[ch[0]-150*Q,ch[1]+124]','[[hip[0]-60-BL*.5,hip[1]-24+BL*.12],[hip[0]-76-BL,hip[1]-116],[ch[0]-150*Q-BL*.35,ch[1]+124]')
sub('[ch[0]+150*Q,ch[1]+124],[hip[0]+76,hip[1]-116],[hip[0]+60,hip[1]-24],[hip[0],hip[1]-12]]','[ch[0]+150*Q+BL*.35,ch[1]+124],[hip[0]+76+BL,hip[1]-116],[hip[0]+60+BL*.5,hip[1]-24+BL*.12],[hip[0],hip[1]-12+BL*.3]]')
sub('const{S,Sd,Y,B,sho,tr,q:Q}=C,','const{S,Sd,Y,B,sho,tr,q:Q}=C,BL=p.belly||0,')
# the big jaw hangs in front of the shoulder: near arm first, then the head
NA="arm(p.near,A(p.near));if((A(p.near).len||1)>=.4)ell(sh(p.near)[0]-p.near*20,sh(p.near)[1]+4,38,42,Y,0)"
sub('at(hd[0],hd[1],()=>(C.head||rHead)(p,S,Sd),p.hr,1.12);','if(p.jawTop){'+NA+'}at(hd[0],hd[1],()=>(C.head||rHead)(p,S,Sd),p.hr,1.12);if(!p.jawTop){')
sub(NA+"},p.rot||0",NA+"}},p.rot||0")
js='\n'.join([open(E+'1_toon.js').read(),cast,open(E+'2b_faces.js').read()]+[open('src/'+f).read() for f in('../../haaland_hungry/src/1_faces.js','1_film.js')])
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
