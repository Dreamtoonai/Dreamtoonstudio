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
Q=m['tries'];MW,YW=m['MW'],m['YW']
# carnival tune, stops at every big moment
def tune(a,b,bpm,key,g):
    B=60/bpm/2;mel=[72,76,79,76,77,76,74,71,72,76,79,84,83,79,76,None];bs=[48,55,48,55,53,55,43,55];q=0
    while a+q*B<b-.03:
        s=a+q*B;k=mel[q%16]
        if k:put(mus,s,pluck(k+key,.35),.15*g,.25)
        put(mus,s,pluck(bs[(q//2)%8]+key+(0 if q%2==0 else 12),.4),(.34 if q%2==0 else .14)*g,-.15);put(mus,s,TICK,.09*g,.4*(-1)**q)
        if q%4==0:put(mus,s,KICK,.42*g)
        if q%4==2:u=U(.12);put(mus,s,nm(bp(nz(.12),900,7000))*np.exp(-u*35),.16*g)
        q+=1
last=Q[14]
tune(1.98,4.6,150,0,1);tune(5.98,8.7,150,2,1);tune(9.8,12.1,150,4,1);tune(17.55,19.1,150,5,1);tune(21.3,D,150,0,1)
for q in Q:
    s,d,h=q['t'],q['d'],q['h'];big=q['r']!='miss'
    if s>D-2:s0=s
    blip(max(0,s),[84],.05,.1) if s>=0 else None
    for a,b,f,e in((0,.26,170,120),(.4,.62 if big else .8,120,200),(.62,q['s'],210,210)) if big else((0,.26,190,130),(.42,.8,130,210)):
        x,y=s+a*d,s+b*d
        if b-a>.03 and y>.05 and x<D-.06:x=max(0,x);servo(x,min(y,D)-x,f,e,.07)
    if s+.3*d>0:clank(s+.3*d,.35)
    if q['r']=='miss':blip(s+d*.6,[52,47],.06,.1)
    if q['r']=='slip' and h<D-.6:slide(h,.5,1500,300,.12);whoosh(h+.25,.4,.25);put(fx,h+.52,BOOM,.75);clank(h+.53,.6);crowd(h+.05,.9,.16)
strings([60,64,67],.8,.03,0,.3,.1)
sad(4.93);sad(8.98)
# last chance: quiet, heartbeat, rising strings
for i in range(5):
    if 13.0+i*.55<MW-.1:heart(13.0+i*.55,1)
strings([57,60,64],MW-13.1,.03,13.1,1.6,.06);strings([69,72],MW-14.1,.022,14.1,1.2,.05);strings([76],MW-14.9,.02,14.9,.6,.05)
def win(at,k,g=1):
    put(fx,at,BOOM,.8*g);clank(at+.25,.5)
    for i,n_ in enumerate((60,64,67,72,76,79,84,88)):put(mus,at+i*.075,bell(n_+k,1.3),.13*g,.35*(-1)**i)
    for i,(c,d) in enumerate((([48,60,64,67],.42),([53,60,65,69],.42),([55,62,67,71],.42),([48,64,67,72],.7))):
        if g==1 or i>1:strings([x+k for x in c],d+.06,.075*g,at+(i if g==1 else i-2)*.36+.05,.03,.1);put(mus,at+(i if g==1 else i-2)*.36+.05,KICK,.5)
    crowd(at+.05,1.7,.3*g,400,2600)
    for i in range(10):blip(at+.1+i*.11,[84+k+(i%3)*4],.05,.045)
win(MW,0);win(YW,5,.9)
for i in range(3):heart(YW-1.15+i*.38,.7)
for c in m['caps']:
    if c>.1:pop(c,76,.13)
a=np.tanh((mus*.9+fx)*1.15);f=int(.006*R);a[-f:]*=np.linspace(1,0,f)[:,None];a[:f//3]*=np.linspace(0,1,f//3)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
