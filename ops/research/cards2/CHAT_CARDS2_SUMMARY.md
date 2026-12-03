# CARDS2 - what his second playtest chat delivered (3 Dec ~13:20), summary read from the chat page

Source: his claude.ai chat "Game playtest review report" (project Puncher's Chance), after it was sent punchers_chance_best.zip.
Files it shared: fight4_rules.mjs (a full replacement for core/), CHANGELOG_CARDS2.md, CARDS2.patch (~297 lines), harness.mjs.
The files themselves are not yet in the repo (download pending his yes).

## The rule (one TUNE block "CARDS2", everything default = today)
- genTie 1 (ON in its file), genClose 1 (ON): a round level on clean punches, or within genClose points, is decided in the judges'
  order: ring generalship -> effective aggression -> the man who held less. Never above clean punching, never over a knockdown.
- Supporting switches (read only with genTie): genRopes 1 (generalship per exchange ending with the other man on the ropes),
  genPush 1 (per exchange the leader ends nearer than he started), aggrLead 1 (aggression per clean punch landed while leading),
  aggrRopes 1 (again with him on the ropes), aggrHold 2 (each own hold takes 2 off own aggression). holdWarn untouched.
- wideRatio P (new): 10-8 on a margin needs the loser under P% of the winner's points. Measured, NOT shipped: wide 8 fired on
  43.5% of rounds (Iron 44.4%); wide 14 + wideRatio 40 = +5.9% of rounds but ghost v silk 65.0 (bar 60). Next probe it names:
  wide 16, wideRatio 40 (~1.6% of rounds), not run.
- Margin distribution over 190 rounds: p50 5, p75 8, p90 13, p95 14.
- Display: the round line names the deciding criterion and both new columns, e.g. "END OF ROUND 1: Silk 10-9 on points
  (points 8 v 22 | ring 4-2 | aggression 2-7)" on the existing {round:1} log event.

## Its numbers (540 bouts a config: seeds 1-4 x 15, 9 pairings, both corners, level-1 bot, matched baseline)
| config | Silk | Iron | Ghost | early | 10-8 | worst pairing |
|---|---|---|---|---|---|---|
| our build | 53.6 | 46.7 | 49.7 | 34.6% | 18.5% | silk v silk 61.7 |
| CARDS2 shipped | 51.9 | 46.1 | 51.9 | 34.3% | 18.4% | silk v silk 60.0 |
| + wide 14 r40 | 51.7 | 45.6 | 52.8 | 34.4% | 24.4% | ghost v silk 65.0 |
Fixed lines (clinch / back / block / trade, 144 bouts each) 0-2.1%. Ghost v silk 48.3 -> 58.3 with genTie. Mirror silk v silk 61.7
is a pre-existing first-corner edge. Regression: switches off = identical to our module on 36 bouts (cards, winner, method, round,
head/body).
His 28-29 bout: round 2 flips -> 29-28 Iron; round 3 (15-0) stays 10-9 until a wide rule passes.

## Developer's notes
- Measure it on OUR harness (fight4_sim lines=1, plain control, both bots, 4 seeds x 30) before taking it - its harness is its own.
- It edits fight4_rules.mjs, which IRON1 owns now: the CARDS2 port (JS diff onto main + GDScript F4Rules/F4Data + fixtures + match
  tests) starts after IRON1 lands.
