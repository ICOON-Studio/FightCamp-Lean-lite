# GROUNDFIX5 - time ONE authoring pass on the DATA (S602; Ziva)

`ops/research/TASK_GROUNDFIX5.md`: author pos_99 to <= 2.0 cm parked on the PURE arm (GROUNDFIX4's instrument: both display
layers off, step pinned), then 989 on the new pos_99 (parked <= 2.0, torso <= 3, pop <= 3, joins <= 1 cm), with a clock
(minutes per pass, passes per piece) and a re-projection for GROUNDFIX4's 186 failing moves. Nothing enters the game:
nothing in `scripts/` reads `assets/grapplemap/authored/` (grepped) - the authored lookup is `tools/groundfix1_check.gd`'s own.
Branch `ziva/groundfix5` off origin/main b0e8e4e30. Five passes at most per piece; if the bar is not met, STOP and say what blocks.

## Result

- **pos_99: to the bar.** 7.4 cm parked -> **1.0 cm, torso 0.0, pop 0.0 -> PASS** (author's max joint moved 11.3 cm; the pair
  separated 2.5 cm each along the deepest limb-in-torso normal; the four limb keys GROUNDFIX1/2 had tuned stay on top).
  Contact kept: blue's left forearm still 1.0 cm inside red's trunk (touch 100 % of frames), red's left forearm came back to
  1.8 cm (was 4.7 inside); the deepest drawn joint is 0.027 m, nobody is under the mat (no bar measures the mat - the probe did).
- **989: not met, and it is BLOCKED, not slow.** 6.3 -> **3.9 cm parked (forearmR 2.10 s), torso 0.0, pop 0.0**; the join
  pos_99 -> 989 start is **0.001 m** (bar 1 cm, met). The residual is 989's **last ~0.2 s**, and its number is **position 62's
  own**: id=62 alone reads **parked 4.5 cm (forearmR)** on the pure arm. 989 is the map's transition `from 99 to 62` ("shrimp
  escape", 5 keyframes): its first keyframe is pos_99 (corrected by `start_pos`), **its last keyframe is position 62's pose** -
  a position outside this task's contract (OWNS: 989.json, pos_99.json only). And no authored key can reach a move's last
  keyframes: `tools/groundfix1_author.py channel()` bends every offset back to zero at `us[0]` and `us[-1]`, so **the offsets of
  every channel are 0 at a move's first and last keyframe by construction** (measured: the last frame reads 4.5 cm in all three
  989 states, p0 / p1b / p1c).

## What the numeric work actually turned on

1. **The pair's separation is the lever, and the suggestion loop never proposes it.** For a limb-in-trunk violation the
   suggester keys the *limb* (the deepest one, "along the trace normal"); four passes of that on pos_99 read 7.4 -> 6.3 -> 5.6
   -> 5.5 -> 5.4 and stall (the elbow channel has no radial freedom: the author re-solves the elbow on the two-bone circle of
   (shoulder, wrist), so its distance from the shoulder-wrist chord is fixed and only the *bend plane* is keyed). A pass that
   separates the two men - the rule GROUNDFIX2 already used for a *torso-in-torso* violation, "half the depth on each man" -
   took pos_99 from 5.4 to 1.0 in one go, and cleared 989's mid-move from 4.7 to 2.4-2.8.
2. **Who goes which way is by OWNER, not by man index.** The trace's `n` is the unit vector from the closest point on the
   *other man's body* axis to the closest point on *this man's limb* axis. So the limb's owner must move along **+n** and the
   trunk's owner along **-n**; do it the other way round and the pair closes by the full offset (measured: 989's 5.2 -> 9.6,
   and 4.7 -> 9.7 in the mid-move - exactly the 5 cm that was applied backwards).
3. **The bar is a pair-level bar.** Everything above is a *replacement* for what GROUNDFIX4 turned OFF: the loose
   `GrapplePlayer` placement used to move the men apart ~5-10 cm in the game arm, which is why GROUNDFIX2's drawn-arm numbers
   looked like passes. On the data, that separation has to live in the data.

## The clock (machine wall-clock, measured; the seat's own reading of the trace not included in the seconds)

One **authoring round** = write keys -> `groundfix1_author.py` -> `groundfix1_check.gd` measure. A round with a trace and a
`--suggest` is the slow one. Measured: **4 s** for author+measure, **8-9 s** for trace+suggest+author+measure. Seat time per
round (reading the trace, choosing the keys, reading the result) ran **~2-3 min** - that, not the seconds, is what a clock of
this work has to budget.

### pos_99 (a POSITION: one keyframe, measured held 0.5 s)

| # | round | parked | verdict |
|---|---|---|---|
| 1 | loop pass 1: suggest the full depth onto the named limb (4 keys) | 6.3 | fail |
| 2 | loop pass 2 | 5.6 | fail |
| 3 | loop pass 3 | 5.5 | fail |
| 4 | loop pass 4 | 5.4 | fail |
| - | 2 diagnostics: drop the wrist key (8.9) / drop the elbow key (7.6) | - | proves the two channels fight and neither alone works |
| 5 | hand pass: lay the forearm ALONG red's trunk (wrist moved 22.7 cm, elbow plane hinted) | 7.0 | worse, discarded |
| 6d | diagnostic D1: red's whole body 5 cm along -n (away) | 1.0 | PASS (the lever appears) |
| 7d | diagnostic D2: 2.5 cm each | 1.0 | PASS |
| 8 | candidate a: the separation ONLY (no limb keys, 2 keys) | 5.6 | fail - the limb keys were doing 2 cm of the work |
| 9 | **candidate b: the 4 limb keys + the separation (6 keys) - KEPT** | **1.0** | **PASS** |

11 authored+measured copies, **44 s of machine wall-clock**, plus 4 traces (16 s) and 3 geometry probes (15 s).
**= ~1.5 min of machine per position, ~2-3 min of seat per pass, 5 passes to the bar only if the body lever is known from the
start; 4 loop passes do not get there.**

### 989 (a MOVE: 15 keyframes, 2.27 s, from 99 to 62)

| # | round | parked | verdict |
|---|---|---|---|
| 0 | baseline on the new pos_99 (GROUNDFIX2's 18 keys + `start_pos`) | 5.2 (forearmR 1.93 s) | - |
| - | diagnostic: no keys at all, the position's correction only | 6.3 (forearmR 1.13 s) | the 18 keys are worth 1.1 cm on the data |
| 1 | the separation at u1.5 and u3.5, owners inverted | 9.6 | worse (the trap in item 2 above) |
| 2 | **the separation at u1.5 / u3.5, owners correct + the 18 keys - KEPT** | **3.9** (forearmR 2.10 s) | mid-move 2.4-2.8 (at the bar), the tail 4.5 = pos 62 |
| 3 | the separation only (no limb keys) | 4.0 | the limb keys help the mid-move (2.8 vs 4.6) |

5 authored+measured copies, **20 s of machine wall-clock**, ~12 min of seat. The bar is not reachable inside the contract:
**989's floor is position 62's own 4.5 cm.** The next round would be `assets/grapplemap/authored/pos_62.json` (a position, ~1
pass by the pos_99 recipe), not more keys on 989.

## The re-projection for GROUNDFIX4's 186 failing moves (depth bands 59 / 80 / 47 at <= 10 / 10-15 / > 15 cm)

The clock above, plus one thing the bands do not contain:

- **Every move is bounded below by the two POSITIONS at its ends.** 989 could not pass at any price because its last keyframe
  is position 62's pose (4.5 cm alone) and the authoring channels are zero at a move's ends. Positions must be authored first:
  **601 positions, ~1 pass each** (a separation along the deepest normal, 4 s of machine + ~2-3 min of seat each) - the
  positions' own fails set every move's floor.
- **Then the moves**, with the separation keyed at the worst u's of the violation band (a stretch needs *two* keys, e.g. u1.5 +
  u3.5: between two equal keys the offset holds, and both ends still go to zero), plus the limb keys where they help:
  ~1-2 passes per move for the <= 10 cm band, 2-3 for 10-15, 3+ for > 15 (whose ends are usually deep positions too).
- **The only sane path to the whole library is to teach the lever to the suggester** (`tools/groundfix1_author.py`, not in this
  task's contract): the rule it already applies to a torso-in-torso violation - "half the depth on each man" - extended to
  limb-in-torso violations, with the owner rule in item 2. Then one automated pass per piece:
  601 positions + 186 moves ~ 800 rounds x ~8 s = **~1.8 h of machine**, plus the seat's review of the pass/fail sweep
  (`--count`). By hand, at 2-3 min of seat per pass, the same work is 2-3 passes x 787 x 2.5 min ~ **60+ h of seat** - the
  clock says automate, or author only the positions.
- **Open integration question (not this task's to settle):** nothing in the game reads `assets/grapplemap/authored/` today, and
  the game arm keeps the placement layer ON, whose own correction is computed from the interpenetration. If these authored
  files are ever wired into the game, that placement should shrink to nothing where the data now holds the contact - the
  orbit tool's `game=1` arm is the instrument for that, and it has no authored lookup, so it must first be given one.

## Evidence / artifacts

- `docs/groundfix5/keys_pos99.json` (6 keys, the kept pos_99 spec), `docs/groundfix5/keys_989_final.json` (22 keys, the kept
  989 spec), `docs/groundfix5/keys_pos99_p4.json` (the loop's stall state, for the record).
- `docs/groundfix5/trace_pos99_p0..p4.txt`, `docs/groundfix5/trace_989_p0.txt`, `docs/groundfix5/trace_989_p1.txt` (the
  GF_TRACE lines the tables above come from).
- `docs/groundfix5/stills_before/` and `stills_after/` (top + side at 1.00 s and 2.10 s, hidden desktop, opened): contact kept,
  nobody visibly inside the other, the shrimp escape reads the same; the before/after difference is 2-17 cm and is at the edge
  of visibility at these camera distances (GROUNDFIX2 saw the same).
- Regression on the authored pair: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh
  tools/run_tests.sh` -> 4/4 PASS (the authored pos_99 does not disturb the ground gate).

## How to make it again

    G="$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe"
    python tools/groundfix1_author.py docs/groundfix5/keys_pos99.json          # -> assets/grapplemap/authored/pos_99.json
    python tools/groundfix1_author.py docs/groundfix5/keys_989_final.json      # -> assets/grapplemap/authored/989.json
    python ops/Tools/godot_slot.py run --who groundfix5 -- "$G" --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=99 authored=res://assets/grapplemap/authored/pos_99.json nofilm=1
    python ops/Tools/godot_slot.py run --who groundfix5 -- "$G" --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=989 authored=res://assets/grapplemap/authored/989.json [trace=1] nofilm=1
    python tools/groundfix1_author.py --join assets/grapplemap/authored/pos_99.json assets/grapplemap/authored/989.json start
    python ops/Tools/godot_slot.py run --who groundfix5 -- python tools/hidden_desktop.py run --timeout=300 "$G" --path . \
        --windowed --resolution 1280x720 --audio-driver Dummy --script res://tools/groundfix1_check.gd -- \
        id=989 authored=res://assets/grapplemap/authored/989.json stills=1.0,2.1 out=docs/groundfix5/stills_after
    (the before arm: `git show b0e8e4e30:assets/grapplemap/authored/pos_99.json` to a temp file, point a copy of the 989 keys'
     `start_pos` at it, author to temp - the numbers then read 6.3 (forearmR 0.60 s), the task's RED_TEST number)

## RESULT lines

RESULT: tools/groundfix1_check.gd id=99 (main, pure arm, before) -> GROUNDFIX1_CHECK FAIL 99 torso 0.7 cm, parked 7.4 cm (upperarmL 0.00s), pop 0.0 cm
RESULT: id=99 authored pos_99 (GROUNDFIX5, 6 keys: 4 limb + 2.5 cm of pair separation each way) -> GROUNDFIX1_CHECK PASS 99 torso 0.0 cm, parked 1.0 cm (forearmL 0.00s), pop 0.0 cm
RESULT: id=989 authored on main's pos_99 (GROUNDFIX2 keys, before) -> GROUNDFIX1_CHECK FAIL 989 torso 0.7 cm, parked 6.3 cm (forearmR 0.60s), pop 0.0 cm (the task's RED_TEST number, confirmed)
RESULT: id=989 authored (GROUNDFIX5: new pos_99 + the pair's separation at u1.5/u3.5 + the 18 keys) -> GROUNDFIX1_CHECK FAIL 989 torso 0.0 cm, parked 3.9 cm (forearmR 2.10s), pop 0.0 cm (bar 2.0: NOT MET)
RESULT: id=62 alone (the map's own, pure arm) -> GROUNDFIX1_CHECK FAIL 62 torso 0.0 cm, parked 4.5 cm (forearmR 0.00s), pop 0.0 cm (= 989's last keyframe, and 989's residual)
RESULT: the join pos_99 -> 989 start -> GROUNDFIX2_JOIN max 0.001 m, mean 0.000 m (bar 1 cm: met)
RESULT: the clock -> 16 authored+measured copies in 1.6 min of machine wall-clock (4 s author+measure, 8-9 s with a trace), 2-3 min of seat per pass; pos_99 needed 5 passes to the bar (4 loop passes stall at 5.4), 989 3 passes to its floor
RESULT: what blocks 989 -> its last keyframe is position 62's pose (4.5 cm parked alone) and every authored offset channel is 0 at a move's first and last keyframe (`channel()` bends to `us[0]`/`us[-1]`); position 62 is outside this task's contract
RESULT: the re-projection -> positions first (601 x ~1 pass), then moves by band (~2-3 passes); by hand ~60+ h of seat, automated (the separation rule added to the suggester) ~1.8 h of machine + the sweep review
GROUNDFIX5 DONE
