# PROGRESS5 - progression round 5: a third family that shows, Heavy hands capped, an honest read by style (S601)

Result: **PROGRESS5 FAILED: Heavy hands capped - early endings +13.3 (2-stamina hooks) / +13.5 (hook line) over the baseline row
(bar: no more than +5), at the smallest size there is (+1 damage).** Both pass the win bar (55.0 / 55.9, bar 53-60). Sharp hands
passes as "the jab pays for itself, once a round" (54.6, n=960). The pairs are all 48.9 - 50.8. As step 5 of the task says, I did
not touch PROGRESSION_SCOPE_S597.md 2b and I wrote no critic briefs.

A second finding the scope needs: **on the rules as they are on main today, Engine +2 no longer passes: 51.4 (n=960, bar 53-60).**
It read 56.5 in PROGRESS4. Every lever that gives one corner an edge, Engine included, now ends bouts early 11-14 points more
often than the baseline row (see "What the numbers say" 3).

Task: ops/research/TASK_PROGRESS5.md. **The control arm runs on main's rules as they are now, with LOCK1AP (clinch2 60, clinchUp
25, BOT.reserve 6) and KICKUI1 (kickOpen 0).** No rule file was edited.

Prior research followed: docs/PROGRESS4_RESULT.md (its numbers; NOT its by-style reading), docs/PROGRESS3_RESULT.md ("stamina is
the lever"), docs/PROGRESS2_RESULT.md, PROGRESSION_SCOPE_S597.md 2b, DESIGN_PROGRESSION1. `python ops/Tools/prior_research.py
stinging jab stamina refund heavy hooks cap` (my own words) added one thing: SYNERGY1 (John, S600), where a landed Jab / Stiff Jab
fills "read" pips that cash in on an Overhand or Uppercut. It is the same idea as the jab's pay (a landed straight pays for
something), but it is a design with no measurement behind it. It adds nothing measured.

## Decided by Claude (per the task)
1. A baseline row first: Usable v Usable on the six ordered pairs of DIFFERENT men only (no mirror), n=480, N=20. It sets each
   man's own level and this probe's own early-ending baseline (45.8%). Every row prints each man's DELTA against that baseline,
   on different men only, with its 95% range. A style-fit is claimed only when that range leaves 0.
2. Sharp hands, two levers: a) Stinging straights (Jab, Body Jab, Stiff Jab, Cross +1 damage); b) the jab pays for itself (a
   straight of his that lands clean gives 1 stamina back when the exchange resolves, capped at his tank). The driver reads what
   each man landed from the round card (G.rl), so blocked, slipped or missed punches pay nothing.
3. Heavy hands capped: a) +1 damage on the 2-stamina hooks (Left Hook, Check Hook, Left Body Hook, Right Hook); b) the same plus the
   Overhand. The Uppercut stays plain in both.
4. The stamina step, Engine +2 and the Overhand / Right Hook pick were measured in PROGRESS4. Only the control was re-run. **I added
   one reference row, Engine +2 v none.** The rules changed since PROGRESS4 and the baseline's early endings moved from 52.5 to
   45.8, so the early-ending bar needed a known lever to check against. It also gives the pairs their Engine number.

## How it was run
- proto/twohands/tools/progress5/: progress5_probe.mjs (copied from PROGRESS4 and extended), progress5_run.sh (a bash queue, each
  (row, seed) its own node process, 2 at a time, so at most 2 node processes; it checks the watchdog before every job and waits
  on RED), progress5_agg.mjs. Dealt lists and card copies are set after newGame, as in PROGRESS2 / 3 / 4.
- Population: silk (out), iron (press), ghost (counter). Every ordered pair, corners swapped every bout. Apart from the baseline
  row, the two corners differ only in the one lever the row names. Both corners run the house odds bot at level 1, N=20 plans.
- One-rep trial first (docs/progress5/trial.txt): one bout of each row kind, and every bout ended. Then 4 seeds x 120 a row
  (n=480). Rows within 1.5 of a bar edge were repeated with seeds 5-8 (n=960): Stinging straights, the jab pays once a round, and
  Engine +2. Each row was appended to docs/progress5/probe.jsonl as it landed (log docs/progress5/runner.log). The full sum is in
  docs/progress5/agg.txt. The watchdog stayed GREEN the whole time: no RED, no wait.
- Tuning: round 1 = sting1, jabpay (once an exchange), jabpayR (once a round), heavy2c1, heavyh1. The jab's pay once an exchange
  gave 9.46 stamina a bout, over the 6 the feedback-loop rule allows, so the lever drops to once a round, as the task says.
  Round 2 was not used for sizes: Stinging +2 cannot pass a bar that +1 already fails on early endings (+10.7), and Heavy has no
  size below +1.
- One flaw, disclosed: in the baseline row (6 pairs, corners flipped every bout) silk v ghost always had ghost in corner A. The
  other two pairings swapped. The control row swaps every pairing properly and reads 46.3% early endings against the baseline's
  45.8, so the early baseline holds.

## Numbers (x's share, a draw counts half)
Baseline (Usable v Usable, different men, n=480): **silk 57.8 +/- 5.4 / iron 42.5 +/- 5.4 / ghost 49.7 +/- 5.5** against the field;
early endings **45.8%**; 2.89 rounds a bout; 33.3 cards a bout.

| Row | Bar | Result | n | Early (v 45.8) | Rounds | Stamina given | Per man DELTA v baseline (silk / iron / ghost, 95% ~ +/- 9-11) | Verdict |
|---|---|---|---|---|---|---|---|---|
| CONTROL Overhand / Right Hook | 45-55 | 50.8 | 480 | +0.4 | 2.90 | - | +1.1 / -6.9 / +8.0 | PASS, reproduces 51.2 |
| Stinging straights +1 | 53-60, early +5 | 53.0 | 960 | **+10.7** | 2.85 | - | -2.5 / +7.7 / -2.8 | FAIL (early) |
| Jab pays, once an exchange | 53-60 | 60.3 | 480 | +16.9 | 2.78 | 9.46 a bout | +5.6 / **+18.1** / +8.0 | DROPPED (over 6 a bout) |
| **Jab pays, once a round** | 53-60 | **54.6** | 960 | +6.1 | 2.87 | 2.17 a bout | +3.3 / +5.1 / +3.7 | **PASS - Sharp hands** |
| Heavy, 2-stamina hooks +1 | 53-60, early +5 | 55.0 | 480 | **+13.3** | 2.84 | - | -3.3 / **+17.1** / +4.2 | FAIL (early) |
| Heavy, hook line +1 | 53-60, early +5 | 55.9 | 480 | **+13.5** | 2.82 | - | -2.9 / **+15.2** / +9.0 | FAIL (early) |
| Engine +2 (reference) | 53-60 | **51.4** | 960 | +10.6 | 2.85 | 3.54 a bout | -1.1 / -0.2 / +4.2 | FAIL (passed 56.5 in PROGRESS4) |
| Jab pays (round) v Heavy 2c +1 | 45-55 | 48.9 | 480 | +16.0 | 2.83 | 2.11 | -1.6 / +0.8 / -2.1 | PASS |
| Jab pays (round) v Engine +2 | 45-55 | 50.5 | 480 | +16.5 | 2.82 | 2.11 | -2.0 / +1.7 / -2.6 | PASS |
| Heavy 2c +1 v Engine +2 | 45-55 | 50.8 | 480 | +14.4 | 2.82 | - | -1.6 / +3.7 / +1.3 | PASS |

The cards x throws a round: 11.5-11.8 in every row except the jab's pay once an exchange (12.6). Throws a bout: 32.5-35.0
(PROGRESS4's rows: the same range). The Body Jab, Overhand, Jab and Uppercut are the most-thrown cards in every row.

## What the numbers say
1. **Sharp hands has a lever that shows: the jab pays for itself, once a round** (54.6 +/- 3.1, n=960). It gives 2.2 stamina a
   bout, less than Engine's 3.5, and it is paid for landing, not for waiting. Stinging straights reaches 53.0 on the edge, but it
   adds +10.7 early endings, so it is the worse of the two on both counts.
2. **Heavy hands cannot be capped under +5 early endings by choosing which cards it touches.** The 2-stamina hooks alone (+13.3)
   end bouts as often as the hook line with the Overhand (+13.5). The big cards are not what adds the stoppages. Any +1 damage on
   hooks does.
3. **The early-ending bar now catches every lever, not only Heavy.** Under today's rules, Engine +2 (stamina only, no damage) adds
   +10.6, Stinging +10.7, and every pair of two families adds +14 to +16. Only the control, where neither corner gains anything,
   stays at the baseline. In PROGRESS4, on the older rules, Engine +2 read -0.9 and Heavy +7.9. My reading, not tested here:
   LOCK1AP's bot reserve (BOT.reserve 6) holds stamina back, so any edge in stamina or damage turns into finishing power rather
   than more scoring. A bar of "+5 early endings" set on the old rules may not be reachable for ANY family on the new ones. That
   is a call on the bar itself, for the scope (see "For the next round").
4. **Engine +2 no longer passes** (51.4, n=960), where it read 56.5 before LOCK1AP / KICKUI1. The scope's Engine step size cannot
   be carried over as measured.
5. **No pair is solved:** 48.9 / 50.5 / 50.8, all near 50.
6. **By style, measured against the baseline.** The only claims the noise allows: **Heavy hands helps the pressure fighter, iron**
   (+17.1 +/- 10.9 on the 2-stamina hooks, +15.2 +/- 10.9 on the hook line). The jab's pay once an exchange helps iron too (+18.1),
   but that lever is dropped. Every other per-man delta is inside its noise. PROGRESS4's "Sharp hands hurts iron (42)" does not
   come back: iron's own level is 42.5, and his delta with Stinging is +7.7 +/- 8.7 and with the jab's pay +5.1 +/- 8.7. The
   control row's per-man deltas (+1.1 / -6.9 / +8.0, all inside +/- 11) show how big the noise is at n=480.

## Feedback loops
- **Stinging straights -> more early endings -> shorter bouts:** yes, +10.7. Rounds a bout 2.85 against the baseline's 2.89.
- **The jab pays -> more stamina -> more cards -> more straights landed:** once an exchange, the loop runs. It paid 9.46 a bout,
  raised cards a round from 11.5 to 12.6, and added +16.9 early endings. Capped at once a round, it pays 2.17 a bout, cards a round
  sit at 11.9 (11.5 baseline), and the loop is closed.
- **Heavy capped -> fewer early endings:** no. Both caps end as early as Heavy +1 on six cards did (PROGRESS4's +7.9 on the older
  rules, against a different baseline). Throws a bout are 32.5-33.4, the same as the others. The cheaper cards are not thrown more.

## For the next round (not run here)
- Keep Sharp hands = the jab pays for itself, once a round (54.6). It is the first Sharp lever that shows in three rounds.
- The early-ending bar needs a decision before Heavy (or Engine) can pass. Either (a) re-set it on today's rules against a known
  passing lever: the -1 stamina step was not re-run here and is the natural one to measure, or (b) re-measure what LOCK1AP's
  BOT.reserve does to stoppages (reserve 0 v 6, control only), because the jump came with it.
- Engine's size must be measured again on today's rules (+2 reads 51.4; +3 is the next size).

RESULT: tools/progress5/progress5_probe.mjs probe=trial -> PROGRESS5 trial ok, N=20 (25.2 s)
RESULT: baseline usable v usable (different men, n=480) -> silk 57.8 / iron 42.5 / ghost 49.7, early 45.8%
RESULT: control Overhand / Right Hook -> 50.8% +/- 4.5 (n=480), reproduces 51.2
RESULT: Sharp hands = jab pays once a round 54.6% +/- 3.1 (n=960) PASS; Stinging +1 53.0 (n=960) early +10.7 FAIL; jab pays once an exchange 9.46 stamina a bout, dropped
RESULT: Heavy 2-stamina hooks +1 55.0 early +13.3 FAIL; Heavy hook line +1 55.9 early +13.5 FAIL (bar +5)
RESULT: Engine +2 reference 51.4% (n=960) FAIL (53-60), early +10.6
RESULT: pairs 48.9 / 50.5 / 50.8 PASS (45-55); style-fit: Heavy hands helps iron (+17.1 / +15.2, outside the noise)
RESULT: rules on main with LOCK1AP (clinch2 60, clinchUp 25, BOT.reserve 6) and KICKUI1 (kickOpen 0); no rule file edited

PROGRESS5 FAILED: Heavy hands capped, early endings +13.3 / +13.5 over the baseline (bar +5) at the smallest size
