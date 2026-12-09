# CAGE1 tables (S609)

Rows: E:/FightCamp/wt_tmp/CAGE1/rows (not in git). Pairs = 16 pairings x 300 LOOKAHEAD v LOOKAHEAD (TOURNEY1 seeds ALL3_SPEC, seat swaps); premium n=50 (2,400 bouts); x2 = + a second seed set (seedbase 2), 9,600 bouts.

## What the cage does to a bout (cage1/tables_c1.mjs)

| | CTL | OFF | A1 | B1 | C1 | D1 | A1-L1 | A1-L1-W10 | L1 | L1-E1 | CTLx2 | L1-E1x2 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| bouts | 4800 | 4800 | 4800 | 4800 | 4800 | 4800 | 4800 | 4800 | 4800 | 4800 | 9600 | 9600 |
| cage events / bout | 0.66 | 0.00 | 0.68 | 0.69 | 0.66 | 0.66 | 1.98 | 2.22 | 1.82 | 1.77 | 0.65 | 1.78 |
| turns starting under pressure | 4.6 | 0.0 | 4.7 | 4.8 | 4.8 | 4.6 | 10.1 | 11.0 | 10.0 | 9.7 | 4.6 | 9.6 |
| turns pinned (3) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.6 | 0.7 | 0.3 | 0.3 | 0.0 | 0.2 |
| Pivot Outs / bout | 0.07 | 0.00 | 0.06 | 0.07 | 0.08 | 0.07 | 0.16 | 0.22 | 0.16 | 0.20 | 0.07 | 0.21 |
| episodes / bout | 0.62 | 0.00 | 0.63 | 0.65 | 0.62 | 0.62 | 1.49 | 1.66 | 1.47 | 1.44 | 0.61 | 1.45 |
| escaped (pivot or step) | 31.2 | 0.0 | 29.2 | 33.9 | 23.6 | 31.0 | 28.4 | 31.9 | 31.0 | 36.1 | 30.8 | 36.2 |
| reached the pin | 0.0 | 0.0 | 0.1 | 0.0 | 0.0 | 0.1 | 6.2 | 6.5 | 3.5 | 3.2 | 0.0 | 2.9 |
| ends | bell 31.3, step 20.4, ground 15.8, pivot 10.8, flip 9.0, end 8.5, kd 4.3 |  | bell 30.4, step 19.5, ground 15.8, end 10.0, pivot 9.7, flip 9.4, kd 5.3 | bell 31.2, step 23.0, ground 15.4, pivot 10.9, flip 8.7, end 6.8, kd 4.0 | bell 37.0, ground 16.4, pivot 13.4, step 10.2, flip 9.6, end 9.1, kd 4.3 | bell 31.4, step 20.2, ground 15.8, pivot 10.8, flip 9.0, end 8.4, kd 4.5 | bell 25.8, step 17.5, ground 16.5, flip 16.3, pivot 10.9, end 7.9, kd 5.1 | bell 24.1, step 18.3, flip 17.9, ground 14.7, pivot 13.5, end 7.0, kd 4.3 | bell 26.4, step 20.1, ground 16.5, flip 15.4, pivot 10.9, end 6.9, kd 3.8 | bell 25.9, step 22.3, ground 16.9, pivot 13.8, flip 11.6, end 6.2, kd 3.3 | bell 32.1, step 19.9, ground 15.3, pivot 10.9, flip 8.8, end 8.5, kd 4.5 | bell 25.8, step 22.0, ground 16.8, pivot 14.2, flip 11.5, end 6.2, kd 3.5 |
| longest pressured run (max / mean) | 7 / 0.71 | 0 / 0.00 | 7 / 0.71 | 7 / 0.74 | 7 / 0.73 | 7 / 0.71 | 7 / 1.26 | 7 / 1.34 | 7 / 1.26 | 7 / 1.25 | 7 / 0.70 | 7 / 1.24 |
| breath the cage took / bout | 0.00 | 0.00 | 0.00 | 0.00 | 0.01 | 0.02 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| pressured man wins | 42.4 (1777) | 0.0 (0) | 40.3 (1808) | 41.3 (1876) | 42.2 (1777) | 42.5 (1777) | 37.5 (2908) | 37.6 (3067) | 42.0 (2910) | 40.3 (2954) | 42.5 (3537) | 40.3 (5879) |
| kickboxer v pressure_boxer | 51.2 | 50.8 | 50.4 | 51.8 | 48.5 | 51.7 | 52.5 | 56.3 | 51.2 | 50.2 | 52.7 | 51.9 |
| kickboxer v chain_wrestler | 44.2 | 43.8 | 44.2 | 42.7 | 43.7 | 44.2 | 44.8 | 46.2 | 42.5 | 42.0 | 43.7 | 43.7 |
| striker mirror no-attack | 22.9 | 21.6 | 24.1 | 25.8 | 24.1 | 23.2 | 25.0 | 26.4 | 23.5 | 23.3 | 23.8 | 23.9 |

## Fighter v fighter, 9,600 bouts each (cage1/fmat_c1.mjs)

TEST 1.8 (CTLx2), then TEST 1.9 (L1-E1x2):

```
pressure_boxer: v kickboxer 47.3 (1200), v chain_wrestler 48.6 (1200), v bjj_technician 47.6 (1200)
kickboxer: v pressure_boxer 52.7 (1200), v chain_wrestler 43.7 (1200), v bjj_technician 56.1 (1200)
chain_wrestler: v pressure_boxer 51.4 (1200), v kickboxer 56.3 (1200), v bjj_technician 50.5 (1200)  BEATS ALL THREE
bjj_technician: v pressure_boxer 52.4 (1200), v kickboxer 43.9 (1200), v chain_wrestler 49.5 (1200)
----
pressure_boxer: v kickboxer 48.1 (1200), v chain_wrestler 50.2 (1200), v bjj_technician 49.2 (1200)
kickboxer: v pressure_boxer 51.9 (1200), v chain_wrestler 43.7 (1200), v bjj_technician 55.7 (1200)
chain_wrestler: v pressure_boxer 49.8 (1200), v kickboxer 56.3 (1200), v bjj_technician 52.0 (1200)
bjj_technician: v pressure_boxer 50.8 (1200), v kickboxer 44.3 (1200), v chain_wrestler 48.0 (1200)```

## The instrument (deadturn2/tables_d2.mjs; L1-E1 with policies, the whole fixed-plan grid and the picked plans on fresh seeds)

### The split (all turns of the LOOKAHEAD v LOOKAHEAD pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| c1_CTL | 2.3 | 7.1 | 8.5 | 7.9 | 21.8 | 52.3 | **10.9** | 18.8 | 9.4 | 89420 |
| c1_OFF | 2.2 | 6.9 | 8.6 | 7.9 | 21.2 | 53.2 | **10.8** | 18.7 | 9.1 | 89394 |
| c1_A1 | 2.4 | 7.3 | 8.6 | 8.0 | 21.8 | 51.8 | **11.0** | 19.0 | 9.7 | 89133 |
| c1_B1 | 2.7 | 7.6 | 8.5 | 7.9 | 21.7 | 51.7 | **11.1** | 19.0 | 10.2 | 89986 |
| c1_C1 | 2.4 | 7.2 | 8.5 | 7.9 | 21.8 | 52.2 | **10.9** | 18.8 | 9.6 | 89675 |
| c1_D1 | 2.3 | 7.1 | 8.5 | 7.9 | 21.8 | 52.3 | **10.9** | 18.8 | 9.5 | 89512 |
| c1_L1 | 2.5 | 7.4 | 8.4 | 7.4 | 21.1 | 53.2 | **10.9** | 18.3 | 9.9 | 89567 |
| c1_L1-E1 | 2.5 | 7.4 | 8.3 | 7.5 | 21.2 | 53.1 | **10.9** | 18.3 | 9.9 | 90003 |

### By fighter (E+S / no attack) and positioning

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| c1_CTL | 8.9 / 14.1 | 7.6 / 16.0 | 15.1 / 5.4 | 10.7 / 4.5 | 8.54 | 4.64 | 0.00 (0.00) |
| c1_OFF | 8.8 / 13.6 | 7.7 / 15.6 | 15.1 / 5.1 | 10.4 / 4.3 | 8.44 | 4.57 | 0.00 (0.00) |
| c1_A1 | 9.0 / 14.5 | 7.8 / 16.8 | 15.4 / 5.5 | 10.7 / 4.5 | 8.48 | 4.54 | 0.00 (0.00) |
| c1_B1 | 9.4 / 15.7 | 8.0 / 17.2 | 15.2 / 5.4 | 10.8 / 4.9 | 8.56 | 4.66 | 0.00 (0.00) |
| c1_C1 | 9.0 / 14.5 | 7.7 / 16.2 | 15.1 / 5.4 | 10.6 / 4.5 | 8.55 | 4.62 | 0.00 (0.00) |
| c1_D1 | 8.9 / 14.3 | 7.6 / 16.0 | 15.1 / 5.4 | 10.6 / 4.5 | 8.54 | 4.64 | 0.00 (0.00) |
| c1_L1 | 8.9 / 14.8 | 8.0 / 16.5 | 14.8 / 5.6 | 10.8 / 5.0 | 8.63 | 4.91 | 0.00 (0.00) |
| c1_L1-E1 | 8.8 / 14.8 | 8.0 / 16.6 | 14.9 / 5.7 | 10.8 / 4.9 | 8.68 | 4.96 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| c1_CTL | 9/9 | 48.8 / 50.0 / 51.7 / 49.5 | none | Wrestler v Kickboxer 55.8 | (screen: no grid) | 77.4 | 47.7 |
| c1_OFF | 8/9 | 47.6 / 49.2 / 52.1 / 51.0 | none | Wrestler v Kickboxer 56.2 | (screen: no grid) | 77.0 | 46.8 |
| c1_A1 | 9/9 | 49.5 / 49.6 / 51.2 / 49.7 | none | Wrestler v Kickboxer 55.8 | (screen: no grid) | 77.6 | 48.2 |
| c1_B1 | 9/9 | 49.4 / 50.4 / 51.0 / 49.3 | none | Wrestler v Kickboxer 57.3 | (screen: no grid) | 78.3 | 48.3 |
| c1_C1 | 9/9 | 49.6 / 49.2 / 51.5 / 49.7 | none | Wrestler v Kickboxer 56.3 | (screen: no grid) | 77.4 | 47.8 |
| c1_D1 | 9/9 | 48.6 / 50.1 / 51.7 / 49.6 | none | Wrestler v Kickboxer 55.8 | (screen: no grid) | 77.3 | 47.7 |
| c1_L1 | 9/9 | 49.0 / 49.4 / 52.5 / 49.2 | FAIL Wrestler | Wrestler v Kickboxer 57.5 | (screen: no grid) | 75.6 | 46.8 |
| c1_L1-E1 | 10/10 | 49.4 / 49.2 / 52.5 / 49.0 | FAIL Wrestler | Wrestler v Kickboxer 58.0 | BODY/GUARD/rec4 Kickboxer 46.0 | 76.1 | 46.9 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| c1_CTL | 13.2 | 4.29 | 4.02 | 16.34 | 0.16 | 97.7 | 37.6 / 3.5 / 12.6 / 46.2 | 53.7 |
| c1_OFF | 13.0 | 4.29 | 4.00 | 16.40 | 0.19 | 97.5 | 36.8 / 3.4 / 13.1 / 46.5 | 53.3 |
| c1_A1 | 12.4 | 4.25 | 3.97 | 16.24 | 0.15 | 97.8 | 37.2 / 4.0 / 12.6 / 46.1 | 53.8 |
| c1_B1 | 12.4 | 4.30 | 4.03 | 16.29 | 0.15 | 97.8 | 37.3 / 3.5 / 12.5 / 46.6 | 53.3 |
| c1_C1 | 13.4 | 4.31 | 4.03 | 16.34 | 0.16 | 97.7 | 37.1 / 3.6 / 12.6 / 46.5 | 53.4 |
| c1_D1 | 13.2 | 4.30 | 4.02 | 16.34 | 0.16 | 97.7 | 37.5 / 3.5 / 12.6 / 46.4 | 53.5 |
| c1_L1 | 14.2 | 4.27 | 4.01 | 16.41 | 0.16 | 97.8 | 37.0 / 4.1 / 11.9 / 47.0 | 53.0 |
| c1_L1-E1 | 14.5 | 4.31 | 4.04 | 16.46 | 0.17 | 97.7 | 36.9 / 3.7 / 11.9 / 47.5 | 52.4 |

### Release gates side by side

| gate | c1_CTL | c1_OFF | c1_A1 | c1_B1 | c1_C1 | c1_D1 | c1_L1 | c1_L1-E1 |
|---|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 68.4 | PASS 67.9 | PASS 68.3 | PASS 69.2 | PASS 68.7 | PASS 68.6 | PASS 68.6 | PASS 69.1 |
| KO+TKO+SUB 45-60% | PASS 53.7 | PASS 53.3 | PASS 53.8 | PASS 53.3 | PASS 53.4 | PASS 53.5 | PASS 53.0 | PASS 52.4 |
| Decision 38-52% | PASS 46.2 | PASS 46.5 | PASS 46.1 | PASS 46.6 | PASS 46.5 | PASS 46.4 | PASS 47.0 | PASS 47.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.2 | PASS 0.1 | PASS 0.1 | PASS 0.0 | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 51.5 | PASS 51.8 | PASS 52.3 | PASS 51.6 | PASS 51.8 | PASS 51.6 | PASS 52.3 | PASS 52.2 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.8 | FAIL strikers 46.8 | PASS strikers 49.1 | PASS strikers 49.8 | PASS strikers 48.8 | PASS strikers 48.7 | PASS strikers 48.3 | PASS strikers 48.5 |
| No pairing side > 60% | PASS Wrestler v Kickboxer 55.8 | PASS Wrestler v Kickboxer 56.2 | PASS Wrestler v Kickboxer 55.8 | PASS Wrestler v Kickboxer 57.3 | PASS Wrestler v Kickboxer 56.3 | PASS Wrestler v Kickboxer 55.8 | PASS Wrestler v Kickboxer 57.5 | PASS Wrestler v Kickboxer 58.0 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | PASS Boxer BODY/FIRST/rec4/READ 29.0; Kickboxer BODY/GUARD/rec4 46.0; Wrestler TD/COVER/rec4 40.0; BJJ METER/FIRST/rec4/READ 27.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 63.2 (premium 13.2) | PASS 63.0 (premium 13.0) | PASS 62.4 (premium 12.4) | PASS 62.4 (premium 12.4) | PASS 63.4 (premium 13.4) | PASS 63.2 (premium 13.2) | PASS 64.2 (premium 14.2) | PASS 64.5 (premium 14.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 77.4 | PASS 77.0 | PASS 77.6 | PASS 78.3 | PASS 77.4 | PASS 77.3 | PASS 75.6 | PASS 76.1 |
| Each fighter 45-55% | PASS Boxer 48.8, Kickboxer 50.0, Wrestler 51.7, BJJ 49.5 | PASS Boxer 47.6, Kickboxer 49.2, Wrestler 52.1, BJJ 51.0 | PASS Boxer 49.5, Kickboxer 49.6, Wrestler 51.2, BJJ 49.7 | PASS Boxer 49.4, Kickboxer 50.4, Wrestler 51.0, BJJ 49.3 | PASS Boxer 49.6, Kickboxer 49.2, Wrestler 51.5, BJJ 49.7 | PASS Boxer 48.6, Kickboxer 50.1, Wrestler 51.7, BJJ 49.6 | PASS Boxer 49.0, Kickboxer 49.4, Wrestler 52.5, BJJ 49.2 | PASS Boxer 49.4, Kickboxer 49.2, Wrestler 52.5, BJJ 49.0 |
| No fighter beats all three | PASS none | PASS none | PASS none | PASS none | PASS none | PASS none | FAIL Wrestler | FAIL Wrestler |
| Finish rate 25-60% | PASS 53.7 | PASS 53.3 | PASS 53.8 | PASS 53.3 | PASS 53.4 | PASS 53.5 | PASS 53.0 | PASS 52.4 |
| Most finishes in rounds 2-3 | PASS 80.3% of finishes | PASS 79.7% of finishes | PASS 79.3% of finishes | PASS 80.7% of finishes | PASS 80.3% of finishes | PASS 80.3% of finishes | PASS 79.9% of finishes | PASS 80.3% of finishes |
| First activator 47-53% (score) | PASS 51.5 | PASS 51.8 | PASS 52.3 | PASS 51.6 | PASS 51.7 | PASS 51.6 | PASS 52.3 | PASS 52.2 |
| oracle v NOREAD >= 65 | PASS 67.1 | PASS 65.7 | PASS 65.9 | PASS 65.6 | PASS 67.5 | PASS 66.8 | PASS 67.1 | PASS 65.1 |
| Read premium >= 8 | PASS 13.2 | PASS 13.0 | PASS 12.4 | PASS 12.4 | PASS 13.4 | PASS 13.2 | PASS 14.2 | PASS 14.5 |
| release gates passed | 9/9 | 8/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 10/10 |
| READCARD1 bar passed | 6/7 | 5/7 | 6/7 | 6/7 | 6/7 | 6/7 | 6/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| c1_CTL | ok 13.2 | ok 67.1 | X - | ok 48.8 / 50.0 / 51.7 / 49.5 | ok 48.8 | ok 0.1 | ok 53.7 | 6/7 | 9/9 | 77.4 | 68.4 | - | - | - |
| c1_OFF | ok 13.0 | ok 65.7 | X - | ok 47.6 / 49.2 / 52.1 / 51.0 | X 46.8 | ok 0.1 | ok 53.3 | 5/7 | 8/9 | 77.0 | 67.9 | - | - | - |
| c1_A1 | ok 12.4 | ok 65.9 | X - | ok 49.5 / 49.6 / 51.2 / 49.7 | ok 49.1 | ok 0.1 | ok 53.8 | 6/7 | 9/9 | 77.6 | 68.3 | - | - | - |
| c1_B1 | ok 12.4 | ok 65.6 | X - | ok 49.4 / 50.4 / 51.0 / 49.3 | ok 49.8 | ok 0.2 | ok 53.3 | 6/7 | 9/9 | 78.3 | 69.2 | - | - | - |
| c1_C1 | ok 13.4 | ok 67.5 | X - | ok 49.6 / 49.2 / 51.5 / 49.7 | ok 48.8 | ok 0.1 | ok 53.4 | 6/7 | 9/9 | 77.4 | 68.7 | - | - | - |
| c1_D1 | ok 13.2 | ok 66.8 | X - | ok 48.6 / 50.1 / 51.7 / 49.6 | ok 48.7 | ok 0.1 | ok 53.5 | 6/7 | 9/9 | 77.3 | 68.6 | - | - | - |
| c1_L1 | ok 14.2 | ok 67.1 | X - | ok 49.0 / 49.4 / 52.5 / 49.2 | ok 48.3 | ok 0.0 | ok 53.0 | 6/7 | 9/9 | 75.6 | 68.6 | - | - | - |
| c1_L1-E1 | ok 14.5 | ok 65.1 | ok 46.0 | ok 49.4 / 49.2 / 52.5 / 49.0 | ok 48.5 | ok 0.0 | ok 52.4 | 7/7 | 10/10 | 76.1 | 69.1 | 13.0 | 2.0 | BODY/GUARD/rec4 Kickboxer 46.0 |

### Fighters (row v column)

- c1_CTL: Boxer [v Kickboxer 48.8, v Wrestler 49.0, v BJJ 47.5]; Kickboxer [v Boxer 51.2, v Wrestler 44.2, v BJJ 54.5]; Wrestler [v Boxer 51.0, v Kickboxer 55.8, v BJJ 49.8]; BJJ [v Boxer 52.5, v Kickboxer 45.5, v Wrestler 50.2]
- c1_OFF: Boxer [v Kickboxer 49.2, v Wrestler 46.8, v BJJ 44.5]; Kickboxer [v Boxer 50.8, v Wrestler 43.8, v BJJ 52.2]; Wrestler [v Boxer 53.2, v Kickboxer 56.2, v BJJ 49.2]; BJJ [v Boxer 55.5, v Kickboxer 47.8, v Wrestler 50.8]
- c1_A1: Boxer [v Kickboxer 49.6, v Wrestler 50.5, v BJJ 47.8]; Kickboxer [v Boxer 50.4, v Wrestler 44.2, v BJJ 53.8]; Wrestler [v Boxer 49.5, v Kickboxer 55.8, v BJJ 49.7]; BJJ [v Boxer 52.2, v Kickboxer 46.2, v Wrestler 50.3]
- c1_B1: Boxer [v Kickboxer 48.2, v Wrestler 51.5, v BJJ 47.8]; Kickboxer [v Boxer 51.8, v Wrestler 42.7, v BJJ 57.0]; Wrestler [v Boxer 48.5, v Kickboxer 57.3, v BJJ 48.2]; BJJ [v Boxer 52.2, v Kickboxer 43.0, v Wrestler 51.8]
- c1_C1: Boxer [v Kickboxer 51.5, v Wrestler 49.8, v BJJ 47.2]; Kickboxer [v Boxer 48.5, v Wrestler 43.7, v BJJ 54.5]; Wrestler [v Boxer 50.2, v Kickboxer 56.3, v BJJ 49.5]; BJJ [v Boxer 52.8, v Kickboxer 45.5, v Wrestler 50.5]
- c1_D1: Boxer [v Kickboxer 48.3, v Wrestler 48.8, v BJJ 47.3]; Kickboxer [v Boxer 51.7, v Wrestler 44.2, v BJJ 54.5]; Wrestler [v Boxer 51.2, v Kickboxer 55.8, v BJJ 49.8]; BJJ [v Boxer 52.7, v Kickboxer 45.5, v Wrestler 50.2]
- c1_L1: Boxer [v Kickboxer 48.8, v Wrestler 47.8, v BJJ 49.2]; Kickboxer [v Boxer 51.2, v Wrestler 42.5, v BJJ 53.8]; Wrestler [v Boxer 52.2, v Kickboxer 57.5, v BJJ 50.2]; BJJ [v Boxer 50.8, v Kickboxer 46.2, v Wrestler 49.8]
- c1_L1-E1: Boxer [v Kickboxer 49.8, v Wrestler 49.2, v BJJ 48.5]; Kickboxer [v Boxer 50.2, v Wrestler 42.0, v BJJ 54.5]; Wrestler [v Boxer 50.8, v Kickboxer 58.0, v BJJ 51.0]; BJJ [v Boxer 51.5, v Kickboxer 45.5, v Wrestler 49.0]
RESULT_ROW c1_CTL E+S 10.9 noattack 9.4 worstF_ES 15.1 gates 9/9 finishes 53.7 premium 13.2 beatsAll none chg 8.54
RESULT_ROW c1_OFF E+S 10.8 noattack 9.1 worstF_ES 15.1 gates 8/9 finishes 53.3 premium 13.0 beatsAll none chg 8.44
RESULT_ROW c1_A1 E+S 11.0 noattack 9.7 worstF_ES 15.4 gates 9/9 finishes 53.8 premium 12.4 beatsAll none chg 8.48
RESULT_ROW c1_B1 E+S 11.1 noattack 10.2 worstF_ES 15.2 gates 9/9 finishes 53.3 premium 12.4 beatsAll none chg 8.56
RESULT_ROW c1_C1 E+S 10.9 noattack 9.6 worstF_ES 15.1 gates 9/9 finishes 53.4 premium 13.4 beatsAll none chg 8.55
RESULT_ROW c1_D1 E+S 10.9 noattack 9.5 worstF_ES 15.1 gates 9/9 finishes 53.5 premium 13.2 beatsAll none chg 8.54
RESULT_ROW c1_L1 E+S 10.9 noattack 9.9 worstF_ES 14.8 gates 9/9 finishes 53.0 premium 14.2 beatsAll Wrestler chg 8.63
RESULT_ROW c1_L1-E1 E+S 10.9 noattack 9.9 worstF_ES 14.9 gates 10/10 finishes 52.4 premium 14.5 beatsAll Wrestler chg 8.68

## TEST 1.9 = L1+E1 against TEST 1.8 (full)

### The split (all turns of the LOOKAHEAD v LOOKAHEAD pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| c1_CTL | 2.3 | 7.1 | 8.5 | 7.9 | 21.8 | 52.3 | **10.9** | 18.8 | 9.4 | 89420 |
| c1_L1-E1 | 2.5 | 7.4 | 8.3 | 7.5 | 21.2 | 53.1 | **10.9** | 18.3 | 9.9 | 90003 |

### By fighter (E+S / no attack) and positioning

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| c1_CTL | 8.9 / 14.1 | 7.6 / 16.0 | 15.1 / 5.4 | 10.7 / 4.5 | 8.54 | 4.64 | 0.00 (0.00) |
| c1_L1-E1 | 8.8 / 14.8 | 8.0 / 16.6 | 14.9 / 5.7 | 10.8 / 4.9 | 8.68 | 4.96 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| c1_CTL | 9/9 | 48.8 / 50.0 / 51.7 / 49.5 | none | Wrestler v Kickboxer 55.8 | (screen: no grid) | 77.4 | 47.7 |
| c1_L1-E1 | 10/10 | 49.4 / 49.2 / 52.5 / 49.0 | FAIL Wrestler | Wrestler v Kickboxer 58.0 | BODY/GUARD/rec4 Kickboxer 46.0 | 76.1 | 46.9 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| c1_CTL | 13.2 | 4.29 | 4.02 | 16.34 | 0.16 | 97.7 | 37.6 / 3.5 / 12.6 / 46.2 | 53.7 |
| c1_L1-E1 | 14.5 | 4.31 | 4.04 | 16.46 | 0.17 | 97.7 | 36.9 / 3.7 / 11.9 / 47.5 | 52.4 |

### Release gates side by side

| gate | c1_CTL | c1_L1-E1 |
|---|---|---|
| Round 3 reached 60-80% | PASS 68.4 | PASS 69.1 |
| KO+TKO+SUB 45-60% | PASS 53.7 | PASS 52.4 |
| Decision 38-52% | PASS 46.2 | PASS 47.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 51.5 | PASS 52.2 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.8 | PASS strikers 48.5 |
| No pairing side > 60% | PASS Wrestler v Kickboxer 55.8 | PASS Wrestler v Kickboxer 58.0 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | PASS Boxer BODY/FIRST/rec4/READ 29.0; Kickboxer BODY/GUARD/rec4 46.0; Wrestler TD/COVER/rec4 40.0; BJJ METER/FIRST/rec4/READ 27.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 63.2 (premium 13.2) | PASS 64.5 (premium 14.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 77.4 | PASS 76.1 |
| Each fighter 45-55% | PASS Boxer 48.8, Kickboxer 50.0, Wrestler 51.7, BJJ 49.5 | PASS Boxer 49.4, Kickboxer 49.2, Wrestler 52.5, BJJ 49.0 |
| No fighter beats all three | PASS none | FAIL Wrestler |
| Finish rate 25-60% | PASS 53.7 | PASS 52.4 |
| Most finishes in rounds 2-3 | PASS 80.3% of finishes | PASS 80.3% of finishes |
| First activator 47-53% (score) | PASS 51.5 | PASS 52.2 |
| oracle v NOREAD >= 65 | PASS 67.1 | PASS 65.1 |
| Read premium >= 8 | PASS 13.2 | PASS 14.5 |
| release gates passed | 9/9 | 10/10 |
| READCARD1 bar passed | 6/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| c1_CTL | ok 13.2 | ok 67.1 | X - | ok 48.8 / 50.0 / 51.7 / 49.5 | ok 48.8 | ok 0.1 | ok 53.7 | 6/7 | 9/9 | 77.4 | 68.4 | - | - | - |
| c1_L1-E1 | ok 14.5 | ok 65.1 | ok 46.0 | ok 49.4 / 49.2 / 52.5 / 49.0 | ok 48.5 | ok 0.0 | ok 52.4 | 7/7 | 10/10 | 76.1 | 69.1 | 13.0 | 2.0 | BODY/GUARD/rec4 Kickboxer 46.0 |

### Fighters (row v column)

- c1_CTL: Boxer [v Kickboxer 48.8, v Wrestler 49.0, v BJJ 47.5]; Kickboxer [v Boxer 51.2, v Wrestler 44.2, v BJJ 54.5]; Wrestler [v Boxer 51.0, v Kickboxer 55.8, v BJJ 49.8]; BJJ [v Boxer 52.5, v Kickboxer 45.5, v Wrestler 50.2]
- c1_L1-E1: Boxer [v Kickboxer 49.8, v Wrestler 49.2, v BJJ 48.5]; Kickboxer [v Boxer 50.2, v Wrestler 42.0, v BJJ 54.5]; Wrestler [v Boxer 50.8, v Kickboxer 58.0, v BJJ 51.0]; BJJ [v Boxer 51.5, v Kickboxer 45.5, v Wrestler 49.0]
RESULT_ROW c1_CTL E+S 10.9 noattack 9.4 worstF_ES 15.1 gates 9/9 finishes 53.7 premium 13.2 beatsAll none chg 8.54
RESULT_ROW c1_L1-E1 E+S 10.9 noattack 9.9 worstF_ES 14.9 gates 10/10 finishes 52.4 premium 14.5 beatsAll Wrestler chg 8.68
