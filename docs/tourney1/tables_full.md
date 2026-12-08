### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)

| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | boxer | kickboxer | wrestler | technician | release gates | finishes | Read premium | L v GREEDY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v15_CTL | 73.4 | 13.7 | 36.1 | 21.4 | 67.8 | 82.0 | 67.8 | 72.0 | 73.4 | 79.0 | 9/10 | 55.8 | 8.6 | 74.9 |
| v15_UPKICK-BANDK-KITJ | 57.5 | 10.6 | 14.1 | 16.8 | 46.1 | 74.2 | 66.8 | 71.3 | 49.6 | 47.1 | 10/10 | 56.4 | 8.7 | 74.6 |

### The release gates side by side

| gate | v15_CTL | v15_UPKICK-BANDK-KITJ |
|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 66.8 |
| KO+TKO+SUB 45-60% | PASS 55.8 | PASS 56.4 |
| Decision 38-52% | PASS 44.2 | PASS 43.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 54.2 | PASS 52.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.3 | PASS strikers 50.0 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.0 | PASS Kickboxer v BJJ 56.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.5; BJJ TD/GUARD/rec4 28.0 | PASS Boxer BODY/COVER/rec4/READ 37.0; Kickboxer SETUP/FIRST/rec4/READ 43.0; Wrestler TD/COVER/rec4 34.0; BJJ SUB/GUARD/rec4 29.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.6 (premium 8.6) | PASS 58.7 (premium 8.7) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.9 | PASS 74.6 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 49.7, Wrestler 53.1, BJJ 49.6 | PASS Boxer 48.9, Kickboxer 51.1, Wrestler 52.9, BJJ 47.1 |
| No fighter beats all three | FAIL Wrestler | FAIL Wrestler |
| Finish rate 25-60% | PASS 55.8 | PASS 56.4 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes | PASS 82.1% of finishes |
| First activator 47-53% (score) | FAIL 54.2 | PASS 52.8 |
| oracle v NOREAD >= 65 | PASS 65.6 | PASS 65.8 |
| Read premium >= 8 | PASS 8.6 | PASS 8.7 |
| release gates passed | 9/10 | 10/10 |
| READCARD1 bar passed | 7/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_CTL | ok 8.6 | ok 65.6 | ok 38.5 | ok 47.5 / 49.7 / 53.1 / 49.6 | ok 47.3 | ok 0.1 | ok 55.8 | 7/7 | 9/10 | 74.9 | 67.4 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 38.5 |
| v15_UPKICK-BANDK-KITJ | ok 8.7 | ok 65.8 | ok 43.0 | ok 48.9 / 51.1 / 52.9 / 47.1 | ok 50.0 | ok 0.1 | ok 56.4 | 7/7 | 10/10 | 74.6 | 66.8 | 10.0 | 2.0 | SETUP/FIRST/rec4/READ Kickboxer 43.0 |

### Fighters (row v column)

- v15_CTL: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15_UPKICK-BANDK-KITJ: Boxer [v Kickboxer 45.8, v Wrestler 49.5, v BJJ 50.2]; Kickboxer [v Boxer 54.2, v Wrestler 44.2, v BJJ 56.3]; Wrestler [v Boxer 50.5, v Kickboxer 55.8, v BJJ 55.1]; BJJ [v Boxer 49.8, v Kickboxer 43.8, v Wrestler 44.9]
RESULT_ROW v15_CTL gates 9/10 dead 73.4 noattack 36.1 finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_UPKICK-BANDK-KITJ gates 10/10 dead 57.5 noattack 14.1 finishes 56.4 premium 8.7 thinking 74.6
