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

def boing(at,g):q=U(.5);put(fx,at,np.sin(tau*np.cumsum(180+90*np.sin(tau*11*q)*np.exp(-q*5))/R)*np.exp(-q*6),g)
def bone(at,g=.4):
    for j in range(5):put(fx,at+j*.028,nm(bp(nz(.05),900,5000))*np.exp(-U(.05)*110),g*(1-.12*j))
# ---- the film. bed = the band, which never leaves; fx = what you see
T=m['T'];X=lambda k:T[k]
B=.4615/2                                 # half a beat at 130
def env(q,d,a=.012,r_=.05):return np.minimum(1,q/a)*np.clip((d-q)/r_,0,1)
def clar(a,k,d,g,p=.15):                  # clarinet: the tune
    q=U(d);f=hz(k)*(1+.006*np.sin(tau*5.4*q)*np.clip((q-.12)/.1,0,1))*(1-.03*np.exp(-q*40));ph=tau*np.cumsum(f)/R
    put(mus,a,sum(np.sin(h*ph)*w for h,w in((1,1),(2,.12),(3,.55),(4,.08),(5,.3),(7,.14)))*env(q,d)*(.75+.25*np.exp(-q*6)),g,p)
def tuba(a,k,d=.26,g=.3):
    q=U(d);ph=tau*hz(k)*q;put(mus,a,np.tanh(1.3*sum(np.sin(h*ph)/h**1.1 for h in range(1,7)))*env(q,d,.015,.08)*np.exp(-q*4),g)
def chop(a,ks,g=.07,d=.1):                # accordion offbeats
    q=U(d)
    for i,k in enumerate(ks):
        for s_,p in((-.004,-.45),(.004,.45)):put(mus,a,bp(np.sign(np.sin(tau*hz(k)*(1+s_)*q)),250,3500)*env(q,d,.006,.04),g,p)
def brass(a,ks,d,g):
    q=U(d)
    for i,k in enumerate(ks):
        ph=tau*hz(k)*q*(1+.002*(i%2));put(mus,a,sum(np.sin(h*ph)/h*np.minimum(1,q*60/h) for h in range(1,12))*env(q,d,.015,.06),g,(-.35,.3,0,.45)[i%4])
def xyl(a,k,g,p=0):q=U(.3);f=hz(k);put(mus,a,(np.sin(tau*f*q)*np.exp(-q*13)+.5*np.sin(tau*f*3.93*q)*np.exp(-q*32))*np.minimum(1,q/.001),g,p)
def hat(a,g=.06):put(mus,a,TICK,g,.3)
def brush(a,g=.1):q=U(.13);put(mus,a,nm(bp(nz(.13),1500,8000))*np.exp(-q*30),g,-.2)
def kick(a,g=.35):put(mus,a,KICK,g)
CH={'C':(36,43,(60,64,67)),'A':(33,40,(60,64,69)),'D':(38,45,(62,65,69)),'G':(31,38,(59,62,65)),'F':(29,36,(60,65,69)),'c':(36,43,(60,63,67)),'g':(31,38,(59,62,67)),'f':(29,36,(60,65,68))}
def band(at,bars,mel,end,tune=clar,g=.2,full=0): # bars: a letter each (4 half-beats = half a bar of 4)
    for i,c_ in enumerate(bars):
        lo,hi,tr=CH[c_];t0=at+i*4*B
        for h in range(4):
            a_=t0+h*B
            if a_>=end-.03:return
            if h%2==0:tuba(a_,lo if h==0 else hi);kick(a_,.42 if full else .16)
            else:chop(a_,tr,.055 if full else .045);brush(a_,.24 if full else .11)
            hat(a_,.1 if full else .05);hat(a_+B/2,.05)
            for z,k in enumerate(mel[i*4+h] if isinstance(mel[i*4+h],tuple) else (mel[i*4+h],)):
                if k and a_+z*B/2<end-.05:tune(a_+z*B/2,k,B*(.9 if not isinstance(mel[i*4+h],tuple) else .45),g)
# 1. an old man's tiptoe
A_=[72,0,(76,77),79, 0,76,0,72, (74,75),76,74,0, 71,0,67,0, 72,0,(76,77),79, 0,81,0,79, (77,76),74,71,74, 72,0,0,67]
band(0,'CCDGCAGC',A_,X('line'))
# 2. nearer and nearer: everything holds its breath
l0,l1=X('line'),X('stop');q=U(l1-l0);roll=nm(bp(nz(l1-l0),900,6000))[:len(q)]*(.55+.45*np.sin(tau*17*q))*(q/(l1-l0))**1.3;put(mus,l0,roll,.24)
for k,p in((55,-.3),(56,.3),(67,0)):
    x=sum(np.sin(h*tau*hz(k)*(1+.05*q/(l1-l0))*q)/h for h in range(1,8))*(.6+.4*np.sin(tau*12*q))*(q/(l1-l0));put(mus,l0,x,.085,p)
z=l0;s_=.42
while z<l1-.12:tuba(z,31,.16,.42);kick(z,.35);z+=s_;s_*=.87
put(fx,X('stop'),np.sin(tau*(300*U(.12)-900*U(.12)**2))*np.exp(-U(.12)*25),.4)
for o in(.18,.42):xyl(X('stop')+o,55-int(o*10),.3)
for j in range(5):put(fx,X('face')+j*.11,TICK,.35)
# 3. one small violin for him
def vio(a,k,d,g):
    q=U(d);f=hz(k)*(1+.009*np.sin(tau*5.8*q)*np.clip(q/.15,0,1))*(1-.05*np.exp(-q*14));ph=tau*np.cumsum(f)/R;x=bp(sum(np.sin(h*ph)/h**.9 for h in range(1,16)),350,5200);put(mus,a,x*env(q,d,.05,.08),g,.1)
z=X('jaw')
for k,d in((79,.36),(77,.2),(75,.36),(74,.2),(72,.42)):vio(z,k,d+.05,.22);z+=d
strings((48,55,60,63),X('idea')-X('jaw')+.1,.05,X('jaw'),.1,.2)
# 4. the kind idea, the big breath
for j,k in enumerate((72,79,84)):put(mus,X('idea')+j*.06,bell(k,1.2),.2)
i0,i1=X('inh'),X('fly')-.2;n_=9
for j in range(n_):
    a_=i0+(i1-i0)*j/n_;brass(a_,(55+j,59+j),.13,.045+.006*j);tuba(a_,43+j,.12,.25);brush(a_,.08+.02*j)
q=U(i1-i0);put(fx,i0,nm(bp(nz(i1-i0),500,2600))[:len(q)]*np.sin(np.pi*q/(i1-i0)/2)**2,.3);slide(i0+.2,i1-i0-.25,280,1150,.09)
q=U(.55);put(fx,i1,nm(bp(nz(.55),300,4200))*np.minimum(1,q/.02)*np.exp(-q*5),.75)
pop(X('fly'),76,.7);slide(X('arc'),1.05,1500,420,.13)
for j,k in enumerate((96,93,91,88,86,84,81,79,76)):xyl(X('arc')+j*.115,k,.17,.4-.09*j)
# 5. teeth on tour: a gallop
n_h=5;dt=(X('bite')-X('land'))/n_h
for j in range(n_h):
    a_=X('land')+j*dt;pop(a_,64+2*j,.25);tuba(a_,(36,43,38,45,47)[j],.13,.42);kick(a_,.3)
    for z,k in enumerate(((72,76,79),(74,77,81),(76,79,83),(77,81,84),(79,83,86))[j]):xyl(a_+z*dt/3,k,.27)
    for q_ in(dt*.33,dt*.66):put(fx,a_+q_,nm(bp(nz(.03),1800,7000))*np.exp(-U(.03)*130),.45);brush(a_+q_,.1)
crack(X('bite'),.6);whoosh(X('in')+.05,.3,.3);put(fx,X('in')+.12,nm(bp(nz(.35),2500,8000))*np.exp(-U(.35)*12),.25)
for j in range(10):brush(X('board')+j*.025,.06+.02*j)
# 6. one thousand! the whole band
F0=X('flip');crack(F0,.4);put(fx,F0,BOOM,.4);cheer(F0,X('name')-F0+.1,.42)
P_=[84,0,(84,86),88, 0,84,0,79, 81,(81,83),84,86, 83,79,83,86, 88,0,84,88, 91,0,88,0]
band(F0,'CCFGCC',P_,X('name')-.02,lambda a,k,d,g:(brass(a,(k-12,k-8 if k%12 in(0,5,7) else k-9,k),d,.075),xyl(a,k,.12)),.2,1)
whoosh(X('siu')+.1,.5,.25);put(fx,X('siul'),BOOM,.6);thump(X('siul'),.7);brass(X('siul'),(48,55,60,64),.3,.08)
# 7. the small print: the record stops
q=U(.38);f=900*np.exp(-q*5)+300*np.sin(tau*9*q);put(fx,X('name')-.04,bp(np.sign(np.sin(tau*np.cumsum(f)/R))+.8*rg.standard_normal(len(q)),400,5000)*env(q,.38,.005,.1),.32)
for j,(k,d) in enumerate(((58,.24),(57,.24),(56,.24),(55,.75))):
    q=U(d);f=hz(k)*(1+.025*np.sin(tau*6*q)*(d>.4));ph=tau*np.cumsum(f)/R;put(mus,X('name')+.42+j*.24,bp(sum(np.sin(h*ph)/h for h in range(1,12)),200,1700)*env(q,d,.02,.05),.36);tuba(X('name')+.42+j*.24,k-24,d,.25)
pop(X('down')+.12,48,.3)
# 8. the stare
for j in range(3):xyl(X('duo')+.02+j*.2,60,.2);hat(X('duo')+.12+j*.2,.1)
bone(X('crack'),.95);slide(X('crack')+.05,.5,900,250,.10);boing(X('crack')+.05,.28)
for j,(k,d) in enumerate(((67,.1),(68,.1),(67,.1),(64,.22),(0,.1),(60,.22))):
    if k:clar(X('grin')+.02+j*.12,k+12,d,.22)
tuba(X('grin')+.02,36);tuba(X('grin')+.5,31);chop(X('grin')+.26,(60,64,67),.05)
# 9. the tiptoe again, landing on the bar line where the film starts over
E0=D-6*B;band(E0,'GC',[67,69,71,74,72,0],D,g=.2)
slide(X('drop')-.1,.45,1300,500,.07);bounce(X('drop')+.4,.5);pop(X('pick')+.18,60,.25)
# what he does at the start
u=U(D);put(fx,0,nm(bp(nz(D),300,1400)),.02)
creak(X('creak'),1.0,.10);thump(X('kick'),.7);bone(X('back'),.7);boing(X('back')+.05,.2)
print('second: band / effects, dB');rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for s_ in range(int(D)+1):print(s_,'%.0f / %.0f'%(rms(mus[s_*R:(s_+1)*R]),rms(fx[s_*R:(s_+1)*R])),end='   ')
print()
u=U(.4);out=np.zeros((n,2));N=n+len(u)
for ch in(0,1):
    ir=bp(rg.standard_normal(len(u))*np.exp(-u*12),200,5000);ir/=np.sqrt((ir**2).sum());w_=np.fft.irfft(np.fft.rfft(fx[:,ch]+mus[:,ch],N)*np.fft.rfft(ir,N),N)[:n];out[:,ch]=mus[:,ch]+fx[:,ch]+.18*w_
a=np.tanh(out*1.25);f=int(.05*R);a[-f:]*=np.linspace(1,0,f)[:,None];a=a/np.abs(a).max()*.84
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
