# All sound is synthesised here from out/meta.json -> out/audio.wav
import numpy as np,wave,json
m=json.load(open('out/meta.json'));R=44100;D=m['total'];n=int(R*D);t=np.arange(n)/R;rg=np.random.default_rng(4)
mus=np.zeros((n,2));fx=np.zeros((n,2));tau=2*np.pi
def put(b,at,x,g=1,p=0):
    i=int(at*R)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,n-i)];b[i:i+len(x),0]+=x*g*min(1,1-p);b[i:i+len(x),1]+=x*g*min(1,1+p)
U=lambda d:np.arange(int(d*R))/R
nz=lambda d:rg.standard_normal(int(d*R))
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
nm=lambda x:x/np.abs(x).max()
hz=lambda k:440*2**((k-69)/12)
def pluck(k,d=.45):
    u=U(d);f=hz(k);return sum(np.sin(tau*f*h*u)/h**1.4*np.exp(-u*(7+4*h)) for h in(1,2,3,4,5))*np.minimum(1,u/.002)
def bell(k,d=1.6):
    u=U(d);f=hz(k);return(np.sin(tau*f*u)+.5*np.sin(tau*f*2.76*u)*np.exp(-u*5)+.25*np.sin(tau*f*5.4*u)*np.exp(-u*9))*np.exp(-u*3)*np.minimum(1,u/.002)
def strings(ks,d,g,at,a=.3,r=.5):
    u=U(d);e=np.minimum(1,u/a)*np.minimum(1,(d-u)/r)
    for i,k in enumerate(ks):
        for s,p in((-.0025,-.4),(.002,.4)):
            f=hz(k)*(1+s);ph=tau*f*u+.25*np.sin(tau*5.2*u+i);put(mus,at,sum(np.sin(h*ph)/h**1.5 for h in range(1,8))*e,g,p)
u=U(.35);KICK=np.tanh(2*np.sin(tau*(48*u+3.4*(1-np.exp(-u*32))))*np.exp(-u*10))
u=U(.05);TICK=nm(bp(nz(.05),5000,14000))*np.exp(-u*80)
u=U(1.6);BOOM=np.tanh(1.8*np.sin(tau*(34*u+5*(1-np.exp(-u*14))))*np.exp(-u*3.2))
def crack(at,g):
    u=U(.3);put(fx,at,nm(bp(nz(.3),700,6500))*np.exp(-u*24),g);put(fx,at,np.sin(tau*(190*u-150*u*u))*np.exp(-u*18),g*.8);put(fx,at+.03,nm(bp(nz(.3),1500,9000))*np.exp(-u*45),g*.6)
def creak(at,d,g):                       # wood groaning
    u=U(d);f=150+60*np.sin(tau*2.3*u)+30*u;x=np.sign(np.sin(tau*np.cumsum(f)/R))*np.sin(np.pi*u/d);put(fx,at,nm(bp(x,300,2600))*(.6+.4*np.sin(tau*13*u)),g)
def whoosh(at,d,g,p=0):
    u=U(d);put(fx,at-d*.6,nm(bp(nz(d),350,3500))*np.sin(np.pi*u/d)**2,g,p)
def slide(at,d,a,b,g):                   # slide whistle
    u=U(d);f=a*(b/a)**(u/d);put(fx,at,(np.sin(tau*np.cumsum(f*(1+.012*np.sin(tau*7*u)))/R)+.15*np.sin(2*tau*np.cumsum(f)/R))*np.minimum(1,u/.02)*np.minimum(1,(d-u)/.06),g)
def heart(at,g=1):
    u=U(.2)
    for o,v in((0,1),(.17,.75)):put(fx,at+o,np.sin(tau*(50*u+1.2*(1-np.exp(-u*30))))*np.exp(-u*17),.75*g*v)
def pop(at,k,g=.2):
    u=U(.12);f=hz(k);put(fx,at,np.sin(tau*(f*u+f*1.6*u*u))*np.exp(-u*28),g)

def servo(at,d,a,b,g):                   # claw motor
    u=U(d);f=np.linspace(a,b,len(u));x=np.sign(np.sin(tau*np.cumsum(f)/R))*(.7+.3*np.sin(tau*31*u));put(fx,at,nm(bp(x,200,1800))*np.minimum(1,u/.02)*np.minimum(1,(d-u)/.03),g)
def clank(at,g=.3):
    u=U(.35);put(fx,at,(np.sin(tau*1320*u)+.7*np.sin(tau*2130*u)+.5*np.sin(tau*3470*u))*np.exp(-u*22),g*.4);put(fx,at,nm(bp(nz(.35),1500,8000))*np.exp(-u*60),g*.7)
def blip(at,ks,d=.07,g=.12):             # arcade square beeps
    for i,k in enumerate(ks):
        u=U(d);x=np.sign(np.sin(tau*hz(k)*u));put(fx,at+i*d,bp(x,150,5000)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.01),g)
def sad(at,g=.2):                        # wah wah waaah
    for i,(k,d) in enumerate(((58,.2),(57,.2),(56,.2),(55,.6))):
        u=U(d);f=hz(k)*(1+.02*np.sin(tau*6*u)*(d>.3));ph=tau*np.cumsum(f*np.ones(len(u)))/R;x=sum(np.sin(h*ph)/h for h in range(1,9));put(mus,at+i*.2,bp(x,250,1500)*np.minimum(1,u/.02)*np.minimum(1,(d-u)/.08),g)
def crowd(at,d,g,lo=350,hi=1800):
    u=U(d);put(fx,at,np.stack([nm(bp(nz(d),lo,hi)) for _ in(0,1)]).mean(0)*np.minimum(1,u/.15)*np.minimum(1,(d-u)/(d*.6))*(.8+.2*np.sin(tau*9*u)),g)

T=m["T"]
def thump(at,g=.5,p=0):                  # boot on ball
    u=U(.16);put(fx,at,np.sin(tau*(95*u+2.2*(1-np.exp(-u*45))))*np.exp(-u*26),g,p);put(fx,at,nm(bp(nz(.05),900,6000))*np.exp(-U(.05)*70),g*.5,p)
def bounce(at,g=.3,p=0):
    for i,(o,v) in enumerate(((0,1),(.24,.5),(.4,.25))):
        u=U(.12);put(fx,at+o,np.sin(tau*(150*u+1.5*(1-np.exp(-u*40))))*np.exp(-u*34),g*v,p)
def tone(at,k,d,g,p=0):                  # soft music box and piano mix
    u=U(d);f=hz(k);put(mus,at,sum(np.sin(tau*f*h*(1+.0004*h*h)*u)/h**1.8*np.exp(-u*(1.5+1.1*h)) for h in range(1,6))*np.minimum(1,u/.004),g,p)
def cheer(at,d,g):crowd(at,d,g,400,2400)
# ---- the film: an empty tunnel, so everything gets an echo at the end
T=m['T']

C=[0,5.1,7.5,9.9,12.1,14.5];KN=18.5;S=lambda k:T[k]/1.1;E=D
u=U(D);gate=lambda a,b,f=.1:np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
rain=nm(bp(nz(D),900,5200))[:n];put(fx,0,rain*(gate(-1,C[1])+gate(C[2],C[3])),.03)
def pcrowd(a,b,g):crowd(a,b-a,g,500,2200)
for a_,b_,g_ in((0,5.2,.1),(C[1],C[2],.07),(C[2],C[3],.05),(C[3],C[4],.04)):pcrowd(a_,b_,g_)
pcrowd(C[5]-.1,C[5]+4.2,.09)
# 2006
i=0
while i*.396<S('freeze'):
    put(fx,i*.396+.02,np.sin(tau*(95*U(.2)-120*U(.2)**2))*np.exp(-U(.2)*16),.16);creak(i*.396+.03,.13,.03);i+=1
def wink(a,ks):
    for j,k in enumerate(ks):put(mus,a+j*.07,bell(k,1.4),.17,(-.3,.3)[j])
wink(S('wink'),(88,95));wink(S('wink2'),(86,93))
whoosh(S('turn')+.1,.3,.16);pop(S('turn')+.2,79);pop(S('point')+.12,74,.16);whoosh(S('dad'),.35,.13,.3);pop(S('act'),60,.18);tone(S('act')+.02,48,.6,.10)
for j,k in enumerate((67,66)):put(mus,S('shrug')+j*.16,pluck(k,.4),.12)
for j,k in enumerate((57,60,64)):put(mus,S('freeze')+.4+j*.2,pluck(k,.5),.08)
crowd(S('laugh'),.7,.12,400,2400)
# one small tune, handed from the music box to the strings as the years go by
def tune(at,ks,st,g,f):
    for j,k in enumerate(ks):
        if k:f(at+j*st,k,g,(-1)**j*.25)
box_=lambda a,k,g,p:put(mus,a,bell(k+12,1.0),g*.5,p)
plk=lambda a,k,g,p:put(mus,a,pluck(k,.55),g,p)
pno=lambda a,k,g,p:tone(a,k,1.5,g,p)
M1=(72,76,79,76,81,79,76,72,74,76,72)
tune(0,(72,76,79,76,81,79),.2,.10,plk)
# the year turns: springs, a click of paper, a little rise
for c_ in C[1:]+[D-.05]:
    whoosh(c_,.35,.22);put(fx,c_-.02,np.sin(tau*(95*U(.2)-120*U(.2)**2))*np.exp(-U(.2)*14),.25)
    for j in range(3):put(fx,c_-.08+j*.06,TICK,.25)
    if c_<D-1:put(mus,c_,bell(84,1.2),.08)
# 2010: breath, then the horn
b=C[1];tune(b+.05,(72,76,79),.2,.09,plk);whoosh(b+.55,.35,.16)
q=U(1.0);f=233*(1+.012*np.sin(tau*6*q))*(1-.12*np.exp(-q*25));ph=tau*np.cumsum(f)/R;h=sum(np.sin(k*ph)/k**.75 for k in range(1,14));put(fx,b+.75,bp(h,180,3200)/5*np.minimum(1,q/.04)*np.minimum(1,(1-q)/.12)*(1+.25*np.sin(tau*27*q)),.34)
for j,k in enumerate((79,76,72)):pop(b+1.9+j*.1,k,.13)
# 2014
b=C[2];tune(b+.15,(69,72,76,72,65,69,72,69),.29,.13,pno);strings((45,57,60,64),2.4,.022,b,.4,.6)
# 2018: snoring, pops
b=C[3]
for o in(.1,1.35):
    q=U(.7);put(fx,b+o,nm(bp(nz(.7),90,700))*(.55+.45*np.sign(np.sin(tau*24*q)))*np.sin(np.pi*q/.7)**1.3,.2);q=U(.4);put(fx,b+o+.75,np.sin(tau*(900*q+300*q*q))*np.sin(np.pi*q/.4),.03)
for j,o in enumerate((.55,.9,1.25)):pop(b+o,72+4*j,.24)
tune(b+.2,(60,0,64,0,67,0,64,0,69),.22,.10,plk)
for o in(1.55,1.68,1.81,1.94):pop(b+o,83,.06)
# 2022
b=C[4];crack(b+.12,.25);cheer(b+.1,2.5,.34);strings((48,55,60,64,67,72),2.4,.045,b+.05,.06,.4);tune(b+.1,(72,76,79,84,81,79,76,79,84),.25,.15,plk);tune(b+.1,(84,88,91,96),.25,.1,box_)
for j in range(6):put(fx,b+.1+j*.476,KICK,.32)
# 2026: they go, and it gets quiet
b=C[5];strings((53,57,60,65),2.0,.03,b+.1,.4,.7);strings((52,55,60,64),2.0,.028,b+1.9,.5,.9)
tune(b+.2,(72,0,76,0,79,0,76,0,81,0,79,0,76),.3,.13,pno)
put(fx,b+3.5,BOOM,.22);clank(b+3.5,.05)
# knock knock knock
for o in(0,.16,.32):
    q=U(.16);put(fx,KN+o,np.sin(tau*(170*q+1.6*(1-np.exp(-q*50))))*np.exp(-q*30),.75,.45);put(fx,KN+o,nm(bp(nz(.04),500,3500))*np.exp(-U(.04)*90),.35,.45)
creak(KN+.6,.5,.10);strings((55,62,67,71),1.6,.035,KN+.75,.5,.3)
for j in range(5):bounce(KN+.85+j*.2,.12,.5-j*.2)
cheer(KN+1.2,1.5,.10)
for o,v in((2.32,.6),(2.42,.5)):put(fx,KN+o,KICK,v);creak(KN+o,.22,.07)
strings((48,55,60,64,67,72),D-KN-2.3,.04,KN+2.3,.08,.25);tune(KN+2.35,(72,76,79,84),.12,.14,plk)
clank(KN+2.55,.05);crowd(KN+2.55,D-KN-2.55,.16,500,2200)
wink(KN+3.46,(88,95));pop(KN+3.75,79);whoosh(KN+4.0,.3,.15);cheer(KN+4.2,D-KN-4.2,.16);tune(KN+4.1,(79,84,88,91,96),.11,.13,plk)
u=U(.4);out=np.zeros((n,2));N=n+len(u)
for ch in(0,1):
    ir=bp(rg.standard_normal(len(u))*np.exp(-u*12),200,5000);ir/=np.sqrt((ir**2).sum());w_=np.fft.irfft(np.fft.rfft(fx[:,ch]+mus[:,ch],N)*np.fft.rfft(ir,N),N)[:n];out[:,ch]=mus[:,ch]+fx[:,ch]+.18*w_
a=np.tanh(out*1.25);f=int(.05*R);a[-f:]*=np.linspace(1,0,f)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
