# The voices

Nobody in the game says a word. They mumble: eight real syllables per person, played in a random order
with that person's pitch, pace and melody (`mumble` in `src/lib/audio.ts`), plus a laugh, a groan and a "huh?".

1. `say.py <model folder> <out folder> <0|1|2>` speaks nonsense with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)
   (Apache 2.0) through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0). No voice belongs to anybody we name.
2. `sprite.py <folder> voices.mp3 voices.json` finds the syllables and puts them in one file. Needs numpy and ffmpeg.
3. Both files go to `src/assets/sound`.

Everything else you hear is synthesized while you play (`src/lib/foley.ts`, `src/lib/audio.ts`, `src/lib/music.ts`).
