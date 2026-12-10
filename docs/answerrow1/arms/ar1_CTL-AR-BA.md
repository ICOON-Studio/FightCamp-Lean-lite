### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR-BA | 0.00 | 5.99 | 4.23 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 1.88 / 0.00 / 0.09 / 0.00 | 14.47 | 3.27 (23.9) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR-BA | 0.00 / 0.00 / 0.66 / 0.00 | 0.00 / 0.00 / 2.81 / 0.00 | 0.00 / 0.00 / 3.15 / 0.00 | 0.00 / 0.00 / 1.84 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-BA | 57.2 | 46.0 | 3.7 | 0.0 | 7.5 | 42.7 | 0.1 | 41.0 | 21.2 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR-BA | 2.2 / 16.5 (3512) | 2.3 / 9.9 (29737) | 0.8 / 4.6 (21845) | 0.6 / 19.4 (1246) | 8.8 / 2.1 (15201) | 1.5 / 15.5 (17988) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-BA | 1.5 | 8.1 | 1.4 | 2.2 | 22.1 | 64.8 | **2.8** | 5.0 | 9.5 | 90259 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR-BA | 2.6 / 14.4 | 2.0 / 15.6 | 2.6 / 6.0 | 4.0 / 4.5 | 9.16 | 5.27 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR-BA | 8/10 | 39.1 / 51.9 / 54.8 / 54.2 | none | BJJ v Boxer 71.5 | SETUP/FIRST/rec4/READ Wrestler 50.0 | 80.9 | 35.2 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR-BA | 20.5 | 6.13 | 5.71 | 17.74 | 0.16 | 98.1 | 46.0 / 3.7 / 7.5 / 42.7 | 57.2 |

### Release gates side by side

| gate | ar1_CTL-AR-BA |
|---|---|
| Round 3 reached 60-80% | PASS 70.7 |
| KO+TKO+SUB 45-60% | PASS 57.2 |
| Decision 38-52% | PASS 42.7 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 53.0 |
| Striker-first v grappler-first 47-53% | FAIL strikers 41.0 |
| No pairing side > 60% | FAIL BJJ v Boxer 71.5 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 32.0; Kickboxer SETUP/FIRST/rec4/READ 35.0; Wrestler SETUP/FIRST/rec4/READ 50.0; BJJ FARM/FIRST/READ 34.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 70.5 (premium 20.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 80.9 |
| Each fighter 45-55% | FAIL Boxer 39.1, Kickboxer 51.9, Wrestler 54.8, BJJ 54.2 |
| No fighter beats all three | PASS none |
| Finish rate 25-60% | PASS 57.2 |
| Most finishes in rounds 2-3 | PASS 83.5% of finishes |
| First activator 47-53% (score) | PASS 53.0 |
| oracle v NOREAD >= 65 | PASS 72.1 |
| Read premium >= 8 | PASS 20.5 |
| release gates passed | 8/10 |
| READCARD1 bar passed | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR-BA | ok 20.5 | ok 72.1 | ok 50.0 | X 39.1 / 51.9 / 54.8 / 54.2 | X 41.0 | ok 0.1 | ok 57.2 | 5/7 | 8/10 | 80.9 | 70.7 | 48.0 | 6.5 | SETUP/FIRST/rec4/READ Wrestler 50.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR-BA | 8/10 | 57.2 | 46.0 | 0.21 | 84.9 | 70.2 (205) | 59.1 (66) | 18.7 (1273) | 0.8 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR-BA | 0.21 | 18.6 | 2.2 | 1.7 | 9.1 | 72.4 / 15.9 / 11.7 | 6.2 | 36.8 | 2.6 | 3 | 29.6 (206) | 40.9 (66) |

### Fighters (row v column)

- ar1_CTL-AR-BA: Boxer [v Kickboxer 40.9, v Wrestler 36.8, v BJJ 28.5]; Kickboxer [v Boxer 59.1, v Wrestler 40.5, v BJJ 58.1]; Wrestler [v Boxer 63.2, v Kickboxer 59.5, v BJJ 46.5]; BJJ [v Boxer 71.5, v Kickboxer 41.9, v Wrestler 53.5]

RESULT: ar1_CTL-AR-BA -> gates 8/10, bar 5/7, E+S 2.8, no attack 9.5, old dead 35.2, premium 20.5, finishes 57.2, fighters 39.1/51.9/54.8/54.2, strikers v grapplers 41.0, beats all three none, answers dropped 0.00, row let go 4.23, trades 0.00, 2nd answers 3.27 (specialist 23.9)
