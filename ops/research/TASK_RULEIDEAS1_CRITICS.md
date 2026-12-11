# TASK RULEIDEAS1_CRITICS - two fresh critics on the owner's rule ideas that survived measurement (S616)

Kind: critic round (read and score; no code). Seats: critic A = Dola (seat_queue) or Antigravity, reads the design and the
tables; critic B = a fresh Opus console or Antigravity, reads the CODE too (proto/mmaduel/engine/ruleideas1/). Neither sees an
earlier score, our view, or the other critic.

## What you judge
Puncher's Chance is a card fighting game (an MMA bout: 3 rounds, 4 turns each, a strip of 3 cards a turn, his turn hidden as ?,
answers, Reads). The owner proposed rule ideas; each was built behind its own key and measured on 4,800-bout pairings, premiums
and a fixed-plan grid search. Judge ONLY the keys that survived (docs/RULEIDEAS1_RESULT.md lists them, with every bar and gate):
A kept counters (four in-turn effects become counters kept across turns), B pair returns (an uncommon card returning a pair of the
fighter's own commons), C the corner at the bell (WATER / ADVICE / GAME PLAN), D Seen it (a card that landed unanswered this round
shows face up when replayed).

## Read first
ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game), docs/allcards/rulebooks/ours.md (the rules in
words), ops/research/TASK_RULEIDEAS1.md (the four ideas and their bars), docs/RULEIDEAS1_RESULT.md and its tables (the numbers).
Critic B also: proto/mmaduel/engine/ruleideas1/ri.mjs, run_ri.mjs, tables_ri.mjs.

## Score
DEPTH and BALANCE only, 1-10 each, per surviving key and for the survivors together. Nothing has been played: no fun / PLAY
score and no fun words (owner S596). For each key: which options it adds to a turn that a player would weigh, which it makes
useless, what it changes for each of the four fighters, and whether the measured numbers support that.
End with THE LIST TO 10/10 (most important first, each item specific enough to build) and DRAW your 10/10: one 1920x1080 HTML
page rendered with `python tools/render_mockup.py <html> <png>` (critic B; critic A describes it in words if it cannot render).
Bar the owner set: DEPTH 7.

## Files
ops/research/RULEIDEAS1_CRITIC_A.md, ops/research/RULEIDEAS1_CRITIC_B.md (+ docs/ruleideas1/critic_b_10.png). Last line of each:
`RULEIDEAS1 CRITIC <A|B> DONE`.

## Feedback loops
None (a reading task).
