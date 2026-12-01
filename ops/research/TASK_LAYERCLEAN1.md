# TASK LAYERCLEAN1 - no frayed slivers beside a man: clean the one-man layer pictures (S589)

Kind: build (picture clean-up from pictures we already have; no Godot, no render). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance). Seat: console worker (PC). Estimate: 1 hour.

## Why
On `proto/twohands/fight4.html` a trade plays as one picture built from one-man layers
(`proto/twohands/img/layers/`, table `frames.json`, cut by `proto/twohands/tools/layers_cut.py`). In the contact
shots of some trades a frayed pink sliver floats beside the men: a leftover of red's glove that the cut left detached
from his body. Seen on `ops/previews/s589_fight4pic3/sheet_bodyhook_v_cross_close.jpg` and `..._mid.jpg` (shots 5
and 6 of the top row: a pink scrap above blue's head, right of red's glove) and noted by FIGHT4PIC2 on the Close jabs
(`docs/FIGHT4PIC_RESULT.md`). The owner's rule: nothing drawn on or near the fighters.

## Do
1. Open the two sheets named above (the file tool) and find which LAYER pictures carry the sliver (red's cross
   landed at Close and Mid, frames around the contact; and whatever FIGHT4PIC2 named).
2. FIND THEM ALL, by a measure not by eye: a small tool `proto/twohands/tools/layers_specks.py` that, for every
   picture under `img/layers/`, labels the connected parts of the non-transparent pixels and lists the pictures where
   a part that is not the biggest one lies more than a few pixels from it (a glove that is truly apart from the body
   in the picture - a long punch - is still joined by the arm: check on three pictures before trusting the measure).
   Print `LAYERS_SPECKS pictures=<n> with_specks=<n>` and the list. Use what is installed (Pillow, numpy; scipy only
   if it already imports).
3. FIX AT THE SOURCE where the cause is the cut (`layers_cut.py`: the mask's edge or a second man's pixels let
   through) - and re-cut only the runs on the list (`only=...`), rows in `frames.json` changed one at a time, never
   the table rebuilt whole. Where the source cannot give a clean cut, remove the detached scrap from the layer
   picture itself (transparent), keep the file name and size. Never touch a man's own body, glove or boot pixels:
   a removed part must be small (say under 1.5% of the man's pixels) AND detached. List every picture changed and the
   pixels removed.
4. LOOK: `python proto/twohands/tools/fight4_page_film.py <out> pairs` - open every contact sheet yourself; no
   scrap beside or above a man in any shot; both men whole (no hole in a glove, no missing fingers of a glove).
   Sheets under `ops/previews/s589_layerclean/`.
5. `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` and `... 1360 633 200 32`: 0 errors, no
   scrolling. `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5`: 0 errors.
6. One line in `proto/twohands/version.js` (a new top entry `0.589.<next free n>`: read the top of the file first,
   another session is adding entries too; no apostrophes inside the single-quoted strings; `node --check`).
7. RESULT `docs/LAYERCLEAN1_RESULT.md`: the measure, how many pictures had scraps and which runs, the cause, what
   was re-cut and what was cleaned by hand, the sheets, the test lines. Last line `LAYERCLEAN1 DONE` or
   `LAYERCLEAN1 BLOCKED: <why>`.

## Feedback loops
None: pictures only; no rule and no number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/` and none to `proto/twohands/fight4.html` (another session is working on
  both). No Godot, no render. Nothing opens on the owner's monitors: images only with the file tool, the page tools
  run headless Edge.
- Commit only your paths (`git commit -m "<message>" -- <paths>`), never `git add -A`, never a bare stash / reset /
  checkout / clean; do not push.

## Contract
- OWNS: proto/twohands/tools/layers_specks.py, proto/twohands/tools/layers_cut.py, proto/twohands/img/layers/
  (the cleaned pictures and their frames.json rows), proto/twohands/version.js (one line),
  docs/LAYERCLEAN1_RESULT.md, ops/previews/s589_layerclean/
- RED_TEST: - (`python proto/twohands/tools/layers_specks.py` does not exist today; it must first print
  with_specks > 0 on the pictures as they are)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> 0 errors;
  `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5` -> 0 errors
- VISUAL: every pair sheet, opened by the worker and again by the launching session

## VISUAL GATE
Red first: the two sheets named in Why show the scrap, and the new measure counts it. After: no scrap beside or above
a man in any shot of any pair, both men whole and head to feet, no jump over 8 px at a scene's edges, nothing drawn on
or near the fighters. Judged on the shots, never from numbers alone; the owner closes it when he plays.

## Prior research
`docs/FIGHT4PIC_RESULT.md` (FIGHT4PIC, FIGHT4PIC2, FIGHT4PIC3: where the scraps were seen), `docs/LAYERS1_RESULT.md`
and `docs/LAYERS0_RESULT.md` (how a man is cut from the frame's part mask, the anchors). This task follows them: one
man per picture, cut from the mask - and now the cut must leave nothing behind.

## What would a human do?
A compositor checks every matte for stray pixels before the shot goes out, and fixes the matte, not the frame, when
he can.

## Prefab check
Connected-component labelling is textbook (numpy flood fill or scipy.ndimage.label if present); nothing to buy.
