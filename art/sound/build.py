"""Every recording in the game, cut, levelled and put behind each other in one mp3 with a list of where each one starts.
python3 art/sound/build.py <folder with fetched sources, see fetch.py & README.md> <out.mp3> <out.json>"""
import json, os, re, subprocess, sys, wave
import numpy as np

SRC, MP3, IDX = sys.argv[1:4]
SR = 32000
G, K, F, W = (
    'game-sound-effects/package/public/sounds/',
    'clacketier/package/sounds/',
    'fastmotion-sfx/package/sounds/',
    'web/',
)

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
    # Upgraded CC0 SFX from @fastmotion/sfx
    'ringOld': ([F + 'phone/phone-ring-classic.flac'], 1.1),
    'ringNew': ([F + 'phone/phone-ring-modern.flac'], 1.0),
    'sent': ([F + 'notifications/notification-message-out-soft.flac'], .35),
    'err': ([F + 'notifications/notification-error-clear.flac'], .45),
    'fail': ([F + 'notifications/notification-failure-deflate.flac'], .75),
    'win': ([F + 'notifications/notification-success-chime.flac'], .75),
    'fanfare': ([F + 'notifications/notification-success-fanfare.flac'], 1.2),
    'popper': ([F + 'celebration/celebration-popper.flac'], .85),
    'register': ([F + 'money/money-register.flac'], .95),
    'pour': ([F + 'money/money-coins-pour.flac'], .85),
    'shopBell': ([F + 'everyday-props/props-shop-bell.flac'], .85),
    'bubble': ([F + 'pops/pop-medium-bubble.flac'], .22),
    'whoosh': ([F + 'swipes/swipe-fast-soft.flac'], .32),
    'count': ([F + 'time/time-countdown.flac'], .22),
    'powerUp': ([F + 'digital/digital-power-up.flac'], .75),
    'powerDown': ([F + 'digital/digital-power-down.flac'], .75),
    # Real recorded CC0 web SFX & human vocal reactions
    'buzzer': ([W + 'buzzer.mp3'], .45),
    'vhmm': ([W + 'hmm.mp3'], .45),
    'vhuh': ([W + 'oga_huh.wav'], .40),
}

# A few plucked strings, for the moments that need a note
STRINGS = {'guitar-nylon': 'E2 B2 Fs3 Cs4 Gs4', 'harp': 'E3 A4 E5', 'cello': 'D2 A2 E3', 'contrabass': 'G1 D2', 'xylophone': 'G4 G5'}
NOTES = {n: i for i, n in enumerate('C Cs D Ds E F Fs G Gs A As B'.split())}


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', os.path.join(SRC, path)]
    if af:
        cmd += ['-af', af]
    cmd += ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    raw = subprocess.run(cmd, check=True, capture_output=True).stdout
    return np.frombuffer(raw, '<f4').astype(float)


def ready(x, longest, start=0.):
    x = x[int(start * SR):]
    nz = np.flatnonzero(abs(x) > .04 * max(1e-6, abs(x).max()))
    if len(nz):
        x = x[max(0, nz[0] - int(.003 * SR)):]
    x = x[:int(longest * SR)].copy()
    a, z = min(64, max(1, len(x) // 8)), min(int(.12 * SR), max(1, len(x) // 3))
    x[:a] *= np.linspace(0, 1, a)
    x[-z:] *= np.linspace(1, 0, z) ** 1.5
    w = int(.06 * SR)
    loud = max(np.sqrt((x[i:i + w] ** 2).mean()) for i in range(0, max(1, len(x) - w), max(1, w // 2)))
    return x * min(.2 / max(1e-6, loud), .9 / max(1e-6, abs(x).max()))


def prep_syllable(x, min_ms=95, max_ms=210, target_rms=0.18, peak_cap=0.85):
    """Trim silence, smooth cosine fades (zero clicks), normalize RMS/peak."""
    peak = max(1e-6, float(abs(x).max()))
    nz = np.flatnonzero(abs(x) > 0.06 * peak)
    if len(nz) == 0:
        return None
    pad = int(0.006 * SR)
    seg = x[max(0, nz[0] - pad):min(len(x), nz[-1] + pad)].copy()
    if len(seg) < int((min_ms * 0.7) / 1000 * SR):
        return None
    seg = seg[:int(max_ms / 1000 * SR)]
    fi = min(int(0.010 * SR), len(seg) // 4)
    fo = min(int(0.028 * SR), len(seg) // 2)
    if fi > 1:
        seg[:fi] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, fi))
    if fo > 1:
        seg[-fo:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo))
    # Remove any DC offset
    seg -= seg.mean()
    rms = max(1e-6, float(np.sqrt((seg ** 2).mean())))
    gain = min(target_rms / rms, peak_cap / max(1e-6, float(abs(seg).max())))
    seg *= gain
    return seg


def band_ratio(seg, f_lo, f_hi):
    if len(seg) < 64:
        return 0.0
    win = np.hanning(len(seg))
    spec = np.abs(np.fft.rfft(seg * win)) ** 2
    freqs = np.fft.rfftfreq(len(seg), d=1.0 / SR)
    total = float(spec.sum()) + 1e-12
    mask = (freqs >= f_lo) & (freqs <= f_hi)
    return float(spec[mask].sum()) / total


def spectral_centroid(seg):
    win = np.hanning(len(seg))
    spec = np.abs(np.fft.rfft(seg * win))
    freqs = np.fft.rfftfreq(len(seg), d=1.0 / SR)
    s = float(spec.sum())
    return float((spec * freqs).sum() / s) if s > 1e-9 else 0.0


def extract_syllables(x, count, min_ms=110, max_ms=190, f_lo=180, f_hi=2800, min_ratio=0.65):
    """Find distinct voiced bursts separated by energy valleys, rejecting hiss/breaths."""
    win = int(0.010 * SR)
    hop = int(0.005 * SR)
    n_frames = max(0, (len(x) - win) // hop)
    if n_frames < 10:
        return []
    rms = np.array([np.sqrt((x[i * hop:i * hop + win] ** 2).mean()) for i in range(n_frames)])
    peak_rms = float(np.percentile(rms, 98))
    if peak_rms < 1e-4:
        return []

    def scan(thresh_mul, lo_ratio):
        thr = peak_rms * thresh_mul
        active = rms >= thr
        segs = []
        i = 0
        while i < n_frames:
            if not active[i]:
                i += 1
                continue
            j = i
            while j < n_frames and active[j]:
                j += 1
            s0 = i * hop
            s1 = min(len(x), j * hop + win)
            dur_ms = (s1 - s0) / SR * 1000
            if dur_ms >= min_ms * 0.85:
                # If a burst is long, split into non-overlapping vowel-sized chunks centered around local energy peaks
                if dur_ms > max_ms * 1.45:
                    step = int((max_ms * 1.35) / 1000 * SR)
                    chunk_len = int(max_ms / 1000 * SR)
                    for pos in range(s0, max(s0 + 1, s1 - chunk_len + 1), step):
                        raw = x[pos:pos + chunk_len]
                        br = band_ratio(raw, f_lo, f_hi)
                        if br >= lo_ratio:
                            p = prep_syllable(raw, min_ms=min_ms, max_ms=max_ms)
                            if p is not None:
                                segs.append((pos, float(np.sqrt((raw ** 2).mean())), br, spectral_centroid(p), p))
                else:
                    raw = x[s0:min(len(x), s0 + int(max_ms / 1000 * SR))]
                    br = band_ratio(raw, f_lo, f_hi)
                    if br >= lo_ratio:
                        p = prep_syllable(raw, min_ms=min_ms, max_ms=max_ms)
                        if p is not None:
                            segs.append((s0, float(np.sqrt((raw ** 2).mean())), br, spectral_centroid(p), p))
            i = j
        return segs

    # Try cleaner thresholds first, relax slightly if a short clip yields too few bursts
    candidates = []
    for t_mul, r_min in [(0.24, min_ratio), (0.18, min_ratio - 0.1), (0.14, min_ratio - 0.2)]:
        candidates = scan(t_mul, max(0.35, r_min))
        if len(candidates) >= count:
            break

    if not candidates:
        return []

    # Sort by time, drop candidates that are too close (< 0.18s apart), then pick evenly spaced for tonal diversity
    candidates.sort(key=lambda c: c[0])
    # Rank by quality (voice-band ratio * modest energy preference) when thinning close neighbors
    spaced = []
    for c in candidates:
        if not spaced or (c[0] - spaced[-1][0]) >= int(0.18 * SR):
            spaced.append(c)
        elif c[2] > spaced[-1][2]:
            spaced[-1] = c

    if len(spaced) <= count:
        return [c[4] for c in spaced]

    # Prefer highest quality top pool (top 2x count), then evenly spread across timeline
    pool = sorted(spaced, key=lambda c: c[2], reverse=True)[:max(count * 2, count + 4)]
    pool.sort(key=lambda c: c[0])
    idxs = [round(i * (len(pool) - 1) / max(1, count - 1)) for i in range(count)]
    return [pool[idx][4] for idx in idxs]


def find_modem_window(x, win_sec=2.15):
    """Select the iconic tonal V.34/V.90 dial-up handshake chords instead of flat carrier hiss."""
    if len(x) >= int((6.85 + win_sec) * SR):
        print(f"modem window picked at 6.85s (iconic handshake, len {win_sec:.2f}s)")
        return x[int(6.85 * SR):int((6.85 + win_sec) * SR)]
    return x[:int(win_sec * SR)]


out, at = [np.zeros(1600)], 1600


def put(x):
    global at
    here = [round(at / SR, 4), round(len(x) / SR, 3)]
    out.extend([x, np.zeros(1600)])
    at += len(x) + 1600
    return here


room = {n: [put(ready(load(f), v[1], *v[2:])) for f in v[0]] for n, v in ROOM.items()}

# Real dial-up modem handshake window (replaces synthetic retiree modem!)
modem_raw = load(W + 'modem.mp3', 'highpass=f=220,lowpass=f=4800')
modem_seg = ready(find_modem_window(modem_raw, 2.15), 2.15)
room['modem'] = [put(modem_seg)]

tune = {}
for inst, names in STRINGS.items():
    d = f'tonejs-instrument-{inst}-mp3/package'
    files = {f[:-4]: os.path.join(r, f) for r, _, fs in os.walk(os.path.join(SRC, d)) for f in fs if f.endswith('.mp3')}
    tune[inst] = []
    for n in names.split():
        pitch, octave = re.match(r'(\D+)(\d)', n).groups()
        tune[inst].append([NOTES[pitch] + 12 * (int(octave) + 1), *put(ready(load(os.path.relpath(files[n], SRC)), 1.3))])

# Real human "blabla" voice banks (CC0 1.0 & CC BY 4.0)
voice = {}
# 1. mumble: 5 studio-clean dodrio RPG dialogue syllables (CC0)
mumble_clips = []
for fn in ['dodrio_hah.mp3', 'dodrio_heh.mp3', 'dodrio_huh.mp3', 'dodrio_haeh.mp3', 'dodrio_huuh.mp3']:
    sig = load(W + fn, 'highpass=f=95,lowpass=f=6500')
    p = prep_syllable(sig, min_ms=95, max_ms=195)
    if p is not None:
        mumble_clips.append(put(p))
voice['mumble'] = mumble_clips

# 2. animalese: 12 warm human letter slices from Acedio/animalese.js (CC BY 4.0)
anim_raw = load(W + 'animalese.wav', 'highpass=f=110,lowpass=f=4800')
anim_clips = []
for ch in 'ABDEGLMNOPUW':
    idx = ord(ch) - ord('A')
    s0 = int(idx * 0.15 * SR)
    s1 = s0 + int(0.145 * SR)
    p = prep_syllable(anim_raw[s0:s1], min_ms=85, max_ms=145, target_rms=0.17)
    if p is not None:
        anim_clips.append(put(p))
voice['animalese'] = anim_clips

# 3. fem: 8 voiced syllables extracted from lua_lua "Blah Blah Female.wav" (CC0)
fem_raw = load(W + 'fem_blah.mp3', 'highpass=f=110,lowpass=f=6500')
voice['fem'] = [put(p) for p in extract_syllables(fem_raw, 8, min_ms=100, max_ms=155, f_lo=200, f_hi=3200, min_ratio=0.68)]

# 4. oldman: 8 voiced syllables extracted from sickfin older/middle-aged male voice (CC0)
old_raw = load(W + 'oldman.mp3', 'highpass=f=85,lowpass=f=5800')
voice['oldman'] = [put(p) for p in extract_syllables(old_raw, 8, min_ms=100, max_ms=155, f_lo=130, f_hi=2600, min_ratio=0.65)]

# 5. babble: comic bla-bla-bla from urupin + Netpunk (CC0)
uru_raw = load(W + 'babble_urupin.mp3', 'highpass=f=100,lowpass=f=6500')
net_raw = load(W + 'babble_netpunk.mp3', 'highpass=f=100,lowpass=f=6500')
bab_segs = extract_syllables(uru_raw, 4, min_ms=95, max_ms=155, f_lo=180, f_hi=3200, min_ratio=0.55)
bab_segs += extract_syllables(net_raw, max(4, 8 - len(bab_segs)), min_ms=100, max_ms=160, f_lo=180, f_hi=3200, min_ratio=0.60)
voice['babble'] = [put(p) for p in bab_segs[:8]]

# 6. bot: 7 crisp chirps from Qvantor "Robot Talking Gibberish" (CC0, AI model & agent only)
bot_raw = load(W + 'robot_gibberish.mp3', 'highpass=f=160,lowpass=f=6500')
voice['bot'] = [put(p) for p in extract_syllables(bot_raw, 7, min_ms=90, max_ms=145, f_lo=260, f_hi=5200, min_ratio=0.58)]

for bank, items in voice.items():
    if not items:
        raise RuntimeError(f"Voice bank '{bank}' ended up empty!")
    durs = [d for _, d in items]
    print(f"voice[{bank:10s}]: {len(items):2d} clips, dur {min(durs)*1000:.0f}-{max(durs)*1000:.0f} ms")

x = np.concatenate(out)
wav_path = MP3 + '.wav'
with wave.open(wav_path, 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav_path, '-b:a', '64k', MP3], check=True)
os.remove(wav_path)
with open(IDX, 'w') as f:
    json.dump({'room': room, 'tune': tune, 'voice': voice}, f, separators=(',', ':'))
print(f"TOTAL: {len(x) / SR:.1f} s, {os.path.getsize(MP3):,} bytes ({os.path.getsize(MP3) / 1024:.1f} KB)")
