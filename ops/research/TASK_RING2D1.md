# RING2D1 - the card fight on a real ring: positions, sweet spots, and a turn whose size can change (S601; Arena; JavaScript only; a PROBE)

Repo: ICOON-Studio/FightCamp-Lean-lite, branch main. Work on your own arena/ branch, open a PR, never merge.
Kind: rules code + tests + a measurement. Node only: never Godot, no .gd file touched. Nothing here replaces the live fight:
everything is NEW files plus switches that default to today's behaviour.

## Read first (all in the repo)
- ops/research/RINGCLICK_SCOPE_S601.md - the owner's answers and the decisions. That page is the spec.
- proto/twohands/core/fight4_rules.mjs (the fight today: one man LEADS a combination, the other SEES it and ANSWERS; ranges are
  a 9-tile line; TUNE holds every number) and its house bots.
- proto/twohands/grid_rules.mjs, grid_bots.mjs, tools/grid_fair.mjs (an older ring-grid fight with action points; reuse its
  geometry and its 2-turn look-ahead bot idea; do NOT reuse its turn structure - there the opponent committed his turn before
  you moved, and a reader won 100%).
- docs/PROGRESS5_RESULT.md (every edge ends fights early 10-16 points more often) and
  proto/twohands/tools/core3_skill.mjs (how we measure the thinking premium: a planner against a hedger).

## Build (new files: proto/twohands/core/ring2d_rules.mjs, ring2d_geom.mjs, ring2d_bots.mjs; none over 500 lines)
1. THE RING: 5.5 m square, positions on a 10 cm grid (55 x 55), ropes and corners real. Each man has a position and a facing.
   A step card moves 20-60 cm (its own length in TUNE) in, back, left or right relative to his facing; a man cannot leave the
   ring; on the ropes Step Back does nothing; in a corner the side step away from the corner is the only way out.
2. SWEET SPOT: every punch gets `best` (cm) and `width` (cm) in TUNE. Hit % and damage are today's numbers multiplied by a
   smooth fall-off of |distance - best| / width, 1.0 inside the sweet spot, never below a floor, 0 beyond `reach`. First sizes:
   map today's Close / Mid / Long tiles to distances so that a bout played with moves along the centre line gives the SAME
   numbers as fight4_rules for every card at every tile (arm 0 below proves it).
3. ANGLE: the angle between his facing and the line to you. Past `angleOff` degrees his rear-hand punches lose hit % (he is out
   of line) and turning to face costs him part of a step. One number each in TUNE.
4. THE TURN, three arms behind one switch `turnMode`:
   - "slots": today's rule (up to 4 cards, a step uses a slot).
   - "time": every card has a `time` (a jab short, an overhand long, a step by its length); a turn has a time budget; the budget
     is smaller when tired or hurt and larger by one light action for the man who just made the other miss.
   - "carry": as "time", and unspent time is kept for his next turn, capped at one light action.
   Caps in every arm: the budget is never below two light actions, the bonus never above one, and the ANSWERER's one answer is
   never shortened.
5. Lead-and-answer stays exactly as in fight4_rules: the answerer sees the whole laid-out combination, including its steps and
   where the leader will be standing at each beat, before he picks. Do not add hidden or simultaneous picks.
6. Bots (ring2d_bots.mjs): the three house styles, each with a preferred distance (out-fighter long, pressure close, counter
   mid); a planner that looks at every legal combination of up to the turn's size and scores it with the shown numbers; a
   hedger that plays the safe line. Both men are never identical.

## Tests (proto/twohands/tools/ring2d_test.mjs; print `RING2D1_TEST PASS n=<count>` or the failing line)
Arm 0 equals fight4: 200 seeded bouts on the centre line with "slots" give the same result, round scores and damage as
fight4_rules (state the tolerance if a rounding differs, and why). Geometry: nobody leaves the ring, ropes and corners behave
as written, distances are right to 1 cm. The fall-off is 1.0 at `best`, monotone, floors, 0 past reach. Time budgets respect
every cap. Same seed = same bout in every arm. NEVER delete, skip or loosen an existing test.

## Probe (proto/twohands/tools/ring2d_probe.mjs; output to docs/ring2d1/probe.json and a table in the result page)
Arms: fight4 today; ring + slots; ring + time; ring + carry; each of the last three with and without ANGLE. 400+ seeded bouts an
arm, the three styles each way, the population printed. Per arm: style win shares, bouts ending early (%), mean punches thrown
and landed a round, share of exchanges fought at each distance band, share of turns that used a step, share of time on the
ropes, mean cards a turn (the dynamic size), and THE THINKING PREMIUM (planner v hedger win share, both seats).
BARS: for every arm run a GRID SEARCH for the best FIXED plan (one combination + one answer + one standing distance, held all
bout) against the house bots; an arm FAILS if a fixed plan wins over 60%, if early endings move more than 5 points from
fight4 today, if a style leaves 45-55, if the thinking premium falls below fight4's, or if one distance band holds over 70% of
the exchanges (then distance is not a decision). Do not tune to rescue a failing arm beyond three smaller sizes of its own
numbers; report each.

## Feedback loops
Time: more time -> more punches -> more damage -> he is hurt -> he has less time (a snowball): capped by the floor of two light
actions and by the answer never being shortened. Position: a man on the ropes cannot step back -> takes more -> stays on the
ropes: the side step always works unless cornered, and the corner exit is never blocked. Sweet spots: a style that owns its
distance wins it every exchange: the other man's step is inside the same turn as his punches, so he can always contest it.
One-rep trial first: 20 bouts of ring + time, read one bout's log by eye for positions and budgets, then the rest.

## Result
docs/RING2D1_RESULT.md in plain words: what each arm changes, the table, which arms pass every bar, what the owner would feel
differently (one paragraph, no fun score: nobody has played it), and what a screen needs from the log (positions per beat,
distance, time left). `RESULT:` lines for the test and the probe.

## Contract
OWNS: proto/twohands/core/ring2d_rules.mjs, proto/twohands/core/ring2d_geom.mjs, proto/twohands/core/ring2d_bots.mjs,
proto/twohands/tools/ring2d_*.mjs, proto/twohands/docs/RING2D1_RESULT.md, proto/twohands/docs/ring2d1/**, docs/RING2D1_RESULT.md, docs/ring2d1/**.
RED_TEST: proto/twohands/tools/ring2d_test.mjs (the ring engine does not exist on main).
REGRESSION: arm 0 (sweet spots off, slots turn) = fight4 byte-identical on seeded bouts; `node proto/twohands/core/fight4_check.mjs` unchanged.
VISUAL: none (rules only).
