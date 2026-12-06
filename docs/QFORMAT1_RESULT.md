# QFORMAT1 - the fixed plan under the ? view, on today's rules (S605, 6-7 Dec 2026)

Follows: LEVERS_SCOPE_S604 (the METHOD), PROGRESS7 (the 72% plan), FORMAT_SCOPE_S605 section 2a. A measurement, no rule changed.
Probe: `proto/twohands/tools/qformat1/qformat1_probe.mjs` on the LIVE core (proto/twohands/core). Rows: `docs/qformat1/probe.jsonl`
(queue `docs/qformat1/queueA.txt`, log `docs/qformat1/runner.log`).

## Population (every row)
The plan man leads body jab, body hook, rear hook, steps in, and answers every lead with a block. He plays each of Silk / Iron /
Ghost against each of the three (nine pairings), FULL10 decks, house bots `oddsBot` level 1 and level 2, 120 bouts a row, two
seeds (11, 12) a cell = 240 bouts a cell.
- shown = he sees the first punch and blocks its zone (PROGRESS7's plan).
- ? view = he sees only what his strip has opened (key exact). When the slot does not show the area he falls back:
  H = block high, M = block middle, N = no block at all (the control arm).
- read 1 / read 2 = THE EYE: slots open one / two sightings sooner.

## Table A - the fixed plan
| Arm | Bouts | Win % | By seed | Ended early % | Answers made blind % | Right zone % | Strip slots at ? / kind / kind+area / named % |
|---|---|---|---|---|---|---|---|
| shown, level 1 | 240 | 72.5 | 73.3 / 71.7 | 63.8 | 0 | 100 | 55 / 35 / 3 / 7 |
| ? view, block high, level 1 | 240 | 72.9 | 78.3 / 67.5 | 64.2 | 89 | 65 | 54 / 34 / 3 / 9 |
| ? view, block middle, level 1 | 240 | 73.8 | 77.5 / 70.0 | 61.3 | 88 | 64 | 54 / 34 / 3 / 8 |
| ? view, NO block, level 1 | 240 | 33.8 | 33.3 / 34.2 | 91.3 | 84 | 16 | 48 / 36 / 4 / 12 |
| shown, level 2 | 240 | 75.0 | 73.3 / 76.7 | 65.4 | 0 | 100 | 55 / 35 / 3 / 7 |
| ? view, block high, level 2 | 240 | 77.1 | 75.0 / 79.2 | 68.3 | 89 | 69 | 54 / 35 / 3 / 7 |
| ? view, block middle, level 2 | 240 | 75.8 | 73.3 / 78.3 | 67.1 | 90 | 66 | 55 / 35 / 3 / 7 |
| ? view, NO block, level 2 | 240 | 42.9 | 42.5 / 43.3 | 89.6 | 85 | 15 | 49 / 36 / 3 / 11 |
| ? view, block high, read 1, level 1 | 240 | 74.2 | 80.8 / 67.5 | 67.5 | 54 | 77 | 0 / 54 / 14 / 33 |
| ? view, block high, read 2, level 1 | 240 | 74.2 | 80.8 / 67.5 | 67.5 | 54 | 77 | 0 / 54 / 14 / 33 |
| ? view, block high, read 1, level 2 | 240 | 77.9 | 76.7 / 79.2 | 69.2 | 55 | 79 | 0 / 55 / 15 / 30 |
| ? view, block high, read 2, level 2 | 240 | 77.9 | 76.7 / 79.2 | 69.2 | 55 | 79 | 0 / 55 / 15 / 30 |
Seed spread inside a cell is up to 13 points (78.3 v 67.5), so differences under about 6 points between arms are noise at this n.

## Table B - how fast the strip opens (? view, read 0, all eight rows, the first-punch slot)
| Exchange of the bout | Leads seen | ? / kind / kind+area / named % |
|---|---|---|
| 1-3 | 2,030 | 66 / 34 / 1 / 0 |
| 4-8 | 2,418 | 63 / 32 / 4 / 1 |
| 9-15 | 3,832 | 54 / 34 / 4 / 8 |
| 16+ | 3,799 | 36 / 39 / 4 / 21 |
The slot shows the AREA (the only thing a block needs) on 1% of leads early and 25% late. Most bouts are decided before then
(64-68% end early).

## Cross-check
"Always block high, never look" (`force=H`): 49 of 60 on this probe and 49 of 60 on LOCK3's probe (its own scratch core), same
seeds. So the number is not this probe's bug.

## What it says, bar by bar (FORMAT_SCOPE 2d)
- Bar 2 (best fixed plan <= 60): FAIL under the ? view exactly as with the punch shown: 73-77 v 72-75. Hiding the first punch is
  not a fix for the dominant plan.
- Why: the plan's strength is THE BLOCK ITSELF, not the read. Blocking a fixed zone blind wins as often as blocking the right
  zone (right zone 65% v 100%, same win rate). Take the block away and the same leads win 34-43% with nine bouts in ten ending
  early. PROGRESS7's older "always block high = 52-54%" no longer holds on main (measured before LOCK2's lead set was ported).
- Bar 5 (a correct read pays +10): FAIL. THE EYE at read 1 opens the area on 46% of leads instead of 11%, lifts the right-zone
  share from 65-69 to 77-79, and moves the win rate by +1 (inside the noise). A read is worth nothing while any block is this good.
- THE EYE's second step does nothing, by the module's own rule (traced: `exactLevel` in core/fight4_readstrip.mjs): with the
  exact key an unseen lead shows its kind for ANY read above 0, and one sighting + read 1 already names it - read 2 has nothing
  left to add. THE EYE's three steps in FORMAT_SCOPE 2b need different switches (slowBonus, paidLook, a TAPE-seeded book), not
  a bigger `read`.
- Table B: the strip as built opens too slowly to matter inside one bout. The cup's three players said the same in round 3.

## What follows (no fix built here - the METHOD)
1. LOCK3's direction is the right one and now has a sharper target: the block must cost or fade whatever zone it guesses, and a
   WRONG-zone block must be clearly worse than a right one (today it is not). Its bar is re-read under the ? view before a port.
2. For LEVERS1 ("a read that pays a beat"): the read can only pay once (1) holds. Then the strip needs to open inside a bout:
   the kind from exchange 1, the area by the second sighting (candidates for the probe, not decided).
3. Not yet run from the brief: the grid search for the best fixed plan under the ? view (B), the tiers T0-T4 (D), the bots' own
   lines (C). They wait for (1): today's answer would only repeat "block anything".

## Feedback loops seen
The loop named in the scope (hidden punch -> more punches land -> earlier endings -> the book fills less) did NOT show: early
endings are the same with the punch shown or hidden (64-68%), because the block does not need the read.
