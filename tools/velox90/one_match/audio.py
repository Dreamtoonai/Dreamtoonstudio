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

T=m['T'];E=m['era'];G=[g[0] for g in m['goals']]
def thump(at,g=.55,p=0):
    u=U(.16);put(fx,at,np.sin(tau*(95*u+2.2*(1-np.exp(-u*45))))*np.exp(-u*26),g,p);put(fx,at,nm(bp(nz(.05),900,6000))*np.exp(-U(.05)*70),g*.5,p)
def tone(at,k,d,g,p=0):
    u=U(d);f=hz(k);put(mus,at,sum(np.sin(tau*f*h*(1+.0004*h*h)*u)/h**1.8*np.exp(-u*(1.5+1.1*h)) for h in range(1,6))*np.minimum(1,u/.004),g,p)
def whistle(at,d=.4,g=.13):
    u=U(d);f=2350+90*np.sign(np.sin(tau*32*u));put(fx,at,(np.sin(tau*np.cumsum(f)/R)+.3*nm(bp(nz(d),1800,3600)))*np.minimum(1,u/.01)*np.minimum(1,(d-u)/.03),g)
def steps(a,b,dt,g):
    x=a;i=0
    while x<b:
        u=U(.06);put(fx,x,nm(bp(nz(.06),120,900))*np.exp(-u*60),g,.3*(-1)**i);x+=dt;i+=1
def claps(a,b,g):
    x=a
    while x<b:
        u=U(.05);put(fx,x,nm(bp(nz(.05),900,4200))*np.exp(-u*75),g*rg.uniform(.5,1)*min(1,(x-a)/.5+.25),rg.uniform(-.8,.8));x+=rg.uniform(.012,.05)
# stadium air
crowd(T['s2'],T['s5']-T['s2']+.3,.05,250,1200)
whistle(.02,.3)
steps(.1,T['fight'],.24,.2)
for i in range(9):
    a=T['fight']+.03+i*.125;u=U(.1);put(fx,a,nm(bp(nz(.1),200,2500))*np.exp(-u*35),.3,rg.uniform(-.5,.5));pop(a+.04,60+int(rg.integers(0,14)),.09)
for i,a in enumerate(E[1:]):
    whoosh(a+.05,.4,.16)
    for q,k in enumerate((72,76,79)):put(fx,a+q*.04,bell(k+i,1.0),.06)
for i in range(9):whoosh(T['s1']+.2+i*.15,.16,.05,.3*(-1)**i)
whoosh(T['spin']+.15,.4,.2);slide(T['spin']+.05,.9,1200,350,.05)
steps(T['s2'],T['g2b'],.24,.2);steps(T['s4'],T['foul'],.24,.2);steps(T['s5'],T['trip'],.42,.22)
for a in(T['k1'],T['k2'],T['k4'],T['p2']):thump(a)
whoosh(T['k2']+.5,.9,.1);slide(T['k2']+.05,.8,500,1100,.03);whoosh(T['k4']+.35,.6,.18)
crack(T['z'],.35);thump(T['z'],.8);slide(T['z']+.05,.8,400,2200,.05);slide(T['g3b'],T['h3']-T['g3b'],2000,500,.05);thump(T['h3'],.75)
for a in G:                              # net, roar, horn
    u=U(.35);put(fx,a,nm(bp(nz(.35),1800,9000))*np.exp(-u*14),.22);crowd(a-.25,2.0,.3,350,2300);put(fx,a,BOOM,.4)
    for k in(60,64,67,72):put(mus,a+.03,pluck(k,.8),.12)
pop(T['foul'],90,.1);whistle(T['foul']+.45,.45)
for i in range(7):thump(T['foul']+.12+i*.22,.28,.6-i*.17);pop(T['foul']+.2+i*.22,55+(i*5)%9,.09)
u=U(.3);put(fx,T['trip']+.35,np.sin(tau*(70*u+1.5*(1-np.exp(-u*30))))*np.exp(-u*14),.6)
crowd(T['trip']+.2,1.0,.08,300,1000)
# music: bouncing for the match, piano for the last minute
CHD=[[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65]];MEL=[76,79,84,79,74,79,83,79,72,76,81,76,72,77,81,84];B=60/132;q=0;s=0.
while s<T['s5']-.1:
    e=sum(s>=a-.05 for a in E[1:]);c=CHD[(q//4)%4]
    if q%2==0:put(mus,s,KICK,.42);put(mus,s,pluck(c[0]-12,.4),.2)
    else:
        u=U(.12);put(mus,s,nm(bp(nz(.12),900,7000))*np.exp(-u*32),.13 if e else .06)
    put(mus,s+B/2,TICK,.12);tone(s,MEL[q%16]+(12 if e>2 and q%8>5 else 0),.6,.12);put(mus,s+B/2,pluck(c[1+q%3]+12,.3),.07)
    if q%4==0:strings(c[1:],B*4+.05,.012+.003*e,s,.05,.15)
    q+=1;s+=B
for i,(k,c) in enumerate(((69,45),(67,41),(64,43))):tone(T['s5']+.2+i*.75,k,2.,.17);tone(T['s5']+.2+i*.75,c,2.2,.13)
for i in range(3):heart(T['g5b']+.25+i*.5,.8)
P=T['leave']+.05;PR=[([45,57,60,64],76),([41,57,60,65],72),([48,55,60,64],79),([43,55,59,62],74),([41,57,60,65],81),([48,55,60,64],84),([43,59,62,67],83)]
for i,(c,k) in enumerate(PR):
    x=P+i*.75
    if x>D-.3:break
    d=min(1.0,D-x);strings(c[1:],d,.028+.006*i,x,.15,.25);tone(x,c[0]-12,2.,.17);tone(x,k,1.7,.18);tone(x+.375,k-5,1.3,.11)
claps(T['up']+.2,D,.13);crowd(T['up']+.2,D-T['up']-.2,.1,350,2000)
whistle(T['end'],.25,.15);whistle(T['end']+.33,.7,.15)
for c in m['caps']+m['tags']:
    if c>.1:pop(c,76,.1)
a=np.tanh((mus*.95+fx)*1.15);f=int(.02*R);a[-f:]*=np.linspace(1,0,f)[:,None];a[:f//10]*=np.linspace(0,1,f//10)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
