# NWGREY4 - New World builds greybox, round 4: ONE BUDGET (S614-S615)

**In one line:** paying for tree nodes with the same points as attributes fixed the trees - a fighter with 8 tree points now wins no more than one with none, and the best boxer fell from 86% to 67% - but the strongest builds are still too strong, and now it is the attribute bars themselves (a kickboxer with Wrestling 7, a Ring IQ wrestler), so the next fix is the price of the bars, not the trees.

Worktree E:/FightCamp/wt/nwgrey1, branch nwgrey4. Engine node only, LOOKAHEAD v LOOKAHEAD, LIVE 1.9, variant G bars, Arena's caps on, idle
priority, at most 2 lanes. Rows: E:/FightCamp/wt_tmp/NWGREY4 (summaries kept in docs/nwgrey4/*.json). Balance and depth only: nothing here is
built or played, so no fun score. Resumed once (the first worker was cut off at 03:00 on 11 Dec mid swing round 2; its state is commit 385a7d2).

**Prior research** (`python ops/Tools/prior_research.py trees signatures build budget`): NWGREY3_RESULT section 7 (this lever), NWBUILD1_FABLE /
NWBUILD1_OPUS (two trees an art, signatures), NWGREY2 section 5 (the bars). The work follows NWGREY3's verdict: no third round of trees on top;
make a node cost a bar point.

## 1. One budget

A run-end fighter has **20 points in all**: bar points above the art's floor + tree nodes (a node 1, a capstone 2). The start has 9. The search
draws the node points k uniformly (0-8 at the run end, 0-4 at the start), the bars from every legal build of 20 - k points and the tree from
every legal pick costing k (nwgrey4/budget4.mjs, search4.mjs). A row-2 node needs 1 node of its tree, a row-3 node 2, a capstone 3.

| arm | run end, best v the field (192 bouts) | above 58 / 65 / 70 | art means (Box / KB / Wre / BJJ) | top 20 with 3+ node points | diversity (50-58%) |
|---|---:|---|---|---:|---|
| **ONE** (nodes from the 20) | **79.2** | 29 / 12 / 6 | 48.7 / 55.8 / 46.6 / 40.7 | 13 | 84 builds, 59 shapes |
| SEP (20 bar points + a separate tree budget of 4) | 72.4 | 18 / 8 / 2 | 41.2 / 46.2 / 37.3 / 41.2 | 20 | 65 builds, 45 shapes |
| NWGREY3 (20 bars + 10 tree points on top, Boxing and Wrestling trees only) | 85.9 | - | Boxing 61 | - | - |

SEP plays against a stronger field (its drawn opponents hold 24 points), so its means are all lower and its best is not comparable one to one;
ONE is the arm this brief asks for and the one kept. **What one budget did**: win % by node points at the run end is flat (0 nodes 49.8%, 2 53.7%,
4 49.3%, 6 49.1%, 8 45.3%): a node buys what a bar point buys, no more. The best Boxing build went 86% -> 67%; the top v the field is no
longer a tree at all (the two 79% builds hold no node).

RESULT: one budget -> run-end best 79.2% v the field (NWGREY3 85.9%), node points flat (0: 49.8%, 8: 45.3%), no build above 20 points (check C2)
RESULT: SEP arm -> run-end best 72.4% v its own field (18 above 58), art means 37-46

## 2. Every art's trees and every node's solo swing

The swing: 16 run-end builds of the art, each with **that node alone** (a signature: equipped alone) and with none, v the run-end field, the
same seeds: 512 bouts a node (nwgrey4/run4.mjs node). Bar: worth one bar point - a node +1.5 to +3.5, a capstone +3 to +5, a signature +2 to +5.
Three rounds (docs/nwgrey4/swing_r1.md, swing_r2.md, swing.md):

| round | nodes inside | above | under | what changed |
|---|---:|---:|---:|---|
| 1 | 18 / 64 | 14 | 32 | the first trees (NWGREY3's, priced at one point; Kickboxing and BJJ new) |
| 2 | 40 / 64 | 9 | 15 | 45 nodes resized: Boxing's narrowed (one card, one round), Kickboxing's and the grapplers' moved to triggers that happen |
| 3 | **51 / 64** | 7 | 6 | the 24 outside resized; **6 cut**; KT6 capped once a round after the search (fired 2.16 a bout; now +1.9) |

The standard error of one node is 0.9-2.2 points at 512 bouts, so a swing is known to about +-3 (95%). The 7 "above" all sit within one SE of
their bar (BO4 +4.2, BO6 +3.8, BP6 +3.5, KT1 +4.1, JG1 +3.7, KPX +5.9 capstone, JB7 +3.5) and are kept, marked "in (one SE)"; check C6 reads one SE.
**Cut** (clearly outside after three rounds; not for sale, tree.CUT): JG2 Long guard +4.9, BPX Body then head (capstone) +1.2, KP7 Finisher -0.9,
WC7 Second effort 0.0, JB6 Squeeze +0.6, JG4 Sweeper -0.5. So Boxing's Pressure tree has no capstone now.

**BOXING - Out-fighter** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| BO1 Snap jab | 1 | his jabs +1 hit | a jab -> hit chance | 1 | +2.2 +-1.5 | 1.53 | in |
| BO2 Light feet | 1 | movement cards cost 1 less breath | a MOVE card -> breath | 1 | +3.0 +-1.3 | 3.29 | in |
| BO3 Catch and shoot | 1 | after a FULL answer, his strikes +1 hit in his next turn, once a round | a FULL answer -> hit chance | 1 | +1.8 +-1.3 | 1.24 | in |
| BO4 Double up | 2 | in rounds 2 and 3, a punch that lands after another landed that turn +1 damage, once a bout | a second landed strike -> damage | 1 | +4.2 +-1.3 | 0.32 | in (one SE) |
| BO5 Signature | 2 | Signature: a copy of hook outside the deck, cooldown 6, +1 breath, +1 turn point | played -> its card | 1 | +4.4 +-1.9 | 0.69 | in |
| BO6 Slick | 2 | a FULL answer gives 1 breath back, once a round | his FULL answer -> breath | 1 | +3.8 +-1.4 | 1.25 | in (one SE) |
| BO7 Quick start | 3 | his FAST strikes +1 hit in round 1 | a fast strike in round 1 -> hit chance | 1 | +2.2 +-1.9 | 5.61 | in |
| BO8 Range finder | 3 | his body jabs +1 hit | a body jab -> hit chance | 1 | +3.4 +-1.4 | 1.45 | in |
| BO9 Signature | 3 | Signature: a copy of body jab outside the deck, cooldown 4, +1 breath, +1 turn point | played -> its card | 1 | +3.0 +-1.9 | 0.55 | in |
| BOX Stick and move (capstone) | cap | his FAST strikes +1 hit in rounds 2 and 3 | a fast strike -> hit chance | 2 | +4.6 +-1.4 | 5.89 | in |

**BOXING - Pressure** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| BP1 Heavy hands | 1 | the first punch that lands in round 3 +1 damage | a landed punch -> damage, once a bout | 1 | +3.1 +-0.9 | 0.29 | in |
| BP2 Body snatcher | 1 | a body strike that lands takes 1 breath off him | a landed body strike -> his breath | 1 | +3.1 +-1.6 | 1.63 | in |
| BP3 Cut the ring | 1 | cage cuts cost 1 less breath | a CAGE card -> breath | 1 | +2.0 +-1.3 | 0.65 | in |
| BP4 Wobble | 2 | a landed head hit of 3+ damage also takes 1 breath off him | a head hit -> his breath | 1 | +2.5 +-1.2 | 0.73 | in |
| BP5 Signature | 2 | Signature: a copy of hook outside the deck, cooldown 6, +1 breath, +1 turn point | played -> its card | 1 | +4.4 +-1.9 | 0.69 | in |
| BP6 Grit | 2 | +1 breath at every bell while his breath is 4 or less | the bell -> breath | 1 | +3.5 +-0.9 | 0.26 | in (one SE) |
| BP7 Finisher | 3 | a head strike that lands on a rattled head takes 1 breath off him, once a round | his head at 6 or less -> his breath | 1 | +2.1 +-1.0 | 0.75 | in |
| BP8 Bully | 3 | a turn with 2+ strikes landed: +1 Momentum | two landed strikes -> Momentum (the shared +1 a round) | 1 | +2.6 +-1.1 | 0.91 | in |
| BP9 Signature | 3 | Signature: a copy of body jab outside the deck, cooldown 4, +1 breath, +1 turn point | played -> its card | 1 | +3.0 +-1.9 | 0.55 | in |
| BPX Body then head (capstone) | cap | after a body strike lands, his head strikes +1 hit for the rest of that turn | a landed body strike -> head hit chance | 2 | +1.2 +-1.3 | 0.54 | **CUT** |

**KICKBOXING - Technician** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| KT1 Snap teep | 1 | his teeps +1 hit; in rounds 2 and 3 they also cost 1 less breath | a teep -> hit chance, breath | 1 | +4.1 +-1.7 | 1.54 | in (one SE) |
| KT2 Switch kick | 1 | his FAST kicks +1 hit | a fast kick -> hit chance | 1 | +1.3 +-1.5 | 1.25 | in (one SE) |
| KT3 Rhythm | 1 | a turn with a strike landed: 1 breath back, once a round | a landed strike -> breath | 1 | +2.3 +-1.9 | 2.17 | in |
| KT4 Leg hunter | 2 | his low kicks cost 1 less breath | a low kick -> breath | 1 | +2.0 +-1.7 | 1.70 | in |
| KT5 Signature | 2 | Signature: a copy of teep outside the deck, cooldown 3, +1 breath, +0 turn point | played -> its card | 1 | -1.3 +-1.9 | 0.33 | under |
| KT6 Slick | 2 | an answer that does not FAIL gives 1 breath back, once a round | his answer -> breath | 1 | +1.9 +-1.6 | 1.38 | in |
| KT7 Deep lungs | 3 | +2 breath at every bell | the bell -> breath | 1 | +2.6 +-1.4 | 1.56 | in |
| KT8 Second lungs | 3 | +1 breath at every bell | the bell -> breath | 1 | +1.6 +-1.3 | 1.56 | in |
| KT9 Signature | 3 | Signature: a copy of low kick outside the deck, cooldown 3, +1 breath, +0 turn point | played -> its card | 1 | +0.6 +-2.1 | 0.68 | in (one SE) |
| KTX Range master (capstone) | cap | his kicks +1 hit on the feet outside the clinch at MID or LONG | a kick at range -> hit chance | 2 | +4.7 +-2.1 | 6.46 | in |

**KICKBOXING - Power kicker** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| KP1 Heavy shin | 1 | the first kick that lands in round 2 or 3 +1 damage | a landed kick -> damage, once a bout | 1 | +2.3 +-1.4 | 0.78 | in |
| KP2 Chop | 1 | the first leg kick that lands each round +1 damage | a landed leg kick -> damage, once a round | 1 | +1.9 +-1.6 | 0.85 | in |
| KP3 Shin of steel | 1 | his roundhouses +1 hit | a roundhouse -> hit chance | 1 | +1.6 +-1.5 | 1.86 | in |
| KP4 Body kick | 2 | a kick that lands to the body takes 1 breath off him | a landed body kick -> his breath | 1 | +1.9 +-1.7 | 1.47 | in |
| KP5 Signature | 2 | Signature: a copy of roundhouse outside the deck, cooldown 4, +1 breath, +0 turn point | played -> its card | 1 | +3.9 +-2.2 | 1.22 | in |
| KP6 Spinning wheel | 2 | his SLOW kicks cost 1 less breath | a slow kick -> breath | 1 | +1.6 +-1.8 | 2.73 | in |
| KP7 Finisher | 3 | his strikes +1 hit on a rattled head (6 or less) | his head at 6 or less -> hit chance | 1 | -0.9 +-1.2 | 9.33 | **CUT** |
| KP8 Heavy start | 3 | his kicks +1 hit in round 1 | a kick in round 1 -> hit chance | 1 | +3.2 +-2.0 | 6.51 | in |
| KP9 Signature | 3 | Signature: a copy of low kick outside the deck, cooldown 3, +1 breath, +0 turn point | played -> its card | 1 | +0.6 +-2.1 | 0.68 | in (one SE) |
| KPX Heavy kicks (capstone) | cap | his kicks +1 hit | a kick -> hit chance | 2 | +5.9 +-2.2 | 6.59 | in (one SE) |

**WRESTLING - The shot** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| WC1 Chain wrestling | 1 | takedowns and clinch entries cost 1 less breath | a TAKEDOWN / CLINCH card -> breath | 1 | +2.5 +-1.9 | 3.60 | in |
| WC2 Level change | 1 | his takedowns +1 control in round 1 | a takedown in round 1 -> control | 1 | +3.1 +-1.8 | 2.89 | in |
| WC3 Fresh legs | 1 | his takedowns +1 control while his breath is 6 or more | a fresh takedown -> control | 1 | +2.5 +-1.4 | 2.86 | in |
| WC4 Shot from range | 2 | his takedowns at MID range +1 control in rounds 1 and 2 | a takedown at range -> control | 1 | +2.0 +-1.9 | 2.91 | in |
| WC5 Signature | 2 | Signature: a copy of double leg outside the deck, cooldown 3, +1 breath, +1 turn point | played -> its card | 1 | +2.0 +-1.0 | 0.21 | in (one SE) |
| WC6 Drive | 2 | a turn in which he lands a takedown takes 1 breath off him, once a round | a landed takedown -> his breath | 1 | +2.7 +-1.9 | 1.48 | in |
| WC7 Second effort | 3 | a turn in which he lands a takedown: 1 breath back | a landed takedown -> breath | 1 | +0.0 +-1.5 | 1.74 | **CUT** |
| WC8 Chase | 3 | his takedowns +1 control on a man with 4 or less breath | a takedown on a tired man -> control | 1 | +2.3 +-1.5 | 2.88 | in |
| WC9 Signature | 3 | Signature: a copy of single leg outside the deck, cooldown 3, +1 breath, +1 turn point | played -> its card | 1 | +3.3 +-1.6 | 0.46 | in |
| WCX Relentless (capstone) | cap | his takedowns +1 control in rounds 2 and 3 | a takedown -> control | 2 | +3.5 +-1.5 | 2.89 | in |

**WRESTLING - Cage and clinch** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| WG1 Cage cutter | 1 | his takedowns +1 control in round 3 | a takedown in round 3 -> control | 1 | +1.6 +-0.9 | 2.90 | in |
| WG2 Dirty boxing | 1 | his strikes +1 hit at CLOSE range or in the clinch | a close strike -> hit chance | 1 | +3.3 +-1.8 | 5.82 | in |
| WG3 Scrambler | 1 | escapes and stand-ups cost 1 less breath and +1 control | an ESCAPE / STANDUP card -> breath, control | 1 | +2.3 +-1.3 | 1.37 | in |
| WG4 Wall work | 2 | ending his turn with him pressed on the cage: 1 breath back, once a round | the cage -> breath | 1 | +1.6 +-1.3 | 0.55 | in |
| WG5 Signature | 2 | Signature: a copy of cage cut outside the deck, cooldown 3, +0 breath, +0 turn point | played -> its card | 1 | +2.3 +-2.0 | 1.05 | in |
| WG6 Mat return | 2 | his takedowns +1 control on a man with 5 or less breath | a takedown on a tired man -> control | 1 | +2.5 +-1.6 | 2.88 | in |
| WG7 Top rest | 3 | ending his turn on top: 1 breath back, once a round | on top -> breath | 1 | +2.0 +-1.5 | 1.88 | in |
| WG8 Grit | 3 | his takedowns +1 control while his own breath is 4 or less | a tired takedown -> control | 1 | +2.0 +-1.6 | 2.88 | in |
| WG9 Signature | 3 | Signature: a copy of double leg outside the deck, cooldown 3, +1 breath, +1 turn point | played -> its card | 1 | +2.0 +-1.0 | 0.21 | in (one SE) |
| WGX Smother (capstone) | cap | ending his turn on top takes 1 breath off the bottom man, once a round | on top -> his breath | 2 | +3.7 +-1.9 | 1.88 | in |

**BJJ - Guard player** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| JG1 Pull and play | 1 | guard pulls cost 1 less breath in rounds 1 and 2 | a PULL_GUARD card -> breath | 1 | +3.7 +-1.4 | 1.65 | in (one SE) |
| JG2 Long guard | 1 | his first guard pull of the bout +1 control | a guard pull -> control, once a bout | 1 | +4.9 +-1.3 | 1.58 | **CUT** |
| JG3 Guard game | 1 | his ground moves +1 control | a ground move -> control | 1 | +1.7 +-1.4 | 1.01 | in |
| JG4 Sweeper | 2 | his sweeps and stand-ups +1 control | a sweep / stand-up -> control | 1 | -0.5 +-1.4 | 1.23 | **CUT** |
| JG5 Signature | 2 | Signature: a copy of triangle choke outside the deck, cooldown 4, +1 breath, +1 turn point | played -> its card | 1 | +3.7 +-1.1 | 0.21 | in |
| JG6 Breather | 2 | ending his turn on the bottom: 1 breath back, once a round | on the bottom -> breath | 1 | +2.9 +-1.4 | 1.46 | in |
| JG7 Closed guard | 3 | his ground moves from the bottom cost 1 less breath | a ground move from the bottom -> breath | 1 | +2.1 +-1.1 | 1.04 | in |
| JG8 Second lungs | 3 | +1 breath at every bell | the bell -> breath | 1 | +2.5 +-0.9 | 1.72 | in |
| JG9 Signature | 3 | Signature: a copy of armbar outside the deck, cooldown 4, +1 breath, +1 turn point | played -> its card | 1 | +2.0 +-1.1 | 0.16 | in (one SE) |
| JGX Trapper (capstone) | cap | his submissions +1 control | a submission -> control | 2 | +4.9 +-1.5 | 1.46 | in |

**BJJ - Passer** (rows 1-3 left to right, then the capstone)

| node | row | what it does | trigger -> feeds | cost | solo swing +-SE | fires a bout | verdict |
|---|---:|---|---|---:|---:|---:|---|
| JB1 Heavy top | 1 | his ground moves on top +1 control and cost 1 less breath | a ground move on top -> control, breath | 1 | +1.8 +-1.0 | 1.01 | in |
| JB2 Clinch and trip | 1 | takedowns and clinch entries cost 1 less breath | a TAKEDOWN / CLINCH card -> breath | 1 | +2.1 +-1.3 | 1.24 | in |
| JB3 Back taker | 1 | his submissions from the bottom cost 1 less breath in rounds 2 and 3 | a submission from the bottom -> breath | 1 | +2.7 +-1.0 | 1.56 | in |
| JB4 Single leg | 2 | his takedowns +1 control | a takedown -> control | 1 | +2.5 +-1.1 | 0.79 | in |
| JB5 Signature | 2 | Signature: a copy of single leg outside the deck, cooldown 3, +1 breath, +1 turn point | played -> its card | 1 | +4.4 +-1.9 | 0.69 | in |
| JB6 Squeeze | 2 | his submissions on top +1 control | a submission on top -> control | 1 | +0.6 +-0.3 | 1.46 | **CUT** |
| JB7 Top rest | 3 | ending his turn on top with 4 or less breath: 1 breath back, once a round | on top, tired -> breath | 1 | +1.8 +-0.7 | 0.31 | in |
| JB8 Grind | 3 | ending his turn on top takes 1 breath off the bottom man | on top -> his breath | 1 | +2.0 +-1.3 | 1.87 | in |
| JB9 Signature | 3 | Signature: a copy of armbar outside the deck, cooldown 4, +1 breath, +1 turn point | played -> its card | 1 | +2.0 +-1.1 | 0.16 | in (one SE) |
| JBX Finishing touch (capstone) | cap | his submissions +1 control in rounds 2 and 3 | a submission -> control | 2 | +3.3 +-1.2 | 1.48 | in |
"Fires a bout" for a cost or a hit node is an upper bound (every card of its kind the owner played; the condition is not in the log).

RESULT: swing -> 51/64 nodes inside their bar, 7 within one SE above, 6 cut (JG2, BPX, KP7, WC7, JB6, JG4)

## 3. Signatures: the two arms (and two retunes of arm a)

| arm | what a signature is | inside +2..+5 | above 5 | mean |
|---|---|---:|---:|---:|
| A (brief arm a) | a copy of a main card, +1 turn point +1 breath | 4 / 16 | 3 (Cross 8.3, Jab 5.8, Hook 5.2) | 2.5 |
| **B (brief arm b)** | a copy of a SET-UP card only (feint, focus, step, cage cut, clinch entry, guard pull, Momentum card) | 5 / 16 | 1 (BJJ's guard pull **15.6**) | 1.6 |
| A2 | A with cooldowns retuned, never-played copies swapped | 8 / 16 (with A's) | 2 (Cross 7.9 at cooldown 8, Jab 6.1 at 6) | 2.6 |
| **A3 (picked)** | Boxing's copies moved to the Hook (cooldown 6) and Body Jab; Kickboxing's kick copies +1 breath only; never-played ones swapped | **13 / 16** | **0** | 2.4 |

Arm B fails both ways: set-up copies mostly read 0 (the bots seldom play a second feint) and one (an extra guard pull for BJJ) is worth +15.6.
Arm A3 is arm (a) with lighter copies: none above 5 (the highest: Boxing's Hook 4.4, BJJ's Single Leg 4.4); three Kickboxing copies stay under 2
(Teep -1.3, Low Kick 0.6, Low Kick 0.6): a kickboxer's copy of his own kick buys little, which says the kick deck is not short of kicks.

**The fixed-plan grid with signatures** (bar: the best fixed plan under 60%): each art's best run-end build holding 4 node points, its tree swapped
for two nodes + **both signatures of its first tree** (docs/nwgrey4/four20.json); every fixed plan of KD20's grid (103) and its fire-when-ready
twin (/SIG: a ready signature goes into the plan first, else last, else in place of its last card), v LOOKAHEAD, seats swapped, 32 bouts a plan.

| plan | win % v LOOKAHEAD | bouts | signatures a bout |
|---|---:|---:|---:|
| METER/FIRST/rec4 | 43.8 | 32 | 1.59 |
| METER/FIRST/rec4/SIG | 37.5 | 32 | 1.91 |
| FEINT/FIRST/rec4/SIG | 34.4 | 32 | 1.81 |
| SUB/GUARD/rec4/SIG | 34.4 | 32 | 1.25 |
| SUB/FIRST/rec4/READ | 32.8 | 32 | 1.13 |
| SUB/FIRST/rec4 | 31.3 | 32 | 1.09 |
| SUB/FIRST/rec4/SIG | 31.3 | 32 | 1.38 |
| BODY/GUARD/rec4/SIG | 31.3 | 32 | 2.22 |
| TD/GUARD/rec4 | 31.3 | 32 | 1.22 |
| TD/GUARD/rec4/SIG | 31.3 | 32 | 1.47 |
RESULT: fixed fx20 -> best METER/FIRST/rec4 43.8% (32 bouts) of 206 plans (under 60: pass)

The screen's best is the top of 206 noisy estimates (32 bouts each), so the true best is lower still; no refinement needed. Firing a signature
when ready never helps a plan more than a few points (METER/FIRST/rec4 43.8 -> 37.5 with /SIG).

RESULT: signatures -> arm A3 picked: 13/16 inside +2..+5, none above 5 (arm A 3 above 5, arm B 1 above 5 at +15.6)
RESULT: fixed plans with signatures -> best METER/FIRST/rec4 43.8% (32 bouts, of 206 plans) - pass (under 60)

## 4. The caps and the feedback loops

Arena's caps on throughout (rules.nwCap): one bonus of each kind a card (hit / damage / breath / control +1 at most from the build), his breath
-1 at most an event, +1 Momentum a round from all build triggers together. **Once a round**: Drive (WC6), Top rest (WG7, JB7), Smother (WGX),
Wall work (WG4), Rhythm (KT3), Breather (JG6), Slick (BO6, KT6), Catch and shoot (BO3), Finisher (BP7), Chop (KP2); **once a bout**: Heavy
hands (BP1), Double up (BO4), Heavy shin (KP1). Every node's trigger and what it feeds is the "trigger -> feeds" column above.
Real triggers above 2 a bout in the swing: none after the caps (KT6 was 2.16 -> 1.38). The cost / hit nodes above 2 (BO2, BO7, BOX, KTX, KP8,
KPX, WG2, WC1) are upper bounds counted from the cards played. Check C5 unit-tests the once-a-round caps and the stacking control arm.

- No run progression: one fixed budget a search, so no win -> points -> win loop (cap: the budget).
- Dead weight check: the run-end top 20 holds **13 builds with 3+ node points** (bar 8: pass). At the start it holds 6 (fail): at 9 points a node
  is worth less than a bar point (Boxing's win % per node point -3.1, per Power point +5.2).
- One-rep trials ran before each batch; no build above 80% after refinement; no cell converged.

Process note: the search's per-owner fire column (tables4 search) counted both corners' marks (an opponent in the field can own the same node),
so it reads high (e.g. WGX 40 a bout); the swing's fires (the field has no trees) are the clean count used above.

## 5. The search (one budget)

Per art 63 builds + the extremes + today's four, each v the field of 16 (today's four + 3 drawn an art, one budget) for 32 bouts; the top 40
refined to 192; the top 20 in a round robin (4 bouts a pairing): the cap. Signatures arm A3, the six cut nodes not for sale.

#### At the run end (20 points)

| build | tree (node points) | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | node points | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---:|---|---|---:|---:|
| kickboxing_5.5.7.3.7.6 | - | 5 / 5 / 7 / 3 / 7 / 6 | 0 | Wrestling + Ring IQ | mixed | 79.2 | 192 |
| kickboxing_9.7.7.2.6.2 | - | 9 / 7 / 7 / 2 / 6 / 2 | 0 | Power | pure | 79.2 | 192 |
| kickboxing_6.2.6.2.7.8 | KT3 KP1 | 6 / 2 / 6 / 2 / 7 / 8 | 2 | Cardio | mixed | 71.6 | 192 |
| kickboxing_6.4.5.4.5.3 | KT2 KT3 KP1 KP2 KP4 KP6 | 6 / 4 / 5 / 4 / 5 / 3 | 6 | Power | mixed | 70.8 | 192 |
| kickboxing_3.5.7.3.6.2 | KT1 KT2 KT5 KT7 KP1 KP2 KP5 | 3 / 5 / 7 / 3 / 6 / 2 | 7 | Wrestling | mixed | 70.8 | 192 |
| kickboxing_3.9.7.2.7.3 | KT2 KP3 | 3 / 9 / 7 / 2 / 7 / 3 | 2 | Speed | mixed | 70.3 | 192 |
| kickboxing_4.5.7.4.5.5 | KT3 KP3 KP5 | 4 / 5 / 7 / 4 / 5 / 5 | 3 | Wrestling | mixed | 67.7 | 192 |
| boxing_5.7.4.5.5.2 | BO1 BO2 BO4 BO8 BO9 BP3 BP6 BP8 | 5 / 7 / 4 / 5 / 5 / 2 | 8 | Speed | pure | 67.4 | 192 |
| boxing_7.5.4.4.5.6 | BO3 BO6 BP5 BP6 BP9 | 7 / 5 / 4 / 4 / 5 / 6 | 5 | Power | mixed | 67.2 | 192 |
| kickboxing_7.3.2.3.8.2 | KT1 KT6 KT8 KP3 KP4 KP8 KPX | 7 / 3 / 2 / 3 / 8 / 2 | 8 | Ring IQ | mixed | 66.7 | 192 |
| boxing_10.5.9.5.2.4 | BP3 | 10 / 5 / 9 / 5 / 2 / 4 | 1 | Power | mixed | 66.1 | 192 |
| boxing_5.7.5.2.9.2 | BO2 BO3 BO6 BP1 BP4 BP7 | 5 / 7 / 5 / 2 / 9 / 2 | 6 | Ring IQ | mixed | 65.9 | 192 |
| kickboxing_5.5.2.2.9.4 | KT1 KT4 KT5 KT8 KP2 KP5 | 5 / 5 / 2 / 2 / 9 / 4 | 6 | Ring IQ | mixed | 64.6 | 192 |
| wrestling_3.3.10.2.7.6 | WC1 WC4 WG6 WG8 WG9 | 3 / 3 / 10 / 2 / 7 / 6 | 5 | Wrestling | mixed | 64.6 | 192 |
| bjj_2.4.5.7.7.5 | JG1 JB1 JB2 JB3 JB7 JB8 | 2 / 4 / 5 / 7 / 7 / 5 | 6 | Ground + Ring IQ | pure | 64.1 | 192 |
| kickboxing_6.2.2.6.5.4 | KT1 KT6 KT7 KP1 KP3 KP5 KP8 KP9 | 6 / 2 / 2 / 6 / 5 / 4 | 8 | Power + Ground | mixed | 63.5 | 192 |
| kickboxing_9.3.3.4.5.8 | KP2 | 9 / 3 / 3 / 4 / 5 / 8 | 1 | Power | mixed | 63.5 | 192 |
| boxing_8.8.4.3.4.3 | BO1 BO6 BO9 BP2 BP5 BP7 | 8 / 8 / 4 / 3 / 4 / 3 | 6 | Power + Speed | pure | 63.0 | 192 |
| kickboxing_7.9.3.2.4.8 | - | 7 / 9 / 3 / 2 / 4 / 8 | 0 | Speed | mixed | 62.8 | 192 |
| wrestling_4.6.7.3.8.2 | WC1 WC5 WC6 WG3 WG6 WG9 | 4 / 6 / 7 / 3 / 8 / 2 | 6 | Ring IQ | mixed | 62.2 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | kickboxing_9.7.7.2.6.2 | 79.2 | 192 |
| Speed | kickboxing_3.9.7.2.7.3~KP3KT2 | 70.3 | 192 |
| Wrestling | kickboxing_5.5.7.3.7.6 | 79.2 | 192 |
| Ground | bjj_2.4.5.7.7.5~JB1JB2JB3JB7JB8JG1 | 64.1 | 192 |
| Ring IQ | kickboxing_5.5.7.3.7.6 | 79.2 | 192 |
| Cardio | kickboxing_6.2.6.2.7.8~KP1KT3 | 71.6 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| KICKBOXING | 55.8 | 79.2 | 63 | 26 |
| BOXING | 48.7 | 67.4 | 63 | 24 |
| WRESTLING | 46.6 | 64.6 | 63 | 17 |
| BJJ | 40.7 | 64.1 | 62 | 17 |

| node points | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---:|---|---|---:|---:|
| kickboxing_5.5.7.3.7.6 | - | 5 / 5 / 7 / 3 / 7 / 6 | 0 | Wrestling + Ring IQ | mixed | 79.2 | 192 |
| kickboxing_9.7.7.2.6.2 | - | 9 / 7 / 7 / 2 / 6 / 2 | 0 | Power | pure | 79.2 | 192 |
| kickboxing_6.2.6.2.7.8 | KT3 KP1 | 6 / 2 / 6 / 2 / 7 / 8 | 2 | Cardio | mixed | 71.6 | 192 |
| kickboxing_6.4.5.4.5.3 | KT2 KT3 KP1 KP2 KP4 KP6 | 6 / 4 / 5 / 4 / 5 / 3 | 6 | Power | mixed | 70.8 | 192 |
| kickboxing_3.5.7.3.6.2 | KT1 KT2 KT5 KT7 KP1 KP2 KP5 | 3 / 5 / 7 / 3 / 6 / 2 | 7 | Wrestling | mixed | 70.8 | 192 |
| kickboxing_3.9.7.2.7.3 | KT2 KP3 | 3 / 9 / 7 / 2 / 7 / 3 | 2 | Speed | mixed | 70.3 | 192 |
| kickboxing_4.5.7.4.5.5 | KT3 KP3 KP5 | 4 / 5 / 7 / 4 / 5 / 5 | 3 | Wrestling | mixed | 67.7 | 192 |
| boxing_5.7.4.5.5.2 | BO1 BO2 BO4 BO8 BO9 BP3 BP6 BP8 | 5 / 7 / 4 / 5 / 5 / 2 | 8 | Speed | pure | 67.4 | 192 |
| boxing_7.5.4.4.5.6 | BO3 BO6 BP5 BP6 BP9 | 7 / 5 / 4 / 4 / 5 / 6 | 5 | Power | mixed | 67.2 | 192 |
| kickboxing_7.3.2.3.8.2 | KT1 KT6 KT8 KP3 KP4 KP8 KPX | 7 / 3 / 2 / 3 / 8 / 2 | 8 | Ring IQ | mixed | 66.7 | 192 |
| boxing_10.5.9.5.2.4 | BP3 | 10 / 5 / 9 / 5 / 2 / 4 | 1 | Power | mixed | 66.1 | 192 |
| boxing_5.7.5.2.9.2 | BO2 BO3 BO6 BP1 BP4 BP7 | 5 / 7 / 5 / 2 / 9 / 2 | 6 | Ring IQ | mixed | 65.9 | 192 |
| kickboxing_5.5.2.2.9.4 | KT1 KT4 KT5 KT8 KP2 KP5 | 5 / 5 / 2 / 2 / 9 / 4 | 6 | Ring IQ | mixed | 64.6 | 192 |
| wrestling_3.3.10.2.7.6 | WC1 WC4 WG6 WG8 WG9 | 3 / 3 / 10 / 2 / 7 / 6 | 5 | Wrestling | mixed | 64.6 | 192 |
| bjj_2.4.5.7.7.5 | JG1 JB1 JB2 JB3 JB7 JB8 | 2 / 4 / 5 / 7 / 7 / 5 | 6 | Ground + Ring IQ | pure | 64.1 | 192 |
| kickboxing_6.2.2.6.5.4 | KT1 KT6 KT7 KP1 KP3 KP5 KP8 KP9 | 6 / 2 / 2 / 6 / 5 / 4 | 8 | Power + Ground | mixed | 63.5 | 192 |
| kickboxing_9.3.3.4.5.8 | KP2 | 9 / 3 / 3 / 4 / 5 / 8 | 1 | Power | mixed | 63.5 | 192 |
| boxing_8.8.4.3.4.3 | BO1 BO6 BO9 BP2 BP5 BP7 | 8 / 8 / 4 / 3 / 4 / 3 | 6 | Power + Speed | pure | 63.0 | 192 |
| kickboxing_7.9.3.2.4.8 | - | 7 / 9 / 3 / 2 / 4 / 8 | 0 | Speed | mixed | 62.8 | 192 |
| wrestling_4.6.7.3.8.2 | WC1 WC5 WC6 WG3 WG6 WG9 | 4 / 6 / 7 / 3 / 8 / 2 | 6 | Ring IQ | mixed | 62.2 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | kickboxing_9.7.7.2.6.2 | 79.2 | 192 |
| Speed | kickboxing_3.9.7.2.7.3~KP3KT2 | 70.3 | 192 |
| Wrestling | kickboxing_5.5.7.3.7.6 | 79.2 | 192 |
| Ground | bjj_2.4.5.7.7.5~JB1JB2JB3JB7JB8JG1 | 64.1 | 192 |
| Ring IQ | kickboxing_5.5.7.3.7.6 | 79.2 | 192 |
| Cardio | kickboxing_6.2.6.2.7.8~KP1KT3 | 71.6 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| KICKBOXING | 55.8 | 79.2 | 63 | 26 |
| BOXING | 48.7 | 67.4 | 63 | 24 |
| WRESTLING | 46.6 | 64.6 | 63 | 17 |
| BJJ | 40.7 | 64.1 | 62 | 17 |

| node points | builds | mean win % |
|---:|---:|---:|
| 0 | 35 | 49.8 |
| 1 | 23 | 46.1 |
| 2 | 24 | 53.7 |
| 3 | 30 | 48.7 |
| 4 | 31 | 49.3 |
| 5 | 29 | 44.4 |
| 6 | 28 | 49.1 |
| 7 | 26 | 44.8 |
| 8 | 25 | 45.3 |

Today's four at the run end (no tree): Boxing 56.7%, Kickboxing 56.7%, Wrestling 56.7%, BJJ 53.3% (30 bouts each).

Round robin of the top 20:

| build | tree | win % v the other 19 | bouts |
|---|---|---:|---:|
| wrestling_3.3.10.2.7.6 | WC1WC4WG6WG8WG9 | 72.4 | 76 |
| kickboxing_7.3.2.3.8.2 | KP3KP4KP8KPXKT1KT6KT8 | 67.1 | 76 |
| kickboxing_9.7.7.2.6.2 | - | 64.5 | 76 |
| boxing_5.7.5.2.9.2 | BO2BO3BO6BP1BP4BP7 | 59.2 | 76 |
| kickboxing_5.5.2.2.9.4 | KP2KP5KT1KT4KT5KT8 | 56.6 | 76 |
| kickboxing_6.2.6.2.7.8 | KP1KT3 | 55.3 | 76 |
| kickboxing_7.9.3.2.4.8 | - | 53.9 | 76 |
| kickboxing_3.9.7.2.7.3 | KP3KT2 | 50.0 | 76 |
| wrestling_4.6.7.3.8.2 | WC1WC5WC6WG3WG6WG9 | 50.0 | 76 |
| kickboxing_5.5.7.3.7.6 | - | 48.7 | 76 |
| boxing_5.7.4.5.5.2 | BO1BO2BO4BO8BO9BP3BP6BP8 | 48.7 | 76 |
| bjj_2.4.5.7.7.5 | JB1JB2JB3JB7JB8JG1 | 48.7 | 76 |
| kickboxing_9.3.3.4.5.8 | KP2 | 46.1 | 76 |
| kickboxing_6.2.2.6.5.4 | KP1KP3KP5KP8KP9KT1KT6KT7 | 44.7 | 76 |
| boxing_8.8.4.3.4.3 | BO1BO6BO9BP2BP5BP7 | 44.7 | 76 |
| kickboxing_4.5.7.4.5.5 | KP3KP5KT3 | 43.4 | 76 |
| kickboxing_3.5.7.3.6.2 | KP1KP2KP5KT1KT2KT5KT7 | 42.1 | 76 |
| boxing_7.5.4.4.5.6 | BO3BO6BP5BP6BP9 | 40.8 | 76 |
| kickboxing_6.4.5.4.5.3 | KP1KP2KP4KP6KT2KT3 | 36.8 | 76 |
| boxing_10.5.9.5.2.4 | BP3 | 32.9 | 76 |

#### At the start (9 points)

| build | tree (node points) | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | node points | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---:|---|---|---:|---:|
| bjj_2.3.2.7.5.2 | JB2 JB3 JB7 JB8 | 2 / 3 / 2 / 7 / 5 / 2 | 4 | Ground | pure | 72.9 | 192 |
| kickboxing_5.5.2.3.5.2 **(today)** | - | 5 / 5 / 2 / 3 / 5 / 2 | 0 | Power + Speed + Ring IQ | mixed | 68.9 | 180 |
| wrestling_3.5.7.3.5.2 **(today)** | - | 3 / 5 / 7 / 3 / 5 / 2 | 0 | Wrestling | mixed | 67.8 | 180 |
| kickboxing_9.2.3.2.2.2 | KT2 KT3 | 9 / 2 / 3 / 2 / 2 / 2 | 2 | Power | mixed | 67.7 | 192 |
| bjj_2.2.2.8.5.2 | JG1 JG6 JG8 JB2 | 2 / 2 / 2 / 8 / 5 / 2 | 4 | Ground | pure | 67.7 | 192 |
| bjj_3.5.3.7.5.2 **(today)** | - | 3 / 5 / 3 / 7 / 5 / 2 | 0 | Ground | pure | 67.2 | 180 |
| bjj_3.3.4.5.5.3 | JG3 JB2 | 3 / 3 / 4 / 5 / 5 / 3 | 2 | Ground + Ring IQ | pure | 66.9 | 192 |
| bjj_4.2.3.5.7.2 | JG3 JG5 | 4 / 2 / 3 / 5 / 7 / 2 | 2 | Ring IQ | pure | 66.7 | 192 |
| bjj_2.2.2.5.7.7 | - | 2 / 2 / 2 / 5 / 7 / 7 | 0 | Ring IQ + Cardio | mixed | 66.4 | 192 |
| kickboxing_5.2.3.2.5.2 | KT1 KT2 KT6 | 5 / 2 / 3 / 2 / 5 / 2 | 3 | Power + Ring IQ | mixed | 66.1 | 192 |
| bjj_2.4.3.5.5.5 | JB3 | 2 / 4 / 3 / 5 / 5 / 5 | 1 | Ground + Ring IQ + Cardio | mixed | 66.1 | 192 |
| bjj_4.2.2.7.5.2 | JB2 JB3 JB7 | 4 / 2 / 2 / 7 / 5 / 2 | 3 | Ground | pure | 65.6 | 192 |
| boxing_5.7.3.2.5.3 **(today)** | - | 5 / 7 / 3 / 2 / 5 / 3 | 0 | Speed | pure | 65.6 | 180 |
| kickboxing_6.2.2.2.5.4 | KP3 | 6 / 2 / 2 / 2 / 5 / 4 | 1 | Power | mixed | 65.1 | 192 |
| bjj_4.5.2.5.6.2 | JB3 | 4 / 5 / 2 / 5 / 6 / 2 | 1 | Ring IQ | mixed | 65.1 | 192 |
| wrestling_3.3.5.2.5.3 | WC2 WC3 WC8 WC9 | 3 / 3 / 5 / 2 / 5 / 3 | 4 | Wrestling + Ring IQ | mixed | 64.8 | 192 |
| bjj_2.4.4.5.7.3 | - | 2 / 4 / 4 / 5 / 7 / 3 | 0 | Ring IQ | pure | 64.1 | 192 |
| bjj_2.2.2.8.9.2 | - | 2 / 2 / 2 / 8 / 9 / 2 | 0 | Ring IQ | pure | 63.3 | 192 |
| bjj_2.3.2.5.6.3 | JG3 JG6 JG9 JB1 | 2 / 3 / 2 / 5 / 6 / 3 | 4 | Ring IQ | pure | 63.0 | 192 |
| bjj_2.4.2.8.7.2 | - | 2 / 4 / 2 / 8 / 7 / 2 | 0 | Ground | pure | 62.8 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Speed | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Wrestling | wrestling_3.5.7.3.5.2 | 67.8 | 180 |
| Ground | bjj_2.3.2.7.5.2~JB2JB3JB7JB8 | 72.9 | 192 |
| Ring IQ | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Cardio | bjj_2.2.2.5.7.7 | 66.4 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| BJJ | 48.4 | 72.9 | 63 | 13 |
| KICKBOXING | 46.0 | 68.9 | 63 | 18 |
| WRESTLING | 42.3 | 67.8 | 63 | 17 |
| BOXING | 37.0 | 65.6 | 63 | 14 |

| node points | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---:|---|---|---:|---:|
| bjj_2.3.2.7.5.2 | JB2 JB3 JB7 JB8 | 2 / 3 / 2 / 7 / 5 / 2 | 4 | Ground | pure | 72.9 | 192 |
| kickboxing_5.5.2.3.5.2 **(today)** | - | 5 / 5 / 2 / 3 / 5 / 2 | 0 | Power + Speed + Ring IQ | mixed | 68.9 | 180 |
| wrestling_3.5.7.3.5.2 **(today)** | - | 3 / 5 / 7 / 3 / 5 / 2 | 0 | Wrestling | mixed | 67.8 | 180 |
| kickboxing_9.2.3.2.2.2 | KT2 KT3 | 9 / 2 / 3 / 2 / 2 / 2 | 2 | Power | mixed | 67.7 | 192 |
| bjj_2.2.2.8.5.2 | JG1 JG6 JG8 JB2 | 2 / 2 / 2 / 8 / 5 / 2 | 4 | Ground | pure | 67.7 | 192 |
| bjj_3.5.3.7.5.2 **(today)** | - | 3 / 5 / 3 / 7 / 5 / 2 | 0 | Ground | pure | 67.2 | 180 |
| bjj_3.3.4.5.5.3 | JG3 JB2 | 3 / 3 / 4 / 5 / 5 / 3 | 2 | Ground + Ring IQ | pure | 66.9 | 192 |
| bjj_4.2.3.5.7.2 | JG3 JG5 | 4 / 2 / 3 / 5 / 7 / 2 | 2 | Ring IQ | pure | 66.7 | 192 |
| bjj_2.2.2.5.7.7 | - | 2 / 2 / 2 / 5 / 7 / 7 | 0 | Ring IQ + Cardio | mixed | 66.4 | 192 |
| kickboxing_5.2.3.2.5.2 | KT1 KT2 KT6 | 5 / 2 / 3 / 2 / 5 / 2 | 3 | Power + Ring IQ | mixed | 66.1 | 192 |
| bjj_2.4.3.5.5.5 | JB3 | 2 / 4 / 3 / 5 / 5 / 5 | 1 | Ground + Ring IQ + Cardio | mixed | 66.1 | 192 |
| bjj_4.2.2.7.5.2 | JB2 JB3 JB7 | 4 / 2 / 2 / 7 / 5 / 2 | 3 | Ground | pure | 65.6 | 192 |
| boxing_5.7.3.2.5.3 **(today)** | - | 5 / 7 / 3 / 2 / 5 / 3 | 0 | Speed | pure | 65.6 | 180 |
| kickboxing_6.2.2.2.5.4 | KP3 | 6 / 2 / 2 / 2 / 5 / 4 | 1 | Power | mixed | 65.1 | 192 |
| bjj_4.5.2.5.6.2 | JB3 | 4 / 5 / 2 / 5 / 6 / 2 | 1 | Ring IQ | mixed | 65.1 | 192 |
| wrestling_3.3.5.2.5.3 | WC2 WC3 WC8 WC9 | 3 / 3 / 5 / 2 / 5 / 3 | 4 | Wrestling + Ring IQ | mixed | 64.8 | 192 |
| bjj_2.4.4.5.7.3 | - | 2 / 4 / 4 / 5 / 7 / 3 | 0 | Ring IQ | pure | 64.1 | 192 |
| bjj_2.2.2.8.9.2 | - | 2 / 2 / 2 / 8 / 9 / 2 | 0 | Ring IQ | pure | 63.3 | 192 |
| bjj_2.3.2.5.6.3 | JG3 JG6 JG9 JB1 | 2 / 3 / 2 / 5 / 6 / 3 | 4 | Ring IQ | pure | 63.0 | 192 |
| bjj_2.4.2.8.7.2 | - | 2 / 4 / 2 / 8 / 7 / 2 | 0 | Ground | pure | 62.8 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Speed | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Wrestling | wrestling_3.5.7.3.5.2 | 67.8 | 180 |
| Ground | bjj_2.3.2.7.5.2~JB2JB3JB7JB8 | 72.9 | 192 |
| Ring IQ | kickboxing_5.5.2.3.5.2 | 68.9 | 180 |
| Cardio | bjj_2.2.2.5.7.7 | 66.4 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| BJJ | 48.4 | 72.9 | 63 | 13 |
| KICKBOXING | 46.0 | 68.9 | 63 | 18 |
| WRESTLING | 42.3 | 67.8 | 63 | 17 |
| BOXING | 37.0 | 65.6 | 63 | 14 |

| node points | builds | mean win % |
|---:|---:|---:|
| 0 | 58 | 47.8 |
| 1 | 44 | 41.7 |
| 2 | 49 | 43.2 |
| 3 | 52 | 42.6 |
| 4 | 49 | 40.9 |

Round robin of the top 20:

| build | tree | win % v the other 19 | bouts |
|---|---|---:|---:|
| bjj_2.4.2.8.7.2 | - | 68.4 | 76 |
| bjj_3.5.3.7.5.2 | - | 60.5 | 76 |
| kickboxing_5.5.2.3.5.2 | - | 57.9 | 76 |
| kickboxing_6.2.2.2.5.4 | KP3 | 57.9 | 76 |
| bjj_4.2.2.7.5.2 | JB2JB3JB7 | 55.3 | 76 |
| wrestling_3.5.7.3.5.2 | - | 53.9 | 76 |
| kickboxing_5.2.3.2.5.2 | KT1KT2KT6 | 53.9 | 76 |
| bjj_2.2.2.8.9.2 | - | 53.9 | 76 |
| bjj_2.3.2.5.6.3 | JB1JG3JG6JG9 | 53.9 | 76 |
| bjj_2.3.2.7.5.2 | JB2JB3JB7JB8 | 53.3 | 76 |
| bjj_4.2.3.5.7.2 | JG3JG5 | 52.6 | 76 |
| bjj_2.2.2.8.5.2 | JB2JG1JG6JG8 | 48.7 | 76 |
| bjj_2.4.3.5.5.5 | JB3 | 48.7 | 76 |
| bjj_2.4.4.5.7.3 | - | 46.1 | 76 |
| kickboxing_9.2.3.2.2.2 | KT2KT3 | 44.7 | 76 |
| bjj_4.5.2.5.6.2 | JB3 | 44.7 | 76 |
| wrestling_3.3.5.2.5.3 | WC2WC3WC8WC9 | 44.7 | 76 |
| boxing_5.7.3.2.5.3 | - | 42.1 | 76 |
| bjj_3.3.4.5.5.3 | JB2JG3 | 38.8 | 76 |
| bjj_2.2.2.5.7.7 | - | 38.8 | 76 |

RESULT: search level 20 -> best 79.2% v the field (29 above 58, 12 above 65, 6 above 70, 0 above 80); art means KICKBOXING 55.8 / BOXING 48.7 / WRESTLING 46.6 / BJJ 40.7; top 20: 13 builds with 3+ node points (mean 4.3); top bars 6/6; top 10 pure 2 / mixed 8; DIVERSITY 84 builds in 50-58% (59 shapes: art + two leading bars + trees)
RESULT: search level 9 -> best 72.9% v the field (30 above 58, 15 above 65, 1 above 70, 0 above 80); art means BJJ 48.4 / KICKBOXING 46.0 / WRESTLING 42.3 / BOXING 37.0; top 20: 6 builds with 3+ node points (mean 1.6); top bars 6/6; top 10 pure 5 / mixed 5; DIVERSITY 62 builds in 50-58% (43 shapes: art + two leading bars + trees)
RESULT: round robin rr20 -> best 72.4%, 4 of 20 above 58 (FAIL); by art wrestling 2 builds 61.2, kickboxing 12 builds 50.8, boxing 5 builds 45.3, bjj 1 builds 48.7
RESULT: round robin rr9 -> best 68.4%, 2 of 20 above 58 (FAIL); by art bjj 13 builds 51.1, kickboxing 4 builds 53.6, wrestling 2 builds 49.3, boxing 1 builds 42.1

### The bars (NWGREY2 section 5 + this brief)

| bar | start (9) | run end (20) |
|---|---|---|
| round robin: no build above 58% | **FAIL** 2 of 20 (best 68.4) | **FAIL** 4 of 20 (best 72.4) |
| best v the field under 65% / 70% | **FAIL** 72.9 | **FAIL** 79.2 |
| every art's mean 45-55% | (start: 37.0-48.4) | **FAIL** Kickboxing 55.8, BJJ 40.7 (Boxing 48.7, Wrestling 46.6 pass) |
| every attribute top in some top-20 build | pass 6/6 | pass 6/6 |
| a pure and a mixed build in the top 10 | pass (5 / 5) | pass (2 / 8) |
| DIVERSITY: distinct builds in 50-58% | 62 of 252 (43 shapes) | 84 of 251 (59 shapes) |
| top 20: 8+ builds with 3+ node points | **FAIL** 6 | pass 13 |
| every node's solo swing in its bar | 51/64 + 7 within one SE, 6 cut | (one measurement, run-end builds) |
| a signature alone under 5 | pass (arm A3) | |
| best fixed plan with signatures under 60% | | pass (43.8) |

The cap fails at both levels after the first probe round of this lever, and the second round (the SEP arm, the brief's other arm) does not bring
the top inside either (72.4% v its field, 18 above 58). **Stopped here, as the brief says.**

## 6. The picture

docs/nwgrey4/field.png (1920x1080, tools/render_mockup.py, opened: labels clear of the dots, nothing cut at the edges, no glow). Top row: the start;
bottom row: the run end; one panel an art; grey band 50-58%; red dots the cap v the field; dot shade = node points; today's four ringed; the top
20 outlined (red: above 58 in the round robin).

## 7. Next step (the lever, with numbers; not built)

The trees are no longer the problem; the six bars are. What the run-end search says (least-squares win % per bar point, docs/nwgrey4/search_20.json):

| art | Power | Speed | Wrestling | Ground | Ring IQ | Cardio | a node point |
|---|---:|---:|---:|---:|---:|---:|---:|
| Boxing | +3.3 | -0.1 | -0.5 | -1.2 | -0.2 | -0.5 | -0.8 |
| Kickboxing | +1.0 | 0.0 | +0.8 | -1.4 | +1.1 | -1.1 | -0.2 |
| Wrestling | -0.4 | -0.5 | -0.2 | -0.3 | +2.0 | -0.9 | -0.1 |
| BJJ | -2.1 | +0.3 | -0.8 | +2.2 | +3.8 | -0.4 | -1.2 |

At the start: Ring IQ +3.2 / +1.8 / +4.2 / +5.2 a point (Boxing / Kickboxing / Wrestling / BJJ), Ground and Cardio negative for every art but
BJJ's Ground.

1. **Re-price the bars, not flatten them.** "A bar point worth less at the top" is not what the numbers show: win % by the highest bar is flat or
   falling (run end: highest bar 7 -> 53.7%, 9 -> 48.9%, 10 -> 44.4%). What is mispriced is WHICH bar: Ring IQ is the best buy for three arts,
   Ground and Cardio are bad buys for all but BJJ. Candidate: Ring IQ costs 2 a point above 6; Cardio's live breath +1 a step.
2. **Trees instead of two of the six bars** (the brief's second candidate): Ground and Cardio, the two bars with negative slopes for 3-4 arts,
   become tree rows (a grappler's Ground tree, everyone's Cardio row), so a point never goes to a bar that does not pay.
3. The Kickboxer's top (two 79% builds with no node: 5/5/7/3/7/6 and 9/7/7/2/6/2) is Wrestling 7 + Ring IQ 6-7 on a striker: takedown defence
   bought with bar points. Measure the Kickboxer's Wrestling bar alone (+11 swing) before either fix.
4. Measure nodes with 2,048 bouts (SE about 0.8) before a final sizing pass; 512 bouts cannot separate +1.5 from +3.5.

## RESULT lines

RESULT: check_nwgrey4.mjs -> RESULT: check_nwgrey4 -> 102/102 passed
RESULT: check_nwgrey3.mjs -> RESULT: check_nwgrey3 -> 46/67 FAIL (only T6, NWGREY3's measured fail; T1-T5 pass)
RESULT: check_nwgrey2.mjs -> RESULT: check_nwgrey2 -> 25/25 passed (ECB2)
RESULT: check_nwgrey1.mjs -> RESULT: check_nwgrey1 -> 37/37 passed
RESULT: check_kd20.mjs -> RESULT: check_kd20 -> 19/19 passed
RESULT: web/check_web.mjs -> MMAWEB CHECK: 15174/15174
RESULT: swing -> 51/64 nodes inside their bar, 7 within one SE above, 6 cut
RESULT: signatures -> arm A3: 13/16 inside +2..+5, none above 5
RESULT: fixed plans with signatures -> best 43.8% (pass, under 60)
RESULT: search 20 (ONE) -> best 79.2% v the field (FAIL, cap 70); round robin best 72.4%, 4 of 20 above 58 (FAIL)
RESULT: search 9 (ONE) -> best 72.9% v the field (FAIL, cap 65); round robin best 68.4%, 2 of 20 above 58 (FAIL)
RESULT: search 20 (SEP) -> best 72.4% v its field, 18 above 58 (FAIL)

## Process notes

- Resumed after the 03:00 app restart: swing round 1 was complete; round 2 had BO1 / BO3 / KT1 / KT2 whole and BO4 / KT3 half-written - the half
  rows were dropped and every remaining code run as its own file with a .done marker (a cut-off loses one code at most).
- RAM: the brief's "no lanes above 80% RAM" stalled the lanes (the PC rests at 78-90%); from 08:41 the lanes ran on the S615 rule (memory
  reference_s615_worker_ram_rule): watchdog GREEN / AMBER and 3 GB free RAM, paused under 3 GB, resumed at 4 GB (wt_tmp/NWGREY4/gate4.sh,
  watch4b.ps1).
- Check fixes: C5's control arm set the cap off on the loaded rules after the match was created (st.rules is the match's own copy); C5's
  synthetic state had no round-2 score row (a guard in tree4's Drive / Second effort read).

## Files (OWNS)

proto/mmaduel/engine/nwgrey4/ (tree4, budget4, load4, run4, search4, tables4, chart4), nwgrey1/thr.mjs (the NWGREY4 dispatch: rules.nwTree === 4),
check_nwgrey4.mjs, docs/nwgrey4/ (swing_r1 / r2 / final, pick4, sample / search / rr / top20 / four20 json, field.html / .png, nw3_fingerprint).

NWGREY4 DONE
