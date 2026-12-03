# FIGHT4BAL1 - two boxing balance leaks the probes found: the counter-puncher's light opener, Silk's body jab (S596)

Kind: rules probe (scratch first) + port. Model: claude-opus-5-5. Discipline: boxing (fight4, the card fight in the .exe).
Read first: ops/research/WORKER_S566.md, this brief, docs/SETUP2_RESULT.md (rows "Mark OFF, jabber control" and "jabber";
its "Depth" paragraph), docs/PLANWATCH4_RESULT.md section (6) "Silk's body jab with scouting on", docs/GUARD2_RESULT.md (the
round method: 4 seeds, both bots, styles 45-55, pairings under 60, fixed lines under 10, ending early 25-35),
proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs + fight4_check.mjs + fight4_sim (habits).

## Why
1. SETUP2: with every new switch OFF, the habit "always open with a light punch" wins **55.8-56%** for the counter-puncher
   (n=40 a pairing, +-8: CONFIRM FIRST on 4 seeds x 120+ bouts a pairing, both bots). If it holds, today's boxing has a free
   line, and it blocks THE MARK (the owner's ask for a setup mechanism): the mark cannot pay more until this is fixed.
2. PLANWATCH4: Silk's body jab is worth 10-16 points of his career with scouting on - one card carrying a style.

## Do
1. Copy proto/twohands/core/ to E:\FightCamp\wt_tmp\FIGHT4BAL1\core and work there (FEINTANY2 is editing the repo's
   fight4_rules.mjs / fight4_bots.mjs now). One-rep trial, then confirm both leaks with numbers (or say they do not hold).
2. For each leak that holds: find the CAUSE in the rules (what makes a light opener free for the counter-puncher - the
   counter window after a blocked jab? his cheap answers? the bot's read of light openers?), and the smallest rule change
   that removes it - a cost the real sport has, not a number glued on. Re-measure the whole round after each change.
3. Bars: the habit under 52 for every style; Silk's career points from the body jab under 6; every other GUARD2 bar still met.
4. PORT only when docs/FEINTANY2_RESULT.md ends with `FEINTANY2 DONE` (pull first, then apply your diff on top of FEINTANY2's
   rules): JS + GDScript (scripts/rules/fight4/), re-dump the fixtures, fight4_rules_match_test + fight4_bot_match_test 0.
   If FEINTANY2 has not landed when your probe is done, write the patch to ops/research/fight4bal1/ and stop.

## Feedback loops
A cost on the light opener -> fewer light openers -> fewer counter windows; capped by the card's own cost. One-rep trial first.

## Not allowed
No edit to the repo's rule files before FEINTANY2 DONE. No page, no questions. Long runs to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\FIGHT4BAL1\, ops/research/fight4bal1/, docs/FIGHT4BAL1_RESULT.md; after FEINTANY2 DONE: the
  changed lines in fight4_rules.mjs / fight4_bots.mjs / fight4_check.mjs, scripts/rules/fight4/, the fixtures
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` bad=0; after the port
  `TESTS="fight4_rules_match_test fight4_bot_match_test fight4_screen_test" JOBS=2 sh tools/run_tests.sh` (via godot_slot)

## End
docs/FIGHT4BAL1_RESULT.md (confirm table, cause, change, the full round before / after, a plain paragraph for the owner).
Last line `FIGHT4BAL1 DONE`. `git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
