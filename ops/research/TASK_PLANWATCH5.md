# PLANWATCH5 - answer plans that are a bet: specific against one plan, weak against the others (S596)

Kind: design + probe (node). Model: claude-opus-5-5. Discipline: boxing (fight4 plans). Read first:
ops/research/WORKER_S566.md, this brief, docs/PLANWATCH4_RESULT.md WHOLE (its open question 1 is this task),
docs/PLANWATCH3_RESULT.md, ops/research/PLANWATCH1_MAP.md (rounds 1-4), proto/twohands/core/plan4_*.mjs.

## Decided (main session, S596)
- Bar A counts as PASSED at skill 0.5 and 0.75, on the condition written into the design: AI corners write their plans from
  the meta (their best plan, or scouting); never a field of random plans.
- Silk's body jab (10-16 points of his career, scouted) goes to the fight4 balance list, not this task.

## Why
The owner's idea (S594): a plan per opponent style, worth less as the fighter matures ("mad games tycoon"). PLANWATCH4: reading
the other camp pays 7.4-7.6 points at skill 0.5 (bar 10), because an answer plan is no sharper than the scout's best all-round
plan: specificity today is -2 to +2.

## Do
1. Make answers specific: a plan's habit rows (per range: the answer it leans on, the lead it opens with) are strong against
   the plan they read and wrong against others - e.g. "block low at Close" beats a body-first plan and loses to a head-hunter.
   Design it in the plan rules (plan4_rules.mjs), not as a bonus number glued on; the house fighter's own look-ahead stays.
2. Measure SPECIFICITY first (fresh tables): my plan v the answer to it, minus my plan v his best general plan. Bar 8+.
3. Then bar B again over the 15-bout career with the scouting field (PLANWATCH4's set-up): the mixer beats the repeater by 10+ at
   skill 0.5. And bar A must still pass (no plan over 60%), the premium stays near 21 at 0.5 and under ~10 at 0.9.
4. If specificity cannot reach 8 without breaking bar A, say so with the numbers and stop (no forced tune).
5. Write ops/research/PLANCRIT2_BRIEF.md update: the critics get rounds 3-5 together, balance + depth only (no fun score).

## Feedback loops
Scout reads plan -> answer plan -> player changes plan -> scout reads again: memory 3 bouts caps it; the premium tilt by
experience caps the plan's weight. One-rep trial before the career sweep.

## Not allowed
No edit to fight4_rules.mjs / fight4_bots.mjs (GUARD2 owns them now), no page, no Godot, no questions. Long runs to files.

## Contract
- OWNS: proto/twohands/core/plan4_rules.mjs, plan4_sim.mjs, plan4_check.mjs, ops/research/s596_plan5/,
  ops/research/PLANWATCH1_MAP.md ("Round 5"), ops/research/PLANCRIT2_BRIEF.md, docs/PLANWATCH5_RESULT.md
- REGRESSION: `node proto/twohands/core/plan4_check.mjs` bad=0; `node proto/twohands/core/fight4_check.mjs` bad=0

## End
docs/PLANWATCH5_RESULT.md (specificity table, bar A / B, premium, a plain-words paragraph for the owner). Last line
`PLANWATCH5 DONE`. Commit by pathspec, push, stop.
