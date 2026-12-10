# CLINCH1 - knees, elbows, grips and cuts: the result (S612, 10-11 Dec 2026)

**For the owner, in one line: the clinch is built and it is used (12% of turns, cuts end 2% of fights, no fixed plan wins), but four critics scored its depth 5-5.5 of 10 and reading the grip pays almost nothing yet - cut it or keep it (my advice: keep it and test one change first, below).**

## Verdict: cut it or keep it
Two critic rounds, both under the bar of 7: round 1 (the design locked at round 17) A 5 / 4, B 5 / 5; round 2 (the final, after
their lists) C 5.5 / 4.5, D 5 / 4 (DEPTH / BALANCE). The task says: after two rounds under 7, stop and hand it to you.

The evidence for KEEP: the clinch is a place the fight goes (12.4% of turns; UFC ~18%, boxing ~10%), every fighter uses his own
clinch cards (41-63% of his bouts), no fixed plan comes near the 60% bar (best 38% on fresh seeds; the four clinch-abuse plans
3-29%), TKO - CUT ends 2.2% of fights and never from one strike, the Read premium stays (12.3), off = TEST 2.1 byte for byte.
The evidence for CUT: reading the grip and the cut pays 1.2 points (bar 5: the "thinking premium"), the Boxer beats all three
others, strikers win 54.5% against grapplers (bar 47-53), Kickboxer v BJJ 63.2 (bar 60), and most single new cards move their
owner less than 2 points (the swing bars pass 1-2 of 15).

My advice (Claude): keep it as TEST only and run ONE more measured change before any art - all four critics put it first: inside
the clinch the ? must not say STRIKE or GRAPPLE. Today that word plus the public grip names the card (Kickboxer from the head:
"STRIKE" = Knee to the Head, "GRAPPLE" = Plum Dump), so there is nothing to read. It needs the strip view file (v12/view.mjs),
which this task did not own. If the premium still sits under 5 with the band hidden, cut the grip layer and keep only the
cards (knees, elbows, the cut).

## What was built (greybox, engine only, off by default)
Map: docs/CLINCH1_MAP.md, picture docs/clinch1/map.png. Rules: proto/mmaduel/engine/clinch1/cl.mjs behind `rules.clinch1` with
guarded lines in v12/{state,odds,resolve,turn,bots}.mjs; content proto/mmaduel/engine/content_clinch1.json (TEST 2.1 + 22 cards,
the deck swaps, the kits, the basics, the Clinch stat). All six parts:
- GRIPS: OPEN TIE / HEAD CONTROL / UNDERHOOK / FRONT HEADLOCK, won by contest, lost when answered or after 3 of his turns; the
  setup (+1 if you keep it through his turn); the fence (+1 / -2 on his break); the judges count a grip won once a round.
- KNEES: Body Knee (takes breath), Knee to the Head (needs head control; a crit = knockdown), Short Knee in the clinch.
- ELBOWS: Short Elbow (cuts), Elbow on the Break (a trap on the exit), Spinning Elbow (built, left out of the decks in round 2).
- THE DOOR: Plum Dump, Trip, Bodylock (+1 from the underhook), Snap-Down -> front headlock -> Go Behind -> back control.
- CUTS: 3 grades, one a turn at most; grade 1 = his head answers -1, grade 2 = Reads cost 2, grade 3 = the doctor (at the bell,
  live in the last round): TKO - CUT.
- GROUND ELBOWS: Ground Elbow from the top (posture: he gets +2 to escape), Elbow from Guard (space: +2 to sweep).
- More: Tie Up and Smother (how clinches start), Push Off / Frame and Break (the exit costs breath), the referee's break (3 quiet
  turns), every man's clinch answers as basics (Cross-Face Frame, Tight Guard, Pummel, Hips Back; Basic Cover is barred from a
  grip's threats), the bots' clinch values and a clinch-blind control bot.

## The release gates, on v off (KD20's instrument: 4,800 pairs, 800-bout premiums, 2,400 policies, the grid + picked plans)
cl_OFF = TEST 2.1 today; cl_ON = critics round 1 (round 17); cl_ON2 = the final (critics round 2).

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


Read: the final design passes 6/10 release gates where TEST 2.1 passes 8/9 (+ the fixed-plan gate, not run on it). New fails:
strikers v grapplers 54.5, Kickboxer v BJJ 63.2, the first activator 53.6 (bar 53), the Boxer beats all three, and on the
READCARD1 bar the oracle 64.3 (bar 65). Finishes sit on the 60 line with and without it (TEST 2.1's own miss is 60.2). Full tables: docs/clinch1/tables_r2.md (round 1:
tables_r1.md).

## The clinch's own bars (final design, 4,800 bouts)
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


Round 1 for comparison: share 13.4%, own cards 44-78%, TKO - CUT 1.3% (fail), finishes 57.2%.

## The fixed-plan grid SEARCH (131 plans incl. 28 clinch abusers, 25 a deck; the picked ones re-run 100 a deck on fresh seeds)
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


RESULT: no fixed plan above 60% v the field (best on fresh seeds 38%; clinch every turn 12%, knee until he breaks 15%, elbow for
the cut 29%, break at once 3%). Round 1: best 42%, the clinch abusers 9-26.5%.

## The solo swings (final design; n=80 an opponent, the owner v the three others)
### Solo (the card alone; the field has no new card) (the card alone; the field has no new card)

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

### Leave-one-out (the card inside the whole set; the field has every new card) (the card inside the whole set; the field has every new card)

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
Read: most cards sit inside the noise (one arm is 240 bouts, about +-3 points); Frame and Circle is the Kickboxer's lifeline (he
had no answer to being tied up); the Boxer's two cards and the Wrestler's Trip / Underhook score NEGATIVE inside the set - the
Boxer's edge comes from the basics (Tie Up, Smother), and the Wrestler's clinch route is worse than his shots.

## The cut
Final: cuts in 11.8% of bouts, grade 3 in 2.4%, TKO - CUT 2.2% (bar 2-6: PASS), the doctor 0.022 a bout, never from one strike
(one grade a turn, check_clinch1 K3). Round 1: 1.3% (the doctor only at the end of rounds 1-2, half the grade-3 cuts came in round 3).

## The thinking premium (LOOKAHEAD v the same bot blind to the grip and the cut, 800 bouts, bar >= 5 points)
| design | premium |
|---|---:|
| round 14 trial (640) | 1.5 |
| round 15 trial: the setup + the cut's sight (640) | 0.3 / 1.4 |
| round 16 trial: the blind arm rebuilt as core3_skill's information arm (640) | 0.3 / 1.5 |
| round 17 trial: Basic Cover barred from a grip's threat (640) | 0.6 |
| **critics round 1 (round 17), full** | **0.3** |
| round 2 trials (800) | 1.4 / 0.75 |
| **critics round 2 (final), full** | **1.2** |
FAIL every time. Why (the four critics agree, and the trials show it): the ? says STRIKE or GRAPPLE and the grip is public, so
"grip + band" names the threat; the grip's payoff comes mostly in the same turn, which the blind bot's own one-turn look-ahead
already sees; grips happen 0.37 times a bout. Two critics also note the 1-ply LOOKAHEAD is a weak judge of delayed value.

## The critics (each opened CRITIC_PACK + CRITIC_ACCESS, the map, the numbers; B and D read the code; none saw an earlier score)
| round | critic | DEPTH | BALANCE | report | 10/10 drawing |
|---|---|---:|---:|---|---|
| 1 | A (design) | 5 | 4 | ops/research/CLINCH1_CRITIC_A.md | docs/clinch1/critic_a_10.png |
| 1 | B (code-checked) | 5 | 5 | ops/research/CLINCH1_CRITIC_B.md | docs/clinch1/critic_b_10.png |
| 2 | C (design) | 5.5 | 4.5 | docs/clinch1/critic_c_r2.md | docs/clinch1/critic_c_10.png |
| 2 | D (code-checked) | 5 | 4 | docs/clinch1/critic_d_r2.md | docs/clinch1/critic_d_10.png |

Their to-10 lists (full lists in each report), merged, most important first:
1. In the clinch the ? shows ATTACK (or CLINCH) only, never STRIKE / GRAPPLE - all four, first on every list. Bar: premium >= 5.
2. Two threats from every grip in the SAME band with different answers (Kickboxer: Knee to the Head + an elbow from the plum;
   Wrestler: Trip + a lift; BJJ: Snap-Down + a Guillotine) - A, B, D.
3. Hide the Elbow on the Break (face down, with a "Frame Fake" twin) so the exit is a read - A, B, C, D (set 0.18 a bout, fired 0.00).
4. Counter-grips that answer AND threaten: Whizzer (v the underhook), Posture Up / Hand Fight (v the head) - A, C, D.
5. Grip depth: loose then deep, or pips you spend - B, C.
6. Rein in the Boxer (Collar Tie control 1, Short Elbow cut 45%, no punch bonus from the head) and Smother ties up only on a FULL
   (it is in 37% of bouts) - A, C, D.
7. Revive the grapplers' chain (Snap-Down cheaper / from OPEN TIE, a Guillotine, BJJ Clinch 4, Parry back) - A, B, C, D.
8. A cutman choice at the bell (close a grade OR buy breath back) - A, B, C, D.
9. Feed the signature meters from the clinch (a grip -> Control, a front headlock -> Submission threat, a breath knee -> Chop) - C.
10. Measure fairly: a 2-turn bot or k2 16, a blind arm split into attack / defence, the grid at 100+ a deck - B, C, D.

## What changed between the rounds
Design rounds 1-17 before the critics (each in content_clinch1.json's roundN lines, every one measured on 480-bout trials):
clinch share 4.6% -> 13% (Tie Up and Smother for everyone, Step Back no longer leaves the clinch, smothered punches at OPEN TIE,
the referee at 3 quiet turns), the Kickboxer 32% -> 50% (Frame and Circle, Clinch 5, Short Knee in the clinch, keeps his kicks),
the Wrestler / BJJ swings (nobody gives up a punch answer; the Wrestler keeps Stand Away), the cut line (the corner no longer
closes a grade; growth on every clean head hit), the setup and the cut's sight, a blind arm rebuilt as an information arm.
Critics round 1 -> round 2: the specialist answers became basics for everyone, Basic Cover barred from knees / elbows / grips,
two threats per grip (Plum Dump new, Body Knee to the Wrestler), Spinning Elbow out of the decks (47% of the new damage), Smother
costs 1 breath, grips last 3 turns, the doctor live in the last round, and critic B's code findings fixed (his back helped grips,
the setup skipped the Snap-Down, Pummel's take scored nothing, grip control was farmable by re-clinching, a grade-3 tie went to
corner 0, a blocked Spinning Elbow logged twice, the check did not cover rounds 15-17). Critic D's remaining code-vs-map gaps are
listed in the map, section 7c (not changed: the rounds stopped).

## Checks
RESULT: check_clinch1 -> 38/38 passed (K1: 16/16 TEST 2.1 bout logs byte-identical to the merge base with the key off)
RESULT: check_kd20 -> 19/19 passed
RESULT: check_web -> MMAWEB CHECK 15174/15174
RESULT: check_v15 -> 7/8 (V0 fails the same way on the merge base bd784f3aa: the engine files it pins to 7f97d9fb4 - v12 sim / view
and others - changed long before this task; not caused here)
RESULT: thinking premium -> 1.2 FAIL (bar 5); clinch share 12.4 PASS; own cards 41-63% PASS; TKO - CUT 2.2 PASS; finishes 60.1 FAIL
(TEST 2.1 itself 60.2); fixed plan best 38 PASS; solo swing 2/15 in 2-5; leave-one-out 1/15 in 2-5
RESULT: critics -> round 1 A 5/4, B 5/5; round 2 C 5.5/4.5, D 5/4 (bar 7) -> cut it or keep it

## Not done / limits
No page, no game screen, no 3D (CLINCH2). The strip-band change the critics want touches v12/view.mjs, outside this task's files.
The PC: every batch waited for the watchdog and RAM under 80% (RAM read 79-87% until about 20:15, then ~60%); at most two node lanes.
Rows (E:/FightCamp/wt_tmp/CLINCH1, ~550 MB) were deleted once tabled, as the brief asks: the tables are docs/clinch1/tables_r1.md and
tables_r2.md; every run can be re-made with the lane scripts in proto/mmaduel/engine/clinch1/ (same seeds).

CLINCH1 DONE
