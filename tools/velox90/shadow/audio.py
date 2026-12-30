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
nx=json.load(open('out/steps.json'))
def step(at,g,p=0):
    u=U(.1);put(fx,at,np.sin(tau*(105*u+1.1*(1-np.exp(-u*60))))*np.exp(-u*42),g,p);put(fx,at+.004,nm(bp(nz(.06),1800,8000))*np.exp(-U(.06)*85),g*.42,p)
for t0,g,p in nx:step(t0,g,p)
def tap(at,g=.3,p=-.35):
    u=U(.14);put(fx,at,np.sin(tau*(170*u+1.6*(1-np.exp(-u*45))))*np.exp(-u*30),g,p);put(fx,at,nm(bp(nz(.04),700,4000))*np.exp(-U(.04)*80),g*.45,p)
def stick(at,g=.3):
    u=U(.08);put(fx,at,(np.sin(tau*620*u)+.6*np.sin(tau*1430*u))*np.exp(-u*60),g,-.3);put(fx,at,nm(bp(nz(.05),1200,7000))*np.exp(-U(.05)*90),g*.5,-.3)
u=U(D);put(fx,0,(np.sin(tau*100*u)+.4*np.sin(tau*200*u))*.5+nm(bp(nz(D),60,300))*.6,.018)             # lamps humming
# the boy plays, stops dead, and plays again
for i in range(3):tap(.0+i*.52+.01,.5 if i<2 else .8)
tap(T['bounce'],.9);tap(T['bounce']+.16,.5);put(fx,T['hide'],BOOM,.45);slide(T['hide'],.22,420,900,.05)
heart(T['turn']+.25,.6);heart(T['turn']+.8,.45)
pop(T['show'],84,.12);slide(T['show'],.18,1500,700,.035)
for i in range(2):tap(3.12+i*.52,.45)
# a music box melody that grows older with him
for i,(k,d) in enumerate(((76,0),(79,.5),(84,1.0))):put(mus,.05+d,bell(k,1.7),.09,.2)
for i,k in enumerate((76,79,84,83,79)):put(mus,3.15+i*.3,bell(k,1.4),.09,.2)
for t0 in(T['teen']-.75,T['cup']-.75,T['old']-1.0):whoosh(t0+.1,.5,.3)
strings([48,55,60,64],1.7,.05,3.95,.3,.3);strings([53,60,65,69],1.6,.07,5.55,.2,.3);strings([55,62,67,71],.9,.06,7.0,.2,.4)
for i in range(7):put(mus,3.95+i*.425,KICK,.38);
for i,k in enumerate((72,76,79,84,79,76,77,81,84,89,84,81,79,83)):put(mus,3.95+i*.2125,pluck(k,.4),.12,(-1)**i*.3)
crowd(5.5,1.9,.2,350,1400);clank(T['cup'],.16)
# the last lamp
for i in range(6):put(fx,7.76+i*.07,nm(bp(nz(.03),2500,9000))*np.exp(-U(.03)*90),.14)
strings([45,52,57,60],3.2,.045,7.9,.5,.8)
for i,t0 in enumerate((8.05,8.75,9.35)):stick(t0,.34-.05*i)
for t0 in(8.4,9.2):
    u=U(.6);put(fx,t0,nm(bp(nz(.6),300,1500))*np.sin(np.pi*u/.6)**2,.07,-.3)
put(fx,T['see']+.02,BOOM,.8);heart(T['see']+.4,.8)
for t0 in(10.55,11.2,11.85):heart(t0,.6)
def piano(k,at,d=2.2,g=.17):tone(at,k,d,g)
for k,d in((69,.1),(72,.6),(76,1.1)):piano(k,T['cutB']+d)
piano(45,T['touch'],3,.2);piano(57,T['touch'],3,.12);put(fx,T['touch'],KICK,.25)
u=U(.9);put(fx,T['melt']-.35,nm(bp(nz(.9),1500,9000))*(u/.9)**2*np.minimum(1,(.9-u)/.12),.13)
for i,k in enumerate((72,76,79,84,88)):put(mus,T['melt']+.1+i*.07,bell(k,1.8),.09,(-1)**i*.3)
strings([53,60,65,69],1.7,.06,T['melt']+.15,.3,.4);piano(81,T['smile']+.1,1.8,.14)
# the other man comes
strings([48,55,60,64],2.0,.045,T['cutC']+.1,.4,.5);piano(76,T['there'],1.6,.14);piano(79,T['there']+.12,1.4,.1)
slide(T['hop'],.3,420,980,.045);slide(T['hop2'],.3,470,1100,.045);pop(T['hop']+.33,72,.12);pop(T['hop2']+.33,76,.12)
for i,t0 in enumerate(T['pass']):tap(t0,.6,(-.3,.3)[i%2])
for i,(t0,c,mel) in enumerate(((16.35,[53,60,65,69],81),(16.9,[55,62,67,71],83),(17.4,[57,64,69,72],84),(17.9,[59,62,67,74],86))):strings(c,.62,.06,t0,.05,.2);put(mus,t0,bell(mel,1.2),.11);put(mus,t0+.26,bell(mel-5,1.0),.07);put(mus,t0,KICK,.35)
thump(T['shoot'],.9);whoosh(T['shoot']+.45,.65,.5);slide(T['shoot'],.6,500,1700,.04)
thump(T['land'],1.0);put(fx,T['land'],BOOM,.7);bounce(T['land']+.36,.4)
strings([48,60,64,67,72],D-T['grin'],.08,T['grin'],.08,.5);put(mus,T['grin'],KICK,.5)
for i,k in enumerate((84,88,91,96)):put(mus,T['grin']+i*.13,bell(k,1.8),.11,(-1)**i*.3)
piano(36,T['grin'],2,.22);piano(60,T['grin'],2,.16)
# echo of the tunnel
u=U(1.5);out=np.zeros((n,2));N=n+len(u)
for ch in(0,1):
    ir=bp(rg.standard_normal(len(u))*np.exp(-u*3.6),180,4200);ir/=np.sqrt((ir**2).sum());w_=np.fft.irfft(np.fft.rfft(fx[:,ch]+mus[:,ch]*.6,N)*np.fft.rfft(ir,N),N)[:n];out[:,ch]=mus[:,ch]*.95+fx[:,ch]+.3*w_
a=np.tanh(out*1.25);f=int(.03*R);a[-f:]*=np.linspace(1,0,f)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
