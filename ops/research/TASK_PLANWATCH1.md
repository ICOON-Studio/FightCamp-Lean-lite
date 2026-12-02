# PLANWATCH1 - plan the fight per range, watch it, call distance from the corner, play the big moments (S594)

Kind: design + probe (a design map, a greybox in node, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance on the fight4 rules).
Read first: ops/research/WORKER_S566.md (how a console worker works here).

## The owner's idea (2 Dec, verbatim)
"what if we combine some things from fight camp like the the fight plan : the player selects from a pool of actions the
plan for each distance long,medium,short with the cards we have , then the 3d fight shows the fight , player can call
from corner distance change limited times each round and when critical things happen during the fight we show some things
from the card game and let some short action played as deckbuilder from the coach."
On balance: "i guess in pve you can cheat for the bot if it is we cant balance it and itis too weak" - Claude's answer:
an opponent whose corner SCOUTS your plans (visible, both ways) beats a hidden cheat; difficulty from who you meet.

## Why it failed before (read these; the map says how each is answered)
- The old FightCamp (cancelled): five plan sliders + the corner minute + a watched 3D fight. `ops/research/topics/
  plans_corner.md` (Settled): plans that did not differ (`G68_FIGHT_PLAN_DIFFERENTIATION.md`: 15 of 34 flat), the corner
  instruction that did nothing (`U37_DIGEST.md`).
- This game, S339-S396: `scripts/rules/PlanFight.gd` (the coach's plan, the corner changes one arrow a round),
  `scripts/rules/PlanLines.gd` ("At long range -> One-two", "When she presses -> Step back"), `scripts/rules/PlanRead.gd`
  (S396: good plan 59.0% of close bouts, no plan 45.8%, bad plan 42.8% = 16 points; the target was 30; reads stack inside a
  round, an answer used again and again loses its edge). `docs/STRUCTURE_DESIGN_S395.md` section 5.3.
- The engine now: `proto/twohands/core/fight4_rules.mjs` (the open exchange, measured, the owner plays it), the house bot
  `fight4_bots.mjs` (`oddsBot`), the sim `fight4_sim.mjs`, the habit tool `fight4_habits.mjs`. READ ONLY.

## Do
1. THE MAP `ops/research/PLANWATCH1_MAP.md`: what a plan is (per range Long / Mid / Close: which lead cards, in what
   order of preference, the default defence there, at most one "when" line - when he is hurt / when I am hurt / when he
   presses), how the fighter follows it (his skill = how often he follows it vs improvises), the corner's distance calls
   (N a round: "get inside" / "keep him long" - what one call does, for how many exchanges), THE BIG MOMENTS (which
   windows of fight4 become a coach card play: hurt, knockdown, broken guard, press, the last exchange of a close round -
   2-4 a bout, one decision, a hand of 3-5 coach cards: what the cards are and where they come from), SCOUTING (both corners
   see a report on the other's last plans; the opponent's camp builds its plan against yours with a skill level).
   Each answer to "why it failed before" by name.
2. THE GREYBOX, new files only: `proto/twohands/core/plan4_rules.mjs` (a plan, the follower policy that drives fight4's
   setLead / setAnswer / react from the plan, the distance calls, the big-moment hand), `plan4_sim.mjs`, `plan4_check.mjs`.
   fight4's rules decide every exchange unchanged.
3. MEASURE (4 seeds, n >= 60 a pairing, the three styles):
   a. PLAN PREMIUM: the best plan you can find for a pairing v a random legal plan v the plain house bot - target 30
      points (S396 measured 16). Report it per style pairing.
   b. NO SOLVED PLAN: search the plan space (enumerate or hill-climb) for the plan that does best against a FIELD of
      sensible opponent plans; bar: none over 60% against the field for any style.
   c. SCOUTING: a player who repeats one plan v one who mixes, against a scouting opponent (skill 0.5 and 0.8): the
      repeater must lose at least 10 points more.
   d. THE CORNER CALLS: the same plan with and without its distance calls - a call must be worth something (3+ points)
      and never the whole fight.
   e. THE BIG MOMENTS: how many a bout, and the swing between the best and the worst card in the hand (bar: 5-15 points
      of win chance across a bout; less = filler, more = the fight is decided there, not by the plan).
4. `docs/PLANWATCH1_RESULT.md`: every table, the dead parts, what is still not right, the map's open questions with a
   recommendation each. Last line `PLANWATCH1 DONE`. After you: two FRESH critics (8 depth / 8 play), then a page.

## Feedback loops
- READS STACK: a right plan wins exchanges, wins build reads (PlanRead), reads win more exchanges. Cap: MAX_READS a
  round, reset at the corner, the opponent adjusts to a line used again and again. Report the longest run of won exchanges.
- SCOUTING: he counters your habit, you change, he counters the change. Cap: he scouts only your last 3 bouts, with a skill
  below 1; report whether the loop settles or cycles.
- DISTANCE CALLS: a call puts the fight at your range, your range wins exchanges, winning keeps it there. Cap: N calls a
  round, a call lasts K exchanges, the other corner can call too.
- BIG MOMENTS: a moment opens on a hurt; a good card there hurts him more; more hurts open more moments. Cap: at most M a
  round; report moments a bout.
- One-rep trial first for each: 2 bouts with the log on, read by hand, before any table.

## Not allowed
- No edit to fight4_rules / bots / sim / check / habits, fight4.html, version.js, any page, any Godot file.
- No page, no pictures, no render. Node only. At most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: ops/research/PLANWATCH1_MAP.md, proto/twohands/core/plan4_rules.mjs, proto/twohands/core/plan4_sim.mjs,
  proto/twohands/core/plan4_check.mjs, docs/PLANWATCH1_RESULT.md, ops/research/s594_plan4/ (run outputs, .txt)
- RED_TEST: - (a new greybox; plan4_check.mjs is its own check)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0` (untouched)
- VISUAL: none

## VISUAL GATE
None: rules, bots, text.

## Prior research
Above ("Why it failed before"); `python ops/Tools/prior_research.py fight plan corner` for more. Verdicts followed: S396
(a plan must be worth 30 points; reads stack; opponents adjust), S586 (the open exchange; numbers on every option), S590
(fixed lines beside every round), S594 (a look-ahead copy must not write the real habits - cloneG shares G.hab).

## What would a human do?
A real trainer writes the plan per range on the whiteboard in camp, the fighter follows it as well as he can, the corner
shouts "get inside!" a few times, and between rounds and in the big moments the coach's one sentence changes the fight.
A designer makes the plan the main decision, the watching readable, and the big moments rare and sharp.

## Prefab check
Our own rules and bots; the Godot game's PlanLines / PlanRead are the reference (port the rules, not the code).

## Owner's note after launch (2 Dec, verbatim) - for the map's next round (the running worker did not see it)
"i belivve we will have some kind of a training system in the game so that the fighters we be developing , so plans will
have to get adjusted depending on fighters  progress . mad games tycoon and few other game have a system that for each
game genre there is a perfect combination of parameters that a player sets when designing a game. This can work for our
plan tuning maybe ."
Claude's reading (agreed direction, to design and measure next round): each matchup (your fighter's stats now x his style)
has a best plan per range, hidden; the player reads fit as right / ok / wrong; TRAINING MOVES THE TARGET (a stat grown in
camp changes the best plan); the fight report teaches what was right or wrong (a better coach gives a sharper report);
the opponent's scouting and the ladder cap the train -> win -> train loop. Measure: the best plan shifts when one stat
moves by +1 / +2; the report's verdicts match what the sim says.
