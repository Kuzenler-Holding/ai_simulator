# The sounds

Every sound effect and every character voice syllable in the game is a real recording from an open-licensed source. Characters speak short, pitched "blabla" syllables driven by their dialogue text (`VOICES` and `speak` in `src/lib/audio.ts`), with a toggle in the Menu (`Character voices (blabla)`). Only the adaptive background score (`src/lib/music.ts`) is synthesized.

How it is mixed (`cue`, `dip` in `src/lib/audio.ts`): one long sound at a time, never the same sound on top of itself, at most three short ones, and the score drops to half while somebody talks.

To rebuild `src/assets/sound/recorded.mp3` and `recorded.json`:

1. Fetch all source archives and clips into a temporary folder outside the repo:
   ```sh
   python3 art/sound/fetch.py /tmp/ai_sim_sound_src
   ```
2. Cut, filter, level, and pack them into the single MP3 sprite + manifest (needs `ffmpeg` and `numpy`):
   ```sh
   python3 art/sound/build.py /tmp/ai_sim_sound_src src/assets/sound/recorded.mp3 src/assets/sound/recorded.json
   ```

| Source | What for | Recordings by | Licence |
| --- | --- | --- | --- |
| `game-sound-effects` 0.2.6 | the room, doors, steps, paper, animals | [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org) and [Freesound](https://freesound.org) authors | CC0 1.0 |
| `@fastmotion/sfx` 0.7.0 | phone rings/vibrate, notifications, register, coins, shop bell, countdown, fanfare, popper, whoosh, power up/down | SFX Kit by Wyzowl | CC0 1.0 |
| `clacketier` 0.1.0 | Cherry MX blue, brown and red keys | [Mechvibes](https://github.com/hainguyents13/mechvibes), Copyright (c) 2026 Hải Nguyễn | MIT |
| `tonejs-instrument-*-mp3` (guitar-nylon, harp, cello, contrabass, xylophone) | single notes | [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) by Nicholaus Brosowsky, cut and levelled | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Acedio/animalese.js](https://github.com/Acedio/animalese.js) (`animalese.wav`) | 12 warm human vocal letter slices (`animalese` voice bank) | Josh Simmons | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Freesound #554017–554020, #554023](https://freesound.org/s/554019/) | 5 dialogue mumble syllables (`mumble` voice bank) | `dodrio` | CC0 1.0 |
| [Freesound #546415](https://freesound.org/people/lua_lua/sounds/546415/) | female "blah blah" syllables (`fem` voice bank) | `lua_lua` | CC0 1.0 |
| [Freesound #711358](https://freesound.org/people/sickfin/sounds/711358/) | older/middle-aged male voice syllables (`oldman` voice bank) | `sickfin` | CC0 1.0 |
| [Freesound #352512](https://freesound.org/people/urupin/sounds/352512/) & [#255375](https://freesound.org/people/Netpunk/sounds/255375/) | comic "bla-bla-bla" chatter syllables (`babble` voice bank) | `urupin`, `Netpunk` | CC0 1.0 |
| [Freesound #883516](https://freesound.org/people/Qvantor/sounds/883516/) | robot talking gibberish (`bot` voice bank, AI characters only) | `Qvantor` | CC0 1.0 |
| [Freesound #742404](https://freesound.org/people/NoisyRedFox/sounds/742404/) & [OpenGameArt `huh?`](https://opengameart.org/content/huh) | human thinking "hmm" & curious "huh?" reactions | `NoisyRedFox`, OpenGameArt | CC0 1.0 |
| [Freesound #188828](https://freesound.org/people/0ktober/sounds/188828/) | real dial-up modem handshake for the Retiree's PC | `0ktober` | CC0 1.0 |
| [Freesound #493163](https://freesound.org/people/Breviceps/sounds/493163/) | game buzzer SFX | `Breviceps` | CC0 1.0 |

CC BY 3.0, CC BY 4.0, and MIT ask for attribution to travel with the game, so keep the credit comment in the head of `index.html`.
