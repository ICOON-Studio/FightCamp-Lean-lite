### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-RS | 7.64 | 14.70 | 0.00 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 13.92 | 2.12 (17.0) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-RS | 0.00 / 0.93 / 0.00 / 0.00 | 0.00 / 3.33 / 0.00 / 0.00 | 0.00 / 5.84 / 0.00 / 0.00 | 0.00 / 5.18 / 0.00 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RS | 55.0 | 38.5 | 4.9 | 0.0 | 11.5 | 45.0 | 0.0 | 54.4 | 23.2 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-RS | 3.1 / 19.2 (2837) | 3.9 / 10.1 (30418) | 1.6 / 5.6 (17509) | 0.7 / 20.9 (1643) | 40.0 / 2.1 (16255) | 9.3 / 13.9 (18489) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RS | 2.6 | 7.4 | 8.6 | 7.5 | 21.2 | 52.7 | **11.2** | 18.7 | 10.0 | 88092 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-RS | 8.5 / 14.5 | 8.3 / 16.3 | 15.3 / 6.3 | 11.1 / 5.2 | 8.45 | 4.77 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-RS | 8/10 | 50.7 / 53.7 / 48.8 / 46.8 | FAIL Kickboxer | Kickboxer v BJJ 61.8 | BODY/GUARD/rec4/READ Kickboxer 44.0 | 75.6 | 47.3 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-RS | 11.3 | 4.05 | 3.80 | 16.05 | 0.16 | 97.7 | 38.5 / 4.9 / 11.5 / 45.0 | 55.0 |

### Release gates side by side

| gate | ar1_CTL-RS |
|---|---|
| Round 3 reached 60-80% | PASS 66.5 |
| KO+TKO+SUB 45-60% | PASS 55.0 |
| Decision 38-52% | PASS 45.0 |
| Draws <= 2% | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 52.7 |
| Striker-first v grappler-first 47-53% | FAIL strikers 54.4 |
| No pairing side > 60% | FAIL Kickboxer v BJJ 61.8 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 39.0; Kickboxer BODY/GUARD/rec4/READ 44.0; Wrestler TD/COVER/rec4 36.0; BJJ METER/FIRST/rec4/READ 27.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 61.3 (premium 11.3) |
| LOOKAHEAD v GREEDY >= 65% | PASS 75.6 |
| Each fighter 45-55% | PASS Boxer 50.7, Kickboxer 53.7, Wrestler 48.8, BJJ 46.8 |
| No fighter beats all three | FAIL Kickboxer |
| Finish rate 25-60% | PASS 55.0 |
| Most finishes in rounds 2-3 | PASS 79.3% of finishes |
| First activator 47-53% (score) | PASS 52.7 |
| oracle v NOREAD >= 65 | PASS 65.5 |
| Read premium >= 8 | PASS 11.3 |
| release gates passed | 8/10 |
| READCARD1 bar passed | 6/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-RS | ok 11.3 | ok 65.5 | ok 44.0 | ok 50.7 / 53.7 / 48.8 / 46.8 | X 54.4 | ok 0.0 | ok 55.0 | 6/7 | 8/10 | 75.6 | 66.5 | 11.5 | 2.0 | BODY/GUARD/rec4/READ Kickboxer 44.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-RS | 8/10 | 55.0 | 38.5 | 0.27 | 86.1 | 70.4 (291) | 52.8 (89) | 15.4 (1578) | 1.0 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-RS | 0.27 | 23.1 | 3.7 | 2.8 | 12.1 | 75.2 / 15.6 / 9.2 | 7.5 | 34.2 | 3.8 | 3 | 29.0 (297) | 46.7 (90) |

### Fighters (row v column)

- ar1_CTL-RS: Boxer [v Kickboxer 47.4, v Wrestler 55.5, v BJJ 50.0]; Kickboxer [v Boxer 52.6, v Wrestler 50.3, v BJJ 61.8]; Wrestler [v Boxer 44.5, v Kickboxer 49.7, v BJJ 51.2]; BJJ [v Boxer 50.0, v Kickboxer 38.2, v Wrestler 48.8]

RESULT: ar1_CTL-RS -> gates 8/10, bar 6/7, E+S 11.2, no attack 10.0, old dead 47.3, premium 11.3, finishes 55.0, fighters 50.7/53.7/48.8/46.8, strikers v grapplers 54.4, beats all three Kickboxer, answers dropped 7.64, row let go 0.00, trades 0.00, 2nd answers 2.12 (specialist 17.0)
