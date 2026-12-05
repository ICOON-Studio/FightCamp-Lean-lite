# RTMIX4 - the mix: kill the fixed line (the clinch, Press, the range) and make the bars SEARCH for it (S600)

Kind: design + probe on the mix's rules (proto/twohands/rt/), node only. No new key, button or page panel.
Model: claude-opus-5-5.
Discipline: boxing, the real-time mix (owner S599 "Only the mix"). BALANCE and DEPTH only, no fun score (owner S596).

## METHOD (quote in the result)
THE BARS MUST SEARCH FOR THE WINNING LINE, NOT TEST A LIST I WROTE. v0.600.2 passes all 26 project bars and critic A
(docs/rtmix1/CRITIC_A.md, BALANCE 4 / DEPTH 4, read it whole first) found in ten minutes a FIXED line - stay in Press, alternate
Cross / Body cross, clinch every shown punch of 11+, late-block the rest - that beats the reading bot 81.1% with no read at all.
Two rounds of bars I wrote passed a build a grid search breaks (CLAUDE.md 8: the method changes, not a third list). From now on a
build "passes" only when a GRID of fixed lines, re-searched on that build, finds none over 58% against the page's opponent, and
the page's opponent uses every tool the player has. His play notes (docs/RTMIX1_RESULT.md) come before any critic's number.

## Decided by Claude (say so in the result)
1. THE LINE SEARCH IS A BAR (first, before any rule): bring the critic's harness into the repo as
   proto/twohands/tools/rt/rt_grid.mjs (from E:/FightCamp/wt_tmp/rtmix_crit_a/h.mjs, grid.mjs, rows.mjs, confirm.mjs: his 105
   lines = stance x punch pattern x defence, plus the clinch thresholds). `probe=grid` prints the top 5 lines at n=120 and confirms
   the best at n=360: `RTMIX4 GRID best=<line> <win>%`. RED TEST: it must print about 81% on v0.600.2 before anything is changed.
   Add to the grid whatever a fix makes possible (a line that uses the new price), so the search keeps up with the rules.
2. BALANCE list 1-6 and 8 of the critic, as rule OPTIONS first (a `??` default = today), in this order, each alone then together:
   a. the clinch gets a price: started after his punch has shown it smothers (his punch lands at clinch.smother 0.5), the clincher
      pays clinch.cost 6, the other man gets no refill;
   b. the range: Box must be able to hold LONG - the band moves toward the man with the step advantage, the backing man spends
      room only when pressed; NO new Circle key in this task (a key is his call): find the numbers that do it without one, and if
      none can, say so and report the key as the open question;
   c. Press pays its price (refill -1 -> -2; stepping in onto a ready straight gives him +1 opening);
   d. the page's opponent uses what the player can use: clinch (with its price), smart feint (feintSmart), Press when ahead;
   e. the knockdown heal goes (no lift back to kd.back; the count gives refill instead) - with head health retuned in the same rows;
   f. a level card is a draw; g. the stamina top's floor is the floor the page shows.
3. DEPTH list 2 (numbers only): the late block costs what a read saves (offLate 0.4 -> about 0.25, tally.late up, the wrong-guess
   lock down) until a 70%-right guess wins 60-65 and the curve crosses 50 at about 60% right.
4. DEPTH list 1, the RULES half only: the opponent's height keyed to SITUATIONS (after you block, on your ropes, after a body shot
   lands on him; each fighter his own small table in FIGHTERS.habits). No page panel here: the "HIS HABITS" panel, the Jab key,
   the Counter, the switch feint and the corner cards (depth 3-6, 8) are new keys and page layers - listed in the result as OPEN
   FOR THE OWNER with the critic's gate for each, not built.
5. PAGE WORDS ONLY (existing tooltips, no layout): every "Hidden" line of the critic's section 1 that is a plain fact of a rule
   gets its true sentence in the tooltip that already exists (clinch, block, feint, the scoring line in the version hover).
6. BARS (n=360, edge rows at n=1080; ALL must hold together):
   - `probe=grid` best fixed line 58% or less v the page's opponent (re-searched on the final set);
   - forced Press / Hold / Box v reader each 42-58; clinch on a seen heavy punch v reader 50-56;
   - the 26 project bars (bars=3) - a bar that a fix makes meaningless is REPLACED with its reason written, never dropped silently;
   - a situation reader v never-guesses 60 or more; 70%-right guess v never-guesses 60-65;
   - early endings 8-25, each fighter 42-58, each fighter's best fixed line v each other reading fighter 40-60.
7. Three rounds at most. A pass goes live as v0.600.3 (rt_data.mjs, rt.html version line and hover). A fail: RTMIX4 FAILED: <bar>,
   the best set, what it breaks, NOTHING live.

## Feedback loops
- A priced clinch -> fewer clinches -> more punches land -> more early endings -> shorter bouts: cap = early endings 8-25, read
  after every row; print clinches a bout.
- The heal removed -> a floored man stays hurt -> second and third knockdowns come faster -> stoppages snowball: cap = stopped
  8-25 and "knockdowns per stopped bout" printed; retune head health in the same row, never after.
- The opponent learns to clinch and feint -> the player's lines lose -> the grid's best line changes: the grid is RE-RUN on every
  set (the bar is the search, not the old best line).
- A dearer late block -> more early guesses -> more wrong-height locks -> more clean punches -> more early endings; and a
  situation habit -> the reader guesses right more -> the puncher mixes more -> the habit fades: print the in-time share and the
  guess-right share by round 1 / 2 / 3 and check they settle.
- Box holds LONG -> the out-fighter refills (+8 a second at LONG) -> he never tires -> he wins on jabs: cap = forced Box 42-58
  and Silk overall 42-58.
One-rep trial first (probe=trial), then the RED grid line, then each option ALONE (one row each) before any set.

## OWNED FILES
proto/twohands/rt/rt_rules.mjs, rt_bots.mjs, rt_data.mjs, proto/twohands/rt.html and rt_ui.js (TOOLTIP TEXT and the version line
only), proto/twohands/tools/rt/ (rt_grid.mjs new; each file under 300 lines), docs/RTMIX4_RESULT.md, docs/rtmix4/. Work in
E:/FightCamp/Lean (main checkout; LOCK1A works in proto/twohands/core beside you - not yours); commit by pathspec
(`git commit -- <files>`); push.

## Test command
node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360

## Contract
- OWNS: docs/RTMIX4_RESULT.md
- RED_TEST: node proto/twohands/tools/rt/rt_probe.mjs probe=grid (prints a best fixed line near 81% on v0.600.2)
- REGRESSION: with every new option off, probe=bars bars=3 n=360 prints the same 26 numbers as v0.600.2 (docs/rtmix3/r9_live_bars3.txt)
- VISUAL: none

## Prior research
Followed: docs/rtmix1/CRITIC_A.md (its lists are this brief; its gates are the bars), docs/RTMIX3_RESULT.md,
ops/research/RTMIX2_SCOPE_S600.md, ops/research/DEFENCE_SCOPE_S600.md (the card fight reached the same verdict the same night:
a read needs habits to read - the situation table here is the same idea), ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md.
Run `python ops/Tools/prior_research.py clinch price range footwork press fixed line` and name what it adds.

## What would a human do?
A referee breaks a clinch and a fighter who holds to escape every big punch gets warned; walking forward into a jabber costs
you; a boxer on the outside keeps his range by moving his feet. And a balance tester does not check the plans he thought of -
he lets a search play every simple plan and looks at the one that wins.

## Prefab check
The critic's harness (E:/FightCamp/wt_tmp/rtmix_crit_a/), rt_probe.mjs (`tune=`, `bot=`, probe=why / read / bars), rt_probe3.mjs,
the rule options already in (feint.*, block.*, stam.blockFreeVsCast), bot opts feintSmart / oracle / noGuess.

## Acceptance
The RED grid line; option-alone rows; each round's table; the final set with the grid re-searched on it, or RTMIX4 FAILED: <bar>;
the regression line; the OPEN FOR THE OWNER list (new keys / panels, each with its gate); on a pass v0.600.3 live; pushed.
`RESULT:` lines. Print RTMIX4 DONE or RTMIX4 FAILED: <bar>.
