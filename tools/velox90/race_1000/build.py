# Joins the shared engine from ../top5_strikers with this video's own files into out/video.html
import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out/frames',exist_ok=True)
B='../top5_strikers/'
font=base64.b64encode(open(B+'font/anton-latin-400-normal.woff2','rb').read()).decode()
rd=lambda f:open(f).read()
player=rd(B+'src/5_player.js').split('\n');player=[l for l in player if not l.startswith(('let T0=IN','SC.concat(IS)'))]
eng=rd(B+'src/1_engine.js')
js='\n'.join([eng,rd(B+'src/2_faces.js'),rd(B+'src/2b_portraits.js'),rd('src/1_data.js'),"const add=(a,b)=>a.map((v,i)=>v+b[i]);",'\n'.join(player),rd(B+'src/6_hud.js'),rd(B+'src/7_stadium.js'),rd('src/2_world.js'),rd('src/3_film.js')])
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
