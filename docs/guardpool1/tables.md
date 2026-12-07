## Release gates and the bar: v14 / v15g candidate (full instrument)

| gate | V14F | FINAL15 |
|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 74.3 |
| KO+TKO+SUB 45-60% | PASS 57.2 | PASS 50.9 |
| Decision 38-52% | PASS 42.6 | PASS 49.0 |
| Draws <= 2% | PASS 0.2 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.8 | FAIL 53.2 |
| Striker-first v grappler-first 47-53% | PASS strikers 52.0 | PASS strikers 48.7 |
| No pairing side > 60% | PASS Wrestler v BJJ 56.1 | PASS Kickboxer v Boxer 55.2 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/COVER/rec4 43.3; Kickboxer BODY/GUARD/rec4/READ 34.8; Wrestler TD/GUARD/rec4 35.6; BJJ TD/COVER/rec4 22.8 | PASS Boxer BODY/GUARD/rec4/READ 38.5; Kickboxer BODY/COVER/rec4/READ 31.6; Wrestler TD/COVER/rec4 35.4; BJJ SUB/GUARD/rec4 28.4 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.1 (premium 10.1) | PASS 64.8 (premium 14.8) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.6 | PASS 76.8 |
| Each fighter 45-55% | PASS Boxer 50.1, Kickboxer 51.8, Wrestler 52.0, BJJ 46.0 | PASS Boxer 46.9, Kickboxer 51.8, Wrestler 51.9, BJJ 49.4 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler |
| Finish rate 25-60% | PASS 57.2 | PASS 50.9 |
| Most finishes in rounds 2-3 | PASS 86.1% of finishes | PASS 91.0% of finishes |
| First activator 47-53% (score) | FAIL 53.7 | FAIL 53.2 |
| oracle v NOREAD >= 65 | PASS 68.9 | PASS 70.8 |
| Read premium >= 8 | PASS 10.1 | PASS 14.8 |
| release gates passed | 9/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 |

## The bar row

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V14F | ok 10.1 | ok 68.9 | ok 43.3 | ok 50.1 / 51.8 / 52.0 / 46.0 | ok 52.0 | ok 0.2 | ok 57.2 | 7/7 | 9/10 | 76.6 | 67.4 | 8.4 | 2.5 | BODY/COVER/rec4 Boxer 43.3 |
| FINAL15 | ok 14.8 | ok 70.8 | ok 38.5 | ok 46.9 / 51.8 / 51.9 / 49.4 | ok 48.7 | ok 0.1 | ok 50.9 | 7/7 | 9/10 | 76.8 | 74.3 | 8.6 | 3.4 | BODY/GUARD/rec4/READ Boxer 38.5 |

## The answer as a choice

| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| V14F | Basic Cover 84.8, specialist card 15.2 | X 84.8 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 0.00 | 37.0 | 43.3 | 39.1 |
| FINAL15 | Guard 46.9, Basic Cover 40.3, specialist card 12.8 | ok 46.9 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 6.87 | 0.00 | 0.00 | 38.5 | 35.4 | 31.8 |

## Loops: Reads, round 3, finishes

| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |
|---|---:|---:|---:|---:|---:|---:|
| V14F | 6.61 | 3.87 | 67.4 | 57.2 | 0.00 | 10.89 |
| FINAL15 | 7.66 | 4.68 | 74.3 | 50.9 | 6.05 | 12.91 |

## Fighters (row v column)

- V14F: Boxer [v Kickboxer 49.9, v Wrestler 45.7, v BJJ 54.9]; Kickboxer [v Boxer 50.1, v Wrestler 52.4, v BJJ 54.9]; Wrestler [v Boxer 54.3, v Kickboxer 47.6, v BJJ 56.1]; BJJ [v Boxer 45.1, v Kickboxer 45.1, v Wrestler 43.9]
- FINAL15: Boxer [v Kickboxer 44.8, v Wrestler 46.4, v BJJ 46.3]; Kickboxer [v Boxer 55.2, v Wrestler 49.8, v BJJ 52.3]; Wrestler [v Boxer 53.6, v Kickboxer 50.2, v BJJ 53.9]; BJJ [v Boxer 53.7, v Kickboxer 47.6, v Wrestler 46.1]

## Turn types on V14F (LOOKAHEAD v LOOKAHEAD; damage taken / hit back by the defender in that turn)

| turn type | answer | turns | damage taken a turn | hit back a turn |
|---|---|---:|---:|---:|
| many hits (2+ strikes) | Basic Cover | 8883 | 3.69 | 0.00 |
| many hits (2+ strikes) | specialist card | 3302 | 2.55 | 2.80 |
| many hits (2+ strikes) | no answer | 1946 | 4.52 | 0.00 |
| one strike (dmg 2-4) | Basic Cover | 35868 | 1.02 | 0.00 |
| one strike (dmg 2-4) | specialist card | 8193 | 0.21 | 2.19 |
| one strike (dmg 2-4) | no answer | 4287 | 2.09 | 0.00 |
| one big shot (dmg 5+) | Basic Cover | 6672 | 2.41 | 0.00 |
| one big shot (dmg 5+) | specialist card | 217 | 0.36 | 2.61 |
| one big shot (dmg 5+) | no answer | 12 | 3.83 | 0.00 |

## Turn types on FINAL15 (LOOKAHEAD v LOOKAHEAD; damage taken / hit back by the defender in that turn)

| turn type | answer | turns | damage taken a turn | hit back a turn |
|---|---|---:|---:|---:|
| many hits (2+ strikes) | Guard | 7747 | 3.32 | 0.00 |
| many hits (2+ strikes) | specialist card | 1622 | 2.45 | 2.99 |
| many hits (2+ strikes) | Basic Cover | 58 | 4.17 | 0.00 |
| one strike (dmg 2-4) | Guard | 24305 | 1.14 | 0.00 |
| one strike (dmg 2-4) | Basic Cover | 19951 | 0.81 | 0.00 |
| one strike (dmg 2-4) | specialist card | 9589 | 0.08 | 2.63 |
| one strike (dmg 2-4) | no answer | 978 | 2.05 | 0.00 |
| one big shot (dmg 5+) | Basic Cover | 8200 | 2.38 | 0.00 |
| one big shot (dmg 5+) | Guard | 442 | 3.48 | 0.00 |
| one big shot (dmg 5+) | specialist card | 301 | 0.08 | 2.88 |
| one big shot (dmg 5+) | no answer | 9 | 5.56 | 0.00 |

## The whole fixed grid on FINAL15 (98 plans, n=100 a deck v LOOKAHEAD; the 20 best by their best deck)

```
BODY/GUARD/rec4/READ    Boxer 39.0  Kickboxer 37.0  Wrestler 11.0  BJJ 4.0  max 39.0
SUB/GUARD/rec4          Boxer 13.0  Kickboxer 13.0  Wrestler 38.0  BJJ 25.0  max 38.0
BODY/COVER/rec4         Boxer 38.0  Kickboxer 22.0  Wrestler 12.5  BJJ 9.0  max 38.0
BODY/COVER/rec4/READ    Boxer 36.0  Kickboxer 27.0  Wrestler 15.5  BJJ 9.5  max 36.0
TD/GUARD/rec4           Boxer 20.0  Kickboxer 14.0  Wrestler 35.0  BJJ 26.5  max 35.0
BODY/GUARD/rec4         Boxer 34.0  Kickboxer 30.5  Wrestler 10.5  BJJ 6.0  max 34.0
SETUP/FIRST/rec4/READ   Boxer 33.0  Kickboxer 29.0  Wrestler 17.5  BJJ 1.5  max 33.0
HEAD/FIRST/rec4/READ    Boxer 21.0  Kickboxer 27.0  Wrestler 32.0  BJJ 13.5  max 32.0
HEAD/GUARD/rec4         Boxer 18.0  Kickboxer 18.0  Wrestler 31.5  BJJ 11.5  max 31.5
TD/COVER/rec4           Boxer 18.0  Kickboxer 16.0  Wrestler 31.0  BJJ 25.0  max 31.0
BODY/FIRST/rec4/READ    Boxer 30.0  Kickboxer 30.0  Wrestler 13.5  BJJ 7.5  max 30.0
SUB/FIRST/rec4          Boxer 18.0  Kickboxer 11.0  Wrestler 30.0  BJJ 17.5  max 30.0
FEINT/FIRST/rec4/READ   Boxer 22.0  Kickboxer 29.0  Wrestler 23.0  BJJ 15.5  max 29.0
MAX/GUARD/rec4          Boxer 21.0  Kickboxer 26.5  Wrestler 28.0  BJJ 9.0  max 28.0
HEAD/GUARD/rec4/READ    Boxer 22.0  Kickboxer 28.0  Wrestler 27.0  BJJ 19.5  max 28.0
BODY/BLOCK/rec4         Boxer 21.0  Kickboxer 27.0  Wrestler 7.5  BJJ 2.0  max 27.0
TD/FIRST/rec4/READ      Boxer 17.0  Kickboxer 10.0  Wrestler 27.0  BJJ 20.0  max 27.0
BODY/FIRST/rec4         Boxer 24.0  Kickboxer 26.0  Wrestler 11.5  BJJ 4.0  max 26.0
MAX/COVER/rec4          Boxer 16.0  Kickboxer 19.0  Wrestler 25.5  BJJ 14.0  max 25.5
SUB/FIRST/rec4/READ     Boxer 25.0  Kickboxer 11.0  Wrestler 23.0  BJJ 21.5  max 25.0
```
- best always Guard plan on the grid: BODY/GUARD/rec4/READ 39.0
- best always Basic Cover plan on the grid: BODY/COVER/rec4 38.0
- best always Read the first attack plan on the grid: SETUP/FIRST/rec4/READ 33.0
- best never answer plan on the grid: BODY/NEVER/rec4 18.0

## The picked plans re-run on fresh seeds on V14F (v LOOKAHEAD, n=400 a deck)

```
LOOKAHEAD               Boxer 49.1  Kickboxer 47.8  Wrestler 50.5  BJJ 44.8  max 50.5
BODY/COVER/rec4         Boxer 43.3  Kickboxer 25.8  Wrestler 11.6  BJJ 7.5  max 43.3
BODY/FIRST/rec4/READ    Boxer 39.1  Kickboxer 25.6  Wrestler 12.6  BJJ 7.4  max 39.1
BODY/COVER/rec4/READ    Boxer 38.8  Kickboxer 31.8  Wrestler 12.9  BJJ 8.1  max 38.8
BODY/GUARD/rec4         Boxer 37.0  Kickboxer 31.0  Wrestler 11.6  BJJ 6.5  max 37.0
TD/GUARD/rec4           Boxer 17.8  Kickboxer 13.8  Wrestler 35.6  BJJ 22.6  max 35.6
BODY/GUARD/rec4/READ    Boxer 34.8  Kickboxer 34.8  Wrestler 14.9  BJJ 6.8  max 34.8
TD/COVER/rec4           Boxer 21.0  Kickboxer 12.5  Wrestler 32.3  BJJ 22.8  max 32.3
SUB/GUARD/rec4          Boxer 15.3  Kickboxer 11.3  Wrestler 31.0  BJJ 20.0  max 31.0
FEINT/FIRST/rec4/READ   Boxer 24.9  Kickboxer 27.8  Wrestler 20.8  BJJ 6.4  max 27.8
GREEDY                  Boxer 27.0  Kickboxer 26.8  Wrestler 27.5  BJJ 15.1  max 27.5
MAX/GUARD/rec4          Boxer 22.8  Kickboxer 23.5  Wrestler 25.9  BJJ 10.8  max 25.9
SETUP/FIRST/rec4/READ   Boxer 23.3  Kickboxer 24.4  Wrestler 11.3  BJJ 2.3  max 24.4
SUB/FIRST/rec4          Boxer 18.0  Kickboxer 10.5  Wrestler 23.1  BJJ 20.0  max 23.1
HEAD/GUARD/rec4         Boxer 14.8  Kickboxer 21.0  Wrestler 22.0  BJJ 11.1  max 22.0
HEAD/FIRST/rec4/READ    Boxer 19.3  Kickboxer 21.9  Wrestler 21.9  BJJ 8.1  max 21.9
FARM/FIRST/READ         Boxer 0.9  Kickboxer 5.3  Wrestler 8.4  BJJ 1.1  max 8.4
PASSIVE/FIRST/rec4/READ Boxer 0.4  Kickboxer 0.3  Wrestler 2.5  BJJ 0.6  max 2.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.1  Wrestler 1.4  BJJ 0.3  max 1.4
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/COVER/rec4 -5.9; Kickboxer BODY/GUARD/rec4/READ -13.0; Wrestler TD/GUARD/rec4 -14.9; BJJ TD/COVER/rec4 -22.0

## The picked plans re-run on fresh seeds on FINAL15 (v LOOKAHEAD, n=400 a deck)

```
LOOKAHEAD               Boxer 48.8  Kickboxer 55.4  Wrestler 51.7  BJJ 46.1  max 55.4
BODY/GUARD/rec4/READ    Boxer 38.5  Kickboxer 31.0  Wrestler 11.5  BJJ 7.5  max 38.5
TD/COVER/rec4           Boxer 16.3  Kickboxer 13.5  Wrestler 35.4  BJJ 26.6  max 35.4
TD/GUARD/rec4           Boxer 18.9  Kickboxer 18.0  Wrestler 34.4  BJJ 26.9  max 34.4
BODY/GUARD/rec4         Boxer 33.3  Kickboxer 31.0  Wrestler 10.3  BJJ 6.6  max 33.3
SETUP/FIRST/rec4/READ   Boxer 31.8  Kickboxer 26.3  Wrestler 14.6  BJJ 3.1  max 31.8
BODY/COVER/rec4/READ    Boxer 29.9  Kickboxer 31.6  Wrestler 14.9  BJJ 7.2  max 31.6
SUB/GUARD/rec4          Boxer 18.6  Kickboxer 15.4  Wrestler 30.8  BJJ 28.4  max 30.8
BODY/COVER/rec4         Boxer 30.5  Kickboxer 27.8  Wrestler 13.8  BJJ 7.4  max 30.5
BODY/FIRST/rec4/READ    Boxer 29.9  Kickboxer 24.1  Wrestler 15.6  BJJ 9.0  max 29.9
FEINT/FIRST/rec4/READ   Boxer 21.3  Kickboxer 17.8  Wrestler 27.8  BJJ 12.5  max 27.8
HEAD/GUARD/rec4         Boxer 17.0  Kickboxer 24.5  Wrestler 27.3  BJJ 11.8  max 27.3
HEAD/FIRST/rec4/READ    Boxer 17.5  Kickboxer 26.5  Wrestler 22.3  BJJ 11.1  max 26.5
GREEDY                  Boxer 21.5  Kickboxer 23.9  Wrestler 26.5  BJJ 16.6  max 26.5
MAX/GUARD/rec4          Boxer 19.3  Kickboxer 24.8  Wrestler 23.0  BJJ 12.5  max 24.8
SUB/FIRST/rec4          Boxer 16.8  Kickboxer 11.0  Wrestler 22.4  BJJ 22.3  max 22.4
FARM/FIRST/READ         Boxer 1.3  Kickboxer 6.3  Wrestler 8.6  BJJ 1.8  max 8.6
PASSIVE/FIRST/rec4/READ Boxer 0.1  Kickboxer 0.4  Wrestler 3.4  BJJ 0.6  max 3.4
FARM/BLOCK/READ         Boxer 0.3  Kickboxer 0.1  Wrestler 1.3  BJJ 0.4  max 1.3
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/GUARD/rec4/READ -10.2; Kickboxer BODY/COVER/rec4/READ -23.8; Wrestler TD/COVER/rec4 -16.4; BJJ SUB/GUARD/rec4 -17.8

## Policies on V14F (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | Reads earned | Reads spent | answers a bout | Basic Cover | Guard or specialist |
|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 10.0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| GREEDY | 20.1 | 0.00 | 0.00 | 6.58 | 3.50 | 3.08 |
| REACTIVE | 24.6 | 0.00 | 0.00 | 5.26 | 4.80 | 0.46 |
| LOOKAHEAD | 49.9 | 3.30 | 1.95 | 5.43 | 4.58 | 0.84 |
| FARM/FIRST/READ | 3.2 | 7.84 | 7.18 | 7.25 | 6.33 | 0.93 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 0.00 | 1.00 | 8.04 | 5.92 | 2.12 |
| BODY/GUARD/rec4/READ | 22.9 | 0.00 | 1.00 | 6.79 | 6.65 | 0.14 |
| MAX/COVER/rec4 | 18.3 | 0.00 | 0.00 | 6.65 | 6.65 | 0.00 |

## Policies on FINAL15 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | Reads earned | Reads spent | answers a bout | Basic Cover | Guard or specialist |
|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 10.7 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| GREEDY | 22.4 | 0.00 | 0.00 | 7.33 | 2.78 | 4.55 |
| REACTIVE | 29.9 | 0.00 | 0.00 | 6.52 | 2.42 | 4.10 |
| LOOKAHEAD | 49.8 | 3.85 | 2.34 | 6.47 | 2.66 | 3.81 |
| FARM/FIRST/READ | 4.6 | 8.04 | 7.61 | 8.02 | 6.95 | 1.07 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 0.00 | 1.00 | 8.69 | 6.43 | 2.25 |
| BODY/GUARD/rec4/READ | 22.1 | 0.00 | 1.00 | 7.67 | 0.00 | 7.67 |
| MAX/COVER/rec4 | 18.6 | 0.00 | 0.00 | 7.22 | 7.22 | 0.00 |

## Skill rows (seats swapped, 16 pairings x n=50)

| row (first bot's score) | V14F | FINAL15 |
|---|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 60.1 | 64.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 68.9 | 70.8 |
| LOOKAHEAD v GREEDY | 76.6 | 76.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 60.8 | 55.7 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 75.3 | 81.6 |
| GREEDY v RANDOM | 71.9 | 77.2 |
| LOOKAHEAD v RANDOM | 91.6 | 90.2 |
RESULT_ROW V14F bar 7/7 gates 9/10 answer max COVER 84.8 differ false
RESULT_ROW FINAL15 bar 7/7 gates 9/10 answer max GUARD 46.9 differ true
