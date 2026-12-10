# The referee stand-up, measured (S610) - the owner's play-through
His asks: "referee stands them up only if no damage in 3 consqutive turns", then (after BJJ broke) "change the rule then , he stands
them up after 5 rounds that did not do damage", and "or you can remove the standup rule completely".
Instrument: KD20's on LIVE 1.9 (4,800 pairs, premium, policies, the fixed-plan grid, picked plans re-run), same seeds. Rows:
E:/FightCamp/wt_tmp/BANDFIX/rows. Keys (off by default, page + game): standNoDmg (turns, either man's, with no damage), standProg
(progress counts too), standAfter (today's top-turn count).

| arm | gates | fighters B / K / W / BJJ | beats all three | strikers v grapplers | subs | worst pairing |
|---|---:|---|---|---:|---:|---|
| LIVE 1.9 (today: 2 top turns with no progress) | 10/10 | 49.2 / 49.2 / 52.6 / 49.0 | Wrestler | 48.4 | 11.9 | W v K 57.8 |
| SNDDMG: 3 turns no damage (his first wording) | 8/10 | 56.9 / 57.4 / 52.3 / 33.4 | Kickboxer | - | 4.6 | K v BJJ 78.2 |
| **SND: 5 turns no damage (his rule)** | **9/10** | 50.7 / 50.6 / 52.9 / 45.7 | **none** | 51.4 | 9.6 | K v BJJ 59.0 |
| NOS: no stand-up (his option) | 7/10 | 46.5 / 46.0 / 54.0 / 53.5 | BJJ | 42.5 | 14.7 | W v K 61.7 |

SND's one fail: first-activator decisive share 53.4 (bar <= 53). Verdict: his 5-turn rule goes into the next TEST set (with the
breath floor and the Breathe basic if their numbers hold - BRM+SND+FLR+BRE measuring); no stand-up at all is rejected (3 gates).

## S611: TEST 2.1 = TEST 2.0 (BRM) + his 5-turn stand-up (SND) + a breath fix - the rounds
Same instrument and seeds (KD20's, on LIVE 1.9). Tables: docs/kd20/tables_s611_breath.md, tables_s611_test21.md, tables_s611_test21b.md.
FLR = at least 1 breath back a turn; FLS = that floor only on the feet; BRE / BRE1 = a BREATHE basic for everyone, +2 / +1 breath.

| arm | gates | bar | fighters B / K / W / BJJ | worst pairing | finishes | stuck turns (E+S) | first-KD wins |
|---|---:|---:|---|---|---:|---:|---:|
| LIVE 1.9 | 10/10 | 7/7 | 49.2 / 49.2 / 52.6 / 49.0 | W v K 57.8 | 52.0 | 11.0 | 86.0 |
| TEST 2.0 (BRM) | 10/10 | 7/7 | 49.0 / 50.8 / 51.7 / 48.5 | K v BJJ 56.3 | 52.9 | 10.9 | 93.1 |
| BRM+SND+FLR+BRE | 9/10 | 6/7 | 50.9 / 47.0 / 49.8 / 52.4 | W v K 58.2 | **60.0** | 3.7 | 90.5 |
| SND+FLS+BRE1 (no BRM) | 9/10 | 7/7 | 51.2 / 47.2 / 51.2 / 50.4 | **W v K 61.3** | 56.1 | 2.7 | 86.5 |
| BRM+SND+FLS+BRE1 (TEST 2.1 as first built) | 9/10 | 7/7 | 50.4 / 47.5 / 51.6 / 50.6 | **W v K 61.7** | 57.0 | 2.8 | 91.8 |
| BRM+SND+FLR+BRE1 | 9/10 | 7/7 | 50.0 / 47.0 / 51.9 / 51.1 | **W v K 62.0** | 57.1 | 2.9 | 91.4 |

What it says: Breathe +2 keeps the Kickboxer alive against the Wrestler (58.2) but pushes finishes to the 60 line; Breathe +1
keeps finishes at 57 but the Wrestler beats the Kickboxer 61-62. The floor on the ground or only on the feet changes little.
Every arm cuts stuck turns from 11% to about 3% and keeps the knockdown rules' bite (first knockdown wins 90-92%).
| **BRM+SND+FLS+BRE = TEST 2.1 as shipped** | 9/10 | 6/7 | 51.2 / 47.3 / 49.3 / 52.2 | BJJ v W 58.2 | **60.2** | 3.6 | 90.5 |

PICK (S611, Claude): TEST 2.1 = BRM+SND+FLS+BRE (Breathe +2, the floor on the feet). Every breath arm misses one gate by a hair;
this one's miss is finishes 60.2 v the 60 bar - 0.3 of a standard error on 4,800 bouts (SE 0.7) - and every pairing stays under 60.
The Breathe +1 arms miss Wrestler v Kickboxer at 61.7-62.0 (the bar is 60). TEST only, for his play; LIVE only on his yes.
Table: docs/kd20/tables_s611_test21c.md.
