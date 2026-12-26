import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out/frames',exist_ok=True)
font=base64.b64encode(open('../top5_strikers/font/anton-latin-400-normal.woff2','rb').read()).decode()
js='\n'.join(open('src/'+f).read() for f in('1_toon.js','2_cast.js','2b_faces.js','3_film.js'))
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
