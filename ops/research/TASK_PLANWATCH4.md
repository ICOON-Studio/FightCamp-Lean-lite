# PLANWATCH4 - is the novice plan still solved when every AI corner scouts? (S596, PLANWATCH3 rec 1)

Kind: probe (greybox numbers; no page, no fight4 edit). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance on the fight4 rules).
Read first: ops/research/WORKER_S566.md, `docs/PLANWATCH3_RESULT.md` WHOLE (sections (2), HABIT x SCOUTING, "Open questions"),
`ops/research/PLANWATCH1_MAP.md` "Round 3", the greybox `proto/twohands/core/plan4_rules.mjs` / `plan4_sim.mjs` / `plan4_check.mjs`.

## METHOD (S594 / S595 - quoted by every plan session)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE (round 1: 74-75% v the field). A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES
THE PLAN ABOUT 6 POINTS (round 2). So the skill of the player lives in the CORNER, and the plan can only weigh much for a fighter
who does not yet think for himself. Round 3 (PLANWATCH3): premium 23.5 at skill 0.5 / 9.8 at 0.9 with the tilt by experience
(PASS), but one plan per style beats the field 62-70% below skill ~0.85 (FAIL) and a scout punishes a repeater only 5 more than a
mixer (bar 10, FAIL). Nothing is built on a page before this round passes; then two fresh critics (TASK_PLANCRIT2).

## Why
Round 3's own recommendation 1: a solved novice plan is acceptable only if the world answers it. In a career every opponent's
corner can scout the player's last bouts. Measure the meta when the FIELD scouts, over a career, not one bout.

## Do (behind a switch in plan4_rules; a one-rep trial first; fresh seeds for every table; ROUND3 rules + the tilt by experience)
1. SCOUTING FIELD: every AI corner scouts the player's last 3 bouts at strength 0.8 (as `scout_s27`), and the AI picks its plan
   as today (the climbed meta). Add a career mode: 15 bouts in a row against opponents drawn from the 3 styles, the player's
   corner either REPEATS its best plan or MIXES (best 3, picked by opponent style).
2. Bar A (solved?): no single plan over 60% across the 15-bout career against the scouting field, at skill 0.5 and 0.75.
3. Bar B (does reading pay?): over the career the mixer beats the repeater by 10+ points of win % at skill 0.5.
4. Keep the premium: the plan premium at 0.5 stays 20+ and at 0.9 under 10 with scouting on (the scout must not erase the plan).
5. If a bar fails: the smallest lever that passes (scout memory 2 / 3 / 5 bouts, strength 0.6 / 0.8 / 1.0, scouting only from
   a set level of opponent) - each measured, say which and why.
6. Also measure Silk's body jab with scouting on (with and without it), as a number for the fight4 balance list.

## Feedback loops
The player's repeated plan feeds the scout -> the AI answers it -> the plan loses -> the player changes plan. Cap: the scout
reads at most N past bouts (N measured in 5); the AI's answer is one plan per bout. One-rep trial (one career, each mode) first,
read the log, then the tables.

## Not allowed
No fight4 rules edit, no page, no UI. No fun score (owner S596: balance and depth only for an unbuilt round). No questions.

## Contract
- OWNS: proto/twohands/core/plan4_rules.mjs, plan4_sim.mjs, plan4_check.mjs, ops/research/s596_plan4d/ (run outputs),
  ops/research/PLANWATCH1_MAP.md ("Round 4" section), docs/PLANWATCH4_RESULT.md
- RED_TEST: plan4_check -> a scouting-field check (red today: no career mode)
- REGRESSION: `node proto/twohands/core/plan4_check.mjs` -> bad=0; `node proto/twohands/core/fight4_check.mjs` -> bad=0

## Prior research
PLANWATCH1/2/3 results; FIGHT4_S590.md (how a balance round is read).

## What would a human do?
Watch tape: in boxing the other camp studies your last fights, so a fighter who always does the same thing gets found out.

## Prefab check
None (our greybox).

## End
docs/PLANWATCH4_RESULT.md (the tables, each bar PASS / FAIL, the lever if any, one plain paragraph for the owner). Last line
`PLANWATCH4 DONE`. Commit by pathspec, push, stop.
