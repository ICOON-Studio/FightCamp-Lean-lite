# TASK KDPIC2 - the knockdown in pictures: he goes down where he stands, and he gets up (S585)

NAME NOTE (S585): this brief was launched as `TASK_KDPIC1.md` by mistake - KDPIC1 is the S564 / S566 task (the knockdown
kept inside the ring; its brief and docs/KDPIC1_RESULT.md are in git). The worker of S585 (tab "KDPIC1 worker") reads the
working copy of TASK_KDPIC1.md and writes docs/KDPIC1_RESULT.md and `KDPIC1 DONE`: at collection its result moves to
docs/KDPIC2_RESULT.md and both S564 / S566 files are restored from git (`git show cf82e3518:<path>`).

Kind: build (picture tools + renders). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance).
Seat: console worker. Estimate: 2-3 hours, ~30-40 min of GPU renders.

## Why
The owner approved the plan `ops/research/CORE_SCOPE_S584.md` ("Yes, do the cut list", S585). Its rule F is the
KNOCKDOWN: a landed counter (a Slip or Roll, then a cross or a hook to the head) or a heavy punch landing on a punching
man puts him DOWN, the round ends 10-8, and he fights the next round. In the greybox (`proto/twohands/core/core3_rules.mjs`)
it happens about once a bout, almost always at Mid or Close. The pictures today (`proto/twohands/img/anim/frames.json`):
- `<col>_<punch>_ko` (the punch lands and he falls) exists for every punch, but ONLY at Long: at Mid and Close the men
  would jump apart for the fall.
- `<col>_knockdown` (8 pictures, `pro_knockout_v1`, Long, no masks): he falls from his guard and stays down.
- NOTHING shows him getting up. A knockdown is not a knockout: the next thing the player must see is the man back on
  his feet (or the bout reads as over).

## Do
1. KO runs at Mid (`_r2`) and Close (`_r1`), both corners, for the five head punches that can score a knockdown:
   `cross_ko`, `lead_hook_ko`, `rear_hook_ko`, `overhand_ko`, `rear_uppercut_ko` (20 runs). Staged exactly as their Long
   siblings, with `range=` as GLIDE2 / LAYERS1 made the other range runs (read `docs/GLIDE2_RESULT.md` and
   `docs/LAYERS1_RESULT.md` for the exact command lines; `tools/pics2d_anim.gd` header). A hook or an uppercut that cannot
   be thrown at that range without the glove passing through him: say so in the result instead of shipping it.
2. NEW `<col>_getup` (+ `_r2`, `_r1`), `<col>` = the man who gets up: from the floor pose the KO runs END on, up to his
   guard on his range spot, the other man standing in his guard on his own spot. Pick the take from
   `assets/data/clip_db.json` (get up / stand up / recover takes; never glob assets/) and WATCH its strip before using it;
   if no take reads as a boxer beating the count, say which takes you watched and stop on that run (do not invent one).
   The first picture must match the last picture of `<other>_<punch>_ko` at the same range within the hold-edge rule
   (he does not slide on the floor between the two runs); the last picture is his hold.
3. Render BOTH corners, `south=blue` on EVERY render (S572: a render without it replaced the pictures with an orthodox
   blue), `layers=1` masks as the sibling rows have (`masks`, `range`, `hit`, `contact`, `offs`). Through
   `ops/Tools/godot_slot.py` + `tools/hidden_desktop.py`, ONE windowed render at a time (`python ops/Tools/godot_slot.py
   status` shows no hidden_desktop job first). HIS GAME FIRST: before each render
   `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; if ArcheAge runs or the PC is
   RED, wait and say so in the result. Nothing opens on his monitors: read pictures with the file tool only.
4. `python proto/twohands/tools/anim_web.py <dirs> --strips <dir>`: add the runs to frames.json ONE ROW AT A TIME (never
   rebuild the table whole) and open every strip yourself on a contact sheet cropped to the men.
5. `docs/KDPIC1_RESULT.md`: a table of every new run (name, range, frames, the take, the gate numbers, the hold-edge
   check: a jump > 8 px between the hold and the run's first / last frame is a fail; for `getup` also the jump from the
   KO run's last frame), what failed and why, and the exact run names a page should ask for, in play order
   (`<att>_<punch>_ko_r1`, then `<def>_getup_r1`). End with `KDPIC1 DONE` or `KDPIC1 BLOCKED: <why>`.

## Feedback loops
None: pictures of a rule that is already measured; nothing here changes a rule or a number of the fight.

## Not allowed
No edit to `proto/twohands/core2.html`, `proto/twohands/core/*` or any other page (the session that launched you is
building the rules there and wires your runs into the page itself). No change under scripts/. No existing run replaced:
only NEW names. Commit only your paths (`git commit -m ... -- <paths>`, never `git add -A`); push when done.

## Contract
- OWNS: tools/pics2d_head.gd, tools/pics2d_anim.gd, docs/KDPIC1_RESULT.md (plus the frame table
  proto/twohands/img/anim/frames.json, new rows only, and the new picture files beside it)
- RED_TEST: tools/pics2d_gate.gd (the picture gate of each new run; today the runs do not exist)
- REGRESSION: tools/pics2d_gate.gd (and, by hand: `python proto/twohands/tools/core2_page_play.py <out> 1920 945` still
  plays a bout with 0 errors - the page must not notice the new rows)
- VISUAL: the strips of every new run, opened by the worker; the owner closes it by playing

## VISUAL GATE
The owner's ring camera only (south=blue); both men head to feet in frame (the man on the floor whole, not cut by the
picture's edge); a run is checked on its strip (the frames around the contact and the fall, cropped to the men), never
from numbers alone. The men start and end where the hold stands (GLIDE1); the man on the floor does not move between the
last KO picture and the first get-up picture.

## Prior research
`python ops/Tools/prior_research.py knockdown pictures ko` first. Known: docs/GLIDE2_RESULT.md (ranges, the edge table),
docs/LAYERS1_RESULT.md (masks, the south=blue mistake), docs/ROLLPIC1_RESULT.md (S584: `alone=1` runs with no punch coming,
the body carry from a take's hip travel, 30 runs with 0 jumps), docs/HEADPICS1_RESULT.md. This task follows those verdicts:
our own takes on the owner's ring camera, ranges by the hold spots, a strip opened for every run.

## What would a human do?
An animator would let him fall where the punch found him, hold the floor for a breath, and bring him up to his guard
on the same spot - so the player reads "down, but not out" without a word.

## Prefab check
Our own takes (assets/data/clip_db.json) and tools; nothing to buy or download.
