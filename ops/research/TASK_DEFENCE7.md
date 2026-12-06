# DEFENCE7 - habits that fire, a readable COVER at the right size, the learner at 960 bouts (S602; node only, a probe)

Kind: rules probe (JavaScript scratch copy; nothing ON, no file under proto/twohands/core changed).
Model: any strong coding agent (Arena). Discipline: card-fight defence (the house leader's habits, the defender's reads).

## Why
docs/DEFENCE6_RESULT.md (read it whole). Habits work: a defender who knows the tells wins 71.5% v the hedge, one who learns them in
the fight 55.2% (bar 55, at the edge), no fixed plan farms them (47.9%). Open: the two silk habits are followed 54-58% (bar 60-75),
ghost_1 never fires, the learner reads iron (77.5) but not silk (40.6), and R1 (COVER readable: cover share 30%+ lets his heavy last
card crit +20 through it) is the strongest lever but R2 (from weight 2) collapses the hedge to 21.5.
Owner's standing words: "it is too much based on luck guessing"; "the issue is there nothing to react to other step back".

## Start from
ops/research/defence6/ (def6_probe.mjs, def6_agg.mjs, runner.sh, scratch.patch, queueA/B/C.txt - the scratch core is main's
proto/twohands/core + scratch.patch: rebuild it on today's main the way the queue headers say, and prove every switch 0 = main on a
one-rep trial before anything). Copy into ops/research/defence7/.

## The task
1. SILK: re-state silk's two habits on states silk actually meets (print how often each state comes up a bout first); target follow
   60-75% and 2+ firings a bout. GHOST_1: find from the bout log why its state never comes up; fix the state or replace the habit.
2. COVER READABLE between R1 and R2: two sizes (e.g. crit +12 and +16 from weight 3; or +20 from weight 3 at cover share 40%).
   Target: the hedge stopped in 15-35% of its losses, the hedge's win share not under 28.
3. The learner and the knower v the hedge, and both v no habits (the control), at 960 bouts (seeds 1-8), both bot levels.
4. The fixed-plan search again (49 answer plans) on the best candidate.

## Bars (TASK_DEFENCE6's, unchanged)
oracle 68+; knower 58+; learner 55+ (now at n=960); both readers v no habits 48-54 - the knower's 62.7 there comes from hidRead 2:
report it, do not tune it away; habit leader v the level-1 bot 46+; best fixed plan 56 at most; early endings not up 5+; every habit
followed 60-75%. Styles are reported, not tuned (iron 55.9-57.5 predates the habits).

## Feedback loops
Habits -> the reader catches -> the leader loses leads -> fewer habit states. Print habit firings by round. COVER readable -> fewer
covers -> fewer cover-read crits (self-capping). One-rep trial (20 bouts) first.

## Contract
OWNS: ops/research/defence7/**, docs/DEFENCE7_RESULT.md
RED_TEST: none (a probe); the trial must reproduce DEFENCE6's K1 learner 55.2 +/- 4.5 on seeds 1-4.
REGRESSION: `node proto/twohands/core/fight4_check.mjs` passes unchanged; `git diff --stat origin/main -- proto/twohands/core` empty.
VISUAL: none.

## Rules
Node only, never Godot, no .gd file. Output to files. Never delete, skip or loosen a test. Your own arena/ branch, a pull request,
never merge. Everything on the mirror is public.

## End
docs/DEFENCE7_RESULT.md: every bar with K1 and the new candidate side by side, the silk / ghost habit fixes, the COVER size chosen.
RESULT lines; last line `DEFENCE7 DONE` or `DEFENCE7 FAILED: <reason>`.
