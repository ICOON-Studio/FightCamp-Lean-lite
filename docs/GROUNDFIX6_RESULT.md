# GROUNDFIX6 - the suggester learns the separation, and the POSITIONS are cleaned automatically (S602; branch `ziva/groundfix6`)

`ops/research/TASK_GROUNDFIX6.md`, off `origin/main` (GROUNDFIX5 merged, bca4bbe11). Kind: an authoring-tool change + an
automated sweep on the data. **Nothing enters the game**: no script under `scripts/` reads `assets/grapplemap/authored/`
(grepped: only `tools/groundfix1_check.gd` and `tests/grapple_roll_memory_test.gd` name a file there). `scripts/grapple/` and
`assets/grapplemap/graph.json` untouched; `project.godot`'s local change left alone. Committed in steps by pathspec, pushed,
never merged.

## The result in plain words

- **The lever is in the tool now.** For a limb inside the other man's trunk the suggester proposes the PAIR'S SEPARATION on
  top of the limb key - half the depth on each man, along the trace's own normal, and by OWNER (the limb's owner along +n,
  the trunk's owner along -n). Unit-checked on pos_99's p4 trace: it reproduces GROUNDFIX5's kept result in **one automated
  pass** (parked 0.8 cm, torso 0.0) where the limb-only loop stalls (measured again on the same state: 5.2 cm).
- **203 positions, 21 -> 109 passing.** Every position the 186 failing moves of GROUNDVIEW1's 195 start or end on, swept
  machine-only: trace -> suggest -> author -> measure, **at most 3 passes each**, and `assets/grapplemap/authored/pos_<id>.json`
  written **only where it passes** (88 files; a failing position is left exactly as it was - GROUNDFIX5's `pos_99.json` and
  GROUNDFIX2's `pos_376.json` are untouched).
- **Round 2 found and fixed my own defect**: a torso-in-torso translation and the separation both move the WHOLE man at one
  keyframe, and the separation was silently REPLACING the torso key of the same man (pos_63's 5.7 cm torso key was lost).
  They now add up into one `Body` key: **10 more positions pass** (99 -> 109).
- **Positions first, moves later: the ends are not enough on their own.** The 195 re-counted with every authored position
  applied at the moves' ends (start_pos / end_pos) and **no move keys**: **18 of 195 pass** - the 9 that already passed (their
  ends are not authored, unchanged) plus **9 of the 106** whose ends are authored positions. 73 of those 106 got better, 25
  worse, 8 the same. Two thirds of the library still needs the moves' own keys.
- **What blocks the rest is not the clock.** The 94 positions that fail after 3 passes have a median parked depth of **5.6 cm**
  (was 9.3): 27 report **head or face** inside the other man - a part the suggester never keys (GROUNDFIX1's own rule,
  "eyes decide"), 14 are also over the torso bar, the rest are deep multi-part stacks (10-16 cm) where one separation plus the
  limb keys is not enough. The lever is right; these need a face/head lever and more passes, not more machine time.
- **The clock: 1.4 h of machine for the whole position set** (53.0 min round 1 + 33.7 min round 2 for the 104 failures),
  median **15.1 s a position**; by hand at 2-3 min of seat a pass that is 10+ h of seat for these 203 alone.

## Step 0 - the RED test (before the change)

`python tools/groundfix1_author.py --suggest docs/groundfix5/trace_pos99_p4.txt --base <p4 keys> --out <tmp> --pos 1` on
main's suggester proposes the THREE limb keys and **no separation**; authored and measured on the pure arm it reads
**parked 5.2 cm, torso 0.7, pop 0.0 -> FAIL** (GROUNDFIX5 recorded its own p4 copy at 5.4 - the same stall, 7.4 -> 5.4 over
four loop passes). The trace's own violations: man1 forearmL in trunk 5.5 cm `n(0.01,-0.82,0.58)`, man1 upperarmL 4.3,
man0 upperarmL 2.3.

## Step 1 - the suggester (OWNS `tools/groundfix1_author.py`)

- **The owner rule.** `GROUNDFIX5`'s item 2 is now code: for every limb-in-trunk trace line, the deepest one per blocked u is
  turned into **one pair of `Body` keys** - the limb's owner moves `+n * half`, the trunk's owner `-n * half`, with
  `half = (depth - CONTACT_M) / 2` (contact kept, never clearance). A position has one blocked u (0.0), a move one per
  quarter keyframe. Never a sum over frames: the first version accumulated the 16 identical frames of a position and walked
  the pair 70 cm apart (measured, then fixed - one separation per u, the deepest violation there).
- **The unit check of the rule** (`tools/groundfix6_sweep.py owner-check`, the p4 trace above):
  `GROUNDFIX6_OWNER PASS man1 the limb's owner +n off [0.0002,-0.0197,0.0139] want the same (|off| 2.41 cm, half 2.40 cm,
  deepest 5.50 cm)` and `GROUNDFIX6_OWNER PASS man0 the trunk's owner -n off [-0.0002,0.0197,-0.0139]` ->
  `GROUNDFIX6_OWNER_CHECK PASS: 2 Body keys, the limb's owner +n, the trunk's owner -n, 2.40 cm each, the deepest violation
  5.5 cm (man1)`. GROUNDFIX5's hand version used 2.5 cm each - the same lever, and the sign rule is asserted per man.
- **The end-to-end unit check** (`pos99`): suggest -> author -> measure from the p4 state, ONE pass ->
  `GROUNDFIX1_CHECK PASS 99 torso 0.0 cm, parked 0.8 cm (thighL 0.00s), pop 0.0 cm` (GROUNDFIX5's kept 1.0 cm;
  `GROUNDFIX6_POS99_CHECK PASS`, bars parked 2.0 / torso 3.0 / pop 3.0).
- **Torso-in-torso keeps GROUNDFIX2's own half-each rule, and the two rules no longer fight**: where both land on one man at
  one u the translations are summed into a single `Body` key (a new `why` says so). Found because pos_63's round-1 keys
  showed the separation key in place of its 5.7 cm torso key.
- The limb keys are kept as they were (the limb key is what the old loop produced); the separation is added on top of them.

## Step 2 - the automated sweep (OWNS `tools/groundfix6_sweep.py`)

`ids195` reproduces GROUNDVIEW1's own id rule (tags single/double/sprawl/throw/trip/stand_up/bridge, or a title carrying
escape/sweep) -> **195 ids**, by family single 21, double 20, sprawl 4, throw 15, trip 9, stand-up 25, bridge 8, escape 56,
sweep 50 - GROUNDFIX4's own rows. The count run reproduces its verdict exactly: **GV_COUNT passed 9 of 195**, 186 failing, and
their ends are **203 distinct positions** (of the map's 601).

The sweep, per position, machine only, one Godot job at a time through `ops/Tools/godot_slot.py`:

    trace  ->  --suggest  ->  tools/groundfix1_author.py  ->  groundfix1_check.gd (pure arm)
    (the trace run IS the measurement: GF_JSON + GROUNDFIX1_CHECK in the same run)

| the sweep | positions | passing before | passing after | machine |
|---|---|---|---|---|
| round 1 (the separation + the limb keys) | 203 | 21 | **99** | 53.0 min |
| round 2 (the merged torso + separation `Body` key, the 104 failures re-run, 3 passes each) | 203 | 21 | **109** | 33.7 min |
| **after both** | 203 | 21 | **109** | **86.7 min** |

- **88 `pos_<id>.json` written** (only where it passes; a row that passed at its own first measure was never rewritten -
  GROUNDFIX5's `pos_99.json` is byte-identical and still reads 1.0 cm). `assets/grapplemap/authored/` holds 92 files in all:
  the 88 + `pos_99.json` + `pos_376.json` (GROUNDFIX2's, untouched: its own 14.7 cm stands - the sweep's last staged state
  reached 7.0 cm but never passed, so nothing was filed over it) + the two move files `989.json`/`1359.json`, untouched.
- **Position 62 - the piece that blocked 989 - passes now**: `pos_62` map 4.5 cm -> **PASS parked 0.0 cm (torso 0.0, pop
  0.0)** in **2 passes**, filed. GROUNDFIX5 could not reach it inside its contract; the sweep had it in the position set
  because 989 is one of the 186 failing moves.
- Machine per position: **median 15.1 s** (1-3 passes; a pass is one headless run of ~0.5 s of recorded pose + ~3 s of engine
  start).
- Residue: **94 positions fail after 3 passes**, median parked **5.6 cm** (37 of them 2.1-5 cm, 43 in 5-10, 12 in 10-15, 2
  over 15); 73 of the 94 DID improve, 18 got worse, 3 the same. **27 of the 94 report `head` or `face`** as the parked part -
  the suggester never keys head / face / neck (GROUNDFIX1's rule: eyes decide), so no key it can write touches them;
  **14 are over the torso bar** as well.
- Honest note on the pass bar: a position is measured HELD 0.5 s on the pure arm (GROUNDFIX2's own position rule), so a pass
  means the drawn pair is inside the bars for every one of those 16 frames, not at one instant.

## Step 3 - GROUNDVIEW1's 195 again, on the positions alone (OWNS `docs/groundfix6/posonly.json`)

Every one of the 195 re-measured with the authored positions applied at the moves' **ends** (`start_pos` = the authored
`pos_<from>.json`, `end_pos` = `pos_<to>.json`) and **no move keys at all** (the copies staged outside the repo, in the
scratch dir):

| the 195 with the positions at their ends | moves | pass |
|---|---|---|
| both ends on authored positions (measured) | 106 | **9** |
| no authored end (the copy would be the map's own recording: the count's number) | 89 | 9 (the 9 that already passed) |
| **all 195** | 195 | **18** |

- Of the 106 measured on an authored copy: **73 better** on parked, **25 worse**, 8 the same. The positions at the ends are
  not a free win: a move's middle is interpolated between the corrected ends, so a move whose ends were separated can close
  elsewhere (1067 11.4 -> 14.7, 1359 15.1 -> 16.4 were the worst).
- **989 alone on its positions** (start_pos 99, end_pos 62, no move keys): parked **5.5 cm** - the count's 10.8, and
  GROUNDFIX5's key-authored `989.json` reads 3.9. So the two corrected ends do a third of 989's work and the move's own keys
  are still needed (which is what GROUNDFIX5's re-projection said).

## Step 4 - the look (VISUAL)

Ten positions picked at random from the 109 passers (seed 7): **195, 70, 255, 444, 37, 44, 591, 341, 48, 229**. Top and side
stills at 0.25 s on the hidden desktop (windowed, `tools/hidden_desktop.py` through `godot_slot`), then two contact sheets:

- `docs/groundfix6/sheet_top.jpg` (10 tiles, the top view) and `docs/groundfix6/sheet_side.jpg` (the same 10 in the ring),
  `docs/groundfix6/sheet_zoom.jpg` (the four tightest at 640x360, top and side).
- Opened and read by me, one by one: **contact kept** in all ten (they are guard, side control, back control and body-lock
  positions with the limbs around the other man), **nobody through the mat** in any side view (every body rests on the blue
  mat; nothing is under it), **no limb stretched or bent backwards** - the author re-solves every limb on its two-bone circle
  with the map's own lengths, and the drawn arms and legs are proportionate in every tile. No tile shows a body or a limb
  inside the other man; the two standing tiles (44, 444) are chest-to-chest body locks with the arms outside.

## What the numbers say about the rest of the library

- The position layer is **two thirds done by machine** for the 186 moves the count failed on (109 of 203) in **1.4 h**; the
  remaining 94 are the ones whose worst part is a head/face (27), a torso-in-torso over the bar (14, with more), or a stack
  of deep overlaps (10-16 cm) that 3 passes did not clear - all three need a lever the tool does not have yet, not more
  passes. **A face/head lever is the single biggest missing one** (27 of 94).
- The moves' own keys are still the bulk of the work: on the ends alone only 9 of 106 failing moves pass. GROUNDFIX5's
  re-projection stands: positions first (now ~half of the ends of the failing set are done), then the moves' mid-move keys.

## Evidence / artifacts (in the repo)

`assets/grapplemap/authored/pos_*.json` (88 new passers), `docs/groundfix6/sweep.json` (every position: its state at each
pass, its numbers, its final), `docs/groundfix6/sweep_round1.json` (round 1 before the merge fix), `docs/groundfix6/fails.json`
(the 186 failing moves, their numbers, the 203 positions), `docs/groundfix6/count195.txt` (the raw `GV_COUNT_JSON` rows of the
195), `docs/groundfix6/posonly.json` (step 3, move by move), `docs/groundfix6/sheet_top.jpg` / `sheet_side.jpg` /
`sheet_zoom.jpg`. Outside the repo (scratch `E:/FightCamp/tmp/groundfix6/`, not committed): every trace
(`trace/pos_<id>_p<k>.txt`), every keys spec and staged copy, the logs, and the 20 full-size stills.

## How to make it again

    G="$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe"
    python tools/groundfix6_sweep.py owner-check docs/groundfix5/trace_pos99_p4.txt docs/groundfix5/keys_pos99_p4.json
    python tools/groundfix6_sweep.py pos99
    python tools/groundfix6_sweep.py ids195 /e/FightCamp/tmp/groundfix6/ids195.txt
    python tools/groundfix6_sweep.py count /e/FightCamp/tmp/groundfix6/ids195.txt docs/groundfix6/count195.txt
    python tools/groundfix6_sweep.py fails docs/groundfix6/count195.txt docs/groundfix6/fails.json
    python tools/groundfix6_sweep.py sweep docs/groundfix6/fails.json            # 203 positions, <=3 passes each, ~1 h
    python tools/groundfix6_sweep.py posonly /e/FightCamp/tmp/groundfix6/fails195.json
    python tools/groundfix6_sweep.py sheets --n 10 --seed 7
    TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh

A single position by hand (the same three commands the sweep runs):

    python tools/groundfix1_author.py --suggest <trace> [--base <keys>] --out <keys> --pos 1
    python tools/groundfix1_author.py <keys>          # "out" inside the spec says where it goes
    python ops/Tools/godot_slot.py run --who groundfix6 -- "$G" --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=<id> authored=<path> trace=1 nofilm=1

## RESULT lines

RESULT: tools/groundfix1_author.py --suggest docs/groundfix5/trace_pos99_p4.txt (main, before) -> no separation proposed; authored + measured -> GROUNDFIX1_CHECK FAIL 99 torso 0.7 cm, parked 5.2 cm (forearmL 0.00s), pop 0.0 cm (headless, ID 99, the p4 state; GROUNDFIX5 recorded the same stall at 5.4)
RESULT: tools/groundfix6_sweep.py owner-check (the owner rule on pos_99's p4 trace) -> GROUNDFIX6_OWNER PASS man1 (the limb's owner, +n) off [0.0002,-0.0197,0.0139] want the same, GROUNDFIX6_OWNER PASS man0 (the trunk's owner, -n) off [-0.0002,0.0197,-0.0139]; GROUNDFIX6_OWNER_CHECK PASS: 2 Body keys, 2.40 cm each, the deepest violation 5.5 cm (man1)
RESULT: tools/groundfix6_sweep.py pos99 (one automated pass from the p4 state) -> GROUNDFIX1_CHECK PASS 99 torso 0.0 cm, parked 0.8 cm (thighL 0.00s), pop 0.0 cm -> GROUNDFIX6_POS99_CHECK PASS (GROUNDFIX5's kept result: 1.0 cm; bars 2.0 / 3.0 / 3.0)
RESULT: tools/groundview1_film.gd count (GROUNDVIEW1's 195, pure arm) -> GV_COUNT passed 9 of 195 (GROUNDFIX4's own number reproduced); 186 fail, on 203 distinct positions
RESULT: tools/groundfix6_sweep.py sweep round 1 (203 positions, <=3 passes) -> passing before 21, after 99, 53.0 min of machine, median 15.1 s a position
RESULT: tools/groundfix6_sweep.py sweep round 2 (the 104 failures re-run with the torso + separation Body keys merged) -> after 109 (10 more: 52, 73, 128, 201, 229, 232, 244, 255, 268, 363), 33.7 min
RESULT: the authored files -> 88 pos_<id>.json written by the sweep, only where it passes; 92 files in assets/grapplemap/authored (GROUNDFIX5's pos_99.json untouched and still PASS 1.0 cm; GROUNDFIX2's pos_376.json untouched - its own 14.7 cm stands, the sweep's last staged state 7.0 cm never passed, nothing filed over it)
RESULT: position 62 (989's last keyframe, 4.5 cm alone) -> PASS parked 0.0 cm (torso 0.0, pop 0.0) in 2 passes, filed (GROUNDFIX5: "outside this task's contract")
RESULT: the 94 positions that still fail after 3 passes -> median parked 5.6 cm (was 9.3), 73 improved / 18 worse / 3 the same, 37 within 2.1-5 cm; 27 report head or face as the parked part (never keyed by rule), 14 also over the torso bar
RESULT: the 195 re-counted with every authored position at the moves' ends and no move keys -> 18 of 195 pass: 9 of the 106 whose ends are authored positions, 9 whose ends are not (the count's own); of the 106, 73 better / 25 worse / 8 the same on parked
RESULT: 989 on its positions alone (start_pos 99, end_pos 62, no move keys) -> parked 5.5 cm (the count's 10.8; GROUNDFIX5's key-authored 989.json 3.9)
RESULT: the clock -> 203 positions in 1.4 h of machine (53.0 + 33.7 min), median 15.1 s a position: trace + suggest + author + measure, 1-3 passes; the count 2:36; the posonly re-count of 195 ~12 min
RESULT: docs/groundfix6/sheet_top.jpg + sheet_side.jpg (10 random passers, seed 7: 195, 70, 255, 444, 37, 44, 591, 341, 48, 229) + sheet_zoom.jpg -> opened: contact kept, nobody through the mat, no limb stretched
RESULT: nothing enters the game -> no script in scripts/ reads assets/grapplemap/authored/ (grepped); scripts/grapple and assets/grapplemap/graph.json untouched
RESULT: TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh -> PASS grapple_roll_memory_test, PASS bjj_match_test, PASS bjj_mat_test, PASS file_limits_test

GROUNDFIX6 DONE
