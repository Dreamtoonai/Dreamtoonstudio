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

T=m['T']
def boing(at,d,a,g):
    u=U(d);f=a*(1+.5*np.exp(-u*4)*np.sin(tau*9*u));put(fx,at,np.sin(tau*np.cumsum(f)/R)*np.exp(-u*4)*np.minimum(1,u/.005),g)
def kick(at,g):put(fx,at,KICK,g);put(fx,at,nm(bp(nz(.06),900,6000))*np.exp(-U(.06)*70),g*.5);whoosh(at+.2,.35,g*.3)
def net(at,g):put(fx,at,nm(bp(nz(.4),1800,8000))*np.exp(-U(.4)*11),g)
def whistle(at,d,g):
    u=U(d);x=np.sin(tau*np.cumsum(2850+130*np.sign(np.sin(tau*34*u)))/R)+.3*nm(bp(nz(d),2000,4500));put(fx,at,x*np.minimum(1,u/.01)*np.minimum(1,(d-u)/.04),g)
def grumble(at,d,g,f0=150):              # angry nonsense talk, no words
    t0=at;i=0
    while t0<at+d-.06:
        q=.1+.05*rg.random();u=U(q);f=f0*(1+.5*rg.random())*(1-.25*u/q);ph=tau*np.cumsum(f)/R;v=(500,900,1300,700)[i%4];put(fx,t0,nm(bp(sum(np.sin(h*ph)/h**.7 for h in range(1,18)),v*.6,v*1.8))*np.sin(np.pi*u/q)**.6,g);t0+=q+.015;i+=1
def cricket(a,b,g):
    t0=a
    while t0<b:
        for k in range(3):
            u=U(.035);put(fx,t0+k*.055,np.sin(tau*4300*u)*np.sin(np.pi*u/.035),g,.3)
        t0+=.55
def yay(at,d,g):crowd(at,d,g,600,2600);[slide(at+i*.05,.35,f,f*1.7,.035) for i,f in enumerate((420,520,650))]
def bounce(a,b,up=0,g=.17):              # playful street tune; stops dead whenever a rule changes
    seq=(48,55,52,55,45,52,50,53);mel=(72,76,79,76,74,77,81,79);i=0;t0=a
    while t0<b-.05:
        k=seq[i%8]+up;u=U(.2);f=hz(k-12);put(mus,t0,bp(sum(np.sin(tau*f*h*u)/h for h in(1,2,3,4)),50,900)*np.exp(-u*9)*np.minimum(1,u/.01),g*1.1);put(mus,t0,pluck(mel[i%8]+up,.3),g*.6,.25 if i%2 else -.25);put(mus,t0+.11,TICK,g*.4);t0+=.22;i+=1
bounce(0,T['back1']);bounce(T['give2'],T['back2'],2);bounce(T['give3'],T['k3']-.1,4);bounce(T['yay'],T['in4']+.05,5,.2)
for q in('k1','k2','k3','k4','nk'):kick(T[q],.8 if q!='k3' else .5)
for q in('in1','in2','in3','nin','in4'):net(T[q],.4)
yay(T['in1']+.05,.8,.14);yay(T['in2']+.05,.7,.16);yay(T['yay'],.8,.15);yay(T['in4']+.03,.5,.18)
for q in('back1','back2'):boing(T[q]+.05,.35,190,.16);pop(T[q]+.4,55,.15)
whistle(T['no1'],.28,.13);grumble(T['no1']+.3,.75,.34)
whistle(T['rule'],.12,.11);whistle(T['rule']+.17,.2,.11);grumble(T['rule']+.4,.4,.3,170)
creak(T['sq'],.6,.32);slide(T['sq'],.6,700,300,.05);clank(T['sqe'],.6)
put(fx,8.1,bell(93,.6),.12)
slide(T['k3']+.05,.6,500,1100,.05);pop(T['k3']+.45,74,.2)
for i in range(5):pop(T['in3']+.18+i*.13,(76,74,76,73,77)[i],.09)
boing(T['down']+.05,.5,150,.2);u=U(.7);put(fx,T['red'],nm(bp(nz(.7),1500,7000))*(u/.7)**2,.3);slide(T['red'],.65,280,1250,.08)
put(fx,T['mine'],BOOM,.6);grumble(T['mine'],.6,.45,140)
t0=T['walk']
while t0<T['gone']:put(fx,t0,KICK,.4*(1-(t0-T['walk'])/2.2),.5);clank(t0+.14,.13);t0+=.285
cricket(T['gone']+.15,T['night']-.1,.05)
for i in range(3):pop(T['gone']+.55+i*.22,60+2*i,.16)
# night: he scores and nobody answers
cricket(T['night']+.1,T['nk']-.1,.035);grumble(T['nin']+.05,.6,.3,190);cricket(T['quiet']+.1,T['day']-.1,.04)
for i,(k,o) in enumerate(((69,.2),(67,.65),(64,1.1),(60,1.6))):put(mus,T['quiet']+o,bell(k,1.3),.15)
strings([45,52,57,60],T['day']-T['quiet'],.03,T['quiet'],.6,.5);put(fx,T['roll']+.85,KICK,.25)
for i,k in enumerate((60,64,67)):put(mus,T['day']+.1+i*.1,pluck(k,.6),.2)
grumble(T['ok'],.8,.24,200)
# the smile that does not last
strings([50,51,56],T['no4']-T['in4']-.6,.05,T['in4']+.6,.8,.03)
for i,o in enumerate((.7,1.05,1.3,1.48)):heart(T['in4']+o,.5+.12*i)
whistle(T['no4'],.45,.16);put(fx,T['no4'],BOOM,.9);grumble(T['no4']+.1,.8,.5,150)
put(fx,T['no4']+.55,KICK,.8);crowd(T['no4']+.3,.8,.1,250,900)
for i,k in enumerate((60,64,67,72)):put(mus,T['card']+i*.11,pluck(k,.6),.24)
put(mus,T['card']+.45,bell(84,1.0),.14)
crowd(0,D,.012)
bounce(T['card']+.75,D-.1,5,.13)
x=mus*.85+fx;x=np.tanh(x*1.15);x[-int(.12*R):]*=np.linspace(1,0,int(.12*R))[:,None];x*=.85/np.abs(x).max()
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close();print('audio ok')
