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
def growl(at,d,g):                       # an empty stomach
    u=U(d);f=62+16*np.sin(tau*2.1*u)+22*u/d;x=np.sign(np.sin(tau*np.cumsum(f)/R))+.6*nz(d);x=nm(bp(x,60,520))*(.55+.45*np.sin(tau*(19+6*np.sin(tau*1.7*u))*u))*np.sin(np.pi*np.minimum(1,u/d))**.5;put(fx,at,x,g)
def chomp(at,g):
    u=U(.16);put(fx,at,np.sin(tau*(120*u+3*(1-np.exp(-u*50))))*np.exp(-u*24),g);put(fx,at,nm(bp(nz(.09),1200,7000))*np.exp(-U(.09)*55),g*.9);put(fx,at+.035,nm(bp(nz(.12),500,3000))*np.exp(-U(.12)*40),g*.5)
def munch(at,g):
    u=U(.13);put(fx,at,nm(bp(nz(.13),350,2600))*np.sin(np.pi*u/.13)*(.5+.5*np.sign(np.sin(tau*47*u))),g)
def gulp(at,g):
    u=U(.3);f=np.where(u<.12,210-900*u,110+900*(u-.12));put(fx,at,np.sin(tau*np.cumsum(f)/R)*np.sin(np.pi*u/.3),g);pop(at+.27,50,g*.5)
def burp(at,d,g):
    u=U(d);f=88+26*np.sin(tau*1.1*u)-22*u/d+5*np.sin(tau*23*u);ph=tau*np.cumsum(f)/R;x=sum(np.sin(h*ph+.4*h)/h**.8 for h in range(1,14));put(fx,at,nm(bp(x,120,1500)+.25*nm(bp(nz(d),300,2000)))*(.65+.35*np.sin(tau*27*u))*np.minimum(1,u/.03)*np.minimum(1,(d-u)/.12),g)
# music: a sneaky tuba and plucks, silent whenever somebody has to look
def tip(a,b,up=0,g=.2):
    seq=(45,52,48,52,43,50,47,50);i=0;t=a
    while t<b-.05:
        k=seq[i%8]+up;u=U(.2);f=hz(k-12);put(mus,t,bp(sum(np.sin(tau*f*h*u)/h for h in(1,2,3,4)),50,900)*np.exp(-u*9)*np.minimum(1,u/.01),g*1.1);put(mus,t,pluck(k+24,.25),g*.45,.2 if i%2 else -.2);put(mus,t+.12,TICK,g*.35);t+=.24;i+=1
tip(0,T['flick']-.1,0,.17);tip(T['g2']+.1,T['th'][0]-.1,2,.17);tip(T['g3']+.1,T['wind'],4,.19);tip(T['eye']+.1,T['turn']-.1,6,.12)
crowd(0,D,.03);crowd(0,1.6,.05)
growl(T['g1'],.72,.5);growl(T['g2'],.72,.6);growl(T['g3'],.65,.72);growl(T['g4'],.85,1.0);growl(T['you']-.45,.45,.45)
# one ball
thump(T['flick'],.7) if 'thump' in globals() else put(fx,T['flick'],KICK,.8);whoosh(T['flick']+.25,.5,.22);slide(T['flick']+.05,.65,520,1500,.05)
chomp(T['bite1'],.9)
# three balls
for i,(a,b) in enumerate(zip(T['th'],T['b2'])):whoosh(a+.12,.3,.25,-.3);chomp(b,.8);pop(b+.03,62+4*i,.16)
# the bag
whoosh(T['wind']+.25,.4,.2,-.4);whoosh(T['toss']+.25,.6,.4,-.1);slide(T['toss'],.6,400,1300,.07);chomp(T['bite3'],1.1);put(fx,T['bite3'],BOOM,.7);creak(T['bite3']+.3,1.0,.16)
for a,e,g in((T['bite1'],T['gulp1'],.3),(T['b2'][2],T['gulp2'],.34),(T['bite3'],T['gulp3'],.42),(T['crunch'],T['gulp4'],.46)):
    t=a+.36
    while t<e-.15:munch(t,g);t+=.242
for i,q in enumerate(('gulp1','gulp2','gulp3','gulp4')):gulp(T[q]+.05,(.5,.6,.85,.7)[i]);boing(T[q]+.42,.45,160-22*i,.18+.05*i)
for q,k in((T['gulp1']+.62,76),(T['gulp2']+.62,79)):put(fx,q,bell(k,.7),.12)
crowd(T['bite1']+.15,1.1,.07,300,1200);crowd(T['bite3']+.2,1.4,.1,300,1300);crowd(T['crunch']+.1,1.6,.13,300,1400)
burp(T['burp'],.55,.95);whoosh(T['burp']+.25,.5,.25,-.5)
# relief, then not
for i,k in enumerate((67,71,74)):put(mus,T['empty']+.35+i*.12,bell(k,.7),.1)
strings([40,46],T['crunch']-T['eye'],.05,T['eye'],.5,.05)
heart(T['eye']+.35,.6);heart(T['turn']+.02,.8)
crack(T['crunch'],.9);chomp(T['crunch'],1.0);put(fx,T['crunch'],BOOM,.8);creak(T['crunch']+.1,.28,.4);clank(T['bonk'],.9);boing(T['bonk'],.6,240,.3)
for i in range(6):put(fx,T['bonk']+.25+i*.2,bell(91+(i%3)*3,.25),.035)
# you
heart(T['you']+.2,.8);put(fx,T['you']+.35,bell(95,.6),.12);strings([38,44,50],T['shut']-T['you'],.06,T['you'],.7,.03);whoosh(T['come']+.45,.7,.4)
chomp(T['shut'],1.2);put(fx,T['shut'],BOOM,1.0)
for i,k in enumerate((60,64,67,72)):put(mus,T['shut']+.35+i*.11,pluck(k,.6),.24)
put(mus,T['shut']+.8,bell(84,1.0),.14)
x=mus*.85+fx;x=np.tanh(x*1.15);x[-int(.12*R):]*=np.linspace(1,0,int(.12*R))[:,None];x*=.85/np.abs(x).max()
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close();print('audio ok')
