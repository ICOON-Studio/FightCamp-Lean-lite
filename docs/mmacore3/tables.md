## Release gates side by side (v10 = MMACORE1 literal rows, v11 = MMACORE2 as written, v12 = this run; same seeds and bots)

| gate | v10 | v11 | v12 |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 100.0 | FAIL 99.8 | FAIL 99.9 |
| KO+TKO+SUB 45-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.5 |
| Decision 38-52% | FAIL 84.5 | FAIL 79.2 | FAIL 75.7 |
| Draws <= 2% | FAIL 15.5 | FAIL 19.9 | FAIL 23.8 |
| First-activator decisive share <= 53% | FAIL 65.0 | PASS 51.3 | PASS 50.1 |
| Striker-first v grappler-first 47-53% | FAIL strikers 60.6 | FAIL strikers 58.2 | PASS strikers 47.6 |
| No pairing side > 60% | FAIL Kickboxer v Boxer 82.9 | FAIL Wrestler v BJJ 87.6 | FAIL Wrestler v Boxer 75.0 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer FEINT/FIRST/rec4 45.9; Kickboxer HEAD/BLOCK/rec4 60.1; Wrestler TD/FIRST/rec4 55.3; BJJ TD/FIRST/rec4 26.1 | FAIL Boxer HEAD/FIRST/rec4 40.0; Kickboxer HEAD/FIRST/rec4/READ 57.4; Wrestler TD/FIRST/rec4/READ 63.0; BJJ TD/BIG/rec4 26.5 | FAIL Boxer LEGS/FIRST/rec4/READ 40.6; Kickboxer MAX/FIRST/rec4/READ 46.8; Wrestler TD/FIRST/rec4/READ 62.5; BJJ TD/FIRST/rec4/READ 32.1 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | n/a n/a (no Reads in v1.0) | FAIL 49.6 (premium -0.4) | FAIL 51.9 (premium 1.9) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 56.3 | FAIL 54.9 | FAIL 59.3 |
| Each fighter 45-55% | FAIL Boxer 46.0, Kickboxer 64.6, Wrestler 58.2, BJJ 31.2 | FAIL Boxer 45.0, Kickboxer 63.2, Wrestler 66.2, BJJ 25.5 | FAIL Boxer 43.9, Kickboxer 53.6, Wrestler 64.9, BJJ 37.6 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler | FAIL Wrestler |
| Finish rate 25-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.5 |
| Most finishes in rounds 2-3 | PASS 100.0% of finishes | PASS 97.5% of finishes | PASS 99.4% of finishes |
| First activator 47-53% (score) | FAIL 62.6 | PASS 51.0 | PASS 50.1 |

Release gates passed: v10 0/9, v11 1/10, v12 2/10

RESULT_RELEASE 2/10

### Fighters v12 (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 43.9 | (50) | 38.4 | 24.9 | 62.4 |
| Kickboxer | 53.6 | 61.6 | (50) | 35.3 | 67.6 |
| Wrestler | 64.9 | 75.0 | 64.7 | (50) | 69.7 |
| BJJ | 37.6 | 37.6 | 32.4 | 30.3 | (50) |

### Finishes and rounds

| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| v10 | 0.0 | 0.0 | 0.0 | 84.5 | 15.5 | 0.0 | 100.0 | 0.0 / 100.0 / 0.0 | 65.0 / 62.6 |
| v11 | 0.4 | 0.5 | 0.0 | 79.2 | 19.9 | 0.9 | 99.8 | 2.5 / 21.0 / 76.5 | 51.3 / 51.0 |
| v12 | 0.5 | 0.0 | 0.0 | 75.7 | 23.8 | 0.5 | 99.9 | 0.6 / 14.9 / 84.5 | 50.1 / 50.1 |

### Read premium, oracle ceiling and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)

| row (first bot's score) | v10 | v11 | v12 |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | - | 49.6 | 51.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | - | 50.2 | 53.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | - | 51.8 | 53.9 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | - | 57.6 | 66.8 |
| LOOKAHEAD v GREEDY | 56.3 | 54.9 | 59.3 |
| GREEDY v RANDOM | 61.3 | 61.5 | 62.7 |
| LOOKAHEAD v RANDOM | 66.6 | 66.6 | 72.4 |
| LOOKAHEAD v ATTACK_NODEF | - | 60.7 | 72.7 |
| LOOKAHEAD v DEFEND | - | 92.9 | 93.8 |

### Activations by class (patch 1.2), v12 LOOKAHEAD v LOOKAHEAD

| class | share |
|---|---:|
| forced_idle | 0.0 |
| voluntary_pass | 15.3 |
| no_attack | 30.2 |
| chose_no_attack | 1.5 |
| attack | 52.9 |
| (plan of basic actions only) | 29.2 |

### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)

| measure | v11 | v12 |
|---|---:|---:|
| activations with no card committed | 54.7 | 15.3 |
| cards resolved / bout | 16.2 | 33.8 |
| cards that fizzled / bout | 0.27 | 1.80 |
| feints answered (baited) / bout | 0.03 | 0.11 |
| reactions / bout | 2.53 | 10.67 |
| Reads spent / bout | 1.22 | 1.31 |
| reactions after a Read of that card / bout | 0.55 | 0.78 |
| reaction result FULL / PARTIAL / FAIL | 54.9 / 18.4 / 26.8 | 42.4 / 19.3 / 38.3 |
| reactions that did not fit the card (auto FAIL) | 3.6 | 0.3 |
| knockdowns / bout | 0.40 | 0.19 |
| follow-downs / bout | 0.000 | 0.001 |
| takedowns / bout | 1.12 | 1.02 |
| referee stand-ups / bout | 1.00 | 0.46 |
| activations that start on the mat | 21.9 | 21.5 |
| bouts reaching submission progress 1 / 2 / 3 | 13.9 / 4.3 / 0.3 | 22.5 / 5.6 / 0.7 |
| momentum at the final bell (avg) | 0.18 | 0.08 |
| fighters reaching GASSED (fatigue 3) | 0.0 | 0.1 |
| Basic Cover share of reactions | - | 82.0 |
| enemy attacks met with the token and a fitting answer (any / own card) | - | 95.2 / 31.9 |
| meaningful ground progress events / bout | - | 1.40 |
| sweeps / bout | - | 0.14 |
| submission attempts / bout | - | 0.51 |
| stand-ups by the bottom man / bout | - | 0.75 |
| momentum spent / bout | - | 0.06 |
| activations starting at CAGE_PRESSURE 3 | - | 0.0 |
| cage pressure events / bout | - | 0.85 |
| Pivot Outs / bout | - | 0.24 |
| LIMPING set / bout | - | 0.01 |
| edge repeats (not scored) / bout | - | 0.01 |
| Stand Away / bout | - | 0.14 |

### What the reactions were spent on (v12, top 14)

basic_cover v ground_strike_basic 21.2; basic_cover v jab 9.7; basic_cover v teep 6.8; basic_cover v cross 6.3; basic_cover v roundhouse 5.5; basic_cover v body_jab 4.6; basic_cover v pull_guard 4.4; basic_cover v single_leg 4.4; basic_cover v low_kick 3.4; basic_cover v hook 3.1; basic_cover v double_leg 2.7; basic_cover v spinning_back_kick 2.5; basic_cover v clinch_entry 2.0; high_guard v jab 1.9

### Cards played (share of the fighter's resolved cards, basics included) and damage dealt per bout by zone (head / body / legs), v12

- Boxer: close_distance 19.4, step_back 12.9, body_jab 7.8, jab 7.6, cross 7.6, hook 7.5, technical_standup_basic 6.0, hip_escape_basic 4.1; 18.0 cards a bout; damage 6.5 / 3.4 / 0.0
- Kickboxer: step_back 34.4, roundhouse 8.3, teep 8.1, low_kick 8.0, technical_standup_basic 4.9, hip_escape_basic 4.4, recover_breath 4.2, jab 4.1; 17.9 cards a bout; damage 5.1 / 3.6 / 2.2
- Wrestler: ground_strike_basic 20.1, step_back 18.1, single_leg 8.2, double_leg 7.9, close_distance 7.4, recover_breath 4.2, cross 4.0, jab 4.0; 16.3 cards a bout; damage 4.0 / 0.2 / 0.0
- BJJ: close_distance 31.5, pull_guard 9.0, ground_strike_basic 7.3, hip_escape_basic 4.5, recover_breath 4.5, cross 4.4, single_leg 4.3, jab 4.3; 15.5 cards a bout; damage 1.2 / 0.2 / 0.0

### Best fixed plans v12 (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)

```
LOOKAHEAD               Boxer 44.5  Kickboxer 57.1  Wrestler 63.6  BJJ 40.0  max 63.6
TD/FIRST/rec4/READ      Boxer 36.8  Kickboxer 45.3  Wrestler 62.5  BJJ 32.1  max 62.5
GREEDY                  Boxer 38.4  Kickboxer 46.6  Wrestler 60.4  BJJ 21.0  max 60.4
SUB/FIRST/rec4/READ     Boxer 37.3  Kickboxer 45.8  Wrestler 59.6  BJJ 30.3  max 59.6
TD/FIRST/rec4           Boxer 32.4  Kickboxer 40.6  Wrestler 58.9  BJJ 28.5  max 58.9
SUB/FIRST/rec4          Boxer 37.5  Kickboxer 41.6  Wrestler 55.8  BJJ 31.1  max 55.8
CLINCH/FIRST/rec4/READ  Boxer 34.3  Kickboxer 17.6  Wrestler 53.8  BJJ 16.4  max 53.8
TD/BIG/rec4/READ        Boxer 33.0  Kickboxer 34.5  Wrestler 53.1  BJJ 20.5  max 53.1
SUB/BIG/rec4/READ       Boxer 30.0  Kickboxer 35.8  Wrestler 52.0  BJJ 25.3  max 52.0
HEAD/FIRST/rec4         Boxer 33.8  Kickboxer 40.4  Wrestler 50.1  BJJ 17.3  max 50.1
TD/BIG/rec4             Boxer 27.0  Kickboxer 35.5  Wrestler 49.6  BJJ 22.1  max 49.6
MAX/FIRST/rec4/READ     Boxer 38.8  Kickboxer 46.8  Wrestler 48.3  BJJ 17.6  max 48.3
HEAD/FIRST/rec4/READ    Boxer 33.5  Kickboxer 46.6  Wrestler 48.1  BJJ 16.9  max 48.1
SETUP/FIRST/rec4/READ   Boxer 38.9  Kickboxer 43.5  Wrestler 47.8  BJJ 19.4  max 47.8
SUB/BIG/rec4            Boxer 24.5  Kickboxer 36.3  Wrestler 46.4  BJJ 25.5  max 46.4
LEGS/FIRST/rec4/READ    Boxer 40.6  Kickboxer 40.4  Wrestler 21.8  BJJ 15.3  max 40.6
```

Best plan minus LOOKAHEAD with the same deck: Boxer -3.9, Kickboxer -10.4, Wrestler -1.1, BJJ -7.9

Grid averages (85 plans): Read-using 26.8 v Read-ignoring 24.8; reaction rules FIRST 31.6, BIG 25.0, BLOCK 23.0, NEVER 21.4

### The four policies of patch 9 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; action quality of the policy's seat)

| policy | score v LOOKAHEAD | card legal at commit | pass / no attack legal / chose no attack / attack | reaction chances a bout (fit) | reactions a bout (Basic Cover) | Reads | ground progress / sweeps a bout | sub attempts / KDs a bout | AP used of 3 / fizzled AP a bout | stamina at start / momentum spent a bout |
|---|---:|---:|---|---|---|---:|---|---|---|---|
| HEAD/NEVER/rec4 | 24.8 | 70.9 | 2.9 / 35.9 / 15.0 / 46.0 | 7.8 (95.2) | 0.00 (0.00) | 0.00 | 0.52 / 0.00 | 0.00 / 0.08 | 2.14 / 1.63 | 7.5 / 0.02 |
| GREEDY | 40.8 | 48.4 | 18.6 / 28.7 / 0.2 / 52.4 | 5.9 (94.2) | 5.88 (3.50) | 0.00 | 0.63 / 0.00 | 0.00 / 0.11 | 1.73 / 1.31 | 7.8 / 0.05 |
| REACTIVE | 44.8 | 48.4 | 18.3 / 28.6 / 0.3 / 52.7 | 6.7 (94.7) | 4.95 (4.08) | 0.00 | 0.67 / 0.00 | 0.00 / 0.09 | 1.74 / 1.27 | 7.8 / 0.05 |
| LOOKAHEAD | 52.1 | 69.6 | 15.4 / 30.7 / 1.6 / 52.4 | 7.1 (95.0) | 5.34 (4.36) | 0.64 | 0.69 / 0.07 | 0.23 / 0.09 | 1.65 / 0.96 | 7.8 / 0.04 |

### Arms on v12 (pairs n=500 x 16, LOOKAHEAD v LOOKAHEAD; Read rows n=50 x 16) beside v10 / v11 / v12

| ruleset / arm | Boxer / Kickboxer / Wrestler / BJJ | finish (KO / TKO / SUB) | round 3 | decision | draws | first-act. decisive | strikers v grapplers | max side | Read premium | oracle v NOREAD | L v GREEDY | gates of 9 |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| v10 | 46.0 / 64.6 / 58.2 / 31.2 | 0.0 (0.0 / 0.0 / 0.0) | 100.0 | 84.5 | 15.5 | 65.0 | 60.6 | Kickboxer v Boxer 82.9 | - | - | 56.3 | 0 |
| v11 | 45.0 / 63.2 / 66.2 / 25.5 | 0.9 (0.4 / 0.5 / 0.0) | 99.8 | 79.2 | 19.9 | 51.3 | 58.2 | Wrestler v BJJ 87.6 | -0.4 | 50.2 | 54.9 | 1 |
| v12 (as written) | 43.9 / 53.6 / 64.9 / 37.6 | 0.5 (0.5 / 0.0 / 0.0) | 99.9 | 75.7 | 23.8 | 50.1 | 47.6 | Wrestler v Boxer 75.0 | 1.9 | 53.9 | 59.3 | 2 |
| v12 + NARROW | 40.3 / 54.9 / 66.0 / 38.7 | 0.8 (0.7 / 0.0 / 0.1) | 99.8 | 75.6 | 23.6 | 50.8 | 45.3 | Wrestler v Boxer 77.3 | 7.4 | 72.3 | 64.7 | 2 |
| v12 + D2HP | 64.2 / 50.4 / 53.8 / 31.6 | 43.0 (32.1 / 10.7 / 0.2) | 82.3 | 45.0 | 12.0 | 51.9 | 64.6 | Boxer v BJJ 81.8 | 1.7 | 52.6 | 65.4 | 3 |
| v12 + SUBFIX | 43.0 / 51.9 / 63.9 / 41.2 | 3.4 (0.6 / 0.0 / 2.8) | 98.7 | 73.3 | 23.4 | 50.2 | 44.9 | Wrestler v Boxer 74.8 | 1.4 | 54.9 | 60.5 | 1 |
| v12 + NARROW_D2HP | 59.0 / 53.9 / 54.3 / 32.8 | 47.2 (36.6 / 10.4 / 0.2) | 79.4 | 41.9 | 11.0 | 51.4 | 62.9 | Boxer v BJJ 77.3 | 10.3 | 72.7 | 69.6 | 6 |
| v12 + NARROW_SUBFIX | 39.2 / 54.5 / 65.1 / 41.2 | 3.2 (0.8 / 0.1 / 2.4) | 98.7 | 74.2 | 22.6 | 50.8 | 43.7 | Wrestler v Boxer 77.8 | 7.6 | 72.3 | 64.8 | 2 |
| v12 + D2HP_SUBFIX | 57.7 / 47.9 / 52.9 / 41.5 | 44.9 (28.8 / 10.2 / 5.8) | 79.5 | 43.6 | 11.6 | 52.1 | 55.6 | Boxer v BJJ 66.6 | 1.7 | 53.3 | 64.8 | 3 |
| v12 + ALL3 | 56.0 / 50.7 / 52.7 / 40.6 | 49.5 (35.0 / 9.5 / 4.9) | 77.1 | 40.5 | 10.1 | 52.3 | 56.7 | Boxer v BJJ 66.3 | 9.1 | 74.1 | 70.9 | 6 |
| v12 + ALL3_NOSTAKE | 57.9 / 50.8 / 50.5 / 40.9 | 45.6 (27.2 / 12.8 / 5.5) | 79.4 | 43.1 | 11.4 | 52.0 | 58.7 | Boxer v BJJ 69.3 | 1.9 | 54.3 | 67.7 | 5 |
| v12 + ALL3_SPEC | 57.8 / 51.3 / 51.7 / 39.3 | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 41.3 | 10.5 | 51.9 | 59.1 | Boxer v BJJ 67.8 | 5.8 | 57.1 | 69.6 | 6 |

(oracle in an arm with a Read payoff = the oracle that also spends its Reads on the slot it answers, arm_oracle_* rows; gates of 9 = the release gates computable without a fixed-plan grid: round 3, finishes, decisions, draws, first activator, strikers v grapplers, max side, Read premium, L v GREEDY)

### Fixed plans on v12 + ALL3 (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

```
MAX/FIRST/rec4/READ     Boxer 69.0  Kickboxer 63.5  Wrestler 56.3  BJJ 24.3  max 69.0
CLINCH/FIRST/rec4/READ  Boxer 66.8  Kickboxer 19.8  Wrestler 50.0  BJJ 23.5  max 66.8
SUB/FIRST/rec4/READ     Boxer 66.0  Kickboxer 46.5  Wrestler 55.3  BJJ 36.8  max 66.0
HEAD/FIRST/rec4/READ    Boxer 65.8  Kickboxer 65.5  Wrestler 59.8  BJJ 24.8  max 65.8
SETUP/FIRST/rec4/READ   Boxer 64.3  Kickboxer 64.5  Wrestler 62.0  BJJ 20.5  max 64.5
LEGS/FIRST/rec4/READ    Boxer 61.0  Kickboxer 35.8  Wrestler 23.8  BJJ 20.3  max 61.0
TD/FIRST/rec4/READ      Boxer 60.5  Kickboxer 44.8  Wrestler 59.8  BJJ 31.0  max 60.5
LOOKAHEAD               Boxer 54.5  Kickboxer 53.3  Wrestler 49.0  BJJ 41.3  max 54.5
TD/BIG/rec4/READ        Boxer 45.8  Kickboxer 27.8  Wrestler 43.0  BJJ 27.0  max 45.8
SUB/BIG/rec4/READ       Boxer 42.3  Kickboxer 28.2  Wrestler 42.3  BJJ 22.3  max 42.3
GREEDY                  Boxer 28.2  Kickboxer 32.3  Wrestler 38.5  BJJ 14.0  max 38.5
TD/FIRST/rec4           Boxer 24.3  Kickboxer 15.8  Wrestler 36.0  BJJ 19.8  max 36.0
HEAD/FIRST/rec4         Boxer 22.5  Kickboxer 20.0  Wrestler 35.0  BJJ 8.0  max 35.0
SUB/FIRST/rec4          Boxer 25.5  Kickboxer 15.8  Wrestler 32.0  BJJ 22.5  max 32.0
SUB/BIG/rec4            Boxer 17.3  Kickboxer 7.5  Wrestler 24.5  BJJ 14.0  max 24.5
TD/BIG/rec4             Boxer 16.3  Kickboxer 11.8  Wrestler 21.5  BJJ 12.8  max 21.5
```

Fixed plan <= 60%: FAIL; best plan minus LOOKAHEAD with the same deck: Boxer 14.5, Kickboxer 12.3, Wrestler 13.0, BJJ -4.5

### Fixed plans on v12 + ALL3_NOSTAKE (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 57.5  Kickboxer 54.0  Wrestler 55.5  BJJ 38.0  max 57.5
MAX/FIRST/rec4/READ     Boxer 40.5  Kickboxer 32.5  Wrestler 38.8  BJJ 8.5  max 40.5
LEGS/FIRST/rec4/READ    Boxer 40.0  Kickboxer 15.8  Wrestler 13.3  BJJ 6.5  max 40.0
TD/FIRST/rec4           Boxer 31.3  Kickboxer 17.8  Wrestler 39.5  BJJ 24.0  max 39.5
GREEDY                  Boxer 39.5  Kickboxer 32.0  Wrestler 39.5  BJJ 11.8  max 39.5
SUB/FIRST/rec4/READ     Boxer 39.0  Kickboxer 24.0  Wrestler 34.5  BJJ 22.0  max 39.0
TD/FIRST/rec4/READ      Boxer 25.5  Kickboxer 18.8  Wrestler 38.8  BJJ 19.0  max 38.8
CLINCH/FIRST/rec4/READ  Boxer 36.8  Kickboxer 7.5  Wrestler 32.5  BJJ 13.0  max 36.8
HEAD/FIRST/rec4         Boxer 36.8  Kickboxer 30.8  Wrestler 29.0  BJJ 11.3  max 36.8
SUB/FIRST/rec4          Boxer 35.8  Kickboxer 22.0  Wrestler 33.8  BJJ 22.8  max 35.8
HEAD/FIRST/rec4/READ    Boxer 34.8  Kickboxer 29.8  Wrestler 35.8  BJJ 14.2  max 35.8
SETUP/FIRST/rec4/READ   Boxer 34.8  Kickboxer 34.5  Wrestler 30.5  BJJ 9.8  max 34.8
TD/BIG/rec4/READ        Boxer 30.3  Kickboxer 17.5  Wrestler 28.7  BJJ 14.5  max 30.3
SUB/BIG/rec4            Boxer 22.3  Kickboxer 13.8  Wrestler 30.3  BJJ 16.5  max 30.3
SUB/BIG/rec4/READ       Boxer 28.7  Kickboxer 15.8  Wrestler 24.8  BJJ 21.3  max 28.7
TD/BIG/rec4             Boxer 27.8  Kickboxer 13.8  Wrestler 27.0  BJJ 13.8  max 27.8
```

Fixed plan <= 60%: PASS; best plan minus LOOKAHEAD with the same deck: Boxer -17.0, Kickboxer -19.5, Wrestler -16.0, BJJ -14.0

### Fixed plans on v12 + ALL3_SPEC (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.0  Kickboxer 54.8  Wrestler 45.8  BJJ 44.0  max 58.0
TD/FIRST/rec4/READ      Boxer 28.2  Kickboxer 29.3  Wrestler 44.3  BJJ 21.8  max 44.3
GREEDY                  Boxer 30.8  Kickboxer 33.3  Wrestler 43.0  BJJ 15.5  max 43.0
SUB/FIRST/rec4/READ     Boxer 34.3  Kickboxer 24.3  Wrestler 40.0  BJJ 22.5  max 40.0
HEAD/FIRST/rec4/READ    Boxer 39.5  Kickboxer 37.3  Wrestler 36.8  BJJ 9.3  max 39.5
SUB/FIRST/rec4          Boxer 25.5  Kickboxer 19.8  Wrestler 38.0  BJJ 19.8  max 38.0
TD/FIRST/rec4           Boxer 22.5  Kickboxer 11.5  Wrestler 37.5  BJJ 23.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 34.5  Kickboxer 35.8  Wrestler 32.0  BJJ 11.3  max 35.8
MAX/FIRST/rec4/READ     Boxer 33.0  Kickboxer 35.3  Wrestler 33.0  BJJ 11.3  max 35.3
CLINCH/FIRST/rec4/READ  Boxer 33.8  Kickboxer 8.8  Wrestler 31.0  BJJ 11.3  max 33.8
SUB/BIG/rec4/READ       Boxer 23.3  Kickboxer 16.0  Wrestler 33.5  BJJ 15.3  max 33.5
TD/BIG/rec4/READ        Boxer 21.3  Kickboxer 19.3  Wrestler 32.8  BJJ 13.3  max 32.8
LEGS/FIRST/rec4/READ    Boxer 32.3  Kickboxer 25.0  Wrestler 11.8  BJJ 9.8  max 32.3
HEAD/FIRST/rec4         Boxer 29.0  Kickboxer 25.3  Wrestler 30.8  BJJ 7.8  max 30.8
TD/BIG/rec4             Boxer 16.5  Kickboxer 12.0  Wrestler 28.0  BJJ 9.5  max 28.0
SUB/BIG/rec4            Boxer 12.8  Kickboxer 11.0  Wrestler 22.5  BJJ 11.0  max 22.5
```

Fixed plan <= 60%: PASS; best plan minus LOOKAHEAD with the same deck: Boxer -18.5, Kickboxer -17.5, Wrestler -1.5, BJJ -21.0
