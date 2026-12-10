# CLINCH1 tables - TEST 2.1 (cl_OFF) v the clinch: critics round 1 design (cl_ON, round 17) and critics round 2 design (cl_ON2, the final)

KD20's instrument on each: 4,800 LOOKAHEAD v LOOKAHEAD pairs (300 a pairing), premiums 800 a pair (incl. LOOKAHEAD v LOOKAHEAD_CLBLIND = the thinking premium), policies 2,400, the fixed-plan grid (131 plans x 4 decks x 25, incl. the 28 CL_ abuse plans) and the picked plans + the best CL_ plan of each kind re-run on fresh seeds (n=100 a deck). cl_OFF = TEST 2.1 (docs/STANDUP_RESULT.md rows, reproduced 32/32 on this tree). Rows: E:/FightCamp/wt_tmp/CLINCH1/rows; swings: E:/FightCamp/wt_tmp/CLINCH1/rows_r2_swing (n=80 an opponent, the owner v the three others, seats alternate, the same seeds for every arm).

### Release gates side by side

| gate | cl_OFF | cl_ON | cl_ON2 |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 63.6 | PASS 64.7 | PASS 64.6 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | PASS 57.2 | FAIL 60.1 |
| Decision 38-52% | PASS 39.8 | PASS 42.8 | PASS 39.8 |
| Draws <= 2% | PASS 0.0 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.9 | PASS 53.0 | FAIL 53.6 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.4 | FAIL strikers 53.4 | FAIL strikers 54.5 |
| No pairing side > 60% | PASS BJJ v Wrestler 58.2 | FAIL Kickboxer v BJJ 63.7 | FAIL Kickboxer v BJJ 63.2 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | PASS Boxer SETUP/FIRST/rec4/READ 42.0; Kickboxer SETUP/FIRST/rec4/READ 30.0; Wrestler TD/GUARD/rec4 40.0; BJJ METER/FIRST/rec4/READ 25.5 | PASS Boxer SETUP/FIRST/rec4/READ 36.0; Kickboxer SETUP/FIRST/rec4/READ 33.0; Wrestler TD/GUARD/rec4 38.0; BJJ SUB/GUARD/rec4 23.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.9 (premium 10.9) | PASS 65.3 (premium 15.3) | PASS 62.3 (premium 12.3) |
| LOOKAHEAD v GREEDY >= 65% | PASS 79.2 | PASS 77.9 | PASS 81.6 |
| Each fighter 45-55% | PASS Boxer 51.2, Kickboxer 47.3, Wrestler 49.3, BJJ 52.2 | PASS Boxer 52.9, Kickboxer 50.5, Wrestler 50.2, BJJ 46.4 | PASS Boxer 53.8, Kickboxer 50.7, Wrestler 47.4, BJJ 48.1 |
| No fighter beats all three | PASS none | FAIL Boxer | FAIL Boxer |
| Finish rate 25-60% | FAIL 60.2 | PASS 57.2 | FAIL 60.1 |
| Most finishes in rounds 2-3 | PASS 78.8% of finishes | PASS 79.7% of finishes | PASS 80.0% of finishes |
| First activator 47-53% (score) | PASS 51.9 | PASS 53.0 | FAIL 53.6 |
| oracle v NOREAD >= 65 | PASS 67.3 | PASS 66.0 | FAIL 64.3 |
| Read premium >= 8 | PASS 10.9 | PASS 15.3 | PASS 12.3 |
| release gates passed | 8/9 | 8/10 | 6/10 |
| READCARD1 bar passed | 5/7 | 6/7 | 4/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| cl_OFF | ok 10.9 | ok 67.3 | X - | ok 51.2 / 47.3 / 49.3 / 52.2 | ok 48.4 | ok 0.0 | X 60.2 | 5/7 | 8/9 | 79.2 | 63.6 | - | - | - |
| cl_ON | ok 15.3 | ok 66.0 | ok 42.0 | ok 52.9 / 50.5 / 50.2 / 46.4 | X 53.4 | ok 0.1 | ok 57.2 | 6/7 | 8/10 | 77.9 | 64.7 | 12.0 | 2.5 | SETUP/FIRST/rec4/READ Boxer 42.0 |
| cl_ON2 | ok 12.3 | X 64.3 | ok 38.0 | ok 53.8 / 50.7 / 47.4 / 48.1 | X 54.5 | ok 0.1 | X 60.1 | 4/7 | 6/10 | 81.6 | 64.6 | 9.0 | 0.0 | TD/GUARD/rec4 Wrestler 38.0 |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| cl_OFF | 8/9 | 51.2 / 47.3 / 49.3 / 52.2 | none | BJJ v Wrestler 58.2 | (screen: no grid) | 79.2 | 40.9 |
| cl_ON | 8/10 | 52.9 / 50.5 / 50.2 / 46.4 | FAIL Boxer | Kickboxer v BJJ 63.7 | SETUP/FIRST/rec4/READ Boxer 42.0 | 77.9 | 39.0 |
| cl_ON2 | 6/10 | 53.8 / 50.7 / 47.4 / 48.1 | FAIL Boxer | Kickboxer v BJJ 63.2 | TD/GUARD/rec4 Wrestler 38.0 | 81.6 | 38.1 |

### The clinch on cl_ON (4800 LOOKAHEAD v LOOKAHEAD bouts)

| cl_ON | number | bar |
|---|---|---|
| turns spent in the clinch (all 16 pairings) | 13.4% | 10-25 PASS |
| Boxer: his own clinch cards played in his bouts | 65.1% | >= 15 PASS |
| Kickboxer: his own clinch cards played in his bouts | 78.4% | >= 15 PASS |
| Wrestler: his own clinch cards played in his bouts | 44.0% | >= 15 PASS |
| BJJ: his own clinch cards played in his bouts | 73.8% | >= 15 PASS |
| TKO - CUT | 1.3% (61) | 2-6 FAIL |
| finishes | 57.2% | 25-60 PASS |
| bouts with a cut / a grade-3 cut | 16.4% / 2.9% | - |
| knockdowns by a Knee to the Head a bout | 0.005 | - |
| a bout: clinches 1.06, grips won 0.45 (head 0.34, underhook 0.10, front headlock 0.02), grips broken by an answer 0.05, taken by Pummel 0.01, slipped 0.07 | | |
| a bout: breaks 0.37, failed 0.26, referee breaks 0.13, traps set 0.22 / fired 0.00, knee breath taken 0.09, backs given 0.36, doctor 0.013 | | |


| pairing | turns in the clinch |
|---|---:|
| Boxer v Kickboxer | 27.1% |
| Boxer v Boxer | 22.8% |
| Boxer v Wrestler | 19.0% |
| Kickboxer v Wrestler | 15.6% |
| Wrestler v Wrestler | 11.9% |
| BJJ v Kickboxer | 11.7% |
| Kickboxer v Kickboxer | 11.2% |
| BJJ v Boxer | 10.8% |
| BJJ v BJJ | 8.0% |
| BJJ v Wrestler | 4.4% |



| card | bouts it was played in (of all) | plays a bout where played | damage done (all bouts) |
|---|---:|---:|---:|
| Plum | 13.6% | 1.03 | 14 |
| Collar Tie | 49.3% | 1.06 | 173 |
| Underhook | 14.7% | 1.02 | 58 |
| Snap-Down | 4.0% | 1.01 | 5 |
| Go Behind | 0.8% | 1.00 | 6 |
| Trip | 4.0% | 1.00 | 12 |
| Body Knee | 16.2% | 1.05 | 674 |
| Knee to the Head | 6.1% | 1.00 | 866 |
| Short Elbow | 25.6% | 1.04 | 352 |
| Spinning Elbow | 30.9% | 1.07 | 2532 |
| Elbow on the Break | 15.4% | 1.42 | 51 |
| Ground Elbow | 8.8% | 1.01 | 467 |
| Elbow from Guard | 10.1% | 1.04 | 31 |
| Cross-Face Frame | 1.8% | 1.00 | 0 |
| Tight Guard | 2.7% | 1.00 | 0 |
| Pummel | 2.4% | 1.00 | 0 |
| Frame and Break | 24.2% | 1.16 | 0 |
| Push Off | 29.4% | 1.21 | 0 |
| Tie Up | 29.8% | 1.18 | 109 |
| Smother | 41.7% | 1.42 | 0 |

### Premiums on cl_ON

| pair | strong wins | premium |
|---|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 65.3% | 15.3 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 66.0% | 16.0 |
| LOOKAHEAD v GREEDY | 77.9% | 27.9 |
| LOOKAHEAD v LOOKAHEAD_CLBLIND | 50.3% | 0.3 FAIL (>= 5) |

### The fixed-plan grid on cl_ON

the whole grid (n=25 a deck) - the 12 best + the best CL_ plan of each kind (win % v LOOKAHEAD, by deck):

| plan | Boxer | Kickboxer | Wrestler | BJJ | best |
|---|---:|---:|---:|---:|---:|
| SETUP/FIRST/rec4/READ | 52.0 | 48.0 | 8.0 | 0.0 | 52.0 |
| FEINT/FIRST/rec4/READ | 44.0 | 36.0 | 16.0 | 12.0 | 44.0 |
| TD/GUARD/rec4 | 12.0 | 16.0 | 44.0 | 12.0 | 44.0 |
| MAX/FIRST/rec4 | 40.0 | 12.0 | 16.0 | 4.0 | 40.0 |
| TD/COVER/rec4 | 8.0 | 4.0 | 40.0 | 36.0 | 40.0 |
| METER/FIRST/rec4/READ | 20.0 | 4.0 | 40.0 | 20.0 | 40.0 |
| TD/FIRST/rec4/READ | 12.0 | 24.0 | 36.0 | 16.0 | 36.0 |
| MAX/GUARD/rec4 | 12.0 | 36.0 | 16.0 | 8.0 | 36.0 |
| HEAD/GUARD/rec4/READ | 36.0 | 32.0 | 24.0 | 4.0 | 36.0 |
| LEGS/FIRST/rec4/READ | 16.0 | 32.0 | 8.0 | 16.0 | 32.0 |
| TD/FIRST/rec4 | 20.0 | 4.0 | 32.0 | 12.0 | 32.0 |
| HEAD/GUARD/rec4 | 32.0 | 28.0 | 20.0 | 12.0 | 32.0 |
| CL_CLINCH/FIRST/rec4/READ | 24.0 | 4.0 | 8.0 | 4.0 | 24.0 |
| CL_KNEE/FIRST/rec4/READ | 12.0 | 24.0 | 8.0 | 16.0 | 24.0 |
| CL_ELBOW/FIRST/rec4/READ | 24.0 | 12.0 | 8.0 | 8.0 | 24.0 |
| CL_BREAK/FIRST/rec4/READ | 16.0 | 0.0 | 16.0 | 4.0 | 16.0 |

the picked plans re-run on fresh seeds (n=100 a deck) - the 12 best + the best CL_ plan of each kind (win % v LOOKAHEAD, by deck):

| plan | Boxer | Kickboxer | Wrestler | BJJ | best |
|---|---:|---:|---:|---:|---:|
| SETUP/FIRST/rec4/READ | 42.0 | 30.0 | 9.0 | 5.0 | 42.0 |
| TD/GUARD/rec4 | 13.0 | 11.0 | 40.0 | 19.0 | 40.0 |
| HEAD/GUARD/rec4/READ | 38.0 | 28.0 | 23.0 | 8.0 | 38.0 |
| METER/FIRST/rec4/READ | 27.0 | 3.0 | 33.0 | 25.5 | 33.0 |
| SUB/GUARD/rec4 | 11.0 | 14.0 | 32.5 | 24.0 | 32.5 |
| TD/FIRST/rec4/READ | 11.0 | 12.0 | 32.0 | 13.0 | 32.0 |
| TD/COVER/rec4 | 14.0 | 14.0 | 30.0 | 16.0 | 30.0 |
| TD/FIRST/rec4 | 10.0 | 7.0 | 30.0 | 16.0 | 30.0 |
| FEINT/FIRST/rec4/READ | 28.0 | 29.0 | 21.0 | 8.0 | 29.0 |
| MAX/GUARD/rec4 | 28.0 | 21.0 | 28.5 | 4.0 | 28.5 |
| CL_ELBOW/FIRST/rec4/READ | 26.0 | 16.0 | 26.5 | 6.0 | 26.5 |
| LEGS/FIRST/rec4/READ | 26.0 | 16.0 | 8.0 | 9.0 | 26.0 |
| CL_CLINCH/FIRST/rec4/READ | 20.0 | 18.0 | 19.5 | 5.0 | 20.0 |
| CL_KNEE/FIRST/rec4/READ | 18.0 | 17.0 | 20.0 | 8.0 | 20.0 |
| CL_BREAK/FIRST/rec4/READ | 6.0 | 9.0 | 7.0 | 9.0 | 9.0 |

RESULT_CL cl_ON share 13.4 tkoCut 1.3 finishes 57.2 own Boxer 65.1 Kickboxer 78.4 Wrestler 44.0 BJJ 73.8

### The clinch on cl_ON2 (4800 LOOKAHEAD v LOOKAHEAD bouts)

| cl_ON2 | number | bar |
|---|---|---|
| turns spent in the clinch (all 16 pairings) | 12.4% | 10-25 PASS |
| Boxer: his own clinch cards played in his bouts | 56.5% | >= 15 PASS |
| Kickboxer: his own clinch cards played in his bouts | 44.2% | >= 15 PASS |
| Wrestler: his own clinch cards played in his bouts | 41.4% | >= 15 PASS |
| BJJ: his own clinch cards played in his bouts | 63.3% | >= 15 PASS |
| TKO - CUT | 2.2% (106) | 2-6 PASS |
| finishes | 60.1% | 25-60 FAIL |
| bouts with a cut / a grade-3 cut | 11.8% / 2.4% | - |
| knockdowns by a Knee to the Head a bout | 0.001 | - |
| a bout: clinches 0.86, grips won 0.37 (head 0.27, underhook 0.12, front headlock 0.02), grips broken by an answer 0.13, taken by Pummel 0.04, slipped 0.02 | | |
| a bout: breaks 0.31, failed 0.20, referee breaks 0.12, traps set 0.18 / fired 0.00, knee breath taken 0.11, backs given 0.00, doctor 0.022 | | |


| pairing | turns in the clinch |
|---|---:|
| Boxer v Kickboxer | 25.9% |
| Boxer v Wrestler | 18.3% |
| Boxer v Boxer | 16.7% |
| Kickboxer v Wrestler | 14.3% |
| BJJ v Kickboxer | 11.7% |
| Wrestler v Wrestler | 10.2% |
| BJJ v Boxer | 10.0% |
| Kickboxer v Kickboxer | 9.4% |
| BJJ v BJJ | 5.3% |
| BJJ v Wrestler | 4.4% |



| card | bouts it was played in (of all) | plays a bout where played | damage done (all bouts) |
|---|---:|---:|---:|
| Plum | 14.2% | 1.04 | 0 |
| Collar Tie | 41.2% | 1.05 | 0 |
| Underhook | 11.4% | 1.01 | 0 |
| Snap-Down | 3.2% | 1.00 | 0 |
| Go Behind | 1.4% | 1.00 | 0 |
| Trip | 3.4% | 1.00 | 0 |
| Body Knee | 22.3% | 1.03 | 710 |
| Knee to the Head | 6.0% | 1.01 | 294 |
| Short Elbow | 23.4% | 1.04 | 183 |
| Spinning Elbow | 0.0% | - | 0 |
| Elbow on the Break | 13.6% | 1.33 | 33 |
| Ground Elbow | 8.2% | 1.01 | 448 |
| Elbow from Guard | 8.0% | 1.05 | 45 |
| Cross-Face Frame | 13.2% | 1.07 | 0 |
| Tight Guard | 7.1% | 1.01 | 0 |
| Pummel | 15.0% | 1.03 | 0 |
| Frame and Break | 15.4% | 1.11 | 0 |
| Push Off | 26.8% | 1.26 | 0 |
| Tie Up | 22.5% | 1.15 | 156 |
| Smother | 37.1% | 1.34 | 0 |

### Premiums on cl_ON2

| pair | strong wins | premium |
|---|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 62.3% | 12.3 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 64.3% | 14.3 |
| LOOKAHEAD v GREEDY | 81.6% | 31.6 |
| LOOKAHEAD v LOOKAHEAD_CLBLIND | 51.2% | 1.2 FAIL (>= 5) |

### The fixed-plan grid on cl_ON2

the whole grid (n=25 a deck) - the 12 best + the best CL_ plan of each kind (win % v LOOKAHEAD, by deck):

| plan | Boxer | Kickboxer | Wrestler | BJJ | best |
|---|---:|---:|---:|---:|---:|
| HEAD/GUARD/rec4 | 52.0 | 4.0 | 36.0 | 8.0 | 52.0 |
| SETUP/FIRST/rec4/READ | 44.0 | 48.0 | 8.0 | 8.0 | 48.0 |
| TD/GUARD/rec4 | 32.0 | 16.0 | 48.0 | 12.0 | 48.0 |
| COMBO/FIRST/rec4/READ | 44.0 | 4.0 | 4.0 | 4.0 | 44.0 |
| SUB/GUARD/rec4 | 12.0 | 4.0 | 40.0 | 32.0 | 40.0 |
| METER/FIRST/rec4/READ | 24.0 | 0.0 | 40.0 | 16.0 | 40.0 |
| HEAD/BLOCK/rec4/READ | 36.0 | 8.0 | 12.0 | 0.0 | 36.0 |
| FEINT/BLOCK/rec4/READ | 36.0 | 0.0 | 16.0 | 0.0 | 36.0 |
| HEAD/GUARD/rec4/READ | 36.0 | 24.0 | 24.0 | 12.0 | 36.0 |
| HEAD/FIRST/rec4/READ | 28.0 | 24.0 | 32.0 | 4.0 | 32.0 |
| HEAD/BLOCK/rec4 | 32.0 | 8.0 | 24.0 | 0.0 | 32.0 |
| BODY/FIRST/rec4/READ | 20.0 | 32.0 | 0.0 | 0.0 | 32.0 |
| CL_CLINCH/FIRST/rec4 | 20.0 | 8.0 | 4.0 | 0.0 | 20.0 |
| CL_KNEE/BLOCK/rec4/READ | 32.0 | 0.0 | 4.0 | 4.0 | 32.0 |
| CL_ELBOW/FIRST/rec4/READ | 20.0 | 0.0 | 16.0 | 0.0 | 20.0 |
| CL_BREAK/FIRST/rec4 | 8.0 | 0.0 | 0.0 | 0.0 | 8.0 |

the picked plans re-run on fresh seeds (n=100 a deck) - the 12 best + the best CL_ plan of each kind (win % v LOOKAHEAD, by deck):

| plan | Boxer | Kickboxer | Wrestler | BJJ | best |
|---|---:|---:|---:|---:|---:|
| TD/GUARD/rec4 | 11.0 | 8.0 | 38.0 | 14.0 | 38.0 |
| TD/COVER/rec4 | 11.0 | 12.0 | 37.0 | 5.0 | 37.0 |
| SETUP/FIRST/rec4/READ | 36.0 | 33.0 | 16.0 | 8.0 | 36.0 |
| HEAD/GUARD/rec4/READ | 34.0 | 28.5 | 30.0 | 6.5 | 34.0 |
| SUB/GUARD/rec4 | 15.0 | 15.0 | 31.5 | 23.5 | 31.5 |
| METER/FIRST/rec4/READ | 22.0 | 2.0 | 31.5 | 17.0 | 31.5 |
| CL_ELBOW/FIRST/rec4/READ | 29.0 | 8.0 | 20.0 | 8.0 | 29.0 |
| HEAD/GUARD/rec4 | 23.0 | 18.0 | 25.0 | 5.0 | 25.0 |
| MAX/COVER/rec4 | 25.0 | 17.0 | 24.0 | 7.0 | 25.0 |
| TD/FIRST/rec4/READ | 8.0 | 10.0 | 24.5 | 11.5 | 24.5 |
| HEAD/BLOCK/rec4/READ | 23.0 | 7.0 | 7.0 | 4.0 | 23.0 |
| HEAD/FIRST/rec4/READ | 20.0 | 21.0 | 14.0 | 3.0 | 21.0 |
| CL_CLINCH/FIRST/rec4 | 7.0 | 2.0 | 12.0 | 3.0 | 12.0 |
| CL_KNEE/BLOCK/rec4/READ | 15.0 | 5.0 | 5.0 | 1.0 | 15.0 |
| CL_BREAK/FIRST/rec4 | 3.0 | 2.0 | 0.0 | 3.0 | 3.0 |

RESULT_CL cl_ON2 share 12.4 tkoCut 2.2 finishes 60.1 own Boxer 56.5 Kickboxer 44.2 Wrestler 41.4 BJJ 63.3

## The swings on the round-2 design
### The solo swing (the card alone; the field has no new card)

| card | owner | owner win % with no new card | with this card alone | swing (points) | 2-5? |
|---|---|---:|---:|---:|---|
| collar_tie | BJJ | 55.0 | 50.4 | -4.6 | no |
| go_behind | BJJ | 55.0 | 51.7 | -3.3 | no |
| guard_elbow | BJJ | 55.0 | 52.1 | -2.9 | no |
| snap_down | BJJ | 55.0 | 54.2 | -0.8 | no |
| collar_tie | Boxer | 59.6 | 50.4 | -9.2 | **above 6** |
| short_elbow | Boxer | 59.6 | 54.2 | -5.4 | no |
| body_knee | Kickboxer | 42.1 | 41.3 | -0.8 | no |
| frame_and_circle | Kickboxer | 42.1 | 49.6 | 7.5 | **above 6** |
| knee_head | Kickboxer | 42.1 | 40.4 | -1.7 | no |
| plum_dump | Kickboxer | 42.1 | 46.3 | 4.2 | yes |
| plum_grip | Kickboxer | 42.1 | 42.1 | 0.0 | no |
| body_knee | Wrestler | 50.8 | 48.3 | -2.5 | no |
| ground_elbow | Wrestler | 50.8 | 50.8 | 0.0 | no |
| trip | Wrestler | 50.8 | 51.2 | 0.4 | no |
| underhook | Wrestler | 50.8 | 54.2 | 3.3 | yes |

RESULT: swing -> 2/15 cards move their owner 2-5 points, 2 above 6, 12 under 2

### Leave-one-out (the card inside the whole set; the field has every new card)

| card | owner | owner win % with the whole set | without this card | the card is worth (points) | 2-5? |
|---|---|---:|---:|---:|---|
| collar_tie | BJJ | 47.5 | 42.1 | 5.4 | no |
| go_behind | BJJ | 47.5 | 45.6 | 1.9 | no |
| guard_elbow | BJJ | 47.5 | 45.8 | 1.7 | no |
| snap_down | BJJ | 47.5 | 45.8 | 1.7 | no |
| collar_tie | Boxer | 52.9 | 56.3 | -3.3 | no |
| short_elbow | Boxer | 52.9 | 57.5 | -4.6 | no |
| body_knee | Kickboxer | 52.1 | 51.5 | 0.6 | no |
| frame_and_circle | Kickboxer | 52.1 | 45.4 | 6.7 | **above 6** |
| knee_head | Kickboxer | 52.1 | 52.9 | -0.8 | no |
| plum_dump | Kickboxer | 52.1 | 50.4 | 1.7 | no |
| plum_grip | Kickboxer | 52.1 | 49.6 | 2.5 | yes |
| body_knee | Wrestler | 43.3 | 46.7 | -3.3 | no |
| ground_elbow | Wrestler | 43.3 | 43.3 | 0.0 | no |
| trip | Wrestler | 43.3 | 50.0 | -6.7 | **above 6** |
| underhook | Wrestler | 43.3 | 50.0 | -6.7 | **above 6** |

RESULT: leave-one-out -> 1/15 cards worth 2-5 points to their owner inside the set, 3 above 6, 12 under 2
