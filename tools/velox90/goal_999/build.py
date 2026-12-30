# The three-quarter heads of ../sofa, aged about forty years, and one small 2D stage -> out/video.html
import base64,os,re
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out/frames',exist_ok=True)
rd=lambda f:open(f).read()
font=base64.b64encode(open('../top5_strikers/font/anton-latin-400-normal.woff2','rb').read()).decode()
h=rd('../sofa/heads/heads.js')
i=h.index('function messi(e)')
A,B=h[:i],h[i:]
grey={'#a7a9b3':'170b06 1b0e08 040305 0d0a0c 0a080b','#c3c5cd':'21120b 24140c 2c1a10 0c0a0e 141014 33261f','#dcdde3':'553522 4a2f1f 33323e 4b3a30 6a452c 8a6245','#ffffff':'8f6747 8b8ba0','#d9cfc8':'8d6247 a3754f',
 '#b9bbc4':'5b3a26 2f1b11 3a2216 26150d','#f4f4f7':'6f4a30 a87a55','#9a9ba4':'2b1810 120b0a','#c9cad1':'3d2417 1d1311','#eeeef2':'5d3b27 3a2a25','#a9a29c':'5a4334 3a2519'}
for new,olds in grey.items():
    for o in olds.split():B=B.replace("'#"+o+"'","'"+new+"'")
A=A.replace('const HQ=','const HO=')
def sub(s,a,b):
    assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
A=sub(A,"skin:'#e9b594',mid:'#cf9270'","skin:'#ecc0a4',mid:'#cd9a80'");A=sub(A,"skin:'#dda273',mid:'#bd7c4e'","skin:'#dcab84',mid:'#b98260'")
# no teeth when e.nt: only gums
p="sm([[A[0]-6,A[1]-16],[m,cy-18],[B[0]+6,B[1]-16],[m+w*.4,cy+h*.26],[m,cy+h*.47],[m-w*.4,cy+h*.3]]);fill('#fbf5ec');for("
A=sub(A,p,"if(e.nt){sm([[A[0]-6,A[1]-16],[m,cy-18],[B[0]+6,B[1]-16],[m+w*.4,cy+h*.12],[m,cy+h*.26],[m-w*.4,cy+h*.14]]);fill('#e58a8c')}else{"+p)
A=sub(A,"'#ab9c90',2.5,.55);","'#ab9c90',2.5,.55)}")
B=sub(B,"(id=='M'?messi:ronaldo)(e);","(id=='M'?messi:ronaldo)(e);years(id,e);")
B=sub(B,"return{draw(",rd('src/0_years.js')+"\nreturn{draw(")
js='\n'.join([A+B]+[rd('src/'+f) for f in('1_stage.js','2_film.js')])
open('out/video.html','w').write('<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,'+font+')}</style><canvas id=c width=1080 height=1920></canvas><script>'+js+'</script>')
