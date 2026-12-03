# IRON1 - the pressure fighter against the simpler house bot (43.3 -> 45+), then the gentle body drain ON (S596)

Kind: probe + rule (node, both homes). Model: claude-opus-5-5. Discipline: boxing (fight4). Read first: ops/research/WORKER_S566.md,
this brief, docs/BODYDRAIN1_RESULT.md WHOLE (the table, Iron per seed, "Next"), docs/FIGHT4BAL1_RESULT.md (the `plain` control,
outBody), docs/GUARD2_RESULT.md, docs/FEINTANY2_RESULT.md, proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs,
scripts/rules/fight4/ (F4Data.gd, F4Rules.gd - the GDScript home), ops/research/G50_WHO_IS_PRESSING.md.

## Why
The owner, playing the .exe, on taking the other man's stamina: "shouldnt there be ? or at lkeast as a critical hit effect or
something". BODYDRAIN1: every drain version cut the pressure fighter (Iron) further, and he is already at 43.3 against the one-step
house bot today (bar 45; 46.5 on the two-step). The gentle version (`bdAll:1,bdPress:2`: anyone's body crit takes 1 stamina, Iron's
3) passes on the two-step bot. Fix Iron's one-step deficit on its own first, then switch the gentle drain on.

## Do
1. FIND WHY (before any number): what the one-step bot does as Iron, or against Iron, that the two-step bot does not - per-pairing
   win rates (Silk v Iron 59.5 is the big one), his habits beside `plain` on the same dice, what kills his exchanges (blocked out,
   slipped and countered, short at Long, out of stamina). Is it a bot weakness (one-step Iron plays his style badly: say which
   decision) or a rule? A bot fix needs no rule; say which it is.
2. ONE LEVER at a time (a bot decision fix, or one TUNE switch in his style's own lane: his step-in cost, his body crit, his
   Close damage). One-rep trial first; then 4 seeds x 30 a pairing, both corners, both bots.
3. Bars (both bots): styles 45-55, no pairing over 60, worst fixed line under 10, ending early 25-35, thinking premium not lower.
4. When Iron sits at 45+ on BOTH bots: run `bdAll:1,bdPress:2` on top (BODYDRAIN1's gentle arm) with lines; if every bar holds,
   switch it ON in both homes (proto/twohands/core/fight4_rules.mjs TUNE and scripts/rules/fight4/F4Data.gd), re-dump the fixtures
   (`node proto/twohands/tools/fight4_dump.mjs set=all`), keep fight4_check bad=0 (+ a check line for the new defaults) and the
   Godot match tests green.
5. Not the screen: the .exe readouts (beat line "it takes N stamina", card hover) wait for a later screen task (THINKLIFE5 owns
   scripts/ui/fight4 now). List the exact readouts needed in the result.

## Feedback loops
Iron stronger -> Silk v Iron drops -> Silk's style rate drops: cap = the style bars on both bots. Body drain -> the drained man
throws less -> more body punches against him: cap = drain only on a crit (gentle arm), the +1 back an exchange, the corner.
One-rep trial first.

## Not allowed
No edit to scripts/ui/ or the turnap files (TURNAP2/3); no Godot screen work; no questions. Godot only via
`python ops/Tools/godot_slot.py run --who IRON1 -- <cmd>` for the match tests. Long runs to files.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs (one change each, said in the result), fight4_check.mjs (lines),
  scripts/rules/fight4/F4Data.gd / F4Rules.gd / F4Bot*.gd (the port of the same change), tests/fixtures/fight4/*.json (re-dump),
  ops/research/iron1/, docs/IRON1_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` bad=0; `TESTS="fight4_rules_match_test fight4_bot_match_test
  fight4_rules_edge_test fight4_screen_test" JOBS=2 sh tools/run_tests.sh` all PASS

## End
docs/IRON1_RESULT.md (why, the lever, the table per bot with controls, the drain verdict, the readouts list, a plain paragraph for
the owner). Last line `IRON1 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
