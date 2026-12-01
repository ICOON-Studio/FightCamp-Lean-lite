# TASK FIGHT4PIC2 - every trade one picture: cut the missing one-man layers (S588)

Kind: build (picture layers from pictures we already have; no Godot, no render). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance). Seat: console worker. Estimate: 1 hour.

## Why
FIGHT4PIC (S588, `docs/FIGHT4PIC_RESULT.md`, commit 64a8b9e1b) made a trade ONE scene on `proto/twohands/fight4.html`
(v0.588.1): each man from his own run's one-man layers. It falls back to the old two runs when a run has no layers,
and that is common: in a bout answering Trade every time, 7 of 11 trades fell back. The runs without layers:
- `red_jab_landed_r1`, `blue_jab_landed_r1` (the jab landed at Close);
- `red_body_jab_landed_r1`, `blue_body_jab_landed_r1` (the body jab landed at Close);
- `blue_body_hook_landed`, `blue_body_hook_landed_r2`, `blue_body_hook_landed_r1`.

## Do
1. Read `docs/LAYERS1_RESULT.md` and `docs/LAYERS0_RESULT.md`, then `proto/twohands/tools/layers_cut.py` (its header
   says how it is run). First find out WHY these runs have no layers: no two-man run of that name in
   `proto/twohands/img/anim/frames.json`, no `masks` on its row, or a cut that was refused. Say which, per run.
2. Where the two-man pictures and their part masks exist: cut the layers with `layers_cut.py`, add the rows to
   `proto/twohands/img/layers/frames.json` ONE ROW AT A TIME (never rebuild the table whole), check the anchors as
   LAYERS1 did (a standing man within 0.03 m frame to frame; the run's first gap within 0.08 m of the hold's gap at
   that range).
3. Where a run or its masks do NOT exist: do not invent one and do not render. List it with the exact render line that
   would make it (`tools/pics2d_anim.gd layers=1 only=... range=...`, as LAYERS1 ran the others) for a later session.
4. Check on the page: `python proto/twohands/tools/fight4_page_film.py <out> pairs` extended with the pairs that fell
   back (jab v jab at Close, body jab v jab at Close, body hook v cross at Close / Mid / Long), a contact sheet each
   under `ops/previews/s588_fight4pic/`, OPENED by you: both gloves out in the same shots, the hit man reacts, nobody
   doubles or slides, both men head to feet. Then the Trade bout (`... <out> trade 6 7`): count scenes v fallbacks.
5. `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` and `... 1360 633 200 32`: 0 errors, no
   scrolling. The older pages read the same layers table: `python proto/twohands/tools/core2_page_random.py
   http://127.0.0.1:8797/core3.html 20 5` must still end with 0 errors.
6. One line in `proto/twohands/version.js` (a new top entry `0.588.<next free n>`; read the top of the file first, the
   launching session added 0.588.2; no apostrophes inside the single-quoted strings; `node --check`).
7. RESULT: append a section "FIGHT4PIC2" to `docs/FIGHT4PIC_RESULT.md`: per run what was found and done, scenes v
   fallbacks before and after, the sheets, the test lines. Last line `FIGHT4PIC2 DONE` or `FIGHT4PIC2 BLOCKED: <why>`.

## Feedback loops
None: pictures only; no rule and no number of the fight changes.

## Not allowed
No edit under `proto/twohands/core/` (balance rounds are running on those files). No Godot, no render, nothing opens
on the owner's monitors (headless Edge through Playwright only; pictures read with the file tool). No existing layer
row or picture replaced: new rows and new files only. `powershell -NoProfile -ExecutionPolicy Bypass -File
ops\Tools\pc_watchdog.ps1 -Once` before a film run; RED = wait. Commit only your paths (`git commit -m ... -- <paths>`),
never `git add -A`, do not push. No session start, no roadmap or handover edits.

## Contract
- OWNS: proto/twohands/img/layers/frames.json (new rows only, plus the new layer pictures beside it),
  proto/twohands/tools/fight4_page_film.py, proto/twohands/version.js, docs/FIGHT4PIC_RESULT.md
  (plus sheets under ops/previews/s588_fight4pic/)
- RED_TEST: - (page: `window.f4Trades` shows `fallback` for the pairs above today)
- REGRESSION: the three page-test lines of step 5
- VISUAL: the new contact sheets, opened by the worker; the owner closes it by playing

## VISUAL GATE
As FIGHT4PIC: both men head to feet in every shot, both gloves out in the same shots, the hit man reacts, no jump over
8 px at the scene's edges, nothing drawn on or near the fighters. Judged on the shots, never from numbers alone.

## Prior research
`docs/FIGHT4PIC_RESULT.md`, `docs/LAYERS1_RESULT.md` (anchors, preloading, why the short cross kept its two-man
picture), `docs/LAYERS0_RESULT.md`, `docs/GLIDE2_RESULT.md`. This task follows them: one man per picture cut from the
frame's part mask, placed by the page.

## What would a human do?
Finish the set: a mechanic that plays one way four times in eleven and another way seven times reads as a bug.

## Prefab check
Our own pictures and `layers_cut.py`; nothing to buy or download.
