# TASK FIGHT2LEAGUE4 - the third agents' league on the new fight, under TEST 3.7's rules: play the other agents, then review it (S622)

Kind: playtest (you play bouts through a shell kit and write a review; NO change to any file but your own review and drawing).
Model: the seat's own. Discipline: playtest, game review.
Seat: one agent per copy of this brief (Claude console workers and the free seats). Your NAME and the list of ALL seats are in your prompt.

## Why (the owner, 13 Dec, word for word)
"why you do not use the server for agents for the tournament, i still wait for reviews and ratings". The new card fight of
Puncher's Chance has so far been played by agents only against the built-in opponent. Here the agents play EACH OTHER on a
match server; he gets the table (ratings, by player and by style) and each agent's own review.

## Read first, and only this
- ops/research/CRITIC_PACK.md (the whole game in words, as every critic gets it).
- `node proto/mmaduel/fight2/site/play.mjs <NAME> help` (the calls and the rules of the fight).
You are a PLAYER. Do NOT open: any picture, still, mockup or drawing of the fight screen (docs/fight2*,
docs/tourney2, docs/fight2port3*, ops/research/agent_league, ops/research/CRITIC_ACCESS.md and what it points to), the web
page (proto/mmaduel/fight2/web), the game's screens (scripts/ui, scenes), the engine, the cards' code, the server's code or its
data folder, another agent's review or notes. You see what the kit prints, nothing else.

## How you play
1. Your bouts, in order: `node proto/mmaduel/fight2/site/league.mjs plan <ALL SEATS, in the order of your prompt>` prints every seat's list.
   Run YOUR lines top to bottom. A join waits up to 100 s for the other seat; if it says "Still waiting", run it again.
2. In a bout: read what is printed, then `node proto/mmaduel/fight2/site/play.mjs <NAME> act <key>` with the KEY printed beside the
   option you choose (a card keeps its number all turn; buttons are words: end, in, out, cover, take). It prints the new state once it is your move again. If it says it is his move: `... <NAME> wait`.
   ONE shell command a move, and YOU decide every move from what is printed. No script, loop or helper that picks moves for
   you. A move must come inside 10 minutes or the server ends your turn for you.
3. Play to win. Keep short notes as you go in `ops/research/agent_league/fight2c/<NAME>_notes.txt`: the plan you tried with each
   style, what beat you, every moment the printed state did not tell you what happened or what you could do (bout, round,
   what you needed to know).
4. Nothing opens on the monitors: no browser, no viewer; images with the file tool only. No Godot. Do not start or stop the
   server (it runs on 127.0.0.1:8794). If it does not answer for 5 minutes, write that in your notes and stop.

## What you write (after your last bout)
`ops/research/agent_league/fight2c/<NAME>_REVIEW.md`, plain words, at most 150 lines:
- Your bouts: opponent, your style, his style, result, the plan you played, why you think you won or lost.
- Scores 1 to 10, each with one sentence of evidence from your bouts: CLARITY (did you always know what happened and what you
  could do), CONTROL (did your choices decide the bout), DEPTH (were there real decisions; did a different plan matter),
  BALANCE (the four styles against each other, as you met them), PLAY (was it good to play - you played it, so say), OVERALL.
- The strongest plan you found and whether anything answered it. The weakest style and why.
- TO REACH 10: the concrete changes, most important first, specific enough to build (rules, cards, what a player is shown).
No drawing this time: the review only, at most 100 lines.
Then `git add -- ops/research/agent_league/fight2c/<NAME>_*` and `git commit -m "S622 FIGHT2LEAGUE4: <NAME>'s review" -- ops/research/agent_league/fight2c/`
by pathspec (never git add -A, never push), print the line `FIGHT2LEAGUE4 <NAME> DONE` and stop.

## Contract
- OWNS: ops/research/agent_league/fight2c/<NAME>_REVIEW.md, <NAME>_notes.txt
- RED_TEST: none (a playtest)
- REGRESSION: none (no code changes)
- VISUAL: none

## Prior research
docs/fight2/LEAGUE_S622.md (the first league: Fable 5-1, Opus 4-2, Sonnet 2-4, Haiku 1-5; overall 5.9, balance 4.3) and the
bench rounds in docs/tourney2/bench - NOT given to the players. This league is played under TEST 3.7's rules (docs/fight2/TEST37_S622.md - NOT given to the players), to see what
the agents do with them. In the review, after the scores, add one section: every takedown you faced - what you answered (resist,
resist hard, a card, go down), and the breath you were left with.

## What would a human do?
Sit the players at one table, let them play each other with both sides of each match-up, then ask each what he thought.

## Prefab check
None: our own server (docs/FIGHT2LEAGUE1_RESULT.md).
