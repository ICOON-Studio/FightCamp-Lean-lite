# LOCK1A - lock the boxing fight, fix round 1: the three faults every cup player named (S600)

Kind: probe (JS scratch copy only; no game file edited in this task).
Model: claude-opus-5-5.
Discipline: boxing (the card fight as it is live: Fight4, proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs).
Why: step 1 of the owner's approved plan (S599 "go with your plan", Q-S294-391 "Yes, that order"): LOCK THE BOXING FIGHT - the
cup names the weakest point, we fix it, the cup replays; stop at 7.5-8 or after three rounds. No new rules variant (he dropped
both: "drop the 31", "drop match the last card too").

## What the cup said (round 1, ops/research/cup598/r1/table.md + ratings/ - read both first)
The current fight, three players (Fable, John, Opus), three bouts each: fun 6.3, mechanics 6.3, depth 5.3, clarity 7.3; each
player's own axis "reads beat dice" 4-6. All three name the same lines:
1. THE CLINCH IS THE ANSWER TO EVERYTHING: 80% for 2 stamina stops a whole 3-card lead (Fable, John, Opus, in all three versions).
2. THE TIRED MAN: the house bot is at 1 stamina in every round and then throws lone 1-stamina jabs; trading into them is free and
   the round ends as a crit lottery (John "in every round of all three bouts"; Opus; Fable "dull").
3. STACKED CRIT BONUSES DECIDE BOUTS: +30 body work, +15 he is punching, +10 hurt, +10 no stamina push a Body Jab to 46% and hooks
   to 59% (Opus, Fable); "a right hook came through his 86% block on a 95 roll and crit for the knockdown" (John).
Also named, NOT in this task: block high at 88% for 1 is automatic and the answerer reads only the first card (DEFENCE5 is on it:
docs/DEFENCE5_RESULT.md HAS LANDED (S600) - read it and ops/research/DEFENCE_SCOPE_S600.md, do not redo it; its hidRead 2 is a named candidate, keep it OFF in every row here); the judges' card is opaque (a page task, LOCK1B, later).

## Decided by Claude (say so in the result)
A. CLINCH - the leader must be able to punish a clinch he expects, and a second hold must cost. Rows (each alone, then the best pair):
   - clinch2 60 (the switch exists: a man's second hold of a round holds at 60%);
   - clinchRise 1 (new): each hold after his first in a round costs 1 more stamina;
   - clinchUp 25 (new): against a lead whose FIRST card is an Uppercut or a Left Body Hook the clinch holds at 25 points less
     (a man stepping in to hold walks onto the inside punch) - the page would show the lower % on the clinch option, as every number.
   Bars: an answerer who ALWAYS clinches wins 45 or less v the level-1 bot; clinch is 10-25% of the reading bots' answers (say what
   it is today); the leader bot that reads "he clinched the last two" and opens with the uppercut gains 3+ points on that habit.
B. THE TIRED MAN - first the bot, then the rule only if the bot is not enough:
   - botReserve 4 and 6 (bot only): the bot does not lead a combination that leaves him under the reserve unless the other man is
     hurt or the round has 2 exchanges left; with the lead and under the reserve he takes the bank / breath option he already has.
   - only if "trade into a tired man's lone jab" still wins 55+: gasOne 1 (new): under 3 stamina a lone jab cannot be traded into
     for free - the trade costs the trader 1 more. Say why you needed it.
   Bars: the bot at 1 stamina or less in under 20% of exchanges (print today's share first); the habit "always trade v a man under
   3 stamina" 52 or less; bouts ending before the last bell stay inside 20-35% for every pair (print today's).
C. THE CRIT STACK - critCap N (new): the situational crit bonuses together (body work, he is punching, hurt, no stamina, range,
   press - every "+" the option card lists over the punch's own crit) add at most N. Rows N = 20, 25, 30. Iron's body work
   (pBodyCrit 30, docs/IRON1_RESULT.md) was his balance fix: watch Iron first.
   Bars: styles 45-55 (Silk / Iron / Ghost, every ordered pair, corners swapped); the share of bouts DECIDED by a crit knockdown
   (the crit that scored the last knockdown or the stopping one) falls by a third or more against today; the thinking premium
   (node proto/twohands/tools/core3_skill.mjs or its fight4 twin - find the one PLAYTEST1 / DEFENCE4 used and say which) does not fall.
D. THEN the best A + B + C together, the full bar table, and the same rows on the OTHER bot level (one-step and two-step).

## Probe
Scratch copy of proto/twohands/core at main in E:/FightCamp/wt_tmp/lock1a (never edit the repo's core/). New switches default 0
and the control arm (every new switch 0) must reproduce today's rows within the noise - print it first. Population: the pool men
(Silk the out-boxer, Iron the pressure man, Ghost the counter man; different numbers, cards and plans; every ordered pair, corners
swapped; never two identical fighters) - named in every output. 4 seeds x 480 bouts a row. Each (row, seed) its own process, at
most 2 node processes (the owner may be playing a game on this PC; stop on a watchdog RED and say so). Output to FILES (redirect in
the shell, wait on the done line), every row appended to docs/lock1a/probe.jsonl as it lands. Three tuning rounds at most.

## Feedback loops
- Clinch weaker -> more punches land -> more hurt men -> more clinch attempts: capped by holdWarn 3 (a point off) and the rising
  cost; stop if early endings rise more than 5 points over the control.
- Bot keeps a reserve -> fewer tired men -> fewer free trades -> longer bouts -> more decisions -> the judges matter more: report
  the share of bouts won on the cards and the mean exchanges a round, before and after.
- Crit cap -> fewer knockdowns -> the bots lead more freely -> more stamina burned -> the tired man comes back: report B's bars
  again on the combined row (D).
- Iron's body work under a cap -> Iron weaker -> pressure style under 45: if so, cap everything BUT body work and say so.
One-rep trial first: one printed bout per new switch with every clinch roll, reserve decision and capped crit printed. Read it
before any sweep.

## OWNED FILES
proto/twohands/tools/lock1a/ (new: the probe, runner, aggregator), docs/lock1a/ (with scratch.patch of the winning switches
against core/, so the port is one apply), docs/LOCK1A_RESULT.md. Nothing in proto/twohands/core, scripts/, tests/.
Work in E:/FightCamp/Lean (main checkout, other workers are in it): commit by pathspec only your files, push, never merge a branch.

## Test command
node proto/twohands/tools/lock1a/lock1a_probe.mjs probe=trial   (prints LOCK1A TRIAL DONE)

## Contract
- OWNS: proto/twohands/tools/lock1a/, docs/lock1a/, docs/LOCK1A_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd (must stay as it is: no rule file changes here)
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none (a probe)

## Prior research
`python ops/Tools/prior_research.py clinch smother crit stack gassed reserve` (S600): ops/research/topics/clinch.md (canonical);
docs/IRON1_RESULT.md (pBodyCrit 30); ops/research/FIGHT4BAL_S588.md (the judge weights); S593 CLINCH2 in fight4_rules.mjs (the
clinch is a survival move, holdWarn 3 - his words: "the guy who clinch should not have the lead"); feedback_thinking_not_guessing_s585
("it is too much based on luck guessing": measure the thinking premium); METHOD S595 CORNER3 ("the size of a bonus is a lever
before the choice of it": read the fixed picks AND the early endings on both bots before a rule goes ON).
The verdict this work follows: the cup's round 1 (three players, the same three lines).

## What would a human do?
A designer who hears three playtesters name the same dominant answer prices that answer first, fixes the bot that makes the
game look worse than its rules, and only then touches the dice.

## Prefab check
The switches clinch2, holdWarn, clinchCost and the bots' bank option exist; DEFENCE4 / PROGRESS3 probes, runners and aggregators
are the pattern (proto/twohands/tools/progress4/, ops/research/defence5/def5_agg.mjs).

## Acceptance
docs/LOCK1A_RESULT.md: today's numbers for every bar, the control arm, each row, the combined row on both bot levels, which bars
pass, the switches to turn ON (or "none passes" with the reason), the patch for the port, the feedback-loop reads; a short
"For the owner" paragraph in plain words. `RESULT: node proto/twohands/tools/lock1a/lock1a_probe.mjs probe=trial -> LOCK1A TRIAL DONE`.
Print LOCK1A DONE. Do not port: Claude reviews, then the port to both homes (JS + scripts/rules/fight4) is its own task.
