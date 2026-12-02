# FIGHT4PIC5 - the one-man layers of every other run re-cut from solo renders (S594)

Kind: build (pictures). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, fight4.html).
Read first: ops/research/WORKER_S566.md, then `docs/FIGHT4PIC4_RESULT.md` WHOLE (the solo route: `tools/pics2d_anim.gd ...
layers=1 solo=1`, then `proto/twohands/tools/layers_cut.py only=<run> solo=<dir>`; its "What is still not right" item 2).

## Why
FIGHT4PIC4 (S590) re-cut the 13 trade pairs from solo renders, so no arm there ends at the wrist where the other man was in
front. Runs outside those pairs (other punch families, blocked and slipped runs, head moves, steps) were cut from two-man
frames and may still show an arm cut at the wrist when the page draws one man's layer alone. Answer runs (`*_ans_*`) are
already solo-cut (ANIMOANS1 / ANIMOCLOSE1): leave them.

## Do
1. CENSUS first: list every run in `proto/twohands/img/layers/frames.json` that was NOT cut from a solo render (read
   FIGHT4PIC4's list of 13 pairs and the `*_ans_*` runs; anything else is a candidate). For each candidate, render it
   `solo=1` and run `layers_cut.py only=<run> solo=<dir>`: its `SOLO_FILL ... +N px where the other man covered him` line is
   the measure. A run with +0 px on every frame needs nothing; keep its old cut.
2. Re-cut the runs with N > 0, ONE render at a time. Make a before / after sheet of the five worst (largest N), open each.
3. `python proto/twohands/tools/layers_specks.py` must not report more pictures with specks than before.

## Feedback loops
None: pictures only.

## Not allowed
- No edit under `proto/twohands/core/`, none to `fight4.html`, `fight4_layers.js`, `fight4_hud.js`, `version.js`.
- No change to a run's frames or timing - only its layer cut. No `*_ans_*` run.
- Nothing opens on the owner's monitors: images with the file tool, windowed Godot only through `tools/hidden_desktop.py`,
  never `_console.exe`. Two renders never at once. Before EVERY render: the watchdog (`powershell -NoProfile
  -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, RED = wait) and his game closed (`tasklist | grep -i
  archeage` empty, else wait - he plays it beside us).
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: proto/twohands/img/layers/ (re-cut layers of non-answer runs and their frames.json rows), docs/FIGHT4PIC5_RESULT.md,
  ops/previews/s594_fight4pic5/
- RED_TEST: - (pictures: the census lists the runs with N > 0)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> errors 0;
  `python proto/twohands/tools/layers_specks.py` -> with_specks not higher than before
- VISUAL: the five before / after sheets, opened by the worker and by the main session

## VISUAL GATE
Before: a layer whose arm ends at the wrist where the other man was in front. After: on each sheet every arm whole to the
glove, no speck, no jump. Judged on the sheets; the owner closes it in play.

## Prior research
`docs/FIGHT4PIC4_RESULT.md`, `docs/LAYERS1_RESULT.md`, `docs/LAYERS0_RESULT.md`. Verdict followed: LAYERS.

## What would a human do?
An artist checks every sprite on its own, not only the ones in the pairs he was told about, and fixes the cut ones from
a clean single-figure render.

## Prefab check
Our own renders. Nothing to buy.

## Done
`docs/FIGHT4PIC5_RESULT.md`: the census table (run, N px), what was re-cut, the sheets (one line each), the test lines,
what is still not right. Last line `FIGHT4PIC5 DONE`.
