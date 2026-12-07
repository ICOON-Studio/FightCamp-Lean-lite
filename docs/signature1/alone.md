# Each meter alone at its final numbers (the other three off) + the v14 control, screening size (pairs n=150, Read rows n=50, plans n=60, mirror n=400)

### Bar (READCARD1 bar + release gates; rows E:/FightCamp/wt_tmp/SIGNATURE1)

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V14 | ok 10.1 | ok 68.9 | ok 40.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 0.2 | ok 56.3 | 7/7 | 9/10 | 76.6 | 67.9 | 9.5 | 2.0 | BODY/FIRST/rec4/READ Boxer 40.0 |
| ALONE_COMBO | ok 10.4 | ok 67.1 | ok 46.7 | X 59.3 / 47.7 / 48.9 / 44.1 | X 57.0 | ok 0.3 | ok 58.2 | 5/7 | 7/10 | 75.6 | 64.1 | 10.8 | 2.5 | BODY/FIRST/rec4/READ Boxer 46.7 |
| ALONE_CHOP | ok 8.8 | ok 67.4 | ok 41.7 | X 48.3 / 56.3 / 50.7 / 44.7 | X 54.6 | ok 0.3 | ok 55.3 | 5/7 | 8/10 | 74.5 | 70.0 | 10.8 | 2.5 | BODY/FIRST/rec4/READ Boxer 41.7 |
| ALONE_CONTROL | ok 10.0 | ok 66.6 | ok 40.0 | X 48.3 / 47.7 / 59.5 / 44.5 | X 46.0 | ok 0.2 | ok 55.7 | 5/7 | 7/10 | 72.9 | 69.1 | 9.2 | 2.5 | METER/FIRST/rec4/READ Wrestler 40.0 |
| ALONE_THREAT | ok 11.7 | ok 67.2 | ok 38.3 | ok 49.3 / 48.4 / 49.7 / 52.7 | ok 47.7 | ok 0.2 | X 61.8 | 6/7 | 8/10 | 78.9 | 62.9 | 10.0 | 1.7 | METER/FIRST/rec4/READ BJJ 38.3 |

### Release gates side by side

| gate | V14 | ALONE_COMBO | ALONE_CHOP | ALONE_CONTROL | ALONE_THREAT |
|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.9 | PASS 64.1 | PASS 70.0 | PASS 69.1 | PASS 62.9 |
| KO+TKO+SUB 45-60% | PASS 56.3 | PASS 58.2 | PASS 55.3 | PASS 55.7 | FAIL 61.8 |
| Decision 38-52% | PASS 43.5 | PASS 41.6 | PASS 44.4 | PASS 44.1 | PASS 38.0 |
| Draws <= 2% | PASS 0.2 | PASS 0.3 | PASS 0.3 | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 54.0 | FAIL 53.6 | FAIL 53.8 | FAIL 54.5 | FAIL 53.3 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.3 | FAIL strikers 57.0 | FAIL strikers 54.6 | FAIL strikers 46.0 | PASS strikers 47.7 |
| No pairing side > 60% | PASS Boxer v BJJ 56.7 | FAIL Boxer v BJJ 65.0 | PASS Kickboxer v BJJ 60.0 | FAIL Wrestler v Boxer 65.7 | PASS BJJ v Wrestler 56.7 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 40.0; Kickboxer HEAD/FIRST/rec4/READ 30.0; Wrestler METER/FIRST/rec4/READ 33.0; BJJ TD/FIRST/rec4/READ 27.0 | PASS Boxer BODY/FIRST/rec4/READ 46.7; Kickboxer HEAD/FIRST/rec4/READ 30.0; Wrestler HEAD/FIRST/rec4/READ 29.2; BJJ TD/FIRST/rec4/READ 30.0 | PASS Boxer BODY/FIRST/rec4/READ 41.7; Kickboxer SETUP/FIRST/rec4/READ 31.7; Wrestler METER/FIRST/rec4/READ 31.7; BJJ TD/FIRST/rec4/READ 28.3 | PASS Boxer SETUP/FIRST/rec4/READ 35.0; Kickboxer SETUP/FIRST/rec4/READ 26.7; Wrestler METER/FIRST/rec4/READ 40.0; BJJ TD/FIRST/rec4/READ 26.7 | PASS Boxer BODY/FIRST/rec4/READ 36.7; Kickboxer SETUP/FIRST/rec4/READ 30.0; Wrestler TD/FIRST/rec4/READ 28.3; BJJ METER/FIRST/rec4/READ 38.3 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.1 (premium 10.1) | PASS 60.4 (premium 10.4) | PASS 58.8 (premium 8.8) | PASS 60.0 (premium 10.0) | PASS 61.7 (premium 11.7) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.6 | PASS 75.6 | PASS 74.5 | PASS 72.9 | PASS 78.9 |
| Each fighter 45-55% | PASS Boxer 50.7, Kickboxer 50.6, Wrestler 52.5, BJJ 46.2 | FAIL Boxer 59.3, Kickboxer 47.7, Wrestler 48.9, BJJ 44.1 | FAIL Boxer 48.3, Kickboxer 56.3, Wrestler 50.7, BJJ 44.7 | FAIL Boxer 48.3, Kickboxer 47.7, Wrestler 59.5, BJJ 44.5 | PASS Boxer 49.3, Kickboxer 48.4, Wrestler 49.7, BJJ 52.7 |
| No fighter beats all three | PASS none | FAIL Boxer | FAIL Kickboxer | FAIL Wrestler | PASS none |
| Finish rate 25-60% | PASS 56.3 | PASS 58.2 | PASS 55.3 | PASS 55.7 | FAIL 61.8 |
| Most finishes in rounds 2-3 | PASS 85.3% of finishes | PASS 77.7% of finishes | PASS 85.7% of finishes | PASS 85.4% of finishes | PASS 84.3% of finishes |
| First activator 47-53% (score) | FAIL 54.0 | FAIL 53.6 | FAIL 53.8 | FAIL 54.5 | FAIL 53.3 |
| oracle v NOREAD >= 65 | PASS 68.9 | PASS 67.1 | PASS 67.4 | PASS 66.6 | PASS 67.2 |
| Read premium >= 8 | PASS 10.1 | PASS 10.4 | PASS 8.8 | PASS 10.0 | PASS 11.7 |
| release gates passed | 9/10 | 7/10 | 8/10 | 7/10 | 8/10 |
| READCARD1 bar passed | 7/7 | 5/7 | 5/7 | 5/7 | 6/7 |

### Fighters (row v column)

- V14: Boxer [v Kickboxer 52.3, v Wrestler 44.0, v BJJ 56.7]; Kickboxer [v Boxer 47.7, v Wrestler 50.7, v BJJ 54.0]; Wrestler [v Boxer 56.0, v Kickboxer 49.3, v BJJ 54.7]; BJJ [v Boxer 43.3, v Kickboxer 46.0, v Wrestler 45.3]
- ALONE_COMBO: Boxer [v Kickboxer 63.8, v Wrestler 58.3, v BJJ 65.0]; Kickboxer [v Boxer 36.2, v Wrestler 50.7, v BJJ 54.0]; Wrestler [v Boxer 41.7, v Kickboxer 49.3, v BJJ 54.7]; BJJ [v Boxer 35.0, v Kickboxer 46.0, v Wrestler 45.3]
- ALONE_CHOP: Boxer [v Kickboxer 42.7, v Wrestler 44.0, v BJJ 56.7]; Kickboxer [v Boxer 57.3, v Wrestler 57.7, v BJJ 60.0]; Wrestler [v Boxer 56.0, v Kickboxer 42.3, v BJJ 54.7]; BJJ [v Boxer 43.3, v Kickboxer 40.0, v Wrestler 45.3]
- ALONE_CONTROL: Boxer [v Kickboxer 52.3, v Wrestler 34.3, v BJJ 56.7]; Kickboxer [v Boxer 47.7, v Wrestler 39.0, v BJJ 54.0]; Wrestler [v Boxer 65.7, v Kickboxer 61.0, v BJJ 61.5]; BJJ [v Boxer 43.3, v Kickboxer 46.0, v Wrestler 38.5]
- ALONE_THREAT: Boxer [v Kickboxer 52.3, v Wrestler 44.0, v BJJ 50.7]; Kickboxer [v Boxer 47.7, v Wrestler 50.7, v BJJ 45.3]; Wrestler [v Boxer 56.0, v Kickboxer 49.3, v BJJ 43.3]; BJJ [v Boxer 49.3, v Kickboxer 54.7, v Wrestler 56.7]

### The meters (SIGNATURE1 bar)

| arm | fighter | meter on v off (mirror) >= 55 | pays in >= 40% of his bouts (pairs) | reaches the cap | mean highest | pays a bout, by kind | Chop+LIMPING steps a bout |
|---|---|---:|---:|---:|---:|---|---:|
| V14 | Boxer COMBO | X 48.8 | (mirror 0.0) | - | - | - |  |
| V14 | Kickboxer CHOP | X 49.0 | (mirror 0.0) | - | - | - |  |
| V14 | Wrestler CONTROL | X 47.5 | (mirror 0.0) | - | - | - |  |
| V14 | BJJ THREAT | X 47.3 | (mirror 0.0) | - | - | - |  |
| ALONE_COMBO | Boxer COMBO | ok 60.8 | ok 76.0 | 20.3 | 1.80 | dmg 1.36 |  |
| ALONE_COMBO | Kickboxer CHOP | X 49.0 | (mirror 0.0) | - | - | - |  |
| ALONE_COMBO | Wrestler CONTROL | X 47.5 | (mirror 0.0) | - | - | - |  |
| ALONE_COMBO | BJJ THREAT | X 47.3 | (mirror 0.0) | - | - | - |  |
| ALONE_CHOP | Boxer COMBO | X 48.8 | (mirror 0.0) | - | - | - |  |
| ALONE_CHOP | Kickboxer CHOP | ok 59.9 | ok 46.9 | 21.5 | 1.52 | legs 2.13, step 0.40, slip 0.06 | 0.000 |
| ALONE_CHOP | Wrestler CONTROL | X 47.5 | (mirror 0.0) | - | - | - |  |
| ALONE_CHOP | BJJ THREAT | X 47.3 | (mirror 0.0) | - | - | - |  |
| ALONE_CONTROL | Boxer COMBO | X 48.8 | (mirror 0.0) | - | - | - |  |
| ALONE_CONTROL | Kickboxer CHOP | X 49.0 | (mirror 0.0) | - | - | - |  |
| ALONE_CONTROL | Wrestler CONTROL | X 53.8 | ok 93.3 | 57.7 | 2.28 | escape 3.10, drain 2.80, ride 0.58 |  |
| ALONE_CONTROL | BJJ THREAT | X 47.3 | (mirror 0.0) | - | - | - |  |
| ALONE_THREAT | Boxer COMBO | X 48.8 | (mirror 0.0) | - | - | - |  |
| ALONE_THREAT | Kickboxer CHOP | X 49.0 | (mirror 0.0) | - | - | - |  |
| ALONE_THREAT | Wrestler CONTROL | X 47.5 | (mirror 0.0) | - | - | - |  |
| ALONE_THREAT | BJJ THREAT | X 54.9 | ok 54.1 | 73.6 | 2.52 | sub 0.41, tried 0.16 |  |
