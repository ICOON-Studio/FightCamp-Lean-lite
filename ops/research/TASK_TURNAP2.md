# TURNAP2 - the turn, round 2: the counter that is defended for free, one hidden thing, the round's length (S596)

Kind: probe (scratch copy only, node) + the greybox page. Model: claude-opus-5-5. Discipline: boxing (fight4). Read first:
ops/research/WORKER_S566.md, this brief, docs/TURNAP1_RESULT.md WHOLE (the rule as built, the sweep, the misses, the depth read),
ops/research/turnap1/ (turnap1_scratch.patch, turnap_probe.mjs), proto/twohands/turnap.html + turnap_page.mjs / _rules / _bots.

## Why
The owner's turn idea (3 Dec): one card at a time, points a turn, a bank of 2 turns, a correct read steals the turn. TURNAP1 found
the pace (5 a turn, bank 10: the only pace with all styles 45-55) and passed every bar but two: ALWAYS-DEFEND +4.5 (the counter
card is shown and cannot be stolen, so the right block is free arithmetic) and 31.8 s of watching a round (26.1 chained; bar 25).
Its depth read: balance 7, depth 6 - "every card is shown before he answers ... the only hidden thing left is the fake".

## Do (scratch E:\FightCamp\wt_tmp\TURNAP2\core = TURNAP1's scratch; one change at a time, one-rep trial first)
1. THE COUNTER: the counter meets the defence at -15 (he is still turning from his own punch) - then ALWAYS-DEFEND v plain.
   If still over +3, try one of: the counter is shown only as its kind (straight / hook / up), or defending the counter costs the
   AP the old leader kept for his next turn. Report each.
2. ONE HIDDEN THING (TURNAP1's suggestion): a FACE-DOWN card - the leader may play a punch face down for +1 AP; the defender
   sees only that a punch comes (its reach), answers blind, and it is revealed as it lands. Measure: how often it is used by the
   two-step bot, the thinking premium (fight4_think method, 4 x 72+ bouts - the 72-bout number was noisy), ALWAYS-FACE-DOWN and
   NEVER-FACE-DOWN v plain (each under +3).
3. THE ROUND'S LENGTH: chain the cards of a turn on screen (count it as TURNAP1 did) and try ONE more: the bot's / the other
   man's turn plays at 1.5x speed (the player watches his own cards at full speed). Target under 25 s of watching a round with
   styles still 45-55. Report the trade-off if it cannot be reached.
4. All TURNAP1 bars again, OFF v ON, 4 seeds, both bots, 120+ bouts a pairing, the habits beside `plain` on the same dice.
5. THE PAGE: carry the accepted changes into proto/twohands/turnap.html (+ its modules); node --check every edit; the page smoke
   plays 9+ bouts; a changelog line in proto/twohands/version.js (newest first, v 0.596.turnap2). Open nothing on his monitors.
6. Depth read (balance + depth only, no fun score: he has not played it). If depth 7+, update the .exe build estimate.

## Feedback loops
Face-down -> blind answers -> more landed -> more face-down: cap = +1 AP each and a face-down punch cannot be faked or chained
into a second face-down. Counter -15 -> counters land more -> steals matter more -> fewer risky punches: cap = the steal rules
of TURNAP1 unchanged. One-rep trial first.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/; no Godot; no questions. Long runs write to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\TURNAP2\, ops/research/turnap2/, proto/twohands/turnap.html + turnap_*.mjs, the version.js line,
  docs/TURNAP2_RESULT.md
- REGRESSION: the repo's `node proto/twohands/core/fight4_check.mjs` stays bad=0 (you touch nothing there)

## End
docs/TURNAP2_RESULT.md (each change and its numbers, the bars table, the page, the depth read, a plain paragraph for the owner).
Last line `TURNAP2 DONE`. `git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
