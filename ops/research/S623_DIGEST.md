# S623 digest (13 Dec 2026, Opus 5.5)

## What now works
- TEST 3.9 is on his TRY button (the web page; merged to main from branch test38). Two versions of the page went out in the session, each from a
  stream of notes he wrote while playing: docs/fight2/TEST38_S623.md, docs/fight2/TEST39_S623.md (his words, what each became, the numbers).
- The screen: turns left beside the round; status icons (engine/status.mjs, 30 statuses, check_status.mjs fails when a rule sets something the
  player is never told); his cards on his side, yours on yours; the answers as large cards in one row; the log a window; his hand with
  distance, damage and breath; a crit's chance on the card; a whole screen for the end of a fight (engine/stats.mjs, web/end.mjs).
- The motion on the page: a takedown, a pass and a way up start, hold where they can still be stopped, then finish or go back; a strike holds
  two pictures before contact. From pictures we already had; no new art.
- The rules (a trial, small runs only): the Wrestler has a Jab and an Overhand; mixShot 30, chainHit 1, slBack 2, grit 3, shell 6.
- Tools: tools/fight2/pace.mjs (how long he waits between choices), check_status.mjs, check_stats.mjs, endSays in the port fixtures.

## Decisions
- His (quoted in the two TEST files and in NEXT_SESSION_PROMPT.md): the turn strip is noise; status icons back; his turn plays and pauses at the
  choice; use the empty room; an end-of-fight screen; damage and distance on his cards; "Yes, hand over".
- Claude's (reported, not approved): the whole Wrestler package, Walk through it, shelling up; crits stay at 150 % although the laptop's round 9
  takes 125; the online page stays at TEST 3.7 so he can compare.

## Mistakes worth keeping
- He played my half-edited working folder for an hour: port 8797 serves E:/FightCamp/Lean/proto live. Page work now lives in a worktree.
- The Jab and Overhand were measured standing only; from mount they became 4 and 7 damage. His 17-damage turn showed it, not a check.
- I changed the Wrestler without opening prior research; the deckbuilder study (docs/deckref/LESSONS.md) had the answer. He had to ask.

## Evidence
docs/fight2/TEST38_S623.md, TEST39_S623.md; docs/tourney2/bench/round9_bell_crit_refund.txt; ops/research/TASK_TOURNEY2_BENCH10.md.

## Next
The laptop's round 10 (asked in six messages, no answer seen yet); hit effects; the corner choice between rounds; then the port to the .exe.
