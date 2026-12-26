import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; BPM=104; beat=60/BPM; DUR=18.6
N=int(SR*(DUR+0.5)); L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)
def midi(m): return 440*2**((m-69)/12)
def add(sig,t,pan=0.0,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if i>=N: return
    s=sig[:j-i]*g
    L[i:j]+=s*np.sqrt((1-pan)/2); R[i:j]+=s*np.sqrt((1+pan)/2)
def pluck(f,dur=0.9,bright=0.5):
    n=int(SR*dur); p=int(SR/f); buf=rng.uniform(-1,1,p); out=np.zeros(n)
    for k in range(n):
        out[k]=buf[k%p]; buf[k%p]=0.5*(buf[k%p]+buf[(k+1)%p])*(0.996)
    b,a=butter(2,min(0.99,bright*8000/(SR/2))); return lfilter(b,a,out)*np.exp(-np.arange(n)/(SR*dur*0.5))
def bell(f,dur=1.2):
    t=np.arange(int(SR*dur))/SR
    return (np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+0.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10))*np.exp(-t*3.2)
def bass(f,dur):
    t=np.arange(int(SR*dur))/SR; env=np.minimum(1,t/0.01)*np.exp(-t*2.2)
    return (np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*2*f*t))*env
def kick():
    t=np.arange(int(SR*0.35))/SR; f=55+90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def hat():
    n=int(SR*0.06); x=rng.uniform(-1,1,n); b,a=butter(2,7000/(SR/2),'high'); return lfilter(b,a,x)*np.exp(-np.arange(n)/(SR*0.012))
def snap():
    n=int(SR*0.18); x=rng.uniform(-1,1,n); b,a=butter(2,[1500/(SR/2),6000/(SR/2)],'band'); t=np.arange(n)/SR
    return lfilter(b,a,x)*np.exp(-t*25)
# chords: C  G  Am F  (one bar each, 4 beats)
prog=[[60,64,67],[55,59,62,67],[57,60,64],[53,57,60,65]]
roots=[36,43,45,41]
bar=4*beat; nb=int(DUR/bar)+2
mel=[ [76,74,72,74], [74,71,67,71], [72,76,79,76], [77,76,72,69] ]
for b in range(nb):
    t0=b*bar; ch=prog[b%4]
    # arpeggio pluck 8ths
    pat=[0,1,2,1,0,2,1,2]
    for k in range(8):
        n=ch[pat[k]%len(ch)]+12
        add(pluck(midi(n),0.7,0.55),t0+k*beat/2,pan=(-0.3 if k%2 else 0.3),g=0.32)
    add(bass(midi(roots[b%4]),bar*0.95),t0,g=0.5); add(bass(midi(roots[b%4]),beat*1.5),t0+2.5*beat,g=0.3)
    for k in range(4):
        add(kick(),t0+k*beat,g=0.55 if k in(0,2) else 0.0)
        add(hat(),t0+k*beat+beat/2,pan=0.4,g=0.18); add(hat(),t0+k*beat,pan=0.4,g=0.08)
        if k in (1,3): add(snap(),t0+k*beat,g=0.25)
    if b>=1:
        for k,n in enumerate(mel[b%4]): add(bell(midi(n)),t0+k*beat,pan=-0.15,g=0.16)
x=np.stack([L,R],1)[:int(SR*DUR)]
t=np.arange(len(x))/SR
fade=np.minimum(1,t/0.3)*np.clip((DUR-t)/1.8,0,1)
x*=fade[:,None]; x/=np.max(np.abs(x))*1.12
wavfile.write('/tmp/claude-0/-home-claude-englii/260bf55a-5c23-5f48-ae57-8c22689ac0ee/scratchpad/music/englii-theme.wav',SR,(x*32767).astype(np.int16))
print('done')
