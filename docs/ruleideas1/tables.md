### Release gates side by side

| gate | ri_OFF | ri_A | ri_B | ri_C | ri_D | ri_A1 | ri_C1 | ri_A2 | ri_B1 | ri_D1 | ri_B2 | ri_C2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 63.6 | PASS 62.3 | PASS 62.8 | PASS 61.2 | PASS 64.1 | PASS 63.3 | PASS 61.3 | PASS 64.1 | PASS 63.6 | PASS 64.0 | PASS 64.0 | PASS 61.2 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | FAIL 61.7 | PASS 59.4 | FAIL 61.7 | FAIL 60.1 | FAIL 60.7 | FAIL 61.4 | FAIL 60.4 | PASS 59.0 | FAIL 60.3 | PASS 58.6 | FAIL 61.7 |
| Decision 38-52% | PASS 39.8 | PASS 38.3 | PASS 40.6 | PASS 38.3 | PASS 39.8 | PASS 39.3 | PASS 38.6 | PASS 39.6 | PASS 41.0 | PASS 39.6 | PASS 41.4 | PASS 38.3 |
| Draws <= 2% | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 51.9 | PASS 52.7 | PASS 52.0 | PASS 52.1 | PASS 52.4 | PASS 52.5 | PASS 52.4 | FAIL 53.3 | PASS 52.1 | PASS 52.6 | PASS 52.2 | PASS 52.1 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.4 | PASS strikers 50.7 | PASS strikers 50.4 | PASS strikers 48.3 | PASS strikers 48.3 | PASS strikers 48.0 | PASS strikers 48.3 | PASS strikers 47.5 | PASS strikers 48.9 | PASS strikers 48.8 | PASS strikers 48.2 | PASS strikers 48.3 |
| No pairing side > 60% | PASS BJJ v Wrestler 58.2 | FAIL Boxer v Kickboxer 63.7 | PASS Boxer v Kickboxer 59.5 | PASS Wrestler v Kickboxer 57.3 | PASS BJJ v Wrestler 58.5 | FAIL Boxer v Kickboxer 62.5 | PASS Wrestler v Kickboxer 58.0 | FAIL Boxer v Kickboxer 60.8 | PASS Boxer v Kickboxer 58.3 | PASS Wrestler v Kickboxer 56.2 | PASS Wrestler v Kickboxer 57.0 | PASS Wrestler v Kickboxer 57.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 41.0; Kickboxer SETUP/FIRST/rec4/READ 32.0; Wrestler TD/GUARD/rec4 34.0; BJJ SUB/FIRST/rec4/READ 22.0 | PASS Boxer SETUP/FIRST/rec4/READ 36.0; Kickboxer SETUP/FIRST/rec4/READ 38.0; Wrestler TD/GUARD/rec4 32.0; BJJ METER/NEVER/rec4 18.0 | PASS Boxer SETUP/FIRST/rec4/READ 40.0; Kickboxer HEAD/GUARD/rec4/READ 30.0; Wrestler MAX/GUARD/rec4 26.0; BJJ FEINT/FIRST/rec4/READ 9.5 | PASS Boxer SETUP/FIRST/rec4/READ 40.0; Kickboxer HEAD/GUARD/rec4/READ 33.5; Wrestler SUB/FIRST/rec4/READ 30.0; BJJ TD/FIRST/rec4/READ 23.0 | PASS Boxer HEAD/GUARD/rec4/READ 33.0; Kickboxer BODY/GUARD/rec4 32.0; Wrestler TD/COVER/rec4 35.0; BJJ SUB/FIRST/rec4/READ 21.0 | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.9 (premium 10.9) | PASS 58.5 (premium 8.5) | PASS 61.5 (premium 11.5) | PASS 63.0 (premium 13.0) | PASS 61.6 (premium 11.6) | PASS 59.9 (premium 9.9) | PASS 62.9 (premium 12.9) | PASS 59.9 (premium 9.9) | PASS 60.8 (premium 10.8) | PASS 60.3 (premium 10.3) | PASS 60.4 (premium 10.4) | PASS 63.0 (premium 13.0) |
| LOOKAHEAD v GREEDY >= 65% | PASS 79.2 | PASS 79.9 | PASS 78.0 | PASS 78.6 | PASS 78.8 | PASS 80.9 | PASS 78.6 | PASS 80.5 | PASS 79.1 | PASS 78.3 | PASS 79.5 | PASS 78.6 |
| Each fighter 45-55% | PASS Boxer 51.2, Kickboxer 47.3, Wrestler 49.3, BJJ 52.2 | FAIL Boxer 56.5, Kickboxer 44.2, Wrestler 47.8, BJJ 51.5 | PASS Boxer 54.5, Kickboxer 45.9, Wrestler 49.9, BJJ 49.7 | PASS Boxer 51.9, Kickboxer 46.4, Wrestler 48.8, BJJ 52.9 | PASS Boxer 50.7, Kickboxer 47.6, Wrestler 49.5, BJJ 52.1 | FAIL Boxer 53.6, Kickboxer 44.4, Wrestler 49.3, BJJ 52.8 | PASS Boxer 51.6, Kickboxer 46.7, Wrestler 49.1, BJJ 52.5 | FAIL Boxer 52.7, Kickboxer 44.8, Wrestler 49.8, BJJ 52.8 | PASS Boxer 53.2, Kickboxer 45.7, Wrestler 50.2, BJJ 50.9 | PASS Boxer 50.6, Kickboxer 48.2, Wrestler 50.0, BJJ 51.3 | PASS Boxer 51.9, Kickboxer 46.3, Wrestler 51.1, BJJ 50.7 | PASS Boxer 51.9, Kickboxer 46.4, Wrestler 48.8, BJJ 52.9 |
| No fighter beats all three | PASS none | FAIL Boxer | FAIL Boxer | FAIL BJJ | PASS none | FAIL BJJ | FAIL BJJ | FAIL BJJ | FAIL Boxer | PASS none | PASS none | FAIL BJJ |
| Finish rate 25-60% | FAIL 60.2 | FAIL 61.7 | PASS 59.4 | FAIL 61.7 | FAIL 60.1 | FAIL 60.7 | FAIL 61.4 | FAIL 60.4 | PASS 59.0 | FAIL 60.3 | PASS 58.6 | FAIL 61.7 |
| Most finishes in rounds 2-3 | PASS 78.8% of finishes | PASS 79.5% of finishes | PASS 78.4% of finishes | PASS 79.3% of finishes | PASS 78.8% of finishes | PASS 80.3% of finishes | PASS 79.2% of finishes | PASS 80.7% of finishes | PASS 78.2% of finishes | PASS 78.8% of finishes | PASS 78.5% of finishes | PASS 79.3% of finishes |
| First activator 47-53% (score) | PASS 51.9 | PASS 52.7 | PASS 52.0 | PASS 52.1 | PASS 52.4 | PASS 52.5 | PASS 52.4 | FAIL 53.3 | PASS 52.1 | PASS 52.6 | PASS 52.2 | PASS 52.1 |
| oracle v NOREAD >= 65 | PASS 67.3 | FAIL 63.4 | PASS 66.3 | FAIL 64.0 | PASS 66.8 | PASS 65.3 | FAIL 64.9 | PASS 65.1 | PASS 65.0 | PASS 66.3 | PASS 65.4 | FAIL 64.0 |
| Read premium >= 8 | PASS 10.9 | PASS 8.5 | PASS 11.5 | PASS 13.0 | PASS 11.6 | PASS 9.9 | PASS 12.9 | PASS 9.9 | PASS 10.8 | PASS 10.3 | PASS 10.4 | PASS 13.0 |
| release gates passed | 9/10 | 8/10 | 10/10 | 9/10 | 9/10 | 7/9 | 8/9 | 6/9 | 9/9 | 8/9 | 9/9 | 8/9 |
| READCARD1 bar passed | 6/7 | 4/7 | 7/7 | 5/7 | 6/7 | 4/7 | 4/7 | 4/7 | 6/7 | 5/7 | 6/7 | 4/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ri_OFF | ok 10.9 | ok 67.3 | ok 41.0 | ok 51.2 / 47.3 / 49.3 / 52.2 | ok 48.4 | ok 0.0 | X 60.2 | 6/7 | 9/10 | 79.2 | 63.6 | 15.0 | 2.5 | SETUP/FIRST/rec4/READ Boxer 41.0 |
| ri_A | ok 8.5 | X 63.4 | ok 38.0 | X 56.5 / 44.2 / 47.8 / 51.5 | ok 50.7 | ok 0.0 | X 61.7 | 4/7 | 8/10 | 79.9 | 62.3 | 15.0 | 2.5 | SETUP/FIRST/rec4/READ Kickboxer 38.0 |
| ri_B | ok 11.5 | ok 66.3 | ok 40.0 | ok 54.5 / 45.9 / 49.9 / 49.7 | ok 50.4 | ok 0.0 | ok 59.4 | 7/7 | 10/10 | 78.0 | 62.8 | 12.0 | 1.5 | SETUP/FIRST/rec4/READ Boxer 40.0 |
| ri_C | ok 13.0 | X 64.0 | ok 40.0 | ok 51.9 / 46.4 / 48.8 / 52.9 | ok 48.3 | ok 0.0 | X 61.7 | 5/7 | 9/10 | 78.6 | 61.2 | 16.0 | 3.0 | SETUP/FIRST/rec4/READ Boxer 40.0 |
| ri_D | ok 11.6 | ok 66.8 | ok 35.0 | ok 50.7 / 47.6 / 49.5 / 52.1 | ok 48.3 | ok 0.0 | X 60.1 | 6/7 | 9/10 | 78.8 | 64.1 | 14.0 | 2.5 | TD/COVER/rec4 Wrestler 35.0 |
| ri_A1 | ok 9.9 | ok 65.3 | X - | X 53.6 / 44.4 / 49.3 / 52.8 | ok 48.0 | ok 0.0 | X 60.7 | 4/7 | 7/9 | 80.9 | 63.3 | - | - | - |
| ri_C1 | ok 12.9 | X 64.9 | X - | ok 51.6 / 46.7 / 49.1 / 52.5 | ok 48.3 | ok 0.0 | X 61.4 | 4/7 | 8/9 | 78.6 | 61.3 | - | - | - |
| ri_A2 | ok 9.9 | ok 65.1 | X - | X 52.7 / 44.8 / 49.8 / 52.8 | ok 47.5 | ok 0.0 | X 60.4 | 4/7 | 6/9 | 80.5 | 64.1 | - | - | - |
| ri_B1 | ok 10.8 | ok 65.0 | X - | ok 53.2 / 45.7 / 50.2 / 50.9 | ok 48.9 | ok 0.0 | ok 59.0 | 6/7 | 9/9 | 79.1 | 63.6 | - | - | - |
| ri_D1 | ok 10.3 | ok 66.3 | X - | ok 50.6 / 48.2 / 50.0 / 51.3 | ok 48.8 | ok 0.0 | X 60.3 | 5/7 | 8/9 | 78.3 | 64.0 | - | - | - |
| ri_B2 | ok 10.4 | ok 65.4 | X - | ok 51.9 / 46.3 / 51.1 / 50.7 | ok 48.2 | ok 0.0 | ok 58.6 | 6/7 | 9/9 | 79.5 | 64.0 | - | - | - |
| ri_C2 | ok 13.0 | X 64.0 | X - | ok 51.9 / 46.4 / 48.8 / 52.9 | ok 48.3 | ok 0.0 | X 61.7 | 4/7 | 8/9 | 78.6 | 61.2 | - | - | - |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ri_OFF | 9/10 | 51.2 / 47.3 / 49.3 / 52.2 | none | BJJ v Wrestler 58.2 | SETUP/FIRST/rec4/READ Boxer 41.0 | 79.2 | 40.9 |
| ri_A | 8/10 | 56.5 / 44.2 / 47.8 / 51.5 | FAIL Boxer | Boxer v Kickboxer 63.7 | SETUP/FIRST/rec4/READ Kickboxer 38.0 | 79.9 | 40.4 |
| ri_B | 10/10 | 54.5 / 45.9 / 49.9 / 49.7 | FAIL Boxer | Boxer v Kickboxer 59.5 | SETUP/FIRST/rec4/READ Boxer 40.0 | 78.0 | 40.5 |
| ri_C | 9/10 | 51.9 / 46.4 / 48.8 / 52.9 | FAIL BJJ | Wrestler v Kickboxer 57.3 | SETUP/FIRST/rec4/READ Boxer 40.0 | 78.6 | 40.2 |
| ri_D | 9/10 | 50.7 / 47.6 / 49.5 / 52.1 | none | BJJ v Wrestler 58.5 | TD/COVER/rec4 Wrestler 35.0 | 78.8 | 40.9 |
| ri_A1 | 7/9 | 53.6 / 44.4 / 49.3 / 52.8 | FAIL BJJ | Boxer v Kickboxer 62.5 | (screen: no grid) | 80.9 | 40.4 |
| ri_C1 | 8/9 | 51.6 / 46.7 / 49.1 / 52.5 | FAIL BJJ | Wrestler v Kickboxer 58.0 | (screen: no grid) | 78.6 | 40.1 |
| ri_A2 | 6/9 | 52.7 / 44.8 / 49.8 / 52.8 | FAIL BJJ | Boxer v Kickboxer 60.8 | (screen: no grid) | 80.5 | 40.4 |
| ri_B1 | 9/9 | 53.2 / 45.7 / 50.2 / 50.9 | FAIL Boxer | Boxer v Kickboxer 58.3 | (screen: no grid) | 79.1 | 40.4 |
| ri_D1 | 8/9 | 50.6 / 48.2 / 50.0 / 51.3 | none | Wrestler v Kickboxer 56.2 | (screen: no grid) | 78.3 | 40.9 |
| ri_B2 | 9/9 | 51.9 / 46.3 / 51.1 / 50.7 | none | Wrestler v Kickboxer 57.0 | (screen: no grid) | 79.5 | 40.5 |
| ri_C2 | 8/9 | 51.9 / 46.4 / 48.8 / 52.9 | FAIL BJJ | Wrestler v Kickboxer 57.3 | (screen: no grid) | 78.6 | 40.2 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ri_OFF | 10.9 | 4.15 | 3.86 | 16.82 | 0.23 | 97.1 | 44.0 / 3.4 / 12.8 / 39.8 | 60.2 |
| ri_A | 8.5 | 4.00 | 3.80 | 16.88 | 0.00 | 98.9 | 45.7 / 3.6 / 12.4 / 38.3 | 61.7 |
| ri_B | 11.5 | 4.13 | 3.85 | 16.82 | 0.26 | 97.1 | 43.7 / 3.3 / 12.4 / 40.6 | 59.4 |
| ri_C | 13.0 | 4.40 | 4.08 | 16.73 | 0.22 | 97.2 | 45.3 / 2.9 / 13.5 / 38.3 | 61.7 |
| ri_D | 11.6 | 4.18 | 3.88 | 16.91 | 0.24 | 97.1 | 44.0 / 3.3 / 12.9 / 39.8 | 60.1 |
| ri_A1 | 9.9 | 4.05 | 3.85 | 17.02 | 0.00 | 98.9 | 44.4 / 3.5 / 12.8 / 39.3 | 60.7 |
| ri_C1 | 12.9 | 4.40 | 4.08 | 16.73 | 0.22 | 97.1 | 44.7 / 3.1 / 13.5 / 38.6 | 61.4 |
| ri_A2 | 9.9 | 4.07 | 3.87 | 17.10 | 0.00 | 98.9 | 44.2 / 3.6 / 12.7 / 39.6 | 60.4 |
| ri_B1 | 10.8 | 4.15 | 3.87 | 16.87 | 0.27 | 97.0 | 42.8 / 3.4 / 12.9 / 41.0 | 59.0 |
| ri_D1 | 10.3 | 4.13 | 3.84 | 16.94 | 0.23 | 97.0 | 44.0 / 3.3 / 13.1 / 39.6 | 60.3 |
| ri_B2 | 10.4 | 4.18 | 3.90 | 16.92 | 0.27 | 97.0 | 42.6 / 3.4 / 12.6 / 41.4 | 58.6 |
| ri_C2 | 13.0 | 4.40 | 4.08 | 16.73 | 0.22 | 97.2 | 45.3 / 2.9 / 13.5 / 38.3 | 61.7 |

### A kept counters (ri_A2, 4800 LOOKAHEAD v LOOKAHEAD bouts; today = ri_A0, the same cards in the decks, key off)

| card (owner) | today: fires a bout where it is in the deck | kept: fires a bout | bar 0.3-1.5 | played a bout today / kept | bouts it was played, kept |
|---|---:|---:|---|---:|---:|
| Pressure Wave (Boxer) | 0.02 | 0.28 | FAIL | 0.29 / 0.72 | 70.9% |
| Rib Tax (Boxer) | 0.04 | 0.42 | PASS | 0.28 / 0.46 | 45.5% |
| Chop Down (Kickboxer) | 0.00 | 0.43 | PASS | 0.20 / 0.81 | 79.1% |
| Read the Tape (Kickboxer) | 0.01 | 1.12 | PASS | 0.22 / 0.70 | 67.8% |

| owner | OFF (no cards) | today (cards, key off) | kept | kept - today | bar: gains no more than 3 |
|---|---:|---:|---:|---:|---|
| Boxer | 51.2 | 50.7 | 52.7 | 2.00 | PASS |
| Kickboxer | 47.3 | 47.4 | 44.8 | -2.58 | PASS |

### B pair returns (solo swing: the owner v the three others, the same seeds with and without his pair card, 600 bouts an owner)

| owner | pair card | without | with | swing (points) | bar +1 to +4 | returns a bout (where played) | returns that brought a card back | ... played again in his next turn | bar >= 40% |
|---|---|---:|---:|---:|---|---:|---:|---:|---|
| boxer | One-Two (Jab + Cross) | 53.3 | 56.8 | 3.50 | PASS | 1.01 (13.2% of bouts) | 61 | 73.8% | PASS |

### C the corner at the bell (ri_C2)

| pick | taken by the state bot | bar: no pick above 70% | the best pick (played out to the bell, 0 bells x 3 picks x k) | bar >= 15% |
|---|---:|---|---:|---|
| WATER | 4.8% | PASS | 0.0% | FAIL |
| ADVICE | 30.2% | PASS | 0.0% | FAIL |
| PLAN | 65.0% | PASS | 0.0% | FAIL |

By fighter (WATER / ADVICE / PLAN): Boxer 9.0 / 38.5 / 52.5; Kickboxer 10.2 / 43.9 / 45.9; Wrestler 1.4 / 25.3 / 73.3; BJJ 1.3 / 18.8 / 79.9. The state bot took a best pick at -% of the played-out bells.

| head to head (800 bouts each, seats alternate) | strong side wins | bar |
|---|---:|---|
| always ADVICE v always WATER | -% | FAIL (no more than +4) |
| always GAME PLAN v always WATER | -% | - |
| always ADVICE v always GAME PLAN | -% | - |
| state pick v always ADVICE | -% | - |
| Read premium (LOOKAHEAD v NOREAD) | 13.00 | PASS (under 20) |

### D Seen it (ri_D1)

| bar | number | |
|---|---:|---|
| thinking premium: LOOKAHEAD v the same bot blind to Seen it (1600 bouts) | -0.59 | FAIL (+2 or more) |
| the Boxer overall | 50.6% (OFF 51.2, -0.58) | PASS (45-55, loses no more than 3) |
| plays of a card that had landed unanswered on him earlier that round: before (OFF) | 1.0% (0.48 a bout) | - |
| ... after (Seen it) | 1.0% (0.47 a bout) | - |
| cards shown face up by Seen it, a bout | 1.55 | - |

RESULT: ri_OFF -> gates 9/10, bar 6/7, finishes 60.2%, Read premium 10.9, fighters Boxer 51.2 / Kickboxer 47.3 / Wrestler 49.3 / BJJ 52.2, beats all three none
RESULT: ri_A -> gates 8/10, bar 4/7, finishes 61.7%, Read premium 8.5, fighters Boxer 56.5 / Kickboxer 44.2 / Wrestler 47.8 / BJJ 51.5, beats all three Boxer
RESULT: ri_B -> gates 10/10, bar 7/7, finishes 59.4%, Read premium 11.5, fighters Boxer 54.5 / Kickboxer 45.9 / Wrestler 49.9 / BJJ 49.7, beats all three Boxer
RESULT: ri_C -> gates 9/10, bar 5/7, finishes 61.7%, Read premium 13.0, fighters Boxer 51.9 / Kickboxer 46.4 / Wrestler 48.8 / BJJ 52.9, beats all three BJJ
RESULT: ri_D -> gates 9/10, bar 6/7, finishes 60.1%, Read premium 11.6, fighters Boxer 50.7 / Kickboxer 47.6 / Wrestler 49.5 / BJJ 52.1, beats all three none
RESULT: ri_A1 -> gates 7/9, bar 4/7, finishes 60.7%, Read premium 9.9, fighters Boxer 53.6 / Kickboxer 44.4 / Wrestler 49.3 / BJJ 52.8, beats all three BJJ
RESULT: ri_C1 -> gates 8/9, bar 4/7, finishes 61.4%, Read premium 12.9, fighters Boxer 51.6 / Kickboxer 46.7 / Wrestler 49.1 / BJJ 52.5, beats all three BJJ
RESULT: ri_A2 -> gates 6/9, bar 4/7, finishes 60.4%, Read premium 9.9, fighters Boxer 52.7 / Kickboxer 44.8 / Wrestler 49.8 / BJJ 52.8, beats all three BJJ
RESULT: ri_B1 -> gates 9/9, bar 6/7, finishes 59.0%, Read premium 10.8, fighters Boxer 53.2 / Kickboxer 45.7 / Wrestler 50.2 / BJJ 50.9, beats all three Boxer
RESULT: ri_D1 -> gates 8/9, bar 5/7, finishes 60.3%, Read premium 10.3, fighters Boxer 50.6 / Kickboxer 48.2 / Wrestler 50.0 / BJJ 51.3, beats all three none
RESULT: ri_B2 -> gates 9/9, bar 6/7, finishes 58.6%, Read premium 10.4, fighters Boxer 51.9 / Kickboxer 46.3 / Wrestler 51.1 / BJJ 50.7, beats all three none
RESULT: ri_C2 -> gates 8/9, bar 4/7, finishes 61.7%, Read premium 13.0, fighters Boxer 51.9 / Kickboxer 46.4 / Wrestler 48.8 / BJJ 52.9, beats all three BJJ
RESULT: A ri_A2 Pressure Wave -> fires 0.28 a bout (today 0.02) FAIL
RESULT: A ri_A2 Rib Tax -> fires 0.42 a bout (today 0.04) PASS
RESULT: A ri_A2 Chop Down -> fires 0.43 a bout (today 0.00) PASS
RESULT: A ri_A2 Read the Tape -> fires 1.12 a bout (today 0.01) PASS
RESULT: A ri_A2 Boxer gains 2.00 points (kept v today) PASS
RESULT: A ri_A2 Kickboxer gains -2.58 points (kept v today) PASS
RESULT: B boxer One-Two (Jab + Cross) -> swing 3.50 points PASS, played again next turn 73.8% PASS
RESULT: C WATER -> taken 4.8% PASS, best 0.0% FAIL
RESULT: C ADVICE -> taken 30.2% PASS, best 0.0% FAIL
RESULT: C PLAN -> taken 65.0% PASS, best 0.0% FAIL
RESULT: C always-ADVICE v always-WATER -% FAIL, Read premium 13.00 PASS
RESULT: D thinking premium -0.59 FAIL, Boxer 50.6% (-0.58) PASS, repeats 1.0% -> 1.0%, shown 1.55 a bout
