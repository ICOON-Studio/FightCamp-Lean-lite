# SETUP2 - the mark, round 2: a cheap Reset so the defender has a real answer (S596)

Kind: probe (scratch copy only, node). Model: claude-opus-5-5. Discipline: boxing (fight4). Read first:
ops/research/WORKER_S566.md, this brief, docs/SETUP1_RESULT.md WHOLE (the rule, the probe, the weak spots),
ops/research/setup1/ (designs, patch, MMA table), and any critic answers that landed (ops/research/SETUP1_CRITIC_A_DOLA.md,
SETUP1_CRITIC_B_JOHN.md, SETUP1_BRIEF_KALLI / _JOHN / _DOLA.md) - take what they say into the round.

## Why
The owner asked for "a good mechanism for setting up moves, useful for all disciplines". SETUP1 picked THE MARK; it passes
every bar but one (always-set-up 55.0%, bar under 55; 63-65% for the out-fighter and counter-puncher), the defender's reset
is dead (0.1-0.2 clears a bout), the payoff is 4.8% of damage, and its own depth score is 6.5 (bar 7).

## Do
1. Start from SETUP1's scratch (E:\FightCamp\wt_tmp\SETUP1\core) copied to E:\FightCamp\wt_tmp\SETUP2\core (never the repo's
   rule files: GUARD2 and PLANWATCH4 edit them now).
2. Round 2: markPen 15 -> 10; a RESET answer (1 stamina, the one click the brief allows: clears his mark, no other effect, shown
   only when he carries a mark); teach both bots when a reset pays. Try markStack 1 as a second arm.
3. Measure as SETUP1 (4 seeds, both bots, styles, pairings, fixed lines, habits, ending early, exchanges, thinking premium),
   plus per fighter for the always-set-up line (bar under 55 for EVERY fighter), resets a bout (bar 0.5+), payoff share
   (aim 6-10% of damage: the mark must matter), SLIP's share of marks (aim under 40%).
4. If depth still sits under 7 by your own honest read, say what would lift it (e.g. a mark that also shows on HIS side: the
   setter's own pattern seen by the defender) - one tune, re-measure.
5. Write the build spec for the .exe (which files, the chip, the gold edge, the hover lines, the tests) so the build can start
   on the owner's word - and the GRAPPLEMAP2 hook (edge tags high / low / inside / posture) as one paragraph.

## Feedback loops
Mark -> payoff -> (payoffs never set) - capped; reset -> stamina -> fewer answers later - capped by its 1 stamina. One-rep trial.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/; no Godot; no questions. Long runs write to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\SETUP2\, ops/research/setup2/, docs/SETUP2_RESULT.md
- REGRESSION: the repo's `node proto/twohands/core/fight4_check.mjs` stays bad=0 (you touch nothing there)

## End
docs/SETUP2_RESULT.md (round 2 table, per fighter, the verdict per bar, the build spec). Last line `SETUP2 DONE`. Commit by
pathspec, push, stop.
