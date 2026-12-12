# S618 digest (12 Dec 2026, Fable 5.2)

## What now works
- TEST 3.1: the Kickboxer and the BJJ fighter are playable in the new fight, against any of the other three (board button, online copy).
- Every pairing measured: docs/fight2/BALANCE_S618.md. Level 4: 50-71; plain decks: 27-60; ten of twelve cells inside 35-65.
- 524 card checks + 43 build checks + 1,200 random bouts pass. New bench: proto/mmaduel/fight2/engine/matrix.mjs (all six pairings in one table,
  `BUILD='{"kick":{...}}'` tries another test fighter, `SHORT=1` one line).

## Decisions (Claude's, reported)
- A Dead Leg no longer taxes steps (it locked a boxer out); it taxes takedowns (up to 2) and getting up. Low Kick 1.
- The BJJ fighter's holds count: judges score the Lock, the Lock makes pulling free / getting up / standing out of the guard dearer.
- New roads to the ground for BJJ: a caught kick (Hip Escape), a stopped Trip into Pull Guard (his rule: Pull Guard only going to the ground).
- Kickboxer answers work from his back (Knee Shield, Roll with It). Grappling cards have their own names on the feet.
- Boxer v Wrestler was left as it plays (hits from underneath not softened) because he is testing that pair; resist went 35 -> 40.
- Arena: RUNPROBE2 told to finish its result page (was stopped at its tool limit); NWMAP1 parked (old fight, one step of six done).

## Evidence
- matrix 150 bouts a cell (the table in BALANCE_S618.md); skill rows 100 bouts: thinking wins 80-100 %.
- By hand on the page: Kickboxer v Wrestler whole bout (lost 28-29), BJJ v Boxer a round and a half; four faults found and fixed.

## Next
His play of TEST 3.1 -> his faults one at a time -> the two edges and the Wrestler preset -> a 4-bout run -> the .exe.
