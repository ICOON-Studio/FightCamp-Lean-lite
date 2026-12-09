# REVIEW609 tournament - the players: Gemma and Strata as new players (S610)

Harness: proto/mmaduel/engine/llmplay (the engine's bot seat; his hand in words with NOT NOW marks, his ? strip; a refused strip
is retried twice with the engine's reason, then the turn is given up). Opponent: the LEARNER (GREEDY), LIVE 1.9. Rows:
E:/FightCamp/wt_tmp/LLMPLAY/*.jsonl. A small model is NOT a human beginner: read the RANKING of mistakes, not their size.

| seat | bouts | won | turns | refused strips | turns given up | Reads | answers | min / bout |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Strata (Inkling-2-Mini) | 8 | 1 | 82 | 136 | 46 (56%) | 32 | 84 | 2.0 |
| Gemma (gemma4:12b) | 4 (paused: its 12 GB model put the PC on RED) | 0 | 41 | 39 | 25 | 11 | 43 | 3.9 |

Refusal reasons (Strata): no such card number 65 (the model's own error) / **over the 3 points 35** / the same card twice 19 /
**a NOT NOW card (range or position) 17**. Gemma: NOT NOW 21, no such card 18.

## What it says for the design (beginner accessibility, his designer's s8)
1. The POINTS budget is the first real confusion: strips with more cards than points. The page shows points left; a player-side
   check worth adding: the 4th point's card greys with "1 point left" before it is clicked (the judges' 10/10 lists decide).
2. RANGE / POSITION legality is the second: NOT NOW cards were tried 17-21 times. The NOT NOW reason line exists on the page;
   the measure says it is not read before a click.
3. Reads and answers are used freely (Strata: 4 Reads and 10 answers a bout) - the ? and answer flow is clear even to a weak player.
