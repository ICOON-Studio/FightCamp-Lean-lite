# RTMIX4 - the mix: kill the fixed line, make the bars search (S600, 5 Dec 2026)

**RTMIX4 FAILED: forced Press v the page's opponent 78.9% (bar 42-58)** - and with it the clinch row, the two DEPTH bars and the
fighter-pair cells of the best line. The fixed line itself is dead: the grid, re-searched on the best set, finds nothing over 45.6%
(was 83.3%). NOTHING went live: the page is still v0.600.2 and every new rule is an option that defaults to today.

## METHOD (quoted from the brief)
THE BARS MUST SEARCH FOR THE WINNING LINE, NOT TEST A LIST I WROTE. A build "passes" only when a GRID of fixed lines, re-searched on that
build, finds none over 58% against the page's opponent, and the page's opponent uses every tool the player has.

## Decided by Claude
1. **The line search is a bar and lives in the repo**: `proto/twohands/tools/rt/rt_grid.mjs` (critic A's h.mjs / grid.mjs / confirm.mjs
   rewritten, worker threads, `node rt_probe.mjs probe=grid`). 189 lines = 3 stances x 7 punch patterns x 9 defences. Critic A had 5 defences;
   I added clinch at 11 / 13 / 15, "evade heavy else block late" and "clinch 13+, evade the rest" so the search keeps up with a priced clinch.
   Screen at n=120, the top 5 confirmed at n=360, each with its six fighter-pair cells.
   `probe=set` (`rt_eval.mjs`) runs every bar of the brief on one rule set (`tune=` / `bot=` / new `page=`) in about 70 s.
2. **The page's opponent** = `makeBot('reader', { react: 0.5 })` as rt_ui.js builds it; `rt_bots.mjs PAGE` holds those options and the grid plays
   against PAGE + BOT. Item 2d (the opponent clinches, feints smart, presses when ahead) goes to PAGE only, NOT to BOT. Putting it in BOT
   (row d alone) also changed every reading "player" bot: blocks in time fell from 37% to 1% and reader v reader stopped 58%.
   To go live, rt_ui.js would need one more line (`...PAGE` into its makeBot call). That is not a tooltip edit, so it is listed, not done.
3. **The stance and clinch rows give both men the opponent's tools.** In rounds 1-2 the forced-stance man was a plain reader (no feint, no
   clinch) against an opponent that has both, so those rows measured the missing tools, not the stance. From round 3 on, x = the page's
   opponent with a forced stance (or one that clinches every heavy punch it sees) against the page's opponent. The old plain-reader row stays as information.
4. **A draw counts as half a win** in every probe (rt_probe, rt_probe3, rt_grid). With option f off there are no draws, so the 26 numbers are unchanged.
5. **No Circle key** (as the brief says). Range options tried: `range.contest` (a step out costs room only when the other man presses
   at least as fast) and `stance.box.stepX`. No number made Box viable without making it the winner: contest + Box step 0.85 -> forced Box 92.5
   (Press 22.5, Hold 10.8). Contest alone on the ladder -> Box 96.1 (old row). Without contest -> Box 25-31. **The Circle key is the open
   question** (below).

## The RED line and the regression
- RED: `probe=grid` on v0.600.2 -> `RTMIX4 GRID best=hold/cb/evclinch 83.3%` (critic A: 81.1% with clinch 11+ against the 0.45 s reader;
  the page's opponent reacts at 0.5 s, and the new "clinch 13+, evade the rest" defence is a little better). docs/rtmix4/r0_red_grid.txt
- REGRESSION: every option off, `probe=bars bars=3 n=360` gives the same 26 numbers as v0.600.2, `diff` against docs/rtmix3/r9_live_bars3.txt
  is empty (docs/rtmix4/r6_regression_final_code.txt, run on the final code).

## Option alone (one row each, n=360, grid re-searched each time; stance rows = the round-1 plain-reader definition)
| set | grid best fixed line v page (bar <= 58) | forced Press / Hold / Box (42-58) | clinch row (50-56) | situation reader v never guesses (>= 60) | 70%-right guess (60-65) | 50%-right guess | reader v reader stopped (8-25) |
|---|---|---|---|---|---|---|---|
| v0.600.2 (all off) | hold/cb/evclinch 83.3% | 74.4 / 39.7 / 24.7 | 63.9 | 48.3 | 52.8 | 46.1 | 9.4 |
| a clinch priced | press/cb/evclinch 73.1% | 74.4 / 39.7 / 24.7 | 37.5 | 48.3 | 52.8 | 46.1 | 9.4 |
| b range contest + Box step 0.85 | box/cross/evade 52.8% | 22.5 / 10.8 / 92.5 | 64.2 | 63.3 | 70 | 59.7 | 37.8 |
| c Press refill -2 + step-in opening | press/cb/clinch11 98.3% | 59.7 / 42.8 / 70.8 | 55.3 | 61.1 | 67.8 | 56.4 | 30.3 |
| d opponent tools (in BOT: every bot) | hold/cb/evclinch 62.2% | 74.2 / 56.4 / 35.8 | 54.4 | 55.3 | 45 | 42.5 | 58.1 |
| e no heal, count refill 8 | hold/cross/evclinch 91.9% | 75.3 / 31.4 / 25.8 | 73.9 | 82.5 | 88.3 | 74.7 | 100 |
| f level card a draw | hold/cb/evclinch 85.6% | 69.6 / 47.2 / 29.9 | 61.3 | 47.5 | 52.2 | 46.5 | 9.4 |
| g top floor 70 | hold/cb/evclinch 83.3% | 74.4 / 39.7 / 24.7 | 63.9 | 48.3 | 52.8 | 46.1 | 9.4 |
| h late block 0.25 / tally 0.6 / lock 0.6 | press/cb/clinch11 81.9% | 71.7 / 35.3 / 23.6 | 74.4 | 90 | 100 | 99.4 | 12.8 |
| i situation habits | hold/cb/evclinch 86.1% | 63.6 / 36.4 / 36.9 | 57.8 | 43.6 | 51.1 | 29.4 | 10.8 |

What each one did alone: **a** (clinch smothers at 0.5, costs 6, no refill) drops the best line 83 -> 73 and the clinch row 64 -> 37.5.
**b** turns Box from a trap into the winner. **c** raises stoppages 9 -> 30% (the step-in opening is the culprit; the refill -2 alone
lowers them to 5%). **d** in BOT kills blocking in time (above). **e** without more head health stops 100% of bouts. **f** and **g** move
nothing that matters. **h** makes "never guess" a losing plan: a 50%-right guess wins 99%. **i** alone does nothing (the reader does not
read situations unless `sitRead` is on).

## Round 1 - everything together (stance rows: plain-reader definition)
| set | grid best fixed line v page (bar <= 58) | forced Press / Hold / Box (42-58) | clinch row (50-56) | situation reader v never guesses (>= 60) | 70%-right guess (60-65) | 50%-right guess | reader v reader stopped (8-25) |
|---|---|---|---|---|---|---|---|
| all, head 260 | box/cross/evclinch 95.8% | 0 / 20.4 / 74 | 38.2 | 72.6 | 97.8 | 93.5 | 73.3 |
| all, head 320 | box/body/evade 93.6% | 0 / 2.8 / 54.2 | 9 | 74.4 | 80.1 | 52.6 | 9.4 |
| all, head 320, Box step 0.92 | box/body/evade 97.2% | 0.6 / 2.8 / 66.8 | 5.6 | 87.5 | 92.8 | 77.9 | 21.4 |
| all, head 320, no smart feint | hold/body/evclinch 67.2% | 14.2 / 32.9 / 53.6 | 48.3 | 74.4 | 80.1 | 52.6 | 9.4 |
The smart-feinting opponent beats a reader 91%, yet loses 94-97% to a fixed Box / body cross / evade line. Box holds LONG, and with no
heal the body shots stop him (96% stoppages).

## Round 2 - the ladder on S1 = a + c + opponent clinch / Press when ahead (stance rows: plain-reader definition)
| set | grid best fixed line v page (bar <= 58) | forced Press / Hold / Box (42-58) | clinch row (50-56) | situation reader v never guesses (>= 60) | 70%-right guess (60-65) | 50%-right guess | reader v reader stopped (8-25) |
|---|---|---|---|---|---|---|---|
| S1 a+c+opp(clinch, Press ahead) | press/cb/clinch13 93.1% | 55 / 41.7 / 72.8 | 33.6 | 61.1 | 67.8 | 56.4 | 30.3 |
| S2 S1 + opp smart feint | box/cross/evade 58.3% | 0.8 / 48.9 / 52.5 | 47.8 | 61.1 | 67.8 | 56.4 | 30.3 |
| S3 S1 + range contest | hold/cross/evade 76.9% | 1.9 / 13.9 / 96.1 | 32.2 | 52.5 | 60.3 | 57.5 | 50 |
| S4 S1 + late block mild + habits | press/cb/clinch15 93.6% | 51.7 / 45 / 66.9 | 40 | 75.3 | 93.3 | 89.7 | 9.7 |
| S5 S1 + no heal, head 300, floor 70 | press/cb/clinch15 94.4% | 60.3 / 56.4 / 68.6 | 41.1 | 46.9 | 49.2 | 57.5 | 20.8 |
| S6 S1 + draw | press/cb/clinch11 90.8% | 51.4 / 41.9 / 75.3 | 33.9 | 60 | 66.9 | 56.7 | 30.3 |
Pressing when ahead is self-harm under the Press price, and S1's opponent is weaker than today's (best line 93%). The smart feint (S2)
is what kills the fixed line: 58.3%.

## Round 3 - a sweep around S2 without the step-in opening; rows re-measured with both men holding the same tools (Decided 3)
Base = a (clinch.smother 0.5, clinch.cost 6) + the page's opponent `{ clinchAt: 13, feintSmart: true }`. c1 = Press refill -2;
h1 = offLate 0.34 / tally.late 0.35 / wrongLock 0.9; h2 = 0.30 / 0.5 / 0.8; hab = situation habits on (BOT); fg = draw + top floor 70;
e = no heal, count refill 8, head 300 / 340.
| set | grid best fixed line v page (bar <= 58) | forced Press / Hold / Box (42-58) | clinch row (50-56) | situation reader v never guesses (>= 60) | 70%-right guess (60-65) | 50%-right guess | reader v reader stopped (8-25) |
|---|---|---|---|---|---|---|---|
| 01_base | hold/cb/evclinch 45.6% | 78.9 / 60.3 / 31.1 | 40.6 | 48.3 | 52.8 | 46.1 | 9.4 |
| 02_pressAhead | hold/cb/evclinch 45.6% | 78.1 / 60.6 / 30.8 | 41.1 | 48.3 | 52.8 | 46.1 | 9.4 |
| 03_c1 | hold/cb/evclinch 45.6% | 41.9 / 65.6 / 36.1 | 40.3 | 41.7 | 53.9 | 33.9 | 5 |
| 04_c2 | box/cross/evclinch 58.3% | 27.2 / 53.1 / 37.2 | 43.9 | 61.1 | 67.8 | 56.4 | 30.3 |
| 05_h1hab | hold/cb/evclinch 39.4% | 74.7 / 58.6 / 40 | 41.1 | 81.4 | 95.6 | 88.1 | 5.8 |
| 06_c1h1hab | hold/cb/evclinch 45% | 44.4 / 60.6 / 44.2 | 39.7 | 79.2 | 95.8 | 89.7 | 1.1 |
| 07_c1h1hab_fg | hold/cb/evclinch 52.6% | 42.4 / 65.1 / 45.4 | 40.6 | 74.6 | 91.3 | 82.6 | 1.1 |
| 08_07_e300 | hold/cb/evclinch 30.1% | 42.9 / 71.5 / 35 | 45.1 | 61 | 66.5 | 38.9 | 0 |
| 09_07_e340 | hold/cb/evclinch 30.1% | 42.9 / 76.4 / 28.1 | 45.1 | 58.2 | 63.8 | 33.9 | 0 |
| 10_07_range | box/cross/evade 41.1% | 13.5 / 30.8 / 65.1 | 39.9 | 78.5 | 94.9 | 87.6 | 4.2 |
| 11_h2hab | hold/cb/evclinch 53.3% | 73.6 / 55.6 / 38.1 | 40.6 | 88.3 | 99.2 | 96.7 | 9.4 |
| 12_06_gap4 | hold/cb/evclinch 45% | 43.3 / 62.2 / 45 | 40 | 79.2 | 95.8 | 89.7 | 1.1 |

## The best set and what it breaks
**Set 01**: `tune=clinch.smother!:0.5,clinch.cost!:6 page={"clinchAt":13,"feintSmart":true}`. It is the only set that keeps all 26
project bars (docs/rtmix4/r6_set01_bars3.txt: RTMIX2 BARS fails=0, RTMIX3 fails=0) and kills the fixed line (grid best hold/cb/evclinch 45.6%;
the critic's own line, press/cb/clinch, is gone from the top 5). Bars it fails (docs/rtmix4/r5_01_base_rows2.txt, r5_01_base.txt):
- forced Press 78.9 / Hold 60.3 / Box 31.1 (both men with the opponent's tools): Press still wins and Box is still a trap; fixing it needs the
  range rule, and no number for the range rule worked;
- clinching every heavy punch it sees 40.6 (bar 50-56): the clinch went from a free defence to a slightly losing habit. Good direction, a
  little past the window;
- situation reader 48.3 / 70%-right guess 52.8: set 01 has no depth numbers;
- best line's pair cells Silk v Iron 66.7, Iron v Silk 35, Iron v Ghost 31.7, Ghost v Iron 31.7 (bar 40-60).

Set 06 (+ Press refill -2, late block h1, habits) passes the depth gates and every forced stance but Hold (44 / 61 / 44), but it breaks
10 of the 26 project bars (docs/rtmix4/r6_best_set_bars3.txt): stopped 2.2, Silk wins 79% of reader v reader, the smart feinter 82,
and a 70%-right guess 94.

## Why depth did not land (for the next scope)
- **The judges' cliff.** A round is 10-9 on a small tally gap, so a tiny change to what a late block scores flips most rounds. tally.late
  0.27 -> 0.35 took the 70%-right guess from 52.8 to 95.8, and even a 50%-right guess to 89.7: "never guess" loses, but guessing well is
  not what wins. The 60-65 window cannot be hit with the late-block numbers while the card has no margin. A 10-10 round when the tallies
  are within a margin, or scoring by damage, comes before the depth numbers.
- **The habit tables are uneven per fighter.** With habits on, Silk wins 79% of reader v reader. Each man's table needs its own probe (or
  equal-strength tables) before the situation reader can be a bar.
- **The heal.** Removing it needs head 300+ and then stoppages fall to 0 (reader v reader). The 8-25 window lies between head 260 (73%
  stopped) and 300 (0%) and was not reached in three rounds.

## Feedback loops (read every row)
- Clinches a bout (reader v page): 0.8 in set 01 (critic: the bots never clinched; the fixed line clinched 2.3-6). The priced clinch does not
  snowball: early endings of reader v reader 9.4% in set 01.
- Knockdowns per stopped bout: 4.5 at v0.600.2. With no heal: 3.0-3.1 (stopped bouts end on the third knockdown, faster), 100% stopped at head
  190, 73% at 260, 0-21% at 300-320.
- Blocks in time by round (reader v reader): 38.6 / 37 / 35.7 in set 01 (steady); with habits on, 38 / 32.8 / 31.9 (the habit is read in round 1
  and fades once the puncher mixes: the loop settles).
- Box holds LONG -> refills -> never tires: seen exactly in row b (forced Box 92.5, Box / cross / evade line wins with 85% stoppages).

## PAGE WORDS - ready, NOT applied (a fail puts nothing live)
True sentences for the live v0.600.2 tooltips (critic A section 1, "Hidden"), to drop in when a set passes:
- Clinch: "cancels both men's wind-ups - his punch too, even one already showing; both +10 stamina; 2 s; back to MID; 2 a round, CLOSE or MID only".
- Block: "up before his punch shows: -75%, he scores nothing; after: -40%, he scores a quarter point; at the wrong height when it shows: your
  guard is stuck 1 s and the punch lands 20% harder; switching height takes 0.5 s; refill halved while held, except while his punch is coming".
- Feint: "cancels your wind-up before 70% of it, half its stamina back; if his guard was up (at either height) or he had evaded: all of it back,
  his guard opens and is locked for 1.6 s, +1 opening".
- Version hover, the scoring line: "judges: a clean power punch 3, a late-blocked one a quarter, blocked in time 0, a knockdown 6, jabs 0; 10-9 a
  round, a point off for each knockdown; a level card goes to the man with more time in Press. A clean punch that lands while his wind-up is
  running cancels his punch. A knockdown lifts a man back to 50 head and body; each takes 15 off his stamina top, down to 55."

## OPEN FOR THE OWNER (new keys and panels - not built; each with critic A's gate)
- **Circle key** (range: `D.circle { cost 4, room 1, cd 3 }`, buys a step of room back) - the range bar could not be met with numbers alone (Decided 5).
  Gate: forced Press / Hold / Box v the page's opponent each 42-58.
- **HIS HABITS panel** (last 8 heights + his situation lines) - gate: a situation reader v never-guesses >= 60 (the rules half is in, `bot.habits` / `sitRead`).
- **Jab key** (J: 0.5 s, 2 stamina, +1 opening clean, a landed jab pushes the range out) - gate: jab user v auto jab 55-62.
- **Counter** (the hidden interrupt made a named answer, +1 score, COUNTER call) - gate: counter user v reader 55-62, never over 65.
- **Switch feint** (G: head <-> body inside the first 50% of a wind-up, 3 stamina, +0.2 s) - gate: the anti-feint answer is a choice, not a 0.17 s window.
- **Corner cards** between rounds (a habit the corner saw, a stamina plan, a target) - gate: corner taker v ignorer 55-60.

## Prior research
`python ops/Tools/prior_research.py clinch price range footwork press fixed line`. It adds CARDSCOPE1 (the card game passed only once every
fixed three-card line was SEARCHED and re-measured, the same method as here) and the clinch topic page (Q174 / J38: the referee breaks a hold
and warns repeated holding, which is the real-world price behind `clinch.cost`). Followed: docs/rtmix1/CRITIC_A.md, docs/RTMIX3_RESULT.md.

## Files
`proto/twohands/rt/rt_rules.mjs`: options clinch.smother / clinch.cost, kd.heal / kd.countRefill, stam.kdFloor, stance.*.stepX + fighter feet,
range.contest, press.stepOpen, card.level; the situation marks blkT / bodyT; n.clinch counted.
`rt_bots.mjs`: PAGE, sitOf(), options clinchAt, pressAhead, habits, sitRead. `rt_data.mjs`: FIGHTERS.habits (read only with bot.habits).
`proto/twohands/tools/rt/rt_grid.mjs` (new), `rt_eval.mjs` (new), `rt_probe.mjs` (probe=grid / probe=set, page=, a draw is half a win),
`rt_probe3.mjs` (a draw is half a win). Every run: docs/rtmix4/.

RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=grid -> RTMIX4 GRID best=hold/cb/evclinch 83.3% (v0.600.2, RED as required)
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360 -> RTMIX2 BARS fails=0, the same 26 numbers as v0.600.2 (options off)
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=set tune=clinch.smother!:0.5,clinch.cost!:6 page='{"clinchAt":13,"feintSmart":true}' -> RTMIX4 GRID best=hold/cb/evclinch 45.6%; fails, rows re-measured (r5_01_base_rows2.txt): 6 rows + 4 pair cells of the best line
RESULT: RTMIX4 FAILED: forced Press v the page's opponent 78.9 (bar 42-58)
