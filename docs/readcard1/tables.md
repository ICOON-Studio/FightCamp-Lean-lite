## Release gates and the READCARD1 bar: v13 / v14 (slots 4) / v14 with slots 3

| gate | V13F | FINAL14 | FINAL14_S3 |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 64.5 | PASS 67.4 | PASS 67.4 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | PASS 57.2 | PASS 57.3 |
| Decision 38-52% | PASS 39.6 | PASS 42.6 | PASS 42.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 53.5 | FAIL 53.8 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.1 | PASS strikers 52.0 | PASS strikers 52.0 |
| No pairing side > 60% | PASS Wrestler v Boxer 58.1 | PASS Wrestler v BJJ 56.1 | PASS Wrestler v BJJ 56.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer FEINT/FIRST/rec4/READ 44.0; Kickboxer FEINT/FIRST/rec4/READ 49.5; Wrestler SUB/FIRST/rec4/READ 45.8; BJJ SUB/FIRST/rec4/READ 29.0 | PASS Boxer BODY/FIRST/rec4/READ 39.1; Kickboxer FEINT/FIRST/rec4/READ 27.8; Wrestler SUB/FIRST/rec4/READ 29.6; BJJ SUB/FIRST/rec4/READ 24.3 | PASS Boxer BODY/FIRST/rec4/READ 39.3; Kickboxer BODY/FIRST/rec4 27.5; Wrestler SUB/FIRST/rec4/READ 32.5; BJJ SUB/FIRST/rec4/READ 28.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 61.3 (premium 11.3) | PASS 60.1 (premium 10.1) | PASS 59.9 (premium 9.9) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.5 | PASS 76.6 | PASS 76.8 |
| Each fighter 45-55% | PASS Boxer 47.8, Kickboxer 53.4, Wrestler 53.4, BJJ 45.5 | PASS Boxer 50.1, Kickboxer 51.8, Wrestler 52.0, BJJ 46.0 | PASS Boxer 50.5, Kickboxer 51.4, Wrestler 52.0, BJJ 46.0 |
| No fighter beats all three | FAIL Kickboxer | FAIL Kickboxer | PASS none |
| Finish rate 25-60% | FAIL 60.2 | PASS 57.2 | PASS 57.3 |
| Most finishes in rounds 2-3 | PASS 84.4% of finishes | PASS 86.1% of finishes | PASS 86.1% of finishes |
| First activator 47-53% (score) | FAIL 53.5 | FAIL 53.7 | FAIL 53.8 |
| oracle v NOREAD >= 65 | PASS 71.6 | PASS 68.9 | PASS 68.6 |
| Read premium >= 8 | PASS 11.3 | PASS 10.1 | PASS 9.9 |
| release gates passed | 8/10 | 9/10 | 9/10 |
| READCARD1 bar passed | 6/7 | 7/7 | 7/7 |

## The bar row for each

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V13F | ok 11.3 | ok 71.6 | ok 49.5 | ok 47.8 / 53.4 / 53.4 / 45.5 | ok 51.1 | ok 0.1 | X 60.2 | 6/7 | 8/10 | 76.5 | 64.5 | 8.5 | 6.0 | FEINT/FIRST/rec4/READ Kickboxer 49.5 |
| FINAL14 | ok 10.1 | ok 68.9 | ok 39.1 | ok 50.1 / 51.8 / 52.0 / 46.0 | ok 52.0 | ok 0.2 | ok 57.2 | 7/7 | 9/10 | 76.6 | 67.4 | 8.4 | 2.5 | BODY/FIRST/rec4/READ Boxer 39.1 |
| FINAL14_S3 | ok 9.9 | ok 68.6 | ok 39.3 | ok 50.5 / 51.4 / 52.0 / 46.0 | ok 52.0 | ok 0.2 | ok 57.3 | 7/7 | 9/10 | 76.8 | 67.4 | 8.5 | 3.3 | BODY/FIRST/rec4/READ Boxer 39.3 |

## Reads by source

| arm | Reads earned a bout | spent a bout | earned at the cap (lost) | from study | from land | from feint | from stop | from round | a fighter never held a Read | leader / trailer earned (after 2 rounds) | winner / loser earned |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| V13F | 0.00 | 2.96 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 0.00 / 0.00 | 0.00 / 0.00 |
| FINAL14 | 6.61 | 3.87 | 0.00 | 6.61 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.61 / 3.35 | 3.29 / 3.32 |
| FINAL14_S3 | 6.61 | 3.86 | 0.00 | 6.61 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.61 / 3.34 | 3.29 / 3.32 |

## Fighters (row v column)

- V13F: Boxer [v Kickboxer 44.0, v Wrestler 41.9, v BJJ 55.1]; Kickboxer [v Boxer 56.0, v Wrestler 51.0, v BJJ 56.6]; Wrestler [v Boxer 58.1, v Kickboxer 49.0, v BJJ 56.5]; BJJ [v Boxer 44.9, v Kickboxer 43.4, v Wrestler 43.5]
- FINAL14: Boxer [v Kickboxer 49.9, v Wrestler 45.7, v BJJ 54.9]; Kickboxer [v Boxer 50.1, v Wrestler 52.4, v BJJ 54.9]; Wrestler [v Boxer 54.3, v Kickboxer 47.6, v BJJ 56.1]; BJJ [v Boxer 45.1, v Kickboxer 45.1, v Wrestler 43.9]
- FINAL14_S3: Boxer [v Kickboxer 50.9, v Wrestler 46.3, v BJJ 54.9]; Kickboxer [v Boxer 49.1, v Wrestler 51.7, v BJJ 55.0]; Wrestler [v Boxer 53.7, v Kickboxer 48.3, v BJJ 56.0]; BJJ [v Boxer 45.1, v Kickboxer 45.0, v Wrestler 44.0]

## The whole fixed grid on v14 (87 plans, n=100 a deck v LOOKAHEAD; the 20 best by their best deck)

```
BODY/FIRST/rec4/READ    Boxer 38.0  Kickboxer 32.0  Wrestler 6.5  BJJ 3.5  max 38.0
SUB/FIRST/rec4/READ     Boxer 17.0  Kickboxer 13.0  Wrestler 37.0  BJJ 26.5  max 37.0
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 25.0  Wrestler 10.0  BJJ 5.0  max 36.0
HEAD/FIRST/rec4/READ    Boxer 24.0  Kickboxer 34.0  Wrestler 19.0  BJJ 9.0  max 34.0
BODY/BLOCK/rec6         Boxer 32.5  Kickboxer 17.0  Wrestler 9.0  BJJ 1.0  max 32.5
BODY/BIG/rec4/READ      Boxer 27.0  Kickboxer 31.0  Wrestler 4.0  BJJ 3.5  max 31.0
SETUP/FIRST/rec4/READ   Boxer 31.0  Kickboxer 24.0  Wrestler 15.0  BJJ 1.5  max 31.0
BODY/BLOCK/rec4         Boxer 30.0  Kickboxer 21.0  Wrestler 5.0  BJJ 3.0  max 30.0
COMBO/FIRST/rec4/READ   Boxer 24.0  Kickboxer 8.0  Wrestler 30.0  BJJ 9.0  max 30.0
TD/FIRST/rec4           Boxer 13.0  Kickboxer 8.0  Wrestler 27.5  BJJ 10.0  max 27.5
SUB/FIRST/rec4          Boxer 13.0  Kickboxer 13.0  Wrestler 23.0  BJJ 26.5  max 26.5
MAX/FIRST/rec4/READ     Boxer 13.0  Kickboxer 21.0  Wrestler 26.0  BJJ 9.0  max 26.0
CLINCH/FIRST/rec4/READ  Boxer 21.0  Kickboxer 7.0  Wrestler 26.0  BJJ 5.5  max 26.0
FEINT/FIRST/rec4/READ   Boxer 22.0  Kickboxer 26.0  Wrestler 18.5  BJJ 10.0  max 26.0
FEINT/BIG/rec4/READ     Boxer 13.0  Kickboxer 26.0  Wrestler 18.0  BJJ 5.0  max 26.0
BODY/BLOCK/rec4/READ    Boxer 23.0  Kickboxer 25.0  Wrestler 5.5  BJJ 5.0  max 25.0
BODY/NEVER/rec4         Boxer 23.0  Kickboxer 24.0  Wrestler 4.0  BJJ 1.0  max 24.0
LEGS/FIRST/rec4/READ    Boxer 24.0  Kickboxer 8.0  Wrestler 11.0  BJJ 8.0  max 24.0
TD/FIRST/rec4/READ      Boxer 11.0  Kickboxer 14.0  Wrestler 24.0  BJJ 18.0  max 24.0
FEINT/FIRST/rec4        Boxer 15.0  Kickboxer 23.5  Wrestler 23.0  BJJ 9.0  max 23.5
```

Grid averages: Read-using 11.9 v Read-ignoring 10.4; FARM FARM/FIRST/READ max 9.0, FARM/BLOCK/READ max 1.5

## The picked plans re-run on fresh seeds on V13F (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 42.5  Kickboxer 52.5  Wrestler 54.8  BJJ 46.5  max 54.8
FEINT/FIRST/rec4/READ   Boxer 44.0  Kickboxer 49.5  Wrestler 41.0  BJJ 9.5  max 49.5
SUB/FIRST/rec4/READ     Boxer 26.8  Kickboxer 23.5  Wrestler 45.8  BJJ 29.0  max 45.8
SETUP/FIRST/rec4/READ   Boxer 25.0  Kickboxer 44.5  Wrestler 35.0  BJJ 5.5  max 44.5
HEAD/FIRST/rec4/READ    Boxer 28.5  Kickboxer 43.5  Wrestler 35.8  BJJ 8.5  max 43.5
MAX/FIRST/rec4/READ     Boxer 30.5  Kickboxer 42.5  Wrestler 27.5  BJJ 12.5  max 42.5
BODY/BIG/rec4/READ      Boxer 38.5  Kickboxer 22.0  Wrestler 12.3  BJJ 4.8  max 38.5
CLINCH/FIRST/rec4/READ  Boxer 23.0  Kickboxer 7.0  Wrestler 37.5  BJJ 11.3  max 37.5
BODY/FIRST/rec4/READ    Boxer 37.0  Kickboxer 31.5  Wrestler 18.0  BJJ 8.5  max 37.0
COMBO/FIRST/rec4/READ   Boxer 31.5  Kickboxer 10.5  Wrestler 36.5  BJJ 11.5  max 36.5
BODY/BLOCK/rec4         Boxer 33.0  Kickboxer 17.5  Wrestler 7.2  BJJ 2.0  max 33.0
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 29.8  Wrestler 13.5  BJJ 8.0  max 32.0
GREEDY                  Boxer 24.0  Kickboxer 26.8  Wrestler 30.0  BJJ 13.5  max 30.0
SUB/FIRST/rec4          Boxer 17.5  Kickboxer 12.0  Wrestler 28.5  BJJ 14.0  max 28.5
BODY/BLOCK/rec6         Boxer 25.0  Kickboxer 20.3  Wrestler 5.8  BJJ 4.0  max 25.0
TD/FIRST/rec4           Boxer 12.5  Kickboxer 9.5  Wrestler 21.5  BJJ 22.8  max 22.8
FARM/FIRST/READ         Boxer 0.8  Kickboxer 3.3  Wrestler 8.5  BJJ 2.0  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 1.3  Kickboxer 3.0  Wrestler 6.0  BJJ 0.5  max 6.0
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.3  Wrestler 0.5  BJJ 0.0  max 0.5
```

Best plan minus LOOKAHEAD with the same deck: Boxer FEINT/FIRST/rec4/READ 1.5; Kickboxer FEINT/FIRST/rec4/READ -3.0; Wrestler SUB/FIRST/rec4/READ -9.0; BJJ SUB/FIRST/rec4/READ -17.5

## The picked plans re-run on fresh seeds on FINAL14 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 49.1  Kickboxer 47.8  Wrestler 50.5  BJJ 44.8  max 50.5
BODY/FIRST/rec4/READ    Boxer 39.1  Kickboxer 25.6  Wrestler 12.6  BJJ 7.4  max 39.1
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 23.8  Wrestler 11.6  BJJ 7.1  max 32.0
BODY/BLOCK/rec4         Boxer 31.8  Kickboxer 21.5  Wrestler 6.8  BJJ 2.5  max 31.8
BODY/BLOCK/rec6         Boxer 30.0  Kickboxer 20.9  Wrestler 5.8  BJJ 2.5  max 30.0
SUB/FIRST/rec4/READ     Boxer 16.3  Kickboxer 11.5  Wrestler 29.6  BJJ 24.3  max 29.6
FEINT/FIRST/rec4/READ   Boxer 24.9  Kickboxer 27.8  Wrestler 20.8  BJJ 6.4  max 27.8
GREEDY                  Boxer 27.0  Kickboxer 26.8  Wrestler 27.5  BJJ 15.1  max 27.5
BODY/BIG/rec4/READ      Boxer 26.0  Kickboxer 20.8  Wrestler 8.3  BJJ 3.0  max 26.0
TD/FIRST/rec4           Boxer 14.0  Kickboxer 8.5  Wrestler 26.0  BJJ 18.3  max 26.0
CLINCH/FIRST/rec4/READ  Boxer 14.8  Kickboxer 5.3  Wrestler 24.9  BJJ 6.1  max 24.9
SETUP/FIRST/rec4/READ   Boxer 23.3  Kickboxer 24.4  Wrestler 11.3  BJJ 2.3  max 24.4
MAX/FIRST/rec4/READ     Boxer 21.3  Kickboxer 23.8  Wrestler 21.0  BJJ 9.3  max 23.8
COMBO/FIRST/rec4/READ   Boxer 21.0  Kickboxer 5.0  Wrestler 23.3  BJJ 9.1  max 23.3
SUB/FIRST/rec4          Boxer 18.0  Kickboxer 10.5  Wrestler 23.1  BJJ 20.0  max 23.1
HEAD/FIRST/rec4/READ    Boxer 19.3  Kickboxer 21.9  Wrestler 21.9  BJJ 8.1  max 21.9
FARM/FIRST/READ         Boxer 0.9  Kickboxer 5.3  Wrestler 8.4  BJJ 1.1  max 8.4
PASSIVE/FIRST/rec4/READ Boxer 0.4  Kickboxer 0.3  Wrestler 2.5  BJJ 0.6  max 2.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.1  Wrestler 1.4  BJJ 0.3  max 1.4
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/FIRST/rec4/READ -10.0; Kickboxer FEINT/FIRST/rec4/READ -20.0; Wrestler SUB/FIRST/rec4/READ -20.9; BJJ SUB/FIRST/rec4/READ -20.5

## The picked plans re-run on fresh seeds on FINAL14_S3 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 46.0  Kickboxer 50.5  Wrestler 52.0  BJJ 45.0  max 52.0
BODY/FIRST/rec4/READ    Boxer 39.3  Kickboxer 24.5  Wrestler 13.5  BJJ 8.8  max 39.3
BODY/BLOCK/rec4         Boxer 34.5  Kickboxer 21.8  Wrestler 8.0  BJJ 2.0  max 34.5
SUB/FIRST/rec4/READ     Boxer 15.5  Kickboxer 11.5  Wrestler 32.5  BJJ 28.0  max 32.5
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 27.5  Wrestler 13.3  BJJ 6.5  max 32.0
GREEDY                  Boxer 25.0  Kickboxer 27.5  Wrestler 30.0  BJJ 14.8  max 30.0
FEINT/FIRST/rec4/READ   Boxer 26.3  Kickboxer 27.5  Wrestler 18.0  BJJ 5.8  max 27.5
BODY/BLOCK/rec6         Boxer 27.0  Kickboxer 22.8  Wrestler 7.5  BJJ 3.0  max 27.0
CLINCH/FIRST/rec4/READ  Boxer 11.5  Kickboxer 4.0  Wrestler 25.8  BJJ 7.2  max 25.8
SETUP/FIRST/rec4/READ   Boxer 24.0  Kickboxer 25.3  Wrestler 11.3  BJJ 2.5  max 25.3
BODY/BIG/rec4/READ      Boxer 25.0  Kickboxer 16.5  Wrestler 7.0  BJJ 3.5  max 25.0
TD/FIRST/rec4           Boxer 13.5  Kickboxer 7.0  Wrestler 25.0  BJJ 20.0  max 25.0
COMBO/FIRST/rec4/READ   Boxer 20.5  Kickboxer 4.5  Wrestler 24.5  BJJ 7.5  max 24.5
SUB/FIRST/rec4          Boxer 19.0  Kickboxer 12.0  Wrestler 23.5  BJJ 15.5  max 23.5
HEAD/FIRST/rec4/READ    Boxer 20.5  Kickboxer 22.3  Wrestler 22.8  BJJ 8.5  max 22.8
MAX/FIRST/rec4/READ     Boxer 22.5  Kickboxer 22.0  Wrestler 19.5  BJJ 11.0  max 22.5
FARM/FIRST/READ         Boxer 0.8  Kickboxer 4.3  Wrestler 8.5  BJJ 2.3  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.8  Kickboxer 0.0  Wrestler 3.3  BJJ 0.5  max 3.3
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.3  Wrestler 0.5  BJJ 0.0  max 0.5
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/FIRST/rec4/READ -6.8; Kickboxer BODY/FIRST/rec4 -23.0; Wrestler SUB/FIRST/rec4/READ -19.5; BJJ SUB/FIRST/rec4/READ -17.0

## Policies on V13F (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | Reads earned a bout | Reads spent a bout | Read-answered a bout | reactions (Basic Cover) | specialist answers |
|---|---:|---:|---:|---:|---|---:|
| HEAD/NEVER/rec4 | 9.8 | 0.00 | 0.00 | 0.00 | 0.00 (0.00) | 0.00 |
| GREEDY | 19.4 | 0.00 | 0.00 | 0.00 | 6.32 (3.33) | 2.99 |
| REACTIVE | 26.8 | 0.00 | 0.00 | 0.00 | 5.06 (4.61) | 0.45 |
| LOOKAHEAD | 49.7 | 0.00 | 1.48 | 1.01 | 5.41 (4.63) | 0.78 |
| FARM/FIRST/READ | 3.2 | 0.00 | 5.25 | 4.82 | 7.33 (5.79) | 1.53 |
| PASSIVE/FIRST/rec4/READ | 2.7 | 0.00 | 5.22 | 4.80 | 7.85 (6.45) | 1.41 |

## Policies on FINAL14 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | Reads earned a bout | Reads spent a bout | Read-answered a bout | reactions (Basic Cover) | specialist answers |
|---|---:|---:|---:|---:|---|---:|
| HEAD/NEVER/rec4 | 10.0 | 0.00 | 0.00 | 0.00 | 0.00 (0.00) | 0.00 |
| GREEDY | 20.1 | 0.00 | 0.00 | 0.00 | 6.58 (3.50) | 3.08 |
| REACTIVE | 24.6 | 0.00 | 0.00 | 0.00 | 5.26 (4.80) | 0.46 |
| LOOKAHEAD | 49.9 | 3.30 | 1.95 | 1.35 | 5.43 (4.58) | 0.84 |
| FARM/FIRST/READ | 3.2 | 7.84 | 7.18 | 6.64 | 7.25 (6.33) | 0.93 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 0.00 | 1.00 | 0.96 | 8.04 (5.92) | 2.12 |

## Skill rows (seats swapped, 16 pairings x n=50)

| row (first bot's score) | V13F | FINAL14 | FINAL14_S3 |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 61.3 | 60.1 | 59.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 71.6 | 68.9 | 68.6 |
| LOOKAHEAD v GREEDY | 76.5 | 76.6 | 76.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 62.3 | 60.8 | - |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 79.5 | 75.3 | - |
| GREEDY v RANDOM | 69.1 | 71.9 | - |
| LOOKAHEAD v RANDOM | 89.9 | 91.6 | - |
RESULT_RELEASE V13F 8/10 bar 6/7
RESULT_RELEASE FINAL14 9/10 bar 7/7
RESULT_RELEASE FINAL14_S3 9/10 bar 7/7
