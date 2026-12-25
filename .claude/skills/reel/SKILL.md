---
name: reel
description: Make an animated Instagram reel or YouTube Short for SJ Trades from a script, topic, voice recording or chart. Use for any video, reel, short or animation request.
---
1. Run `bash studio/setup.sh`. Read the spec format in `studio/README.md`.
2. Collect what he gave: script, voice file, chart, CSV, reference video. Copy files to `studio/inbox/`. For a chart picture or PDF, run the `reference` skill first. For a reference video, pull frames with ffmpeg and note the pace, transitions and text style to match.
3. No script? Write one: a hook that names a problem in under 10 words, one idea, one chart, a short recap, the outro. Aim for 25 to 45 seconds. Show him the words before rendering if a voice will be recorded from them.
4. Write `studio/inbox/<name>.json`. `say` must match the recording word for word. If there is a voice file but no script, ask for the script.
5. Run with `--preview` and look at the contact sheet. Fix every `note:` line. Check details with `--at SECONDS`.
6. Render in full, then send the `.mp4` and `.srt`, plus a caption with hashtags. Offer a thumbnail.

You cannot hear audio, so say that the timing was set from pauses and ask him to check it by ear.
For a Telugu and an English version, make two specs with the same scenes.

If he wants an animation the scenes cannot do, add a scene type to `studio/engine/engine.js`. Each scene is a function `SC.name(s, u, d)`: spec, seconds since it started, length. Draw only from `u` so every frame repeats exactly, and add its default length to `DUR` in `make_reel.py`.
