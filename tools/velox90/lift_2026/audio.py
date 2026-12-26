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

T=m['T'];S=m['stops'];cr=T['ding']
hsh_=lambda i:(np.sin(i*12.9898)*43758.5)%1
def ding(at,g=.2,ks=(88,84)):
    for i,k in enumerate(ks):put(fx,at+i*.22,bell(k,1.5),g)
def door(at,g=.16):
    u=U(.42);put(fx,at,nm(bp(nz(.42),250,1600))*np.sin(np.pi*u/.42),g,-.2);put(fx,at+.38,np.sin(tau*70*U(.15))*np.exp(-U(.15)*30),g*2)
def ride(a,b,g=.13):                     # motor hum, rises and settles
    u=U(b-a);e=np.sin(np.pi*np.clip(u/(b-a),0,1))**.6;f=55+45*e;put(fx,a,(np.sin(tau*np.cumsum(f)/R)+.5*np.sin(2*tau*np.cumsum(f)/R)+.25*np.sin(3*tau*np.cumsum(f)/R))*e,g);put(fx,a,nm(bp(nz(b-a),200,900))[:len(u)]*e,g*.9)
def steps(at,n,p):
    for i in range(n):u=U(.07);put(fx,at+i*.24,(np.sin(tau*130*u)+nm(bp(nz(.07),400,2500))*.5)*np.exp(-u*55),.3*(1-i/(n+2)),p)
def piano(at,ks,d,g):
    for k in ks:
        u=U(d);f=hz(k);put(mus,at,sum(np.sin(tau*f*h*(1+.0004*h*h)*u)/h**1.7*np.exp(-u*(1.3+.9*h)) for h in range(1,7))*np.minimum(1,u/.004),g,(k-66)/40)
# music: a warm slow piano tune, thinner after every goodbye, silent in the dark, full at the end
CH=[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]];MEL=[76,72,69,72,77,76,72,69,79,76,72,67,74,71,67,71]
B=60/92;q=0;s=0.
while s<T['dark']-.3:
    bar=q//4;c=CH[bar%4];lv=sum(s>x['t']+x['h'] for x in S)   # how many have gone
    if q%4==0:piano(s,[c[0]-(12 if c[0]>44 else 0),c[0]],2.6,.2);
    if lv<3 or q%2==0:piano(s,[MEL[q%16]],1.6,.19)
    if lv<2:piano(s+B/2,[c[1+(q%3)]],1.0,.09)
    if lv<1:put(mus,s,KICK,.28) if q%2==0 else None;put(mus,s+B/2,TICK,.07)
    if q%4==0 and lv<4:strings(c[1:],B*4+.2,.022+.004*lv,s,.4,.5)
    q+=1;s+=B
door(.05)
a=T['go']
for i,x in enumerate(S):
    ride(a,x['t']);ding(x['t']-.05);door(x['t']+.02);steps(x['t']+.3,3,0);steps(x['t']+(1.9 if i==3 else 1.4),4,(-1)**(i+1)*.6);door(x['t']+x['h']-.35);a=x['t']+x['h']
for i in range(14):                      # lamp failing
    if hsh_(i)>.4:u=U(.05);put(fx,T['dark']-.6+i*.05,nm(bp(nz(.05),2000,9000))*np.exp(-u*60),.16)
put(fx,T['dark'],BOOM,.35);ride(a,T['ding'],.1)
u=U(T['ding']-T['dark']);put(fx,T['dark'],np.sin(tau*100*u)*.5*np.minimum(1,u/.3)+0*u,.03)
for i in range(3):heart(T['dark']+.55+i*.75,.9)
piano(T['dark']+.7,[69],2.,.14);piano(T['dark']+1.75,[64],2.,.12)
ding(T['ding'],.26);door(T['ding']+.02);put(fx,T['ding']+.1,BOOM,.45);pop(T['ding']+.3,79,.2)
r=T['reveal']+.35
for i,c in enumerate(([53,60,65,69],[55,62,67,71],[57,64,69,72],[53,60,65,69],[55,62,67,71],[60,64,67,72])):
    x=r+i*B*1.5
    if x<D-.3:d=min(B*1.5+.35,D-x);strings(c,d,.06,x,.08,.3);piano(x,[c[0]-12,c[0]],2.,.2);piano(x,[c[3]+12],1.6,.16);piano(x+B*.75,[c[2]+12],1.4,.13);put(mus,x,KICK,.4);bell_=bell(c[3]+12,1.5);put(mus,x,bell_,.05)
put(fx,T['nod']+.3,KICK,.5);u=U(.08);put(fx,T['nod']+.3,nm(bp(nz(.08),900,5000))*np.exp(-u*50),.25)
door(T['shut']);ride(T['shut']+.5,D+.6,.13)
for c in m['caps']:
    if c>.1:pop(c,76,.12)
a=np.tanh((mus*.95+fx)*1.2);f=int(.006*R);a[-f:]*=np.linspace(1,0,f)[:,None];a[:f//3]*=np.linspace(0,1,f//3)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
