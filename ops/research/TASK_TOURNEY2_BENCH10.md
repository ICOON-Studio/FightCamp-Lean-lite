# TOURNEY2 bench round 10 (S623) - the two weakest styles, BJJ's lost Lock, a crit you set up
Seat: the laptop Impact (session "Test"), node only. Model: the session's own. Discipline: measure first, adopt nothing, push nothing.

## Prior research
docs/tourney2/bench/round4 (level 3 Boxer: second-wind before superman-punch), round5 to 7 (lock, drain, resist), round8 (the TEST 3.7
package), round9 (critMul 125 adopted). Leagues: docs/fight2/LEAGUE3_S622.md. Do not re-run what those settled.

## Base
The code-only mirror, main at the commit "S623: TEST 3.8 on the page" (critMul 125 is the default now). Control = {} on that code.
Same method as round 9: 24 cells, 600 bouts a cell (1000s, 2000s, 3000s), gap to 50, cells outside 40-65, win % per style, how bouts end,
reach round 3, 16+ turns, paired bootstrap of the gap. Plus the payer check (both men resist hard when they can), nearer the agents.

## What to find
1. THE KICKBOXER (2-4, 1-5, 2-4 in the leagues; L3 kick-box 30-32 in every arm). The agents: "5 breath a turn where the Boxer gets 7",
   "a Dead Leg does little to a striker". Build orders and points first (no new rule), then at most three switches. Candidates:
   a Dead Leg also makes his answer cards stop you less often (5 % a Dead Leg, up to 10); a Low Kick that lands on a man who already
   has a Dead Leg gives 1 breath back; his level 3 points in Conditioning.
2. THE WRESTLER (45 %). Same order: points and won cards first, then switches. Candidates: the man on top gets 1 more breath a turn
   (ctrl breath); a stopped Single Leg that comes back keeps his turn going once; his level 3 points in Power or Conditioning.
3. BJJ'S LOCK (two agents): a man on top stands up out of it for almost nothing. Candidate: standing up out of a hold costs at least 1
   breath at Lock 1 and 1 more for every 2 (today 1 for every 2).
4. A CRIT HE SET UP: {"sureMul": 150} and 200 (the switch is in; a Feint, a clean Slip or a kick that went high keeps the big hit, a lucky
   crit stays a quarter). Does the Feint get played more, and does the Boxer stay inside?
Then the best of each together, and the one package you would take.

## Feedback loops
Say for every arm what it feeds and what stops it: breath back -> more attacks -> more breath (cap: once a turn); a Dead Leg -> fewer
stops -> more Dead Legs (cap: 10 %, it heals at the bell unless Chopping Wood); on-top breath -> longer rides -> more judges' points
(cap: 1 a turn). Trial run: one bout an arm, read its log by eye, before the full run.

## Report
Reply in the round 9 layout: verdict first, tables, the trial run's surprises, what is NOT measured. Switches you added: the patch as text
(names, defaults = today, the line of fight.mjs / cards*.mjs each touches). Nothing pushed.

## Contract
OWNS: docs/tourney2/bench/round10_weak_styles.txt
RED_TEST: none (a measurement)
REGRESSION: node proto/mmaduel/fight2/engine/check_flow.mjs
VISUAL: none
