# GROUNDFIX7 - the head / face lever, the last positions, then the MOVES' own keys (S603; branch `ziva/groundfix7`)

`ops/research/TASK_GROUNDFIX7.md`, off `origin/main` (GROUNDFIX6 merged, 6e943f161). Kind: an authoring-tool change + two automated
sweeps on the data. **Nothing enters the game**: no script under `scripts/` reads `assets/grapplemap/authored/` (grepped: only
`tools/groundfix1_check.gd` and `tests/grapple_roll_memory_test.gd` name a file there). `scripts/grapple/`, `assets/grapplemap/
graph.json` and `GrappleMap.txt` untouched; the worktree's local `project.godot` change left alone. Committed in steps by pathspec,
pushed, never merged (fd55f0458, 78a7505c4, c456fd5de, e3bb1f80a).

## The result in plain words

- **The head / face lever is real and measured.** A head-, face- or neck-in-body trace line now competes for the PAIR'S SEPARATION
  like a limb does (before it was listed and never keyed: on a position whose worst violation WAS a head, the one separation of
  that u was picked by another limb and the head had no answer at all), and where the separation alone leaves that head over the
  park bar, one more key turns the head away. **12 of the 23 filed position copies that carry a Head key fail when it is stripped**:
  the turn is what carries them, not the separation that came with it.
- **The last positions: 56 of the 94 GROUNDFIX6 could not pass now pass** (5 passes instead of 3), machine only, **40.5 min**,
  median **25.6 s a position**; 56 `pos_<id>.json` filed. **The position layer is 165 of 203** (GROUNDFIX6's 109 + these 56).
  The sweep restarted from the map's own recording (only `pos_376` from GROUNDFIX2's file), so nothing of GROUNDFIX6's stalled
  staged state is being credited.
- **The 27 positions blocked by a head / face are 19 of 27 done** (70%), 10 of them carried by a Head key. Two of the 38 that still
  fail are blocked by a head or a face; the rest are limbs.
- **What still blocks the 38 positions:** the deepest parked part is a forearm (16), a thigh (10), a shin (5), an upper arm (5), a
  head or a face (2); median parked down from 9.4 to **3.6 cm** (37 of the 38 improved, 1 worse) - deep multi-part stacks (up to
  17.1 cm), not the clock. 4 of the 38 are over the torso bar as well, and so are **57 of the 106 moves** that still fail (where a
  limb is the parked part, the two bodies' trunks are usually over their own bar: the stack, not the limb).
- **The moves: the brief's set (both ends authored positions, still failing) 72 -> 40 pass** in 3 passes, median **26 s a move**;
  the 74 with one authored end add **25 more** (median 23 s). **65 move files filed**, 18 of them carrying a Head key. Positions
  alone carry 15 of the 161 moves whose ends are authored.
- **The 195 in their final state: 89 pass** (65 on their own move keys + 15 on the authored positions at their ends + 9 the map's
  own). GROUNDFIX6 recorded 18 and the count 9. The 106 that still fail are forearm 39, thigh 29, upper arm 18, head / face / neck
  14, shin / foot 6; median parked **12.0 cm**, 75 of them over 10 cm.
- **The clock: ~2.3 h of machine** for the whole round (positions 40.5 min + moves 55.3 + the moves on their positions alone 21.2
  + the 195 re-count 3.3 + the unit checks and their exploration, the head-key control and the sheets ~16). By hand at 2-3 min of
  seat a pass that is days.
- **Kept as they were or better**: `pos_99.json` (GROUNDFIX5, untouched), `pos_376.json` (GROUNDFIX2, untouched - it reached 5.9 cm
  in this sweep's last staged state and never passed, so nothing was filed over it), `1359.json` (GROUNDFIX2, untouched, still
  fails), and **`989.json` now reads 1.7 cm PASS** where GROUNDFIX5 left 3.9 (its keys are the same 22; what changed is that its
  `end_pos` records GROUNDFIX6's `pos_62`, authored by that round).

## Step 0 - the RED test (before the change)

`tools/groundfix1_check.gd` on three of the 27 head / face positions on main's tools (389d7347c), pure arm, headless:
**119 FAIL parked 5.4 cm (head), 22 FAIL 10.7 cm (upperarmR), 135 FAIL 8.5 cm (head)**; `--suggest` on their traces proposes
**0 / 4 / 9 keys and no head, face or neck key at all**, and says so itself: `NOT KEYED head man0 5.4 cm; NOT KEYED head man1
2.6 cm; NOT KEYED face man1 5.4 cm` (119) and `NOT KEYED neck man0 3.3 cm; NOT KEYED head man1 8.5 cm` (135). The whole record is
`docs/groundfix7/red_test.txt`.

## Step 1 - the head / face lever (OWNS `tools/groundfix1_author.py`)

- **The head parts join the separation.** `head`, `face` and `neck` in a trace line are no longer skipped: they take the same
  GROUNDFIX6 owner rule (the limb's owner `+n`, the trunk's owner `-n`, one separation per blocked u, the deepest violation there,
  half its depth minus contact on each man). On pos_135 that is visible immediately: the separation moves from 3.4 cm (a forearm at
  7.4) to **3.9 cm (the head at 8.5, now the deepest)**.
- **The neck turn.** Where the separation alone leaves a head or a face inside by more than the park bar, ONE more key turns the
  head away: a `Head` key moves the data's Head joint **square to the data's own neck->head axis** (`perp(n, axis)`), by the
  leftover minus contact, capped at 3 cm a pass - and **never written when the push is nearly along that axis** (a translation
  along the neck changes the aim not at all, and the drawn head would not move: `HEAD_PERP_MIN 0.30`). The rig's aim solve turns
  the neck and the head to follow, so the head leaves and the face comes round with it. The leftover is estimated from the trace
  itself: `left = depth - (sep_depth - contact) * max(n_sep . n, 0)`, i.e. what the separation of that u actually takes off THIS
  violation ("only if the separation alone leaves it inside"). "eyes decide" still governs the LOOK: this is interpenetration
  only, and no face key is ever written on its own.
- **The unit check** (`tools/groundfix7_sweep.py head-unit`, `docs/groundfix7/head_unit.json`; each position: measure -> suggest ->
  author -> measure, plus the SAME suggestion with its Head keys stripped as the control):
  - **pos_110: with the lever 1.4 cm PASS, the control 7.1 cm FAIL.** The turn is the difference between passing and not.
  - **pos_170: with the lever 3.7 cm (face), the control 5.6 cm (head).** Helps, still above the bar at one pass.
  - **pos_246: with the lever 9.2 cm (forearmL), the control 6.5 cm.** The honest counter-example: that head, turned away from one
    man's part, sat down on the other man's forearm, and the parked number got worse for that pass. There is no head key it can
    write that is free of the other body - which is why a pass re-traces and re-suggests (pos_246 is still one of the 38).
- **The control over the whole position sweep** (`tools/groundfix7_moves.py headneeded`, `docs/groundfix7/head_needed.json`):
  of the **23 filed copies that carry a Head key, 12 fail with those keys stripped** (96, 110, 152, 170, 213, 238, 287, 342, 441,
  453, 532, 583) and 11 pass either way (the separation alone answered them; pos_110's file has 2 Head keys, and stripping them
  reads 7.1 cm).
- The `Head` key is also in `--uend <n>`'s company: a move's keys are clamped against its last ORIGINAL keyframe index, which the
  trace's own GF_INFO count cannot give once the copy carries inserted keyframes (`--uend` is passed by the move sweep).

## Step 2 - the last positions (OWNS `tools/groundfix6_sweep.py`, `tools/groundfix7_sweep.py`)

`positions` re-runs GROUNDFIX6's 94 failures with **5 passes** (was 3), exactly GROUNDFIX6's loop (trace IS the measure), one Godot
job at a time through `ops/Tools/godot_slot.py`, `assets/grapplemap/authored/pos_<id>.json` written only where it passes:

| the sweep | positions | passing before | passing after | machine |
|---|---|---|---|---|
| GROUNDFIX6 round 1 + 2 (3 passes) | 203 | 21 | 109 | 86.7 min |
| **GROUNDFIX7 (5 passes, the head / face lever)** on its 94 failures | 94 | **0** | **56** | **40.5 min** |
| **the position layer after both** | 203 | 21 | **165** | **127.2 min** |

- **56 files filed**, all of them from a state this round authored; **93 of the 94 started from the map's own recording**
  (`pos_376` from GROUNDFIX2's file). The 56 passers: median parked **9.2 cm -> 0.7 cm**.
- **The passes were the lever more often than the head key**: **85 of the 94 used 4 or 5 of the 5 passes** (52 used all 5).
- **The 27 positions GROUNDFIX6 named as blocked by a head or a face: 19 pass now (70%)**, 10 of them carrying a Head key
  (96, 110, 119, 170, 213, 225, 238, 253, 441, 532); the 8 that still fail are 135, 204, 246, 290, 344, 368, 484, 488.
- **The 38 that still fail after 5 passes**: median parked **3.6 cm** (was 9.4), **37 improved / 1 worse**; the deepest part is a
  forearmL / forearmR (8 each), thighL (6), shinL / thighR (4 each), upperarmR (3), upperarmL (2), shinR / head / face (1 each);
  **4 are over the torso bar as well**. Median 25.6 s a position.

## Step 3 - the moves (OWNS `tools/groundfix7_moves.py`)

Positions first, moves after - never interleaved: every move is traced and measured with the authored positions **laid on its ends**
and its keys suggested on top of whatever authored keys it already has (989's GROUNDFIX5 keys are the base, not a rewrite).

- **The moves on their positions alone, re-measured after the positions were final** (`posonly`, 21.2 min): of the 186 failing
  moves, **161 now have an authored position at an end** (was 106) and **15 pass on the positions alone** (was 9 of 106).
- **The brief's set - both ends authored positions and still failing: 72 moves -> 40 pass**, at most 3 passes, **28.6 min**,
  median **26 s a move**. `assets/grapplemap/authored/<move id>.json` written only where the move passes.
- **Beyond the brief: the 74 with one authored end -> 25 more pass** (26.7 min, median 23 s); reported separately because the
  position layer only reaches one end of those. 146 swept, **65 filed**, **18 of the filed move copies carry a Head key**.
- **989** passed on its first measure (positions at both ends + GROUNDFIX5's own keys): **1.7 cm PASS**, filed (was 3.9).
  **1359** (GROUNDFIX2's 136-key hard move) failed all three passes (torso 11.7 cm, pop 31.3 cm on the last one) - **its file was
  not touched**.
- Where a move fails, the trace's own numbers go into `docs/groundfix7/moves.json`: 81 of the 146 fail, median parked 5.6 cm, the
  worst part a forearmL (15), forearmR (12), upperarmL (11), thighL / thighR (10 each).

## Step 4 - the 195 in their final state

Every one of GROUNDVIEW1's 195, in the state it will be in if this lands: its authored move file where one exists (this round or
earlier), else its authored positions at the ends, else the map's own recording (the count's number):

| the 195 | moves | pass |
|---|---|---|
| on their own move keys (65 filed; 989 the earlier one) | 66 | **65** |
| on the authored positions at their ends (no move keys) | 95 | **15** |
| the map's own recording (the count's own number) | 34 | **9** |
| **all 195** | 195 | **89** |

- GROUNDFIX6's own re-count reads 18 of 195 (9 of them on positions alone, 9 the count's); the count itself is 9 of 195. **89 now.**
- **What blocks the 106 that still fail**: the parked part is a **forearm (39), a thigh (29), an upper arm (18), a head / face /
  neck (14), a shin (4) or a foot (2)**; **57 of them are over the torso bar as well** (the two-body stack, not the limb). Median
  parked **12.0 cm**, 75 over 10 cm - the deep multi-part stacks GROUNDFIX6 named, now with the positions under them fixed.
- **25 of the failures have no authored end at all** (both their positions are among the 38 the position layer could not pass):
  those cannot move until those positions do.

## Step 5 - the look (VISUAL)

Ten MOVES picked at random from the 65 filed (seed 7): **1392, 1039, 1077, 2077, 632, 640, 1743, 1277, 731, 1064**, each filmed at
its **middle frame**, and the **5 "new head / face" positions** (the passers whose GROUNDFIX6 blocker was a head or a face):
**22, 96, 110, 119, 170**. Top and side stills at 1280x720 on the hidden desktop (`tools/hidden_desktop.py` through `godot_slot`),
then `docs/groundfix7/sheet_top.jpg` and `sheet_side.jpg` (15 tiles each) and `sheet_zoom.jpg` (the four tightest - move 640,
move 1039, move 731, pos 119 - at 640x360 in both views).

Opened and read by me, tile by tile: **contact kept** in all fifteen (they are takedown scrambles, back control, leg entanglements
and guard positions, both bodies wrapped around each other), **nobody through the mat** in any side view (every body rests on the
blue mat with its shadow; the two inverted tiles, 731 and 632, hang off the other man, not off the floor), **no limb stretched or
bent backwards** (the author still solves every limb on its two-bone circle with the map's own lengths; knees and elbows bend the
right way in every tile), and **no head through a body** - the closest pair, pos 119, are the two heads meeting on the mat, and the
check agrees: parked 0.0 cm. No tile shows a limb inside the other man.

## What the numbers say about the rest of the library

- **The position layer is four fifths done by machine** (165 of 203) in 2.1 h across both rounds; the 38 left are deep stacks whose
  worst part is a forearm or a thigh, four of them with the torso over its bar as well, and one position per pass can only be moved
  by the one separation the trace's deepest violation picks. **One separation per u is now the binding limit**, not the head rule
  that was the point of this round.
- **The head / face lever pays exactly where it was expected and nowhere else**: 12 position files and 18 move files carry a Head
  key, 12 of the 23 position passers need it, and the 27 head / face positions are 19 done. Where the separation already answers,
  the key is written and harmless; where the head is turned onto another limb (246) the next pass has to clean it up.
- **The moves are now the bulk of the work**: 65 of 146 filed. Their remaining failures are not the ends any more (15 of 161 pass
  on positions alone, and 25 of the 106 have no authored end) but the middle of the move: the keys a move needs at its own
  keyframes, 3 passes deep at a median of 26 s a move. **The mid-move keys are what a second move round should spend on**
  (probably: more passes, and a separation per keyframe rather than per quarter).

## Evidence / artifacts (in the repo)

`docs/groundfix7/red_test.txt` (step 0), `head_unit.json` (step 1's unit check + the control), `head_needed.json` (the stripped
control over the filed passers), `positions_before.json` (GROUNDFIX6's 94), `sweep.json` (every position: its state at each pass,
its numbers, its final), `posonly.json` (the moves on their final positions), `moves_set.json` (the two sets), `moves.json` (every
move: each pass, its final, its clock), `final195.json` (step 4, move by move), `sheet_top.jpg` / `sheet_side.jpg` /
`sheet_zoom.jpg` (step 5). `assets/grapplemap/authored/`: **212 files** - 56 new `pos_*.json` this round, 64 new move files +
`989.json` refiled, and GROUNDFIX2/5's `pos_99`, `pos_376`, `1359` untouched. Outside the repo (scratch
`E:/FightCamp/tmp/groundfix7/`, not committed): every trace, every keys spec and staged copy, the logs, and the 30 full-size
stills.

## How to make it again

    G="$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe"
    python tools/groundfix7_sweep.py head-unit 110 170 246              # step 1: the lever and its no-head-key control
    python tools/groundfix7_sweep.py positions docs/groundfix7/positions_before.json --passes 5   # step 2, 94 positions, ~41 min
    python tools/groundfix7_moves.py headneeded                          # which filed passers need their Head key
    python tools/groundfix7_sweep.py posonly docs/groundfix6/fails.json  # the moves on their final positions, ~21 min
    python tools/groundfix7_moves.py sweep docs/groundfix7/posonly.json --passes 3 --ids <the two sets>   # step 3, ~55 min
    python tools/groundfix7_sweep.py final195                            # step 4, the 195 in their final state, ~3 min
    python tools/groundfix7_moves.py sheets --n 10 --seed 7 --head-n 5    # step 5, the sheets, ~4 min
    TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh

A single position or move by hand (the same three commands the sweeps run):

    python tools/groundfix1_author.py --suggest <trace> [--base <keys>] --out <keys> [--pos 1] [--uend <n>]
    python tools/groundfix1_author.py <keys>          # "out" inside the spec says where it goes
    python ops/Tools/godot_slot.py run --who groundfix7 -- "$G" --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=<id> authored=<path> trace=1 nofilm=1

## RESULT lines

RESULT: tools/groundfix1_check.gd on 3 of the 27 head / face positions on main (RED) -> 119 FAIL parked 5.4 cm (head), 22 FAIL 10.7 cm (upperarmR), 135 FAIL 8.5 cm (head); --suggest proposes 0 / 4 / 9 keys and NOT ONE head, face or neck key ("NOT KEYED head man0 5.4 cm; NOT KEYED face man1 5.4 cm" on 119)
RESULT: the head / face lever (tools/groundfix1_author.py --suggest) -> head, face and neck lines take the pair's separation (the GROUNDFIX6 owner rule; pos_135's separation 3.4 -> 3.9 cm, now the head's own), plus one Head key square to the data's neck->head axis where the separation leaves a head or face over the 2 cm bar (capped 3 cm a pass, never written when the push is along that axis)
RESULT: the unit check (docs/groundfix7/head_unit.json) -> pos_110 with the lever 1.4 cm PASS vs the control (Head keys stripped) 7.1 cm FAIL; pos_170 3.7 cm (face) vs 5.6 cm (head); pos_246 9.2 cm vs 6.5 cm - that pass the turned head sat on the other man's forearm (an honest counter-example the passes recover)
RESULT: tools/groundfix7_moves.py headneeded -> of the 23 filed position copies carrying a Head key, 12 FAIL with those keys stripped (96, 110, 152, 170, 213, 238, 287, 342, 441, 453, 532, 583): the neck turn is what carries them
RESULT: tools/groundfix7_sweep.py positions (the 94 GROUNDFIX6 failures, 5 passes, the head / face lever in) -> passing before 0, after 56, 40.5 min of machine, median 25.6 s a position, 85 of the 94 used 4 or 5 of the 5 passes; 56 pos_<id>.json filed; 93 of the 94 started from the map's own recording
RESULT: the position layer after this round -> 165 of 203 pass (GROUNDFIX6's 109 + these 56); the sweep's own 56 passers: median parked 9.2 cm -> 0.7 cm
RESULT: the 27 positions GROUNDFIX6 named as blocked by a head or a face -> 19 of 27 pass now (70%), 10 of them carrying a Head key (96, 110, 119, 170, 213, 225, 238, 253, 441, 532); the 8 left are 135, 204, 246, 290, 344, 368, 484, 488
RESULT: the 38 positions that still fail after 5 passes -> median parked 3.6 cm (was 9.4), 37 improved / 1 worse; the deepest part forearmL / forearmR (8 each), thighL (6), shinL / thighR (4 each), upperarmR (3), upperarmL (2), shinR / head / face (1 each); 4 over the torso bar as well
RESULT: tools/groundfix7_sweep.py posonly (the 186 failing moves on their FINAL authored positions, no move keys) -> 161 have an authored end (was 106) and 15 pass on the positions alone (was 9 of 106); 21.2 min
RESULT: tools/groundfix7_moves.py sweep, the brief's set (both ends authored positions and still failing) -> 72 moves, 40 pass in at most 3 passes, 28.6 min, median 26 s a move; the 74 with one authored end -> 25 more pass (26.7 min, median 23 s); 65 move files filed, 18 carrying a Head key
RESULT: move 989 (GROUNDFIX5's) -> 1.7 cm PASS on its first measure (positions at both ends + its own 22 keys), filed where GROUNDFIX5 left 3.9 cm; pos_99.json and pos_376.json (GROUNDFIX2/5) and 1359.json (GROUNDFIX2, still failing: torso 11.7 cm, pop 31.3 cm) untouched
RESULT: tools/groundfix7_sweep.py final195 (every one of the 195 in its final state) -> 89 of 195 pass: 65 on their own move keys, 15 on the authored positions at their ends, 9 the map's own (GROUNDFIX6 recorded 18, the count 9); 3.3 min
RESULT: what blocks the 106 that still fail -> forearm 39, thigh 29, upper arm 18, head / face / neck 14, shin 4, foot 2; 57 are over the torso bar as well; median parked 12.0 cm, 75 over 10 cm; 25 of them have no authored end at all (both ends are among the 38 positions)
RESULT: the clock -> positions 40.5 min + moves 55.3 + the moves on their positions alone 21.2 + the 195 re-count 3.3 + the unit checks and their exploration, the head-key control and the sheets ~16 = ~2.3 h of machine for the round
RESULT: docs/groundfix7/sheet_top.jpg + sheet_side.jpg (10 random filed moves at their middle frame, seed 7: 1392, 1039, 1077, 2077, 632, 640, 1743, 1277, 731, 1064, and the 5 new head / face positions 22, 96, 110, 119, 170) + sheet_zoom.jpg (the four tightest) -> opened: contact kept in all fifteen, nobody through the mat, no limb stretched or bent backwards, no head through a body; pos_119 the closest, its heads meeting on the mat at parked 0.0 cm
RESULT: nothing enters the game -> no script under scripts/ reads assets/grapplemap/authored/ (grepped); scripts/grapple, assets/grapplemap/graph.json and GrappleMap.txt untouched; the worktree's project.godot change not committed
RESULT: TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh -> PASS grapple_roll_memory_test, PASS bjj_match_test, PASS bjj_mat_test, PASS file_limits_test

GROUNDFIX7 DONE
