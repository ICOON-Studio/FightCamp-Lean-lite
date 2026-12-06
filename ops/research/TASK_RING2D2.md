# RING2D2 - the real ring, round 2: why ring fights go the distance, the pressure fighter in time mode, real distances (S602; node only)

Kind: rules probe (JavaScript, the ring engine RING2D1 built; nothing ON in fight4).
Model: any strong coding agent (Arena). Discipline: card-fight rules balance on a geometric ring.
Starts when ops/research/RINGNUM1_JOHN_JOHN.md (John's real distances, times and steps) is on main.

## Why
His direction (5 Dec, ops/research/RINGCLICK_SCOPE_S601.md - read it whole): build the turn by clicking the men on a real ring with
sweet spots and a turn whose size can change; he approved the drawn screen (Q-S294-409 "Hidden, icon opens", "we need the strip").
RING2D1 (proto/twohands/docs/RING2D1_RESULT.md - read it whole; merged b7eab25b5) built the engine and measured it:
- PASS: fixed-plan grid <= 17%, thinking premium 96.9-99 (fight4 93.5), no distance band over 55%.
- FAIL: early endings 25-31% against fight4's 52.4 in EVERY ring arm; time and carry put press at 30-32 and out at 67-69.
- The angle switch (rear hand out of line -10 hit) was the biggest balance lever; the 150 cm / 60 cm sweet spots were guesses.
IGNORE RING2D1's "Owner's feel" section: no person played it.

## The task
1. TRACE the early-ending gap before changing anything: on the same seeds, fight4 v ring slots (sweet spots off, then on), count per
   bout knockdowns, damage dealt per landed punch, landed punches per round, and the share of punches thrown off their sweet spot.
   Say which of these explains the gap (the fall-off "never below half"? the house bots' reserve pacing? the outboxer escaping?).
2. REAL NUMBERS (John's answer, ops/research/RINGNUM1_JOHN_JOHN.md - every row is tagged H measured / M single source / L his
   estimate; prefer H and M, and say where you used an L): his distances are TOE OF THE LEAD FOOT TO THE TARGET, the ring engine
   measures between the men's centre points - write the conversion you use (stance length, torso depth) in the result before using
   any of them. Then replace the guessed sweet spots, widths, step lengths and card times with John's (cite the table row for each), the
   reach shift per 10 cm, and the off-line rear hand from his angle answer. Keep RING2D1's numbers as a named arm for comparison.
3. ONE fix for the early-ending gap aimed at the cause step 1 found (a rule or a size, never both at once), and for press in time mode
   (the pressure fighter's way to cut the ring: his step lengths, a cut-off step, or the outboxer's time price for backing up).
   Three sizes at most for each; report each.
4. Arms: slots+angle, time+angle, carry+angle, each with RING2D1's numbers and with John's numbers, each with the fix. Same population
   (Chaser / Outboxer / Reader, never identical), 288 bouts an arm, a second seed on any arm within 3 points of a bar.

## Bars (two-sided)
Early endings within 5 points of fight4 on the same seeds; every style 45-55 (pooled over two seeds); best fixed plan <= 60%;
thinking premium >= fight4's; no distance band over 70%.

## Feedback loops
- Damage -> hurt -> less time -> fewer punches: the 2-light floor and the answerer's immunity stay. Print turn sizes late in fights.
- A faster finish -> shorter fights -> less time for the outboxer's distance: print rounds a bout and the outboxer's share by round.
- One-rep trial (20 bouts, slots + angle with John's numbers) first.

## Contract
OWNS: proto/twohands/core/ring2d_*.mjs, proto/twohands/tools/ring2d_*.mjs, docs/RING2D2_RESULT.md, docs/ring2d2/**.
RED_TEST: a new ring2d_test case: each of John's numbers is the one the engine uses (red: RING2D1's guesses).
REGRESSION: `node proto/twohands/tools/ring2d_test.mjs` (arm 0 parity with fight4 on 200 bouts) and `node proto/twohands/core/fight4_check.mjs` pass unchanged.
VISUAL: none (rules only).

## Rules
Node only, never Godot, no .gd file, nothing in fight4_rules.mjs changes. No "feel" or "fun" section: a rules round is scored on
balance and depth only. Never delete, skip or loosen a test. Your own arena/ branch, a pull request, never merge.

## End
docs/RING2D2_RESULT.md: the trace, the numbers used (with John's rows), every arm against every bar, the fix and its sizes, which turn
mode you would build the click page on and why. RESULT lines; last line `RING2D2 DONE` or `RING2D2 FAILED: <reason>`.
