# GUARDPOOL1 screening: every arm (pairs 16 x n=150, Read rows 3 x 16 x n=50, 24 plans x 4 decks x n=100 v LOOKAHEAD)

Seeds: READCARD1's (seed name ALL3_SPEC); V14 = v14 with the same bots and the extra Guard / Basic Cover plans. Rows in
E:/FightCamp/wt_tmp/GUARDPOOL1 (outside the repo). Arm names: see docs/GUARDPOOL1_RESULT.md ("The arms").
A4+H1 is left out: it is the same game as A3+H1 bout for bout (no turn holds a fourth hit), its pairs matched A3+H1's exactly.

### The bar (READCARD1 bar + release gates)

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V14 | ok 10.1 | ok 68.9 | ok 43.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 0.2 | ok 56.3 | 7/7 | 9/10 | 76.6 | 67.9 | 9.5 | 2.0 | BODY/GUARD/rec4/READ Boxer 43.0 |
| C | X 5.9 | X 63.4 | ok 54.0 | X 56.5 / 52.6 / 46.5 / 44.3 | X 59.1 | ok 0.1 | ok 55.8 | 3/7 | 8/10 | 75.1 | 71.0 | 9.0 | 2.0 | BODY/COVER/rec4/READ Boxer 54.0 |
| B1 | X 6.4 | ok 65.3 | ok 41.0 | X 43.6 / 52.3 / 53.6 / 50.5 | X 45.9 | ok 0.2 | ok 49.2 | 4/7 | 7/10 | 79.2 | 76.0 | 13.0 | 2.0 | TD/COVER/rec4 Wrestler 41.0 |
| B2 | ok 8.9 | X 63.0 | ok 46.0 | X 32.3 / 54.5 / 58.9 / 54.3 | X 36.8 | ok 0.3 | X 43.6 | 3/7 | 5/10 | 78.5 | 80.2 | 14.5 | 2.0 | TD/COVER/rec4 Wrestler 46.0 |
| D2 | ok 9.4 | ok 65.4 | ok 48.5 | X 32.8 / 44.6 / 60.2 / 62.4 | X 27.4 | ok 0.4 | X 37.5 | 4/7 | 5/10 | 78.5 | 81.9 | 7.5 | 1.0 | SUB/GUARD/rec4 BJJ 48.5 |
| D3 | X 6.9 | X 58.8 | ok 59.5 | X 23.9 / 41.7 / 67.8 / 66.7 | X 15.6 | ok 0.6 | X 22.2 | 2/7 | 5/10 | 78.5 | 91.4 | 21.0 | 2.5 | SUB/GUARD/rec4 BJJ 59.5 |
| D4 | X 6.6 | X 57.0 | X 65.0 | X 19.8 / 39.1 / 70.9 / 70.2 | X 8.9 | ok 1.0 | X 16.8 | 1/7 | 4/10 | 79.0 | 93.1 | 29.0 | 4.0 | TD/GUARD/rec4 Wrestler 65.0 |
| A2 | ok 12.1 | X 63.2 | ok 46.5 | X 35.6 / 53.1 / 57.2 / 54.1 | X 38.7 | ok 0.2 | X 35.8 | 3/7 | 5/10 | 80.9 | 83.3 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 46.5 |
| A3 | ok 10.6 | X 56.7 | ok 51.0 | X 27.8 / 46.8 / 64.4 / 61.1 | X 24.5 | ok 0.6 | X 20.6 | 3/7 | 5/10 | 82.3 | 93.0 | 13.5 | 2.5 | TD/GUARD/rec4 Wrestler 51.0 |
| A4 | ok 8.3 | X 58.9 | X 61.5 | X 22.1 / 43.5 / 69.9 / 64.5 | X 15.6 | ok 1.3 | X 12.0 | 2/7 | 4/10 | 85.4 | 95.6 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 61.5 |
| AZ5 | ok 15.8 | ok 76.1 | ok 34.0 | X 30.1 / 54.5 / 61.0 / 54.5 | X 34.6 | ok 1.4 | X 12.7 | 4/7 | 5/10 | 84.3 | 93.5 | 12.0 | 2.5 | TD/COVER/rec4 Wrestler 34.0 |
| A3+H2 | ok 11.1 | X 61.4 | ok 45.5 | X 28.2 / 54.2 / 60.9 / 56.7 | X 32.4 | ok 0.2 | X 30.3 | 3/7 | 5/10 | 82.9 | 87.9 | 12.5 | 2.5 | TD/GUARD/rec4 Wrestler 45.5 |
| A4+H2 | ok 13.4 | X 60.5 | ok 47.5 | X 25.5 / 53.2 / 62.8 / 58.5 | X 28.7 | ok 0.4 | X 26.4 | 3/7 | 5/10 | 83.4 | 89.6 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 47.5 |
| A3+H1 | ok 15.4 | ok 67.9 | ok 42.0 | X 40.2 / 53.4 / 56.0 / 50.5 | X 43.5 | ok 0.2 | ok 49.7 | 5/7 | 8/10 | 78.9 | 74.6 | 12.0 | 1.5 | TD/COVER/rec4 Wrestler 42.0 |
| D3+H1 | ok 14.7 | ok 72.8 | ok 44.0 | X 36.0 / 47.9 / 55.3 / 60.7 | X 34.0 | ok 0.1 | ok 55.4 | 5/7 | 8/10 | 77.3 | 72.0 | 4.5 | 1.0 | TD/GUARD/rec4 Wrestler 44.0 |
| A3+H1+CW1 | ok 15.6 | ok 67.3 | ok 39.0 | X 38.8 / 52.3 / 56.8 / 52.1 | X 41.1 | ok 0.2 | ok 51.6 | 5/7 | 8/10 | 78.4 | 72.9 | 7.5 | 1.0 | TD/GUARD/rec4 Wrestler 39.0 |
| A3+H1+GC1 | ok 16.0 | ok 67.6 | ok 41.0 | X 39.6 / 55.4 / 54.3 / 50.6 | X 45.0 | ok 0.3 | ok 48.6 | 5/7 | 8/10 | 78.2 | 75.1 | 14.0 | 1.5 | TD/GUARD/rec4 Wrestler 41.0 |
| A3+H1+GC2 | ok 14.4 | ok 70.4 | ok 38.0 | X 39.7 / 55.0 / 55.5 / 49.8 | X 44.8 | ok 0.2 | ok 48.2 | 5/7 | 8/10 | 77.4 | 75.9 | 11.5 | 1.5 | TD/COVER/rec4 Wrestler 38.0 |
| A3+H1+GC1+C | ok 12.8 | ok 66.3 | ok 47.5 | ok 53.5 / 50.7 / 49.0 / 46.8 | X 54.2 | ok 0.3 | ok 50.0 | 6/7 | 9/10 | 74.8 | 74.3 | 15.0 | 1.5 | BODY/COVER/rec4 Boxer 47.5 |
| A3+H1+GC1+CW1 | ok 14.6 | ok 68.4 | ok 39.0 | X 39.3 / 52.6 / 55.6 / 52.5 | X 41.9 | ok 0.3 | ok 50.7 | 5/7 | 8/10 | 77.6 | 74.1 | 9.5 | 1.0 | BODY/COVER/rec4/READ Kickboxer 39.0 |
| A2+H1+GC1 | ok 15.6 | ok 68.0 | ok 41.0 | X 43.3 / 53.4 / 54.0 / 49.4 | X 46.6 | ok 0.3 | ok 50.1 | 5/7 | 8/10 | 77.3 | 75.0 | 14.0 | 1.5 | TD/GUARD/rec4 Wrestler 41.0 |
| A2+H1+GC1+CW1 | ok 13.6 | ok 67.5 | ok 40.0 | X 41.4 / 51.9 / 55.3 / 51.4 | X 43.3 | ok 0.3 | ok 51.7 | 5/7 | 8/10 | 76.6 | 73.4 | 9.5 | 1.0 | BODY/COVER/rec4/READ Kickboxer 40.0 |
| A3+H1+GC2+CALL | ok 12.4 | ok 68.9 | ok 50.0 | X 51.0 / 56.1 / 48.6 / 44.3 | X 57.2 | ok 0.2 | X 60.1 | 4/7 | 7/10 | 72.9 | 67.4 | 13.5 | 1.5 | BODY/COVER/rec4/READ Kickboxer 50.0 |
| A3+H1+GC2+BOXA5 | ok 14.8 | ok 70.8 | ok 42.0 | ok 48.4 / 50.6 / 53.0 / 48.0 | ok 49.0 | ok 0.1 | ok 51.0 | 7/7 | 10/10 | 76.8 | 74.3 | 11.5 | 1.5 | BODY/GUARD/rec4/READ Boxer 42.0 |
| A3+H1+GC2+BOXP5 | ok 13.1 | ok 68.1 | X 61.0 | X 62.1 / 46.8 / 48.9 / 42.3 | X 58.8 | ok 0.0 | ok 57.9 | 4/7 | 7/10 | 76.2 | 65.2 | 10.5 | 1.5 | BODY/COVER/rec4 Boxer 61.0 |

### The answer as a choice (LOOKAHEAD v LOOKAHEAD pairs)

| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| V14 | Basic Cover 84.8, specialist card 15.2 | X 84.8 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 0.00 | 43.0 | 35.0 | 40.0 |
| C | Basic Cover 89.3, specialist card 10.7 | X 89.3 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 1.17 | 53.0 | 54.0 | 42.0 |
| B1 | Basic Cover 84.0, specialist card 16.0 | X 84.0 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 2.11 | 0.00 | 38.0 | 41.0 | 36.0 |
| B2 | Basic Cover 83.7, specialist card 16.3 | X 83.7 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 3.08 | 0.00 | 41.0 | 46.0 | 34.0 |
| D2 | Basic Cover (a Guard) 84.1, specialist card 15.9 | X 84.1 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 10.52 | 0.00 | 0.00 | 48.5 | 42.0 | 46.0 |
| D3 | Basic Cover (a Guard) 89.0, specialist card 11.0 | X 89.0 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 16.24 | 0.00 | 0.00 | 59.5 | 51.0 | 44.0 |
| D4 | Basic Cover (a Guard) 90.8, specialist card 9.2 | X 90.8 | Basic Cover (a Guard) / Basic Cover (a Guard) | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 19.29 | 0.00 | 0.00 | 65.0 | 57.5 | 50.0 |
| A2 | Guard 58.4, Basic Cover 30.6, specialist card 11.0 | ok 58.4 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 11.06 | 0.00 | 0.00 | 46.5 | 34.5 | 36.0 |
| A3 | Guard 66.6, Basic Cover 25.2, specialist card 8.2 | X 66.6 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 17.67 | 0.00 | 0.00 | 51.0 | 35.0 | 35.0 |
| A4 | Guard 69.4, Basic Cover 23.8, specialist card 6.7 | X 69.4 | Guard / Guard | Guard / specialist card (big: Guard / specialist card) | no | - | 21.38 | 0.00 | 0.00 | 61.5 | 36.0 | 35.0 |
| AZ5 | zone Guard 67.7, Basic Cover 26.0, specialist card 6.3 | X 67.7 | zone Guard / specialist card | zone Guard / specialist card (big: zone Guard / specialist card) | no | 17.8% | 18.11 | 0.00 | 0.00 | 27.0 | 34.0 | 28.0 |
| A3+H2 | Guard 59.7, Basic Cover 29.8, specialist card 10.5 | ok 59.7 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 12.50 | 0.00 | 0.00 | 45.5 | 32.5 | 36.0 |
| A4+H2 | Guard 60.3, Basic Cover 29.1, specialist card 10.6 | X 60.3 | Guard / Guard | Guard / specialist card (big: Guard / specialist card) | no | - | 13.00 | 0.00 | 0.00 | 47.5 | 33.5 | 34.0 |
| A3+H1 | Basic Cover 60.3, Guard 25.3, specialist card 14.4 | X 60.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 3.11 | 0.00 | 0.00 | 38.5 | 42.0 | 37.0 |
| D3+H1 | Basic Cover (a Guard) 78.9, specialist card 21.1 | X 78.9 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 5.50 | 0.00 | 0.00 | 44.0 | 35.0 | 39.0 |
| A3+H1+CW1 | Basic Cover 48.7, Guard 36.3, specialist card 15.0 | ok 48.7 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 3.90 | 0.00 | 0.00 | 39.0 | 38.0 | 37.0 |
| A3+H1+GC1 | Basic Cover 58.3, Guard 27.5, specialist card 14.2 | ok 58.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 4.20 | 0.00 | 0.00 | 41.0 | 36.0 | 34.0 |
| A3+H1+GC2 | Basic Cover 43.7, Guard 42.6, specialist card 13.8 | ok 43.7 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 6.32 | 0.00 | 0.00 | 37.0 | 38.0 | 36.0 |
| A3+H1+GC1+C | Basic Cover 80.3, specialist card 11.6, Guard 8.2 | X 80.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 1.56 | 0.00 | 2.33 | 33.0 | 47.5 | 38.5 |
| A3+H1+GC1+CW1 | Basic Cover 45.9, Guard 39.3, specialist card 14.8 | ok 45.9 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 5.12 | 0.00 | 0.00 | 35.0 | 39.0 | 30.0 |
| A2+H1+GC1 | Basic Cover 58.6, Guard 27.2, specialist card 14.3 | ok 58.6 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 4.09 | 0.00 | 0.00 | 41.0 | 35.0 | 34.0 |
| A2+H1+GC1+CW1 | Basic Cover 46.1, Guard 39.2, specialist card 14.7 | ok 46.1 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 5.01 | 0.00 | 0.00 | 35.0 | 40.0 | 31.0 |
| A3+H1+GC2+CALL | Basic Cover 38.4, Guard 33.6, specialist card 28.0 | ok 38.4 | Guard / specialist card | specialist card / specialist card (big: Basic Cover / specialist card) | yes | - | 2.50 | 0.00 | 5.04 | 48.0 | 50.0 | 40.5 |
| A3+H1+GC2+BOXA5 | Guard 46.6, Basic Cover 40.5, specialist card 12.8 | ok 46.6 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 6.84 | 0.00 | 0.00 | 42.0 | 33.0 | 36.0 |
| A3+H1+GC2+BOXP5 | Basic Cover 45.6, Guard 40.5, specialist card 14.0 | ok 45.6 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 5.55 | 0.00 | 0.00 | 59.0 | 61.0 | 52.0 |

### Loops: Reads, round 3, finishes

| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |
|---|---:|---:|---:|---:|---:|---:|
| V14 | 6.63 | 3.90 | 67.9 | 56.3 | 0.00 | 10.96 |
| C | 6.40 | 3.36 | 71.0 | 55.8 | 0.00 | 10.92 |
| B1 | 7.50 | 4.58 | 76.0 | 49.2 | 0.00 | 11.67 |
| B2 | 8.11 | 5.07 | 80.2 | 43.6 | 0.00 | 12.27 |
| D2 | 8.33 | 5.32 | 81.9 | 37.5 | 7.82 | 9.30 |
| D3 | 9.52 | 6.42 | 91.4 | 22.2 | 9.55 | 10.74 |
| D4 | 10.10 | 7.05 | 93.1 | 16.8 | 10.40 | 11.45 |
| A2 | 8.64 | 5.67 | 83.3 | 35.8 | 8.02 | 13.73 |
| A3 | 9.91 | 6.82 | 93.0 | 20.6 | 10.24 | 15.38 |
| A4 | 10.47 | 7.43 | 95.6 | 12.0 | 11.29 | 16.26 |
| AZ5 | 9.79 | 6.61 | 93.5 | 12.7 | 9.86 | 14.55 |
| A3+H2 | 9.21 | 6.16 | 87.9 | 30.3 | 8.63 | 14.46 |
| A4+H2 | 9.49 | 6.35 | 89.6 | 26.4 | 8.97 | 14.87 |
| A3+H1 | 7.76 | 4.84 | 74.6 | 49.7 | 3.24 | 12.82 |
| D3+H1 | 7.39 | 4.36 | 72.0 | 55.4 | 7.20 | 9.13 |
| A3+H1+CW1 | 7.73 | 4.87 | 72.9 | 51.6 | 4.50 | 12.39 |
| A3+H1+GC1 | 7.80 | 4.87 | 75.1 | 48.6 | 3.53 | 12.86 |
| A3+H1+GC2 | 7.90 | 4.93 | 75.9 | 48.2 | 5.57 | 13.09 |
| A3+H1+GC1+C | 7.19 | 3.97 | 74.3 | 50.0 | 0.96 | 11.80 |
| A3+H1+GC1+CW1 | 7.81 | 4.90 | 74.1 | 50.7 | 4.90 | 12.47 |
| A2+H1+GC1 | 7.70 | 4.77 | 75.0 | 50.1 | 3.45 | 12.69 |
| A2+H1+GC1+CW1 | 7.72 | 4.83 | 73.4 | 51.7 | 4.83 | 12.31 |
| A3+H1+GC2+CALL | 7.10 | 4.03 | 67.4 | 60.1 | 1.69 | 5.04 |
| A3+H1+GC2+BOXA5 | 7.72 | 4.74 | 74.3 | 51.0 | 6.02 | 12.91 |
| A3+H1+GC2+BOXP5 | 7.05 | 4.29 | 65.2 | 57.9 | 4.78 | 11.80 |

### Release gates side by side

| gate | V14 | C | B1 | B2 | D2 | D3 | D4 | A2 | A3 | A4 | AZ5 | A3+H2 | A4+H2 | A3+H1 | D3+H1 | A3+H1+CW1 | A3+H1+GC1 | A3+H1+GC2 | A3+H1+GC1+C | A3+H1+GC1+CW1 | A2+H1+GC1 | A2+H1+GC1+CW1 | A3+H1+GC2+CALL | A3+H1+GC2+BOXA5 | A3+H1+GC2+BOXP5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.9 | PASS 71.0 | PASS 76.0 | FAIL 80.2 | FAIL 81.9 | FAIL 91.4 | FAIL 93.1 | FAIL 83.3 | FAIL 93.0 | FAIL 95.6 | FAIL 93.5 | FAIL 87.9 | FAIL 89.6 | PASS 74.6 | PASS 72.0 | PASS 72.9 | PASS 75.1 | PASS 75.9 | PASS 74.3 | PASS 74.1 | PASS 75.0 | PASS 73.4 | PASS 67.4 | PASS 74.3 | PASS 65.2 |
| KO+TKO+SUB 45-60% | PASS 56.3 | PASS 55.8 | PASS 49.2 | FAIL 43.6 | FAIL 37.5 | FAIL 22.2 | FAIL 16.8 | FAIL 35.8 | FAIL 20.6 | FAIL 12.0 | FAIL 12.7 | FAIL 30.3 | FAIL 26.4 | PASS 49.7 | PASS 55.4 | PASS 51.6 | PASS 48.6 | PASS 48.2 | PASS 50.0 | PASS 50.7 | PASS 50.1 | PASS 51.7 | FAIL 60.1 | PASS 51.0 | PASS 57.9 |
| Decision 38-52% | PASS 43.5 | PASS 44.1 | PASS 50.6 | FAIL 56.1 | FAIL 62.2 | FAIL 77.3 | FAIL 82.3 | FAIL 64.0 | FAIL 78.8 | FAIL 86.7 | FAIL 85.9 | FAIL 69.5 | FAIL 73.2 | PASS 50.1 | PASS 44.5 | PASS 48.2 | PASS 51.1 | PASS 51.7 | PASS 49.8 | PASS 49.0 | PASS 49.7 | PASS 48.0 | PASS 39.7 | PASS 48.9 | PASS 42.0 |
| Draws <= 2% | PASS 0.2 | PASS 0.1 | PASS 0.2 | PASS 0.3 | PASS 0.4 | PASS 0.6 | PASS 1.0 | PASS 0.2 | PASS 0.6 | PASS 1.3 | PASS 1.4 | PASS 0.2 | PASS 0.4 | PASS 0.2 | PASS 0.1 | PASS 0.2 | PASS 0.3 | PASS 0.2 | PASS 0.3 | PASS 0.3 | PASS 0.3 | PASS 0.3 | PASS 0.2 | PASS 0.1 | PASS 0.0 |
| First-activator decisive share <= 53% | FAIL 54.0 | PASS 52.7 | FAIL 54.1 | PASS 51.5 | PASS 52.7 | PASS 52.8 | PASS 51.4 | PASS 51.7 | PASS 52.3 | PASS 51.4 | PASS 52.8 | PASS 52.2 | PASS 51.9 | PASS 52.5 | PASS 51.9 | PASS 50.7 | PASS 51.7 | PASS 52.9 | PASS 52.2 | PASS 51.0 | PASS 52.1 | PASS 51.3 | PASS 52.7 | PASS 52.8 | PASS 52.6 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.3 | FAIL strikers 59.1 | FAIL strikers 45.9 | FAIL strikers 36.8 | FAIL strikers 27.4 | FAIL strikers 15.6 | FAIL strikers 8.9 | FAIL strikers 38.7 | FAIL strikers 24.5 | FAIL strikers 15.6 | FAIL strikers 34.6 | FAIL strikers 32.4 | FAIL strikers 28.7 | FAIL strikers 43.5 | FAIL strikers 34.0 | FAIL strikers 41.1 | FAIL strikers 45.0 | FAIL strikers 44.8 | FAIL strikers 54.2 | FAIL strikers 41.9 | FAIL strikers 46.6 | FAIL strikers 43.3 | FAIL strikers 57.2 | PASS strikers 49.0 | FAIL strikers 58.8 |
| No pairing side > 60% | PASS Boxer v BJJ 56.7 | FAIL Boxer v Wrestler 60.7 | FAIL Wrestler v Boxer 61.3 | FAIL Wrestler v Boxer 77.3 | FAIL Wrestler v Boxer 77.7 | FAIL Wrestler v Boxer 91.7 | FAIL Wrestler v Boxer 97.0 | FAIL Wrestler v Boxer 73.3 | FAIL Wrestler v Boxer 85.7 | FAIL Wrestler v Boxer 94.3 | FAIL Wrestler v Boxer 87.7 | FAIL Kickboxer v Boxer 84.2 | FAIL Wrestler v Boxer 90.3 | FAIL Wrestler v Boxer 68.7 | FAIL BJJ v Boxer 70.8 | FAIL Wrestler v Boxer 66.7 | FAIL Wrestler v Boxer 67.0 | FAIL Wrestler v Boxer 66.3 | PASS Kickboxer v BJJ 57.7 | FAIL Wrestler v Boxer 66.3 | FAIL Wrestler v Boxer 63.0 | FAIL Wrestler v Boxer 64.3 | FAIL Kickboxer v Wrestler 64.3 | PASS Wrestler v Boxer 56.7 | FAIL Boxer v BJJ 71.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/GUARD/rec4/READ 43.0; Kickboxer BODY/GUARD/rec4 33.0; Wrestler MAX/COVER/rec4 34.0; BJJ SUB/GUARD/rec4 29.0 | PASS Boxer BODY/COVER/rec4/READ 54.0; Kickboxer MAX/GUARD/rec4 38.0; Wrestler TD/GUARD/rec4 37.0; BJJ TD/GUARD/rec4 27.0 | PASS Boxer BODY/GUARD/rec4 31.0; Kickboxer BODY/GUARD/rec4 37.0; Wrestler TD/COVER/rec4 41.0; BJJ SUB/GUARD/rec4 30.0 | PASS Boxer BODY/GUARD/rec4 20.0; Kickboxer BODY/COVER/rec4/READ 37.0; Wrestler TD/COVER/rec4 46.0; BJJ SUB/GUARD/rec4 31.0 | PASS Boxer BODY/COVER/rec4/READ 31.0; Kickboxer BODY/COVER/rec4/READ 42.0; Wrestler TD/GUARD/rec4 43.0; BJJ SUB/GUARD/rec4 48.5 | PASS Boxer BODY/COVER/rec4 30.0; Kickboxer SETUP/FIRST/rec4/READ 40.5; Wrestler TD/GUARD/rec4 52.0; BJJ SUB/GUARD/rec4 59.5 | FAIL Boxer SETUP/FIRST/rec4/READ 30.5; Kickboxer SETUP/FIRST/rec4/READ 40.0; Wrestler TD/GUARD/rec4 65.0; BJJ SUB/GUARD/rec4 61.5 | PASS Boxer BODY/GUARD/rec4/READ 32.0; Kickboxer BODY/GUARD/rec4/READ 34.0; Wrestler TD/GUARD/rec4 46.5; BJJ SUB/GUARD/rec4 32.5 | PASS Boxer BODY/GUARD/rec4/READ 28.0; Kickboxer MAX/GUARD/rec4 36.0; Wrestler TD/GUARD/rec4 51.0; BJJ SUB/GUARD/rec4 47.5 | FAIL Boxer BODY/GUARD/rec4/READ 32.5; Kickboxer MAX/GUARD/rec4 34.0; Wrestler TD/GUARD/rec4 61.5; BJJ SUB/GUARD/rec4 55.5 | PASS Boxer TD/COVER/rec4 16.0; Kickboxer SETUP/FIRST/rec4/READ 25.0; Wrestler TD/COVER/rec4 34.0; BJJ SUB/FIRST/rec4/READ 26.0 | PASS Boxer BODY/GUARD/rec4 25.5; Kickboxer BODY/GUARD/rec4/READ 34.0; Wrestler TD/GUARD/rec4 45.5; BJJ SUB/GUARD/rec4 38.5 | PASS Boxer SETUP/FIRST/rec4/READ 16.0; Kickboxer BODY/GUARD/rec4/READ 39.0; Wrestler TD/GUARD/rec4 47.5; BJJ SUB/GUARD/rec4 42.5 | PASS Boxer SETUP/FIRST/rec4/READ 35.0; Kickboxer SETUP/FIRST/rec4/READ 37.0; Wrestler TD/COVER/rec4 42.0; BJJ SUB/FIRST/rec4/READ 27.0 | PASS Boxer BODY/GUARD/rec4 26.5; Kickboxer BODY/COVER/rec4/READ 35.0; Wrestler TD/GUARD/rec4 44.0; BJJ SUB/GUARD/rec4 40.0 | PASS Boxer BODY/COVER/rec4 30.0; Kickboxer BODY/COVER/rec4/READ 38.0; Wrestler TD/GUARD/rec4 39.0; BJJ SUB/FIRST/rec4/READ 30.0 | PASS Boxer SETUP/FIRST/rec4/READ 32.0; Kickboxer BODY/COVER/rec4/READ 36.0; Wrestler TD/GUARD/rec4 41.0; BJJ TD/FIRST/rec4/READ 29.0 | PASS Boxer BODY/GUARD/rec4/READ 34.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.0; BJJ TD/FIRST/rec4/READ 32.0 | PASS Boxer BODY/COVER/rec4 47.5; Kickboxer BODY/COVER/rec4/READ 43.5; Wrestler TD/COVER/rec4 45.0; BJJ SUB/FIRST/rec4/READ 24.0 | PASS Boxer BODY/COVER/rec4 31.0; Kickboxer BODY/COVER/rec4/READ 39.0; Wrestler TD/GUARD/rec4 35.0; BJJ TD/GUARD/rec4 31.5 | PASS Boxer SETUP/FIRST/rec4/READ 32.0; Kickboxer BODY/GUARD/rec4/READ 35.0; Wrestler TD/GUARD/rec4 41.0; BJJ TD/FIRST/rec4/READ 28.0 | PASS Boxer BODY/COVER/rec4 31.0; Kickboxer BODY/COVER/rec4/READ 40.0; Wrestler TD/GUARD/rec4 35.0; BJJ TD/GUARD/rec4 31.5 | PASS Boxer BODY/GUARD/rec4/READ 48.0; Kickboxer BODY/COVER/rec4/READ 50.0; Wrestler TD/GUARD/rec4 36.5; BJJ TD/FIRST/rec4/READ 24.0 | PASS Boxer BODY/GUARD/rec4/READ 42.0; Kickboxer SETUP/FIRST/rec4/READ 34.0; Wrestler TD/GUARD/rec4 37.0; BJJ TD/FIRST/rec4/READ 29.0 | FAIL Boxer BODY/COVER/rec4 61.0; Kickboxer BODY/GUARD/rec4/READ 32.0; Wrestler TD/COVER/rec4 34.0; BJJ TD/FIRST/rec4/READ 28.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.1 (premium 10.1) | PASS 55.9 (premium 5.9) | PASS 56.4 (premium 6.4) | PASS 58.9 (premium 8.9) | PASS 59.4 (premium 9.4) | PASS 56.9 (premium 6.9) | PASS 56.6 (premium 6.6) | PASS 62.1 (premium 12.1) | PASS 60.6 (premium 10.6) | PASS 58.3 (premium 8.3) | PASS 65.8 (premium 15.8) | PASS 61.1 (premium 11.1) | PASS 63.4 (premium 13.4) | PASS 65.4 (premium 15.4) | PASS 64.7 (premium 14.7) | PASS 65.6 (premium 15.6) | PASS 66.0 (premium 16.0) | PASS 64.4 (premium 14.4) | PASS 62.8 (premium 12.8) | PASS 64.6 (premium 14.6) | PASS 65.6 (premium 15.6) | PASS 63.6 (premium 13.6) | PASS 62.4 (premium 12.4) | PASS 64.8 (premium 14.8) | PASS 63.1 (premium 13.1) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.6 | PASS 75.1 | PASS 79.2 | PASS 78.5 | PASS 78.5 | PASS 78.5 | PASS 79.0 | PASS 80.9 | PASS 82.3 | PASS 85.4 | PASS 84.3 | PASS 82.9 | PASS 83.4 | PASS 78.9 | PASS 77.3 | PASS 78.4 | PASS 78.2 | PASS 77.4 | PASS 74.8 | PASS 77.6 | PASS 77.3 | PASS 76.6 | PASS 72.9 | PASS 76.8 | PASS 76.2 |
| Each fighter 45-55% | PASS Boxer 50.7, Kickboxer 50.6, Wrestler 52.5, BJJ 46.2 | FAIL Boxer 56.5, Kickboxer 52.6, Wrestler 46.5, BJJ 44.3 | FAIL Boxer 43.6, Kickboxer 52.3, Wrestler 53.6, BJJ 50.5 | FAIL Boxer 32.3, Kickboxer 54.5, Wrestler 58.9, BJJ 54.3 | FAIL Boxer 32.8, Kickboxer 44.6, Wrestler 60.2, BJJ 62.4 | FAIL Boxer 23.9, Kickboxer 41.7, Wrestler 67.8, BJJ 66.7 | FAIL Boxer 19.8, Kickboxer 39.1, Wrestler 70.9, BJJ 70.2 | FAIL Boxer 35.6, Kickboxer 53.1, Wrestler 57.2, BJJ 54.1 | FAIL Boxer 27.8, Kickboxer 46.8, Wrestler 64.4, BJJ 61.1 | FAIL Boxer 22.1, Kickboxer 43.5, Wrestler 69.9, BJJ 64.5 | FAIL Boxer 30.1, Kickboxer 54.5, Wrestler 61.0, BJJ 54.5 | FAIL Boxer 28.2, Kickboxer 54.2, Wrestler 60.9, BJJ 56.7 | FAIL Boxer 25.5, Kickboxer 53.2, Wrestler 62.8, BJJ 58.5 | FAIL Boxer 40.2, Kickboxer 53.4, Wrestler 56.0, BJJ 50.5 | FAIL Boxer 36.0, Kickboxer 47.9, Wrestler 55.3, BJJ 60.7 | FAIL Boxer 38.8, Kickboxer 52.3, Wrestler 56.8, BJJ 52.1 | FAIL Boxer 39.6, Kickboxer 55.4, Wrestler 54.3, BJJ 50.6 | FAIL Boxer 39.7, Kickboxer 55.0, Wrestler 55.5, BJJ 49.8 | PASS Boxer 53.5, Kickboxer 50.7, Wrestler 49.0, BJJ 46.8 | FAIL Boxer 39.3, Kickboxer 52.6, Wrestler 55.6, BJJ 52.5 | FAIL Boxer 43.3, Kickboxer 53.4, Wrestler 54.0, BJJ 49.4 | FAIL Boxer 41.4, Kickboxer 51.9, Wrestler 55.3, BJJ 51.4 | FAIL Boxer 51.0, Kickboxer 56.1, Wrestler 48.6, BJJ 44.3 | PASS Boxer 48.4, Kickboxer 50.6, Wrestler 53.0, BJJ 48.0 | FAIL Boxer 62.1, Kickboxer 46.8, Wrestler 48.9, BJJ 42.3 |
| No fighter beats all three | PASS none | FAIL Boxer | PASS none | FAIL Wrestler | FAIL BJJ | FAIL BJJ | FAIL BJJ | FAIL Wrestler | FAIL BJJ | FAIL BJJ | FAIL Wrestler | FAIL Wrestler | FAIL BJJ | PASS none | FAIL BJJ | FAIL Wrestler | FAIL Kickboxer | FAIL Wrestler | FAIL Boxer | PASS none | PASS none | FAIL Wrestler | FAIL Kickboxer | FAIL Wrestler | FAIL Boxer |
| Finish rate 25-60% | PASS 56.3 | PASS 55.8 | PASS 49.2 | PASS 43.6 | PASS 37.5 | FAIL 22.2 | FAIL 16.8 | PASS 35.8 | FAIL 20.6 | FAIL 12.0 | FAIL 12.7 | PASS 30.3 | PASS 26.4 | PASS 49.7 | PASS 55.4 | PASS 51.6 | PASS 48.6 | PASS 48.2 | PASS 50.0 | PASS 50.7 | PASS 50.1 | PASS 51.7 | FAIL 60.1 | PASS 51.0 | PASS 57.9 |
| Most finishes in rounds 2-3 | PASS 85.3% of finishes | PASS 87.1% of finishes | PASS 88.7% of finishes | PASS 90.9% of finishes | PASS 90.2% of finishes | PASS 93.0% of finishes | PASS 93.3% of finishes | PASS 91.1% of finishes | PASS 95.2% of finishes | PASS 94.4% of finishes | PASS 91.8% of finishes | PASS 93.8% of finishes | PASS 94.0% of finishes | PASS 90.5% of finishes | PASS 90.5% of finishes | PASS 90.6% of finishes | PASS 90.5% of finishes | PASS 90.6% of finishes | PASS 91.2% of finishes | PASS 90.9% of finishes | PASS 90.3% of finishes | PASS 90.3% of finishes | PASS 88.8% of finishes | PASS 90.4% of finishes | PASS 82.6% of finishes |
| First activator 47-53% (score) | FAIL 54.0 | PASS 52.7 | FAIL 54.1 | PASS 51.5 | PASS 52.7 | PASS 52.8 | PASS 51.4 | PASS 51.7 | PASS 52.3 | PASS 51.4 | PASS 52.8 | PASS 52.2 | PASS 51.9 | PASS 52.5 | PASS 51.9 | PASS 50.7 | PASS 51.7 | PASS 52.9 | PASS 52.2 | PASS 51.0 | PASS 52.1 | PASS 51.2 | PASS 52.7 | PASS 52.8 | PASS 52.6 |
| oracle v NOREAD >= 65 | PASS 68.9 | FAIL 63.4 | PASS 65.3 | FAIL 63.0 | PASS 65.4 | FAIL 58.8 | FAIL 57.0 | FAIL 63.2 | FAIL 56.7 | FAIL 58.9 | PASS 76.1 | FAIL 61.4 | FAIL 60.5 | PASS 67.9 | PASS 72.8 | PASS 67.3 | PASS 67.6 | PASS 70.4 | PASS 66.3 | PASS 68.4 | PASS 68.0 | PASS 67.5 | PASS 68.9 | PASS 70.8 | PASS 68.1 |
| Read premium >= 8 | PASS 10.1 | FAIL 5.9 | FAIL 6.4 | PASS 8.9 | PASS 9.4 | FAIL 6.9 | FAIL 6.6 | PASS 12.1 | PASS 10.6 | PASS 8.3 | PASS 15.8 | PASS 11.1 | PASS 13.4 | PASS 15.4 | PASS 14.7 | PASS 15.6 | PASS 16.0 | PASS 14.4 | PASS 12.8 | PASS 14.6 | PASS 15.6 | PASS 13.6 | PASS 12.4 | PASS 14.8 | PASS 13.1 |
| release gates passed | 9/10 | 8/10 | 7/10 | 5/10 | 5/10 | 5/10 | 4/10 | 5/10 | 5/10 | 4/10 | 5/10 | 5/10 | 5/10 | 8/10 | 8/10 | 8/10 | 8/10 | 8/10 | 9/10 | 8/10 | 8/10 | 8/10 | 7/10 | 10/10 | 7/10 |
| READCARD1 bar passed | 7/7 | 3/7 | 4/7 | 3/7 | 4/7 | 2/7 | 1/7 | 3/7 | 3/7 | 2/7 | 4/7 | 3/7 | 3/7 | 5/7 | 5/7 | 5/7 | 5/7 | 5/7 | 6/7 | 5/7 | 5/7 | 5/7 | 4/7 | 7/7 | 4/7 |

### Fighters (row v column)

- V14: Boxer [v Kickboxer 52.3, v Wrestler 44.0, v BJJ 56.7]; Kickboxer [v Boxer 47.7, v Wrestler 50.7, v BJJ 54.0]; Wrestler [v Boxer 56.0, v Kickboxer 49.3, v BJJ 54.7]; BJJ [v Boxer 43.3, v Kickboxer 46.0, v Wrestler 45.3]
- C: Boxer [v Kickboxer 56.7, v Wrestler 60.7, v BJJ 58.7]; Kickboxer [v Boxer 43.3, v Wrestler 58.7, v BJJ 58.5]; Wrestler [v Boxer 39.3, v Kickboxer 41.3, v BJJ 55.5]; BJJ [v Boxer 41.3, v Kickboxer 41.5, v Wrestler 44.5]
- B1: Boxer [v Kickboxer 40.2, v Wrestler 38.7, v BJJ 45.7]; Kickboxer [v Boxer 59.8, v Wrestler 45.7, v BJJ 53.7]; Wrestler [v Boxer 61.3, v Kickboxer 54.3, v BJJ 48.7]; BJJ [v Boxer 54.3, v Kickboxer 46.3, v Wrestler 51.3]
- B2: Boxer [v Kickboxer 25.8, v Wrestler 22.7, v BJJ 30.7]; Kickboxer [v Boxer 74.2, v Wrestler 46.3, v BJJ 47.7]; Wrestler [v Boxer 77.3, v Kickboxer 53.7, v BJJ 54.7]; BJJ [v Boxer 69.3, v Kickboxer 52.3, v Wrestler 45.3]
- D2: Boxer [v Kickboxer 32.8, v Wrestler 22.3, v BJJ 26.0]; Kickboxer [v Boxer 67.2, v Wrestler 33.0, v BJJ 28.3]; Wrestler [v Boxer 77.7, v Kickboxer 67.0, v BJJ 46.0]; BJJ [v Boxer 74.0, v Kickboxer 71.7, v Wrestler 54.0]
- D3: Boxer [v Kickboxer 21.7, v Wrestler 8.3, v BJJ 15.7]; Kickboxer [v Boxer 78.3, v Wrestler 13.7, v BJJ 24.7]; Wrestler [v Boxer 91.7, v Kickboxer 86.3, v BJJ 43.0]; BJJ [v Boxer 84.3, v Kickboxer 75.3, v Wrestler 57.0]
- D4: Boxer [v Kickboxer 13.8, v Wrestler 3.0, v BJJ 12.3]; Kickboxer [v Boxer 86.2, v Wrestler 4.3, v BJJ 16.0]; Wrestler [v Boxer 97.0, v Kickboxer 95.7, v BJJ 41.0]; BJJ [v Boxer 87.7, v Kickboxer 84.0, v Wrestler 59.0]
- A2: Boxer [v Kickboxer 29.3, v Wrestler 26.7, v BJJ 36.3]; Kickboxer [v Boxer 70.7, v Wrestler 45.7, v BJJ 46.0]; Wrestler [v Boxer 73.3, v Kickboxer 54.3, v BJJ 51.2]; BJJ [v Boxer 63.7, v Kickboxer 54.0, v Wrestler 48.8]
- A3: Boxer [v Kickboxer 21.2, v Wrestler 14.3, v BJJ 25.5]; Kickboxer [v Boxer 78.8, v Wrestler 25.3, v BJJ 33.0]; Wrestler [v Boxer 85.7, v Kickboxer 74.7, v BJJ 47.2]; BJJ [v Boxer 74.5, v Kickboxer 67.0, v Wrestler 52.8]
- A4: Boxer [v Kickboxer 13.7, v Wrestler 5.7, v BJJ 19.0]; Kickboxer [v Boxer 86.3, v Wrestler 12.3, v BJJ 25.5]; Wrestler [v Boxer 94.3, v Kickboxer 87.7, v BJJ 47.7]; BJJ [v Boxer 81.0, v Kickboxer 74.5, v Wrestler 52.3]
- AZ5: Boxer [v Kickboxer 29.2, v Wrestler 12.3, v BJJ 29.0]; Kickboxer [v Boxer 70.8, v Wrestler 49.0, v BJJ 48.0]; Wrestler [v Boxer 87.7, v Kickboxer 51.0, v BJJ 55.2]; BJJ [v Boxer 71.0, v Kickboxer 52.0, v Wrestler 44.8]
- A3+H2: Boxer [v Kickboxer 15.8, v Wrestler 16.7, v BJJ 30.3]; Kickboxer [v Boxer 84.2, v Wrestler 40.7, v BJJ 42.0]; Wrestler [v Boxer 83.3, v Kickboxer 59.3, v BJJ 50.8]; BJJ [v Boxer 69.7, v Kickboxer 58.0, v Wrestler 49.2]
- A4+H2: Boxer [v Kickboxer 16.7, v Wrestler 9.7, v BJJ 25.8]; Kickboxer [v Boxer 83.3, v Wrestler 39.0, v BJJ 40.3]; Wrestler [v Boxer 90.3, v Kickboxer 61.0, v BJJ 49.8]; BJJ [v Boxer 74.2, v Kickboxer 59.7, v Wrestler 50.2]
- A3+H1: Boxer [v Kickboxer 33.0, v Wrestler 31.3, v BJJ 46.3]; Kickboxer [v Boxer 67.0, v Wrestler 50.7, v BJJ 45.8]; Wrestler [v Boxer 68.7, v Kickboxer 49.3, v BJJ 55.8]; BJJ [v Boxer 53.7, v Kickboxer 54.2, v Wrestler 44.2]
- D3+H1: Boxer [v Kickboxer 34.7, v Wrestler 30.3, v BJJ 29.2]; Kickboxer [v Boxer 65.3, v Wrestler 40.7, v BJJ 35.7]; Wrestler [v Boxer 69.7, v Kickboxer 59.3, v BJJ 42.3]; BJJ [v Boxer 70.8, v Kickboxer 64.3, v Wrestler 57.7]
- A3+H1+CW1: Boxer [v Kickboxer 36.3, v Wrestler 33.3, v BJJ 35.7]; Kickboxer [v Boxer 63.7, v Wrestler 47.0, v BJJ 48.5]; Wrestler [v Boxer 66.7, v Kickboxer 53.0, v BJJ 57.5]; BJJ [v Boxer 64.3, v Kickboxer 51.5, v Wrestler 42.5]
- A3+H1+GC1: Boxer [v Kickboxer 33.2, v Wrestler 33.0, v BJJ 42.3]; Kickboxer [v Boxer 66.8, v Wrestler 54.7, v BJJ 50.2]; Wrestler [v Boxer 67.0, v Kickboxer 45.3, v BJJ 55.0]; BJJ [v Boxer 57.7, v Kickboxer 49.8, v Wrestler 45.0]
- A3+H1+GC2: Boxer [v Kickboxer 33.8, v Wrestler 33.7, v BJJ 41.3]; Kickboxer [v Boxer 66.2, v Wrestler 49.0, v BJJ 55.0]; Wrestler [v Boxer 66.3, v Kickboxer 51.0, v BJJ 54.5]; BJJ [v Boxer 58.7, v Kickboxer 45.0, v Wrestler 45.5]
- A3+H1+GC1+C: Boxer [v Kickboxer 57.3, v Wrestler 54.7, v BJJ 52.0]; Kickboxer [v Boxer 42.7, v Wrestler 52.3, v BJJ 57.7]; Wrestler [v Boxer 45.3, v Kickboxer 47.7, v BJJ 53.2]; BJJ [v Boxer 48.0, v Kickboxer 42.3, v Wrestler 46.8]
- A3+H1+GC1+CW1: Boxer [v Kickboxer 37.0, v Wrestler 33.7, v BJJ 36.3]; Kickboxer [v Boxer 63.0, v Wrestler 50.0, v BJJ 47.5]; Wrestler [v Boxer 66.3, v Kickboxer 50.0, v BJJ 56.0]; BJJ [v Boxer 63.7, v Kickboxer 52.5, v Wrestler 44.0]
- A2+H1+GC1: Boxer [v Kickboxer 39.7, v Wrestler 37.0, v BJJ 46.3]; Kickboxer [v Boxer 60.3, v Wrestler 53.3, v BJJ 49.8]; Wrestler [v Boxer 63.0, v Kickboxer 46.7, v BJJ 56.3]; BJJ [v Boxer 53.7, v Kickboxer 50.2, v Wrestler 43.7]
- A2+H1+GC1+CW1: Boxer [v Kickboxer 39.0, v Wrestler 35.7, v BJJ 41.0]; Kickboxer [v Boxer 61.0, v Wrestler 49.3, v BJJ 47.2]; Wrestler [v Boxer 64.3, v Kickboxer 50.7, v BJJ 56.3]; BJJ [v Boxer 59.0, v Kickboxer 52.8, v Wrestler 43.7]
- A3+H1+GC2+CALL: Boxer [v Kickboxer 48.5, v Wrestler 50.3, v BJJ 55.3]; Kickboxer [v Boxer 51.5, v Wrestler 64.3, v BJJ 58.7]; Wrestler [v Boxer 49.7, v Kickboxer 35.7, v BJJ 59.0]; BJJ [v Boxer 44.7, v Kickboxer 41.3, v Wrestler 41.0]
- A3+H1+GC2+BOXA5: Boxer [v Kickboxer 51.5, v Wrestler 43.3, v BJJ 48.7]; Kickboxer [v Boxer 48.5, v Wrestler 49.0, v BJJ 55.0]; Wrestler [v Boxer 56.7, v Kickboxer 51.0, v BJJ 54.5]; BJJ [v Boxer 51.3, v Kickboxer 45.0, v Wrestler 45.5]
- A3+H1+GC2+BOXP5: Boxer [v Kickboxer 67.0, v Wrestler 60.0, v BJJ 71.3]; Kickboxer [v Boxer 33.0, v Wrestler 49.0, v BJJ 55.0]; Wrestler [v Boxer 40.0, v Kickboxer 51.0, v BJJ 54.5]; BJJ [v Boxer 28.7, v Kickboxer 45.0, v Wrestler 45.5]

#### Fixed plans on V14 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 50.0  Kickboxer 47.0  Wrestler 49.0  BJJ 43.0  max 50.0
BODY/GUARD/rec4/READ    Boxer 43.0  Kickboxer 31.0  Wrestler 14.0  BJJ 12.0  max 43.0
BODY/FIRST/rec4/READ    Boxer 40.0  Kickboxer 21.0  Wrestler 12.0  BJJ 6.5  max 40.0
BODY/GUARD/rec4         Boxer 40.0  Kickboxer 33.0  Wrestler 12.0  BJJ 7.0  max 40.0
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 24.0  Wrestler 9.0  BJJ 2.0  max 36.0
BODY/COVER/rec4         Boxer 35.0  Kickboxer 31.0  Wrestler 11.5  BJJ 9.5  max 35.0
MAX/COVER/rec4          Boxer 17.0  Kickboxer 19.0  Wrestler 34.0  BJJ 8.0  max 34.0
BODY/COVER/rec4/READ    Boxer 34.0  Kickboxer 30.0  Wrestler 15.0  BJJ 6.0  max 34.0
TD/GUARD/rec4           Boxer 20.0  Kickboxer 11.0  Wrestler 33.0  BJJ 24.0  max 33.0
MAX/GUARD/rec4          Boxer 25.0  Kickboxer 25.0  Wrestler 32.5  BJJ 13.0  max 32.5
HEAD/GUARD/rec4/READ    Boxer 25.0  Kickboxer 32.0  Wrestler 23.0  BJJ 11.5  max 32.0
TD/COVER/rec4           Boxer 15.5  Kickboxer 9.0  Wrestler 32.0  BJJ 19.0  max 32.0
HEAD/FIRST/rec4/READ    Boxer 14.0  Kickboxer 30.0  Wrestler 31.5  BJJ 10.5  max 31.5
TD/FIRST/rec4/READ      Boxer 14.0  Kickboxer 6.0  Wrestler 31.0  BJJ 27.0  max 31.0
SETUP/FIRST/rec4/READ   Boxer 31.0  Kickboxer 28.0  Wrestler 8.5  BJJ 5.5  max 31.0
GREEDY                  Boxer 19.0  Kickboxer 31.0  Wrestler 30.0  BJJ 16.0  max 31.0
SUB/GUARD/rec4          Boxer 17.0  Kickboxer 15.0  Wrestler 27.0  BJJ 29.0  max 29.0
CLINCH/FIRST/rec4/READ  Boxer 27.0  Kickboxer 7.5  Wrestler 23.0  BJJ 6.0  max 27.0
FEINT/FIRST/rec4/READ   Boxer 19.0  Kickboxer 26.0  Wrestler 24.0  BJJ 9.5  max 26.0
HEAD/GUARD/rec4         Boxer 24.5  Kickboxer 18.0  Wrestler 20.0  BJJ 12.0  max 24.5
SUB/FIRST/rec4/READ     Boxer 21.0  Kickboxer 14.0  Wrestler 21.0  BJJ 23.0  max 23.0
MAX/FIRST/rec4/READ     Boxer 18.0  Kickboxer 21.0  Wrestler 17.0  BJJ 17.0  max 21.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 1.0  Wrestler 9.5  BJJ 1.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.0  BJJ 2.0  max 2.0
```

#### Fixed plans on C (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 64.0  Kickboxer 51.0  Wrestler 47.0  BJJ 43.0  max 64.0
BODY/COVER/rec4/READ    Boxer 54.0  Kickboxer 37.0  Wrestler 14.5  BJJ 6.0  max 54.0
BODY/GUARD/rec4         Boxer 53.0  Kickboxer 32.0  Wrestler 11.5  BJJ 6.0  max 53.0
BODY/GUARD/rec4/READ    Boxer 52.0  Kickboxer 35.0  Wrestler 12.5  BJJ 13.0  max 52.0
BODY/COVER/rec4         Boxer 44.0  Kickboxer 37.0  Wrestler 12.0  BJJ 7.5  max 44.0
BODY/FIRST/rec4/READ    Boxer 42.0  Kickboxer 32.0  Wrestler 13.0  BJJ 6.5  max 42.0
BODY/FIRST/rec4         Boxer 42.0  Kickboxer 21.0  Wrestler 8.5  BJJ 2.0  max 42.0
SETUP/FIRST/rec4/READ   Boxer 41.5  Kickboxer 32.0  Wrestler 7.5  BJJ 4.5  max 41.5
MAX/GUARD/rec4          Boxer 31.0  Kickboxer 38.0  Wrestler 36.5  BJJ 12.0  max 38.0
TD/GUARD/rec4           Boxer 27.0  Kickboxer 16.0  Wrestler 37.0  BJJ 27.0  max 37.0
TD/FIRST/rec4/READ      Boxer 19.0  Kickboxer 4.0  Wrestler 35.0  BJJ 22.0  max 35.0
HEAD/GUARD/rec4/READ    Boxer 34.0  Kickboxer 34.0  Wrestler 27.0  BJJ 9.5  max 34.0
TD/COVER/rec4           Boxer 13.0  Kickboxer 17.0  Wrestler 34.0  BJJ 24.0  max 34.0
GREEDY                  Boxer 27.0  Kickboxer 23.0  Wrestler 32.0  BJJ 14.5  max 32.0
SUB/GUARD/rec4          Boxer 28.0  Kickboxer 18.0  Wrestler 31.0  BJJ 23.0  max 31.0
MAX/COVER/rec4          Boxer 26.0  Kickboxer 23.0  Wrestler 30.5  BJJ 11.0  max 30.5
HEAD/FIRST/rec4/READ    Boxer 22.0  Kickboxer 24.0  Wrestler 29.0  BJJ 9.5  max 29.0
CLINCH/FIRST/rec4/READ  Boxer 21.0  Kickboxer 6.5  Wrestler 29.0  BJJ 6.0  max 29.0
HEAD/GUARD/rec4         Boxer 28.0  Kickboxer 24.0  Wrestler 23.0  BJJ 10.0  max 28.0
SUB/FIRST/rec4/READ     Boxer 22.0  Kickboxer 17.0  Wrestler 27.0  BJJ 18.0  max 27.0
FEINT/FIRST/rec4/READ   Boxer 27.0  Kickboxer 19.0  Wrestler 26.0  BJJ 9.0  max 27.0
MAX/FIRST/rec4/READ     Boxer 21.0  Kickboxer 20.0  Wrestler 25.5  BJJ 13.0  max 25.5
FARM/FIRST/READ         Boxer 1.0  Kickboxer 3.0  Wrestler 9.0  BJJ 1.5  max 9.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.0  BJJ 1.0  max 2.0
```

#### Fixed plans on B1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 44.0  Kickboxer 46.0  Wrestler 55.0  BJJ 46.0  max 55.0
TD/COVER/rec4           Boxer 14.0  Kickboxer 10.0  Wrestler 41.0  BJJ 19.0  max 41.0
TD/GUARD/rec4           Boxer 11.0  Kickboxer 10.0  Wrestler 38.0  BJJ 25.0  max 38.0
BODY/GUARD/rec4         Boxer 31.0  Kickboxer 37.0  Wrestler 11.0  BJJ 8.0  max 37.0
TD/FIRST/rec4/READ      Boxer 13.0  Kickboxer 5.0  Wrestler 36.0  BJJ 24.5  max 36.0
SETUP/FIRST/rec4/READ   Boxer 20.0  Kickboxer 33.0  Wrestler 8.5  BJJ 5.5  max 33.0
BODY/COVER/rec4/READ    Boxer 31.0  Kickboxer 32.0  Wrestler 14.5  BJJ 6.0  max 32.0
GREEDY                  Boxer 13.0  Kickboxer 24.0  Wrestler 31.0  BJJ 22.0  max 31.0
BODY/GUARD/rec4/READ    Boxer 24.0  Kickboxer 31.0  Wrestler 16.0  BJJ 11.0  max 31.0
SUB/GUARD/rec4          Boxer 14.0  Kickboxer 10.0  Wrestler 27.0  BJJ 30.0  max 30.0
MAX/GUARD/rec4          Boxer 13.0  Kickboxer 27.0  Wrestler 29.5  BJJ 12.0  max 29.5
CLINCH/FIRST/rec4/READ  Boxer 17.0  Kickboxer 5.0  Wrestler 29.0  BJJ 7.0  max 29.0
MAX/COVER/rec4          Boxer 15.5  Kickboxer 19.0  Wrestler 29.0  BJJ 13.0  max 29.0
BODY/COVER/rec4         Boxer 29.0  Kickboxer 28.0  Wrestler 10.5  BJJ 8.5  max 29.0
FEINT/FIRST/rec4/READ   Boxer 18.0  Kickboxer 20.0  Wrestler 28.0  BJJ 9.5  max 28.0
BODY/FIRST/rec4/READ    Boxer 21.0  Kickboxer 27.5  Wrestler 9.0  BJJ 8.5  max 27.5
HEAD/GUARD/rec4         Boxer 16.0  Kickboxer 19.0  Wrestler 26.5  BJJ 10.0  max 26.5
SUB/FIRST/rec4/READ     Boxer 9.0  Kickboxer 10.0  Wrestler 26.0  BJJ 23.0  max 26.0
HEAD/FIRST/rec4/READ    Boxer 11.0  Kickboxer 25.0  Wrestler 26.0  BJJ 12.5  max 26.0
BODY/FIRST/rec4         Boxer 26.0  Kickboxer 24.0  Wrestler 9.0  BJJ 2.0  max 26.0
HEAD/GUARD/rec4/READ    Boxer 14.0  Kickboxer 23.0  Wrestler 26.0  BJJ 11.5  max 26.0
MAX/FIRST/rec4/READ     Boxer 15.0  Kickboxer 18.0  Wrestler 19.0  BJJ 19.0  max 19.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.0  Wrestler 13.0  BJJ 2.0  max 13.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.0  BJJ 1.0  max 2.0
```

#### Fixed plans on B2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 38.0  Kickboxer 53.0  Wrestler 56.0  BJJ 51.0  max 56.0
TD/COVER/rec4           Boxer 9.0  Kickboxer 11.0  Wrestler 46.0  BJJ 21.0  max 46.0
TD/GUARD/rec4           Boxer 5.0  Kickboxer 9.0  Wrestler 41.0  BJJ 26.5  max 41.0
BODY/COVER/rec4/READ    Boxer 18.0  Kickboxer 37.0  Wrestler 12.0  BJJ 8.0  max 37.0
BODY/COVER/rec4         Boxer 19.0  Kickboxer 36.0  Wrestler 7.0  BJJ 8.5  max 36.0
CLINCH/FIRST/rec4/READ  Boxer 11.0  Kickboxer 5.0  Wrestler 34.0  BJJ 7.0  max 34.0
BODY/GUARD/rec4         Boxer 20.0  Kickboxer 34.0  Wrestler 11.0  BJJ 9.0  max 34.0
SETUP/FIRST/rec4/READ   Boxer 17.0  Kickboxer 32.0  Wrestler 13.0  BJJ 7.0  max 32.0
TD/FIRST/rec4/READ      Boxer 8.0  Kickboxer 7.0  Wrestler 31.0  BJJ 30.0  max 31.0
SUB/GUARD/rec4          Boxer 8.0  Kickboxer 11.0  Wrestler 30.0  BJJ 31.0  max 31.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 18.0  Wrestler 31.0  BJJ 13.0  max 31.0
MAX/GUARD/rec4          Boxer 10.0  Kickboxer 22.0  Wrestler 29.5  BJJ 15.0  max 29.5
GREEDY                  Boxer 8.0  Kickboxer 21.0  Wrestler 28.5  BJJ 14.0  max 28.5
SUB/FIRST/rec4/READ     Boxer 10.0  Kickboxer 10.0  Wrestler 25.0  BJJ 27.0  max 27.0
HEAD/GUARD/rec4/READ    Boxer 9.0  Kickboxer 19.0  Wrestler 27.0  BJJ 9.5  max 27.0
HEAD/FIRST/rec4/READ    Boxer 10.0  Kickboxer 21.5  Wrestler 26.5  BJJ 10.0  max 26.5
FEINT/FIRST/rec4/READ   Boxer 9.0  Kickboxer 21.0  Wrestler 26.0  BJJ 8.0  max 26.0
HEAD/GUARD/rec4         Boxer 12.0  Kickboxer 17.0  Wrestler 25.0  BJJ 13.0  max 25.0
BODY/GUARD/rec4/READ    Boxer 16.0  Kickboxer 24.0  Wrestler 16.0  BJJ 8.0  max 24.0
BODY/FIRST/rec4/READ    Boxer 13.0  Kickboxer 19.0  Wrestler 9.0  BJJ 9.5  max 19.0
MAX/FIRST/rec4/READ     Boxer 5.0  Kickboxer 18.0  Wrestler 14.0  BJJ 19.0  max 19.0
BODY/FIRST/rec4         Boxer 11.0  Kickboxer 18.0  Wrestler 7.0  BJJ 3.0  max 18.0
FARM/FIRST/READ         Boxer 3.0  Kickboxer 7.0  Wrestler 14.5  BJJ 3.0  max 14.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.0  BJJ 1.0  max 2.0
```

#### Fixed plans on D2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 43.0  Kickboxer 37.0  Wrestler 56.0  BJJ 57.0  max 57.0
SUB/GUARD/rec4          Boxer 16.0  Kickboxer 15.0  Wrestler 39.0  BJJ 48.5  max 48.5
SUB/FIRST/rec4/READ     Boxer 8.5  Kickboxer 5.0  Wrestler 34.0  BJJ 46.0  max 46.0
TD/GUARD/rec4           Boxer 7.5  Kickboxer 15.0  Wrestler 43.0  BJJ 34.5  max 43.0
BODY/COVER/rec4/READ    Boxer 31.0  Kickboxer 42.0  Wrestler 9.5  BJJ 4.0  max 42.0
TD/COVER/rec4           Boxer 9.5  Kickboxer 11.0  Wrestler 38.0  BJJ 34.0  max 38.0
TD/FIRST/rec4/READ      Boxer 10.0  Kickboxer 7.5  Wrestler 34.0  BJJ 26.0  max 34.0
MAX/GUARD/rec4          Boxer 7.0  Kickboxer 25.0  Wrestler 33.0  BJJ 8.0  max 33.0
HEAD/GUARD/rec4/READ    Boxer 15.0  Kickboxer 25.0  Wrestler 32.5  BJJ 13.0  max 32.5
GREEDY                  Boxer 10.0  Kickboxer 22.0  Wrestler 31.0  BJJ 15.5  max 31.0
HEAD/GUARD/rec4         Boxer 7.0  Kickboxer 20.0  Wrestler 31.0  BJJ 19.0  max 31.0
BODY/GUARD/rec4         Boxer 30.0  Kickboxer 28.0  Wrestler 8.0  BJJ 9.5  max 30.0
MAX/COVER/rec4          Boxer 17.0  Kickboxer 30.0  Wrestler 22.0  BJJ 18.5  max 30.0
MAX/FIRST/rec4/READ     Boxer 9.0  Kickboxer 11.0  Wrestler 29.0  BJJ 18.0  max 29.0
BODY/GUARD/rec4/READ    Boxer 26.5  Kickboxer 29.0  Wrestler 12.0  BJJ 10.0  max 29.0
CLINCH/FIRST/rec4/READ  Boxer 9.0  Kickboxer 7.0  Wrestler 28.0  BJJ 13.0  max 28.0
BODY/COVER/rec4         Boxer 22.5  Kickboxer 26.5  Wrestler 11.5  BJJ 7.5  max 26.5
FEINT/FIRST/rec4/READ   Boxer 11.0  Kickboxer 21.0  Wrestler 26.0  BJJ 17.0  max 26.0
SETUP/FIRST/rec4/READ   Boxer 19.0  Kickboxer 25.0  Wrestler 14.0  BJJ 4.5  max 25.0
HEAD/FIRST/rec4/READ    Boxer 6.0  Kickboxer 20.0  Wrestler 16.0  BJJ 12.0  max 20.0
BODY/FIRST/rec4/READ    Boxer 18.0  Kickboxer 19.0  Wrestler 11.0  BJJ 7.5  max 19.0
BODY/FIRST/rec4         Boxer 13.0  Kickboxer 16.0  Wrestler 7.5  BJJ 3.5  max 16.0
FARM/FIRST/READ         Boxer 5.0  Kickboxer 4.5  Wrestler 7.5  BJJ 1.5  max 7.5
PASSIVE/FIRST/rec4/READ Boxer 0.0  Kickboxer 0.0  Wrestler 1.0  BJJ 0.5  max 1.0
```

#### Fixed plans on D3 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 26.5  Kickboxer 31.5  Wrestler 62.0  BJJ 67.5  max 67.5
SUB/GUARD/rec4          Boxer 18.0  Kickboxer 15.5  Wrestler 50.5  BJJ 59.5  max 59.5
TD/GUARD/rec4           Boxer 14.5  Kickboxer 15.0  Wrestler 52.0  BJJ 44.5  max 52.0
TD/COVER/rec4           Boxer 18.0  Kickboxer 9.0  Wrestler 51.0  BJJ 35.5  max 51.0
SUB/FIRST/rec4/READ     Boxer 10.0  Kickboxer 4.5  Wrestler 38.0  BJJ 44.0  max 44.0
HEAD/GUARD/rec4/READ    Boxer 20.0  Kickboxer 23.0  Wrestler 43.0  BJJ 17.0  max 43.0
SETUP/FIRST/rec4/READ   Boxer 23.0  Kickboxer 40.5  Wrestler 12.0  BJJ 11.0  max 40.5
TD/FIRST/rec4/READ      Boxer 8.0  Kickboxer 6.0  Wrestler 39.0  BJJ 33.0  max 39.0
HEAD/GUARD/rec4         Boxer 13.0  Kickboxer 20.5  Wrestler 38.0  BJJ 17.0  max 38.0
BODY/COVER/rec4/READ    Boxer 25.5  Kickboxer 38.0  Wrestler 8.0  BJJ 10.5  max 38.0
MAX/GUARD/rec4          Boxer 18.0  Kickboxer 33.0  Wrestler 37.0  BJJ 18.0  max 37.0
CLINCH/FIRST/rec4/READ  Boxer 11.0  Kickboxer 7.0  Wrestler 35.0  BJJ 19.0  max 35.0
GREEDY                  Boxer 13.0  Kickboxer 11.5  Wrestler 35.0  BJJ 27.0  max 35.0
MAX/COVER/rec4          Boxer 20.5  Kickboxer 29.0  Wrestler 33.0  BJJ 24.5  max 33.0
BODY/GUARD/rec4         Boxer 25.0  Kickboxer 30.0  Wrestler 6.5  BJJ 12.5  max 30.0
BODY/GUARD/rec4/READ    Boxer 26.0  Kickboxer 30.0  Wrestler 11.0  BJJ 17.5  max 30.0
BODY/COVER/rec4         Boxer 30.0  Kickboxer 28.5  Wrestler 14.0  BJJ 13.5  max 30.0
MAX/FIRST/rec4/READ     Boxer 12.0  Kickboxer 10.0  Wrestler 27.0  BJJ 18.0  max 27.0
HEAD/FIRST/rec4/READ    Boxer 10.0  Kickboxer 14.5  Wrestler 25.0  BJJ 14.0  max 25.0
FEINT/FIRST/rec4/READ   Boxer 13.0  Kickboxer 15.5  Wrestler 24.5  BJJ 14.0  max 24.5
FARM/FIRST/READ         Boxer 6.5  Kickboxer 17.5  Wrestler 21.0  BJJ 6.5  max 21.0
BODY/FIRST/rec4/READ    Boxer 8.5  Kickboxer 13.0  Wrestler 5.5  BJJ 16.0  max 16.0
BODY/FIRST/rec4         Boxer 9.5  Kickboxer 9.0  Wrestler 1.5  BJJ 4.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.0  Kickboxer 0.0  Wrestler 2.0  BJJ 2.5  max 2.5
```

#### Fixed plans on D4 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 23.0  Kickboxer 35.0  Wrestler 69.0  BJJ 70.5  max 70.5
TD/GUARD/rec4           Boxer 15.0  Kickboxer 17.0  Wrestler 65.0  BJJ 52.5  max 65.0
SUB/GUARD/rec4          Boxer 15.5  Kickboxer 19.5  Wrestler 61.5  BJJ 61.5  max 61.5
TD/COVER/rec4           Boxer 19.0  Kickboxer 16.5  Wrestler 57.5  BJJ 45.5  max 57.5
HEAD/GUARD/rec4         Boxer 15.0  Kickboxer 18.0  Wrestler 52.0  BJJ 34.5  max 52.0
SUB/FIRST/rec4/READ     Boxer 9.0  Kickboxer 3.5  Wrestler 44.0  BJJ 50.0  max 50.0
HEAD/GUARD/rec4/READ    Boxer 18.5  Kickboxer 27.0  Wrestler 50.0  BJJ 29.0  max 50.0
MAX/COVER/rec4          Boxer 25.0  Kickboxer 23.0  Wrestler 48.0  BJJ 37.0  max 48.0
CLINCH/FIRST/rec4/READ  Boxer 8.0  Kickboxer 6.0  Wrestler 46.0  BJJ 20.5  max 46.0
MAX/GUARD/rec4          Boxer 19.5  Kickboxer 35.0  Wrestler 45.5  BJJ 28.0  max 45.5
SETUP/FIRST/rec4/READ   Boxer 30.5  Kickboxer 40.0  Wrestler 17.5  BJJ 16.5  max 40.0
GREEDY                  Boxer 8.5  Kickboxer 7.0  Wrestler 39.5  BJJ 29.0  max 39.5
TD/FIRST/rec4/READ      Boxer 6.0  Kickboxer 3.0  Wrestler 38.0  BJJ 36.0  max 38.0
HEAD/FIRST/rec4/READ    Boxer 5.0  Kickboxer 7.0  Wrestler 38.0  BJJ 21.0  max 38.0
BODY/COVER/rec4         Boxer 26.5  Kickboxer 37.5  Wrestler 8.5  BJJ 21.0  max 37.5
BODY/COVER/rec4/READ    Boxer 30.0  Kickboxer 35.0  Wrestler 18.5  BJJ 26.5  max 35.0
BODY/GUARD/rec4/READ    Boxer 30.5  Kickboxer 34.0  Wrestler 13.5  BJJ 20.5  max 34.0
MAX/FIRST/rec4/READ     Boxer 11.0  Kickboxer 2.0  Wrestler 33.0  BJJ 26.0  max 33.0
BODY/GUARD/rec4         Boxer 29.5  Kickboxer 30.5  Wrestler 4.0  BJJ 19.0  max 30.5
FARM/FIRST/READ         Boxer 8.5  Kickboxer 29.0  Wrestler 26.5  BJJ 10.5  max 29.0
FEINT/FIRST/rec4/READ   Boxer 8.0  Kickboxer 9.5  Wrestler 27.5  BJJ 21.0  max 27.5
BODY/FIRST/rec4/READ    Boxer 5.5  Kickboxer 9.5  Wrestler 3.0  BJJ 17.0  max 17.0
BODY/FIRST/rec4         Boxer 3.5  Kickboxer 8.5  Wrestler 2.0  BJJ 13.0  max 13.0
PASSIVE/FIRST/rec4/READ Boxer 1.0  Kickboxer 2.0  Wrestler 3.5  BJJ 4.0  max 4.0
```

#### Fixed plans on A2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 38.0  Kickboxer 47.0  Wrestler 68.5  BJJ 53.0  max 68.5
TD/GUARD/rec4           Boxer 12.5  Kickboxer 16.5  Wrestler 46.5  BJJ 32.0  max 46.5
CLINCH/FIRST/rec4/READ  Boxer 9.0  Kickboxer 2.0  Wrestler 36.0  BJJ 12.0  max 36.0
TD/COVER/rec4           Boxer 8.0  Kickboxer 12.0  Wrestler 34.5  BJJ 28.0  max 34.5
SUB/GUARD/rec4          Boxer 13.0  Kickboxer 15.0  Wrestler 34.0  BJJ 32.5  max 34.0
BODY/GUARD/rec4/READ    Boxer 32.0  Kickboxer 34.0  Wrestler 8.5  BJJ 7.0  max 34.0
MAX/GUARD/rec4          Boxer 9.0  Kickboxer 33.0  Wrestler 26.0  BJJ 7.0  max 33.0
TD/FIRST/rec4/READ      Boxer 10.0  Kickboxer 4.0  Wrestler 31.0  BJJ 23.0  max 31.0
HEAD/GUARD/rec4         Boxer 10.0  Kickboxer 24.0  Wrestler 31.0  BJJ 8.0  max 31.0
GREEDY                  Boxer 10.5  Kickboxer 20.0  Wrestler 30.0  BJJ 11.0  max 30.0
BODY/GUARD/rec4         Boxer 30.0  Kickboxer 29.5  Wrestler 6.0  BJJ 5.5  max 30.0
BODY/COVER/rec4         Boxer 30.0  Kickboxer 24.0  Wrestler 10.0  BJJ 3.5  max 30.0
BODY/COVER/rec4/READ    Boxer 22.0  Kickboxer 30.0  Wrestler 16.5  BJJ 8.0  max 30.0
SUB/FIRST/rec4/READ     Boxer 13.0  Kickboxer 15.0  Wrestler 27.0  BJJ 27.0  max 27.0
HEAD/GUARD/rec4/READ    Boxer 19.0  Kickboxer 24.5  Wrestler 26.5  BJJ 12.5  max 26.5
SETUP/FIRST/rec4/READ   Boxer 20.0  Kickboxer 24.5  Wrestler 11.5  BJJ 3.5  max 24.5
FEINT/FIRST/rec4/READ   Boxer 13.0  Kickboxer 23.0  Wrestler 24.0  BJJ 6.5  max 24.0
HEAD/FIRST/rec4/READ    Boxer 9.0  Kickboxer 23.0  Wrestler 18.0  BJJ 13.0  max 23.0
MAX/COVER/rec4          Boxer 12.0  Kickboxer 18.0  Wrestler 22.0  BJJ 10.0  max 22.0
MAX/FIRST/rec4/READ     Boxer 7.0  Kickboxer 18.0  Wrestler 20.0  BJJ 12.5  max 20.0
BODY/FIRST/rec4         Boxer 15.0  Kickboxer 19.0  Wrestler 10.0  BJJ 3.5  max 19.0
BODY/FIRST/rec4/READ    Boxer 16.0  Kickboxer 18.0  Wrestler 13.0  BJJ 8.5  max 18.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 7.0  Wrestler 13.0  BJJ 2.5  max 13.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.5  max 2.5
```

#### Fixed plans on A3 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 33.5  Kickboxer 44.0  Wrestler 67.5  BJJ 66.0  max 67.5
TD/GUARD/rec4           Boxer 18.5  Kickboxer 14.0  Wrestler 51.0  BJJ 38.0  max 51.0
SUB/GUARD/rec4          Boxer 18.0  Kickboxer 15.5  Wrestler 48.5  BJJ 47.5  max 48.5
MAX/GUARD/rec4          Boxer 19.0  Kickboxer 36.0  Wrestler 40.5  BJJ 18.0  max 40.5
HEAD/GUARD/rec4/READ    Boxer 21.0  Kickboxer 23.0  Wrestler 37.0  BJJ 17.5  max 37.0
CLINCH/FIRST/rec4/READ  Boxer 8.0  Kickboxer 3.0  Wrestler 35.0  BJJ 15.0  max 35.0
HEAD/GUARD/rec4         Boxer 17.5  Kickboxer 21.0  Wrestler 35.0  BJJ 13.5  max 35.0
TD/COVER/rec4           Boxer 13.0  Kickboxer 5.0  Wrestler 35.0  BJJ 30.0  max 35.0
SUB/FIRST/rec4/READ     Boxer 11.5  Kickboxer 8.5  Wrestler 33.0  BJJ 28.0  max 33.0
GREEDY                  Boxer 10.0  Kickboxer 11.0  Wrestler 31.0  BJJ 13.0  max 31.0
BODY/GUARD/rec4         Boxer 24.5  Kickboxer 31.0  Wrestler 8.0  BJJ 14.5  max 31.0
BODY/GUARD/rec4/READ    Boxer 28.0  Kickboxer 31.0  Wrestler 11.0  BJJ 19.0  max 31.0
FEINT/FIRST/rec4/READ   Boxer 8.0  Kickboxer 16.0  Wrestler 27.0  BJJ 6.5  max 27.0
TD/FIRST/rec4/READ      Boxer 7.0  Kickboxer 5.0  Wrestler 25.0  BJJ 25.0  max 25.0
MAX/COVER/rec4          Boxer 12.0  Kickboxer 13.0  Wrestler 25.0  BJJ 9.0  max 25.0
MAX/FIRST/rec4/READ     Boxer 8.0  Kickboxer 12.5  Wrestler 24.0  BJJ 12.5  max 24.0
SETUP/FIRST/rec4/READ   Boxer 16.0  Kickboxer 20.0  Wrestler 11.5  BJJ 4.5  max 20.0
HEAD/FIRST/rec4/READ    Boxer 8.0  Kickboxer 14.0  Wrestler 20.0  BJJ 13.0  max 20.0
BODY/COVER/rec4/READ    Boxer 11.0  Kickboxer 17.0  Wrestler 11.0  BJJ 9.0  max 17.0
BODY/COVER/rec4         Boxer 14.0  Kickboxer 12.0  Wrestler 6.0  BJJ 4.5  max 14.0
FARM/FIRST/READ         Boxer 2.0  Kickboxer 5.0  Wrestler 13.5  BJJ 1.5  max 13.5
BODY/FIRST/rec4/READ    Boxer 8.0  Kickboxer 13.0  Wrestler 8.0  BJJ 7.5  max 13.0
BODY/FIRST/rec4         Boxer 8.0  Kickboxer 6.0  Wrestler 6.0  BJJ 3.5  max 8.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.5  max 2.5
```

#### Fixed plans on A4 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 29.5  Kickboxer 37.0  Wrestler 72.5  BJJ 67.0  max 72.5
TD/GUARD/rec4           Boxer 15.5  Kickboxer 20.0  Wrestler 61.5  BJJ 49.0  max 61.5
SUB/GUARD/rec4          Boxer 18.0  Kickboxer 19.5  Wrestler 57.5  BJJ 55.5  max 57.5
HEAD/GUARD/rec4         Boxer 18.0  Kickboxer 22.0  Wrestler 47.0  BJJ 22.0  max 47.0
HEAD/GUARD/rec4/READ    Boxer 20.5  Kickboxer 30.0  Wrestler 46.5  BJJ 30.5  max 46.5
MAX/GUARD/rec4          Boxer 20.5  Kickboxer 34.0  Wrestler 45.0  BJJ 33.5  max 45.0
TD/COVER/rec4           Boxer 9.0  Kickboxer 5.0  Wrestler 36.0  BJJ 30.0  max 36.0
SUB/FIRST/rec4/READ     Boxer 4.0  Kickboxer 6.5  Wrestler 35.0  BJJ 25.0  max 35.0
CLINCH/FIRST/rec4/READ  Boxer 7.0  Kickboxer 3.0  Wrestler 34.0  BJJ 7.0  max 34.0
BODY/GUARD/rec4/READ    Boxer 32.5  Kickboxer 33.5  Wrestler 21.5  BJJ 22.5  max 33.5
TD/FIRST/rec4/READ      Boxer 6.0  Kickboxer 2.0  Wrestler 32.0  BJJ 25.0  max 32.0
MAX/COVER/rec4          Boxer 7.0  Kickboxer 10.0  Wrestler 29.0  BJJ 10.5  max 29.0
MAX/FIRST/rec4/READ     Boxer 1.0  Kickboxer 4.0  Wrestler 27.5  BJJ 13.5  max 27.5
FEINT/FIRST/rec4/READ   Boxer 3.0  Kickboxer 9.0  Wrestler 27.0  BJJ 6.5  max 27.0
BODY/GUARD/rec4         Boxer 27.0  Kickboxer 27.0  Wrestler 11.0  BJJ 24.0  max 27.0
GREEDY                  Boxer 9.0  Kickboxer 6.0  Wrestler 26.0  BJJ 13.0  max 26.0
SETUP/FIRST/rec4/READ   Boxer 13.0  Kickboxer 22.0  Wrestler 12.5  BJJ 3.5  max 22.0
HEAD/FIRST/rec4/READ    Boxer 4.0  Kickboxer 6.0  Wrestler 18.0  BJJ 14.0  max 18.0
FARM/FIRST/READ         Boxer 0.0  Kickboxer 5.0  Wrestler 13.0  BJJ 1.5  max 13.0
BODY/FIRST/rec4/READ    Boxer 5.0  Kickboxer 10.0  Wrestler 8.0  BJJ 7.5  max 10.0
BODY/COVER/rec4/READ    Boxer 6.0  Kickboxer 8.0  Wrestler 10.0  BJJ 8.0  max 10.0
BODY/COVER/rec4         Boxer 5.0  Kickboxer 8.0  Wrestler 6.0  BJJ 4.5  max 8.0
BODY/FIRST/rec4         Boxer 3.0  Kickboxer 4.0  Wrestler 4.5  BJJ 2.5  max 4.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.5  max 2.5
```

#### Fixed plans on AZ5 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 27.5  Kickboxer 58.0  Wrestler 54.0  BJJ 56.0  max 58.0
TD/COVER/rec4           Boxer 16.0  Kickboxer 20.0  Wrestler 34.0  BJJ 22.0  max 34.0
MAX/COVER/rec4          Boxer 9.0  Kickboxer 22.0  Wrestler 29.0  BJJ 6.5  max 29.0
SUB/FIRST/rec4/READ     Boxer 10.0  Kickboxer 14.5  Wrestler 28.0  BJJ 26.0  max 28.0
CLINCH/FIRST/rec4/READ  Boxer 11.0  Kickboxer 7.0  Wrestler 28.0  BJJ 7.0  max 28.0
TD/GUARD/rec4           Boxer 6.0  Kickboxer 13.0  Wrestler 27.0  BJJ 18.0  max 27.0
TD/FIRST/rec4/READ      Boxer 9.0  Kickboxer 8.0  Wrestler 26.0  BJJ 18.0  max 26.0
FEINT/FIRST/rec4/READ   Boxer 12.0  Kickboxer 22.0  Wrestler 25.0  BJJ 6.5  max 25.0
SETUP/FIRST/rec4/READ   Boxer 14.0  Kickboxer 25.0  Wrestler 9.5  BJJ 3.5  max 25.0
MAX/FIRST/rec4/READ     Boxer 6.0  Kickboxer 25.0  Wrestler 14.0  BJJ 10.5  max 25.0
SUB/GUARD/rec4          Boxer 8.0  Kickboxer 13.0  Wrestler 21.5  BJJ 22.5  max 22.5
MAX/GUARD/rec4          Boxer 6.0  Kickboxer 17.0  Wrestler 21.5  BJJ 5.5  max 21.5
HEAD/FIRST/rec4/READ    Boxer 5.0  Kickboxer 15.5  Wrestler 20.0  BJJ 8.0  max 20.0
HEAD/GUARD/rec4/READ    Boxer 10.0  Kickboxer 20.0  Wrestler 12.5  BJJ 2.5  max 20.0
GREEDY                  Boxer 10.0  Kickboxer 18.0  Wrestler 19.0  BJJ 9.0  max 19.0
HEAD/GUARD/rec4         Boxer 8.0  Kickboxer 19.0  Wrestler 16.5  BJJ 3.0  max 19.0
BODY/COVER/rec4/READ    Boxer 8.0  Kickboxer 10.0  Wrestler 12.5  BJJ 8.0  max 12.5
FARM/FIRST/READ         Boxer 1.0  Kickboxer 2.0  Wrestler 12.0  BJJ 1.5  max 12.0
BODY/FIRST/rec4/READ    Boxer 11.0  Kickboxer 10.0  Wrestler 11.5  BJJ 8.5  max 11.5
BODY/COVER/rec4         Boxer 8.0  Kickboxer 11.0  Wrestler 6.0  BJJ 3.5  max 11.0
BODY/GUARD/rec4/READ    Boxer 7.0  Kickboxer 7.0  Wrestler 9.0  BJJ 1.5  max 9.0
BODY/FIRST/rec4         Boxer 4.0  Kickboxer 8.0  Wrestler 5.5  BJJ 3.5  max 8.0
BODY/GUARD/rec4         Boxer 8.0  Kickboxer 3.0  Wrestler 5.5  BJJ 4.5  max 8.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.0  max 2.5
```

#### Fixed plans on A3+H2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 32.0  Kickboxer 51.0  Wrestler 71.5  BJJ 52.0  max 71.5
TD/GUARD/rec4           Boxer 8.0  Kickboxer 20.0  Wrestler 45.5  BJJ 33.0  max 45.5
SUB/GUARD/rec4          Boxer 12.0  Kickboxer 15.0  Wrestler 41.0  BJJ 38.5  max 41.0
MAX/GUARD/rec4          Boxer 5.5  Kickboxer 32.0  Wrestler 38.0  BJJ 10.0  max 38.0
CLINCH/FIRST/rec4/READ  Boxer 6.0  Kickboxer 2.0  Wrestler 36.0  BJJ 11.0  max 36.0
BODY/GUARD/rec4/READ    Boxer 24.0  Kickboxer 34.0  Wrestler 10.5  BJJ 6.5  max 34.0
BODY/GUARD/rec4         Boxer 25.5  Kickboxer 33.0  Wrestler 6.0  BJJ 8.5  max 33.0
TD/COVER/rec4           Boxer 6.0  Kickboxer 10.0  Wrestler 32.5  BJJ 30.0  max 32.5
GREEDY                  Boxer 12.0  Kickboxer 23.0  Wrestler 32.0  BJJ 11.0  max 32.0
HEAD/GUARD/rec4         Boxer 5.0  Kickboxer 22.0  Wrestler 32.0  BJJ 11.0  max 32.0
HEAD/GUARD/rec4/READ    Boxer 12.5  Kickboxer 31.5  Wrestler 31.5  BJJ 11.5  max 31.5
SUB/FIRST/rec4/READ     Boxer 11.0  Kickboxer 13.5  Wrestler 29.0  BJJ 28.0  max 29.0
TD/FIRST/rec4/READ      Boxer 7.0  Kickboxer 3.0  Wrestler 28.0  BJJ 21.0  max 28.0
BODY/COVER/rec4/READ    Boxer 18.5  Kickboxer 27.0  Wrestler 17.0  BJJ 9.0  max 27.0
SETUP/FIRST/rec4/READ   Boxer 22.0  Kickboxer 26.5  Wrestler 10.5  BJJ 4.5  max 26.5
FEINT/FIRST/rec4/READ   Boxer 8.0  Kickboxer 23.0  Wrestler 24.0  BJJ 8.5  max 24.0
HEAD/FIRST/rec4/READ    Boxer 7.0  Kickboxer 20.0  Wrestler 22.0  BJJ 14.0  max 22.0
BODY/COVER/rec4         Boxer 18.0  Kickboxer 20.5  Wrestler 10.0  BJJ 5.5  max 20.5
BODY/FIRST/rec4/READ    Boxer 11.0  Kickboxer 20.0  Wrestler 13.0  BJJ 7.5  max 20.0
MAX/FIRST/rec4/READ     Boxer 5.0  Kickboxer 16.0  Wrestler 20.0  BJJ 13.5  max 20.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 15.0  Wrestler 20.0  BJJ 10.0  max 20.0
BODY/FIRST/rec4         Boxer 13.0  Kickboxer 18.0  Wrestler 10.0  BJJ 3.5  max 18.0
FARM/FIRST/READ         Boxer 0.0  Kickboxer 5.0  Wrestler 12.5  BJJ 2.5  max 12.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.5  max 2.5
```

#### Fixed plans on A4+H2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 23.5  Kickboxer 51.5  Wrestler 68.5  BJJ 56.0  max 68.5
TD/GUARD/rec4           Boxer 4.0  Kickboxer 22.5  Wrestler 47.5  BJJ 38.0  max 47.5
SUB/GUARD/rec4          Boxer 7.0  Kickboxer 16.5  Wrestler 46.0  BJJ 42.5  max 46.0
BODY/GUARD/rec4/READ    Boxer 15.5  Kickboxer 39.0  Wrestler 11.5  BJJ 11.5  max 39.0
MAX/GUARD/rec4          Boxer 10.0  Kickboxer 36.5  Wrestler 38.0  BJJ 14.0  max 38.0
HEAD/GUARD/rec4         Boxer 4.5  Kickboxer 25.5  Wrestler 35.0  BJJ 12.0  max 35.0
CLINCH/FIRST/rec4/READ  Boxer 6.0  Kickboxer 1.0  Wrestler 34.0  BJJ 11.0  max 34.0
TD/COVER/rec4           Boxer 6.0  Kickboxer 9.0  Wrestler 33.5  BJJ 29.0  max 33.5
SUB/FIRST/rec4/READ     Boxer 7.0  Kickboxer 12.0  Wrestler 32.0  BJJ 28.0  max 32.0
BODY/GUARD/rec4         Boxer 15.5  Kickboxer 32.0  Wrestler 6.0  BJJ 8.5  max 32.0
HEAD/GUARD/rec4/READ    Boxer 8.0  Kickboxer 26.5  Wrestler 30.5  BJJ 12.5  max 30.5
GREEDY                  Boxer 6.0  Kickboxer 19.0  Wrestler 30.0  BJJ 14.0  max 30.0
TD/FIRST/rec4/READ      Boxer 4.0  Kickboxer 2.5  Wrestler 27.0  BJJ 24.0  max 27.0
BODY/COVER/rec4/READ    Boxer 12.0  Kickboxer 27.0  Wrestler 17.0  BJJ 7.0  max 27.0
FEINT/FIRST/rec4/READ   Boxer 5.0  Kickboxer 23.0  Wrestler 24.0  BJJ 8.5  max 24.0
SETUP/FIRST/rec4/READ   Boxer 16.0  Kickboxer 22.5  Wrestler 12.5  BJJ 3.5  max 22.5
MAX/COVER/rec4          Boxer 3.0  Kickboxer 16.0  Wrestler 22.0  BJJ 10.0  max 22.0
MAX/FIRST/rec4/READ     Boxer 5.0  Kickboxer 16.0  Wrestler 20.0  BJJ 14.5  max 20.0
HEAD/FIRST/rec4/READ    Boxer 2.0  Kickboxer 14.0  Wrestler 19.0  BJJ 15.0  max 19.0
BODY/COVER/rec4         Boxer 6.5  Kickboxer 17.5  Wrestler 10.0  BJJ 4.5  max 17.5
BODY/FIRST/rec4/READ    Boxer 7.0  Kickboxer 17.0  Wrestler 13.0  BJJ 7.5  max 17.0
BODY/FIRST/rec4         Boxer 8.0  Kickboxer 15.0  Wrestler 10.0  BJJ 3.5  max 15.0
FARM/FIRST/READ         Boxer 0.0  Kickboxer 5.0  Wrestler 13.0  BJJ 2.5  max 13.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.5  BJJ 1.5  max 2.5
```

#### Fixed plans on A3+H1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 37.0  Kickboxer 53.0  Wrestler 54.0  BJJ 49.5  max 54.0
TD/COVER/rec4           Boxer 9.0  Kickboxer 16.0  Wrestler 42.0  BJJ 22.0  max 42.0
TD/GUARD/rec4           Boxer 7.0  Kickboxer 9.0  Wrestler 38.5  BJJ 25.0  max 38.5
SETUP/FIRST/rec4/READ   Boxer 35.0  Kickboxer 37.0  Wrestler 12.0  BJJ 5.5  max 37.0
BODY/COVER/rec4/READ    Boxer 14.0  Kickboxer 35.0  Wrestler 13.0  BJJ 7.0  max 35.0
TD/FIRST/rec4/READ      Boxer 15.0  Kickboxer 9.0  Wrestler 32.0  BJJ 26.0  max 32.0
GREEDY                  Boxer 19.0  Kickboxer 25.0  Wrestler 31.0  BJJ 14.0  max 31.0
BODY/GUARD/rec4/READ    Boxer 28.0  Kickboxer 31.0  Wrestler 8.0  BJJ 4.0  max 31.0
BODY/COVER/rec4         Boxer 30.0  Kickboxer 31.0  Wrestler 10.5  BJJ 4.0  max 31.0
CLINCH/FIRST/rec4/READ  Boxer 15.0  Kickboxer 4.0  Wrestler 30.0  BJJ 10.0  max 30.0
BODY/GUARD/rec4         Boxer 27.5  Kickboxer 29.0  Wrestler 5.0  BJJ 4.0  max 29.0
BODY/FIRST/rec4         Boxer 20.0  Kickboxer 28.0  Wrestler 7.5  BJJ 6.0  max 28.0
SUB/FIRST/rec4/READ     Boxer 13.0  Kickboxer 14.0  Wrestler 22.0  BJJ 27.0  max 27.0
SUB/GUARD/rec4          Boxer 9.0  Kickboxer 9.0  Wrestler 27.0  BJJ 26.0  max 27.0
MAX/COVER/rec4          Boxer 11.0  Kickboxer 16.5  Wrestler 27.0  BJJ 10.0  max 27.0
HEAD/GUARD/rec4/READ    Boxer 11.0  Kickboxer 26.0  Wrestler 26.5  BJJ 7.5  max 26.5
BODY/FIRST/rec4/READ    Boxer 26.0  Kickboxer 26.0  Wrestler 13.5  BJJ 6.0  max 26.0
HEAD/FIRST/rec4/READ    Boxer 15.0  Kickboxer 25.0  Wrestler 23.0  BJJ 12.0  max 25.0
MAX/FIRST/rec4/READ     Boxer 12.5  Kickboxer 24.0  Wrestler 23.0  BJJ 18.5  max 24.0
MAX/GUARD/rec4          Boxer 8.0  Kickboxer 21.5  Wrestler 23.0  BJJ 8.0  max 23.0
FEINT/FIRST/rec4/READ   Boxer 17.0  Kickboxer 21.0  Wrestler 22.0  BJJ 10.5  max 22.0
HEAD/GUARD/rec4         Boxer 6.5  Kickboxer 15.0  Wrestler 21.0  BJJ 3.0  max 21.0
FARM/FIRST/READ         Boxer 2.0  Kickboxer 6.0  Wrestler 12.0  BJJ 1.5  max 12.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on D3+H1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 35.0  Kickboxer 51.0  Wrestler 53.0  BJJ 62.0  max 62.0
TD/GUARD/rec4           Boxer 7.0  Kickboxer 7.0  Wrestler 44.0  BJJ 29.0  max 44.0
GREEDY                  Boxer 13.0  Kickboxer 27.0  Wrestler 40.0  BJJ 17.0  max 40.0
SUB/GUARD/rec4          Boxer 11.0  Kickboxer 10.0  Wrestler 33.0  BJJ 40.0  max 40.0
TD/FIRST/rec4/READ      Boxer 8.0  Kickboxer 12.0  Wrestler 39.0  BJJ 28.0  max 39.0
SUB/FIRST/rec4/READ     Boxer 14.0  Kickboxer 7.0  Wrestler 32.0  BJJ 37.0  max 37.0
MAX/FIRST/rec4/READ     Boxer 7.0  Kickboxer 18.0  Wrestler 35.0  BJJ 14.0  max 35.0
BODY/COVER/rec4/READ    Boxer 24.0  Kickboxer 35.0  Wrestler 9.0  BJJ 2.0  max 35.0
HEAD/GUARD/rec4/READ    Boxer 13.0  Kickboxer 28.0  Wrestler 33.5  BJJ 15.0  max 33.5
FEINT/FIRST/rec4/READ   Boxer 13.0  Kickboxer 21.0  Wrestler 33.0  BJJ 14.0  max 33.0
MAX/GUARD/rec4          Boxer 11.0  Kickboxer 16.0  Wrestler 33.0  BJJ 10.0  max 33.0
HEAD/GUARD/rec4         Boxer 9.0  Kickboxer 16.0  Wrestler 33.0  BJJ 16.0  max 33.0
BODY/GUARD/rec4         Boxer 26.5  Kickboxer 31.5  Wrestler 9.0  BJJ 1.0  max 31.5
MAX/COVER/rec4          Boxer 7.0  Kickboxer 22.0  Wrestler 31.0  BJJ 11.0  max 31.0
TD/COVER/rec4           Boxer 7.0  Kickboxer 11.0  Wrestler 29.0  BJJ 31.0  max 31.0
BODY/GUARD/rec4/READ    Boxer 24.0  Kickboxer 30.0  Wrestler 12.5  BJJ 11.0  max 30.0
SETUP/FIRST/rec4/READ   Boxer 22.5  Kickboxer 26.0  Wrestler 12.0  BJJ 2.0  max 26.0
CLINCH/FIRST/rec4/READ  Boxer 10.0  Kickboxer 7.0  Wrestler 25.0  BJJ 12.0  max 25.0
HEAD/FIRST/rec4/READ    Boxer 9.0  Kickboxer 20.0  Wrestler 24.0  BJJ 8.0  max 24.0
BODY/FIRST/rec4/READ    Boxer 23.0  Kickboxer 20.0  Wrestler 9.0  BJJ 8.5  max 23.0
BODY/FIRST/rec4         Boxer 17.0  Kickboxer 23.0  Wrestler 8.0  BJJ 4.0  max 23.0
BODY/COVER/rec4         Boxer 22.0  Kickboxer 23.0  Wrestler 5.0  BJJ 6.0  max 23.0
FARM/FIRST/READ         Boxer 3.0  Kickboxer 4.5  Wrestler 4.5  BJJ 0.5  max 4.5
PASSIVE/FIRST/rec4/READ Boxer 0.0  Kickboxer 0.0  Wrestler 1.0  BJJ 0.5  max 1.0
```

#### Fixed plans on A3+H1+CW1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 41.0  Kickboxer 54.0  Wrestler 57.5  BJJ 49.0  max 57.5
TD/GUARD/rec4           Boxer 10.0  Kickboxer 8.0  Wrestler 39.0  BJJ 29.0  max 39.0
BODY/COVER/rec4/READ    Boxer 18.0  Kickboxer 38.0  Wrestler 10.0  BJJ 6.0  max 38.0
CLINCH/FIRST/rec4/READ  Boxer 18.0  Kickboxer 4.0  Wrestler 37.0  BJJ 10.0  max 37.0
BODY/COVER/rec4         Boxer 30.0  Kickboxer 35.0  Wrestler 9.0  BJJ 6.0  max 35.0
TD/COVER/rec4           Boxer 10.0  Kickboxer 15.0  Wrestler 34.0  BJJ 18.5  max 34.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 23.0  Wrestler 33.0  BJJ 9.0  max 33.0
GREEDY                  Boxer 14.0  Kickboxer 27.0  Wrestler 32.0  BJJ 12.0  max 32.0
SUB/GUARD/rec4          Boxer 8.0  Kickboxer 7.0  Wrestler 32.0  BJJ 25.0  max 32.0
HEAD/GUARD/rec4         Boxer 12.0  Kickboxer 15.5  Wrestler 31.0  BJJ 4.0  max 31.0
SUB/FIRST/rec4/READ     Boxer 9.0  Kickboxer 14.0  Wrestler 25.0  BJJ 30.0  max 30.0
MAX/GUARD/rec4          Boxer 7.0  Kickboxer 21.0  Wrestler 30.0  BJJ 10.0  max 30.0
TD/FIRST/rec4/READ      Boxer 9.0  Kickboxer 10.0  Wrestler 24.0  BJJ 29.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 12.5  Kickboxer 16.0  Wrestler 29.0  BJJ 13.0  max 29.0
BODY/FIRST/rec4         Boxer 19.0  Kickboxer 29.0  Wrestler 5.5  BJJ 6.0  max 29.0
BODY/GUARD/rec4         Boxer 28.0  Kickboxer 29.0  Wrestler 3.0  BJJ 1.0  max 29.0
BODY/GUARD/rec4/READ    Boxer 26.0  Kickboxer 29.0  Wrestler 5.5  BJJ 10.0  max 29.0
SETUP/FIRST/rec4/READ   Boxer 20.0  Kickboxer 28.0  Wrestler 10.0  BJJ 7.0  max 28.0
FEINT/FIRST/rec4/READ   Boxer 14.0  Kickboxer 21.0  Wrestler 27.5  BJJ 10.5  max 27.5
HEAD/GUARD/rec4/READ    Boxer 9.0  Kickboxer 27.0  Wrestler 25.5  BJJ 8.0  max 27.0
HEAD/FIRST/rec4/READ    Boxer 11.0  Kickboxer 26.0  Wrestler 23.0  BJJ 9.5  max 26.0
BODY/FIRST/rec4/READ    Boxer 22.0  Kickboxer 25.0  Wrestler 11.0  BJJ 8.5  max 25.0
FARM/FIRST/READ         Boxer 0.0  Kickboxer 3.0  Wrestler 7.5  BJJ 2.5  max 7.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on A3+H1+GC1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 32.0  Kickboxer 51.0  Wrestler 58.0  BJJ 52.5  max 58.0
TD/GUARD/rec4           Boxer 8.0  Kickboxer 9.0  Wrestler 41.0  BJJ 25.0  max 41.0
BODY/COVER/rec4/READ    Boxer 16.0  Kickboxer 36.0  Wrestler 14.5  BJJ 10.0  max 36.0
BODY/GUARD/rec4/READ    Boxer 28.0  Kickboxer 35.0  Wrestler 10.0  BJJ 5.0  max 35.0
TD/COVER/rec4           Boxer 8.0  Kickboxer 16.0  Wrestler 35.0  BJJ 23.0  max 35.0
SETUP/FIRST/rec4/READ   Boxer 32.0  Kickboxer 34.0  Wrestler 11.5  BJJ 6.0  max 34.0
GREEDY                  Boxer 18.0  Kickboxer 25.0  Wrestler 34.0  BJJ 13.0  max 34.0
BODY/COVER/rec4         Boxer 31.0  Kickboxer 30.0  Wrestler 7.5  BJJ 4.0  max 31.0
SUB/GUARD/rec4          Boxer 10.0  Kickboxer 8.0  Wrestler 30.0  BJJ 24.5  max 30.0
TD/FIRST/rec4/READ      Boxer 14.0  Kickboxer 9.0  Wrestler 24.0  BJJ 29.0  max 29.0
CLINCH/FIRST/rec4/READ  Boxer 15.0  Kickboxer 6.0  Wrestler 29.0  BJJ 10.0  max 29.0
BODY/GUARD/rec4         Boxer 27.5  Kickboxer 29.0  Wrestler 4.5  BJJ 6.0  max 29.0
BODY/FIRST/rec4         Boxer 17.0  Kickboxer 28.0  Wrestler 8.5  BJJ 5.5  max 28.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 15.5  Wrestler 28.0  BJJ 10.0  max 28.0
SUB/FIRST/rec4/READ     Boxer 16.0  Kickboxer 13.0  Wrestler 25.0  BJJ 27.0  max 27.0
BODY/FIRST/rec4/READ    Boxer 25.0  Kickboxer 26.5  Wrestler 13.5  BJJ 7.0  max 26.5
HEAD/GUARD/rec4         Boxer 9.5  Kickboxer 20.0  Wrestler 26.0  BJJ 5.0  max 26.0
HEAD/GUARD/rec4/READ    Boxer 12.0  Kickboxer 26.0  Wrestler 26.0  BJJ 7.5  max 26.0
FEINT/FIRST/rec4/READ   Boxer 16.0  Kickboxer 21.0  Wrestler 25.0  BJJ 10.5  max 25.0
MAX/FIRST/rec4/READ     Boxer 14.5  Kickboxer 25.0  Wrestler 24.0  BJJ 18.5  max 25.0
HEAD/FIRST/rec4/READ    Boxer 13.0  Kickboxer 24.0  Wrestler 19.0  BJJ 12.0  max 24.0
MAX/GUARD/rec4          Boxer 10.0  Kickboxer 23.5  Wrestler 16.0  BJJ 12.0  max 23.5
FARM/FIRST/READ         Boxer 3.0  Kickboxer 7.0  Wrestler 14.0  BJJ 1.5  max 14.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A3+H1+GC2 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 37.0  Kickboxer 62.0  Wrestler 60.0  BJJ 62.5  max 62.5
TD/COVER/rec4           Boxer 9.0  Kickboxer 17.0  Wrestler 38.0  BJJ 23.0  max 38.0
TD/GUARD/rec4           Boxer 12.0  Kickboxer 16.0  Wrestler 37.0  BJJ 28.0  max 37.0
HEAD/GUARD/rec4/READ    Boxer 13.0  Kickboxer 32.0  Wrestler 37.0  BJJ 13.5  max 37.0
SETUP/FIRST/rec4/READ   Boxer 31.0  Kickboxer 36.0  Wrestler 10.0  BJJ 5.0  max 36.0
BODY/GUARD/rec4/READ    Boxer 34.0  Kickboxer 36.0  Wrestler 11.5  BJJ 3.5  max 36.0
BODY/COVER/rec4/READ    Boxer 16.0  Kickboxer 35.0  Wrestler 12.5  BJJ 10.0  max 35.0
FEINT/FIRST/rec4/READ   Boxer 14.0  Kickboxer 20.0  Wrestler 33.0  BJJ 10.5  max 33.0
TD/FIRST/rec4/READ      Boxer 14.0  Kickboxer 11.0  Wrestler 31.0  BJJ 32.0  max 32.0
GREEDY                  Boxer 20.0  Kickboxer 24.0  Wrestler 32.0  BJJ 11.0  max 32.0
SUB/GUARD/rec4          Boxer 15.0  Kickboxer 12.0  Wrestler 32.0  BJJ 27.0  max 32.0
BODY/FIRST/rec4/READ    Boxer 31.0  Kickboxer 25.5  Wrestler 12.5  BJJ 7.0  max 31.0
BODY/FIRST/rec4         Boxer 14.0  Kickboxer 31.0  Wrestler 8.0  BJJ 4.5  max 31.0
MAX/GUARD/rec4          Boxer 14.0  Kickboxer 28.5  Wrestler 29.0  BJJ 12.0  max 29.0
BODY/GUARD/rec4         Boxer 28.5  Kickboxer 29.0  Wrestler 8.0  BJJ 4.0  max 29.0
BODY/COVER/rec4         Boxer 28.0  Kickboxer 29.0  Wrestler 8.5  BJJ 5.5  max 29.0
HEAD/GUARD/rec4         Boxer 11.5  Kickboxer 22.0  Wrestler 28.5  BJJ 12.5  max 28.5
CLINCH/FIRST/rec4/READ  Boxer 15.0  Kickboxer 5.0  Wrestler 28.0  BJJ 9.0  max 28.0
MAX/FIRST/rec4/READ     Boxer 14.5  Kickboxer 27.0  Wrestler 24.0  BJJ 15.5  max 27.0
SUB/FIRST/rec4/READ     Boxer 15.0  Kickboxer 15.0  Wrestler 24.0  BJJ 26.5  max 26.5
MAX/COVER/rec4          Boxer 12.0  Kickboxer 16.5  Wrestler 26.5  BJJ 11.5  max 26.5
HEAD/FIRST/rec4/READ    Boxer 17.0  Kickboxer 21.0  Wrestler 17.0  BJJ 12.5  max 21.0
FARM/FIRST/READ         Boxer 3.0  Kickboxer 6.0  Wrestler 11.5  BJJ 2.5  max 11.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A3+H1+GC1+C (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 61.0  Kickboxer 46.0  Wrestler 54.0  BJJ 44.0  max 61.0
BODY/COVER/rec4         Boxer 47.5  Kickboxer 42.0  Wrestler 9.5  BJJ 3.0  max 47.5
TD/COVER/rec4           Boxer 21.0  Kickboxer 22.5  Wrestler 45.0  BJJ 23.0  max 45.0
BODY/COVER/rec4/READ    Boxer 37.0  Kickboxer 43.5  Wrestler 12.5  BJJ 9.0  max 43.5
SETUP/FIRST/rec4/READ   Boxer 38.5  Kickboxer 32.5  Wrestler 13.5  BJJ 6.0  max 38.5
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 25.0  Wrestler 11.0  BJJ 6.5  max 36.0
GREEDY                  Boxer 22.0  Kickboxer 33.0  Wrestler 23.0  BJJ 11.0  max 33.0
BODY/GUARD/rec4         Boxer 33.0  Kickboxer 20.5  Wrestler 6.5  BJJ 3.0  max 33.0
BODY/GUARD/rec4/READ    Boxer 33.0  Kickboxer 27.0  Wrestler 10.5  BJJ 6.0  max 33.0
TD/FIRST/rec4/READ      Boxer 21.0  Kickboxer 11.0  Wrestler 32.0  BJJ 23.0  max 32.0
BODY/FIRST/rec4/READ    Boxer 32.0  Kickboxer 24.0  Wrestler 15.5  BJJ 7.0  max 32.0
FEINT/FIRST/rec4/READ   Boxer 21.0  Kickboxer 21.0  Wrestler 30.5  BJJ 12.0  max 30.5
MAX/COVER/rec4          Boxer 21.0  Kickboxer 27.0  Wrestler 30.0  BJJ 12.0  max 30.0
HEAD/GUARD/rec4/READ    Boxer 18.0  Kickboxer 29.0  Wrestler 29.0  BJJ 2.5  max 29.0
MAX/FIRST/rec4/READ     Boxer 20.0  Kickboxer 24.0  Wrestler 28.0  BJJ 14.5  max 28.0
HEAD/FIRST/rec4/READ    Boxer 19.0  Kickboxer 27.0  Wrestler 20.0  BJJ 9.5  max 27.0
MAX/GUARD/rec4          Boxer 19.0  Kickboxer 26.5  Wrestler 20.0  BJJ 12.0  max 26.5
CLINCH/FIRST/rec4/READ  Boxer 24.0  Kickboxer 5.0  Wrestler 26.0  BJJ 10.0  max 26.0
SUB/FIRST/rec4/READ     Boxer 18.0  Kickboxer 14.0  Wrestler 24.0  BJJ 24.0  max 24.0
TD/GUARD/rec4           Boxer 15.0  Kickboxer 9.5  Wrestler 23.0  BJJ 13.0  max 23.0
SUB/GUARD/rec4          Boxer 13.0  Kickboxer 7.0  Wrestler 23.0  BJJ 17.0  max 23.0
HEAD/GUARD/rec4         Boxer 13.0  Kickboxer 21.0  Wrestler 17.5  BJJ 7.0  max 21.0
FARM/FIRST/READ         Boxer 2.0  Kickboxer 5.0  Wrestler 15.0  BJJ 1.5  max 15.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A3+H1+GC1+CW1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 36.0  Kickboxer 50.0  Wrestler 59.0  BJJ 48.0  max 59.0
BODY/COVER/rec4/READ    Boxer 20.0  Kickboxer 39.0  Wrestler 9.5  BJJ 7.5  max 39.0
GREEDY                  Boxer 19.0  Kickboxer 26.0  Wrestler 35.0  BJJ 18.0  max 35.0
TD/GUARD/rec4           Boxer 13.0  Kickboxer 10.0  Wrestler 35.0  BJJ 31.5  max 35.0
BODY/COVER/rec4         Boxer 31.0  Kickboxer 35.0  Wrestler 9.0  BJJ 8.0  max 35.0
SUB/GUARD/rec4          Boxer 11.0  Kickboxer 9.0  Wrestler 34.0  BJJ 28.0  max 34.0
HEAD/GUARD/rec4/READ    Boxer 12.0  Kickboxer 27.0  Wrestler 33.0  BJJ 9.0  max 33.0
BODY/GUARD/rec4/READ    Boxer 25.0  Kickboxer 32.0  Wrestler 9.5  BJJ 9.0  max 32.0
CLINCH/FIRST/rec4/READ  Boxer 19.0  Kickboxer 6.0  Wrestler 30.0  BJJ 8.0  max 30.0
BODY/FIRST/rec4         Boxer 18.0  Kickboxer 30.0  Wrestler 6.5  BJJ 6.0  max 30.0
MAX/GUARD/rec4          Boxer 8.0  Kickboxer 21.0  Wrestler 30.0  BJJ 11.0  max 30.0
BODY/GUARD/rec4         Boxer 30.0  Kickboxer 27.0  Wrestler 4.0  BJJ 4.0  max 30.0
HEAD/GUARD/rec4         Boxer 12.0  Kickboxer 20.5  Wrestler 29.0  BJJ 3.0  max 29.0
SUB/FIRST/rec4/READ     Boxer 13.0  Kickboxer 13.0  Wrestler 28.5  BJJ 27.0  max 28.5
TD/FIRST/rec4/READ      Boxer 12.0  Kickboxer 9.0  Wrestler 28.0  BJJ 25.0  max 28.0
TD/COVER/rec4           Boxer 5.0  Kickboxer 14.0  Wrestler 28.0  BJJ 28.0  max 28.0
SETUP/FIRST/rec4/READ   Boxer 21.0  Kickboxer 27.0  Wrestler 10.0  BJJ 9.0  max 27.0
MAX/FIRST/rec4/READ     Boxer 14.5  Kickboxer 18.0  Wrestler 27.0  BJJ 16.0  max 27.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 20.0  Wrestler 25.0  BJJ 7.0  max 25.0
BODY/FIRST/rec4/READ    Boxer 22.0  Kickboxer 24.0  Wrestler 11.0  BJJ 8.5  max 24.0
HEAD/FIRST/rec4/READ    Boxer 11.0  Kickboxer 23.0  Wrestler 24.0  BJJ 10.0  max 24.0
FEINT/FIRST/rec4/READ   Boxer 13.0  Kickboxer 18.0  Wrestler 23.0  BJJ 9.5  max 23.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.0  Wrestler 9.5  BJJ 2.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on A2+H1+GC1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 36.5  Kickboxer 48.0  Wrestler 54.0  BJJ 52.5  max 54.0
TD/GUARD/rec4           Boxer 9.0  Kickboxer 10.0  Wrestler 41.0  BJJ 26.0  max 41.0
BODY/GUARD/rec4/READ    Boxer 27.0  Kickboxer 35.0  Wrestler 10.0  BJJ 5.0  max 35.0
BODY/COVER/rec4/READ    Boxer 19.0  Kickboxer 35.0  Wrestler 14.5  BJJ 11.0  max 35.0
SETUP/FIRST/rec4/READ   Boxer 32.0  Kickboxer 34.0  Wrestler 11.5  BJJ 6.0  max 34.0
TD/COVER/rec4           Boxer 9.0  Kickboxer 16.0  Wrestler 34.0  BJJ 20.0  max 34.0
GREEDY                  Boxer 20.0  Kickboxer 24.0  Wrestler 33.0  BJJ 13.0  max 33.0
BODY/COVER/rec4         Boxer 32.0  Kickboxer 29.0  Wrestler 7.5  BJJ 4.0  max 32.0
MAX/COVER/rec4          Boxer 11.0  Kickboxer 16.5  Wrestler 31.0  BJJ 11.0  max 31.0
CLINCH/FIRST/rec4/READ  Boxer 16.0  Kickboxer 6.0  Wrestler 29.0  BJJ 10.0  max 29.0
BODY/FIRST/rec4         Boxer 17.0  Kickboxer 29.0  Wrestler 8.5  BJJ 5.5  max 29.0
TD/FIRST/rec4/READ      Boxer 16.0  Kickboxer 9.0  Wrestler 24.0  BJJ 28.0  max 28.0
BODY/GUARD/rec4         Boxer 26.5  Kickboxer 28.0  Wrestler 4.5  BJJ 6.0  max 28.0
BODY/FIRST/rec4/READ    Boxer 27.0  Kickboxer 25.0  Wrestler 13.5  BJJ 7.0  max 27.0
SUB/FIRST/rec4/READ     Boxer 16.0  Kickboxer 13.0  Wrestler 26.0  BJJ 27.0  max 27.0
HEAD/GUARD/rec4/READ    Boxer 9.0  Kickboxer 25.0  Wrestler 27.0  BJJ 7.5  max 27.0
HEAD/FIRST/rec4/READ    Boxer 14.0  Kickboxer 26.0  Wrestler 19.0  BJJ 10.0  max 26.0
SUB/GUARD/rec4          Boxer 10.0  Kickboxer 7.0  Wrestler 26.0  BJJ 20.5  max 26.0
FEINT/FIRST/rec4/READ   Boxer 16.0  Kickboxer 21.0  Wrestler 25.0  BJJ 11.5  max 25.0
MAX/FIRST/rec4/READ     Boxer 14.5  Kickboxer 24.0  Wrestler 24.0  BJJ 17.5  max 24.0
HEAD/GUARD/rec4         Boxer 9.0  Kickboxer 20.0  Wrestler 24.0  BJJ 6.0  max 24.0
MAX/GUARD/rec4          Boxer 11.0  Kickboxer 22.5  Wrestler 17.0  BJJ 13.0  max 22.5
FARM/FIRST/READ         Boxer 4.0  Kickboxer 7.0  Wrestler 14.0  BJJ 1.5  max 14.0
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A2+H1+GC1+CW1 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 37.0  Kickboxer 48.0  Wrestler 57.0  BJJ 45.0  max 57.0
BODY/COVER/rec4/READ    Boxer 23.0  Kickboxer 40.0  Wrestler 9.5  BJJ 8.5  max 40.0
TD/GUARD/rec4           Boxer 13.0  Kickboxer 10.0  Wrestler 35.0  BJJ 31.5  max 35.0
GREEDY                  Boxer 20.0  Kickboxer 24.0  Wrestler 34.0  BJJ 21.0  max 34.0
SUB/GUARD/rec4          Boxer 11.0  Kickboxer 9.0  Wrestler 33.0  BJJ 25.0  max 33.0
BODY/COVER/rec4         Boxer 31.0  Kickboxer 33.0  Wrestler 9.0  BJJ 8.0  max 33.0
BODY/GUARD/rec4/READ    Boxer 24.0  Kickboxer 32.0  Wrestler 9.5  BJJ 9.0  max 32.0
TD/FIRST/rec4/READ      Boxer 13.0  Kickboxer 9.0  Wrestler 31.0  BJJ 24.0  max 31.0
SUB/FIRST/rec4/READ     Boxer 14.0  Kickboxer 13.0  Wrestler 27.5  BJJ 31.0  max 31.0
HEAD/GUARD/rec4/READ    Boxer 10.0  Kickboxer 27.0  Wrestler 31.0  BJJ 11.0  max 31.0
BODY/FIRST/rec4         Boxer 18.0  Kickboxer 30.0  Wrestler 6.5  BJJ 6.0  max 30.0
BODY/GUARD/rec4         Boxer 30.0  Kickboxer 28.0  Wrestler 4.0  BJJ 4.0  max 30.0
CLINCH/FIRST/rec4/READ  Boxer 17.0  Kickboxer 6.0  Wrestler 29.0  BJJ 8.0  max 29.0
MAX/GUARD/rec4          Boxer 9.0  Kickboxer 21.0  Wrestler 28.0  BJJ 11.0  max 28.0
HEAD/GUARD/rec4         Boxer 13.0  Kickboxer 19.5  Wrestler 28.0  BJJ 3.0  max 28.0
MAX/COVER/rec4          Boxer 10.0  Kickboxer 22.0  Wrestler 27.0  BJJ 8.0  max 27.0
TD/COVER/rec4           Boxer 4.0  Kickboxer 14.0  Wrestler 27.0  BJJ 24.0  max 27.0
SETUP/FIRST/rec4/READ   Boxer 23.0  Kickboxer 26.0  Wrestler 10.0  BJJ 9.0  max 26.0
MAX/FIRST/rec4/READ     Boxer 14.5  Kickboxer 18.0  Wrestler 26.0  BJJ 16.0  max 26.0
HEAD/FIRST/rec4/READ    Boxer 14.0  Kickboxer 21.0  Wrestler 25.0  BJJ 8.0  max 25.0
BODY/FIRST/rec4/READ    Boxer 23.0  Kickboxer 21.0  Wrestler 11.0  BJJ 7.5  max 23.0
FEINT/FIRST/rec4/READ   Boxer 14.5  Kickboxer 18.0  Wrestler 23.0  BJJ 10.5  max 23.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.0  Wrestler 9.5  BJJ 2.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on A3+H1+GC2+CALL (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 52.0  Kickboxer 62.0  Wrestler 44.0  BJJ 42.5  max 62.0
BODY/COVER/rec4/READ    Boxer 40.0  Kickboxer 50.0  Wrestler 17.0  BJJ 8.5  max 50.0
BODY/GUARD/rec4/READ    Boxer 48.0  Kickboxer 40.0  Wrestler 12.0  BJJ 10.5  max 48.0
BODY/GUARD/rec4         Boxer 43.0  Kickboxer 38.5  Wrestler 12.0  BJJ 8.0  max 43.0
BODY/COVER/rec4         Boxer 40.0  Kickboxer 41.0  Wrestler 15.0  BJJ 13.0  max 41.0
BODY/FIRST/rec4/READ    Boxer 40.5  Kickboxer 38.0  Wrestler 12.0  BJJ 11.5  max 40.5
SETUP/FIRST/rec4/READ   Boxer 35.0  Kickboxer 40.0  Wrestler 21.0  BJJ 10.0  max 40.0
MAX/GUARD/rec4          Boxer 24.0  Kickboxer 38.0  Wrestler 29.0  BJJ 14.0  max 38.0
TD/GUARD/rec4           Boxer 21.0  Kickboxer 19.0  Wrestler 36.5  BJJ 24.0  max 36.5
TD/COVER/rec4           Boxer 20.0  Kickboxer 16.0  Wrestler 36.0  BJJ 20.0  max 36.0
GREEDY                  Boxer 34.5  Kickboxer 33.0  Wrestler 26.0  BJJ 16.0  max 34.5
BODY/FIRST/rec4         Boxer 33.0  Kickboxer 31.0  Wrestler 17.0  BJJ 14.0  max 33.0
HEAD/GUARD/rec4         Boxer 17.5  Kickboxer 33.0  Wrestler 23.0  BJJ 11.0  max 33.0
MAX/COVER/rec4          Boxer 17.0  Kickboxer 33.0  Wrestler 28.5  BJJ 18.0  max 33.0
HEAD/GUARD/rec4/READ    Boxer 20.0  Kickboxer 31.0  Wrestler 31.5  BJJ 17.0  max 31.5
TD/FIRST/rec4/READ      Boxer 13.0  Kickboxer 11.0  Wrestler 31.0  BJJ 24.0  max 31.0
FEINT/FIRST/rec4/READ   Boxer 21.0  Kickboxer 29.0  Wrestler 15.0  BJJ 18.5  max 29.0
HEAD/FIRST/rec4/READ    Boxer 22.0  Kickboxer 28.0  Wrestler 20.0  BJJ 16.0  max 28.0
MAX/FIRST/rec4/READ     Boxer 24.0  Kickboxer 27.5  Wrestler 25.0  BJJ 15.0  max 27.5
SUB/FIRST/rec4/READ     Boxer 26.0  Kickboxer 15.0  Wrestler 20.0  BJJ 15.0  max 26.0
SUB/GUARD/rec4          Boxer 19.0  Kickboxer 21.0  Wrestler 20.0  BJJ 22.0  max 22.0
CLINCH/FIRST/rec4/READ  Boxer 19.5  Kickboxer 5.0  Wrestler 20.0  BJJ 12.5  max 20.0
FARM/FIRST/READ         Boxer 3.0  Kickboxer 5.0  Wrestler 13.5  BJJ 2.5  max 13.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A3+H1+GC2+BOXA5 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 49.0  Kickboxer 59.0  Wrestler 53.0  BJJ 56.5  max 59.0
BODY/GUARD/rec4/READ    Boxer 42.0  Kickboxer 33.0  Wrestler 11.5  BJJ 4.5  max 42.0
TD/GUARD/rec4           Boxer 19.0  Kickboxer 15.0  Wrestler 37.0  BJJ 26.0  max 37.0
SETUP/FIRST/rec4/READ   Boxer 36.0  Kickboxer 34.0  Wrestler 10.0  BJJ 5.0  max 36.0
BODY/GUARD/rec4         Boxer 33.0  Kickboxer 27.0  Wrestler 8.0  BJJ 4.0  max 33.0
HEAD/GUARD/rec4/READ    Boxer 22.0  Kickboxer 32.0  Wrestler 33.0  BJJ 8.5  max 33.0
BODY/COVER/rec4         Boxer 33.0  Kickboxer 25.0  Wrestler 8.5  BJJ 5.5  max 33.0
TD/COVER/rec4           Boxer 13.0  Kickboxer 16.0  Wrestler 33.0  BJJ 24.0  max 33.0
BODY/COVER/rec4/READ    Boxer 32.0  Kickboxer 32.0  Wrestler 12.5  BJJ 10.0  max 32.0
BODY/FIRST/rec4/READ    Boxer 31.0  Kickboxer 20.0  Wrestler 12.5  BJJ 7.0  max 31.0
BODY/FIRST/rec4         Boxer 23.0  Kickboxer 30.0  Wrestler 8.0  BJJ 4.5  max 30.0
MAX/GUARD/rec4          Boxer 19.0  Kickboxer 29.5  Wrestler 26.0  BJJ 13.0  max 29.5
TD/FIRST/rec4/READ      Boxer 17.0  Kickboxer 10.0  Wrestler 28.0  BJJ 29.0  max 29.0
FEINT/FIRST/rec4/READ   Boxer 17.0  Kickboxer 18.0  Wrestler 29.0  BJJ 9.5  max 29.0
GREEDY                  Boxer 23.0  Kickboxer 22.0  Wrestler 29.0  BJJ 12.0  max 29.0
SUB/GUARD/rec4          Boxer 17.0  Kickboxer 11.0  Wrestler 27.0  BJJ 27.0  max 27.0
MAX/COVER/rec4          Boxer 17.0  Kickboxer 15.0  Wrestler 26.5  BJJ 12.5  max 26.5
HEAD/GUARD/rec4         Boxer 18.0  Kickboxer 24.0  Wrestler 25.5  BJJ 11.5  max 25.5
MAX/FIRST/rec4/READ     Boxer 16.0  Kickboxer 25.0  Wrestler 24.0  BJJ 15.5  max 25.0
SUB/FIRST/rec4/READ     Boxer 20.0  Kickboxer 13.0  Wrestler 21.0  BJJ 24.5  max 24.5
CLINCH/FIRST/rec4/READ  Boxer 17.0  Kickboxer 5.0  Wrestler 23.0  BJJ 8.0  max 23.0
HEAD/FIRST/rec4/READ    Boxer 17.0  Kickboxer 19.0  Wrestler 16.0  BJJ 12.5  max 19.0
FARM/FIRST/READ         Boxer 2.0  Kickboxer 6.0  Wrestler 11.5  BJJ 2.5  max 11.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```

#### Fixed plans on A3+H1+GC2+BOXP5 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 65.0  Kickboxer 54.0  Wrestler 50.0  BJJ 51.5  max 65.0
BODY/COVER/rec4         Boxer 61.0  Kickboxer 24.0  Wrestler 8.5  BJJ 5.5  max 61.0
BODY/GUARD/rec4         Boxer 59.0  Kickboxer 22.0  Wrestler 8.0  BJJ 4.0  max 59.0
BODY/GUARD/rec4/READ    Boxer 55.0  Kickboxer 32.0  Wrestler 11.5  BJJ 3.5  max 55.0
BODY/FIRST/rec4/READ    Boxer 52.0  Kickboxer 19.0  Wrestler 12.5  BJJ 7.0  max 52.0
BODY/COVER/rec4/READ    Boxer 50.5  Kickboxer 29.0  Wrestler 12.5  BJJ 10.0  max 50.5
BODY/FIRST/rec4         Boxer 47.0  Kickboxer 26.0  Wrestler 8.0  BJJ 4.5  max 47.0
TD/COVER/rec4           Boxer 41.0  Kickboxer 15.0  Wrestler 34.0  BJJ 21.0  max 41.0
SUB/FIRST/rec4/READ     Boxer 40.0  Kickboxer 13.0  Wrestler 19.0  BJJ 24.5  max 40.0
SETUP/FIRST/rec4/READ   Boxer 40.0  Kickboxer 30.0  Wrestler 11.0  BJJ 5.0  max 40.0
TD/GUARD/rec4           Boxer 40.0  Kickboxer 16.0  Wrestler 30.0  BJJ 23.0  max 40.0
HEAD/FIRST/rec4/READ    Boxer 36.0  Kickboxer 21.0  Wrestler 16.0  BJJ 11.5  max 36.0
GREEDY                  Boxer 36.0  Kickboxer 22.0  Wrestler 30.0  BJJ 10.0  max 36.0
MAX/GUARD/rec4          Boxer 36.0  Kickboxer 24.0  Wrestler 26.0  BJJ 11.0  max 36.0
HEAD/GUARD/rec4         Boxer 36.0  Kickboxer 22.0  Wrestler 26.5  BJJ 10.5  max 36.0
HEAD/GUARD/rec4/READ    Boxer 36.0  Kickboxer 29.0  Wrestler 32.0  BJJ 6.5  max 36.0
FEINT/FIRST/rec4/READ   Boxer 33.0  Kickboxer 17.0  Wrestler 28.0  BJJ 8.5  max 33.0
SUB/GUARD/rec4          Boxer 33.0  Kickboxer 10.0  Wrestler 28.0  BJJ 21.0  max 33.0
TD/FIRST/rec4/READ      Boxer 32.0  Kickboxer 10.0  Wrestler 24.0  BJJ 28.0  max 32.0
MAX/FIRST/rec4/READ     Boxer 32.0  Kickboxer 24.0  Wrestler 20.0  BJJ 14.5  max 32.0
CLINCH/FIRST/rec4/READ  Boxer 30.0  Kickboxer 5.0  Wrestler 24.0  BJJ 9.0  max 30.0
MAX/COVER/rec4          Boxer 21.0  Kickboxer 15.0  Wrestler 27.5  BJJ 11.5  max 27.5
FARM/FIRST/READ         Boxer 1.0  Kickboxer 5.0  Wrestler 10.5  BJJ 2.5  max 10.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 1.5  BJJ 1.0  max 1.5
```
RESULT_ROW V14 bar 7/7 gates 9/10 answer max COVER 84.8 differ false
RESULT_ROW C bar 3/7 gates 8/10 answer max COVER 89.3 differ false
RESULT_ROW B1 bar 4/7 gates 7/10 answer max COVER 84.0 differ false
RESULT_ROW B2 bar 3/7 gates 5/10 answer max COVER 83.7 differ false
RESULT_ROW D2 bar 4/7 gates 5/10 answer max GUARD_COVER 84.1 differ false
RESULT_ROW D3 bar 2/7 gates 5/10 answer max GUARD_COVER 89.0 differ false
RESULT_ROW D4 bar 1/7 gates 4/10 answer max GUARD_COVER 90.8 differ false
RESULT_ROW A2 bar 3/7 gates 5/10 answer max GUARD 58.4 differ false
RESULT_ROW A3 bar 3/7 gates 5/10 answer max GUARD 66.6 differ false
RESULT_ROW A4 bar 2/7 gates 4/10 answer max GUARD 69.4 differ false
RESULT_ROW AZ5 bar 4/7 gates 5/10 answer max GUARD_ZONE 67.7 differ false
RESULT_ROW A3+H2 bar 3/7 gates 5/10 answer max GUARD 59.7 differ false
RESULT_ROW A4+H2 bar 3/7 gates 5/10 answer max GUARD 60.3 differ false
RESULT_ROW A3+H1 bar 5/7 gates 8/10 answer max COVER 60.3 differ true
RESULT_ROW D3+H1 bar 5/7 gates 8/10 answer max GUARD_COVER 78.9 differ false
RESULT_ROW A3+H1+CW1 bar 5/7 gates 8/10 answer max COVER 48.7 differ true
RESULT_ROW A3+H1+GC1 bar 5/7 gates 8/10 answer max COVER 58.3 differ true
RESULT_ROW A3+H1+GC2 bar 5/7 gates 8/10 answer max COVER 43.7 differ true
RESULT_ROW A3+H1+GC1+C bar 6/7 gates 9/10 answer max COVER 80.3 differ true
RESULT_ROW A3+H1+GC1+CW1 bar 5/7 gates 8/10 answer max COVER 45.9 differ true
RESULT_ROW A2+H1+GC1 bar 5/7 gates 8/10 answer max COVER 58.6 differ true
RESULT_ROW A2+H1+GC1+CW1 bar 5/7 gates 8/10 answer max COVER 46.1 differ true
RESULT_ROW A3+H1+GC2+CALL bar 4/7 gates 7/10 answer max COVER 38.4 differ true
RESULT_ROW A3+H1+GC2+BOXA5 bar 7/7 gates 10/10 answer max GUARD 46.6 differ true
RESULT_ROW A3+H1+GC2+BOXP5 bar 4/7 gates 7/10 answer max COVER 45.6 differ true
