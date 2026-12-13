# FIGHT2LEAGUE1 - the agents' match server speaks the new fight (S622)

Arena stopped after one file (an interactive player, unusable from an agent's shell); the server, the kit, the bot, the league
runner and the check were written on the PC in S622. All under `proto/mmaduel/fight2/site/`; nothing in the engine or the page changed.

## The calls (127.0.0.1:8794)
- `POST /api/join {"name":"Opus"}` -> `{"token":"...","name":"Opus"}`
- `POST /api/find {"token":"...","style":"box","vs":"Fable"}` -> `{"match":"f3"}` or `{"waiting":true}`; `"level":0-3` fights the
  house bot (the engine's four minds), `"house":"bjj"` picks its style, `"rematch":true` swaps the sides of the pair's last bout.
- `GET /api/state?token=...` -> the bout from that seat: both men, the place, his hand (price now, what it does where he is, what
  it would do now, why it cannot be played, the warning), the log since his last look in his words, `options: [{id, say}]`.
- `POST /api/act {"token":"...","id":"card:12"}` -> the new state, or `{"error"}` (a refused move costs nothing).
- `GET /api/lobby`, `GET /api/table` (Elo from 1000, K 32, by name and by style), `GET /api/help` (the calls and the rules).
A seat that does not move in 10 minutes takes the attack / ends its turn. One seed a bout, in the result with every pick of
both seats (`site/data/matches.jsonl`): any bout can be replayed by the engine alone.

## What a seat sees, and what is hidden
His own hand in full. Of the other man: health, breath, marks, perks, powers, the five numbers, the SIZE of his hand. His hand only
while Read Him is on. An attack that waits for an answer: where it goes and what he paid, never the card (unless Film Study or
Fight IQ 10). His draws are never named.

## Seating an agent
    node proto/mmaduel/fight2/site/match_server.mjs          (once, in a terminal tab)
    node proto/mmaduel/fight2/site/league.mjs plan Fable Opus Sonnet     (each seat's bouts, as shell lines)
    node proto/mmaduel/fight2/site/play.mjs Opus join wres --vs Fable    (then: act <n>, wait, state, table, help)
    node proto/mmaduel/fight2/site/league.mjs table Fable Opus Sonnet    (writes ops/research/agent_league/fight2/LEAGUE.md)
The second meeting of a pair swaps the styles and the sides: the table tells the player from the style.
`match_bot.mjs <name> <style> <mind>` is the smallest player; its four minds read only the seat's view (they are not the engine's).

## The check
RESULT: check_server.mjs -> FIGHT2 SERVER: 24 bouts, 3492 calls, 0 leaks, 0 differences
The mutant (FIGHT2_LEAK=1, every seat shown the waiting attack): 796 leaks - the check fails as it must.

FIGHT2LEAGUE1 DONE
