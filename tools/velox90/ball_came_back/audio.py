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

T=m['T'];FL=m['fl'];J=m['jumps']
def thump(at,g=.5,p=0):                  # boot on ball
    u=U(.16);put(fx,at,np.sin(tau*(95*u+2.2*(1-np.exp(-u*45))))*np.exp(-u*26),g,p);put(fx,at,nm(bp(nz(.05),900,6000))*np.exp(-U(.05)*70),g*.5,p)
def bounce(at,g=.3,p=0):
    for i,(o,v) in enumerate(((0,1),(.24,.5),(.4,.25))):
        u=U(.12);put(fx,at+o,np.sin(tau*(150*u+1.5*(1-np.exp(-u*40))))*np.exp(-u*34),g*v,p)
def tone(at,k,d,g,p=0):                  # soft music box and piano mix
    u=U(d);f=hz(k);put(mus,at,sum(np.sin(tau*f*h*(1+.0004*h*h)*u)/h**1.8*np.exp(-u*(1.5+1.1*h)) for h in range(1,6))*np.minimum(1,u/.004),g,p)
def cheer(at,d,g):crowd(at,d,g,400,2400)
# the ball: kick, flight, landing. every pass plays the next note of one tune, higher with every jump in time
for i,f in enumerate(FL):
    p=-.45 if f['s']==0 else .45
    thump(f['a'],.55,p);whoosh((f['a']+f['b'])/2+.1,(f['b']-f['a'])*.9,.10+.012*i)
    if i<len(FL)-1:bounce(f['b'],.3,-p)
u=U(.3);put(fx,FL[0]['b'],np.sin(tau*(420*u-300*u*u))*np.exp(-u*14),.3,.4);pop(FL[0]['b']+.03,64,.18)
slide(FL[0]['b']+.05,.35,900,420,.05)
for i,j in enumerate(J):
    for q,k in enumerate((72,76,79,84)):put(fx,j+q*.045,bell(k+2*i,1.1),.075)
    put(fx,j,KICK,.45)
    if i in(1,2):cheer(j,2.3,.13)
# music: plucked and small at first, drums join as they grow
CH=[[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65]];MEL=[76,79,84,79,74,79,83,79,72,76,81,76,72,77,81,84]
q=0;s=0.
while s<FL[-1]['a']-.05:
    e=sum(s>=j-.05 for j in J);B=[.5,.47,.42,.36][min(e,3)];c=CH[(q//4)%4];nx=s+B
    if q%4==0:tone(s,c[0]-12,1.8,.17);strings(c[1:],B*4+.1,.012+.014*e,s,.15,.3)
    tone(s,MEL[q%16],.9,.16);
    if e>=1:tone(s+B/2,c[1+q%3]+12,.6,.08);put(mus,s,KICK,.34)if q%2==0 else put(mus,s,TICK,.12)
    if e>=2:put(mus,s+B/2,TICK,.12);tone(s+B/2,MEL[(q+2)%16]-12,.7,.1)
    if e>=3:put(mus,s,KICK,.25);put(mus,s,pluck(c[0],.4),.14)
    s=nx;q+=1
# nothing comes back
u=U(2.4);put(fx,T['cut']-.05,nm(bp(nz(2.4),180,700))*np.sin(np.pi*u/2.4),.03)
for i,(k,d) in enumerate(((72,.0),(67,.75),(64,1.45))):tone(T['cut']+.35+d,k,2.2,.15)
heart(T['touch']+.1,.8)
crack(T['th1'],.4);put(fx,T['th1'],BOOM,.4);heart(T['th1']+.33,.7);crack(T['th2'],.55);put(fx,T['th2'],BOOM,.55)
u=U(.4);put(fx,T['burst']-.4,nm(bp(nz(.4),600,5000))*(u/.4)**3,.16)
crack(T['burst'],.8);put(fx,T['burst'],BOOM,.9)
for i in range(26):
    a=T['burst']+.12+1.0*(i/26)**1.3;u=U(.09);put(fx,a,nm(bp(nz(.09),250,2600))*np.exp(-u*45),.26*(1-i/34),rg.uniform(-.6,.6))
bounce(T['burst']+.5,.3,-.3)
pop(T['face']-.3,70,.12);pop(T['face']-.2,74,.12)
# they know: the tune comes home, full
B=.5;k0=T['know'];HM=[(0,[48,55,64,67],79),(1,[43,55,62,67],83),(2,[45,57,64,69],84),(3,[41,57,65,69],81),(4,[48,55,64,72],84),(5,[43,59,62,74],86)]
for i,c,mel in HM:
    x=k0+i*2*B*.95
    if x>=D-.25:break
    d=min(1.15,D-x);strings(c[1:],d,.05,x,.06,.25);tone(x,c[0]-12,1.8,.2);tone(x,mel,1.5,.18);tone(x+B*.95,mel-5 if i%2 else mel-3,1.2,.13);put(mus,x,KICK,.42);put(mus,x+B*.95,TICK,.12)
thump(T['kick'],.7);thump(T['kick']+.015,.5);whoosh(T['kick']+.45,.8,.2);whoosh(T['land']-.15,.5,.12)
bounce(T['land'],.42)
for i,k in enumerate((72,76,79,84,88)):put(fx,T['joy']+i*.06,bell(k,1.4),.09)
cheer(T['joy'],1.9,.07)
for c in m['caps']:
    if c>.1:pop(c,76,.12)
a=np.tanh((mus*.95+fx)*1.2);f=int(.02*R);a[-f:]*=np.linspace(1,0,f)[:,None];a[:f//10]*=np.linspace(0,1,f//10)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
