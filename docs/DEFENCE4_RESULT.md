# DEFENCE4 - defence by body part, probe round 4: the shell break, the bots see the price (S597)

The task: ops/research/TASK_DEFENCE4.md. The map and menu table: ops/research/defence4/DEFENCE4_MAP.md.
Probe only, on a scratch copy of proto/twohands/core taken from main at **889fb99dc** (FIGHT4FIX1 tiredDef 5 ON), in
E:\FightCamp\wt_tmp\DEFENCE4. No game file was edited; every switch is 0 = today. Patch: ops/research/defence4/scratch.patch
(fight4_rules.mjs + fight4_bots.mjs against 889fb99dc; round 3's hunks were re-ported by hand: 4 of 7 no longer applied).
Code: def4_probe.mjs (round 3's def3_probe.mjs plus four rows), def4_agg.mjs (unchanged pooling), runner.sh, queue1-4.txt (the
screens), queueF.txt (the candidate's rows), slotcheck.mjs. Raw rows: rows.jsonl (screens), final.jsonl (the candidate); pooled:
agg_final.txt. Study followed (prior_research defence cover shell): DEFENCE3's two critics (defence3/CRITIC_A.md, CRITIC_B.md).

## In plain words
- **The shell break does not do the job it was asked for.** Breaking the guard on the 3rd (or 2nd) COVER of a round crushes the
  man who covers every time (always-COVER 50.8 -> 9.6 / 7.7) but barely touches critic B's smarter hedge, coverMulti (COVER the
  combinations, block the shown zone on a single punch): 59.2 -> 57.9 / 56.3. The pure shell covers ~10 times a round and breaks
  every exchange; the hedge covers ~4 times and breaks about once. Breaking it at the 4th or 5th, or making the break open every
  punch after it, never brings both rows into 45-52 together (table below). **It is not in the candidate.**
- **What prices the hedge is the stamina: COVER costs 2, not 1.** A shell that stops everything at once spends more of the man.
  On its own it takes always-COVER 50.8 -> 46.3 and coverMulti 59.2 -> 50.0 in the same screen, and the styles stay level.
- **The bots now see the price.** value() counts the ring generalship each COVER hands the leader (genV 1): the bots cover on
  3.0% of their answers (was 8.6%) and block by zone 32.6%. At genV 2 with a shell value too the styles slide (iron 59-64), so 1.
- **The candidate F2** = round 3's SETc15 + slotFix + COVER costs 2 + the bots see the generalship (genV 1). On today's main:
  styles **50.4 / 48.8 / 50.8 +/-3.1 at 1,512 bouts - proven inside 45-55**; worst pairing silk v iron 54.2 +/-4.4;
  always-COVER **46.5 +/-3.2**; coverMulti **50.4 +/-3.2** (both points inside 45-52, neither whole range: 960 bouts was not enough,
  each range is 6.4 wide in a 7-point band); the feint now pays (never-feint 44.9 +/-4.4).
- **The defensive read still does not pay.** The isolating row - a level-2 DEFENDER with a level-1 leader against the plain
  level-1 bot - wins **51.5 +/-4.5**, not 55+, and is not above coverMulti (50.4). Against the BEST no-read habit (coverMulti)
  the reading bot wins 49.6: **no thinking premium for defence**. Reading beats nonsense (the whole-menu guesser wins 21.0), but
  not the best hedge.
- **Block the shown zone is crushed, not beaten**: 31.6 +/-4.2 (bar 35-45). The CATCH + off-rhythm pair punishes the first
  thing a new player does harder than the brief wants.
- **The coverer is still almost never stopped**: always-COVER is stopped in 4.1% of the bouts he loses, coverMulti 7.8%.
- **Kick deck: not run.** The brief says kick deck second, only if boxing passes. Boxing fails two bars (the read, block-the-shown).

## Loop trial (one rep, 1 seed x 24 base bouts, trial.jsonl)
| Config | bots COVER % | blocks % | bitten feints a bout | generalship from COVER a bout |
|---|---|---|---|---|
| C0 (round 3 set + slotFix) | 8.5 | 30.1 | 2.83 | 2.29 |
| S3 (shell break at 3) | 8.5 | 30.5 | 2.83 | 2.29 (the bots never reach 3 COVERs) |
| S3b (S3 + bots see the price) | 3.5 | 31.1 | 2.96 | 0.96 |
The loop moved the way the brief says (costlier COVER -> fewer covers -> more zone blocks -> a little more feint bite) and
stopped there: at 1,512 bouts the bots cover 3.0%, block 32.6%, feints bite 3.08 a bout, generalship from COVER 0.94 a bout.
Caps held: the shell count resets each round (f.covR = 0 with the round), generalship is the existing genTie / genClose 1.

## Screens (2 seeds: COVER rows 240 bouts +/-6.3, base 120 bouts +/-11 - a filter, not a verdict)
| Config | What | always-COVER (240) | coverMulti (240) | styles silk / iron / ghost (120, +/-11) | worst pairing | bots COVER % |
|---|---|---|---|---|---|---|
| C0 | round 3 SETc15 + slotFix (the start) | 50.8 +/-6.3 | 59.2 +/-6.2 | 50.0 / 52.5 / 47.5 | iron v ghost 65.0 | 8.6 |
| S3 | C0 + shell break at the 3rd COVER | 9.6 +/-3.7 | 57.9 +/-6.2 | 50.0 / 52.5 / 47.5 | iron v ghost 65.0 | 8.5 |
| S2 | C0 + shell break at the 2nd | 7.7 +/-3.4 | 56.3 +/-6.3 | 48.8 / 51.3 / 50.0 | ghost v silk 60.0 | 7.4 |
| S3b | S3 + bots see the price (genV 2, shellV 2) | 15.0 +/-4.5 | 57.7 +/-6.3 | 46.3 / 58.8 / 45.0 | iron v ghost 67.5 | 3.2 |
| S2b | S2 + bots see the price | 7.5 +/-3.3 | 55.0 +/-6.3 | 41.3 / 63.8 / 45.0 | iron v ghost 67.5 | 2.8 |
| X1 | S3 + leak 15 a slot | 10.4 +/-3.9 | 58.3 +/-6.2 | 50.0 / 43.8 / 56.3 | silk v iron 67.5 | 6.3 |
| X2 | S3 + shellAll (every punch after the break) | 8.8 +/-3.6 | 47.9 +/-6.3 | 43.8 / 53.8 / 52.5 | ghost v silk 70.0 | 8.6 |
| X3 | S3 + coverGen 2 | 9.6 +/-3.7 | 55.8 +/-6.3 | 50.0 / 53.8 / 46.3 | iron v ghost 67.5 | 8.5 |
| X5 | S3 + COVER costs 2 | 15.4 +/-4.6 | 50.4 +/-6.3 | 55.0 / 42.5 / 52.5 | silk v iron 62.5 | 4.5 |
| Y1 | C0 + COVER costs 2 | 46.3 +/-6.3 | 50.0 +/-6.3 | 52.5 / 46.3 / 51.3 | silk v iron 57.5 | 4.5 |
| Y2 | Y1 + shell break at the 5th | 41.9 +/-6.2 | 50.8 +/-6.3 | 52.5 / 46.3 / 51.3 | silk v iron 57.5 | 4.5 |
| Y3 | C0 + shellAll at the 5th | 45.8 +/-6.3 | 59.6 +/-6.2 | 50.0 / 52.5 / 47.5 | iron v ghost 65.0 | 8.6 |
| Y4 | C0 + shellAll at the 4th | 25.4 +/-5.5 | 60.6 +/-6.2 | 50.0 / 52.5 / 47.5 | iron v ghost 65.0 | 8.6 |
| F1 | Y2 + bots see the price (genV 1, shellV 1) | 40.4 +/-6.2 | 51.7 +/-6.3 | 52.5 / 43.8 / 53.8 | silk v iron 57.5 | 2.4 |
| F2 | Y1 + bots see the price (genV 1) | 49.2 +/-6.3 | 51.3 +/-6.3 | 53.8 / 43.8 / 52.5 | silk v iron 57.5 | 2.5 |

Reading: every shell-break row (S, X, Y3, Y4) puts always-COVER far under the bar or leaves coverMulti far over it. Only the
stamina price (X5, Y1, Y2, F1, F2) brings coverMulti to ~50. Y2 / F1 (cost 2 + break at the 5th) cost always-COVER 4-6 more
points and add nothing to the hedge row (0.1 breaks a bout). F2 went to the full rows.

## The candidate F2: every row on F2 itself (4 seeds; COVER rows 8 seeds)
tune: ansCover:1,rhythmBlock:1,catchBlk:1,coverStep:10,coverGen:1,feintLine:1,coverPen:15,slotFix:1,coverCost:2,bot.genV:1
Base row, 1,512 bouts: styles silk 50.4 +/-3.1 / iron 48.8 +/-3.1 / ghost 50.8 +/-3.1; worst pairing silk v iron 54.2 +/-4.4
(49.8-58.5); early endings 29.9 +/-2.3.
Bots' answers: block 32.6, slip 25.7, trade 17.7, roll 13, cover 3, clinch 4, none 3.3, back 0.7 (%).
Per bout: CATCH windows opened 2.86 (counted only when a window really opens - critic B #12), counters 9.06,
feints 8.03, bitten 3.08 (on a block 1.02), held 2.52, held-and-countered 0.66, knockdowns 0.58.

Habits v the level-1 bot ("stopped him / was stopped" = the habit's early wins / early losses):
| Row | Bouts | Win % +/- 95% (range) | Early % | Stopped him / was stopped | Habit used | Bar |
|---|---|---|---|---|---|---|
| always COVER | 960 | 46.5 +/-3.2 (43.3-49.6) | 7.2 | 48 / 21 (4.1% of his losses) | 78.5% | 45-52 whole range: **FAIL** (point in, low edge 43.3) |
| coverMulti (critic B's hedge) | 960 | 50.4 +/-3.2 (47.3-53.6) | 8.3 | 43 / 37 (7.8% of his losses) | 93.5% | 45-52 whole range: **FAIL** (point in, high edge 53.6) |
| block the shown zone | 480 | 31.6 +/-4.2 (27.4-35.7) | 30.2 | 29 / 116 (35.3% of his losses) | 97.7% | 35-45: **FAIL** (31.6, crushed) |
| always HIGH | 480 | 27.3 +/-4.0 (23.3-31.3) | 30.0 | 27 / 117 (33.5% of his losses) | 92.8% | under 42: PASS |
| always LOW | 480 | 7.9 +/-2.4 (5.5-10.3) | 80.2 | 4 / 381 (86.2% of his losses) | 99.8% | under 42: PASS |
| guess (block / cover / slip / roll) | 480 | 28.8 +/-4.0 (24.7-32.8) | 29.2 | 32 / 108 (31.6% of his losses) | 97.1% | sanity row |
| guess over the WHOLE menu | 480 | 21.0 +/-3.6 (17.4-24.7) | 47.7 | 42 / 187 (49.3% of his losses) | 100.0% | sanity row |
| reading DEFENDER (level-2 answers, level-1 lead) v level-1 | 480 | 51.5 +/-4.5 (47.0-55.9) | 26.9 | 60 / 69 (29.6% of his losses) | bot | 55+ and above coverMulti: **FAIL** |
| level-2 defence + level-1 lead v level-1 defence + level-2 lead | 480 | 51.5 +/-4.5 (47.0-55.9) | 30.8 | 82 / 66 (28.3% of his losses) | bot | - |
| always feint (= the base bot: it already feints at the cap) | 480 | 51.5 +/-4.5 (47.0-55.9) | 29.8 | 74 / 69 (29.6% of his losses) | bot | - |
| never feint | 480 | 44.9 +/-4.4 (40.4-49.3) | 26.0 | 54 / 71 (26.8% of his losses) | bot | under 50 = the feint pays: PASS by 0.7 |

Notes on the rows: always-COVER is used on 78.5% of its answers - at 1 stamina COVER (cost 2) is not on the menu and the bot
answers. "always feint" is the base bot (it already feints at the cap of 1 a round, critic B #32); only never-feint is a real arm.
"cross" and "readDef" land on the same number by chance (different bouts: 82/66 v 60/69 early).

## Slot count after a feint (critic B #6), slotcheck.mjs
COVER's stop % on a 2-punch lead v a fake + 2 punches (the first pool fighter against the second, seed 5, coverPen 15, +10 a slot):
slotFix 0: 73 / 63 v **63 / 53** (the fake counted as a punch). slotFix 1: 73 / 63 v **73 / 63**. The shown leak now matches
the punch it meets. In the candidate.

## Bars (brief item 7)
| Bar | Result |
|---|---|
| always-COVER 45-52, whole range | **FAIL by the range**: 46.5 +/-3.2 (43.3-49.6). Point inside |
| coverMulti 45-52, whole range | **FAIL by the range**: 50.4 +/-3.2 (47.3-53.6). Point inside. Round 3: 56.7 (52.3-61.1) |
| Styles 45-55 | **PASS, proven**: 50.4 / 48.8 / 50.8, every range +/-3.1 inside (1,512 bouts) |
| Worst pairing under 58 | **POINT PASS**: 54.2 +/-4.4 (49.8-58.6); the top 0.6 of the range sits over 58 |
| Block the shown zone 35-45 | **FAIL**: 31.6 +/-4.2 |
| Reading defender 55+ and above coverMulti | **FAIL**: 51.5 +/-4.5, v coverMulti 50.4 |
| Thinking premium v the BEST no-read habit | **none**: the reader wins 49.6 v coverMulti (the best habit); v always-HIGH 72.7, v the whole-menu guesser 79.0 |
| Shell break at 3 and at 2 | tried: **FAIL** (always-COVER 9.6 / 7.7, coverMulti 57.9 / 56.3) - cut |
| Bots see the price | **done**: genV 1 in value(); COVER share 8.6 -> 3.0%, styles level |
| Kick deck | **not run** (boxing does not pass; brief item 8) |

## Verdict (designer)
1. **Keep for round 5:** F2 - COVER as an answer at coverPen 15 leaking +10 a slot (thrown punches only), COVER costs 2
   stamina, +1 ring generalship to the leader each time and the bots price it (genV 1), CATCH (badge: "counter, ends his
   combination"), off rhythm on a block of the faked zone, the feint by line. Its balance is the best of any round and proven
   on styles.
2. **Cut the shell break.** It is a price on a habit nobody smart plays, and the "2 of 3" button would teach the player to cover
   twice a round and stop - which is the hedge it fails to price.
3. **The defence read is the open problem, not the hedge.** Two things stand between a reading defender and the 55+ bar: the
   read has nothing to read on hidden cards (the read panel, both critics' first depth item, still unbuilt and unprobed), and the
   bots' answer look-ahead is no better at level 2 than at level 1. Round 5 should probe the read panel as an observation for the
   bot (his feint rate by slot, his head:body after each opener) and measure readDef again - not another price on COVER.
4. **Block the shown zone needs to lose less** (31.6 -> 35-45): probe feintPen 10 on a zone block (slips keep 15), as critic B #4 says.
5. **COVER rows need ~1,000+ bouts and a point near 48.5** to sit wholly inside 45-52 (a 7-point band); at 960 they cannot unless
   the point is 48.5 +/-0.3. Say so to the critics rather than read the range as a design fault.
6. Nothing goes into the game before two critics score DEPTH and BALANCE at 7+.

## Critics
Not run from this worker (as in rounds 2 and 3, a nested launch is not done from a worker tab). Briefs:
ops/research/defence4/CRITIC_BRIEF_A.md (plain) and CRITIC_BRIEF_B.md (code-checked). Launch lines (repo root, a terminal):
  powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 "You are DEFENCE4 critic A. Read ops/research/defence4/CRITIC_BRIEF_A.md and do it end to end. Commit only your files by pathspec, push."
  powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 "You are DEFENCE4 critic B. Read ops/research/defence4/CRITIC_BRIEF_B.md and do it end to end. Commit only your files by pathspec, push."

DEFENCE4 DONE
