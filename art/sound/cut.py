# finds the syllables in a breath: energy peaks with valleys between them
import numpy as np, wave, glob, os, sys, json
d=sys.argv[1]; o={}
def rd(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768, w.getframerate()
def cut(s,sr):
    h=int(sr*.005); e=np.array([np.sqrt((s[i:i+h*3]**2).mean()) for i in range(0,len(s)-h*3,h)]); k=np.hanning(9);k/=k.sum(); e=np.convolve(e,k,'same')
    pk=[i for i in range(2,len(e)-2) if e[i]==e[max(0,i-9):i+10].max() and e[i]>.13*e.max()]
    r=[]
    for j,p in enumerate(pk):
        a=(pk[j-1]+int(np.argmin(e[pk[j-1]:p]))) if j else max(0,p-24); b=(p+int(np.argmin(e[p:pk[j+1]]))) if j<len(pk)-1 else min(len(e),p+40)
        while a<p and e[a]<.06*e.max(): a+=1
        while b>p and e[b-1]<.06*e.max(): b-=1
        if b-a>=12: r.append((a*h,min(b*h,a*h+int(sr*.24))))
    return r
if __name__=='__main__':
    for f in sorted(glob.glob(d+'/*-[ab].wav')):
        s,sr=rd(f); o.setdefault(os.path.basename(f)[:-6],[]).extend(round((b-a)/sr,2) for a,b in cut(s,sr))
    for k,v in o.items(): print(k,len(v),v)
