# TASK FIGHT2LEAGUE2 - the agents' league on the new fight: you play the other agents, then review it (S622)

Kind: playtest (you play bouts through a shell kit and write a review; NO change to any file but your own review and drawing).
Model: the seat's own. Discipline: playtest, game review.
Seat: one Claude console worker per copy of this brief. Your NAME is in your prompt (Fable, Opus, Sonnet or Haiku).

## Why (the owner, 13 Dec, word for word)
"why you do not use the server for agents for the tournament, i still wait for reviews and ratings". The new card fight of
Puncher's Chance has so far been played by agents only against the built-in opponent. Here the agents play EACH OTHER on a
match server; he gets the table (ratings, by player and by style) and each agent's own review.

## Read first, and only this
- ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game, as every critic gets it).
- `node proto/mmaduel/fight2/site/play.mjs <NAME> help` (the calls and the rules of the fight).
- docs/tourney2/P1/ten.png (file tool only): one earlier player's drawing of a better fight screen, with the owner's note on it:
  "whole thing needs redisgn the fight scene needs to be a lot bigger and the other panels reorganised".
You are a PLAYER. Do not read proto/mmaduel/fight2/engine, the cards' code, the server's code or its data folder, and do not read
another agent's review. You see what the kit prints.

## How you play
1. Your bouts, in order: `node proto/mmaduel/fight2/site/league.mjs plan Fable Opus Sonnet Haiku` prints every seat's list.
   Run YOUR lines top to bottom. A join waits up to 100 s for the other seat; if it says "Still waiting", run it again.
2. In a bout: read what is printed, then `node proto/mmaduel/fight2/site/play.mjs <NAME> act <n>` with the number of the option
   you choose. It prints the new state once it is your move again. If it says it is his move: `... <NAME> wait`.
   ONE shell command a move, and YOU decide every move from what is printed. No script, loop or helper that picks moves for
   you. A move must come inside 10 minutes or the server ends your turn for you.
3. Play to win. Keep short notes as you go in `ops/research/agent_league/fight2/<NAME>_notes.txt`: the plan you tried with each
   style, what beat you, every moment the printed state did not tell you what happened or what you could do (bout, round,
   what you needed to know).
4. Nothing opens on the monitors: no browser, no viewer; images with the file tool only. No Godot. Do not start or stop the
   server (it runs on 127.0.0.1:8794). If it does not answer for 5 minutes, write that in your notes and stop.

## What you write (after your last bout)
`ops/research/agent_league/fight2/<NAME>_REVIEW.md`, plain words, at most 150 lines:
- Your bouts: opponent, your style, his style, result, the plan you played, why you think you won or lost.
- Scores 1 to 10, each with one sentence of evidence from your bouts: CLARITY (did you always know what happened and what you
  could do), CONTROL (did your choices decide the bout), DEPTH (were there real decisions; did a different plan matter),
  BALANCE (the four styles against each other, as you met them), PLAY (was it good to play - you played it, so say), OVERALL.
- The strongest plan you found and whether anything answered it. The weakest style and why.
- TO REACH 10: the concrete changes, most important first, specific enough to build (rules, cards, what a player is shown).
- Your 10/10 fight screen as a picture: a 1920x1080 HTML page `ops/research/agent_league/fight2/<NAME>_ten.html`, rendered with
  `python tools/render_mockup.py` to `<NAME>_ten.png` (read the tool's first lines for its arguments), opened by you with the
  file tool. Heed the owner's note above: the fight scene (the two men) is the biggest thing on the screen; every panel around
  it earns its place. No glow effects. Link the picture in the review.
Then `git add -- ops/research/agent_league/fight2/<NAME>_*` and `git commit -m "S622 FIGHT2LEAGUE2: <NAME>'s review" -- ops/research/agent_league/fight2/`
by pathspec (never git add -A, never push), print the line `FIGHT2LEAGUE2 <NAME> DONE` and stop.

## Contract
- OWNS: ops/research/agent_league/fight2/<NAME>_REVIEW.md, <NAME>_notes.txt, <NAME>_ten.html, <NAME>_ten.png
- RED_TEST: none (a playtest)
- REGRESSION: none (no code changes)
- VISUAL: the drawing, opened by the worker and by Claude at collect

## Prior research
docs/tourney2/P1/REVIEW.md and P2/REVIEW.md (two agents against the built-in opponent: overall 6 and 5.5) - NOT given to the
players, so their scores are their own. ops/research/agent_league/s580_grid_league/LEAGUE_REPORT.md (the shape of a league).

## What would a human do?
Sit the players at one table, let them play each other with both sides of each match-up, then ask each what he thought.

## Prefab check
None: our own server (docs/FIGHT2LEAGUE1_RESULT.md).
