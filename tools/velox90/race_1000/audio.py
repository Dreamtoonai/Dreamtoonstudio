# Synthesises music, crowd, paper walls and heartbeat from out/meta.json -> out/audio.wav
import numpy as np,wave,json
m=json.load(open('out/meta.json'));R=44100;D=m['total'];n=int(R*D);t=np.arange(n)/R;rg=np.random.default_rng(4)
mus=np.zeros((n,2));fx=np.zeros((n,2))
def put(b,at,x,g=1,p=0):
    i=int(at*R)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,n-i)];b[i:i+len(x),0]+=x*g*min(1,1-p);b[i:i+len(x),1]+=x*g*min(1,1+p)
U=lambda d:np.arange(int(d*R))/R
nz=lambda d:rg.standard_normal(int(d*R))
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
nm=lambda x:x/np.abs(x).max()
u=U(.4);KICK=np.tanh(2*np.sin(2*np.pi*(47*u+3.4*(1-np.exp(-u*32))))*np.exp(-u*9))
u=U(.22);CLAP=nm(bp(nz(.22),900,6500))*(np.exp(-u*22)+.5*np.exp(-((u-.012)/.004)**2))
u=U(.06);HAT=nm(bp(nz(.06),7000,15000))*np.exp(-u*75)
u=U(1.6);BOOM=np.tanh(1.8*np.sin(2*np.pi*(34*u+5*(1-np.exp(-u*14))))*np.exp(-u*3.2))
CR=nm(bp(nz(1.6),2500,12000))*np.exp(-u*3.4)
def saw(f,d,det=.006):
    u=U(d);x=np.zeros((len(u),2))
    for k,dt in enumerate((-det,0,det)):
        for h in range(1,13):
            if f*h<9000:x[:,k%2]+=np.sin(2*np.pi*f*(1+dt)*h*u+k)/h;x[:,1-k%2]+=.6*np.sin(2*np.pi*f*(1+dt)*h*u+k*2)/h
    return x
B=60/128;A=2.75                         # beat grid starts when the race starts
FZ0,FZ1,FIN=10.7,11.6,22.95             # freeze and finale: drums drop out
prog=[(110,[220,261.63,329.63]),(87.31,[174.61,220,261.63]),(130.81,[196,261.63,329.63]),(98,[196,246.94,293.66])]
k=0
while A+k*B<FIN:
    s=A+k*B;full=s>=FZ1;fz=FZ0<=s<FZ1;build=8.2<=s<FZ0;last=s>21.6
    root,ch=prog[(k//4)%4]
    if not fz:
        if not last or k%2==0:put(mus,s,KICK,.62)
        if k%2:put(mus,s,CLAP,.3 if full else .2)
        for q in range(2 if not full else 4):put(mus,s+q*B/(2 if not full else 4),HAT,(.1 if q%2 else .06),.3*(-1)**q)
        for q in range(4):                # rolling bass
            u=U(B/4);x=np.tanh(2.5*np.sin(2*np.pi*root/2*u)+.8*np.sin(2*np.pi*root*u))*np.minimum(1,u/.004)*np.exp(-u*5);put(mus,s+q*B/4,x,.0 if q==0 else .23)
        st=[0,2,1,2,0,1,2,1]               # arpeggio
        for q in range(4):
            f=ch[st[(k*4+q)%8]]*(4 if full and q%4==3 else 2);u=U(.2);x=(np.sign(np.sin(2*np.pi*f*u))*.4+np.sin(2*np.pi*f*u))*np.exp(-u*17);put(mus,s+q*B/4,x,.055 if full else .035,.5*(-1)**q)
    if k%4==0 and (full or build):
        d=4*B;i=int(s*R);u=U(d);du=.35+.65*np.minimum(1,((u%B)/B)*1.7)
        for f in ch:
            x=saw(f,d)*(du*np.minimum(1,u/.02)*np.minimum(1,(d-u)/.05))[:,None];e=min(n,i+len(x));mus[i:e]+=x[:e-i]*(.032 if full else .02)
    k+=1
def riser(a,b,g):
    d=b-a;u=U(d);w=(u/d)**2;x=nm(bp(nz(d),600,9000))*w;y=np.sin(2*np.pi*(120*u+(900/d)*u*u/2))*w;put(fx,a,x,.3*g);put(fx,a,y,.1*g)
    q=0.
    while q<d:put(fx,a+q,CLAP,.05+.18*(q/d)**2);q+=B/(2 if q<d*.5 else 4 if q<d*.8 else 8)
riser(8.3,FZ0,1);riser(21.4,FIN,1)
def hit(at,g):put(fx,at,BOOM,.75*g);put(fx,at,CR,.2*g)
def whoosh(at,d,g,p=0):
    u=U(d);put(fx,at-d*.6,nm(bp(nz(d),350,3500))*np.sin(np.pi*u/d)**2,g,p)
def heart(at,g=1):
    u=U(.2)
    for o,v in((0,1),(.17,.75)):put(fx,at+o,np.sin(2*np.pi*(50*u+1.2*(1-np.exp(-u*30))))*np.exp(-u*17),.75*g*v)
hit(0,1.1);hit(.95,1);whoosh(.95,.4,.35);hit(1.6,.7);riser(1.25,1.97,.55)
for k in range(1,6):                      # beat from the first second
    s=A-k*B;put(mus,s,KICK,.6);put(mus,s+B/2,HAT,.1)
    if k%2:put(mus,s,CLAP,.22)
    for q in range(1,4):u=U(B/4);put(mus,s+q*B/4,np.tanh(2.5*np.sin(2*np.pi*55*u)+.8*np.sin(2*np.pi*110*u))*np.minimum(1,u/.004)*np.exp(-u*5),.22)
# tape rewind
u=U(.78);d=.78;put(fx,1.97,np.sin(2*np.pi*(500*u+1500*np.sin(np.pi*u/d)*u))*np.sign(np.sin(2*np.pi*27*u))*np.sin(np.pi*u/d),.13);put(fx,1.97,nm(bp(nz(d),900,7000))*np.sin(np.pi*u/d)*(.6+.4*np.sin(2*np.pi*31*u)),.2)
hit(2.75,.8);hit(3.7,.6);hit(8.2,.9);hit(FZ0,1);hit(FZ1,1.1);heart(FZ0+.2,1.1);heart(FZ0+.6,1.1)
for i,c in enumerate(m['cuts']):
    if c>2.8:whoosh(c,.3,.26,.4*(-1)**i)
for c in m['caps']:
    u=U(.09);put(fx,c,np.sin(2*np.pi*(900*u-2500*u*u))*np.exp(-u*40),.16)
crowd=np.stack([nm(bp(nz(D),250,1500)),nm(bp(nz(D),250,1500))],1);hi=np.stack([nm(bp(nz(D),700,3200)) for _ in(0,1)],1)
env=np.full(n,.16)
for w in m['walls']:                      # paper tears, crowd jumps
    big=w['n'] in(500,900);s=w['t'];u=U(.4);tear=nm(bp(nz(.4),1500,9000))*np.exp(-u*11)*(.5+.5*(rg.random(len(u))>.35));put(fx,s,tear,.5 if big else .3);put(fx,s,KICK,.8 if big else .45)
    if big:hit(s,1.1);whoosh(s,.5,.4)
    env+=(.75 if big else .32)*np.interp(t,[s-.05,s+.08,s+.6,s+1.3],[0,1,.55,0],left=0,right=0)
env+=.5*np.interp(t,[8.6,10.6,10.75,11.5,11.7,12.4],[0,1,.25,.25,1,0],left=0,right=0)+.6*np.interp(t,[21.5,22.9,23.1,D],[0,1,.35,0],left=0,right=0)+.3*np.interp(t,[0,1.9],[0,.3],right=0)
bed=crowd*env[:,None]*.45+hi*(np.maximum(0,env-.25)*.4)[:,None]
hit(FIN,1);heart(FIN+.5);heart(FIN+1.05);heart(FIN+1.6,.8)
for f in(220,329.63,440,554.37):          # golden chord under the last leap, fades into the loop
    d=D-FIN;u=U(d);put(fx,FIN,sum(np.sin(2*np.pi*f*(1+q)*u)for q in(-.003,0,.003))*np.minimum(1,u/.4)*np.minimum(1,(d-u)/.3),.03)
a=mus*.85+fx+bed;a=np.tanh(a*1.05)
f=int(.004*R);a[:f]*=np.linspace(0,1,f)[:,None];a[-f:]*=np.linspace(1,0,f)[:,None]
a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
