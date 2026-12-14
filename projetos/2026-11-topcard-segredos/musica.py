import numpy as np, wave, sys
sr=44100; T=float(sys.argv[1]) if len(sys.argv)>1 else 110
n=int(sr*T); t=np.arange(n)/sr
def note(m): return 440*2**((m-69)/12)
# I - V - vi - IV, 8 s per chord, in C major, loops
chords=[[48,55,60,64,67],[43,50,59,62,67],[45,52,60,64,69],[41,48,57,60,65]]
out=np.zeros(n)
seg=8.0
for k in range(int(T//seg)+1):
    ch=chords[k%4]; a=int(k*seg*sr); b=min(n,int((k+1)*seg*sr+sr*1.5))
    if a>=n: break
    tt=np.arange(b-a)/sr
    env=np.minimum(1,tt/1.5)*np.minimum(1,(len(tt)/sr-tt)/1.5)
    pad=np.zeros(b-a)
    for m in ch:
        f=note(m)
        for det in(-0.15,0,0.15):
            pad+=np.sin(2*np.pi*(f+det)*tt)*0.5+np.sin(2*np.pi*(f*2+det)*tt)*0.12
    out[a:b]+=pad*env*0.05
    # soft arpeggio (bell-like) every 0.5s
    for j in range(int(seg/0.5)):
        s=int((k*seg+j*0.5)*sr)
        if s>=n: break
        m=ch[(j%4)+1]+12
        d=int(sr*1.4); e=min(n,s+d); x=np.arange(e-s)/sr
        bell=(np.sin(2*np.pi*note(m)*x)+0.3*np.sin(2*np.pi*note(m)*2.01*x))*np.exp(-x*3.2)
        out[s:e]+=bell*0.05
# crescendo: from 0.45 to 1.0 over the video, final swell
grow=0.45+0.55*(t/T)**1.3
out*=grow
out*=np.minimum(1,t/2)*np.minimum(1,(T-t)/3)
out/=np.abs(out).max()/0.8
st=np.stack([out,np.roll(out,int(sr*0.012))],1)
w=wave.open('segredos/assets/musica.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((st*32767).astype('<i2').tobytes()); w.close(); print('ok')
