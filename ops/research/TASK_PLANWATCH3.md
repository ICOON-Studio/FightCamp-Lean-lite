# PLANWATCH3 - the plan matters most for a young fighter: the habit as his defence, the corner as the game (S595)

Kind: design + probe (the map revised, the greybox, numbers; no page). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance on the fight4 rules).
Read first: ops/research/WORKER_S566.md, then `docs/PLANWATCH2_RESULT.md` WHOLE (its seven open questions are this brief),
`ops/research/PLANWATCH1_MAP.md` (with "Round 2"), the greybox `proto/twohands/core/plan4_rules.mjs` / `plan4_sim.mjs` /
`plan4_check.mjs`, and `ops/research/TASK_PLANWATCH2.md` (the owner's words).

## METHOD (S594 / S595 - every later plan session quotes both)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE (round 1: 74-75% v the field). A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES
THE PLAN ABOUT 6 POINTS (round 2: premium 6 against a target of 30; the corner's calls +7.5, its cards +11, the opener told +5).
So the skill of the player lives in the CORNER, and the plan can only weigh much for a fighter who does not yet think for
himself. Round 3 measures exactly that, and nothing is built on a page before it.

## The owner's direction (verbatim, 2 Dec)
"the player selects from a pool of actions the plan for each distance long,medium,short with the cards we have , then the 3d fight
shows the fight , player can call from corner distance change limited times each round and when critical things happen during
the fight we show some things from the card game and let some short action played as deckbuilder from the coach." His note:
training develops the fighters, so the plan must be re-tuned as they grow - a best mix per matchup, as in Mad Games Tycoon.

## Do (each change behind a switch in plan4_rules; a one-rep trial first, then the tables; fresh seeds for every table)
1. SKILL BY EXPERIENCE. The plan premium (climbed - random plan, as PLANWATCH2 (a)) and the spread of plans (true SD) with BOTH
   men at skill 0.4, 0.5, 0.6, 0.75, 0.9. Bar: premium 20+ at 0.5 and under 10 at 0.9 - a plan that carries a novice and fades
   as he matures. If the habit's tilt must rise at low skill to get there, say what value and why.
2. IS IT SOLVED AGAIN DOWN THERE? At skill 0.5 the habit is most of his defence, which is the round-1 problem coming back.
   Re-run (b) no-solved-plan (two meta generations) at 0.5 and at 0.75. Bar: no plan over 60 v the field. Report Silk's
   body-jab-first family apart (it is a fight4 balance item: give the number with it and with the body jab taken out of his
   rows). If 0.5 is solved and 0.75 is not, find the skill where it stops and say so: that is the game's novice floor.
3. MOMENTS 2-4 A BOUT: cap one attack moment + one defence moment a round, or drop the "gassed" trigger - whichever keeps the
   best - worst card swing inside 5-15. Then the deck: 8 cards, Jab and move cut or remade as an effect, the two heal cards one
   copy each. Table: every card's value when dealt, the swing, moments a bout.
4. THE CALLS ON SCREEN: the +7.5 came from an 8-rollout look-ahead; a player has no look-ahead. Measure three rules of thumb a
   player could follow from what a page would show him (his instinct's range, where he scored this round, the other man's best
   range): which reaches +3. That one is what the page teaches.
5. THE TYCOON FIT again, only if (1) passes: at skill 0.5, with 3x the climb budget (iters 240, ne 12) and the control beside
   it. Bar: the stat effect at least twice the control gap, and the old plan "right" under 50% after +2 in a stat.
6. The map: a "Round 3" section - what a plan is worth by the fighter's experience (the table from 1), the corner as the game,
   the menu table updated - and what is cut for good.

## Feedback loops
- EXPERIENCE x PLAN: bouts raise his skill, skill lowers the plan's weight, the player re-plans less. Cap: skill tops out at
  0.9; the corner's cards and calls keep their worth at every skill (measure the card swing at 0.5 and at 0.9).
- HABIT x SCOUTING: a novice leans on his habit, a scout reads it, the novice loses more. Cap: the when line and a coach card
  can change the habit mid-bout; report scouting at 0.5.
- COACH CARDS: a heal keeps him in, more moments come. Cap: the per-round cap of item 3; report moments a bout.
- One-rep trial first for each change: 2 bouts logged, read by hand.

## Not allowed
- No edit to fight4_* files, any page, version.js, any Godot file. Node only; at most 2 node jobs at a time; the watchdog before
  every table (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- The session may add new OFF switches to fight4_rules while you run (never a default): if `fight4_check.mjs` prints another
  count than when you started, re-run your baseline table before going on and say so.
- Never report training-seed numbers as results. Commit only your paths (`git commit -m "<message>" -- <paths>`); push once.

## Contract
- OWNS: proto/twohands/core/plan4_rules.mjs, plan4_sim.mjs, plan4_check.mjs, ops/research/PLANWATCH1_MAP.md (a "Round 3"
  section), docs/PLANWATCH3_RESULT.md, ops/research/s595_plan4c/ (run outputs, .txt)
- RED_TEST: plan4_check gets a line per new rule, red on the round-2 code where it applies
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> bad=0 (untouched); `node proto/twohands/core/plan4_check.mjs` -> bad=0
- VISUAL: none

## VISUAL GATE
None: rules, bots, numbers.

## Prior research
`docs/PLANWATCH2_RESULT.md` and `docs/PLANWATCH1_RESULT.md` (every table), `docs/RUNDESIGN2_RESULT.md` section 5 (the road needs
a situational lever from the fight), `ops/research/topics/plans_corner.md`, `G44_WHAT_A_MANAGER_DOES_MID_FIGHT.md`.

## What would a human do?
A trainer drills a beginner on one answer per distance because the beginner cannot read a fight yet; as the boxer matures the
trainer stops scripting him and works the corner - what to change between rounds, what to shout at the big moment.

## Prefab check
Our own rules and greybox.

## Done
`docs/PLANWATCH3_RESULT.md` with every table, the dead parts, what is still not right, open questions with a recommendation
each; last line `PLANWATCH3 DONE`. After you: two FRESH critics (`ops/research/TASK_PLANCRIT2.md`), then a page.
