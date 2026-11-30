# TASK ROLLPIC1 - the ring pictures the fight page still lacks: Roll, Slip, Circle Out and 30 stand-in outcomes (S584)

Kind: build (picture tools + renders). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance).
Seat: console worker. Estimate: 2-3 hours, ~30-40 min of GPU renders.

## Why
The owner plays `proto/twohands/core2.html` (the fight, v0.583.3). S583 counted: every beat outcome plays something, but
many play a STAND-IN. The page's own picker (`runFor` and `scene` in core2.html, read them first, lines ~234-250):
- a Slip or a Roll played when no punch of that kind comes plays `<col>_slip_in` (a STEP IN with a lean): the man moves
  forward on the picture while the rules keep him where he is. Roll has no picture of its own at all.
- Circle Out (off the ropes: both men turn, the distance stays) plays `<col>_back_off` (he steps back on the picture).
- These punch outcomes fall back to another run (measured S584 with the page's own picker, blue side; red is the same):
  `body_jab_slipped` at every range (plays "missed"), `jab_slipped_r1`, `rear_hook_rolled_r1`, `body_hook_rolled_r1`
  (play "missed"), and the range runs `jab_landed_r1`, `jab_blocked_r1`, `body_jab_landed_r1`, `body_jab_blocked_r1`
  (play the Long run at Close: the men jump apart for one clip).
The KO runs at Mid and Close and the "falls short" runs are NOT in this task (their stand-ins read correctly).

## Do
1. `tools/pics2d_head.gd` (read its header and `docs/HEADPICS1_RESULT.md` first; `range=<1|2|3>` is GLIDE2's):
   a. NEW runs with NO punch coming, both men on their spots for the range, feet still, the other man in his guard:
      `<col>_roll` (the weave: `pro_right_weave`, as the rolled runs use), `<col>_slip` (the Spine lean, as the slipped
      runs use). Each at Long (plain), Mid (`_r2`), Close (`_r1`). `<col>` is the man who moves his head.
   b. The missing punch runs, staged exactly as their siblings: `<col>_body_jab_slipped` (plain, `_r2`, `_r1`),
      `<col>_jab_slipped_r1`, `<col>_rear_hook_rolled_r1`, `<col>_body_hook_rolled_r1`. A slip of a BODY jab: the trunk
      turns off the line so the glove passes his side - look at the strip; if it reads as a hit, say so and stop on that run.
   c. `<col>_circle_out` (plain, `_r2`, `_r1`): one sideways step along the ropes with a turn to face him, ending at the
      SAME distance he started (edges within 8 px of the hold before and after). Pick the take from
      `assets/data/clip_db.json` (side step / pivot / circle takes; never glob assets/) - WATCH its strip before using it.
2. The four range runs of 'Why' (`jab_landed_r1`, `jab_blocked_r1`, `body_jab_landed_r1`, `body_jab_blocked_r1`) with
   `tools/pics2d_anim.gd range=1` as LAYERS1 made the others (docs/LAYERS1_RESULT.md has the exact command line). If the
   jab cannot be thrown at Close without the glove passing through his head, say so in the result instead of shipping it.
3. Render BOTH corners, `south=blue` on EVERY render (S572: a render without it replaced the pictures with an orthodox
   blue), `layers=1` masks as the sibling rows in `proto/twohands/img/anim/frames.json` have (`masks`, `range`, `hit`,
   `contact`, `offs`). Through `ops/Tools/godot_slot.py` + `tools/hidden_desktop.py`, ONE windowed render at a time
   (`python ops/Tools/godot_slot.py status` shows no hidden_desktop job first). HIS GAME FIRST: before each render
   `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; if ArcheAge runs or the PC is
   RED, wait and say so in the result. Nothing opens on his monitors: read pictures with the file tool only.
4. `python proto/twohands/tools/anim_web.py <dirs> --strips <dir>`: add the runs to frames.json ONE ROW AT A TIME (never
   rebuild the table whole) and open every strip yourself on a contact sheet cropped to the men.
5. `docs/ROLLPIC1_RESULT.md`: a table of every new run (name, range, frames, the take, the gate numbers, the hold-edge
   check: a jump > 8 px between the hold and the run's first / last frame is a fail), what failed and why, and the exact
   run names the page should ask for. End with `ROLLPIC1 DONE` or `ROLLPIC1 BLOCKED: <why>`.

## Feedback loops
None: pictures of the same rules; nothing here changes a rule or a number of the fight.

## Not allowed
No edit to `proto/twohands/core2.html`, `proto/twohands/core/*` or any other page (the session that launched you is
changing the rules there and wires your runs into the page itself). No change under scripts/. No existing run replaced:
only NEW names. Commit only your paths (`git commit -m ... -- <paths>`, never `git add -A`); push when done.

## Contract
- OWNS: tools/pics2d_head.gd, tools/pics2d_anim.gd, docs/ROLLPIC1_RESULT.md (plus the frame table
  proto/twohands/img/anim/frames.json, new rows only, and the new picture files beside it)
- RED_TEST: tools/pics2d_gate.gd (the picture gate of each new run; today the runs do not exist: the page's picker
  falls back for all of them)
- REGRESSION: tools/pics2d_gate.gd (and, by hand: `node proto/twohands/tools/page_parse.mjs` ok;
  `python proto/twohands/tools/core2_page_play.py <out> 1920 945` still plays a bout with 0 errors - the page must not
  notice the new rows)
- VISUAL: the strips of every new run, opened by the worker; the owner closes it by playing

## VISUAL GATE
The owner's ring camera only (south=blue); both men head to feet in frame; a run is checked on its strip (the frames
around the contact, cropped to the men), never from numbers alone. A head move is staged with the glove THROUGH the
place the head was (HEADPICS1), never the plain "missed" staging. The men start and end where the hold stands (GLIDE1).

## Prior research
`python ops/Tools/prior_research.py head pictures roll slip` -> docs/HEADPICS1_RESULT.md (the slip is a lean by a
SkeletonModifier3D, the roll is `pro_right_weave`; `pro_left_weave` leaves him standing), ops/research/TASK_GLIDE2.md and
docs/GLIDE2_RESULT.md (ranges), docs/LAYERS1_RESULT.md (masks, the south=blue mistake), ChoreoReact S531 "NO SIDE DODGE"
(the side dodge takes step 0.3-0.6 m across the line: a slip is never one of them). This task follows those verdicts.

## What would a human do?
An animator would give every card its own readable picture and keep the men's feet where the rules put them: a head
move moves the head, a circle moves him sideways, and nobody slides forward because a stand-in clip was borrowed.

## Prefab check
Our own takes (assets/data/clip_db.json) and tools; nothing to buy or download.
