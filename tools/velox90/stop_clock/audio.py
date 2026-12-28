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
# ---- the film
def tock(at,g,hi=0):                     # the clock: a wooden tick with a metal ring
    u=U(.09);put(fx,at,np.sin(tau*(1150+350*hi)*u)*np.exp(-u*70),g);put(fx,at,nm(bp(nz(.09),2000,9000))*np.exp(-u*90),g*.5)
def bong(at,k,g):                        # tower bell
    u=U(3.2);f=hz(k);put(fx,at,sum(a*np.sin(tau*f*h*u)*np.exp(-u*d) for h,a,d in((.5,.5,.9),(1,1,1.2),(1.19,.5,1.8),(1.5,.35,2.2),(2,.5,2.6),(2.74,.25,4),(3.76,.15,6)))*np.minimum(1,u/.004),g)
def grunt(at,d,g):creak(at,d,g)
# hanging on: heavy ticks, wood under strain, a low nervous note
for i in range(5):tock(.05+i*.5,.35,i%2)
for a in(.55,1.35):grunt(a,.45,.22);put(fx,a,BOOM,.3)
strings([36,43],2.3,.05,0,.1,.3);strings([48,51],2.2,.03,.1,.6,.3)
# the countdown, bright and silly
for i,t0 in enumerate((T['three'],T['two'],T['one'])):
    pop(t0,72+2*i,.25);cheer(t0,.5,.1);put(mus,t0,KICK,.5);put(mus,t0+.275,TICK,.2)
    for q,k in enumerate((60,64,67)):put(mus,t0+q*.09,pluck(k+2*i,.4),.12)
z=T['zero'];cheer(z,.75,.26);crack(z,.2);slide(z,.35,500,1500,.06)
for i,k in enumerate((72,76,79,84)):put(fx,z+i*.05,bell(k,.5),.08)
for i in(0,1,2):tock(T['huh']-.1+i*.33,.14)                 # nothing happens
pop(T['huh'],60,.18);sad(T['huh']+.05,.09)
# the hand moves
t0=T['tick'];tock(t0,.9);put(fx,t0,BOOM,.8);creak(t0+.05,.6,.3);clank(t0+.05,.2);strings([44,47,50],.8,.05,t0,.03,.2)
t0=T['slip'];tock(t0,1.0);put(fx,t0,BOOM,1.0);slide(t0,.45,1300,420,.12);creak(t0+.2,.7,.3)
for i in range(5):tock(t0+.12+i*.11,.12,1)                  # the year begins to turn
strings([45,48,51],1.0,.06,t0,.03,.15);heart(t0+.45,.7)
# he understands: everything goes quiet
for i,(k,d) in enumerate(((76,.05),(72,.45),(69,.8))):tone(T['yam']+d,k,1.6,.14)
heart(T['see'],.6);heart(T['sad']+.05,.8);tock(T['yam']+.3,.1);tock(T['sad'],.1)
whoosh(T['off']+.15,.35,.3,-.4);pop(T['off'],67,.2)
for i,k in enumerate((57,60,64,69)):put(mus,T['off']+i*.1,pluck(k,.4),.2);put(mus,T['off']+i*.1,TICK,.16)
thump(T['leap'],.7);slide(T['leap'],.4,380,1500,.1);whoosh(T['leap']+.25,.5,.35)
whoosh(T['grab']-.1,.35,.3)
# the chain grows, the tune climbs with it
for i,(t0,c,mel) in enumerate(((T['grab'],[41,57,60,65],77),(T['laugh'],[43,59,62,67],79),(T['ney'],[45,60,64,69],81),(T['haa'],[47,62,65,71],83),(T['wide'],[48,64,67,72],84),(T['ask']+.6,[41,65,69,72],81),(T['ask']+1.2,[43,62,67,71],79))):
    d=1.0 if i<6 else .8;strings(c[1:],d,.05,t0,.05,.25);tone(t0,c[0]-12,1.4,.2);tone(t0,mel,1.2,.17);tone(t0+.3,mel-5,.9,.11);put(mus,t0,KICK,.45);put(mus,t0+.3,TICK,.15)
for t0,p in((T['grab'],-.2),(T['ney'],.2),(T['haa'],-.2)):thump(t0,.8,p);clank(t0+.02,.2);creak(t0+.05,.35,.2);whoosh(t0-.1,.3,.25,p)
cheer(T['laugh'],.7,.07);cheer(T['wide'],2.2,.13)
bong(T['ask'],60,.16);pop(T['ask'],79,.18)
whoosh(T['loop']+.3,.5,.22);tock(D-.45,.25)
a=np.tanh((mus*.95+fx)*1.2);f=int(.02*R);a[-f:]*=np.linspace(1,0,f)[:,None];a[:f//10]*=np.linspace(0,1,f//10)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
