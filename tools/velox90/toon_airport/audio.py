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

T=m['T'];A=m['A'];O=m['O']
def boing(at,d,a,g):
    u=U(d);f=a*(1+.5*np.exp(-u*4)*np.sin(tau*9*u));put(fx,at,np.sin(tau*np.cumsum(f)/R)*np.exp(-u*4)*np.minimum(1,u/.005),g)
# music: tiptoe plucks, cut dead when the bag lands
q=0;s=0.;B=.21;M=[60,0,67,0,64,0,67,0,58,0,65,0,62,0,65,0]
while s<T['wind']:
    k=M[q%16]
    if k:put(mus,s,pluck(k-12,.4),.32);put(mus,s,pluck(k+(12 if q%8==4 else 0),.3),.16,.3)
    if q%2:put(mus,s,TICK,.1,-.3)
    q+=1;s+=B
for a in(1.1,O+.32):put(fx,a,bell(96,1.),.16,.3)                              # tooth gleam
for a in(O+.17,O+.87):put(fx,a,nm(bp(nz(.1),200,1500))*np.exp(-U(.1)*50),.25)   # pats on the bag
d=T['stop']-T['drag'];u=U(d);put(fx,T['drag'],nm(bp(nz(d),120,900))*(.55+.45*np.sin(tau*4.1*u))*np.minimum(1,u/.4)*np.minimum(1,(d-u)/.05),.42,-.4)
i=0
while T['drag']+i*.2417<T['stop']-.05:put(fx,T['drag']+i*.2417,np.sin(tau*(120*U(.08)))*np.exp(-U(.08)*50),.35,-.4);i+=1
put(fx,T['stop'],KICK,.6,-.3);boing(O+2.7,.45,330,.14)          # stop, then worry
u=U(.42);put(fx,T['wind'],nm(bp(np.sign(np.sin(tau*np.cumsum(90+60*u)/R)),200,1500))*u/.42,.16,-.3)   # effort
whoosh(T['toss']+.05,.3,.6,-.3);slide(T['toss'],T['hit']-T['toss'],520,1500,.16)
h=T['hit'];put(fx,h,BOOM,.95);crack(h,.55);crack(h+.09,.35);clank(h+.03,.45);clank(h+.17,.3);clank(h+.33,.2)
slide(h+.05,.3,400,1100,.13);slide(h+.35,.25,1100,350,.13)   # up and down
i=0
while i<14:blip(h+.06+i*.036,(66+i*2,),.03,.08);i+=1
for i in range(4):blip(h+.62+i*.35,(76,70),.12,.13)
put(fx,T['land'],KICK,.7,.4);boing(T['land']+.12,.8,150,.4)   # landing, jaw drop
for i in range(4):put(fx,T['tip']+i*.08,TICK,.5,.2)          # the ball wobbles
slide(T['hop'],T['snap']-T['hop'],700,1500,.12)
put(fx,T['snap'],KICK,.8,.3);put(fx,T['snap'],nm(bp(nz(.09),900,5000))*np.exp(-U(.09)*60),.5,.3)   # mouth shuts
u=U(.4);put(fx,T['gulp'],np.sin(tau*np.cumsum(260-150*np.sin(np.pi*u/.4))/R)*np.sin(np.pi*u/.4)**.6,.45,.3);pop(T['gulp']+.42,52,.45)
for i,k in enumerate((72,71)):pop(T['gulp']+.62+i*.1,k,.12)
put(mus,T['shrug'],pluck(67,.4),.35);put(mus,T['shrug']+.17,pluck(67,.4),.35);put(mus,T['shrug']+.55,pluck(60,.7),.5);put(mus,T['shrug']+.55,pluck(48,.8),.6)
# Yamal: small bag, small ding, big shadow
put(fx,A['plop'],np.sin(tau*(150*U(.12)))*np.exp(-U(.12)*28),.6);pop(A['plop']+.02,55,.2)
for i,k in enumerate((79,84)):blip(A['ok']+i*.09,(k,),.09,.12)
slide(A['shade']+.1,A['slam']-A['shade']-.14,1700,420,.17)       # something is falling
a=A['slam'];put(fx,a,BOOM,.8);crack(a,.35);clank(a+.03,.45);clank(a+.2,.25);slide(a+.03,.55,350,2300,.17)
for i in range(3):blip(a+.14+i*.3,(67,),.14,.12)
for i in range(4):put(fx,A['cr']+.1+i*.21,np.sin(tau*(95*U(.1)))*np.exp(-U(.1)*38),.5,.5-i*.12)
put(fx,O-.05,nm(bp(nz(.1),200,1500))*np.exp(-U(.1)*50),.35)
# Kane: a music box that has no idea
for i,k in enumerate((72,76,79,76,77,81,79,None,76,79,84)):
    if k:put(mus,A['kane']+i*.27,bell(k,.9),.16,.2);put(mus,A['kane']+i*.27,pluck(k-12,.4),.14)
for i in range(6):put(fx,A['kane']+.08+i*.19,np.sin(tau*(170*U(.06)))*np.exp(-U(.06)*60),.22,.5-i*.08)
u=U(.12);put(fx,A['kiss']+.32,nm(bp(nz(.12),1800,6000))*np.sin(np.pi*u/.12)**3,.3);pop(A['kiss']+.42,76,.2)
slide(A['toss'],A['tink']-A['toss']-.02,600,1300,.12)
put(fx,A['tink'],bell(91,1.2),.26,.1)                        # tink. nothing happens.
d=A['fall']-A['tink']-.3;creak(A['tink']+.3,d,.3)
f=A['fall'];crack(f-.14,.5);crack(f-.04,.6);put(fx,f,BOOM,1.);put(fx,f,nm(bp(nz(1.1),60,900))*np.exp(-U(1.1)*3.2),.6)
for i in range(5):clank(f+.06+i*.11,.32-.04*i)
for q in(-.05,.18):pop(f+.36+q,74,.1)                         # two blinks in mid air
slide(A['drop2'],.75,1700,240,.2);put(fx,A['drop2']+.95,BOOM,.4)
slide(A['back'],A['catch']-A['back'],500,1200,.12);pop(A['catch'],67,.4)
for i,ks in enumerate(((60,64,67),(65,69,72),(60,67,76))):
    for k in ks:put(mus,A['catch']+.1+i*.5,pluck(k,1.),.24)
    put(mus,A['catch']+.1+i*.5,bell(ks[2]+12,1.4),.14,.2)
x=mus*.8+fx;x=np.tanh(x*1.15);x[-int(.15*R):]*=np.linspace(1,0,int(.15*R))[:,None];x*=.85/np.abs(x).max()
w=wave.open('out/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close();print('audio ok')
