### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-RB | 7.39 | 14.15 | 0.00 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 3.10 (+2.99) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 13.81 | 2.34 (17.3) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-RB | 0.00 / 0.95 / 0.00 / 1.27 | 0.00 / 3.22 / 0.00 / 1.58 | 0.00 / 5.63 / 0.00 / 1.65 | 0.00 / 4.99 / 0.00 / 1.69 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RB | 54.2 | 37.1 | 4.0 | 0.0 | 13.0 | 45.7 | 0.1 | 48.1 | 18.1 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-RB | 2.1 / 16.0 (3391) | 2.8 / 8.0 (28515) | 0.7 / 3.5 (20671) | 0.3 / 19.5 (1621) | 37.8 / 1.6 (15866) | 6.1 / 12.3 (18497) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RB | 1.5 | 6.5 | 7.7 | 7.3 | 21.8 | 55.3 | **9.1** | 16.4 | 8.0 | 89299 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RB | 7.2 / 12.7 | 6.0 / 13.3 | 13.1 / 4.6 | 9.0 / 3.4 | 8.80 | 5.05 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-RB | 10/10 | 49.5 / 48.6 / 50.9 / 51.0 | FAIL BJJ | Wrestler v Kickboxer 55.8 | BODY/COVER/rec4/READ Kickboxer 41.0 | 77.7 | 44.7 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-RB | 13.3 | 4.41 | 4.12 | 16.16 | 0.20 | 97.3 | 37.1 / 4.0 / 13.0 / 45.7 | 54.2 |

### Release gates side by side

| gate | ar1_CTL-RB |
|---|---|
| Round 3 reached 60-80% | PASS 67.6 |
| KO+TKO+SUB 45-60% | PASS 54.2 |
| Decision 38-52% | PASS 45.7 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 52.7 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.1 |
| No pairing side > 60% | PASS Wrestler v Kickboxer 55.8 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 30.5; Kickboxer BODY/COVER/rec4/READ 41.0; Wrestler METER/FIRST/rec4/READ 34.0; BJJ SUB/GUARD/rec4 27.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 63.3 (premium 13.3) |
| LOOKAHEAD v GREEDY >= 65% | PASS 77.7 |
| Each fighter 45-55% | PASS Boxer 49.5, Kickboxer 48.6, Wrestler 50.9, BJJ 51.0 |
| No fighter beats all three | FAIL BJJ |
| Finish rate 25-60% | PASS 54.2 |
| Most finishes in rounds 2-3 | PASS 80.7% of finishes |
| First activator 47-53% (score) | PASS 52.7 |
| oracle v NOREAD >= 65 | PASS 67.3 |
| Read premium >= 8 | PASS 13.3 |
| release gates passed | 10/10 |
| READCARD1 bar passed | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-RB | ok 13.3 | ok 67.3 | ok 41.0 | ok 49.5 / 48.6 / 50.9 / 51.0 | ok 48.1 | ok 0.1 | ok 54.2 | 7/7 | 10/10 | 77.7 | 67.6 | 12.0 | 1.5 | BODY/COVER/rec4/READ Kickboxer 41.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-RB | 10/10 | 54.2 | 37.1 | 0.21 | 87.3 | 72.3 (213) | 62.0 (79) | 21.1 (1477) | 1.0 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-RB | 0.21 | 18.6 | 2.5 | 1.8 | 9.4 | 74.2 / 16.8 / 9.0 | 6.6 | 34.1 | 3.7 | 3 | 27.6 (214) | 38.0 (79) |

### Fighters (row v column)

- ar1_CTL-RB: Boxer [v Kickboxer 49.2, v Wrestler 49.3, v BJJ 49.5]; Kickboxer [v Boxer 50.8, v Wrestler 44.2, v BJJ 49.3]; Wrestler [v Boxer 50.7, v Kickboxer 55.8, v BJJ 47.1]; BJJ [v Boxer 50.5, v Kickboxer 50.7, v Wrestler 52.9]

RESULT: ar1_CTL-RB -> gates 10/10, bar 7/7, E+S 9.1, no attack 8.0, old dead 44.7, premium 13.3, finishes 54.2, fighters 49.5/48.6/50.9/51.0, strikers v grapplers 48.1, beats all three BJJ, answers dropped 7.39, row let go 0.00, trades 0.00, 2nd answers 2.34 (specialist 17.3)
