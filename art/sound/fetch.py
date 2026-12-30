"""Download all open-licensed source recordings needed by build.py into an external temp folder.
Usage: python3 art/sound/fetch.py /tmp/ai_sim_sound_src"""
import io
import json
import os
import sys
import tarfile
import time
import urllib.request

OUT = sys.argv[1]
UA = "Mozilla/5.0 (compatible; SurviveTheAIAge-SoundBuilder/1.0)"

NPM_PACKAGES = [
    ("game-sound-effects", "game-sound-effects", "0.2.6"),
    ("@fastmotion/sfx", "fastmotion-sfx", "0.7.0"),
    ("clacketier", "clacketier", "0.1.0"),
    ("tonejs-instrument-guitar-nylon-mp3", "tonejs-instrument-guitar-nylon-mp3", "1.1.1"),
    ("tonejs-instrument-harp-mp3", "tonejs-instrument-harp-mp3", "1.1.1"),
    ("tonejs-instrument-cello-mp3", "tonejs-instrument-cello-mp3", "1.1.1"),
    ("tonejs-instrument-contrabass-mp3", "tonejs-instrument-contrabass-mp3", "1.1.2"),
    ("tonejs-instrument-xylophone-mp3", "tonejs-instrument-xylophone-mp3", "1.1.2"),
]

# Free real-recorded voice & SFX downloads (CC0 1.0 Public Domain & CC BY 4.0)
WEB_CLIPS = [
    # Freesound CC0: dodrio RPG dialogue mumbles (5 clean human syllables)
    ("dodrio_hah.mp3", "https://cdn.freesound.org/previews/554/554019_1433422-hq.mp3"),
    ("dodrio_heh.mp3", "https://cdn.freesound.org/previews/554/554018_1433422-hq.mp3"),
    ("dodrio_huh.mp3", "https://cdn.freesound.org/previews/554/554017_1433422-hq.mp3"),
    ("dodrio_haeh.mp3", "https://cdn.freesound.org/previews/554/554020_1433422-hq.mp3"),
    ("dodrio_huuh.mp3", "https://cdn.freesound.org/previews/554/554023_1433422-hq.mp3"),
    # GitHub Acedio/animalese.js (Josh Simmons, CC BY 4.0): 26 recorded letters A-Z
    ("animalese.wav", "https://raw.githubusercontent.com/Acedio/animalese.js/master/animalese.wav"),
    # Freesound CC0: real human female "blah blah" chatter (lua_lua 546415)
    ("fem_blah.mp3", "https://cdn.freesound.org/previews/546/546415_1592059-hq.mp3"),
    # Freesound CC0: real older/middle-aged male voice (sickfin 711358)
    ("oldman.mp3", "https://cdn.freesound.org/previews/711/711358_14604432-hq.mp3"),
    # Freesound CC0: comic "bla-bla-bla" chatter (urupin 352512, Netpunk 255375)
    ("babble_urupin.mp3", "https://cdn.freesound.org/previews/352/352512_2462-hq.mp3"),
    ("babble_netpunk.mp3", "https://cdn.freesound.org/previews/255/255375_1030385-hq.mp3"),
    # Freesound CC0: robot gibberish for AI model/agent ONLY (Qvantor 883516)
    ("robot_gibberish.mp3", "https://cdn.freesound.org/previews/883/883516_19512113-hq.mp3"),
    # Freesound CC0 & OpenGameArt CC0: vocal reactions & real SFX
    ("hmm.mp3", "https://cdn.freesound.org/previews/742/742404_14357801-hq.mp3"),
    ("oga_huh.wav", "https://opengameart.org/sites/default/files/huh.wav"),
    ("modem.mp3", "https://cdn.freesound.org/previews/188/188828_3515086-hq.mp3"),
    ("buzzer.mp3", "https://cdn.freesound.org/previews/493/493163_9159316-hq.mp3"),
]


def download(url: str, retries: int = 3) -> bytes:
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except Exception as e:
            last_err = e
            if attempt < retries - 1:
                time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Failed to download {url}: {last_err}")


def fetch_npm():
    for pkg, folder, version in NPM_PACKAGES:
        dest = os.path.join(OUT, folder)
        marker = os.path.join(dest, "package")
        if os.path.isdir(marker):
            print(f"[skip] npm {pkg}@{version}")
            continue
        meta_url = f"https://registry.npmjs.org/{pkg}/{version}"
        print(f"[get ] npm {pkg}@{version}")
        meta = json.loads(download(meta_url))
        tarball = meta["dist"]["tarball"]
        data = download(tarball)
        os.makedirs(dest, exist_ok=True)
        with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as tf:
            tf.extractall(dest, filter="data")


def fetch_web():
    web_dir = os.path.join(OUT, "web")
    os.makedirs(web_dir, exist_ok=True)
    for name, url in WEB_CLIPS:
        dest = os.path.join(web_dir, name)
        if os.path.isfile(dest) and os.path.getsize(dest) > 1000:
            print(f"[skip] web {name} ({os.path.getsize(dest) // 1024} KB)")
            continue
        print(f"[get ] web {name}")
        data = download(url)
        if len(data) < 500:
            raise RuntimeError(f"Downloaded {name} looks empty ({len(data)} bytes)")
        with open(dest, "wb") as f:
            f.write(data)
        print(f"       -> {len(data) // 1024} KB")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    fetch_npm()
    fetch_web()
    print("All audio sources ready in", OUT)
