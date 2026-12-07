# V15MIX1 full instrument on rules_v15.json (FINALV15)

Rows: E:/FightCamp/wt_tmp/V15MIX1 (deleted after this table was written). `MMA_ROWS=<rows> node proto/mmaduel/engine/v15/tablesv15.mjs FINALV15 --plans --turns`

### The V15MIX1 bars

| arm | gates >= 9/10 | each fighter 45-55 | strikers v grapplers 47-53 | no fighter beats all three | Read premium >= 8 | oracle >= 65 | best fixed plan <= 60 | finishes 45-60 | draws <= 2 | no answer above 60 | each meter worth 5+ (on v off; paired value) | bars passed | round 3 | Wrestler v BJJ |
|---|---|---|---|---|---|---|---|---|---|---|---|---:|---:|---:|
| FINALV15 | ok 10/10 | ok 47.3 / 50.3 / 53.0 / 49.4 | ok 47.6 | X Wrestler | ok 8.3 | ok 66.2 | ok 36.8 | ok 55.1 | ok 0.1 | ok Basic Cover 44.8 | X 61.0 (10.5) / 58.0 (6.8) / 51.8 (2.3) / 56.8 (7.2) | 9/11 | 67.8 | 53.5 |

### READCARD1 bar row

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| FINALV15 | ok 8.3 | ok 66.2 | ok 36.8 | ok 47.3 / 50.3 / 53.0 / 49.4 | ok 47.6 | ok 0.1 | ok 55.1 | 7/7 | 10/10 | 74.2 | 67.8 | 9.3 | 4.3 | TD/GUARD/rec4 Wrestler 36.8 |

### Release gates side by side

| gate | FINALV15 |
|---|---|
| Round 3 reached 60-80% | PASS 67.8 |
| KO+TKO+SUB 45-60% | PASS 55.1 |
| Decision 38-52% | PASS 44.8 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 53.0 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.6 |
| No pairing side > 60% | PASS Wrestler v Boxer 55.9 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/GUARD/rec4 33.0; Kickboxer BODY/GUARD/rec4/READ 35.2; Wrestler TD/GUARD/rec4 36.8; BJJ METER/FIRST/rec4/READ 28.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.3 (premium 8.3) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.2 |
| Each fighter 45-55% | PASS Boxer 47.3, Kickboxer 50.3, Wrestler 53.0, BJJ 49.4 |
| No fighter beats all three | FAIL Wrestler |
| Finish rate 25-60% | PASS 55.1 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes |
| First activator 47-53% (score) | PASS 53.0 |
| oracle v NOREAD >= 65 | PASS 66.2 |
| Read premium >= 8 | PASS 8.3 |
| release gates passed | 10/10 |
| READCARD1 bar passed | 7/7 |

### The answer as a choice (LOOKAHEAD v LOOKAHEAD pairs)

| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| FINALV15 | Basic Cover 44.8, Guard 42.3, specialist card 12.9 | ok 44.8 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 5.73 | 0.00 | 0.00 | 36.8 | 35.5 | 35.0 |

### Loops: Reads, round 3, finishes

| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |
|---|---:|---:|---:|---:|---:|---:|
| FINALV15 | 7.06 | 4.05 | 67.8 | 55.1 | 4.85 | 11.48 |

### The meters (mirror: his meter on v himself off; pays = pairs)

| arm | fighter | meter on v off (mirror) >= 55 | pays in >= 40% of his bouts (pairs) | reaches the cap | mean highest | pays a bout, by kind | Chop+LIMPING steps a bout |
|---|---|---:|---:|---:|---:|---|---:|
| FINALV15 | Boxer COMBO | ok 61.0 | ok 77.5 | 33.4 | 2.01 | dmg 1.62 |  |
| FINALV15 | Kickboxer CHOP | ok 58.0 | ok 45.5 | 23.2 | 1.48 | legs 2.16, step 0.26, slip 0.04 | 0.000 |
| FINALV15 | Wrestler CONTROL | X 51.8 | ok 92.8 | 51.7 | 2.22 | escape 3.32, drain 1.06 |  |
| FINALV15 | BJJ THREAT | ok 56.8 | ok 48.0 | 67.8 | 2.40 | sub 0.35, tried 0.16 |  |

### Fighters (row v column)

- FINALV15: Boxer [v Kickboxer 47.3, v Wrestler 44.1, v BJJ 47.6]; Kickboxer [v Boxer 52.7, v Wrestler 47.4, v BJJ 51.3]; Wrestler [v Boxer 55.9, v Kickboxer 52.6, v BJJ 53.5]; BJJ [v Boxer 52.4, v Kickboxer 48.7, v Wrestler 46.5]

#### Turn types on FINALV15

| turn type | answer | turns | damage taken a turn | hit back a turn |
|---|---|---:|---:|---:|
| many hits (2+ strikes) | Guard | 8167 | 3.67 | 0.00 |
| many hits (2+ strikes) | specialist card | 1908 | 2.46 | 3.00 |
| many hits (2+ strikes) | Basic Cover | 67 | 4.10 | 0.00 |
| one strike (dmg 2-4) | Basic Cover | 21665 | 0.83 | 0.00 |
| one strike (dmg 2-4) | Guard | 17166 | 1.25 | 0.00 |
| one strike (dmg 2-4) | specialist card | 8128 | 0.12 | 2.59 |
| one strike (dmg 2-4) | no answer | 745 | 1.99 | 0.00 |
| one big shot (dmg 5+) | Basic Cover | 7376 | 2.40 | 0.00 |
| one big shot (dmg 5+) | Guard | 495 | 3.46 | 0.00 |
| one big shot (dmg 5+) | specialist card | 208 | 0.05 | 2.89 |
| one big shot (dmg 5+) | no answer | 4 | 5.50 | 0.00 |

#### Fixed plans on FINALV15 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 47.3  Kickboxer 50.0  Wrestler 52.0  BJJ 42.8  max 52.0
TD/GUARD/rec4           Boxer 21.0  Kickboxer 15.2  Wrestler 36.8  BJJ 25.7  max 36.8
TD/COVER/rec4           Boxer 18.8  Kickboxer 18.0  Wrestler 35.5  BJJ 23.7  max 35.5
BODY/GUARD/rec4/READ    Boxer 32.3  Kickboxer 35.2  Wrestler 9.8  BJJ 5.8  max 35.2
SETUP/FIRST/rec4/READ   Boxer 27.3  Kickboxer 35.0  Wrestler 12.7  BJJ 3.5  max 35.0
BODY/GUARD/rec4         Boxer 33.0  Kickboxer 32.0  Wrestler 9.5  BJJ 5.7  max 33.0
BODY/COVER/rec4/READ    Boxer 32.8  Kickboxer 32.3  Wrestler 15.2  BJJ 5.5  max 32.8
BODY/COVER/rec4         Boxer 29.0  Kickboxer 32.0  Wrestler 11.3  BJJ 5.5  max 32.0
BODY/FIRST/rec4/READ    Boxer 31.7  Kickboxer 28.3  Wrestler 15.7  BJJ 7.2  max 31.7
METER/FIRST/rec4/READ   Boxer 21.0  Kickboxer 2.0  Wrestler 30.7  BJJ 28.5  max 30.7
GREEDY                  Boxer 25.7  Kickboxer 28.3  Wrestler 29.8  BJJ 14.7  max 29.8
MAX/COVER/rec4          Boxer 25.0  Kickboxer 27.3  Wrestler 29.3  BJJ 10.0  max 29.3
METER/FIRST/rec4        Boxer 21.7  Kickboxer 2.0  Wrestler 25.3  BJJ 28.0  max 28.0
FEINT/FIRST/rec4/READ   Boxer 27.7  Kickboxer 23.5  Wrestler 25.0  BJJ 7.7  max 27.7
BODY/FIRST/rec4         Boxer 25.3  Kickboxer 22.7  Wrestler 12.0  BJJ 5.0  max 25.3
FEINT/FIRST/rec4        Boxer 23.0  Kickboxer 22.0  Wrestler 18.8  BJJ 10.5  max 23.0
BODY/BLOCK/rec4/READ    Boxer 23.0  Kickboxer 19.0  Wrestler 6.0  BJJ 4.8  max 23.0
SUB/BLOCK/rec4/READ     Boxer 12.0  Kickboxer 8.3  Wrestler 22.2  BJJ 14.5  max 22.2
HEAD/FIRST/rec4         Boxer 17.0  Kickboxer 19.0  Wrestler 18.7  BJJ 8.7  max 19.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 5.7  Wrestler 9.3  BJJ 2.2  max 9.3
PASSIVE/FIRST/rec4/READ Boxer 0.2  Kickboxer 0.0  Wrestler 4.3  BJJ 0.7  max 4.3
FARM/BLOCK/READ         Boxer 0.3  Kickboxer 0.2  Wrestler 1.2  BJJ 0.5  max 1.2
```
RESULT_ROW FINALV15 bars 9/11 gates 10/10 all false