### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR-D2 | 0.00 | 5.89 | 4.47 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 14.11 | 1.83 (16.8) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR-D2 | 0.00 / 0.00 / 0.76 / 0.00 | 0.00 / 0.00 / 2.97 / 0.00 | 0.00 / 0.00 / 3.19 / 0.00 | 0.00 / 0.00 / 2.02 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-D2 | 56.0 | 40.8 | 5.9 | 0.0 | 9.3 | 43.9 | 0.1 | 45.2 | 27.7 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR-D2 | 3.5 / 24.0 (3434) | 3.7 / 13.3 (31149) | 1.5 / 7.1 (21423) | 1.7 / 20.6 (1465) | 36.7 / 2.3 (15301) | 11.5 / 17.1 (17419) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-D2 | 2.8 | 9.2 | 7.4 | 6.3 | 20.3 | 54.1 | **10.2** | 16.5 | 11.9 | 90908 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-D2 | 9.3 / 17.2 | 7.4 / 19.9 | 11.2 / 7.3 | 12.2 / 5.8 | 8.65 | 4.95 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR-D2 | 7/10 | 39.8 / 55.4 / 55.9 / 48.9 | FAIL Wrestler | BJJ v Boxer 67.0 | SETUP/FIRST/rec4/READ Wrestler 60.0 | 76.0 | 45.9 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR-D2 | 14.0 | 4.00 | 3.61 | 15.93 | 0.16 | 97.7 | 40.8 / 5.9 / 9.3 / 43.9 | 56.0 |

### Release gates side by side

| gate | ar1_CTL-AR-D2 |
|---|---|
| Round 3 reached 60-80% | PASS 71.6 |
| KO+TKO+SUB 45-60% | PASS 56.0 |
| Decision 38-52% | PASS 43.9 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | FAIL strikers 45.2 |
| No pairing side > 60% | FAIL BJJ v Boxer 67.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 37.0; Kickboxer BODY/COVER/rec4/READ 57.0; Wrestler SETUP/FIRST/rec4/READ 60.0; BJJ FARM/FIRST/READ 41.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 64.0 (premium 14.0) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.0 |
| Each fighter 45-55% | FAIL Boxer 39.8, Kickboxer 55.4, Wrestler 55.9, BJJ 48.9 |
| No fighter beats all three | FAIL Wrestler |
| Finish rate 25-60% | PASS 56.0 |
| Most finishes in rounds 2-3 | PASS 84.2% of finishes |
| First activator 47-53% (score) | FAIL 53.8 |
| oracle v NOREAD >= 65 | PASS 71.9 |
| Read premium >= 8 | PASS 14.0 |
| release gates passed | 7/10 |
| READCARD1 bar passed | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR-D2 | ok 14.0 | ok 71.9 | ok 60.0 | X 39.8 / 55.4 / 55.9 / 48.9 | X 45.2 | ok 0.1 | ok 56.0 | 5/7 | 7/10 | 76.0 | 71.6 | 58.0 | 5.0 | SETUP/FIRST/rec4/READ Wrestler 60.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR-D2 | 7/10 | 56.0 | 40.8 | 0.20 | 85.0 | 68.8 (215) | 56.5 (69) | 15.7 (1417) | 0.8 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR-D2 | 0.20 | 17.9 | 2.4 | 1.7 | 9.4 | 74.1 / 13.3 / 12.6 | 7.2 | 37.8 | 3.7 | 3 | 31.2 (218) | 43.5 (69) |

### Fighters (row v column)

- ar1_CTL-AR-D2: Boxer [v Kickboxer 41.9, v Wrestler 34.2, v BJJ 33.0]; Kickboxer [v Boxer 58.1, v Wrestler 47.2, v BJJ 66.5]; Wrestler [v Boxer 65.8, v Kickboxer 52.8, v BJJ 55.0]; BJJ [v Boxer 67.0, v Kickboxer 33.5, v Wrestler 45.0]

RESULT: ar1_CTL-AR-D2 -> gates 7/10, bar 5/7, E+S 10.2, no attack 11.9, old dead 45.9, premium 14.0, finishes 56.0, fighters 39.8/55.4/55.9/48.9, strikers v grapplers 45.2, beats all three Wrestler, answers dropped 0.00, row let go 4.47, trades 0.00, 2nd answers 1.83 (specialist 16.8)
