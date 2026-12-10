### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-BA | 7.86 | 15.28 | 0.00 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 1.95 / 0.00 / 0.09 / 0.00 | 14.38 | 3.40 (14.4) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-BA | 0.00 / 1.01 / 0.00 / 0.00 | 0.00 / 3.46 / 0.00 / 0.00 | 0.00 / 5.98 / 0.00 / 0.00 | 0.00 / 5.28 / 0.00 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-BA | 49.9 | 37.4 | 3.8 | 0.0 | 8.8 | 50.0 | 0.1 | 50.8 | 22.5 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-BA | 3.4 / 18.8 (3802) | 4.4 / 11.3 (29701) | 1.0 / 4.7 (20597) | 0.6 / 18.7 (1729) | 11.0 / 2.6 (15947) | 1.8 / 15.5 (18812) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-BA | 2.3 | 8.0 | 1.9 | 2.8 | 23.2 | 61.7 | **4.1** | 7.0 | 10.3 | 91287 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-BA | 3.2 / 15.5 | 3.0 / 16.8 | 5.0 / 6.4 | 4.9 / 4.9 | 9.24 | 5.17 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-BA | 9/10 | 49.2 / 51.6 / 54.2 / 45.0 | FAIL Wrestler | Kickboxer v BJJ 60.7 | BODY/COVER/rec4/READ Kickboxer 42.0 | 75.2 | 38.3 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-BA | 15.5 | 5.43 | 5.07 | 17.78 | 0.18 | 98.0 | 37.4 / 3.8 / 8.8 / 50.0 | 49.9 |

### Release gates side by side

| gate | ar1_CTL-BA |
|---|---|
| Round 3 reached 60-80% | PASS 71.3 |
| KO+TKO+SUB 45-60% | PASS 49.9 |
| Decision 38-52% | PASS 50.0 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.4 |
| Striker-first v grappler-first 47-53% | PASS strikers 50.8 |
| No pairing side > 60% | FAIL Kickboxer v BJJ 60.7 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 33.0; Kickboxer BODY/COVER/rec4/READ 42.0; Wrestler TD/GUARD/rec4 38.0; BJJ SUB/GUARD/rec4 23.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 65.5 (premium 15.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 75.2 |
| Each fighter 45-55% | PASS Boxer 49.2, Kickboxer 51.6, Wrestler 54.2, BJJ 45.0 |
| No fighter beats all three | FAIL Wrestler |
| Finish rate 25-60% | PASS 49.9 |
| Most finishes in rounds 2-3 | PASS 80.7% of finishes |
| First activator 47-53% (score) | PASS 51.4 |
| oracle v NOREAD >= 65 | PASS 68.6 |
| Read premium >= 8 | PASS 15.5 |
| release gates passed | 9/10 |
| READCARD1 bar passed | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-BA | ok 15.5 | ok 68.6 | ok 42.0 | ok 49.2 / 51.6 / 54.2 / 45.0 | ok 50.8 | ok 0.1 | ok 49.9 | 7/7 | 9/10 | 75.2 | 71.3 | 14.0 | 3.0 | BODY/COVER/rec4/READ Kickboxer 42.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-BA | 9/10 | 49.9 | 37.4 | 0.20 | 87.5 | 71.1 (197) | 55.4 (65) | 14.4 (1441) | 0.8 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-BA | 0.20 | 17.8 | 2.1 | 1.5 | 8.5 | 76.3 / 14.7 / 9.0 | 6.5 | 35.3 | 2.7 | 3 | 28.8 (198) | 43.9 (66) |

### Fighters (row v column)

- ar1_CTL-BA: Boxer [v Kickboxer 47.3, v Wrestler 47.7, v BJJ 51.8]; Kickboxer [v Boxer 52.8, v Wrestler 43.0, v BJJ 60.7]; Wrestler [v Boxer 52.3, v Kickboxer 57.0, v BJJ 57.3]; BJJ [v Boxer 48.2, v Kickboxer 39.3, v Wrestler 42.7]

RESULT: ar1_CTL-BA -> gates 9/10, bar 7/7, E+S 4.1, no attack 10.3, old dead 38.3, premium 15.5, finishes 49.9, fighters 49.2/51.6/54.2/45.0, strikers v grapplers 50.8, beats all three Wrestler, answers dropped 7.86, row let go 0.00, trades 0.00, 2nd answers 3.40 (specialist 14.4)
