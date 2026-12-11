# CLINCH1B tables (S614, 11 Dec 2026)

Rows: E:/FightCamp/wt_tmp/CLINCH1B/rows (deleted once tabled; every run is re-made by the lane scripts proto/mmaduel/engine/clinch1/lane_b*.sh, same seeds).
Engine: TEST 2.1 + content_clinch1.json (CLINCH1's final design, merged on main) behind rules.clinch1; the new key rules.clinchBand (the ? says ATTACK only while the pair is in the clinch or the turn began there).

## 1. The thinking premium, step by step (LOOKAHEAD v LOOKAHEAD_CLBLIND - the same bot blind to the grip and the cut; 800 bouts, 16 pairings x 50, seats alternate; the SAME seeds for every arm; bar >= 5)

| arm | what changed | LOOKAHEAD wins | premium | bar 5 |
|---|---|---:|---:|---|
| control (cl_ON2) | CLINCH1's final design as merged: the ? says STRIKE / GRAPPLE in the clinch | 51.3% | 1.3 | FAIL |
| step 1 (clB) | + clinchBand: the ? says ATTACK only inside the clinch | 51.0% | 1.0 | FAIL |
| step 2a (clB2a) | step 1 + two threats from every grip in the same band with different answers (content_r2a.json) | 50.1% | 0.1 | FAIL |
| step 2b (clB2b) | step 1 + the Elbow on the Break face down with a Frame Fake twin (content_r2b.json, trapHidden) | 50.1% | 0.1 | FAIL |

| step 1, final rule (clB, re-run) | the band rule fixed at the turn start (critic B: a Tie Up mid-turn hid a band already seen) | 51.0% | 1.0 | FAIL |

One arm of 800 bouts reads about +-3.5 points (95%): every arm sits inside the noise of 0 and none is near 5. Steps 2a / 2b and the
cards-only run used the first form of the rule (hidden while in the clinch now or the turn began there); on step 1 the two forms read the same (1.0 / 1.0).

### 1b. The two questions the critics asked of the instrument (800 bouts each, same seeds)
| pair | arm | strong wins | premium |
|---|---|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD (the Read premium) | control, band shown | 62.3% | 12.3 |
| LOOKAHEAD v LOOKAHEAD_NOREAD | step 1, first rule | 60.8% | 10.8 |
| LOOKAHEAD v LOOKAHEAD_NOREAD | step 1, final rule | 60.6% | 10.6 |
| LOOKAHEAD_BANDSEE v LOOKAHEAD (the same bot still seeing STRIKE / GRAPPLE in the clinch) | step 1, final rule | 52.8% | 2.8 |
Read: a Read is not worth more with the band hidden (10.6-10.8 v 12.3, inside the noise), and the band itself was worth 2.8 points to
this bot in the clinch - so hiding it had little to turn into a read.

### Step 1 by pairing (LOOKAHEAD win %, the strong bot's fighter first; 50 bouts a cell)

| pairing | wins |
|---|---:|
| pressure_boxer v pressure_boxer | 42 |
| pressure_boxer v kickboxer | 48 |
| pressure_boxer v chain_wrestler | 48 |
| pressure_boxer v bjj_technician | 46 |
| kickboxer v pressure_boxer | 40 |
| kickboxer v kickboxer | 56 |
| kickboxer v chain_wrestler | 64 |
| kickboxer v bjj_technician | 56 |
| chain_wrestler v pressure_boxer | 58 |
| chain_wrestler v kickboxer | 44 |
| chain_wrestler v chain_wrestler | 52 |
| chain_wrestler v bjj_technician | 44 |
| bjj_technician v pressure_boxer | 60 |
| bjj_technician v kickboxer | 50 |
| bjj_technician v chain_wrestler | 60 |
| bjj_technician v bjj_technician | 48 |

## 2. The watch numbers (from the same 800-bout rows; a bout)

| arm | clinch share | grips won | grips broken by an answer | taken by Pummel | slipped | breaks | traps set / fired | Frame Fakes / paid | doctor |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| control | 12.4% | 0.314 | 0.115 | 0.028 | 0.026 | 0.316 | 0.098 / 0.000 | 0.000 / 0.000 | 0.014 |
| step 1 | 12.7% | 0.310 | 0.111 | 0.018 | 0.021 | 0.291 | 0.100 / 0.000 | 0.000 / 0.000 | 0.014 |
| step 2a | 14.1% | 0.383 | 0.141 | 0.011 | 0.010 | 0.321 | 0.089 / 0.003 | 0.000 / 0.000 | 0.020 |
| step 2b | 13.1% | 0.315 | 0.113 | 0.016 | 0.018 | 0.300 | 0.107 / 0.004 | 0.028 / 0.007 | 0.013 |
| step 1, final rule | 12.7% | 0.310 | 0.114 | 0.016 | 0.021 | 0.292 | 0.100 / 0.000 | 0.000 / 0.000 | 0.014 |

Bars from the brief: clinch share stops above 25% (never near); grips broken by an answer must not fall under half of CLINCH1's 0.13
(0.065): 0.111 / 0.141 / 0.113 - PASS, so hiding the band did not turn the answers into guesses... and did not make them reads either.
Step 2a's Standing Guillotine: its success event was added to the stats after the 2a lane had loaded them, so it does not show here;
a 120-bout trace (BJJ v Wrestler / Boxer) shows it played 8 times: 3 took him down with the choke on, 4 stopped by Posture Up, 1 failed its own roll.

## 3. The clinch of cards only (STOP arm: content_cardsonly.json, band hidden; knees, elbows, the cut, the break, the doctor - no grips)
4,800 LOOKAHEAD v LOOKAHEAD bouts (16 pairings x 300) + premiums (16 x 50 each). Grips out: Plum, Collar Tie, Underhook, Snap-Down,
Go Behind, Trip, Plum Dump, Pummel (their deck slots keep the TEST 2.1 card); Knee to the Head needs no grip.

### Release gates side by side

| gate | cl_CO |
|---|---|
| Round 3 reached 60-80% | PASS 63.4 |
| KO+TKO+SUB 45-60% | FAIL 61.3 |
| Decision 38-52% | PASS 38.7 |
| Draws <= 2% | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 52.9 |
| Striker-first v grappler-first 47-53% | PASS strikers 50.4 |
| No pairing side > 60% | FAIL BJJ v Wrestler 63.3 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 66.9 (premium 16.9) |
| LOOKAHEAD v GREEDY >= 65% | PASS 83.0 |
| Each fighter 45-55% | PASS Boxer 51.9, Kickboxer 48.5, Wrestler 47.7, BJJ 52.0 |
| No fighter beats all three | PASS none |
| Finish rate 25-60% | FAIL 61.3 |
| Most finishes in rounds 2-3 | PASS 79.8% of finishes |
| First activator 47-53% (score) | PASS 52.9 |
| oracle v NOREAD >= 65 | PASS 66.1 |
| Read premium >= 8 | PASS 16.9 |
| release gates passed | 7/9 |
| READCARD1 bar passed | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| cl_CO | ok 16.9 | ok 66.1 | X - | ok 51.9 / 48.5 / 47.7 / 52.0 | ok 50.4 | ok 0.0 | X 61.3 | 5/7 | 7/9 | 83.0 | 63.4 | - | - | - |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| cl_CO | 7/9 | 51.9 / 48.5 / 47.7 / 52.0 | none | BJJ v Wrestler 63.3 | (screen: no grid) | 83.0 | 37.5 |

### The clinch on cl_CO (4800 LOOKAHEAD v LOOKAHEAD bouts)

| cl_CO | number | bar |
|---|---|---|
| turns spent in the clinch (all 16 pairings) | 9.6% | 10-25 FAIL |
| Boxer: his own clinch cards played in his bouts | 45.5% | >= 15 PASS |
| Kickboxer: his own clinch cards played in his bouts | 36.4% | >= 15 PASS |
| Wrestler: his own clinch cards played in his bouts | 30.6% | >= 15 PASS |
| BJJ: his own clinch cards played in his bouts | 19.6% | >= 15 PASS |
| TKO - CUT | 2.4% (115) | 2-6 PASS |
| finishes | 61.3% | 25-60 FAIL |
| bouts with a cut / a grade-3 cut | 12.2% / 2.8% | - |
| knockdowns by a Knee to the Head a bout | 0.001 | - |
| a bout: clinches 0.68, grips won 0.00 (head 0.00, underhook 0.00, front headlock 0.00), grips broken by an answer 0.00, taken by Pummel 0.00, slipped 0.00 | | |
| a bout: breaks 0.21, failed 0.15, referee breaks 0.14, traps set 0.11 / fired 0.00, knee breath taken 0.06, backs given 0.00, doctor 0.024 | | |


| pairing | turns in the clinch |
|---|---:|
| Boxer v Kickboxer | 18.7% |
| Boxer v Wrestler | 18.1% |
| Kickboxer v Wrestler | 14.9% |
| Wrestler v Wrestler | 9.3% |
| Boxer v Boxer | 8.2% |
| BJJ v Kickboxer | 7.1% |
| BJJ v Wrestler | 4.2% |
| BJJ v Boxer | 3.9% |
| Kickboxer v Kickboxer | 3.5% |
| BJJ v BJJ | 2.4% |



| card | bouts it was played in (of all) | plays a bout where played | damage done (all bouts) |
|---|---:|---:|---:|
| Body Knee | 18.8% | 1.03 | 368 |
| Knee to the Head | 15.4% | 1.05 | 426 |
| Short Elbow | 20.9% | 1.04 | 189 |
| Spinning Elbow | 0.0% | - | 0 |
| Elbow on the Break | 8.9% | 1.28 | 12 |
| Ground Elbow | 9.5% | 1.01 | 503 |
| Elbow from Guard | 9.8% | 1.04 | 43 |
| Cross-Face Frame | 21.0% | 1.32 | 0 |
| Tight Guard | 6.2% | 1.02 | 0 |
| Frame and Break | 11.5% | 1.09 | 0 |
| Push Off | 19.4% | 1.17 | 0 |
| Tie Up | 24.5% | 1.14 | 90 |
| Smother | 36.6% | 1.32 | 0 |
| Hips Back | 9.2% | 1.28 | 0 |

### Premiums on cl_CO

| pair | strong wins | premium |
|---|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 66.9% | 16.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 66.1% | 16.1 |
| LOOKAHEAD v GREEDY | 83.0% | 33.0 |
| LOOKAHEAD v LOOKAHEAD_CLBLIND | 49.8% | -0.3 FAIL (>= 5) |



### The fixed plans on cards only (8 plans CLINCH1's grid search picked + the 4 clinch abusers, re-run 50 a deck on fresh seeds; win % v LOOKAHEAD, by deck)
Not a new grid search (the brief allows one run of the STOP arm): the plans that topped CLINCH1's full 131-plan search, so the number
is an upper reading of the known best, not a proof that no other plan wins.

| plan | Boxer | Kickboxer | Wrestler | BJJ | best |
|---|---:|---:|---:|---:|---:|
| HEAD/GUARD/rec4/READ | 40.0 | 26.0 | 24.0 | 4.0 | 40.0 |
| METER/FIRST/rec4/READ | 34.0 | 2.0 | 38.0 | 36.0 | 38.0 |
| TD/GUARD/rec4 | 10.0 | 14.0 | 36.0 | 12.0 | 36.0 |
| SETUP/FIRST/rec4/READ | 36.0 | 34.0 | 12.0 | 1.0 | 36.0 |
| MAX/COVER/rec4 | 36.0 | 24.0 | 12.0 | 8.0 | 36.0 |
| CL_ELBOW/FIRST/rec4/READ | 34.0 | 14.0 | 16.0 | 6.0 | 34.0 |
| HEAD/GUARD/rec4 | 30.0 | 12.0 | 14.0 | 7.0 | 30.0 |
| SUB/GUARD/rec4 | 14.0 | 12.0 | 28.0 | 18.0 | 28.0 |
| TD/COVER/rec4 | 12.0 | 10.0 | 26.0 | 6.0 | 26.0 |
| CL_KNEE/BLOCK/rec4/READ | 10.0 | 0.0 | 8.0 | 2.0 | 10.0 |
| CL_CLINCH/FIRST/rec4 | 8.0 | 2.0 | 8.0 | 2.0 | 8.0 |
| CL_BREAK/FIRST/rec4 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

RESULT: cards-only fixed plans -> best 40.0% (HEAD/GUARD/rec4/READ, Boxer) <= 60 PASS; clinch every turn 8%, knee 10%, elbow for the cut 34%, break at once 0%
