# ANIMOCLOSE1 - the bought pack's slip, roll and blocks at CLOSE range (S594)

Kind: build (pictures). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, fight4.html).
Read first: ops/research/WORKER_S566.md (how a console worker works here), then `docs/ANIMOANS1_RESULT.md` WHOLE (the bake,
the render route, the commands, "What is still not right" items 1, 3 and 4), `docs/ANSWERPICS1_RESULT.md` (how the page
plays an answer scene: `answerPlan` in proto/twohands/fight4_layers.js, the STOP bands).

## Why
Measured S594 (18 bot bouts): 46 rolled hooks, 44 of them at CLOSE (hooks do not reach Long; at Mid only the Check Hook).
The answer scenes from the pack work at Long and Mid only: at Close the slip and both blocks fail and the roll's bent head
is drawn into the other man's hips (ANIMOANS1 items 1 and 3) - cause: the pack's Philly forward lean at the Close spot.
So at Close, where most answers happen, the page still plays the old two-man runs.

## Do
1. Take the lean out: in the bake (`tools/animo_bake.gd`) give each answer take a per-take offset of the Hips / Spine so
   its first pose matches OUR guard's trunk at Close (ANIMOANS1's own proposal), or re-aim the first pose; one-rep trial
   first: bake ONE take (Bend_At_Waist), render its Close run, open the sheet.
2. Then the four answers at Close: `<colour>_ans_slip_r1`, `_ans_roll_r1`, `_ans_blockhigh_r1`, `_ans_blocklow_r1`,
   rendered and cut as ANIMOANS1 did (pics2d_anim_ans.gd, anim_web.py, layers_cut.py with `solo=`), roll at half size
   (`takes=Bend_At_Waist amount=0.5`, the S593 bake that reads at Mid).
3. Lay each against the punch it answers at Close with `tools/animo_ans_sheets.py` (jab, cross, lead hook, body jab, body
   hook): the punch misses the head on a slip / roll, meets the glove or forearm on a block; measure the STOP bands for the
   blocks at Close as ANSWERPICS1 did (the glove's front on the blocking arm, at most 2 px on any other part).
4. Hand the main session the numbers: the STOP rows for d = 1 and the run names. Do NOT edit fight4.html or
   fight4_layers.js (the main session wires them after it has looked).

## Feedback loops
None: pictures and a bake table; no rule or number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/`, none to `proto/twohands/fight4.html`, `fight4_layers.js`, `fight4_hud.js` or
  `version.js`. No change to an existing run's pictures except the `_r1` answer runs this task makes.
- The paid FBX and anything baked from it stay OUT of git and out of any AI or web tool; never the public lite mirror.
- No new punch takes from the pack (its punches are Philly-shell and few: ours stay).
- Nothing opens on the owner's monitors: images only with the file tool, windowed Godot only through
  `tools/hidden_desktop.py`, never `_console.exe`. Two renders never at once. Before any render: the watchdog
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, RED = wait) and his game closed
  (`tasklist | grep -i archeage` empty - if it runs, wait; he plays it beside us).
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: tools/animo_bake.gd (the per-take offset), proto/twohands/img/anim/ and proto/twohands/img/layers/ (the `*_ans_*_r1`
  runs and their frames.json rows only), docs/ANIMOCLOSE1_RESULT.md, ops/previews/s594_animoclose1/
- RED_TEST: - (pictures: today the Close answer runs fail on the sheets, ANIMOANS1 items 1 and 3)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> 0 errors;
  `python proto/twohands/tools/fight4_page_answers.py <out> 24` -> ANSWERS shown=6/6 errors=0
- VISUAL: every sheet of steps 1-3, opened by the worker and again by the main session

## VISUAL GATE
Red first: the S592 Close sheets (ANIMOANS1) show the lean - the head into the punch, the rolled head in his hips. After:
on each Close sheet both men are whole and head to feet, feet on the floor, no limb through a body, the punch misses the
head on a slip and a roll and is met by a glove or forearm on a block, the defender starts and ends in a guard that reads
as ours, no jump over 8 px from the guard picture to the run's first and last frame. Judged on the sheets, never from
numbers alone; the owner closes it when he sees it in play.

## Prior research
`docs/ANIMOANS1_RESULT.md`, `docs/ANSWERPICS1_RESULT.md`, `docs/LAYERS1_RESULT.md`, `ops/research/ANIMO_PACK_S570.md`;
memory S537: every animation brief names its study and reference clip - here the pack's own take beside ours. Verdict
followed: LAYERS (one man per picture; the page owns each spot).

## What would a human do?
An animator re-targets the captured answer onto the stance the character stands in at that distance (blend in from our
guard, out to our guard) and checks it against the punch it beats, at the distance it is used most.

## Prefab check
The pack is the prefab (bought, RenderHub, royalty-free in a game, raw files never redistributed). Nothing new to buy.

## Done
`docs/ANIMOCLOSE1_RESULT.md`: the runs, the sheets opened (one line each), the STOP rows at d = 1, the test lines, what is
still not right. Last line `ANIMOCLOSE1 DONE`.
