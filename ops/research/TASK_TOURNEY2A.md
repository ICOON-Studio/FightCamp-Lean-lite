# TASK TOURNEY2A - a bot tournament on the new fight: where the balance stands at every level (S620)

Kind: measurement (node only; a probe folder + a result page; NO change to the engine's rules or cards).
Model: the strongest the seat offers. Discipline: game balance, statistics.
Seat: Arena (cloud, the code-only mirror `ICOON-Studio/FightCamp-Lean-lite`, branch main). Your own `arena/` branch, commit and
push after every step, ONE pull request, never merge it. Everything you write is public.

## Why (the owner, 12 Dec, word for word)
"would it be a good moment to play tournament after the wrestler rebalance to see where balance stands and improve hud etc ?" -
then "Queue the tournament". This task is the BALANCE half: bots play, nobody looks at a screen. (The HUD half is TOURNEY2B.)

## The game in ten lines (read the code for the rest)
Puncher's Chance: a card fight between two fighters of four styles (box, kick, wres, bjj). 3 rounds of 3 turns each; on your
turn you play cards for breath, step in / out, try to get up; the other man answers each attack (an answer card, cover up, or
take it). Health 36, a Lock of 6 is a tap, the judges score a round on damage + control + knockdowns. A RUN is four bouts
against a Novice, an Amateur, a Contender and a Champion (a careless bot to a thinking one, growing by one won card and two
points a win, a perk at level 3); you grow the same way.
- proto/mmaduel/fight2/engine/fight.mjs (flow, the numbers `R`), cards.mjs (61 cards), bots.mjs (quick / think / the four
  minds), run.mjs (the run: `rung(art, i)`, `GOOD`, rewards), builds.mjs (the level 4 test fighters), decks.mjs.
- The benches that exist - read their headers, reuse their worker lanes, do not rewrite them: lab.mjs (`vs`, `add`, `out`),
  matrix.mjs (six pairings, plain and level 4), runlab.mjs (`ladder`, `worth`, `far`, `mix`), sim.mjs (`bout`, `sum`).
- docs/fight2/TEST33_S619.md (the last balance table and every lever tried), docs/fight2/RUN_S618.md (the run).

## Population (name it in every table's caption)
Four DIFFERENT styles; a style never fights itself; both men legal for the ruleset; sides swapped and seeds shared across the
rows of a table (as lab.mjs does); both think unless a row says otherwise. At least 100 bouts a cell, 200 where two cells are
compared and differ by under 10 points; say the +- (a 95 % interval) beside every win rate you draw a conclusion from.

## Do (probe folder proto/mmaduel/fight2/engine/tourney2/, each step its own script and its own section of the result)
1. THE LADDER TABLE: the six pairings at each of the four levels of a run (`rung(art, 0..3)` on both sides, the same level v
   the same level). 6 x 4 cells, win % of the first-named man, the way it ended (tap / ko / points / draw), turns a bout,
   turns with no card played ("idle") a man.
2. THE RUN AS PLAYED: each style as the player through the four bouts of a run (the opponent is that bout's man with that
   bout's mind: novice, amateur, contender, champion), the player once careless (`quick`) and once thinking (`think`), taking
   the rewards by three fixed policies: always the first card offered; always make his dearest attack stronger; always throw a
   card out when allowed. Per style and policy: the chance to win each bout and the whole run, careless v thinking (the
   thinking premium), and how the chance moves from bout 1 to 4. (runlab.mjs `ladder` does part of this.)
3. THE BEST BUILD, BY SEARCH (never a build picked by hand): for each style, search the level 4 space - 3 won cards out of
   `GOOD[art]`, 6 points over five numbers (cap 6 a number), one perk of its style or Any - for the build with the best average
   win rate against the three other styles' CURRENT level 4 men (builds.mjs). A full grid is too big: random restarts + hill
   climbing (change one card / move one point / swap the perk; accept when better on 60 bouts a pairing; confirm the final
   build on 200). Then the four found builds against each other. Report per style: the build found, its win rate v the
   current test men, v the other found builds, and the gap to the current test man of its own style. A found build that wins
   over 65 % against every other style, or under 35 %, is a finding.
4. FIXED PLANS (a hole is a simple habit that beats a thinking man): write six one-line bots and play each, as each style, at
   plain and at level 4, against `think`: (a) always the dearest attack he can pay for, never an answer; (b) never attacks first:
   keeps breath, answers everything he can, covers the rest; (c) always shoots / pulls to the ground when he can, else quick;
   (d) never goes to the ground, gets up at once, else quick; (e) always "resist hard" / "cover" and never an answer card; (f)
   plays only free and 1-breath cards. Any fixed plan over 50 % against `think` is a finding (it should lose clearly).
5. THE THIN DECK AND THE FAT DECK: for each style at level 4, the same man with a deck of 9, 12, 15 and 18 cards (thrown out /
   added in the order `runlab.mjs worth` ranks them) against the field: win rate by deck size. The run's floor is 9 cards.
6. FIRST MOVE: does the man who goes first in round 1 win more (per pairing, plain and level 4)?
7. FINDINGS, RANKED: every cell outside 40-60 % at plain or 35-65 % at level 4, every finding of 3-6, most important first,
   each with the evidence (table, cell, n, +-) and ONE proposed change (a number in `R`, a card's number, a reward rule).
   Measure each proposed change as an ARM: pass the rule through the `rules` argument / `RULES` env the benches already take, or,
   for a card's number, a copy of the engine under tourney2/arm_<name>/ - never edit fight.mjs or cards.mjs themselves.
   An arm is reported with the control beside it on the same seeds, and with what it did to every OTHER pairing.

## Feedback loops
- A stronger found build -> used as the field for the next search -> an arms race with no end: the search runs ONCE against
  the fixed current test men; the found builds meet each other only in the final table.
- An arm that fixes one cell moves the others: every arm is run on all six pairings, plain and level 4, before it is called good.
- One-rep trial first: every script takes a bout count; run it with 10 bouts a cell, read that the table is sane (no cell of
  0 or 100, no bout that never ends, the control row equals matrix.mjs's), then the full count.

## Not allowed
No edit to proto/mmaduel/fight2/engine/*.mjs (only new files under tourney2/), the web page, scripts/, tests/, or any other
bench. No GDScript. No hand-picked bars: a claim needs its table. Never `git add -A`. No binary files.

## Contract
- OWNS: proto/mmaduel/fight2/engine/tourney2/, docs/TOURNEY2A_RESULT.md
- RED_TEST: none (a measurement)
- REGRESSION: tests/fight2_rules_match_test.gd (the engine and its fixtures are not edited)
- VISUAL: none

## Result
`docs/TOURNEY2A_RESULT.md`, plain words, numbers first: the seven sections above, each table with its population and n; the
ranked findings with their arms; "what I would change first, second, third" in three lines; what you could not measure and
why. Scores: BALANCE and DEPTH out of 10 for the fight as measured (no fun score: nobody played), and the list of changes that
would take each to 10, most important first. RESULT lines: `RESULT: tourney2/<script> -> <its last line>` for each script.
Last line `TOURNEY2A DONE`.

## Prior research
TEST33_S619 (the table after the Wrestler rebalance: eleven of twelve cells 41-63, level 4 BJJ v Wrestler 79), RUN_S618 (a thin
deck is far too strong; one card thrown out a run), RUNPROBE2 (the old fight's run: verdict NOT YET), LEVERS_SCOPE_S604 (one
fixed plan won 72 % of the old fight: why step 4 exists), TOURNEY1 (the old fight's tournament).

## What would a human do?
A designer before a public test runs the whole matrix at every level, lets a search try to break each style, and keeps a
ranked list of what is off with the smallest change that fixes it, measured, before touching a rule.

## Prefab check
None: our own engine and benches (lab.mjs, matrix.mjs, runlab.mjs) are reused.
