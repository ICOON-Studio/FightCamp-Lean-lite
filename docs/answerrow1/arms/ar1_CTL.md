### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL | 7.65 | 14.81 | 0.00 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 14.19 | 2.23 (17.2) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL | 0.00 / 0.99 / 0.00 / 0.00 | 0.00 / 3.49 / 0.00 / 0.00 | 0.00 / 5.74 / 0.00 / 0.00 | 0.00 / 5.09 / 0.00 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL | 52.0 | 36.5 | 3.7 | 0.0 | 11.9 | 47.9 | 0.1 | 48.4 | 22.7 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL | 4.3 / 21.0 (3453) | 4.3 / 11.2 (29121) | 1.1 / 4.8 (20397) | 0.5 / 19.4 (1733) | 39.8 / 2.2 (16229) | 9.5 / 14.2 (18470) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL | 2.6 | 7.4 | 8.3 | 7.5 | 21.0 | 53.1 | **11.0** | 18.4 | 10.0 | 90127 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL | 8.9 / 14.9 | 8.0 / 16.6 | 15.1 / 5.9 | 10.8 / 4.9 | 8.68 | 4.99 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL | 10/10 | 49.2 / 49.2 / 52.6 / 49.0 | FAIL Wrestler | Wrestler v Kickboxer 57.8 | BODY/COVER/rec4/READ Kickboxer 43.0 | 75.9 | 46.9 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL | 14.6 | 4.29 | 4.04 | 16.42 | 0.17 | 97.7 | 36.5 / 3.7 / 11.9 / 47.9 | 52.0 |

### Release gates side by side

| gate | ar1_CTL |
|---|---|
| Round 3 reached 60-80% | PASS 69.2 |
| KO+TKO+SUB 45-60% | PASS 52.0 |
| Decision 38-52% | PASS 47.9 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 52.4 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.4 |
| No pairing side > 60% | PASS Wrestler v Kickboxer 57.8 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 29.0; Kickboxer BODY/COVER/rec4/READ 43.0; Wrestler TD/COVER/rec4 41.0; BJJ METER/FIRST/rec4/READ 27.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 64.6 (premium 14.6) |
| LOOKAHEAD v GREEDY >= 65% | PASS 75.9 |
| Each fighter 45-55% | PASS Boxer 49.2, Kickboxer 49.2, Wrestler 52.6, BJJ 49.0 |
| No fighter beats all three | FAIL Wrestler |
| Finish rate 25-60% | PASS 52.0 |
| Most finishes in rounds 2-3 | PASS 80.2% of finishes |
| First activator 47-53% (score) | PASS 52.4 |
| oracle v NOREAD >= 65 | PASS 65.2 |
| Read premium >= 8 | PASS 14.6 |
| release gates passed | 10/10 |
| READCARD1 bar passed | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL | ok 14.6 | ok 65.2 | ok 43.0 | ok 49.2 / 49.2 / 52.6 / 49.0 | ok 48.4 | ok 0.1 | ok 52.0 | 7/7 | 10/10 | 75.9 | 69.2 | 13.0 | 2.0 | BODY/COVER/rec4/READ Kickboxer 43.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL | 10/10 | 52.0 | 36.5 | 0.21 | 86.0 | 71.0 (210) | 55.3 (76) | 18.7 (1512) | 0.9 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL | 0.21 | 18.6 | 2.1 | 1.6 | 8.3 | 75.2 / 15.7 / 9.1 | 6.5 | 35.0 | 3.1 | 3 | 29.0 (210) | 44.7 (76) |

### Fighters (row v column)

- ar1_CTL: Boxer [v Kickboxer 49.8, v Wrestler 48.5, v BJJ 48.5]; Kickboxer [v Boxer 50.2, v Wrestler 42.2, v BJJ 54.5]; Wrestler [v Boxer 51.5, v Kickboxer 57.8, v BJJ 51.0]; BJJ [v Boxer 51.5, v Kickboxer 45.5, v Wrestler 49.0]

RESULT: ar1_CTL -> gates 10/10, bar 7/7, E+S 11.0, no attack 10.0, old dead 46.9, premium 14.6, finishes 52.0, fighters 49.2/49.2/52.6/49.0, strikers v grapplers 48.4, beats all three Wrestler, answers dropped 7.65, row let go 0.00, trades 0.00, 2nd answers 2.23 (specialist 17.2)
