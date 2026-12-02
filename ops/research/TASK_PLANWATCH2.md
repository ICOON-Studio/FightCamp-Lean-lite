# PLANWATCH2 - the plan per range, round 2: the fighter answers, the plan leads, the coach's cards change the fight (S594)

Kind: design + probe (the map revised, the greybox, numbers; no page). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance on the fight4 rules).
Read first: ops/research/WORKER_S566.md, then `docs/PLANWATCH1_RESULT.md` WHOLE, `ops/research/PLANWATCH1_MAP.md`, the greybox
`proto/twohands/core/plan4_rules.mjs` / `plan4_sim.mjs` / `plan4_check.mjs`, and `ops/research/TASK_PLANWATCH1.md` (the owner's
words, his Mad Games Tycoon note at the bottom).

## METHOD (S594, from PLANWATCH1 - every later plan session quotes it)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE (Silk and Ghost 74-75% v the whole field; the fighter's own answers cut the same
plans to 56-59%). The plan writes the LEADS per range and the when line; the fighter ANSWERS by his own judgement, scaled by his
skill. Feet are the fighter's and the corner's, not the rows'.

## The owner's direction (verbatim, 2 Dec)
"the player selects from a pool of actions the plan for each distance long,medium,short with the cards we have , then the 3d fight
shows the fight , player can call from corner distance change limited times each round and when critical things happen during
the fight we show some things from the card game and let some short action played as deckbuilder from the coach." His board
answer: "Probe it first". His note: training develops the fighters, so plans must be re-tuned as they grow - a best mix per
matchup, as in Mad Games Tycoon.

## Do (each change behind a switch in plan4_rules; one-rep trial first, then the tables)
1. THE FIGHTER ANSWERS (PLANWATCH1 open question 1): the follower's answer = fight4's look-ahead on what he is shown, scaled by
   skill (at skill s he takes the look-ahead's answer with probability s, else a habit answer); the plan may set ONE defensive
   HABIT per range ("hands high", "slip first") that tilts the choice, never a fixed rule.
2. FEET OUT OF THE ROWS (question 2): a row says what he throws at that range; where the fight is = his style's instinct + the
   corner's calls. Then re-measure the calls; if they still do not reach +3 points, cut them and say so.
3. CUT the +Timing read (question 3). If something of "reading him" stays, make it information (his next opener's kind shown to
   the corner) and measure it.
4. THE COACH'S CARDS (question 4): a card lasts the rest of the round (4+ exchanges), 2 moments a round, and each card DOES a
   fight4 thing (stamina back, head back, a clinch that holds, a step that lands, crit on the next punch) - a deck of 8-12 cards
   the coach builds between bouts; size each card's effect so the best-v-worst swing over a bout is 5-15 points.
5. THE TYCOON FIT (the owner's note): for each matchup measure the BEST plan at the fighter's current stats, then +1 / +2 in one
   stat (speed, power, timing, defence, cardio) - does the best plan change? Report the fit as right / ok / wrong per row, the way
   the fight report would show it.
6. Re-run PLANWATCH1's tables: (a) premium (target 30), (b) no solved plan (bar 60, two meta generations), (c) scouting (the
   repeater 10+ points worse), (d) calls (3+), (e) coach cards (5-15), and Iron's best plan (bar 42+).

## Feedback loops
- Skill x plan: a skilled fighter wins more, winning pays for training, training raises skill. Cap: the ladder's opponents
  (their skill rises too). Report the win rate by skill for a fixed plan.
- Coach cards: a card that heals keeps him in the fight, more moments come. Cap: 2 moments a round; report moments a bout.
- Scouting: as PLANWATCH1 (c); report whether it settles or cycles once no plan dominates.
- One-rep trial first for each change: 2 bouts logged, read by hand.

## Not allowed
- No edit to fight4_* files, any page, version.js, any Godot file. Node only; at most 2 node jobs at a time; the watchdog before
  every table (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- Never report training-seed numbers as results (PLANWATCH1 ran fresh seeds for every table - keep that).
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: proto/twohands/core/plan4_rules.mjs, plan4_sim.mjs, plan4_check.mjs, ops/research/PLANWATCH1_MAP.md (revised in place,
  a "Round 2" section), docs/PLANWATCH2_RESULT.md, ops/research/s594_plan4b/ (run outputs, .txt)
- RED_TEST: plan4_check gets a line per new rule, red on the round-1 code where it applies
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> ok=113 bad=0 (untouched); `node proto/twohands/core/plan4_check.mjs` -> bad=0
- VISUAL: none

## VISUAL GATE
None: rules, bots, numbers.

## Prior research
`docs/PLANWATCH1_RESULT.md` (the tables, the dead parts, the seven open questions), `docs/RUNDESIGN2_RESULT.md` section 5 (the road
needs a bigger, situational lever from the fight; a good habit gets 92% of best play), `scripts/rules/PlanRead.gd` /
`PlanLines.gd` (S339-S396), `ops/research/topics/plans_corner.md`.

## What would a human do?
A trainer writes what his fighter throws at each distance and drills it; in the ring the fighter defends on instinct, the corner
shouts at the big moments and between rounds, and the plan is rewritten as the fighter grows.

## Prefab check
Our own rules and greybox.

## Done
`docs/PLANWATCH2_RESULT.md` with every table, the dead parts, what is still not right, open questions with a recommendation each;
last line `PLANWATCH2 DONE`. After you: two FRESH critics, then a page.
