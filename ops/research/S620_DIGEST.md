# S620 digest (13 Dec 2026, Fable 5.2)

## His words
- "i played the v3.3 it plays ok" (TEST 3.3, the new fight).
- Board Q-S294-470 (deck changes inside a run): "for now rewards only and will see later how it goes".

## What now works
1. THE NEW FIGHT'S RULES IN THE GAME'S OWN CODE MATCH THE PAGE. `tests/fight2_rules_match_test.gd` -> `FIGHT2 MATCH: 104 bouts,
   9392 steps, 22164 lines, 0 failures` (it was 104 of 104 failing). What was wrong in Arena's port: per-turn fields read before a
   turn had started; the feet versions of five kicks had no kind; Short Knee hit harder only in the player's own clinch; Body
   Lock on the ground was allowed from underneath; Triangle on the feet was allowed out of range; an empty kind on the play line.
   Card facts (cost, type, fixed kind) are written by `tools/fight2/dump_fixtures.mjs` to `assets/data/fight2_cards.json`.
2. THE OPPONENT AND THE RUN TOO (Arena, FIGHT2PORT2, 35 minutes, passed on the PC as it came): `FIGHT2 BOTS: 112 bouts, 7139
   picks, 0 failures`, `FIGHT2 RUN: 12 runs, 456 calls, 0 failures`. Files: scripts/rules/fight2/F2Bots.gd, F2Run.gd, F2Builds.gd.
   The brief listed the five mistakes of the first port ("do not repeat these"): that list is why it was right first time.
3. TEST 3.4 (page + port, online, board button): Heavy Hips takes 1 off every hold put on its owner from underneath
   (`R.hipsLock 1`); the log says it. Level 4 BJJ v Wrestler 77 -> 65 (200 bouts), 62 in the full table; all twelve cells 41-63.
   Measured and dropped: 2 off (52, but an Armbar from underneath then does nothing), a pass on top shaking 1 Lock off (70 alone).
4. DEEP BREATH WARNS before it kills a turn (engine/peek.mjs `trap`): found playing by hand as the Wrestler, twice in one bout.
5. F2Fight.gd split (rounds and turns in F2Turns.gd): 378 + 138 lines; the file-size test counts a trailing newline as a line.
6. TOURNEY2 briefed and STARTED: A = bots (Arena, chat 01a26c5f-f05a-7bdf-92bc-e1b80a0d1520, branch arena/0a0d1520-fightcamp-lean-lite);
   B = two AI players on the PC (terminal tabs c1 Opus / BJJ first, c2 Sonnet / Boxer first; docs/tourney2/P1, P2).
   The new fight is in ops/research/CRITIC_PACK.md.

## Evidence
docs/FIGHT2PORT1_RESULT.md, docs/FIGHT2PORT2_RESULT.md ("Collected on the PC"), docs/fight2/TEST34_S620.md (every arm, the
whole table, the bout by hand). Commits: 8a45263a0 (port), 0bb0f83f7 (TEST 3.4 + bots and run), 98026e6df (split).

## Not done / open
- The .exe still plays the OLD fight (v0.609.33, not exported this session: nothing the player sees changed). Next: FIGHT2PORT3,
  the fight screen in Godot on F2Fight / F2Bots / F2Run.
- From hand play: the "he goes for a HOLD" box does not say how much Lock taking it adds; a Wrestler on top holding only pass
  cards has little to do; the Kickboxer's 1-breath get-up; the thin deck's counterweight.
- tests/file_limits_test.gd: scripts/freeplay/FreeBoxer.gd is 610 lines (the parked practice work) - red before this session.
- The two briefs TOURNEY2A / B fail the contract check on RED_TEST (a measurement has none): left as it is.

## Traps met
- `git status -s <folder>` on ops/AgentComms prints hundreds of untracked files: use `git status -s -uno`.
- A page helper that clicks several cards in one call: Deep Breath's rule made the next attacks unplayable and the helper said
  nothing. Read the hand's reasons after every card.
- The lite mirror is fetched by URL: `git fetch --no-write-fetch-head https://github.com/ICOON-Studio/FightCamp-Lean-lite
  "+<branch>:refs/remotes/lite/<name>"`, then `git checkout lite/<name> -- <paths>` and `git restore --staged <paths>`:
  Arena's branch is collected minutes after its last push, without waiting for its PR or the relay.
