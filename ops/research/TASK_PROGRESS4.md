# PROGRESS4 - progression round 4: an upgrade you can feel - the stamina step and the family pick (S599)

Kind: probe on the card fight's rules (no rule file edited: dealt lists and card copies set after newGame, as PROGRESS2 / 3).
Model: claude-opus-5-5.
Discipline: boxing (the card fight, Fight4) - step 2 of the owner's plan (ops/research/PUNCHERS_CHANCE_PLAN_S599.md: the fighter
scale-up; owner S599 "go with your plan").
Why: PROGRESS3 (docs/PROGRESS3_RESULT.md): a stat step on ONE card cannot be felt - +10 hit, +1 damage, +5 crit all read 48.3-51.5
against the plain card (bar 52-58), on the overhand and the cross; the card is thrown 4-5 times a bout and the other nine decide it.
The -1 stamina overhand beats every sharper one 57.5-57.9. The Overhand / Right Hook pick passes twice (51.2). METHOD (two failed
rounds, CLAUDE.md 8): SHARP AS A STAT STEP ON ONE CARD IS A DEAD LEVER - no third resize. An upgrade is either stamina, or it moves a
family of cards.
Owner S597: "how do we add kickboxing fight next and fix the progression ?", "all of them".

## Decided by Claude (say so in the result)
1. THE PLAIN STEP IS STAMINA: Sharp (60) on a card = -1 stamina on that card, floor 1. Measure it v the plain card on the overhand,
   the cross and the left hook. Bar 52-58 each.
2. THE PICK IS BETWEEN FAMILIES (one pick a fighter, at his second Sharp card): "Sharp hands" = every straight (Jab, Body Jab, Stiff
   Jab, Cross, Body Cross) +5 hit; "Heavy hands" = every hook and uppercut +1 damage; "Engine" = +1 stamina back each round break.
   Each family v no family: bar 53-60. Each pair of families against each other: bar 45-55 (no solved pick), and by style (out /
   press / counter): if one style has a family at 60+ that is a FINDING to report (a style-fit pick is good), not a fail, as long
   as no family wins for all three styles.
3. The Overhand / Right Hook pick stays as it is (passed twice): one control row only.
4. Nothing is built. If every bar passes, update the step sizes in ops/research/PROGRESSION_SCOPE_S597.md section 2b and write the
   two critic briefs (copy docs/progress2/CRITIC_BRIEF_A.md / _B.md with the new steps; DEPTH + BALANCE, bar 7, no fun score, list
   to 10/10, drawn; open with CRITIC_PACK.md and CRITIC_ACCESS.md) writing docs/progress4/critic_a_review.md / critic_b_review.md.
   Do not run them.

## Probe
proto/twohands/tools/progress3/ copied to tools/progress4/. Population as PROGRESS3 (silk / iron / ghost, every ordered pair with the
mirror, corners swapped, never two identical fighters apart from the one changed lever - say so in the output). 4 seeds x 120 a row
(n=480); the house bot at N=20 plans if the PC is busy (say so) - and ONE row repeated at N=60 to show the N=20 reading holds.
Each (row, seed) its own process, 2 at a time, every row appended to docs/progress4/probe.jsonl as it lands; long runs from a script
that writes to a file. Stop on a watchdog RED and wait. CONTROL: the Overhand / Right Hook row must reproduce 51.2 within the noise.
Three tuning rounds at most (sizes only: -1 / -2 stamina, +5 / +8 hit, +1 / +2 damage, +1 / +2 breath).

## Feedback loops
- Cheaper card -> thrown more -> more in-bout mastery on it (+0.5 a landed throw): the cap (+2 a move, +6 a bout) stays; print the
  throws a bout of the cheaper card and say whether the cap binds in 3 rounds.
- Engine (+stamina each break) -> more punches -> more early endings: stop and report if early endings rise more than 5 points
  over the no-family row.
- Heavy hands -> more hurt -> shorter bouts -> fewer cards thrown -> less growth: report bout length beside each family.
One-rep trial first (probe=trial: one printed bout of each row kind).

## OWNED FILES
proto/twohands/tools/progress4/ (new), docs/progress4/, docs/PROGRESS4_RESULT.md, ops/research/PROGRESSION_SCOPE_S597.md (section 2b
step sizes only, and only on a pass). Nothing in the live rules or pages. Work in E:/FightCamp/Lean (node only); commit by pathspec;
push.

## Test command
node proto/twohands/tools/progress4/progress4_probe.mjs probe=trial

## Contract
- OWNS: docs/PROGRESS4_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none
(A probe round: no game file is edited, so the match test only has to stay as it is.)

## Prior research
Followed: docs/PROGRESS3_RESULT.md (the verdict this round builds), docs/PROGRESS2_RESULT.md, PROGRESSION_SCOPE_S597.md,
DESIGN_PROGRESSION1 (L1 options not power, L3 a step up is a choice), PROGP2 / PROGP4, CORNER3's METHOD line. Run
python ops/Tools/prior_research.py upgrade family stamina perk and name what it adds.

## What would a human do?
A trainer does not make one punch 5% better; he makes the fighter a boxer (sharp straight hands), a puncher (heavy hooks) or a
workhorse (the engine) - and the fighter feels it every round.

## Prefab check
PROGRESS3's probe, runner and aggregator; the corner's stamina breath (already in the rules); the card copies set after newGame.

## Acceptance
The control row reproduced; the bars or PROGRESS4 FAILED: <bar> with the table; on a pass the scope lines and the two critic
briefs; pushed. `RESULT:` lines. Print PROGRESS4 DONE or PROGRESS4 FAILED: <bar>.
