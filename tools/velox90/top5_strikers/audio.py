# Synthesises crowd, music pulse, kicks and slow-motion sounds from out/meta.json
import numpy as np,wave,json
m=json.load(open('out/meta.json'));R=44100;D=m['total'];n=int(R*D);t=np.arange(n)/R;rg=np.random.default_rng(9)
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F*np.exp(-((np.log(np.maximum(f,1)/np.sqrt(lo*hi)))/(np.log(hi/lo)/1.6))**2),len(x))
nm=lambda x:x/np.abs(x).max();N=lambda:rg.standard_normal(n)
low=nm(band(N(),180,850));hi=nm(band(N(),600,2400));env=np.full(n,.26);roar=np.zeros(n)
for i,s in enumerate(m['sc']):
    g=s['goal'];k=.75+.08*i;env+=np.interp(t,[s['t0'],g-.05,g+.05,g+1.0,g+1.4],[0,.3,.6,.25,0],left=0,right=0);roar+=k*np.interp(t,[g-.7,g-.05,g+.1,g+.8,g+1.4],[0,.18,1,.6,0],left=0,right=0)
T0=m['end'];roar+=np.interp(t,[T0-.2,T0+.2,D-.4,D],[0,.7,.5,.25],left=0)
a=low*env*.6+hi*np.minimum(roar,1)*.6
def add(at,x):
    i=max(0,int(at*R));x=x[:max(0,n-i)];a[i:i+len(x)]+=x
def kick(g):
    u=np.arange(int(.22*R))/R;return g*(np.sin(2*np.pi*(70*u+60*(1-np.exp(-u*35))/17.5))*np.exp(-u*22)+.35*rg.standard_normal(len(u))*np.exp(-u*160))
def whoosh(at,d,g):
    u=np.arange(int(d*R))/R;add(at,g*nm(rg.standard_normal(len(u)))*np.sin(np.pi*u/d)**2)
b=60/140 # original 140 bpm pulse, bass climbs with every rank
root=lambda x:[55,55,58.27,61.74,65.41,73.42][0 if x<m['intro'] else min(5,1+sum(x>=s['t0'] for s in m['sc'][1:]))]
for k in range(int((D-.2)/b)):
    u=np.arange(int(.16*R))/R;add(k*b,.24*np.sin(2*np.pi*(48*u+4*(1-np.exp(-u*40))))*np.exp(-u*18))
    u=np.arange(int(.05*R))/R;add((k+.5)*b,.06*rg.standard_normal(len(u))*np.exp(-u*90))
    if k%2:
        u=np.arange(int(.12*R))/R;add(k*b,.09*rg.standard_normal(len(u))*np.exp(-u*30))
    u=np.arange(int(b*.9*R))/R;add(k*b,.08*np.tanh(3*np.sin(2*np.pi*root(k*b)*u))*np.exp(-u*3))
for q in(.25,.6,.95):add(q,kick(.35))
add(1.2,kick(1.0));whoosh(1.2,.5,.4)
for i,s in enumerate(m['sc']):
    whoosh(s['t0']-.12,.24,.26)
    for j,q in enumerate(s['kicks']):add(q,kick(1.0 if j==len(s['kicks'])-1 else .35))
    add(s['goal'],kick(.55))
    u=np.arange(int(.4*R))/R
    for f in(1,1.5):add(s['t0']+.3,.1*np.sin(2*np.pi*523.25*2**([0,2,4,5,7][i]/12)*f*u)*np.exp(-u*8))   # rank reveal
    for o in(.65,1.4):u2=np.arange(int(.07*R))/R;add(s['t0']+o,.13*np.sin(2*np.pi*1300*u2)*np.exp(-u2*50))
s=m['sc'][4];
for k in range(14):add(s['t0']-.55+k*.06,kick(.1+.015*k))
# slow-motion: heartbeat + riser into every strike, net swish, short stadium echo
for s in m['sc']:
    h=s['hit'];a*=1-.45*np.exp(-((t-(h-.3))/.28)**2)
    for q in(h-.62,h-.46,h-.2,h-.06):
        u=np.arange(int(.14*R))/R;add(q,.38*np.sin(2*np.pi*52*u)*np.exp(-u*24))
    u=np.arange(int(.6*R))/R;add(h-.6,.12*np.sin(2*np.pi*(180*u+420*u*u))*(u/.6)**2)
    whoosh(h,.42,.3)
    u=np.arange(int(.3*R))/R;x=rg.standard_normal(len(u));add(s['goal'],.13*(x-np.roll(x,1))*np.exp(-u*14))
def wh(d):
    u=np.arange(int(d*R))/R;return .15*np.sin(2*np.pi*2900*u+9*np.sin(2*np.pi*32*u))*np.minimum(1,np.minimum(u/.02,(d-u)/.05))
add(.02,wh(.25))
e=np.zeros(n)
for d,g in((.09,.16),(.17,.1),(.29,.06)):
    z=int(d*R);e[z:]+=g*a[:-z]
a=np.tanh((a+e)*1.15);a=a/np.abs(a).max()*.89
w=wave.open('out/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
