# DEFENCE3 - defence by body part, round 3: a read that pays, a cover that costs, no dead Guard face (S597)

The task: ops/research/TASK_DEFENCE3.md. The map and menu table: ops/research/defence3/DEFENCE3_MAP.md.
Probe only, on a scratch copy of proto/twohands/core taken at 888b81523 (CARDS2 ON, genTie 1), in E:\FightCamp\wt_tmp\DEFENCE3.
No game file was edited. Every switch is OFF by default (0 = today). Patch: ops/research/defence3/scratch.patch (vs that snapshot).
Code: def3_probe.mjs (boxing), def3m_probe.mjs (kick deck), def3_agg.mjs (pools the seeds, prints each bar with its 95% range),
runner.sh + queue.txt / queue3.txt (what ran), smoke_kick.mjs (the crash check). Raw rows: probe_rows.jsonl; pooled table: agg.txt.
Note: FIGHT4FIX1 (tiredDef 5 ON, b41a87fd1) landed on main after the snapshot; these numbers do not include it.
Which study this follows (prior_research.py defence cover feint guard): DEFENCE2's two critics (defence2/CRITIC_A.md, CRITIC_B.md);
their "To reach 10/10" lists are this round's spec. The GUARDDMG1 rounds the tool ranks first are the older guard meter, not this question.

## Sample sizes and the range
4 seeds every row. Base rows 240 bouts (styles and pairings), habit and think rows 480 bouts. Every number below is
"value +/- 95% range" from the pooled bouts. At 480 bouts the range is about +/-4.5; at 240 a style is +/-7.7 and a pairing
+/-10.7. A bar passes only when the whole range sits inside it.

## In plain words
- **The price on COVER that works is generalship, not stop %.** With COVER and off rhythm on (D2), always-COVER wins 59.8%.
  Add only "each COVER gives the leader +1 ring generalship" and the SAME bouts (same dice, same punches) are scored again:
  always-COVER falls to 48.1%. Shelling now loses close rounds, as in a real fight.
- **The leaking COVER gives the best style balance** (worst pairing 55.0, every style 47.5-53.8) and brings the early-ending rate
  back (31.7%). On its own it barely weakens the COVER habit (56.9).
- **With everything on and coverPen 15 (SETc15), the boxing numbers are the best of any round:** always-COVER 47.9, styles
  50.0 / 47.5 / 52.5, worst pairing 57.5, always-HIGH 25.6, always-LOW 4.2, block-the-shown-zone 25.8 (today 41.7).
- **CATCH punishes the lazy read without paying the one-zone habit:** always-HIGH with CATCH 19.2% (bar under 42). The bots
  get about 4 catches a bout. But it does not raise the thinking premium.
- **The thinking premium (two-step v one-step) does not move in any row** - today 55.6, every config 52.5-55.6, all inside
  the noise. That row measures how far the bot looks ahead when it LEADS; both bots already read the defence the same way.
  The row that measures a defensive read is **reading v guessing** (the one-step bot v a defender who picks HIGH / LOW / COVER /
  SLIP / ROLL at random): the reader wins 75.6% today, 71.1% with D2, 69.0% with SET. Reading pays a lot; the hedge (COVER)
  makes a guess a little less costly.
- **The feint is neutral at 480 bouts in every config** (always-feint and never-feint all 48.0-52.9). Round 2's "the feint pays"
  (never-feint 45.9) was 120 bouts plus the noFeint fallback that still feinted. D1 v D2 (critic B's question): neither COVER
  nor off rhythm makes the feint pay. What COVER did do: the counter after a held feint (feintPunish) fell from 1.21 a bout
  (today) to 0.22 (D2); the feint by line brings it back to 0.68 (SET).
- **Kick deck: the bot crash is fixed in the bot, and CHECK is still dead.** The fix (chooseAnswer tries an answer only in the
  guessed combinations that offer it) ends the crash with the rules gate untouched (untouched files: 3 of 6 bouts crash; with the
  fix 6 of 6 finish). But the bots CHECK on 1.1-2.2% of standing answers even when CHECK is always offered, only CHECK hurts the
  shin, and checkBack is 5 - always-CHECK wins 14.5-24.1%. The fake's off rhythm fires 0.01 times a bout (fakes are rare).
- **Stoppages: the COVER habit still takes the knockout away.** Its bouts end early 7.7-9.0% of the time (bar 15%+), even when
  it loses. The price is on the cards, not the chin.

## Loop trials (one rep each, before the full probe; trial.txt, 30-36 bouts)
| Loop | Trial | Cap held? |
|---|---|---|
| CATCH -> more counters -> harder zone reads | always-HIGH with every switch on: 20.0% (bar under 42) | yes |
| COVER -> generalship to the leader | always-COVER with every switch on: 53.3%, early 6.7% | the price works on the cards, not on the stoppage rate (confirmed at 480 bouts) |
| Feint -> off rhythm -> more feints | always-feint with every switch on: 53.3% (30 bouts) | inside the noise; at 480 bouts 50.4 |
| Zone habit -> hab.see aims at the open zone | kick deck always-CHECK 25.0%, always-COVER 37.5% | yes (no habit pays) |

## Boxing (house bots; configs; T = today on the snapshot)
D1 = ansCover. D2 = D1 + rhythmBlock. catch / leak / gen / line = D2 + catchBlk / coverStep 10 / coverGen 1 / feintLine.
SET = D2 + all four. SETc15 / SETc20 = SET with coverPen 15 / 20.

| Config | silk / iron / ghost (240) | worst pairing | early | think (480) |
|---|---|---|---|---|
| T | 41.3 / 54.4 / 54.4 (+/-7.7) | ghost v silk 66.3 +/-10.4 | 36.3 +/-6.1 | 55.6 +/-4.4 |
| D1 | 47.5 / 52.5 / 50.0 | ghost v silk 57.5 +/-10.8 | 17.1 +/-4.8 | - |
| D2 | 39.4 / 53.1 / 57.5 | ghost v silk 65.0 +/-10.5 | 22.1 +/-5.2 | 54.0 +/-4.5 |
| catch | 48.1 / 47.5 / 54.4 | ghost v silk 61.3 +/-10.7 | 20.0 +/-5.1 | 52.9 +/-4.5 |
| leak | 53.8 / 48.8 / 47.5 | silk v iron 55.0 +/-10.9 | 31.7 +/-5.9 | 55.2 +/-4.4 |
| gen | 42.5 / 49.4 / 58.1 | ghost v silk 65.0 +/-10.5 | 22.1 +/-5.2 | 55.0 +/-4.5 |
| line | 40.6 / 50.6 / 58.8 | ghost v silk 66.3 +/-10.4 | 19.6 +/-5.0 | 55.6 +/-4.4 |
| SET | 47.8 / 53.1 / 49.1 | iron v ghost 61.3 +/-10.7 | 29.6 +/-5.8 | 52.5 +/-4.5 |
| **SETc15** | **50.0 / 47.5 / 52.5** | **silk v iron 57.5 +/-10.8** | 32.5 +/-5.9 | 53.8 +/-4.5 |
| SETc20 | 53.1 / 44.1 / 52.8 | silk v iron 62.5 +/-10.6 | 29.6 +/-5.8 | 54.6 +/-4.5 |

Habits v the one-step bot (480 bouts, +/-3.1 to 4.5; early = share of that row's bouts that end inside the distance):
| Habit | T | D1 | D2 | catch | leak | gen | line | SET | SETc15 | SETc20 |
|---|---|---|---|---|---|---|---|---|---|---|
| always HIGH | 21.7 (240) | | | **19.2** | | | | 25.6 | | |
| always LOW | 6.3 (240) | | | | | | | 4.2 | | |
| block the shown zone | 41.7 (240) | | | | | | | **25.8** | | |
| always COVER (early) | - | | 59.8 (4.6) | | 56.9 (9.0) | **48.1 (4.6)** | | 53.5 (8.1) | **47.9 (8.5)** | 40.5 (7.7) |
| always feint | 52.9 | 48.4 | 50.6 | | | | 48.0 | 50.4 | | |
| never feint | 51.4 | 49.8 | 49.6 | | | | | 51.1 | | |
| **reading v guessing** (the guesser's %) | 24.4 | | 28.9 | | | | | 31.0 | | |

Per bout (base rows): CATCH windows opened 4.3 (SET), counters taken 9.2 (SET) v 7.7 (T); COVER generalship given 2.9 (SET);
feints 7.9, bitten 3.0 (of them on a block 0.9), held 2.7, held-and-countered 0.68 (T 1.21, D2 0.22).

## Kick deck (fight4m, pool hands / blade / anvil / vine; base 240, habits and think 480)
Ktoday = mergeCheck 1. K2real = mergeCheck 0 with the bot fix only (the real rules files + the bot fix). K3 = K2real + COVER +
checkOwn + checkAll + kickRhythm 15 + coverStep 10. K3cb5 = K3 + checkBack 5.

| Config | hands / blade / anvil / vine | worst pairing | early | think | CHECK / COVER share of standing answers |
|---|---|---|---|---|---|
| Ktoday | 54.6 / 41.3 / 55.4 / 48.8 (+/-8.9) | hands v blade 75.0 +/-13.4 | 28.3 | 50.5 +/-4.5 | - |
| K2real | 55.4 / 44.2 / 54.6 / 45.8 | hands v blade 70.0 +/-14.2 | 37.5 | 49.0 +/-4.5 | 2.2 / - |
| K3 | 51.7 / 43.8 / 52.1 / 52.5 | hands v blade 62.5 +/-15.0 | 30.0 | 50.7 +/-4.5 | 1.1 / 7.1 |
| K3cb5 | 50.0 / 44.6 / 52.1 / 53.3 | hands v blade 60.0 +/-15.2 | 29.2 | - | 1.3 / 6.9 |

Kick habits (480): K2real always-CHECK 24.1. K3: always-CHECK 15.1, always-COVER 44.0, always-HIGH 25.9, always-LOW 14.7.
K3cb5 always-CHECK 14.5. A fixed kick habit can answer only standing: it was used on 42-56% of its answers, the bot answered the rest.
(K2real's always-COVER row is void: COVER is not offered there.)

## Bars
| Bar | Result |
|---|---|
| Thinking premium two-step v one-step 55+ outside the noise | **FAIL** in every row, today included (55.6 +/-4.4). The row cannot see a defensive read; reading v guessing can (69-76) |
| always-COVER 45-52 | **NEARLY** with SETc15: 47.9 +/-4.5 (43.4-52.4); gen alone 48.1 +/-4.5. Not wholly inside |
| always-COVER stoppage rate 15%+ | **FAIL**: 7.7-9.0% early in every COVER row |
| always-HIGH / always-LOW under 42 | **PASS**: 25.6 +/-3.9 / 4.2 +/-1.8 (SET); CATCH alone 19.2 +/-3.5 |
| Styles 45-55, worst pairing 58 or less | **POINT PASS, RANGE NOT PROVEN** with SETc15 (50.0 / 47.5 / 52.5 +/-7.7; 57.5 +/-10.8). At 240 bouts a range of +/-7.7 cannot sit inside 45-55; proving it needs about 1,500 bouts a row. Today on the same harness: silk 41.3, ghost v silk 66.3 |
| always-feint and never-feint both under 50 | **FAIL**: 48.0-52.9 everywhere, inside the noise. The feint is neutral, not exploitable either way |
| Early-ending rate beside every coverPen row | done (tables above) |
| Kick deck: CHECK used 10%+ by the bots | **FAIL**: 1.1-2.2% |
| Kick deck: K2 on the real files | done: the bot fix alone ends the crash (rules gate untouched); K2real is less balanced than round 2's patched K2 (worst 70.0 v 57.5) |

## Verdict (designer)
1. **Keep for round 4, as one candidate set (SETc15):** COVER as an answer at coverPen 15, its +1 generalship price, the leak by slot,
   CATCH, off rhythm on a block of the faked zone, the feint by line. Guard face stays cut.
2. **COVER's stoppage price is still missing.** Proposed for round 4 (not probed): the third COVER in a row breaks the shell
   (no stop on that exchange's last punch), so a man who only covers can be stopped.
3. **Measure defence by reading v guessing**, beside the two-step row. The two-step row stays the lead's measure.
4. **Kick deck CHECK does not pay its way, even always offered and with checkBack 5.** Proposed for round 4: go back to
   mergeCheck 1 (LOW also checks leg kicks) and keep checkOwn (COVER never hurts the shin), so the shin reward sits on a read
   without a dead button; keep the bot fix in any case (it is a real bug in fight4m_bots.mjs chooseAnswer).
5. **The feint needs its own lever**: at 480 bouts nothing here makes it pay or lose.
6. Nothing goes into the game before two critics score DEPTH and BALANCE at 7+.

## Critics
Not run from this worker (a nested claude launch is refused here, as in DEFENCE2 and PLANWATCH6). The main session launches them;
briefs: ops/research/defence3/CRITIC_BRIEF_A.md (plain) and CRITIC_BRIEF_B.md (code-checked).

DEFENCE3 DONE
