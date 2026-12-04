# PROGRESS3 - progression round 3: steps you can feel, an upgrade pick with no right answer (S597)

Kind: design + probe on the card fight's rules (no rule file edited: each man's dealt list / card stats set after newGame, as PROGRESS2).
Model: claude-opus-5-5.
Why: PROGRESS2 (docs/PROGRESS2_RESULT.md, ops/research/PROGRESSION_SCOPE_S597.md) - P1 PASS (10 cards v 4: 58.2), the Overhand / Right Hook
pick PASS (51.2), but the SHARP step (+5 hit) is invisible (cross 50.0, overhand 47.1; bar 52-58) and the cheaper overhand beats the sharper
one 58.1 (a solved pick). Track c (kicks) fails because the kick deck gives no edge (P3 50.6) - KICKFIGHT2 is fixing the kicks now.
Owner: "how do we add kickboxing fight next and fix the progression ?"

## Do
1. Resize the steps on the probe (proto/twohands/tools/progress2_probe.mjs -> tools/progress3/): try Sharp = +10 hit, Sharp = +1 damage,
   Sharp = +5 crit (one lever at a time, CORNER3: "the size of a bonus is a lever before the choice of it"); Cheaper = -1 stamina as today.
   Bars: each step v Usable 52-58%; cheaper v sharp 45-55 (no solved pick); the Overhand / Right Hook pick stays 45-55.
2. One-rep trial first; then 4 seeds x 120 a row, N=20 plans if the PC is busy (say so), 2 jobs; write the rows to docs/progress3/probe.jsonl
   as you go (a cut run keeps its rows). Long runs in a script that writes to a file, never one 2-hour shell call.
3. When KICKFIGHT2 is on main (git log origin/main --grep KICKFIGHT2): re-run P3 (boxer with check + teep v kickboxer, kickboxing deck,
   bar 25-45) on its rules.
4. If every bar passes: run nothing else - write the two critic briefs (copy docs/progress2/CRITIC_BRIEF_A.md / _B.md; DEPTH + BALANCE,
   bar 7, no fun score) writing docs/progress3/critic_a_review.md / critic_b_review.md, and the menu table update in the scope doc.

## OWNED FILES
proto/twohands/tools/progress3/ (new), docs/progress3/, docs/PROGRESS3_RESULT.md, ops/research/PROGRESSION_SCOPE_S597.md (the step sizes).
Nothing in the live rules or pages. Work in E:/FightCamp/Lean (node only, no worktree needed); commit by pathspec; pull --no-rebase, push.

## Test command
node proto/twohands/tools/progress3/progress3_probe.mjs probe=trial

## Prior research
docs/PROGRESS2_RESULT.md, PROGRESSION_SCOPE_S597.md, DESIGN_PROGRESSION1, PROGP2/PROGP4 (no cheaper/faster pair beyond the overhand passes two
seeds), CORNER3.

## What would a human do?
A designer makes each upgrade big enough to notice in one bout, and prices two upgrades so neither is the obvious pick.

## Prefab check
PROGRESS2's probe and aggregator.

## Feedback loops
A card that grows with use is used more and grows more: the +2 in-bout cap (PROGRESS2 P2) stays; check it binds with the bigger steps.

## Acceptance
The bars, the rows, the critic briefs if they pass; pushed; print PROGRESS3 DONE (or PROGRESS3 FAILED: <bar>).
