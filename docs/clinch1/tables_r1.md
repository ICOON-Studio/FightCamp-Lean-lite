# CLINCH1 tables, critics round 1 (the design locked at round 17) - TEST 2.1 (cl_OFF) v the clinch (cl_ON)

KD20's instrument: 4,800 LOOKAHEAD v LOOKAHEAD pairs (300 a pairing), premiums 800 a pair (incl. LOOKAHEAD v LOOKAHEAD_CLBLIND, the thinking premium), policies 2,400, the fixed-plan grid (131 plans x 4 decks x 25 incl. the CL_ abusers) and the picked plans + the best CL_ plan of each kind re-run on fresh seeds (n=100 a deck). cl_OFF = the TEST 2.1 rows of docs/STANDUP_RESULT.md (BANDFIX), reproduced exactly on this tree (32/32 rows). Rows: E:/FightCamp/wt_tmp/CLINCH1/rows.

### Release gates side by side

| gate | cl_OFF | cl_ON |
|---|---|---|
| Round 3 reached 60-80% | PASS 63.6 | PASS 64.7 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | PASS 57.2 |
| Decision 38-52% | PASS 39.8 | PASS 42.8 |
| Draws <= 2% | PASS 0.0 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.9 | PASS 53.0 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.4 | FAIL strikers 53.4 |
| No pairing side > 60% | PASS BJJ v Wrestler 58.2 | FAIL Kickboxer v BJJ 63.7 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | PASS Boxer SETUP/FIRST/rec4/READ 42.0; Kickboxer SETUP/FIRST/rec4/READ 30.0; Wrestler TD/GUARD/rec4 40.0; BJJ METER/FIRST/rec4/READ 25.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.9 (premium 10.9) | PASS 65.3 (premium 15.3) |
| LOOKAHEAD v GREEDY >= 65% | PASS 79.2 | PASS 77.9 |
| Each fighter 45-55% | PASS Boxer 51.2, Kickboxer 47.3, Wrestler 49.3, BJJ 52.2 | PASS Boxer 52.9, Kickboxer 50.5, Wrestler 50.2, BJJ 46.4 |
| No fighter beats all three | PASS none | FAIL Boxer |
| Finish rate 25-60% | FAIL 60.2 | PASS 57.2 |
| Most finishes in rounds 2-3 | PASS 78.8% of finishes | PASS 79.7% of finishes |
| First activator 47-53% (score) | PASS 51.9 | PASS 53.0 |
| oracle v NOREAD >= 65 | PASS 67.3 | PASS 66.0 |
| Read premium >= 8 | PASS 10.9 | PASS 15.3 |
| release gates passed | 8/9 | 8/10 |
| READCARD1 bar passed | 5/7 | 6/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| cl_OFF | ok 10.9 | ok 67.3 | X - | ok 51.2 / 47.3 / 49.3 / 52.2 | ok 48.4 | ok 0.0 | X 60.2 | 5/7 | 8/9 | 79.2 | 63.6 | - | - | - |
| cl_ON | ok 15.3 | ok 66.0 | ok 42.0 | ok 52.9 / 50.5 / 50.2 / 46.4 | X 53.4 | ok 0.1 | ok 57.2 | 6/7 | 8/10 | 77.9 | 64.7 | 12.0 | 2.5 | SETUP/FIRST/rec4/READ Boxer 42.0 |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| cl_OFF | 8/9 | 51.2 / 47.3 / 49.3 / 52.2 | none | BJJ v Wrestler 58.2 | (screen: no grid) | 79.2 | 40.9 |
| cl_ON | 8/10 | 52.9 / 50.5 / 50.2 / 46.4 | FAIL Boxer | Kickboxer v BJJ 63.7 | SETUP/FIRST/rec4/READ Boxer 42.0 | 77.9 | 39.0 |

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
