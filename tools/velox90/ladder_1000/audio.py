# All sound is synthesised here from out/meta.json -> out/audio.wav
import numpy as np,wave,json
m=json.load(open('out/meta.json'));T=m['T'];R=44100;D=m['total'];n=int(R*D);t=np.arange(n)/R;rg=np.random.default_rng(4)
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
# 0: bright, hopeful. golden bells answer the sign
strings([60,64,67,72],T['shake']+.1,.05,0,.02,.15)
for i,k in enumerate((72,76,79,84,88)):put(mus,i*.13,bell(k),.13,.3*(-1)**i)
for i in range(3):put(mus,i*.45,KICK,.5)
# shake
def shake(at,d):
    put(fx,at,BOOM,.7)
    for i in range(int(d/.085)):
        u=U(.07);put(fx,at+i*.085,nm(bp(nz(.07),300,2600))*np.exp(-u*45),.28*(1-i*.085/d),.5*(-1)**i)
    creak(at+.05,d*.9,.14)
shake(T['shake'],.95);shake(T['shake2'],.95)
slide(T['down']+.15,1.15,1500,330,.09);whoosh(T['down']+.9,1.1,.3)
put(mus,T['down']+1.28,BOOM,.5)
for k in(50,53,56):put(mus,T['down']+1.28,pluck(k,1.2),.2)
# sneaking tune while Messi climbs, then faster
def sneak(a,b,bpm,g):
    B=60/bpm/2;mel=[62,None,65,None,69,68,65,None,61,None,64,None,67,66,64,None];q=0
    while a+q*B<b-.02:
        s=a+q*B;k=mel[q%16]
        if k:put(mus,s,pluck(k),.24*g,.3);put(mus,s,pluck(k+12,.3),.08*g,-.3)
        if q%4==0:put(mus,s,pluck(38 if q%16<8 else 37,.6),.42*g)
        if q%4==2:put(mus,s,pluck(45 if q%16<8 else 43,.4),.26*g)
        put(mus,s,TICK,.09*g,.4*(-1)**q);q+=1
sneak(T['down']+1.5,T['run'],118,1)
sneak(T['run'],T['snap']-.32,196,1.05)
a=T['run']
while a<T['snap']-.35:put(mus,a,KICK,.42);a+=60/196
for i in range(14):                      # hands slapping rungs
    s=T['run']+.2+i*.215;u=U(.09)
    if s<T['snap']-.3:put(fx,s,np.sin(tau*(330+40*(i%3))*u)*np.exp(-u*50),.2,.3*(-1)**i)
# the snap, then air
creak(T['snap']-.32,.3,.2)
for i in range(3):crack(T['snap']+i*.09,.75-.12*i)
put(fx,T['snap'],BOOM,.9);slide(T['snap']+.05,.55,1250,380,.13);whoosh(T['snap']+.3,.5,.4)
wind=np.stack([nm(bp(nz(D),180,900)) for _ in(0,1)],1)*(.6+.4*np.sin(tau*.37*t+1))[:,None]
env=.035+.3*np.interp(t,[T['snap'],T['snap']+.4,T['grab'],T['grab']+1.2],[0,1,.8,0],left=0,right=0)+.2*np.interp(t,[T['down']+.3,T['down']+1,T['panic']-.05,T['panic']],[0,1,1,0],left=0,right=0)+.12*np.interp(t,[T['pass'],T['pass']+.4,D],[0,1,.3],left=0,right=0)
for i in range(5):heart(T['snap']+1.0+i*.85,1.0)
for i in range(3):creak(T['snap']+1.1+i*1.25,.5,.07)
strings([50,51],T['grab']-T['meet']+.1,.03,T['meet'],1.2,.12)
# the hand
put(fx,T['grab']+.3,KICK,.8);u=U(.1);put(fx,T['grab']+.3,nm(bp(nz(.1),900,5000))*np.exp(-u*40),.45)
h=T['grab']+.32
strings([53,60,65,69],1.2,.05,h,.12,.35);strings([55,62,67,71],T['top']-h-.95,.055,h+.95,.2,.3);strings([48,60,64,67,72],T['shake2']-T['top']+.12,.06,T['top']-.05,.1,.12)
for i,k in enumerate((65,69,72,77,67,71,74,79,72,76,79,84)):put(mus,h+i*.24,bell(k,1.1),.1,.35*(-1)**i)
for i in range(4):put(mus,T['top']+i*.3,KICK,.42)
# rocket
a,b=T['rocket']-.3,D;u=U(b-a);tt=a+u;e=np.interp(tt,[a,T['rocket']+.1,T['pass']-.4,T['pass'],T['pass']+.35,T['pass']+1.3,D],[0,.45,.6,1,.75,.1,.02]);e[tt<T['rocket']]*=.5
rm=nm(bp(nz(b-a),60,700))[:len(u)]*(.8+.2*np.sin(tau*24*u));put(fx,a,np.tanh(rm*2.2)*e,.5);put(fx,a,nm(bp(nz(b-a),1200,6000))[:len(u)]*e**2,.22)
f=np.interp(tt,[a,T['pass'],T['pass']+.4,D],[110,330,190,120]);put(fx,a,np.sin(tau*np.cumsum(f)/R)*e,.12)
B=60/150/2;rif=[45,45,57,45,55,45,52,53];q=0;s=T['rocket']+.05
while s<T['pass']-.05:
    k=rif[q%8];u=U(B*.95);x=np.tanh(3*np.sin(tau*hz(k)*u)+1.4*np.sin(2*tau*hz(k)*u))*np.exp(-u*5);put(mus,s,x,.24)
    if q%2==0:put(mus,s,KICK,.55)
    put(mus,s,TICK,.12);q+=1;s+=B
put(fx,T['pass']+.02,BOOM,1.0);whoosh(T['pass']+.15,.7,.6)
# question: three plinks that lead back to the first chord
for i,k in enumerate((67,71,74,79)):put(mus,T['pass']+.95+i*.28,pluck(k,.8),.22);put(mus,T['pass']+.95+i*.28,bell(k+12,1.),.05)
for c in m['caps']:
    if c>.1:pop(c,76,.13)
a=mus*.9+fx+wind*env[:,None];a=np.tanh(a*1.15)
f=int(.006*R);a[-f*8:]*=np.linspace(1,0,f*8)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
