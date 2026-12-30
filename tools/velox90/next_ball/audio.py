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
def piano(k,at,d=2.4,g=.2,p=0):
    u=U(d);f=hz(k);put(mus,at,sum(np.sin(tau*f*q*np.sqrt(1+.0004*q*q)*u)/q**1.5*np.exp(-u*(1.1+.55*q)) for q in range(1,8))*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.2),g,p)
def rainbed(a,b,g):
    d=b-a;u=U(d);e=np.minimum(1,u/.05)*np.minimum(1,(d-u)/.4)
    for p in(-.7,.7):put(fx,a,nm(bp(nz(d),900,9000))*e,g,p)
    put(fx,a,nm(bp(nz(d),120,500))*e,g*.7)
    for i in range(int(d*14)):t0=a+rg.random()*d;u2=U(.05);put(fx,t0,np.sin(tau*(900+1500*rg.random())*u2)*np.exp(-u2*90),.05,rg.random()*1.6-.8)
def grunt(at,d,g,f0):
    u=U(d);f=f0*(1+.25*np.sin(np.pi*u/d));ph=tau*np.cumsum(f)/R;put(fx,at,nm(bp(sum(np.sin(q*ph)/q**.7 for q in range(1,16)),350,1500))*np.sin(np.pi*u/d)**.6*(.75+.25*np.sin(tau*31*u)),g)
def breath(at,d,g,p):
    u=U(d);put(fx,at,nm(bp(nz(d),500,2600))*np.sin(np.pi*u/d)**2,g,p)
def clunk(at,g):
    put(fx,at,KICK,g);put(fx,at,nm(bp(nz(.2),400,3000))*np.exp(-U(.2)*30),g*.8);u=U(.8);put(fx,at,np.sin(tau*(110*u-30*u*u))*np.exp(-u*5),g*.3)
def clap(at,g,p):
    put(fx,at,nm(bp(nz(.09),700,4200))*np.exp(-U(.09)*60),g,p)
def rollb(a,b,g):
    d=b-a;u=U(d);put(fx,a,nm(bp(nz(d),70,420))*(.6+.4*np.sin(tau*(9-4*u/d)*u))*np.sin(np.pi*u/d)**.6,g)
# 1 rain: two boys, one ball
rainbed(0,T['flash'],.11)
for i,(k,o) in enumerate(((57,0),(64,.45),(60,.9),(65,1.35),(57,1.8),(64,2.25),(60,2.7),(67,3.15))):piano(k,o,1.6,.13,.3*(-1)**i)
def rubber(at,d,f1,f2,g):
    u=U(d);f=f1*(f2/f1)**(u/d);x=np.sign(np.sin(tau*np.cumsum(f)/R))*(.6+.4*np.sin(tau*27*u));put(fx,at,nm(bp(x,200,2400))*np.sin(np.pi*np.minimum(1,u/d))**.5,g)
def splat(at,g):put(fx,at,nm(bp(nz(.4),500,6000))*np.exp(-U(.4)*13),g);put(fx,at,KICK,g*.8)
grunt(.02,.4,.24,300);rubber(.02,.4,260,190,.10)
for t0,f in((T['yank'],340),(T['fly'],290)):
    whoosh(t0+.12,.4,.4);rubber(t0,.2,200,420,.12);slide(t0+.06,.34,500,1250,.08);grunt(t0+.1,.45,.26,f*1.35);boing(t0+.28,.35,210,.18);splat(t0+.02,.22)
splat(T['both'],.25);grunt(T['both']+.15,.6,.26,300);grunt(T['both']+.2,.55,.22,360)
rubber(T['both']+.12,T['slip']-T['both']-.14,150,900,.24)
for i in range(6):heart(T['both']+.1+i*.115,.12)
crack(T['slip'],.8);put(fx,T['slip'],BOOM,.7);boing(T['slip']+.02,.5,420,.25);splat(T['slip']+.25,.6);splat(T['slip']+.3,.5)
slide(T['slip']+.1,.8,380,1150,.06);whoosh(T['slip']+.45,.7,.22)
u=U(1.4);put(fx,T['slip']+.05,nm(bp(nz(1.4),30,260))*np.exp(-u*2.4),.5)
for i,k in enumerate((72,76,79,84,88,91)):put(fx,T['gold']-.15+i*.09,bell(k,1.4),.09,.4*(-1)**i)
strings([57,60,64,69],T['flash']-T['slip'],.05,T['slip'],1.2,.1)
# 2 the great years
f0=T['flash'];put(fx,f0-.02,BOOM,.8);u=U(1.4);put(fx,f0,nm(bp(nz(1.4),3500,14000))*np.exp(-u*3),.22);yay(f0,1.6,.2);crowd(f0,4.4,.17,350,2200)
B=.4
for b,ch in enumerate(((60,64,67,72),(67,71,74,79),(69,72,76,81),(65,69,72,77),(60,64,67,72))):
    t0=f0+b*2*B
    strings([ch[0]-12,*ch],2*B+.12,.055,t0,.05,.15)
    for q in range(4):
        piano(ch[(0,2,3,2)[q]]+12,t0+q*B/2,.9,.12,.3*(-1)**q);put(mus,t0+q*B/2,TICK,.12)
        if q%2==0:put(mus,t0+q*B/2,KICK,.5)
    u=U(.25);put(mus,t0+B,nm(bp(nz(.25),900,7000))*np.exp(-u*18),.2)
for i in range(15):put(fx,f0+.12+i*.273,KICK,.16)
for i,t0 in enumerate(T['hits']):            # each header a step higher, each trophy a clink
    kick(t0,.45);k=(72,74,76,77,79,81,83,84,86,88,91)[i];put(fx,t0,bell(k,.9),.17,.5*(-1)**(i+1));clank(t0+.23,.28+.03*i)
# 3 the lights go
for t0 in T['off']:clunk(t0,.9)
slide(T['off'][1],.7,900,240,.05);crowd(T['off'][0],1.0,.10,250,900)
for i,g in enumerate((.5,.33,.2,.11)):put(fx,T['land']+(0,.42,.72,.93)[i],KICK,g);pop(T['land']+(0,.42,.72,.93)[i],45,g*.3)
rollb(T['land']+.3,T['stop'],.10)
u=U(6.5);put(fx,T['land'],nm(bp(nz(6.5),60,300))*np.minimum(1,u/1)*np.minimum(1,(6.5-u)/1),.035)
t0=T['walk']+.2;i=0
while t0<T['there']:put(fx,t0,nm(bp(nz(.12),150,1200))*np.exp(-U(.12)*28),.12,.5*(-1)**i);t0+=.24;i+=1
t0=T['walk']+.4;i=0
while t0<T['hush']-.1:breath(t0,.36,.10,.45*(-1)**i);t0+=.42;i+=1
grunt(T['tryR']+.2,.42,.26,125);creak(T['tryR']+.15,.22,.3);grunt(T['tryM']+.2,.42,.26,150);creak(T['tryM']+.15,.22,.3)
piano(57,T['stop']+.1,2.4,.16);piano(52,T['there']+.1,2.4,.16)
# 4 silence, a heartbeat, a smile
heart(T['hush']+.05,.4)
for i,k in enumerate((72,76,79,84)):put(mus,T['ghost']+.05+i*.42,bell(k,1.8),.10,.3*(-1)**i)   # a music box
for i in range(4):pop(T['ghost']+.35+i*.4,(79,81,78,83)[i],.05)
# 5 pass it on: the first tune again, now in the major
put(fx,T['push'],KICK,.35);rollb(T['push']+.05,T['feet'],.16);pop(T['feet'],50,.2)
for i,(k,o) in enumerate(((60,0),(67,.42),(64,.84),(72,1.26))):piano(k,T['push']+.05+o,2.4,.18,.3*(-1)**i)
boing(T['see'],.3,330,.12)
for t0 in T['on']:clunk(t0,.6)
strings([48,60,64,67,72],T['foot']-T['on'][2],.06,T['on'][2],.25,.03)
for i,k in enumerate((72,76,79,84)):piano(k,T['on'][2]+i*.14,1.6,.16)
for i,k in enumerate((84,88,91)):put(fx,T['on'][2]+.1+i*.1,bell(k,1.0),.07)
crowd(T['on'][2],T['foot']-T['on'][2]+.1,.17,350,2300)
# somebody else wants it: everything stops, then the crowd wakes up
kick(T['foot'],.9);put(fx,T['foot'],BOOM,.6);crowd(T['foot']+.05,.5,.12,300,1000);heart(T['foot']+.2,.4)
for i,k in enumerate((57,57,64)):piano(k,T['grin']+(0,.18,.36)[i],1.0,.2)
crowd(T['grin']+.1,D-T['grin']-.1,.2,400,2600)
for s,p in((1,.5),(-1,-.5)):
    t0=T['clap']+(.05 if s>0 else .14)
    while t0<T['foot']-.05:clap(t0,.34,p);t0+=np.pi/8.5
x=mus*.85+fx;x=np.tanh(x*1.15);x[-int(.12*R):]*=np.linspace(1,0,int(.12*R))[:,None];x*=.85/np.abs(x).max()
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close();print('audio ok')
