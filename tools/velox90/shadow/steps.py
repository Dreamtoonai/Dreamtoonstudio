# footfall times, from the same speed curve as src/2_film.js -> out/steps.json
import json
K=[(0,1.0),(1.5,1.0),(1.75,0),(2.7,0),(3.1,2.0),(7.4,2.0),(8.3,1.0),(9.1,.75),(9.45,0)]
def sp(v):
    for (a,x),(b,y) in zip(K,K[1:]):
        if v<=b:
            t=max(0,(v-a)/(b-a));return x+(y-x)*t*t*(3-2*t)
    return 0
out=[];x=0;n=0
for i in range(960):
    x+=sp(i/100)*.01
    if int(x*2.75/3.14159+.5)>n:n+=1;out.append([i/100,.42 if sp(i/100)>1.5 else .34,.2])
for i in range(4):out.append([14.45+i*.27,.2+.05*i,.6-.1*i])
json.dump(out,open('out/steps.json','w'))
