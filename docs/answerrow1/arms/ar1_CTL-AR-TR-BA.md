### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR-TR-BA | 0.00 | 8.65 | 6.07 | 6.05 (0.98) | 26.1 / 61.5 / 12.4 | 12 | 0.00 (+0.00) | 0.00 | 2.03 / 0.00 / 0.05 / 0.00 | 13.70 | 3.23 (25.2) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR-TR-BA | 2.84 / 0.00 / 1.07 / 0.00 | 3.22 / 0.00 / 3.77 / 0.00 | 2.56 / 0.00 / 4.21 / 0.00 | 3.48 / 0.00 / 3.08 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR-BA | 61.5 | 48.6 | 3.8 | 0.0 | 9.0 | 38.4 | 0.1 | 37.4 | 18.4 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR-TR-BA | 1.3 / 17.2 (3769) | 0.9 / 7.4 (25241) | 0.4 / 3.6 (20088) | 0.4 / 14.2 (1132) | 6.2 / 1.6 (16723) | 0.7 / 16.4 (19452) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR-BA | 0.7 | 8.1 | 1.1 | 1.4 | 17.9 | 70.8 | **1.8** | 3.2 | 8.7 | 87135 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR-BA | 1.4 / 13.6 | 0.8 / 15.0 | 1.2 / 5.5 | 3.4 / 3.4 | 9.08 | 3.61 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR-TR-BA | 7/10 | 40.1 / 47.2 / 54.9 / 57.7 | FAIL BJJ | BJJ v Boxer 71.5 | SETUP/FIRST/rec4/READ Wrestler 55.0 | 84.3 | 29.2 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR-TR-BA | 20.9 | 5.74 | 5.39 | 16.94 | 0.12 | 98.2 | 48.6 / 3.8 / 9.0 / 38.4 | 61.5 |

### Release gates side by side

| gate | ar1_CTL-AR-TR-BA |
|---|---|
| Round 3 reached 60-80% | PASS 65.4 |
| KO+TKO+SUB 45-60% | FAIL 61.5 |
| Decision 38-52% | PASS 38.4 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 52.2 |
| Striker-first v grappler-first 47-53% | FAIL strikers 37.4 |
| No pairing side > 60% | FAIL BJJ v Boxer 71.5 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 30.0; Kickboxer BODY/COVER/rec4/READ 46.0; Wrestler SETUP/FIRST/rec4/READ 55.0; BJJ SETUP/FIRST/rec4/READ 28.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 70.9 (premium 20.9) |
| LOOKAHEAD v GREEDY >= 65% | PASS 84.3 |
| Each fighter 45-55% | FAIL Boxer 40.1, Kickboxer 47.2, Wrestler 54.9, BJJ 57.7 |
| No fighter beats all three | FAIL BJJ |
| Finish rate 25-60% | FAIL 61.5 |
| Most finishes in rounds 2-3 | PASS 82.8% of finishes |
| First activator 47-53% (score) | PASS 52.2 |
| oracle v NOREAD >= 65 | PASS 71.3 |
| Read premium >= 8 | PASS 20.9 |
| release gates passed | 7/10 |
| READCARD1 bar passed | 4/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR-TR-BA | ok 20.9 | ok 71.3 | ok 55.0 | X 40.1 / 47.2 / 54.9 / 57.7 | X 37.4 | ok 0.1 | X 61.5 | 4/7 | 7/10 | 84.3 | 65.4 | 50.0 | 5.5 | SETUP/FIRST/rec4/READ Wrestler 55.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR-TR-BA | 7/10 | 61.5 | 48.6 | 0.21 | 82.9 | 68.3 (230) | 54.8 (84) | 21.1 (1105) | 1.0 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR-TR-BA | 0.21 | 19.0 | 2.1 | 1.6 | 8.2 | 73.2 / 19.4 / 7.5 | 6.2 | 39.5 | 2.9 | 3 | 31.5 (232) | 45.2 (84) |

### Fighters (row v column)

- ar1_CTL-AR-TR-BA: Boxer [v Kickboxer 45.3, v Wrestler 36.7, v BJJ 28.5]; Kickboxer [v Boxer 54.7, v Wrestler 39.0, v BJJ 45.3]; Wrestler [v Boxer 63.3, v Kickboxer 61.0, v BJJ 45.4]; BJJ [v Boxer 71.5, v Kickboxer 54.8, v Wrestler 54.6]

RESULT: ar1_CTL-AR-TR-BA -> gates 7/10, bar 4/7, E+S 1.8, no attack 8.7, old dead 29.2, premium 20.9, finishes 61.5, fighters 40.1/47.2/54.9/57.7, strikers v grapplers 37.4, beats all three BJJ, answers dropped 0.00, row let go 6.07, trades 6.05, 2nd answers 3.23 (specialist 25.2)
