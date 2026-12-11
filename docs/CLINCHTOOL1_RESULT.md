Owner: Cards only, no grips; keep clinch answers behind the off-by-default price rule and retain them only as a measured experiment, not as a live rule.

# CLINCHTOOL1 result

The work stopped at the measurement tool, mutant proofs, today's cards-only baseline, one read of CLINCH1's final grip design, and sequential rule screens. Critics were not run. No LIVE/TEST rules files were changed, no Godot or `.gd` files were used, and no balance round was run after balance 2. The screens below are exploratory reduced-lookahead samples, not the 4,800-bout KD20 release-gate run.

## Tool and mutant proofs

- The metric counts only covered clinch ATTACK slots where a reaction was played; fit is checked with engine `reactionFits`. Normalized read worth is `(LOOKAHEAD - random) / (oracle - random)`, clamped to [0,1].
- Give-away mutant: with one threat and one legal answer, reader, random, and oracle each got 4,096/4,096 correct (n=4,096 per policy); normalized read worth was 0.000.
- Hidden fair-coin mutant: the untold reader got 2,050/4,096 (50.0%), uniform random got 2,050/4,096 (50.0%), and oracle got 4,096/4,096 (n=4,096 per policy); untold read worth was 0.000. The told-coin reader got 4,096/4,096 and read worth 1.000 (n=4,096). The random policy runs use distinct seeded draws.

RESULT: mutant proofs -> give-away reader/random/oracle 4096/4096 each; hidden coin untold reader/random 2050/4096 each and oracle 4096/4096; told coin reader 4096/4096; sample n=4096 per policy.
RESULT: node proto/mmaduel/engine/check_clinchtool1.mjs -> 16/16 passed, including priced-answer behavior, one-answer-per-defender-turn, split-answer disjointness, and off-mode log parity.
RESULT: node proto/mmaduel/engine/check_clinch1b.mjs -> 6/6 passed; with `clinchBand` off, all 16/16 seeded bout logs and public strips were byte-identical to base commit 4ef9e9897 in each arm setting.

## Cards-only instrument baseline and CLINCH1 grip re-read

Cards-only baseline command: `node proto/mmaduel/engine/clinchtool1/run_tool.mjs --n 5 --seed 614`. Each responder arm used 80 bouts (5 per ordered fighter pairing, 16 pairings); 240 bouts total. LOOKAHEAD answered correctly 43/81 (53.1%), random 14/51 (27.5%), and oracle 62/85 (72.9%); normalized read worth was 0.564. In the matched 80-bout-per-arm damage comparison, aware B received 67 damage over 72 clinch turns (0.931 per turn) and blind B received 55 over 67 (0.821). The read-location counts were observational: inside clinch, Read 13/34 (0.382 damage per answer) vs no Read 31/47 (0.660); outside, Read 96/151 (0.636) vs no Read 301/468 (0.643). These conditional read counts are not randomized.

The one CLINCH1 final-grips re-read used `--n 1 --seed 614`: 16 bouts per responder arm, 48 total. Reader 11/20 (55.0%), random 6/21 (28.6%), oracle 16/23 (69.6%), normalized read worth 0.645. In the 16 matched bouts per arm, aware damage was 21/19 clinch turns (1.105) and blind damage 16/20 (0.800). This small exploratory probe did not reopen the owner's cards-only decision.

RESULT: `node proto/mmaduel/engine/clinchtool1/run_tool.mjs --n 5 --seed 614` -> 80 bouts per responder arm (240 total); reader 43/81, random 14/51, oracle 62/85, read worth 0.564; aware 67/72 and blind 55/67 clinch damage/turns.
RESULT: run_tool final-grips re-read, `--n 1 --seed 614` -> 16 bouts per responder arm (48 total); reader 11/20, random 6/21, oracle 16/23, read worth 0.645; aware 21/19 and blind 16/20 clinch damage/turns.
RESULT: baseline Read-location measurement -> 80 bouts; inside-clinch Read 13/34 and no-Read 31/47; outside Read 96/151 and no-Read 301/468; observational only.
RESULT: attacker-plan mix -> 80 bouts per planner arm, k1=2,k2=3,top=3; tell-only versus reader-aware plays are recorded in `docs/clinchtool1/tables.md`.

## Rule screens

`rules.clinchPrice` is absent/off by default. When enabled for the experiment, a fitting answer costs one breath; a wrong answer costs two subject to the one-breath floor, does not stop the threat, consumes the defender's sole answer for that turn, and arms +1 on the attacker's next clinch strike. Bot reaction scoring accounts for this cost and threat continuation. Tests prove absent/off leaves answer/event outcomes unchanged and `clinchPrice=0` produces byte-identical seeded bout logs to the absent key (4/4 logs in that direct parity check). The wrong-answer bonus is consumed exactly once by the next clinch strike.

### Price trial and full pair screen

Latest repeat of the 100-bout-per-arm trial used 50 bouts in each of two selected pairings, seed base 615. Control / price results respectively: clinch share 12.2% / 13.5%; finishes 58.0% / 59.0%; Round 3 63.0% / 64.0%; wrong answers 0/0 vs 150/230; breath paid 0 vs 338. The full screen used 50 bouts in each of all 16 ordered pair cells (800 bouts per arm), seed base 615. Control / price: clinch share 10.9% / 12.0%; finishes 60.6% / 61.0%; Round 3 64.5% / 63.9%; first-activator decisive 51.8% (485 decisive bouts) / 51.6% (488); striker-first win share 59.1% / 61.6% (198 bouts each); grappler-first 43.6% / 41.6% (202 bouts each); mixed-fight striker-side wins 57.8% / 60.0% (400 bouts each); maximum non-mirror pairing share 68.0% (Kickboxer over BJJ) / 70.0% (Boxer over Wrestler), 100 bouts per pairing. Price generated 937 wrong answers among 1,516 answered clinch slots and charged 2,189 breath after floor clipping. Price did not pass balance: the striker/grappler split and pairing ceiling remained out of band.

RESULT: run_rules trial, seed base 615 -> 100 bouts per arm; control/price clinch 12.2%/13.5%, finishes 58.0%/59.0%, Round 3 63.0%/64.0%; price wrong answers 150/230 and breath paid 338.
RESULT: run_rules full, seed base 615 -> 800 bouts per arm (50 per each of 16 cells); control/price clinch 10.9%/12.0%, finishes 60.6%/61.0%, Round 3 64.5%/63.9%; price 937/1516 wrong answers, 2189 breath paid; largest pairing share 68.0%/70.0%.

### Split answers and balance screens

Each trial used 100 bouts per arm (50 bouts in each of two selected pair cells); each full screen used 800 bouts per arm (50 in each of 16 cells). The split-answer full screen reported clinch 11.8%, finishes 62.1%, Round 3 63.4%, first-activator decisive 52.9% (497 decisive bouts), mixed-fight striker-side wins 61.0% (400 bouts), striker-first / grappler-first 63.6% / 41.6% (198 / 202 bouts), and maximum non-mirror share 72.0% for Boxer over Wrestler (100 bouts). Boxer beat all three other fighters. Split answers were disjoint: safe Body Knee/Tight Guard versus big Knee to Head/Cross-Face Frame; they added or removed no basic answer. The available trial summary preserves its sample size but not its outcome metrics; the full-screen values are reported separately and are not substituted for trial values.

Balance 1 trial/full: 100/800 bouts per arm; trial clinch 14.0%, finishes 63.0%; full clinch 12.5%, finishes 57.9%, Round 3 64.4%; Boxer beat all three and took 62.0% over Wrestler (100 bouts). Balance 2 trial/full: 100/800 bouts per arm; trial clinch 14.1%, finishes 63.0%; full clinch 12.3%, finishes 57.1%, Round 3 64.5%, striker-first / grappler-first 59.1% / 47.5% (198 / 202 bouts), and maximum non-mirror pairing share 62.0% (100 bouts). Boxer still beat all three. Balance 2 is the last balance round; no further balance trial or full round was run.

RESULT: split-answer trial -> 100 bouts per arm (two selected pair cells); trial outcome metrics were not preserved in the consolidated run summary.
RESULT: split-answer full -> 800 bouts per arm (16 cells); clinch 11.8%, finishes 62.1%, Round 3 63.4%, first-activator decisive 52.9% (n=497), Boxer beat all three.
RESULT: balance 1 trial/full -> 100/800 bouts per arm; trial clinch 14.0% and finishes 63.0%; full clinch 12.5%, finishes 57.9%, Round 3 64.4%; Boxer beat all three, 62.0% vs Wrestler (n=100).
RESULT: balance 2 trial/full -> 100/800 bouts per arm; trial clinch 14.1%, finishes 63.0%; full clinch 12.3%, finishes 57.1%, Round 3 64.5%, Boxer beat all three; no additional balance round was run.

RESULT: final validation -> `node --check` passed for run_rules.mjs and run_tool.mjs; `git diff --check` passed.

## Final status

Cards-only remains the owner's selection. The clinch price, split, balance 1, and balance 2 content/behavior are measured experiments only; the price key stays off by default. The required current checks passed after the final engine edits. See `docs/clinchtool1/tables.md` for the detailed tables and caveats.

CLINCHTOOL1 DONE