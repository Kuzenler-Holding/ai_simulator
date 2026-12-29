# How the pictures are made

Every face, room, hand and keyboard in `src/assets` is rendered with Blender from these scripts: caricatures and dark rooms, lit by a screen from the front and a warm city from behind.

The people start from the MakeHuman base mesh, clothes and hair (CC0), as packed in the npm package `ara3d-data`. Everything else is built in the scripts. No photos, no real people, no brands.

```
python3.13 -m venv .art/venv && .art/venv/bin/pip install bpy numpy pillow     # once
mkdir -p .art/data && npm pack ara3d-data@1.4.0 --pack-destination .art && tar xzf .art/ara3d-data-*.tgz -C .art/data

mkdir -p .art/out/final .art/out/rooms .art/out/desk
.art/venv/bin/python art/crew.py 1024 1088 24 "$PWD/.art/out/final" boss:neutral granny:pleased   # width height samples folder who:mood
.art/venv/bin/python art/rooms.py 1600 40 "$PWD/.art/out/rooms" neet cafe
.art/venv/bin/python art/hands.py 40 "$PWD/.art/out/desk" bro:keys bro:arm
.art/venv/bin/python art/extra.py 40 "$PWD/.art/out/desk" neet:beside bro:back
.art/venv/bin/python art/webp.py                                                # into src/assets
```

- `crew.py`: who everybody is. Face, hair, clothes, props and one line per mood. Moods: neutral, pleased, worried, shock, doubt. Players need only neutral and pleased.
- `props.py`: glasses, beards, headsets, caps. `human.py`: shape, pose and materials. `pack.py` reads the data files.
- `rooms.py`: six homes and five other places. The window is left open, so the city in `Scene.tsx` shows through it.
- `hands.py`, `extra.py`: your keyboard, your arm (mirrored for the other one), what stands beside the screen, and you from behind.
