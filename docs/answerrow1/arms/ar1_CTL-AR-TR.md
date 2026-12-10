### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR-TR | 0.00 | 8.81 | 6.64 | 7.51 (1.01) | 20.6 / 67.5 / 11.9 | 12 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 13.59 | 2.19 (27.6) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR-TR | 3.35 / 0.00 / 1.14 / 0.00 | 3.83 / 0.00 / 4.01 / 0.00 | 4.20 / 0.00 / 4.95 / 0.00 | 3.63 / 0.00 / 3.19 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR | 61.4 | 45.9 | 3.4 | 0.0 | 12.1 | 38.5 | 0.1 | 39.3 | 18.5 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR-TR | 1.7 / 18.4 (3378) | 0.9 / 7.2 (24583) | 0.5 / 3.8 (20539) | 0.8 / 14.4 (1385) | 18.4 / 1.4 (16965) | 3.1 / 16.1 (18985) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR | 0.8 | 7.7 | 3.9 | 5.8 | 18.4 | 63.3 | **4.7** | 10.6 | 8.6 | 86588 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-TR | 4.0 / 13.3 | 3.4 / 14.7 | 4.7 / 5.4 | 6.5 / 3.4 | 8.62 | 3.46 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR-TR | 7/10 | 42.6 / 46.7 / 52.6 / 58.1 | FAIL BJJ | BJJ v Boxer 71.0 | FARM/FIRST/READ Wrestler 54.0 | 83.0 | 36.7 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR-TR | 20.4 | 4.82 | 4.53 | 15.78 | 0.11 | 97.9 | 45.9 / 3.4 / 12.1 / 38.5 | 61.4 |

### Release gates side by side

| gate | ar1_CTL-AR-TR |
|---|---|
| Round 3 reached 60-80% | PASS 64.5 |
| KO+TKO+SUB 45-60% | FAIL 61.4 |
| Decision 38-52% | PASS 38.5 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 52.5 |
| Striker-first v grappler-first 47-53% | FAIL strikers 39.3 |
| No pairing side > 60% | FAIL BJJ v Boxer 71.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/COVER/rec4/READ 29.0; Kickboxer BODY/COVER/rec4/READ 46.0; Wrestler FARM/FIRST/READ 54.0; BJJ SETUP/FIRST/rec4/READ 26.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 70.4 (premium 20.4) |
| LOOKAHEAD v GREEDY >= 65% | PASS 83.0 |
| Each fighter 45-55% | FAIL Boxer 42.6, Kickboxer 46.7, Wrestler 52.6, BJJ 58.1 |
| No fighter beats all three | FAIL BJJ |
| Finish rate 25-60% | FAIL 61.4 |
| Most finishes in rounds 2-3 | PASS 81.7% of finishes |
| First activator 47-53% (score) | PASS 52.5 |
| oracle v NOREAD >= 65 | PASS 70.9 |
| Read premium >= 8 | PASS 20.4 |
| release gates passed | 7/10 |
| READCARD1 bar passed | 4/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR-TR | ok 20.4 | ok 70.9 | ok 54.0 | X 42.6 / 46.7 / 52.6 / 58.1 | X 39.3 | ok 0.1 | X 61.4 | 4/7 | 7/10 | 83.0 | 64.5 | 54.0 | 4.5 | FARM/FIRST/READ Wrestler 54.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR-TR | 7/10 | 61.4 | 45.9 | 0.21 | 86.1 | 72.1 (222) | 59.2 (76) | 21.0 (1155) | 0.9 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR-TR | 0.21 | 19.0 | 2.4 | 1.8 | 9.5 | 74.3 / 18.6 / 7.1 | 7.3 | 37.7 | 2.7 | 3 | 27.6 (225) | 40.8 (76) |

### Fighters (row v column)

- ar1_CTL-AR-TR: Boxer [v Kickboxer 49.3, v Wrestler 42.2, v BJJ 29.0]; Kickboxer [v Boxer 50.7, v Wrestler 42.3, v BJJ 43.7]; Wrestler [v Boxer 57.8, v Kickboxer 57.7, v BJJ 45.1]; BJJ [v Boxer 71.0, v Kickboxer 56.3, v Wrestler 54.9]

RESULT: ar1_CTL-AR-TR -> gates 7/10, bar 4/7, E+S 4.7, no attack 8.6, old dead 36.7, premium 20.4, finishes 61.4, fighters 42.6/46.7/52.6/58.1, strikers v grapplers 39.3, beats all three BJJ, answers dropped 0.00, row let go 6.64, trades 7.51, 2nd answers 2.19 (specialist 27.6)
