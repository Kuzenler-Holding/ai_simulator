# The sounds

Every effect in the game is a recording of a real thing, and nobody has a voice: what people say is typed, with
keys that suit them (`HANDS` in `src/lib/audio.ts`). Only the score (`src/lib/music.ts`) and the retiree's modem are
synthesized.

`build.py` cuts, levels and joins them into `src/assets/sound/recorded.mp3` and `recorded.json`. It needs numpy, ffmpeg
and one folder with these npm packages, each unpacked in a folder of its own name (`@fastmotion/sfx` goes in
`fastmotion-sfx`):

| Package | What for | Recordings by | Licence |
| --- | --- | --- | --- |
| `game-sound-effects` 0.2.6 | the room, doors, steps, paper, animals | [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org) and [Freesound](https://freesound.org) authors | CC0 1.0 |
| `@fastmotion/sfx` 0.7.0 | phone on a table, new message | SFX Kit by Wyzowl | CC0 1.0 |
| `clacketier` 0.1.0 | Cherry MX blue, brown and red keys | [Mechvibes](https://github.com/hainguyents13/mechvibes), Copyright (c) 2026 Hải Nguyễn | MIT |
| `tonejs-instrument-*-mp3` (guitar-nylon, harp, cello, contrabass, xylophone) | single notes | [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) by Nicholaus Brosowsky, cut and levelled | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

CC BY 3.0 and MIT ask for the credit to travel with the game, so keep the comment in the head of `index.html`.
