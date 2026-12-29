# all the voices behind each other in one file, and a list of where everything starts
import sys, glob, os, json, wave, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import cut, rd
d, mp3, idx = sys.argv[1:4]; SR = 24000; out = [np.zeros(2400)]; at = 2400; ix = {}
def put(s, dur=None):
    global at
    n = len(s); f = min(int(SR * .012), n // 4); s = s.copy(); s[:f // 2] *= np.linspace(0, 1, f // 2); s[-f * 2:] *= np.linspace(1, 0, f * 2) ** 1.5
    r = np.sqrt((s ** 2).mean()); s = np.clip(s * .16 / max(r, 1e-4), -.95, .95)
    here = [round(at / SR, 3), round(n / SR, 3)]; out.extend([s, np.zeros(1200)]); at += n + 1200; return here
for f in sorted(glob.glob(d + '/*-a.wav')):
    k = os.path.basename(f)[:-6]; g = []
    for x in 'ab':
        s, sr = rd(d + f'/{k}-{x}.wav'); g += [s[a:b] for a, b in cut(s, sr) if .095 <= (b - a) / sr]
    # eight that differ in length, so it does not tick like a clock
    g = sorted(g, key=len); g = [g[int(i)] for i in np.linspace(0, len(g) - 1, min(8, len(g)))]
    e = {'syl': [put(s) for s in g]}
    for n in ('happy', 'cross', 'huh'):
        p = d + f'/{k}-{n}.wav'
        if os.path.exists(p):
            s, sr = rd(p); lo = np.flatnonzero(abs(s) > .03); s = s[lo[0]:lo[-1]]; e[n] = put(s[:int(sr * 1.25)])
    ix[k] = e
s = np.concatenate(out); w = wave.open('/tmp/voices.wav', 'wb') if False else wave.open(mp3 + '.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s * 32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3 + '.wav', '-ac', '1', '-b:a', '40k', mp3], check=True)
json.dump(ix, open(idx, 'w'), separators=(',', ':')); print(len(s) / SR, os.path.getsize(mp3), len(ix))
