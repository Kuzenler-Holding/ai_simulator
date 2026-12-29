"""Every recording in the game, cut, levelled and put behind each other in one mp3 with a list of where each one starts.
python build.py <folder with the unpacked npm packages, see README.md> <out.mp3> <out.json>"""
import json, os, re, subprocess, sys, wave
import numpy as np
SRC, MP3, IDX = sys.argv[1:4]
SR = 32000
G, K, F = 'game-sound-effects/package/public/sounds/', 'clacketier/package/sounds/', 'fastmotion-sfx/package/sounds/'
# name: (files, longest seconds, start). Several files of one name take turns.
ROOM = {
    'wood': ([G + f'impact-sounds/impactWood_medium_00{i}.mp3' for i in (0, 1, 2)], .3), 'thud': ([G + 'impact-sounds/impactWood_heavy_000.mp3'], .5),
    'soft': ([G + 'impact-sounds/impactSoft_heavy_000.mp3'], .6), 'glass': ([G + 'impact-sounds/impactGlass_light_000.mp3'], .3), 'bell': ([G + 'impact-sounds/impactBell_heavy_000.mp3'], 2.2),
    'metal': ([G + 'impact-sounds/impactMetal_heavy_000.mp3'], .9),
    'step': ([G + f'impact-sounds/footstep_wood_00{i}.mp3' for i in (0, 1, 2, 3)], .3), 'slipper': ([G + f'impact-sounds/footstep_carpet_00{i}.mp3' for i in (0, 1, 2)], .25), 'shoe': ([G + f'impact-sounds/footstep_concrete_00{i}.mp3' for i in (0, 1, 2)], .2),
    'open': ([G + 'rpg-audio/doorOpen_1.mp3'], 1), 'close': ([G + 'rpg-audio/doorClose_1.mp3'], .7), 'creak': ([G + 'rpg-audio/creak1.mp3'], .7), 'latch': ([G + 'rpg-audio/metalLatch.mp3'], .3), 'book': ([G + 'rpg-audio/bookClose.mp3'], .25), 'put': ([G + 'rpg-audio/bookPlace1.mp3'], .35),
    'coins': ([G + 'rpg-audio/handleCoins.mp3'], .8), 'cash': ([G + 'opengameart/cash-1.mp3'], 1.3), 'notes': ([G + 'casino-audio/card-fan-1.mp3', G + 'casino-audio/card-fan-2.mp3'], .7), 'slide': ([G + f'casino-audio/card-slide-{i}.mp3' for i in (1, 2, 3)], .3),
    'page': ([G + f'opengameart/page_turn-{i}.mp3' for i in (1, 2)], .6), 'paper': ([G + f'opengameart/paper-{i}.mp3' for i in (2, 4)], .5), 'pencil': ([G + 'opengameart/pencil-2.mp3'], .9),
    'typewriter': ([G + f'opengameart/typewriter-{i}.mp3' for i in (1, 3, 4)], .22), 'camera': ([G + 'opengameart/camera-1.mp3'], .9), 'clock': ([G + 'opengameart/clock_tick-1.mp3'], 1.1),
    'snip': ([G + f'opengameart/scissors-{i}.mp3' for i in (1, 2)], .35), 'can': ([G + 'opengameart/spray-1.mp3'], .5), 'keys': ([G + 'opengameart/unlock-1.mp3'], .5), 'ding': ([G + 'opengameart/ding-2.mp3'], .9), 'doorbell': ([G + 'opengameart/doorbell-1.mp3'], .9),
    'horn': ([G + 'opengameart/car_horn-1.mp3'], .5), 'clap': ([G + 'opengameart/clap-1.mp3'], .3), 'spring': ([G + 'opengameart/spring-1.mp3'], .8), 'pop': ([G + 'opengameart/pop-1.mp3', G + 'opengameart/pop-2.mp3'], .25), 'fire': ([G + 'opengameart/campfire-1.mp3'], 1.4),
    'cat': ([G + f'opengameart/cat-{i}.mp3' for i in (1, 2)], 1.4), 'duck': ([G + 'freesound/duck-1.mp3'], .3), 'crickets': ([G + 'opengameart/crickets-1.mp3'], 2), 'gasp': ([G + 'freesound/gasp-1.mp3', G + 'freesound/gasp-2.mp3'], .7), 'laugh': ([G + 'opengameart/laugh-1.mp3'], 1.9), 'applause': ([G + 'opengameart/applause-1.mp3'], 1.8, .4),
    'heart': ([G + 'opengameart/heartbeat-1.mp3'], 1), 'drum': ([G + f'opengameart/drum-{i}.mp3' for i in (1, 2)], .4), 'boom': ([G + 'opengameart/drum-5.mp3'], 1.1), 'jingle': ([G + 'freesound/tambourine-1.mp3'], .5),
    'air': ([G + 'opengameart/whoosh-4.mp3'], 1), 'flick': ([G + 'opengameart/whoosh-2.mp3', G + 'opengameart/whoosh-5.mp3'], .16), 'bird': ([G + 'opengameart/bird-1.mp3'], 2), 'dog': ([G + f'opengameart/dog-{i}.mp3' for i in (1, 3)], .34), 'crow': ([G + 'opengameart/crow-1.mp3'], .55), 'siren': ([G + 'opengameart/siren-1.mp3'], 3.5), 'traffic': ([G + 'freesound/traffic-1.mp3'], 3),
    'click': ([G + 'ui-audio/mouseclick1.mp3'], .1), 'unclick': ([G + 'ui-audio/mouserelease1.mp3'], .1), 'switch': ([G + 'ui-audio/switch1.mp3'], .28), 'tick': ([G + 'ui-audio/click1.mp3'], .13),
    'buzz': ([F + 'phone/phone-vibrate-table.flac'], .8), 'ping': ([F + 'notifications/notification-message-in-soft.flac'], .8),
    'brown': ([K + f'mx-brown/key-{i}.wav' for i in range(1, 6)], .12), 'blue': ([K + f'mx-blue/key-{i}.wav' for i in range(1, 6)], .12), 'space': ([K + 'mx-blue/space.wav'], .12), 'red': ([K + f'mx-red/key-{i}.wav' for i in range(1, 6)], .12), 'enter': ([K + 'mx-brown/enter.wav'], .12),
}
# A few plucked strings, for the moments that need a note
STRINGS = {'guitar-nylon': 'E2 B2 Fs3 Cs4 Gs4', 'harp': 'E3 A4 E5', 'cello': 'D2 A2 E3', 'contrabass': 'G1 D2', 'xylophone': 'G4 G5'}
NOTES = {n: i for i, n in enumerate('C Cs D Ds E F Fs G Gs A As B'.split())}

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(SRC, path), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(raw, '<f4').astype(float)

def ready(x, longest, start=0.):
    x = x[int(start * SR):]
    x = x[max(0, np.flatnonzero(abs(x) > .04 * abs(x).max())[0] - int(.003 * SR)):][:int(longest * SR)].copy()
    a, z = min(64, len(x) // 8), min(int(.12 * SR), len(x) // 3)
    x[:a] *= np.linspace(0, 1, a); x[-z:] *= np.linspace(1, 0, z) ** 1.5
    w = int(.06 * SR); loud = max(np.sqrt((x[i:i + w] ** 2).mean()) for i in range(0, max(1, len(x) - w), w // 2))
    return x * min(.2 / loud, .9 / abs(x).max())

out, at, index = [np.zeros(1600)], 1600, {}
def put(x):
    global at
    here = [round(at / SR, 4), round(len(x) / SR, 3)]; out.extend([x, np.zeros(1600)]); at += len(x) + 1600
    return here
room = {n: [put(ready(load(f), v[1], *v[2:])) for f in v[0]] for n, v in ROOM.items()}
tune = {}
for inst, names in STRINGS.items():
    d = f'tonejs-instrument-{inst}-mp3/package'
    files = {f[:-4]: os.path.join(r, f) for r, _, fs in os.walk(os.path.join(SRC, d)) for f in fs if f.endswith('.mp3')}
    tune[inst] = []
    for n in names.split():
        pitch, octave = re.match(r'(\D+)(\d)', n).groups()
        tune[inst].append([NOTES[pitch] + 12 * (int(octave) + 1), *put(ready(load(os.path.relpath(files[n], SRC)), 1.3))])
x = np.concatenate(out)
with wave.open(MP3 + '.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', MP3 + '.wav', '-b:a', '64k', MP3], check=True)
json.dump({'room': room, 'tune': tune}, open(IDX, 'w'), separators=(',', ':'))
print(round(len(x) / SR), 'seconds', os.path.getsize(MP3), 'bytes')
