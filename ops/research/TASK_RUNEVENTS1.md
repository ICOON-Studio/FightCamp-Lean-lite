# TASK RUNEVENTS1 - the run compared with similar games, and events with variety (S613)

Kind: study + design map (no code, no page, no game screen). Model: Claude subagent of S613. Discipline: run design for a deckbuilder.

## Why
The owner (S613, looking at the career road picture docs/careermap2/map.png): "we need events with variety , compare the run to
other similar games". Our run today is 12 stops of 8 kinds (docs/CAREERMAP1_DESIGN.md section 2: Bout, Tough, Gym, Coach,
Sparring, Rest, Grading, Champion) - every non-fight stop is a fixed service menu; there is no event with a story, a gamble or a
surprise. The game is PUNCHER'S CHANCE (never "MMA Duel" / "Ring Switches" in anything he reads): a deckbuilder where one fighter
fights card duels along a run; read ops/research/CRITIC_PACK.md first for the whole game.

## Prior research (read these, do not redo them)
- docs/CAREERMAP1_DESIGN.md - the career and the 12-stop run (the thing being compared), its feedback loops (section 5).
- proto/mmaduel/engine/run/run_rules.json - today's 8-bout Gauntlet numbers ($100 / $40 / $35, rare every 3rd bout, deck 15-26).
- docs/deckref/ (DECKREF1, S606: Slay the Spire 2, Breachway, Mixed Martial Cards, Kungfu Card, MMA Arena, Lonestar - cards and
  20 lessons; docs/deckref/README or the workbook index says what each file is) and docs/allcards/ALL_CARDS.html.
- ops/research/RUNDESIGN1_MAP.md, RUNDESIGN2_MAP.md, docs/RUNDESIGN1..4_RESULT.md, ops/research/RUN_OVERVIEW_S604.md and the other
  RUN_*_S604.md pages - earlier run designs and what critics said.
- ops/research/NWBUILD1_ANTIGRAVITY.md / NWBUILD1_ARENA.md (the Gauntlet map proposals), docs/NWBUILD1_COMPARE.md (the agreed backbone).
- `python ops/Tools/prior_research.py run events map nodes` lists more.

## What would a human do?
A run designer lays the maps of the best run games side by side, counts what a player meets between fights, and asks of each
kind of stop: what decision does it hold, what does it cost, what can go wrong. Then he writes events for HIS world (a fighter's
road: managers, weight, press, sparring partners, injuries, travel, rivals, money) that hold a real choice - not flavour text.

## Prefab check
Nothing to download. Other games' text, names and numbers are NOT copied into our design: describe them in our own words with
counts; our events are written from scratch for a fighter's career.

## Do
1. THE COMPARISON (primary sources: the games' own wikis / patch notes / developer talks on the web, and our deckref files).
   At least eight run games, among them Slay the Spire (1 and 2), Monster Train, Inscryption, Balatro, Griftlands, FTL,
   Hades, Wildfrost, Cobalt Core, Breachway, Lonestar, Mixed Martial Cards. One table row a game: stops a run / act, the KINDS of
   stop and the share of each, how many distinct events exist and how many a run shows, what an event is (choice count, what it
   can cost: health, money, a card, a curse, a fight), whether the map is seen ahead, what carries between runs. Say where a
   number is from (link) and mark anything you could not verify as "not verified" - never an estimate dressed as a fact.
   Then the same row for OUR run, and a plain list: what every one of them has that we lack, what we have that they lack.
2. WHAT MAKES AN EVENT WORK - 6 to 10 findings from step 1, each with the game it comes from (e.g. events that take something
   to give something, events that react to your deck or state, rare events, event chains, a fight hidden in an event).
3. OUR EVENTS - a first set of 24 to 30 events for a fighter's road, in a table: name, where it can appear (venue 1-4, stop
   kind or its own "?" stop), the situation in one line, 2 to 3 choices with the exact cost and the exact gain of each (in the
   run's own currencies: Run Purse, Wear / health, Mastery, a card, a cut, a Read, a habit scouted, ladder rank, a Chronic
   Mark, Savings), what state it reacts to (record, wear, purse, rival file, age, art), how often it may show. At least: 6 that
   react to the player's state, 4 gambles with a shown risk, 3 chains (an event now changes one later), 3 rival / ladder
   events, 3 that start a fight under odd rules. No event with one right answer: for each, say when each choice is right.
4. WHERE THEY GO ON THE MAP - how many event stops a run gets and where (a "?" stop kind, or events inside existing stops),
   with the reason from step 1; what the player sees before he picks the stop.
5. WHAT TO MEASURE FIRST on our bot instrument before anything is built (3 to 5 checks with targets).

## Feedback loops
List every loop the events open (an event that pays purse -> more cuts -> more wins -> more purse; a gamble that can be
repeated; wear given or healed outside Rest; rank given outside a bout) with the cap on each: at most how many event stops a
run, the most purse / mastery / rank all events of one run may give together, no event repeats inside a run, a gamble's
downside never below the 75% wear floor. One-rep trial: walk ONE run by hand through your event set (a table of 12 stops) and
show the totals stay inside the caps.

## Not allowed
No fun / PLAY score and no fun words (balance and depth only before it is played). No code, no page, no change to rules files.
Nothing opens on the owner's screens. Plain words, no jargon; quote the owner verbatim where you quote him. Do not copy
another game's event text.

## Output
docs/RUNEVENTS1_COMPARE.md (the comparison + findings) and docs/RUNEVENTS1_EVENTS.md (the events, the map placement, the
loops, the measurements), each under 400 lines. End your report with: the three biggest gaps v the other games, the event
count, the caps, and `RUNEVENTS1 DONE`. Do not commit; the S613 session reviews and commits.
