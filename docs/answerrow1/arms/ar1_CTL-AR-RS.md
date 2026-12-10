### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR-RS | 0.00 | 5.52 | 4.33 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 13.97 | 2.09 (27.1) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR-RS | 0.00 / 0.00 / 0.61 / 0.00 | 0.00 / 0.00 / 2.74 / 0.00 | 0.00 / 0.00 / 3.22 / 0.00 | 0.00 / 0.00 / 2.09 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-RS | 60.2 | 45.3 | 4.5 | 0.0 | 10.4 | 39.7 | 0.1 | 49.4 | 22.3 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR-RS | 2.8 / 18.7 (2651) | 2.3 / 9.1 (31609) | 1.2 / 5.5 (18527) | 0.4 / 18.9 (1112) | 32.9 / 1.9 (15206) | 7.2 / 14.0 (17205) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-RS | 1.8 | 7.6 | 6.5 | 6.8 | 20.8 | 56.3 | **8.4** | 15.2 | 9.4 | 87270 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-RS | 6.9 / 13.4 | 6.1 / 15.3 | 10.4 / 6.3 | 9.2 / 5.0 | 8.32 | 4.93 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR-RS | 7/10 | 42.7 / 56.7 / 48.2 / 52.4 | FAIL Kickboxer | BJJ v Boxer 67.0 | SETUP/FIRST/rec4/READ Wrestler 54.0 | 80.5 | 43.7 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR-RS | 19.9 | 4.78 | 4.47 | 16.06 | 0.14 | 97.8 | 45.3 / 4.5 / 10.4 / 39.7 | 60.2 |

### Release gates side by side

| gate | ar1_CTL-AR-RS |
|---|---|
| Round 3 reached 60-80% | PASS 67.0 |
| KO+TKO+SUB 45-60% | FAIL 60.2 |
| Decision 38-52% | PASS 39.7 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.9 |
| Striker-first v grappler-first 47-53% | PASS strikers 49.4 |
| No pairing side > 60% | FAIL BJJ v Boxer 67.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 32.0; Kickboxer BODY/COVER/rec4/READ 45.5; Wrestler SETUP/FIRST/rec4/READ 54.0; BJJ SETUP/FIRST/rec4/READ 31.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 69.9 (premium 19.9) |
| LOOKAHEAD v GREEDY >= 65% | PASS 80.5 |
| Each fighter 45-55% | FAIL Boxer 42.7, Kickboxer 56.7, Wrestler 48.2, BJJ 52.4 |
| No fighter beats all three | FAIL Kickboxer |
| Finish rate 25-60% | FAIL 60.2 |
| Most finishes in rounds 2-3 | PASS 80.9% of finishes |
| First activator 47-53% (score) | FAIL 53.9 |
| oracle v NOREAD >= 65 | PASS 70.6 |
| Read premium >= 8 | PASS 19.9 |
| release gates passed | 7/10 |
| READCARD1 bar passed | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR-RS | ok 19.9 | ok 70.6 | ok 54.0 | X 42.7 / 56.7 / 48.2 / 52.4 | ok 49.4 | ok 0.1 | X 60.2 | 5/7 | 7/10 | 80.5 | 67.0 | 48.5 | 3.5 | SETUP/FIRST/rec4/READ Wrestler 54.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR-RS | 7/10 | 60.2 | 45.3 | 0.27 | 84.7 | 69.3 (277) | 53.7 (95) | 18.6 (1419) | 1.1 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR-RS | 0.27 | 23.3 | 3.4 | 2.7 | 11.6 | 76.9 / 14.7 / 8.4 | 7.6 | 37.9 | 2.8 | 3 | 29.7 (283) | 45.8 (96) |

### Fighters (row v column)

- ar1_CTL-AR-RS: Boxer [v Kickboxer 42.3, v Wrestler 45.3, v BJJ 33.0]; Kickboxer [v Boxer 57.7, v Wrestler 57.0, v BJJ 62.2]; Wrestler [v Boxer 54.7, v Kickboxer 43.0, v BJJ 45.3]; BJJ [v Boxer 67.0, v Kickboxer 37.8, v Wrestler 54.8]

RESULT: ar1_CTL-AR-RS -> gates 7/10, bar 5/7, E+S 8.4, no attack 9.4, old dead 43.7, premium 19.9, finishes 60.2, fighters 42.7/56.7/48.2/52.4, strikers v grapplers 49.4, beats all three Kickboxer, answers dropped 0.00, row let go 4.33, trades 0.00, 2nd answers 2.09 (specialist 27.1)
