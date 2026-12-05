# RTMIX5 - the mix: make a READ pay (judges' margin, knockdown heal, even habits) (S600, 5 Dec 2026)

**RTMIX5 FAILED: guess 90% right v never guesses 82.5 (bar under 80)** on the only set that put the guess curve in its slot on the
old scoring, and that set also breaks 7 of the 26 project bars. NOTHING went live: the page stays v0.600.3. **LIVE CANDIDATE:
`tune=block.wrong:0`** (keeps all 26 project bars, grid 43.1, moves the 70%-right guess 52.8 -> 59.7; details below).

## METHOD (quoted from the brief)
THE BARS MUST SEARCH FOR THE WINNING LINE, NOT TEST A LIST I WROTE - AND A READ CANNOT PAY WHILE THE CARD HAS NO MARGIN.

## Decided by Claude
1. Every rule is an option that defaults to v0.600.3: `card.margin` (a round is 10-10 when the tallies are within M; a knockdown still
   takes its point), `card.by:'dmg'` (the round goes to the man who dealt more damage, tally as tie-break), `kd.heal` as a SHARE
   (heal x the way up to kd.back; true / unset = 1, false = 0), bot option `habitSoft` (a habit bends the pick by a factor instead
   of forcing the height). The grid gets 21 more lines (`def:'habit'`: block his habit-table height as his wind-up starts) whenever
   the page opponent or the bots have habits on.
2. All the RTMIX5 bars are one probe: `node proto/twohands/tools/rt/rt_probe.mjs probe=set5` (`rt_eval5.mjs`, 59 lines; `only=a,b`
   runs the rows whose name holds a or b, `grid=0` skips the search). `rt_grid.mjs row()` now also prints draws and 10-10 rounds.
3. The situation-reader rows: x = a situation reader (his own habits off) v y = a man who never guesses, y's habits ON (the bar row)
   and OFF (the control). The habit rows: the man with habits ON v the plain reader, and the same man OFF v the plain reader, his own
   bouts only, same seeds.
4. Stopped after round 3 (the brief's cap). A rule change that rescales the whole bar suite (scoring by damage) is a scope, not a tune.

## The RED line and the regression
- RED: guess 70% right v never guesses = **52.8** on v0.600.3 (bar 60-65). docs/rtmix5/r0_baseline_set5.txt
- REGRESSION (final code, every option off): `probe=bars bars=3 n=360` is byte-identical to docs/rtmix4/live_v0600_3_bars3.txt
  (`diff` empty, docs/rtmix5/r9_regression_final_bars3.txt); `probe=grid` best = hold/cb/evclinch **45.6** (r9_regression_final_grid.txt).

## Baseline v0.600.3 (n=360, docs/rtmix5/r0_baseline_set5.txt) - 10 fails
| guess 50 / 70 / 90 | situation reader (habits ON) / control | clinch row | rvr stopped / kd per stop / draws / 10-10 | Iron habits ON-OFF | grid best | pair cells out |
|---|---|---|---|---|---|---|
| 46.1 / 52.8 / 91.7 | 49.7 / 48.3 | 40.6 | 9.4 / 4.56 / 0 / 1.3 | -10.3 | 45.6 | 4 |

## Round 1 - the card margin, each alone (full set5, docs/rtmix5/r1_*.txt)
| set | guess 50 / 70 / 90 | situation / control | rvr draws / 10-10 | grid best |
|---|---|---|---|---|
| margin 1.5, level draw | 46.1 / 49.3 / 86.9 | 50.6 / 46.1 | 17.2 / 19.9 | 55.6 |
| margin 3, level draw | 46.0 / 51.4 / 91.7 | 51.0 / 46.3 | 18.1 / 40.2 | 51.9 |
| margin 4.5, level draw | 46.1 / 50.6 / 90.0 | 52.9 / 46.3 | 22.2 / 54.6 | 53.9 |
| margin 1.5 / 3, level last | 46.1 / 51.7 / 91.4 ; 46.1 / 52.5 / 93.9 | 53.9 / 48.6 ; 53.1 / 47.2 | 0.3 / 19.9 ; 0.3 / 40.2 | - |
| round by damage | 85.0 / 96.4 / 100 | 90.8 / 83.6 | 0 / 0 | 88.1 (Iron 83, Ghost 21.6) |
**The margin does not move the guess curve.** The probe=why split says why (docs: run in the session, x = oracle, y = never guesses):
the guesser's wins by STOPPAGE are flat in his accuracy (46.9 / 39.4 / 29.2% at 50 / 70 / 90% right: the never-guesser late-blocks
everything and a late block lets 60% through), while his wins on POINTS jump 1.7 -> 16.4 -> 65.0%: the never-guesser lands 21.5 -> 14.3
-> 5.9 clean punches a bout at 3 points each, so the card flips where his clean punches fall under the guesser's knockdowns. The round
gaps are far wider than one or two clean punches, so a margin of 1.5-4.5 only adds draws (17-22% with a level card a draw, bar 12).

## Round 2 - the depth numbers (64 quick rows: guess rows + reader v reader, docs/rtmix5/r2*_sweep_*.txt)
- On today's scoring (tally): no late-block / tally.late / wrongLock / wrong number makes a slope. Every row keeps a cliff between 70 and
  90 (best: offLate 0.4, wrong 0 -> 50.8 / 59.7 / 93.3). wrongLock 0.5 breaks it outright (a 50% guess wins 88%).
- On damage scoring the curve IS a slope: `card.by:dmg, block.off 0.6, offLate 0.5` -> 47.5 / 61.1 / 78.3; with Iron 1.02, Silk 0.97
  -> 45.6 / 60.3 / 78.3 and every fighter 46-54. Damage scoring makes the fighter balance knife-edge (Silk power 0.96 -> 1.02 = Silk
  45 -> 66).
- Habits: Iron's table costs him 4-13 points against a plain reader (n=1080: -4.1 hard, -6.7 soft), whatever the heights or shares
  (0.6-0.85), and `habitSoft` is worse, not better. A situation window of 3.5 s (`sitWin`) is what makes a situation reader pay
  (control 50-52, reader 62-69), and it raises every man's habit cost to 4-13.

## Round 3 - sets (full set5 + bars=3, docs/rtmix5/r3_*.txt)
| set | guess 50 / 70 / 90 | situation / control | rvr stopped / kd per stop | fighters | 26 project bars | grid best |
|---|---|---|---|---|---|---|
| S4 damage scoring + heal 0.25 + head 245 + mix 0.6 + sitWin 3.5 + fighters (r3_S4) | 46-52 / 63-65 / 69-75 (quick rows) | 65.8 / 50.6 | 9.7-13.3 / 3.2 | 44-57 | **5 fail** (hands off 38, evade only 55, stance only 52, combos 52, smart feinter 17) | **95.0** (hold/cross/evade) |
| S5a = S4 judged on power-punch damage (tally.dmg) | 45.8 / 62.8 / 69.2 | 68.3 / 54.7 | 13.3 / 3.19 | Iron 37 | **7 fail** | - |
| L2 tally + wrong 0 + heal 0.25 + head 255 + smother 0.4 + page habits (r3_L2_pagehab) | 55.8 / 61.7 / 82.5 | 60 / 58.3 | 18.1 / 3.32 | Iron 37 with habits | **7 fail** (fighter cells, react 55.8, smart feinter 65.8) | 46.1 |
| **W0 `block.wrong:0` alone (r3_W0)** | 50.8 / **59.7** / 93.3 | 50 / 48.9 | 9.4 / 4.56 | pass | **0 fail** | **43.1** |
Clinch row (item 5, page v page, n=360, ±5 noise): cost 6 / smother 0.4 -> 45.0; 5 / 0.45 -> 41.1; 4 / 0.4-0.5 -> 40.8-41.7 (r3_L1_clinch_*).
Heal (item 4, tally + wrong 0): heal 0.5 head 245 -> stopped 8.6, kd per stop 3.45, fighters pass; heal 0.25 head 255 -> 18.1 / 3.32; no
heal head 280 -> 19.2 / 3.0 but Silk 60 (r3_L_heal_*). The heal share does what the brief asked (the cliff 260 -> 300 is gone), but every
heal row moves the fighter pairs and the reaction row out of their bars once the full suite runs (L2).

## The best set and what it breaks
**S4** (damage scoring) is the only set that meets the whole depth list - guess curve 46-52 / 60-65 / under 80, a situation reader 65.8
against a control of 50.6, stoppages 10-13% with 3.2 knockdowns a stopped bout - and it breaks the game: a hands-off man beats a reader 38%,
evade-only 55%, the smart feint stops paying (17), and one fixed line (Hold / Cross / evade) beats the page's opponent 95%. Judging by damage
rewards the passive defences the 26 bars were written to punish. That is a scope, not a number.

## LIVE CANDIDATE
`tune=block.wrong:0` (a guard caught at the wrong height no longer makes the punch land 20% harder; the 1 s lock stays). Keeps all 26
project bars (RTMIX2 BARS fails=0, RTMIX3 fails=0, docs/rtmix5/r3_W0_bars3.txt), grid best 43.1 (was 45.6), and moves failed gates the right
way: 70%-right guess 52.8 -> 59.7, best-line pair cells out of 40-60: 4 -> 3. It does not fix the 90% end (93.3), the heal, the habits or the
clinch row. Claude reruns it and decides.

## Why the read still does not pay (for the next scope)
- **The cliff is not on the card, it is in the late block.** A late block takes 40% off but scores the puncher only a quarter point, so a
  man who never guesses loses on damage and wins on points. The guesser's accuracy moves only the points half, and that half is a sum of
  ~45 punches - a step. Scoring by damage removes the split (the curve becomes a slope) but rescales every other bar.
- **Habits cost the man who has them** 4-13 points even against a reader who does not read situations: forcing a height overrides his
  open-height choice. A tell that is cheap needs the habit to bend the pick AFTER the open-height choice, or a reader bar that only counts
  situations.
- **Fighter balance is knife-edge on any scoring that sums punches**: 0.04 of power moves a fighter 20 points.

## Feedback loops (read every row)
- Margin -> 10-10 rounds -> draws: margin 3 + level draw = 40% 10-10 rounds, 18% draws (caps 35 / 12): the loop runs past its cap before it
  moves the curve. With level 'last' draws stay 0.3%.
- Margin -> power man gains: Iron with habits 39.8 at margin 3 (r1_m3), Silk v Iron stays 38-62.
- Dearer late block -> guesses -> wrong locks -> stoppages: in-time share by round 38.6 / 37 / 35.7 (base), 24.9 / 22.4 / 21.4 in S4 (settles).
- Habits on -> reader guesses right -> habit fades: situation reader's in-time share by round 47.4 / 42.7 / 38 (W0) - read in round 1, fades.
- Less heal -> faster later knockdowns: kd per stopped bout 4.56 -> 3.0-3.5 with heal 0.25-0.5; stoppages 8.6-40% across head 230-260.
- Habit opponent -> fixed habit-blocking line: the 21 habit lines ran in every grid with page habits on and never made the top 5.

## Prior research
`python ops/Tools/prior_research.py judges scoring margin ten point must draw`: adds research/topics/scoring_results.md (10-8s, decisions),
J1_ORGANIZATION_RULES_AND_JUDGES.md (one card per round, the sum decides) and CARDSCOPE1 (a split card in 15%+ of points decisions was a
pass bar there: a margin that makes draws is real-world, but the card game measured it as a split, not a draw). Followed: docs/RTMIX4_RESULT.md,
docs/rtmix1/CRITIC_A.md, ops/research/DEFENCE_SCOPE_S600.md (the control arm: the same reader v a man with no habits).

## Files
`proto/twohands/rt/rt_rules.mjs` (card.margin, card.by, kd.heal share, takR, the 10-10 flag on each card), `rt_bots.mjs` (habitSoft),
`proto/twohands/tools/rt/rt_grid.mjs` (habit lines, draws / tens), `rt_eval5.mjs` (new), `rt_probe.mjs` (probe=set5). Not touched:
rt_data.mjs, rt.html, rt_ui.js (a fail puts nothing live). Every run: docs/rtmix5/.

RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=set5 n=360 -> guess 70% right v never guesses 52.8 (v0.600.3, RED as required); RTMIX5 SET fails=10
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360 -> RTMIX2 BARS fails=0, the same 26 numbers as docs/rtmix4/live_v0600_3_bars3.txt (diff empty, final code)
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=grid -> RTMIX4 GRID best=hold/cb/evclinch 45.6% (final code, options off)
RESULT: probe=set5 tune=card.by!:dmg,... (S4) -> guess curve in its slots, situation reader 65.8 / control 50.6; bars=3 RTMIX2 BARS fails=5, grid 95.0
RESULT: probe=set5 tune=block.wrong:0 -> RTMIX2 BARS fails=0, RTMIX3 fails=0, grid best 43.1, guess 70% right 59.7 (LIVE CANDIDATE)
RESULT: RTMIX5 FAILED: guess 90% right v never guesses 82.5 (bar under 80) on the best tally set L2, which also breaks 7 project bars

RTMIX5 FAILED: guess 90% right v never guesses (bar under 80)
