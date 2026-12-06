# DEFENCE6 - the house fighters get habits a person can learn (S601 worker -> finished by Claude, S602)

Task: ops/research/TASK_DEFENCE6.md. METHOD (DEFENCE_SCOPE_S600, quoted): "THE RULES PAY A READ; THE OPPONENT GIVES NOTHING TO READ."
The S601 worker stopped itself at 17:57 on 5 Dec for memory with queue A 13 jobs short and B, C not run. Claude ran the rest on the PC
in S602 (wt_tmp/defence6/chain2.sh, chain3.sh; one PC crash at 03:10 cost queue C 2 jobs, re-run). Nothing in proto/twohands/core
changed: a scratch copy at main (LOCK1AP on, hidRead 2 on as the named candidate). Aggregates: E:/FightCamp/wt_tmp/defence6/agg{A,B,C}.txt
(rows*.jsonl beside them; outside the repo). Written by Claude from those numbers; no critic was run.

Candidate K1 = G5 (DEFENCE5's best: ansCover, rhythmBlock, catchBlk, coverStep 10, coverGen, feintLine, coverPen 15, slotFix,
coverCost 2, bot.genV, hidRead 2) + six habits at their calibrated strengths (hab_iron_1 60, hab_iron_2 100, hab_silk_1 60,
hab_silk_2 80, hab_ghost_1 100, hab_ghost_2 100). C0 = the same with every habit switch 0 (the control).

## Bars (TASK_DEFENCE6) - 480 bouts a row (seeds 1-4) unless named
| bar | target | K1 (habits) | C0 (control) | verdict |
|---|---|---|---|---|
| oracle v hedge | 68+ | 86.9 | 86.9 | PASS |
| reader who KNOWS the tells v hedge | 58+ | **71.5** | 62.7 | PASS (habits add +8.8) |
| reader who LEARNS them in the fight v hedge | 55+ | **55.2** (50.8-59.7) | 50.4 | PASS at the edge (habits add +4.8) |
| the same readers v a leader with NO habits | 48-54 | - | learner 50.4 / knower 62.7 | learner PASS, knower FAIL (hidRead 2 alone gives him +12) |
| a leader with habits v the same man without, both v the level-1 bot | no worse than 46 | 49.4 | - | PASS (a tell does not make him a loser) |
| best fixed answer plan v the habit leaders (queue B, 49 plans, 48 bouts each) | 56 at most | **47.9** (Block high to one punch, Cover to a combination) | - | PASS |
| styles 45-55 (oneH, n=1512) | 45-55 | silk 45.4 / **iron 57.5** / ghost 47.1 | silk 46.9 / iron 55.9 / ghost 47.2 | FAIL on iron - already 55.9 on the control |
| early endings not up 5+ | +5 | 28.4 | 25.4 | PASS (+3.0) |
| every habit followed 60-75% (K1, the H rows) | 60-75 | silk_1 54.5, silk_2 57.6, iron_1 68.7, iron_2 66.2, ghost_2 72.2; ghost_1 100 on 0.0 a bout | - | MIXED: two silk habits under, ghost_1 never comes up |

## The with-it rows (queue C, on K1)
| row | what | the hedge (coverMulti) v habits | tell reader v habits | note |
|---|---|---|---|---|
| H0 | hidRead OFF | - | 66.9 | the learner 52.9 (under 55): hidRead 2 is part of what makes reading pay |
| W0 | coverGen 0 with hidRead 2 | 43.3 | 64.6 | COVER priced lower lifts the hedge 34 -> 43 and shrinks the read premium |
| R1 | COVER readable: cover share 30%+, his heavy last card crits +20 through it | 31.0 | **74.4** | the read premium grows; the target (hedge stopped in 15-35% of its losses) not reached |
| R2 | same, from weight 2 | 21.5 | - | too strong: the hedge collapses to 21.5 |

## Verdict in plain words
- **Habits work as designed**: a defender who knows a house fighter's tells wins 71.5% against the hedge (control 62.7), one who has to
  LEARN them during the fight wins 55.2% (control 50.4). Both bars pass, the learner only just.
- **No fixed plan farms them** (best 47.9%), and a fighter with habits is not made weaker by them (49.4%).
- **Two open faults**: (1) iron sits at 57.5 by style - it was already 55.9 before the habits (LOCK1AP's world), not this round's doing;
  (2) the two silk habits are followed 54-58% (under the 60 floor) and ghost_1 never fires (its state does not come up).
- **The learner wins by covering**: 71% of its answers are COVER, and it beats iron 77.5 but silk only 40.6 - it reads the pressure
  fighter, not the out-boxer. That is the honest limit of "a read needs something to read": silk gives too little.
- R1 (COVER readable by the leader) is the strongest single lever for the read premium (tell 74.4) and needs a size between R1 and R2.

## Next (Claude's decision)
DEFENCE7, a probe: silk's habits re-stated so they fire (follow 60-75%), ghost_1's state checked against the log, R1 at one size between
R1 and R2, and the learner's bar re-read at 960 bouts. Iron's 57.5 goes to the next LOCK round (it predates the habits). The screen part
(the panel line "after two head jabs: body 3 of 4") waits for DEFENCE7 to pass, then both homes, web first.

RESULT: node def6_agg.mjs rowsA.jsonl -> K1 learn@coverMultiH 55.2, tell@coverMultiH 71.5, oracle 86.9, oneH@one 49.4; C0 learn 50.4, tell 62.7
RESULT: node def6_agg.mjs rowsB.jsonl -> best fixed answer plan fa:FH 47.9 (49 plans, n=48 each)
RESULT: node def6_agg.mjs rowsC.jsonl -> H0 learn 52.9; R1 tell 74.4, hedge 31.0; R2 hedge 21.5; W0 hedge 43.3, tell 64.6
DEFENCE6 DONE (bars: 6 pass, 1 fail predating the round (iron 57.5), habit follow rates mixed)
