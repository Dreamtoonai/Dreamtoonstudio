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
T=m['T'];X=lambda k:T[k]
u=U(D);put(fx,0,nm(bp(nz(D),300,1400)),.022)
def bird(a,p):
    for j in range(3):
        q=U(.09);put(fx,a+j*.13,np.sin(tau*(2600*q+4200*q*q))*np.sin(np.pi*q/.09),.035,p)
for a_,p in((.2,-.5),(3.0,.5),(5.0,-.4)):bird(a_,p)
def boing(at,g):q=U(.5);put(fx,at,np.sin(tau*np.cumsum(180+90*np.sin(tau*11*q)*np.exp(-q*5))/R)*np.exp(-q*6),g)
def bone(at,g=.4):
    for j in range(5):put(fx,at+j*.028,nm(bp(nz(.05),900,5000))*np.exp(-U(.05)*110),g*(1-.12*j))
def tune(at,ks,s_,g,f):
    for j,k in enumerate(ks):
        if k:f(at+j*s_,k,g,(-1)**j*.2)
def bsn(a,k,g,p):                         # a small old bassoon
    q=U(.24);f=hz(k);x=sum(np.sin(tau*f*h*q)*w for h,w in((1,.5),(2,1),(3,.8),(4,.4),(5,.25)));put(mus,a,x/2.5*np.minimum(1,q/.012)*np.exp(-q*9),g,p)
plk=lambda a,k,g,p:put(mus,a,pluck(k,.4),g,p)
# he winds up
creak(X('creak'),1.0,.13);tune(.0,(48,0,55,0,50,0,55,0),.18,.15,bsn);thump(X('kick'),.55);bone(X('back'),.55);boing(X('back')+.05,.16)
# the slowest shot in history
tune(X('wide')+.05,(48,60,55,60,50,62,55,62,48,60,55,60,50,62,55,62),.19,.13,bsn);tune(X('wide')+.05,(72,0,76,0,74,0,77,0,72,0,76,0,74,0,77,0),.19,.06,plk)
i=0;v=1.5
while v<X('stop')-.1:put(fx,v,nm(bp(nz(.06),200,1200))*np.exp(-U(.06)*50),.07);i+=1;v+=.16+.03*i
def ha(at,g,f0,n_,d=.13):                 # a wheezy old laugh
    for j in range(n_):
        q=U(.1);f=f0*(1.1-.04*(j%6));x=sum(np.sin(tau*f*h*q)/h**.8 for h in range(1,12));x=bp(x,500,1900)+.6*bp(nz(.1),700,3200);put(fx,at+j*d,nm(x)*np.sin(np.pi*q/.1)**.8,g*(1-.03*(j%6)))
ha(X('wide')+.2,.10,210,7,.17);ha(X('wide')+1.8,.07,205,5,.17)
# to the line
strings((55,56),X('stop')-X('line'),.03,X('line'),.6,.1)
for j in range(4):heart(X('line')+.1+j*.38,.6)
put(fx,X('stop'),np.sin(tau*(300*U(.12)-900*U(.12)**2))*np.exp(-U(.12)*25),.25);bird(X('stop')+.3,.3)
for j in range(5):put(fx,X('face')+.1+j*.09,TICK,.25)
sad(X('jaw'),.17)
ha(X('mes')+.02,.24,215,13,.125);creak(X('mes')+.2,.2,.05);creak(X('mes')+.9,.2,.05)
pop(X('fly'),76,.4);slide(X('arc'),1.05,1500,420,.09)
for j in range(8):put(fx,X('arc')+j*.13,TICK,.2)
n_h=5;dt=(X('bite')-X('land'))/n_h
for j in range(n_h+1):
    a_=X('land')+j*dt;pop(a_,64+2*j,.22)
    for q_ in(.05,.11,.17):put(fx,a_+q_,nm(bp(nz(.03),1800,7000))*np.exp(-U(.03)*130),.4)
crack(X('bite'),.45);whoosh(X('in')+.05,.3,.2);put(fx,X('in')+.12,nm(bp(nz(.35),2500,8000))*np.exp(-U(.35)*12),.16)
for j in range(8):put(fx,X('board')+j*.03,TICK,.3)
crack(X('flip'),.4);put(fx,X('flip'),BOOM,.35);cheer(X('flip'),X('name')-X('flip')+.15,.4)
for j,k in enumerate((60,64,67,72)):tone(X('flip')+j*.07,k,1.2,.12)
strings((48,55,60,64,67,72),X('name')-X('flip')-.05,.05,X('flip'),.06,.15);tune(X('joy'),(72,76,79,84,79,84,88,91),.14,.15,plk)
for j in range(5):put(fx,X('flip')+j*.45,KICK,.3)
whoosh(X('siu')+.1,.5,.25);put(fx,X('siul'),BOOM,.55);thump(X('siul'),.7)
# the small print
put(fx,X('name')-.05,nm(bp(nz(.3),1200,7000))*np.exp(-U(.3)*14),.4);u=U(.9);put(fx,X('name'),np.sign(np.sin(tau*116*u))*np.minimum(1,(.9-u)/.05)*.5+0*u,.10)
ha(X('name')+.35,.05,200,4,.17)
for j in range(8):put(fx,X('down')+.02+j*.03,TICK,.3)
pop(X('down')+.12,48,.3);bird(X('duo')+.05,-.4);bone(X('crack'),.75);slide(X('crack')+.05,.5,900,250,.07);boing(X('crack')+.05,.2)
ha(X('grin')+.02,.17,225,5,.13);put(mus,X('grin')+.45,bell(88,1.0),.15)
slide(X('drop')-.15,.5,1300,500,.05);bounce(X('drop')+.4,.5);pop(X('pick')+.18,60,.25);tune(X('end')+.05,(48,0,55,0,50,0,55),.18,.13,bsn)
u=U(.4);out=np.zeros((n,2));N=n+len(u)
for ch in(0,1):
    ir=bp(rg.standard_normal(len(u))*np.exp(-u*12),200,5000);ir/=np.sqrt((ir**2).sum());w_=np.fft.irfft(np.fft.rfft(fx[:,ch]+mus[:,ch],N)*np.fft.rfft(ir,N),N)[:n];out[:,ch]=mus[:,ch]+fx[:,ch]+.18*w_
a=np.tanh(out*1.25);f=int(.05*R);a[-f:]*=np.linspace(1,0,f)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
