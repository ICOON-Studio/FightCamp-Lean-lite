# HIDDEN1 - how much of his lead should the defender see? (probe on a rules copy, then he plays the best) (owner S597)

Kind: greybox probe + a test copy of the fight page for him to play. Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: owner S597 asked "should we do it like the players see attack card but not what kind of punch ? have we try this ?"; told
it had not been tested in fight4 (S585 measured that showing the KIND helps thinking and showing the exact CARD replaces it), he
said "yes" to the test. Today the leader's FIRST punch is shown exactly (card, zone, line) plus how many punches follow.
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/core/fight4_rules.mjs (the shown lead, seenKey = zone:line),
fight4_think.mjs + fight4_bots.mjs (what the look-ahead bot is allowed to know), fight4_habits.mjs, the S585 note in
NEXT_SESSION_PROMPT.md / memory feedback_thinking_not_guessing_s585 (core3_skill.mjs measured the thinking premium). Run
`python ops/Tools/prior_research.py hidden lead thinking premium read` and say which verdict you follow.

## The four versions (switch TUNE.show on a COPY)
- FULL (today, show 0): the first punch exactly.
- A (show 1): only the ZONE - "HEAD" or "BODY" (+ how many punches).
- B (show 2): only the LINE - "STRAIGHT" or "HOOK" (+ how many).
- C (show 3): only "AN ATTACK" (+ how many).
The defender (bot AND player) must not see more than the version shows: the look-ahead bot's guess of the hidden part comes
from the habit read (what this man threw before from this range), never from the real card.

## Do
1. A COPY of the rules + bots in proto/twohands/tools/hidden1/ (never edit the live files; KICKFIGHT1 / NARRATE7 work on them).
   show 0 = today, 0-diff on 50 seeded bouts.
2. One-rep trial: one printed bout per version, what the defender saw and what he answered.
3. Probe, 4 seeds x 240 bouts per version, look-ahead bots, intervals. For each version report:
   - THINKING PREMIUM: a reader (answers from what is shown + habits) v a blind answerer (random legal answer): win-rate gap.
     Bar: 8+ points (a version under it makes the answer a guess - S585).
   - GUESS SHARE: how often the right answer is a coin flip (two answers equally good from what is shown).
   - BALANCE: no answer over 40%, no lead card over 40%, the leader's win share 45-60%, stoppage rate within +-5 of FULL.
   - HABIT VALUE: how much the habit read adds (reader with habits v reader without).
4. A short ranked table, docs/HIDDEN1_RESULT.md: which version has the highest premium while staying balanced, and why.
5. The best one (and FULL beside it) on a TEST COPY of the page he can play: proto/twohands/fight4_hidden.html?show=N (own file,
   loads the copy; a version line on screen). Add one ops-board button ("HIDDEN LEAD TEST") in ops/Tools/opsboard/roadmap.html
   PAGES. Post `python ops/Tools/agent_comms.py ask "Hidden lead test: which feels better to play?" --options "Today (see the
   punch)|<best version>|Neither" --attach docs/HIDDEN1_RESULT.md`. STOP there: no change to the live game.

## OWNED FILES
proto/twohands/tools/hidden1/ (new), proto/twohands/fight4_hidden.html (new), docs/HIDDEN1_RESULT.md, docs/hidden1/,
ops/Tools/opsboard/roadmap.html (the one PAGES line). Node only. Own clean worktree off main. Commit by pathspec. Long probes write
to a file. No glow on the test page (owner S597).

## Prior research
S585 core3_skill (kinds shown help, cards shown replace thinking), S586 (something visible to react to, RPG odds on every option),
FEINT1-2, PLANWATCH (fixed defence solvable).

## What would a human do?
A boxer reads the shoulders and the feet: he sees THAT a punch comes and roughly where from, not which glove first. The designer
tests which slice of that keeps the answer a read, not a guess.

## Prefab check
Our rules engine, bots and core3_skill.mjs.

## Feedback loops
1. Less shown -> more guessing -> habits matter more -> a man varies his leads more -> habits read less: capped (the habit
   window is fixed); HABIT VALUE watches it.
2. Less shown -> fewer good answers -> the leader keeps the lead -> more damage -> earlier stoppages: the stoppage bar.

## Acceptance
Four versions measured with intervals, the ranked table, the test page on the board, his question posted.
