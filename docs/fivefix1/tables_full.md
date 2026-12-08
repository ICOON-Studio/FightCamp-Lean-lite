### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)

| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | boxer | kickboxer | wrestler | technician | release gates | finishes | Read premium | L v GREEDY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v15_T16-SKW | 54.0 | 10.0 | 11.9 | 17.2 | 40.7 | 73.9 | 65.0 | 58.9 | 49.9 | 45.9 | 10/10 | 54.2 | 13.5 | 77.8 |

### The release gates side by side

| gate | v15_T16-SKW |
|---|---|
| Round 3 reached 60-80% | PASS 68.1 |
| KO+TKO+SUB 45-60% | PASS 54.2 |
| Decision 38-52% | PASS 45.6 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.1 |
| Striker-first v grappler-first 47-53% | PASS strikers 50.3 |
| No pairing side > 60% | PASS Kickboxer v BJJ 56.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/COVER/rec4/READ 35.0; Kickboxer BODY/GUARD/rec4 53.0; Wrestler TD/COVER/rec4 35.0; BJJ SUB/GUARD/rec4 26.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 63.5 (premium 13.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 77.8 |
| Each fighter 45-55% | PASS Boxer 48.5, Kickboxer 51.8, Wrestler 50.7, BJJ 49.0 |
| No fighter beats all three | PASS none |
| Finish rate 25-60% | PASS 54.2 |
| Most finishes in rounds 2-3 | PASS 80.0% of finishes |
| First activator 47-53% (score) | PASS 51.1 |
| oracle v NOREAD >= 65 | PASS 68.5 |
| Read premium >= 8 | PASS 13.5 |
| release gates passed | 10/10 |
| READCARD1 bar passed | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_T16-SKW | ok 13.5 | ok 68.5 | ok 53.0 | ok 48.5 / 51.8 / 50.7 / 49.0 | ok 50.3 | ok 0.1 | ok 54.2 | 7/7 | 10/10 | 77.8 | 68.1 | 12.0 | 2.0 | BODY/GUARD/rec4 Kickboxer 53.0 |

### Fighters (row v column)

- v15_T16-SKW: Boxer [v Kickboxer 47.0, v Wrestler 49.2, v BJJ 47.7]; Kickboxer [v Boxer 53.0, v Wrestler 47.9, v BJJ 56.3]; Wrestler [v Boxer 50.8, v Kickboxer 52.1, v BJJ 49.8]; BJJ [v Boxer 52.3, v Kickboxer 43.7, v Wrestler 50.2]
RESULT_ROW v15_T16-SKW gates 10/10 dead 54.0 noattack 11.9 finishes 54.2 premium 13.5 thinking 77.8
