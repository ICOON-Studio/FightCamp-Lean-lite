# SETUP3 - the mark, round 3: measured with a control, on top of outBody, then the bigger payoff (S596)

Kind: probe (scratch copy only, node). Model: claude-opus-5-5. Discipline: boxing (fight4). Read first:
ops/research/WORKER_S566.md, this brief, docs/SETUP2_RESULT.md WHOLE (the rule, Reset toggle, tell, the build spec),
docs/FIGHT4BAL1_RESULT.md WHOLE (the `plain` control and why the counter-puncher's 56% was his style rate, not the habit;
outBody ON), ops/research/setup1/ + setup2/ (patches), ops/research/fight4bal1/ (outbody_on.patch, probe_tools.patch).

## Why
The owner: "maybe find a good mechanism for setting up moves , it is usefull for all disciplines". THE MARK passes balance but
pays 2.5% of damage and scores depth 6.5 (bar 7). SETUP2 blamed a baseline leak; FIGHT4BAL1 showed it was the counter-puncher's
style rate (no-habit 54.8 on the same dice), and outBody ON brings the styles to 51 / 48 / 51.

## Do
1. Scratch: copy SETUP2's scratch (E:\FightCamp\wt_tmp\SETUP2\core) to E:\FightCamp\wt_tmp\SETUP3\core; apply
   fight4bal1/outbody_on.patch and probe_tools.patch (the `plain` control). Never the repo's rule files (FEINTANY2 owns them).
2. Re-measure SETUP2's arm E/N (Reset toggle + tell) with outBody ON and EVERY habit line beside its `plain` control on the
   same dice (4 seeds, both bots, 120+ bouts a pairing): the always-set-up line's worth = habit - plain, per fighter.
3. Then raise the payoff as SETUP2 proposed: markCrit 20, markPen 15 (and one step further if the bars hold). Bars: setter
   line worth under +3 over plain for EVERY fighter; resets 0.5+ a bout; payoff 6-10% of damage; SLIP under 40% of marks;
   styles 45-55; ending early 25-35; thinking premium not lower than OFF.
4. Your honest depth read (balance + depth only, no fun score). If 7+: say so and update SETUP2's build spec for the .exe
   (it starts on the owner's word). If not: what would lift it, in one paragraph, and stop.

## Feedback loops
Mark -> payoff (payoffs never set); reset -> stamina; tell -> setter varies - all capped as SETUP2. One-rep trial first.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/; no Godot; no questions. Long runs write to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\SETUP3\, ops/research/setup3/, docs/SETUP3_RESULT.md
- REGRESSION: the repo's `node proto/twohands/core/fight4_check.mjs` stays bad=0 (you touch nothing there)

## End
docs/SETUP3_RESULT.md (table with controls, per fighter, verdict per bar, depth read, build spec update). Last line
`SETUP3 DONE`. `git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
