## Release gates and the bars on FINAL15

| gate | FINAL15 |
|---|---|
| Round 3 reached 60-80% | PASS 62.4 |
| KO+TKO+SUB 45-60% | FAIL 60.1 |
| Decision 38-52% | PASS 39.8 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 49.1 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.2 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 39.5; Kickboxer FEINT/FIRST/rec4/READ 28.0; Wrestler TD/FIRST/rec4/READ 35.3; BJJ METER/FIRST/rec4/READ 25.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.7 (premium 8.7) |
| LOOKAHEAD v GREEDY >= 65% | PASS 71.9 |
| Each fighter 45-55% | PASS Boxer 50.5, Kickboxer 48.6, Wrestler 53.9, BJJ 47.0 |
| No fighter beats all three | FAIL Wrestler |
| Finish rate 25-60% | FAIL 60.1 |
| Most finishes in rounds 2-3 | PASS 77.4% of finishes |
| First activator 47-53% (score) | FAIL 53.8 |
| oracle v NOREAD >= 65 | FAIL 63.1 |
| Read premium >= 8 | PASS 8.7 |
| release gates passed | 8/10 |
| READCARD1 bar passed | 5/7 |

## The bar row

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| FINAL15 | ok 8.7 | X 63.1 | ok 39.5 | ok 50.5 / 48.6 / 53.9 / 47.0 | ok 49.1 | ok 0.1 | X 60.1 | 5/7 | 8/10 | 71.9 | 62.4 | 7.0 | 2.7 | BODY/FIRST/rec4/READ Boxer 39.5 |

## Fighters (row v column)

- FINAL15: Boxer [v Kickboxer 55.8, v Wrestler 43.8, v BJJ 52.5]; Kickboxer [v Boxer 44.2, v Wrestler 45.6, v BJJ 54.7]; Wrestler [v Boxer 56.2, v Kickboxer 54.4, v BJJ 54.9]; BJJ [v Boxer 47.5, v Kickboxer 45.3, v Wrestler 45.1]

## The meters: each style v himself, his meter on in one seat (mirror, seats alternated)

| fighter | meter | n | his meter on v himself off | the same seeds, meters off (control) | meter value (paired) | meter value (raw: on - 50) | pays in the mirror | finishes in the mirror |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Boxer | COMBO | 1000 | 58.3 | 49.4 | 8.9 | 8.3 | 75.1 | 99.3 |
| Kickboxer | CHOP | 1000 | 60.6 | 52.7 | 7.9 | 10.6 | 50.6 | 89.3 |
| Wrestler | CONTROL | 1000 | 53.7 | 48.4 | 5.3 | 3.7 | 86.7 | 11.1 |
| BJJ | THREAT | 1000 | 57.0 | 49.8 | 7.2 | 7.0 | 43.7 | 21.5 |


## The meters in the four-fighter pairs

| arm | fighter | meter on v off (mirror) >= 55 | pays in >= 40% of his bouts (pairs) | reaches the cap | mean highest | pays a bout, by kind | Chop+LIMPING steps a bout |
|---|---|---:|---:|---:|---:|---|---:|
| FINAL15 | Boxer COMBO | ok 58.3 | ok 71.6 | 17.4 | 1.70 | dmg 1.25 |  |
| FINAL15 | Kickboxer CHOP | ok 60.6 | ok 42.4 | 19.6 | 1.40 | legs 2.01, step 0.40, slip 0.04 | 0.001 |
| FINAL15 | Wrestler CONTROL | X 53.7 | ok 91.4 | 54.3 | 2.21 | escape 2.90, drain 2.67, ride 0.56 |  |
| FINAL15 | BJJ THREAT | ok 57.0 | ok 45.9 | 67.4 | 2.39 | sub 0.35, tried 0.14 |  |

## The picked plans re-run on fresh seeds (n=300 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 52.7  Kickboxer 42.0  Wrestler 54.7  BJJ 43.0  max 54.7
BODY/FIRST/rec4/READ    Boxer 39.5  Kickboxer 28.0  Wrestler 12.7  BJJ 6.7  max 39.5
GREEDY                  Boxer 29.7  Kickboxer 28.3  Wrestler 37.0  BJJ 12.2  max 37.0
TD/FIRST/rec4/READ      Boxer 19.0  Kickboxer 15.7  Wrestler 35.3  BJJ 17.0  max 35.3
FEINT/FIRST/rec4/READ   Boxer 32.3  Kickboxer 28.0  Wrestler 24.7  BJJ 6.5  max 32.3
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 22.3  Wrestler 11.7  BJJ 5.0  max 32.0
METER/FIRST/rec4/READ   Boxer 22.7  Kickboxer 1.0  Wrestler 31.7  BJJ 25.5  max 31.7
TD/FIRST/rec4           Boxer 19.3  Kickboxer 8.7  Wrestler 31.7  BJJ 17.8  max 31.7
METER/FIRST/rec4        Boxer 22.7  Kickboxer 2.3  Wrestler 31.7  BJJ 24.7  max 31.7
SUB/FIRST/rec4          Boxer 24.2  Kickboxer 9.0  Wrestler 30.7  BJJ 14.7  max 30.7
SUB/FIRST/rec4/READ     Boxer 25.0  Kickboxer 10.7  Wrestler 30.0  BJJ 22.7  max 30.0
MAX/FIRST/rec4/READ     Boxer 24.7  Kickboxer 25.7  Wrestler 28.5  BJJ 9.3  max 28.5
SETUP/FIRST/rec4/READ   Boxer 28.3  Kickboxer 23.8  Wrestler 11.0  BJJ 2.5  max 28.3
HEAD/FIRST/rec4         Boxer 19.7  Kickboxer 16.7  Wrestler 27.8  BJJ 7.8  max 27.8
BODY/BLOCK/rec4/READ    Boxer 27.3  Kickboxer 16.8  Wrestler 7.7  BJJ 4.0  max 27.3
CLINCH/FIRST/rec4       Boxer 26.3  Kickboxer 6.0  Wrestler 19.0  BJJ 4.5  max 26.3
METER/BLOCK/rec4        Boxer 18.0  Kickboxer 1.0  Wrestler 26.0  BJJ 16.3  max 26.0
HEAD/BLOCK/rec4         Boxer 15.3  Kickboxer 13.7  Wrestler 17.7  BJJ 4.8  max 17.7
FARM/FIRST/READ         Boxer 0.5  Kickboxer 4.7  Wrestler 7.0  BJJ 1.2  max 7.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.2  Wrestler 2.7  BJJ 0.7  max 2.7
FARM/BLOCK/READ         Boxer 0.3  Kickboxer 0.2  Wrestler 1.2  BJJ 0.2  max 1.2
```

## The whole fixed grid on FINAL15 (92 plans, n=50 a deck v LOOKAHEAD; the 20 best by their best deck)

```
SUB/FIRST/rec4/READ     Boxer 18.0  Kickboxer 12.0  Wrestler 42.0  BJJ 13.0  max 42.0
BODY/FIRST/rec4/READ    Boxer 40.0  Kickboxer 16.0  Wrestler 7.0  BJJ 5.0  max 40.0
METER/FIRST/rec4/READ   Boxer 32.0  Kickboxer 6.0  Wrestler 40.0  BJJ 30.0  max 40.0
TD/FIRST/rec4           Boxer 24.0  Kickboxer 10.0  Wrestler 39.0  BJJ 6.0  max 39.0
HEAD/FIRST/rec4         Boxer 38.0  Kickboxer 6.0  Wrestler 16.0  BJJ 4.0  max 38.0
MAX/FIRST/rec4/READ     Boxer 14.0  Kickboxer 14.0  Wrestler 36.0  BJJ 4.0  max 36.0
TD/FIRST/rec4/READ      Boxer 24.0  Kickboxer 14.0  Wrestler 36.0  BJJ 18.0  max 36.0
FEINT/FIRST/rec4/READ   Boxer 33.0  Kickboxer 36.0  Wrestler 20.0  BJJ 6.0  max 36.0
SUB/FIRST/rec4          Boxer 18.0  Kickboxer 6.0  Wrestler 34.0  BJJ 20.0  max 34.0
CLINCH/FIRST/rec4       Boxer 34.0  Kickboxer 4.0  Wrestler 22.0  BJJ 0.0  max 34.0
SETUP/FIRST/rec4/READ   Boxer 33.0  Kickboxer 22.0  Wrestler 17.0  BJJ 2.0  max 33.0
HEAD/BLOCK/rec4         Boxer 26.0  Kickboxer 19.0  Wrestler 32.0  BJJ 0.0  max 32.0
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 16.0  Wrestler 10.0  BJJ 4.0  max 32.0
BODY/BLOCK/rec4/READ    Boxer 32.0  Kickboxer 22.0  Wrestler 8.0  BJJ 4.0  max 32.0
SUB/BLOCK/rec4/READ     Boxer 16.0  Kickboxer 4.0  Wrestler 32.0  BJJ 18.0  max 32.0
MAX/BLOCK/rec4          Boxer 14.0  Kickboxer 16.0  Wrestler 30.0  BJJ 12.0  max 30.0
CLINCH/BIG/rec4         Boxer 30.0  Kickboxer 6.0  Wrestler 10.0  BJJ 4.0  max 30.0
FEINT/BLOCK/rec4        Boxer 22.0  Kickboxer 22.0  Wrestler 30.0  BJJ 0.0  max 30.0
TD/BLOCK/rec0           Boxer 18.0  Kickboxer 4.0  Wrestler 30.0  BJJ 8.0  max 30.0
BODY/BLOCK/rec0         Boxer 30.0  Kickboxer 20.0  Wrestler 10.0  BJJ 0.0  max 30.0
```

## Policies on FINAL15 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; the policy seat)

| policy | score v LOOKAHEAD | Reads spent a bout | his meter paid in | his meter highest |
|---|---:|---:|---:|---:|
| METER/FIRST/rec4/READ | 21.9 | 1.00 | 46.3 | 1.61 |
| HEAD/NEVER/rec4 | 11.4 | 0.00 | 34.0 | 1.14 |
| GREEDY | 23.5 | 0.00 | 47.4 | 1.62 |
| REACTIVE | 26.7 | 0.00 | 46.6 | 1.63 |
| LOOKAHEAD | 48.6 | 1.59 | 61.6 | 1.94 |
| FARM/FIRST/READ | 3.5 | 6.91 | 2.1 | 0.07 |
| PASSIVE/FIRST/rec4/READ | 1.1 | 1.00 | 2.0 | 0.06 |

## Skill rows on FINAL15 (seats swapped, 16 pairings x n=50; the first bot's score)

| row | score |
|---|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 58.7 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 63.1 |
| LOOKAHEAD v GREEDY | 71.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 60.0 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 72.5 |
| GREEDY v RANDOM | 73.7 |
| LOOKAHEAD v RANDOM | 91.9 |
