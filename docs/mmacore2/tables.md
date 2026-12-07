## Gates side by side (v10 = MMACORE1 literal rows; v11 = as written; v11x = v11 + content repairs)

| gate | v10 | v11 | v11x |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 100.0 | FAIL 99.8 | FAIL 99.8 |
| KO+TKO+SUB 45-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.8 |
| Decision 38-52% | FAIL 84.5 | FAIL 79.2 | FAIL 78.8 |
| Draws <= 2% | FAIL 15.5 | FAIL 19.9 | FAIL 20.4 |
| First-activator decisive share <= 53% | FAIL 65.0 | PASS 51.3 | PASS 50.4 |
| Striker-first v grappler-first 47-53% | FAIL strikers 60.6 | FAIL strikers 58.2 | FAIL strikers 60.1 |
| No pairing side > 60% | FAIL Kickboxer v Boxer 82.9 | FAIL Wrestler v BJJ 87.6 | FAIL Kickboxer v BJJ 90.9 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer FEINT/FIRST/rec4 45.9; Kickboxer HEAD/BLOCK/rec4 60.1; Wrestler TD/FIRST/rec4 55.3; BJJ TD/FIRST/rec4 26.1 | FAIL Boxer HEAD/FIRST/rec4 40.0; Kickboxer HEAD/FIRST/rec4/READ 57.4; Wrestler TD/FIRST/rec4/READ 63.0; BJJ TD/BIG/rec4 26.5 | FAIL Boxer SETUP/FIRST/rec4 36.5; Kickboxer LEGS/FIRST/rec4 57.5; Wrestler TD/FIRST/rec4/READ 64.0; BJJ TD/BIG/rec4 23.8 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | n/a n/a (no Reads in v1.0) | FAIL 49.6 (premium -0.4) | FAIL 50.8 (premium 0.8) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 56.3 | FAIL 54.9 | FAIL 55.8 |
| Each fighter 45-55% | FAIL Boxer 46.0, Kickboxer 64.6, Wrestler 58.2, BJJ 31.2 | FAIL Boxer 45.0, Kickboxer 63.2, Wrestler 66.2, BJJ 25.5 | FAIL Boxer 42.7, Kickboxer 67.4, Wrestler 65.0, BJJ 24.9 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler | FAIL Kickboxer |
| Finish rate 25-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.8 |
| Most finishes in rounds 2-3 | PASS 100.0% of finishes | PASS 97.5% of finishes | PASS 94.6% of finishes |
| First activator 47-53% (score) | FAIL 62.6 | PASS 51.0 | PASS 50.3 |

Release gates passed (section 20 + Read premium + skill premium): v10 0/9, v11 1/10, v11x 1/10

### Fighters v11 (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 45.0 | (50) | 21.6 | 32.2 | 76.2 |
| Kickboxer | 63.2 | 78.4 | (50) | 40.5 | 84.0 |
| Wrestler | 66.2 | 67.8 | 59.5 | (50) | 87.6 |
| BJJ | 25.5 | 23.8 | 16.0 | 12.4 | (50) |

### Fighters v11x (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 42.7 | (50) | 22.4 | 24.8 | 73.5 |
| Kickboxer | 67.4 | 77.6 | (50) | 51.2 | 90.9 |
| Wrestler | 65.0 | 75.2 | 48.8 | (50) | 86.2 |
| BJJ | 24.9 | 26.5 | 9.1 | 13.8 | (50) |

### Finishes and rounds

| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| v10 | 0.0 | 0.0 | 0.0 | 84.5 | 15.5 | 0.0 | 100.0 | 0.0 / 100.0 / 0.0 | 65.0 / 62.6 |
| v11 | 0.4 | 0.5 | 0.0 | 79.2 | 19.9 | 0.9 | 99.8 | 2.5 / 21.0 / 76.5 | 51.3 / 51.0 |
| v11x | 0.5 | 0.3 | 0.0 | 78.8 | 20.4 | 0.8 | 99.8 | 5.4 / 22.2 / 72.4 | 50.4 / 50.3 |

### Read premium and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)

| row (first bot's score) | v10 | v11 | v11x |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | - | 49.6 | 50.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | - | 50.2 | 50.0 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | - | 51.8 | - |
| LOOKAHEAD v LOOKAHEAD_NOREACT | - | 57.6 | 55.5 |
| LOOKAHEAD v GREEDY | 56.3 | 54.9 | 55.8 |
| GREEDY v RANDOM | 61.3 | 61.5 | 60.3 |
| LOOKAHEAD v RANDOM | 66.6 | 66.6 | 65.9 |
| LOOKAHEAD v ATTACK_NODEF | - | 60.7 | 59.8 |
| LOOKAHEAD v DEFEND | - | 92.9 | 93.4 |

### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)

| measure | v11 | v11x |
|---|---:|---:|
| activations with no card committed | 54.7 | 50.8 |
| cards resolved / bout | 16.2 | 17.3 |
| cards that fizzled / bout | 0.27 | 0.36 |
| feint share of cards | 5.0 | 4.7 |
| feints answered (baited) / bout | 0.03 | 0.04 |
| momentum at the final bell (avg, max 3) | 0.18 | 0.11 |
| reactions / bout | 2.53 | 2.54 |
| Reads spent / bout | 1.22 | 1.27 |
| reactions after a Read of that card / bout | 0.55 | 0.60 |
| reaction result FULL / PARTIAL / FAIL | 54.9 / 18.4 / 26.8 | 53.1 / 18.3 / 28.6 |
| blind reactions that did not fit the card (auto FAIL) | 3.6 | 4.7 |
| knockdowns / bout | 0.40 | 0.49 |
| follow-downs / bout | 0.000 | 0.000 |
| knockdown retreats (downed man rose at the end of his turn) / bout | 0.33 | 0.35 |
| takedowns / bout | 1.12 | 1.13 |
| referee stand-ups / bout | 1.00 | 0.77 |
| activations that start on the mat | 21.9 | 20.2 |
| bouts reaching submission progress 1 / 2 / 3 | 13.9 / 4.3 / 0.3 | 25.1 / 4.4 / 0.0 |
| fighters reaching GASSED (fatigue 3) | 0.0 | 0.0 |
| stamina at round ends R1 / R2 / R3 (avg) | 7.0 / 7.8 / 7.8 | 6.9 / 7.6 / 7.7 |
| crits / bout | 0.49 | 0.50 |
| misses / bout | 2.03 | 2.10 |

### What the reactions were spent on (v11, top 12 of 32000 bouts)

slip v cross 16.6; sprawl v single_leg 15.1; high_guard v jab 9.6; high_guard v cross 8.6; slip v jab 5.8; high_guard v roundhouse 5.7; sprawl v double_leg 5.5; underhook_frame v single_leg 4.9; parry v cross 3.6; slip v hook 3.4; high_guard v hook 2.6; underhook_frame v double_leg 2.3

### Cards played (share of the deck's resolved cards) and damage dealt per bout by zone (head / body / legs), v11

- Boxer: jab 16.3, cross 16.3, body_jab 16.2, hook 11.0, shoulder_feint 8.5, teep 7.6; 9.5 cards a bout; damage 6.8 / 4.8 / 0.0
- Kickboxer: low_kick 16.3, teep 14.2, roundhouse 14.0, shoulder_feint 8.7, cross 8.2, jab 8.1; 9.2 cards a bout; damage 5.5 / 4.9 / 2.9
- Wrestler: single_leg 19.1, double_leg 12.7, cross 9.5, jab 9.3, recover_breath 9.0, clinch_entry 8.7; 8.1 cards a bout; damage 1.9 / 0.4 / 0.0
- BJJ: single_leg 13.5, cross 13.3, jab 12.9, pull_guard 10.1, step_in 8.8, recover_breath 8.3; 5.7 cards a bout; damage 1.0 / 0.4 / 0.0

### Best fixed plans (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)

**v11**

```
LOOKAHEAD               Boxer 45.9  Kickboxer 64.3  Wrestler 69.3  BJJ 25.6  max 69.3
TD/FIRST/rec4/READ      Boxer 37.0  Kickboxer 53.0  Wrestler 63.0  BJJ 24.0  max 63.0
SUB/BIG/rec4/READ       Boxer 37.1  Kickboxer 51.1  Wrestler 61.6  BJJ 23.0  max 61.6
TD/BIG/rec4             Boxer 38.5  Kickboxer 48.9  Wrestler 60.5  BJJ 26.5  max 60.5
SUB/FIRST/rec4/READ     Boxer 38.1  Kickboxer 54.6  Wrestler 60.4  BJJ 24.4  max 60.4
SUB/BIG/rec4            Boxer 36.1  Kickboxer 49.0  Wrestler 59.5  BJJ 20.5  max 59.5
TD/BIG/rec4/READ        Boxer 35.6  Kickboxer 49.3  Wrestler 58.6  BJJ 21.9  max 58.6
CLINCH/BIG/rec4/READ    Boxer 30.8  Kickboxer 19.8  Wrestler 58.0  BJJ 13.1  max 58.0
TD/BLOCK/rec4           Boxer 28.7  Kickboxer 48.1  Wrestler 57.9  BJJ 20.6  max 57.9
TD/FIRST/rec4           Boxer 39.1  Kickboxer 54.1  Wrestler 57.8  BJJ 24.1  max 57.8
HEAD/FIRST/rec4/READ    Boxer 35.5  Kickboxer 57.4  Wrestler 13.5  BJJ 8.4  max 57.4
HEAD/FIRST/rec4         Boxer 40.0  Kickboxer 57.4  Wrestler 13.6  BJJ 7.2  max 57.4
GREEDY                  Boxer 42.0  Kickboxer 56.0  Wrestler 57.0  BJJ 19.6  max 57.0
TD/BLOCK/rec6           Boxer 30.6  Kickboxer 47.3  Wrestler 55.9  BJJ 20.9  max 55.9
FEINT/FIRST/rec4/READ   Boxer 35.8  Kickboxer 54.6  Wrestler 15.1  BJJ 6.6  max 54.6
COMBO/FIRST/rec4/READ   Boxer 39.8  Kickboxer 27.9  Wrestler 15.8  BJJ 7.2  max 39.8
```

Best plan minus LOOKAHEAD with the same deck: Boxer -5.9, Kickboxer -6.9, Wrestler -6.3, BJJ 0.9

**v11x**

```
LOOKAHEAD               Boxer 42.3  Kickboxer 67.4  Wrestler 66.0  BJJ 25.1  max 67.4
TD/FIRST/rec4/READ      Boxer 33.9  Kickboxer 56.3  Wrestler 64.0  BJJ 21.6  max 64.0
SUB/FIRST/rec4/READ     Boxer 33.8  Kickboxer 56.4  Wrestler 63.0  BJJ 23.0  max 63.0
GREEDY                  Boxer 39.1  Kickboxer 58.4  Wrestler 61.9  BJJ 21.8  max 61.9
CLINCH/FIRST/rec4/READ  Boxer 33.5  Kickboxer 23.4  Wrestler 59.9  BJJ 8.9  max 59.9
TD/BLOCK/rec4/READ      Boxer 33.4  Kickboxer 54.0  Wrestler 59.9  BJJ 18.8  max 59.9
LEGS/FIRST/rec4         Boxer 34.0  Kickboxer 57.5  Wrestler 14.1  BJJ 8.9  max 57.5
SETUP/FIRST/rec4        Boxer 36.5  Kickboxer 57.3  Wrestler 12.9  BJJ 9.5  max 57.3
TD/BLOCK/rec4           Boxer 26.5  Kickboxer 51.5  Wrestler 57.3  BJJ 22.0  max 57.3
FEINT/BIG/rec4          Boxer 36.3  Kickboxer 57.1  Wrestler 14.5  BJJ 7.1  max 57.1
SUB/BLOCK/rec4          Boxer 30.9  Kickboxer 53.5  Wrestler 56.5  BJJ 18.1  max 56.5
SUB/BLOCK/rec4/READ     Boxer 28.4  Kickboxer 52.4  Wrestler 56.0  BJJ 16.9  max 56.0
TD/BIG/rec4             Boxer 32.9  Kickboxer 52.4  Wrestler 56.0  BJJ 23.8  max 56.0
MAX/BIG/rec4/READ       Boxer 34.4  Kickboxer 55.4  Wrestler 12.6  BJJ 7.5  max 55.4
CLINCH/NEVER/rec4       Boxer 27.1  Kickboxer 20.1  Wrestler 55.1  BJJ 8.1  max 55.1
LEGS/FIRST/rec4/READ    Boxer 35.3  Kickboxer 55.0  Wrestler 15.4  BJJ 8.0  max 55.0
HEAD/BLOCK/rec4/READ    Boxer 33.1  Kickboxer 54.4  Wrestler 12.9  BJJ 7.9  max 54.4
LEGS/BIG/rec4           Boxer 32.3  Kickboxer 53.4  Wrestler 13.8  BJJ 9.1  max 53.4
```

Best plan minus LOOKAHEAD with the same deck: Boxer -5.8, Kickboxer -9.9, Wrestler -2.0, BJJ -1.4

### Arms (pairs n=500 x 16 pairings, LOOKAHEAD v LOOKAHEAD; one change each)

| ruleset | arm | Boxer | Kickboxer | Wrestler | BJJ | spread | finish | draws | first-activator decisive | strikers v grapplers | max pairing side |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| v11 | BASE (seed set 1) | 44.5 | 63.6 | 66.4 | 25.4 | 41.0 | 0.9 | 19.9 | 51.3 | 58.2 | Wrestler v BJJ 87.4 |
| v11 | PAIR | 45.1 | 62.3 | 67.0 | 25.6 | 41.4 | 0.9 | 20.4 | 50.7 | 57.5 | Wrestler v BJJ 87.8 |
| v11 | EDGES | 44.1 | 62.1 | 67.6 | 26.1 | 41.5 | 0.8 | 20.2 | 52.1 | 56.3 | Wrestler v BJJ 86.7 |
| v11 | COACH | 47.9 | 62.9 | 65.5 | 23.7 | 41.8 | 1.6 | 19.1 | 52.0 | 60.8 | Wrestler v BJJ 88.7 |
| v11 | RARES | 45.3 | 63.2 | 65.4 | 26.0 | 39.4 | 0.9 | 19.9 | 52.6 | 58.5 | Wrestler v BJJ 87.9 |
| v11 | ALL3 | 48.6 | 61.5 | 65.9 | 24.0 | 41.9 | 1.6 | 19.3 | 51.6 | 60.1 | Wrestler v BJJ 87.6 |
| v11x | BASE (seed set 1) | 42.5 | 67.2 | 65.1 | 25.2 | 42.0 | 0.9 | 20.8 | 50.8 | 59.7 | Kickboxer v BJJ 90.3 |
| v11x | PAIR | 44.2 | 67.3 | 64.6 | 23.9 | 43.5 | 0.8 | 20.3 | 49.7 | 61.5 | Kickboxer v BJJ 92.1 |
