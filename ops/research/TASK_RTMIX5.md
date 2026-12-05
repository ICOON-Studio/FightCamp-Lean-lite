# RTMIX5 - the mix: make a READ pay (the judges' margin, the knockdown heal, even habits) (S600)

Kind: design + probe on the mix's rules (proto/twohands/rt/), node only. No new key, button or page panel.
Model: claude-opus-5-5.
Discipline: boxing, the real-time mix (owner S599 "Only the mix"). BALANCE and DEPTH only, no fun score (owner S596).

## METHOD (quote in the result)
THE BARS MUST SEARCH FOR THE WINNING LINE, NOT TEST A LIST I WROTE - AND A READ CANNOT PAY WHILE THE CARD HAS NO MARGIN. v0.600.3 is
live (RTMIX4 set 01: the clinch costs 6 and smothers a shown punch at half; the page's opponent clinches and feints smart): all 26
project bars pass and `probe=grid` finds no fixed line over 45.6%. RTMIX4 (docs/RTMIX4_RESULT.md, read it whole first, then
docs/rtmix1/CRITIC_A.md) failed its depth gates for three causes it named: (1) the judges' cliff - a round is 10-9 on any tally
gap, so tally.late 0.27 -> 0.35 took a 70%-right guess from 52.8 to 95.8 and a 50%-right one to 89.7; (2) the habit tables are
uneven (Silk 79% with habits on); (3) the heal - head 260 = 73% stopped, 300 = 0%. This round fixes those three, in that order.
THE RANGE IS NOT IN THIS ROUND: three rounds showed numbers alone cannot hold it; a Circle key is the owner's call (Q-S294-396).
Forced Press / Hold / Box are printed as rows, not bars. His play notes (docs/RTMIX1_RESULT.md) come before any critic's number.

## Decided by Claude (say so in the result)
Every rule is an OPTION first (a `??` default = v0.600.3), each alone (one row), then sets.
1. THE CARD GETS A MARGIN (first, before any depth number): `card.margin` M - a round is 10-10 when the two tallies are within M
   (try 1.5 / 3 / 4.5: half, one, one and a half clean power punches); a knockdown still takes its point. With it `card.level:'draw'`
   (a level card is a draw, never Press time: Press already wins too much). Second candidate if no M works: the round goes to the man
   with more DAMAGE dealt that round, tally only as the tie-break (`tally.dmg` exists). Print the 10-10 share and the draw share.
2. THE DEPTH NUMBERS, only once 1 holds: late block / wrong-guess numbers (block.offLate, tally.late, block.wrongLock, block.wrong)
   until the guess curve is a slope, not a cliff: a 50%-right guess v never-guesses 46-54, 70%-right 60-65, 90%-right under 80.
3. EVEN HABITS: each man's table in FIGHTERS.habits sized by its own probe - the man with habits ON v the same man with them OFF,
   both v the plain reader: within 3 points (a tell must not make him a loser or a winner); reader v reader with habits on: each
   fighter 42-58. Then the page's opponent gets habits ON (PAGE), so there is something to read on the page without a panel.
4. THE HEAL: not all-or-nothing. `kd.heal` as a SHARE (he gets back heal x the way to kd.back; today 1; try 0.5 / 0.25 / 0) with head
   health retuned in the SAME row, on a fine grid (head 200-300 in steps of 10). The count gives stamina (`kd.countRefill`).
5. THE CLINCH ROW back into its window: clinching every heavy punch it sees v the page's opponent is 40.6 (bar 45-56): cost 4-6,
   smother 0.4-0.5.
6. BARS (n=360, edge rows at n=1080; ALL together):
   - the 26 project bars (bars=3): 0 fails; `probe=grid` re-searched on the final set: best fixed line 58% or less;
   - the guess curve of 2; a situation reader v never-guesses 60 or more, the same reader v a man with NO habits 48-54 (the control:
     the gain must come from the habits); the habit rows of 3;
   - early endings 8-25, knockdowns per stopped bout 2-3.5, draws 12% or less, 10-10 rounds 35% or less;
   - the clinch row 45-56; each fighter 42-58; the best line's pair cells 40-60.
   - PRINTED, NOT BARS: forced Press / Hold / Box v the page's opponent (they wait for the range rule).
7. Three rounds at most. A PASS goes live as v0.600.4 (rt_data.mjs, PAGE in rt_bots.mjs, the version line and hover in rt.html, the
   tooltips that state a changed number). A FAIL: RTMIX5 FAILED: <bar>, the best set, what it breaks, NOTHING live - and if a
   smaller set keeps every project bar and the grid bar and moves a failed gate the right way, name it LIVE CANDIDATE with its
   exact `tune=` / `page=` line (Claude reruns it and decides, as with RTMIX4's set 01).

## Feedback loops
- A margin -> more 10-10 rounds -> more level cards -> more draws -> a bout decides nothing: cap = draws 12% or less, 10-10 rounds
  35% or less, printed in every row.
- A margin -> small leads score nothing -> only big rounds count -> the power man (Iron) gains and the jab man (Silk) loses: cap =
  each fighter 42-58 and Silk v Iron 38-62, read after EVERY row.
- A dearer late block -> more early guesses -> more wrong-height locks -> more clean punches -> more early endings: cap = early
  endings 8-25; print the in-time share and the guess-right share by round 1 / 2 / 3 and check they settle.
- Habits on -> the reader guesses right more -> the puncher mixes more -> the habit fades (RTMIX4: in time 38 / 32.8 / 31.9): print
  it; the situation reader's bar is over the whole bout, not round 1.
- Less heal -> a floored man stays hurt -> the second and third knockdowns come faster -> stoppages snowball: cap = early endings
  8-25 and knockdowns per stopped bout 2-3.5; head health moves in the same row, never after.
- The opponent with habits is easier to read -> a fixed line that guesses his habit wins: the GRID gets lines that block by his
  habit table, and is re-run on every set.
One-rep trial first (probe=trial), then the v0.600.3 baseline rows (bars=3, grid, the guess curve at 50 / 70 / 90), then each
option alone.

## OWNED FILES
proto/twohands/rt/rt_rules.mjs, rt_bots.mjs, rt_data.mjs, proto/twohands/rt.html and rt_ui.js (TOOLTIP TEXT, the version line and
the round-card text for a 10-10 round or a draw only), proto/twohands/tools/rt/ (each file under 300 lines),
docs/RTMIX5_RESULT.md, docs/rtmix5/. Work in E:/FightCamp/Lean (main checkout; other workers work beside you in proto/twohands/core,
scripts/ and worktrees - not yours); commit by pathspec (`git commit -- <files>`); push. `node --check` every edited file.

## Test command
node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360

## Contract
- OWNS: docs/RTMIX5_RESULT.md
- RED_TEST: the guess curve on v0.600.3 (70%-right v never-guesses prints about 52.8: under the 60-65 bar)
- REGRESSION: with every new option off, probe=bars bars=3 n=360 prints the same 26 numbers as docs/rtmix4/live_v0600_3_bars3.txt
  and probe=grid prints best 45.6
- VISUAL: none

## Prior research
Followed: docs/RTMIX4_RESULT.md ("Why depth did not land" is this brief), docs/rtmix1/CRITIC_A.md (depth list 1-2, balance list
5-7), docs/RTMIX3_RESULT.md, ops/research/DEFENCE_SCOPE_S600.md (the card fight: a read needs habits to read; a tell bends the
pick, it does not replace it; the control arm is the same reader v a man with no habits). Run
`python ops/Tools/prior_research.py judges scoring margin ten point must draw` and name what it adds.

## What would a human do?
A judge scores a round even when nothing separates the men; a boxer who is floored gets up hurt, not restored; and every boxer
has habits a good opponent learns by the third round. A balance tester who sees one number flip a result from 53 to 96 does not
tune that number - he removes the cliff under it.

## Prefab check
rt_grid.mjs (probe=grid), rt_eval.mjs (probe=set), rt_probe.mjs (`tune=` with a trailing ! for a new number, `page=`, `bot=`,
probe=why / read / bars), the options RTMIX3 and RTMIX4 left in (tally.dmg, card.level, kd.heal, kd.countRefill, stam.kdFloor,
bot habits / sitRead / oracle / noGuess), docs/rtmix4/ (every row RTMIX4 ran: do not re-run what is there).

## Acceptance
The baseline rows; option-alone rows; each round's table; the final set with the grid re-searched on it, or RTMIX5 FAILED: <bar>
(+ LIVE CANDIDATE if there is one); the regression line; on a pass v0.600.4 live; pushed. `RESULT:` lines. Print RTMIX5 DONE or
RTMIX5 FAILED: <bar>.
