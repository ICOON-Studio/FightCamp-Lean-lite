# FIGHTLOG1 - a fight log in the .exe card fight: every exchange so far, what landed and what it cost (S596)

Kind: build (Godot fight screen). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe).
START AFTER TIPS1 (both edit scripts/ui/fight4/). Read first: ops/research/WORKER_S566.md, this brief,
ops/research/GDSCRIPT_TRAPS.md, scripts/ui/fight4/Fight4Beats.gd (today's LAST EXCHANGE strip), F4Read.gd (the result
page's reader of G.log - reuse it), Fight4Tip.gd (TIPS1's hover panel).

## Why (the owner, playing the .exe, 3 Dec, picture ops/research/tips1/owner_log_ask_s596.webp)
"you need a log to see how imy head took so much damage in such short time". Round 1, exchange 5: Silk's HEAD 58 / 122
(64 gone in four exchanges) and the screen shows only the LAST exchange (Iron's Uppercut short, Overhand -12, Cross -7).

## Do
1. A FIGHT LOG button in the beat strip's corner (and the L key) opens a panel over the lower half (not over the ring's
   fighters): every exchange of the bout so far, newest on top, grouped by round. One row an exchange: who led, the cards
   each side played in beat order, what each did (LANDS -12 HEAD / BLOCKED / SLIPPED / MISSED, CRIT marked), and both
   men's HEAD / BODY / STAMINA after it, the change in red / green. Click a row: its beats in full (the strip's view).
2. On the HEAD and BODY readouts (bars today, the holo after HOLOHUD1): hover = the last hits that took it down (TIPS1's
   panel): "Overhand -12 (crit), Cross -7, Hook -9 ..." with the exchange each came in.
3. Every number from G.log through F4Read (one reader for the log, the result page and this); nothing new kept by the rules.
4. Test: fight4_screen_test - after a bout the log holds every exchange (count = G.log exchanges), the HEAD loss in the
   rows adds up to the head lost (`LOG rows=N head_sum_ok=1`). fight4_career / she / rules_match stay 0.
5. Stills (hidden desktop; never while ArcheAgeChronicles runs): the log open mid round 1 with a hurt head, a row opened,
   the HEAD hover. OPEN each; copy to ops/previews/s596_fightlog/; review board.
6. While you are there, report (do not change rules): the biggest head losses in 20 bot bouts per style pair - is 64 in four
   exchanges normal or a spike (crits, Overhand)? One table in the result page, plain words.

## Feedback loops
None (a readout).

## Not allowed
No rules edit, no export, no questions, nothing on or near the fighters in the ring.

## Contract
- OWNS: scripts/ui/fight4/Fight4Log.gd (new), the button in Fight4Beats.gd, the HEAD / BODY hover, F4Read.gd (reuse),
  tests/fight4_screen_test.gd, ops/previews/s596_fightlog/, docs/FIGHTLOG1_RESULT.md
- RED_TEST: fight4_screen_test -> `LOG rows=N head_sum_ok=1` (red today: no log)
- REGRESSION: fight4_screen_test 0, RUNS missing=0; fight4_career / she / rules_match 0

## Prior research
GODOTFIGHT5's result page (THE EXCHANGES / PUNCH BY PUNCH tabs read the same log after the bout - the same rows, live).

## What would a human do?
What every tactics game has: a combat log one click away, and the damage history on the health readout.

## Prefab check
None (our own log).

## End
docs/FIGHTLOG1_RESULT.md. Last line `FIGHTLOG1 DONE`. Commit by pathspec, push, stop.
