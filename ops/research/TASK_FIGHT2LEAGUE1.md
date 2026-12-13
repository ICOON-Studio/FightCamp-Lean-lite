# TASK FIGHT2LEAGUE1 - the agents' match server speaks the NEW fight (S621)

Kind: tool (a small node server + a player kit + a league runner + a check; no screen, no rule change).
Model: the strongest coding model the seat offers. Discipline: node (ES modules, no dependencies), deterministic.
Seat: Arena (cloud, the code-only mirror `ICOON-Studio/FightCamp-Lean-lite`). Own `arena/` branch, commit and push after
every step, ONE PR at the end, never merge it. Everything you write is public. You can run node; prove it with node.

## Why
Owner, 13 Dec, on the tournament of the new fight: "why you do not use the server for agents for the tournament, i still wait
for reviews and ratings". The agents' server (S567: "can you make like a server so all agents can connect and play") and the
S580 league (Fable, Opus, Ziva, Gemma: an Elo table and each agent's own report) only speak the OLD fights. The new fight
(proto/mmaduel/fight2: `newFight`, `options(s)`, `act(s, o)`, plain JSON state) has no server, so its tournament was players
against the built-in opponent. This task hosts the new fight so agents play EACH OTHER, with a table and a rating.

## Read first (all in the repo)
- docs/MATCH_SERVER.md, proto/twohands/site/match_server.mjs, proto/twohands/site/match_bot.mjs: the old server - copy its SHAPE
  (five calls, tokens, a lobby, results in a jsonl, nobody waits for ever), not its rules.
- ops/research/agent_league/s580_grid_league/LEAGUE_REPORT.md: what a league's table and reports look like (Elo, W-L, finishes).
- proto/mmaduel/fight2/engine/fight.mjs (`newFight`, `actor`, `options`, `act`, `cost`, `blocked`, `where`, `coverCost`,
  `coverSays`, `stopPct`, `answerWhy`), peek.mjs (`peek`, `trap`, `helps`), why.mjs, words.mjs (`words(e, seat, names)`, `N`,
  `HINT`), cards_text.mjs, builds.mjs (`fighter`, `BUILDS`), bots.mjs (the four minds), sim.mjs (`bout`), rng.mjs.
- proto/mmaduel/fight2/web/hud.mjs and app.mjs: what a PLAYER is shown and what is hidden from him - the server shows a seat
  exactly that and no more (his own hand in full; the other man's hand only its size, unless Read Him is on; an attack that
  waits for his answer as its HINT and what was paid, never the card, unless he has Film Study or Fight IQ 10).

## Build (all new, under proto/mmaduel/fight2/site/)
1. `match_server.mjs [port, default 8794]`, 127.0.0.1 only: POST /api/join {name} -> token; POST /api/find {token, style:
   box|kick|wres|bjj, vs?: name, level?: 0-3 for a bout against the house bot of that level} -> match or waiting; GET
   /api/state?token= -> the bout from that seat: both men (health, breath, marks, Lock), the place, `yourMove` true / false, the
   phase (your turn / answer him / pick), `options`: every legal move as `{id, say}` where `say` is a plain line ("Play Cross,
   3 breath: 3 to the head", "Cover up, 1 breath: 1 less damage", "Step in, 1 breath", "End turn, keep 4 breath"), each of his
   cards with its price now, what it would do now (`peek`), why it cannot be played (`blocked`), the warning (`trap`), the
   log since his last call in words from HIS seat; POST /api/act {token, id} -> the new state or `{error}` (a refused move
   costs nothing); GET /api/lobby -> who waits, the bouts, the table; GET /api/help -> the calls and the rules in plain words
   (rulesPanel's six boxes from web/screens.mjs, copied as text). A seat that does not move in 10 minutes takes / ends its
   turn. Seeds: one per match, written in the result, so a bout can be replayed. Sides are drawn; a `rematch` flag swaps them.
2. Results: `site/data/matches.jsonl` (one line a bout: names, styles, seed, the picks of both seats, winner, how, round,
   damage, tightest Lock) and `GET /api/table`: Elo (start 1000, K 32), W-L-D, finishes, per name AND per style.
3. `play.mjs <name> <style> [--vs name | --level n]`: the kit an agent drives from a shell - `join`, `state` (prints the state as
   readable text, the options numbered), `act <n>`, `wait` (blocks until it is his move or the bout is over, then prints).
   `match_bot.mjs <name> <style> <mind>`: the smallest player (a bot of bots.mjs through the same five calls).
4. `league.mjs run|table`: every listed seat meets every other twice (sides swapped), up to 3 bouts at once; writes
   `ops/research/agent_league/fight2/LEAGUE.md` (the table, each bout's line, where each agent's own review file goes).
5. `check_server.mjs`: starts the server on a free port, plays 24 bot-v-bot bouts through HTTP (all four styles, the four
   minds), and for each replays the recorded picks with the engine alone: same winner, same log length. Also: a seat never
   receives the other man's hidden cards or the name of a hidden attack (scan every state sent). Ends with
   `FIGHT2 SERVER: <bouts> bouts, <calls> calls, <leaks> leaks, <differences> differences`; exit 0 only at 0 and 0.

## Not allowed
No edit under proto/mmaduel/fight2/engine, proto/mmaduel/fight2/web, scripts/, tests/ or any existing file. No dependency
(node's own http only). No rule or number changed. Never `git add -A`. Nothing that opens a window or listens off 127.0.0.1.

## Contract
- OWNS: proto/mmaduel/fight2/site/match_server.mjs, proto/mmaduel/fight2/site/play.mjs, proto/mmaduel/fight2/site/match_bot.mjs,
  proto/mmaduel/fight2/site/league.mjs, proto/mmaduel/fight2/site/check_server.mjs, docs/FIGHT2LEAGUE1_RESULT.md
- RED_TEST: proto/mmaduel/fight2/site/check_server.mjs (does not exist on main; a node check, run by you and again on the PC)
- REGRESSION: node proto/mmaduel/fight2/engine/check_cards.mjs, node proto/mmaduel/fight2/engine/check_flow.mjs
- VISUAL: none

## Result
`docs/FIGHT2LEAGUE1_RESULT.md`: the calls with one example each, what a seat sees and what is hidden, how to seat an agent
(the exact shell lines), the check's last line. RESULT lines: `RESULT: check_server.mjs -> <exact line>`. Last line
`FIGHT2LEAGUE1 DONE`.

## Prior research
docs/MATCH_SERVER.md (S567), ops/research/LEAGUE_GRID_BRIEF.md and agent_league/s580_grid_league/LEAGUE_REPORT.md (S580: what
the league gave - a table and the agents' own words on what was fun and what was not), TASK_TOURNEY2A / B (this tournament).

## What would a human do?
Put the players at one table with the real rules and a referee that hides what a player must not see, keep score, and ask
each of them afterwards what they thought - not let each play alone against the house.

## Prefab check
None: our own engine and the shape of our own old server.
