# TASK FIGHT4PIC3 - the last trade without its own picture: blue's landed body hook (S589)

Kind: build (a pose fix, three renders, a layers cut, a page check). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance). Seat: console worker (PC). Estimate: 1-2 hours.

## Why
On `proto/twohands/fight4.html` a TRADE plays as one picture: each man from his own run's one-man layers
(FIGHT4PIC, FIGHT4PIC2: `docs/FIGHT4PIC_RESULT.md`). One run still has no layers and falls back to the old two runs:
`blue_body_hook_landed`, `_r2`, `_r1` (blue's body hook landed, at Long / Mid / Close). Its masked render with
`south=blue` was REFUSED by the picture gate: blue's head 0.570 m from red's body, the gate asks 0.60
(`tools/pics2d_gate.gd` `HEAD_CLEAR_M`). Red's body hook passes. Read section "FIGHT4PIC2" of
`docs/FIGHT4PIC_RESULT.md` first: it has the exact render line and says the same take fails as it is.

## Do
1. FIND WHY. `tools/pics2d_anim.gd` already moves the pair back by what the gate still misses (search
   `HEAD_CLEAR_M` there, and `tools/pics2d_set.gd` line 31: the body hook's takes are `pro_body_shot` /
   `pro_kidney_shot`). Why does that not clear blue's head when blue is the south man with `layers=1`? Print the
   gate's numbers for the contact frame (`apart_m`, `feet_m`, `head_clear_m`) for red's body hook (passes) and blue's
   (fails), same range. Say the cause in two sentences before changing anything.
2. FIX THE POSE, NOT THE GATE. In this order, stop at the first that passes: (a) let the existing "move back by what
   the gate misses" step cover this run if it was skipped by a condition; (b) the other take (`pro_kidney_shot`);
   (c) a small lean of blue's trunk away from red at the contact frame (a few degrees, his glove still on red's body:
   `Gate.BODY_UP_M` must still pass). The gate's bars are the owner's: never lower `HEAD_CLEAR_M` or any other bar.
3. RENDER, one at a time, each through the queue and the hidden desktop (the line is in the FIGHT4PIC2 section:
   `python ops/Tools/godot_slot.py run --who FIGHT4PIC3 -- python tools/hidden_desktop.py run --timeout=3000 ...
   --script res://tools/pics2d_anim.gd -- <dir> art=toon set=m only=blue_body_hook_landed layers=1 south=blue
   range=<3|2|1>`). Before EACH render: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1
   -Once` (RED = wait) and `tasklist | grep -i archeage` (a line = his game is open: STOP, write BLOCKED, render
   nothing). The run must print `refused=0 gate_failed=0`. Then `anim_web.py` as the earlier runs, and
   `python proto/twohands/tools/layers_cut.py only=blue_body_hook_landed` (rows added to
   `proto/twohands/img/layers/frames.json` one at a time, never the table rebuilt whole).
4. LOOK. Open the new pictures yourself (the file tool): blue's glove on red's body, blue's head clear of red, both
   men head to feet, nothing drawn on or near them. Then `python proto/twohands/tools/fight4_page_film.py <out>
   pairs` - the three pairs "body hook v red cross Close / Mid / Long" must now read SCENE, not fallback; a contact
   sheet each under `ops/previews/s589_fight4pic3/`, opened by you. Then the Trade bout (`... <out> trade 6 7`):
   scenes v fallbacks.
5. `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` and `... 1360 633 200 32`: 0 errors, no
   scrolling. `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5`: 0 errors
   (the older pages read the same layers table; the page server is on 8797).
6. One line in `proto/twohands/version.js`: a new top entry `0.589.<next free n>` (read the top of the file first;
   no apostrophes inside the single-quoted strings; `node --check proto/twohands/version.js`).
7. RESULT: append a section "FIGHT4PIC3" to `docs/FIGHT4PIC_RESULT.md`: the cause, the fix, the gate's numbers
   before and after, the three render lines as run, scenes v fallbacks before and after, the sheets. Seen in the trade
   scene and worth one line each if still true: the hit man's reaction is a cut, not a blend; a missed punch passes
   close to the head. Last line `FIGHT4PIC3 DONE` or `FIGHT4PIC3 BLOCKED: <why>`.

## Feedback loops
None: pictures only; no rule and no number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/` (balance rounds are running on those files) and none to `fight4.html`'s rules
  or bot code. No change to any bar in `tools/pics2d_gate.gd`.
- Nothing opens on the owner's monitors: Godot only through `tools/hidden_desktop.py` (never `_console.exe`), images
  only with the file tool, no browser window (the page tools run headless Edge).
- One Godot job at a time, through `ops/Tools/godot_slot.py`. Never kill Godot by image name.
- Commit only your paths (`git commit -m "<message>" -- <paths>`), never `git add -A`, never a bare stash / reset /
  checkout / clean; do not push. Another session is working in this checkout: do not touch files you do not own.

## Contract
- OWNS: tools/pics2d_anim.gd (the pose step only), proto/twohands/img/anim/ (the blue_body_hook_landed pictures and
  their frames.json rows), proto/twohands/img/layers/ (the new layer pictures and rows), proto/twohands/version.js
  (one line), docs/FIGHT4PIC_RESULT.md (one new section), ops/previews/s589_fight4pic3/
- RED_TEST: - (today `fight4_page_film.py <out> pairs` reads "fallback" for blue's body hook at all three ranges)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> 0 errors;
  `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5` -> 0 errors
- VISUAL: the three contact sheets, opened by the worker and again by the launching session

## VISUAL GATE
Red first: the pair sheets of today show the fallback (two runs in a row) for blue's body hook. After: both men head
to feet in every shot, blue's glove on red's body at the contact, blue's head clear of red's trunk (the gate's 0.60
passes with no bar changed), both gloves out in the same shots, no jump over 8 px at the scene's edges, nothing
drawn on or near the fighters. Judged on the shots, never from numbers alone; the owner closes it when he plays.

## Prior research
`docs/FIGHT4PIC_RESULT.md` (FIGHT4PIC and FIGHT4PIC2), `docs/LAYERS1_RESULT.md` (anchors, why a refused render
restores the old picture), `docs/PICSFIX1_RESULT.md` (where the gate's bars come from: the tangled body hooks read
0.54-0.60), `docs/INSIDE1_RESULT.md` (Close range and the gate). Owner S553: "render with south=blue", both men face
the camera. This task follows them: the pose moves, the gate stays.

## What would a human do?
An animator whose shot fails a spacing check moves the actor half a step or leans him, and shoots again; he does not
move the mark on the floor.

## Prefab check
Our own takes and tools; nothing to buy or download.
