# TASK FIGHT4PIC4 - a glove that passes behind the other man's head is drawn whole (S590)

Kind: build (renders + the one-man layer pictures). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance).
Seat: console worker (PC). Estimate: 1-2 hours.

## Why
On `proto/twohands/fight4.html` a trade plays as one picture built from one-man layers (`proto/twohands/img/layers/`,
table `frames.json`, cut by `proto/twohands/tools/layers_cut.py`). LAYERCLEAN1 (S589) removed the stray scraps; what
it could NOT fix without a render is in `docs/LAYERCLEAN1_RESULT.md`, section Look: where a punch goes past the other
man's head, the puncher's arm ENDS AT THE WRIST WRAP at the head's edge, because the take had the other man in front
of the glove and the cut has nothing to draw there. Named there: `bodyhook_v_cross` close and mid,
`bodyjab_v_jab_close_blue`, `jab_v_jab_close`; and a part of a glove just past the head in `overhand_v_jab_mid`.
The owner watches every exchange on these pictures: a hand that stops at the wrist reads as a broken picture.

## Do
1. LOOK FIRST: `python proto/twohands/tools/fight4_page_film.py ops/previews/s590_fight4pic4/before pairs` and open
   every contact sheet (the file tool). List each pair and shot where a glove is cut off at the wrist or shows as a
   part. That list is the scope; the five names above are the least it holds.
2. For each one-man run on the list, get the man WHOLE: the masked render route of FIGHT4PIC3
   (`docs/FIGHT4PIC_RESULT.md`, sections FIGHT4PIC2 and FIGHT4PIC3: `tools/pics2d_anim.gd ... layers=1 south=<man>
   range=<n> only=<run>`, then `anim_web.py`, then `layers_cut.py only=<run>`). Read how `layers=1` renders the part
   mask: if the other man still hides the glove in the mask, render that run with the other man not drawn for the
   LAYER pass (the picture gate and the pose must stay those of the two-man take: same frames, same anchors) - add
   the smallest option that does it, default off, and say what you added.
   Renders: ONE at a time, through `python ops/Tools/godot_slot.py run --who FIGHT4PIC4 -- python
   tools/hidden_desktop.py run ...` exactly as the lines in FIGHT4PIC_RESULT.md show; before EACH render
   `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (exit 1 = wait) and
   `tasklist | grep -i archeage` (a line printed = the owner's game is open: STOP and write BLOCKED).
3. Rows in `frames.json` changed one at a time, never the table rebuilt whole. Then
   `python proto/twohands/tools/layers_specks.py`: with_specks must not rise.
4. LOOK AGAIN: the same film into `ops/previews/s590_fight4pic4/after`, every sheet opened: each glove whole (the
   glove of the punching hand is in front of or beside the head exactly as a camera on that side would see it - if
   the real glove is behind the head, it is hidden by the head, not cut at the wrist with nothing there: the test is
   that no arm ends in a straight edge), both men head to feet, no jump over 8 px at a scene's edges.
5. `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` and `... 1360 633 200 32`: 0 errors, no
   scrolling.
6. One line in `proto/twohands/version.js` (a new top entry `0.590.<next free n>`: read the top of the file first,
   another session is adding entries too; no apostrophes inside the single-quoted strings; `node --check`).
7. RESULT `docs/FIGHT4PIC4_RESULT.md`: the list of step 1, what was rendered, what was added to the render tool, the
   before / after sheets, the test lines, what is still not right. Last line `FIGHT4PIC4 DONE` or
   `FIGHT4PIC4 BLOCKED: <why>`.

## Feedback loops
None: pictures only; no rule and no number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/` and none to `proto/twohands/fight4.html` (another session is working on
  both). Nothing opens on the owner's monitors: images only with the file tool, windowed Godot only through
  `tools/hidden_desktop.py`, never `_console.exe`. Two renders never at once.
- No new take, pose change or camera change: the pictures must stay the ones the page plays today, with the glove
  completed.
- Commit only your paths (`git commit -m "<message>" -- <paths>`), never `git add -A`, never a bare stash / reset /
  checkout / clean; do not push.

## Contract
- OWNS: tools/pics2d_anim.gd (one default-off option at most), proto/twohands/tools/layers_cut.py,
  proto/twohands/img/layers/ (the re-cut pictures and their frames.json rows), proto/twohands/img/anim/ (re-rendered
  runs only), proto/twohands/version.js (one line), docs/FIGHT4PIC4_RESULT.md, ops/previews/s590_fight4pic4/
- RED_TEST: - (the before sheets of step 1 show the cut wrist; a picture defect, judged on the shots)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> 0 errors;
  `python proto/twohands/tools/layers_specks.py` -> with_specks not higher than before
- VISUAL: every pair sheet, opened by the worker and again by the launching session

## VISUAL GATE
Red first: the before sheets show an arm ending at the wrist wrap at the other man's head. After: no arm ends in a
straight cut edge in any shot of any pair, both men whole and head to feet, no jump over 8 px at a scene's edges,
nothing drawn on or near the fighters. Judged on the shots, never from numbers alone; the owner closes it when he
plays.

## Prior research
`docs/LAYERCLEAN1_RESULT.md` (what is left and why), `docs/FIGHT4PIC_RESULT.md` (FIGHT4PIC, FIGHT4PIC2, FIGHT4PIC3:
the masked render route and its exact command lines, the picture gate), `docs/LAYERS1_RESULT.md` and
`docs/LAYERS0_RESULT.md` (how a man is cut from the frame's part mask, the anchors). This task follows them: one man
per picture, cut from the mask - and the mask must hold the whole man.

## What would a human do?
An animator draws each man on his own cel, whole, and lets the cel order decide who is in front. He never erases the
part of a hand that another figure will cover.

## Prefab check
Our own render and cut tools; nothing to buy or download.
