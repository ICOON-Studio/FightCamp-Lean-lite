# PIVOT2 - the pivot off his punch: a reaction to a SHOWN card, round 2 on the rules copy (S597)

Kind: rules design + probe on a COPY (no live rule changes). Model: claude-opus-5-5.
Why: PIVOT1 (166af5ba1, docs/PIVOT1_RESULT.md) built "Pivot / Angle off" as a blind ANSWER. 0-diff held; the probe passed P3 (hooks rise
v a pivoter), P4 (the angle's first punch +12) and stoppages, and FAILED P1 (pivot 5.7% of answers, bar 8-25), P2 (always-pivot 4%: a
trap; Iron -4.5) and P5 (thinking premium +0.4 / +1.4, bar +6). Its reading: the punch that kills a pivot is the HOOK that comes second,
and the defender cannot see it - so pivoting is a guess (owner S585: "it is too much based on luck guessing").
Owner's asks: "do we have move for pivoting and angling off ?", "Yes, design it".

## Decided by Claude (FREE HAND, owner S534: change the shape to reach the bar; say so in the result)
THE PIVOT IS A REACTION, NOT A BLIND ANSWER: after his FIRST STRAIGHT punch of a combination resolves (landed, blocked or missed),
a pivot window opens (the same kind of window as the counter window) that SHOWS his NEXT card. Pivot now (1 stamina) or let it come:
- his next card STRAIGHT -> the pivot takes him off the line: that punch and the rest of the combination miss, the angle is yours
  (the lead, your first punch next exchange +hit, his defence against it -def), as PIVOT1's angle numbers.
- his next card a HOOK -> the hook follows you: it lands with +hook and +crit (PIVOT1's punish).
So the read is ON THE SCREEN (the boxing coach's "pivot off his jab, stay home against the hook"). Start from PIVOT1's numbers with
the smaller cliff it suggests (pvHook 10, pvHookCrit 5, pvAngle 10, pvAngleDef 15); tune at most two rounds, each on the bars.
The leader may answer the shown window: a feint (the shown card turns out to be a feint) keeps the read honest - use the feint rules
as they are; add nothing else.
Iron's -4.5: measure the lead-side pivot (PIVOT1 pvLead) split off, and drop it if it is the cause.

## Do
1. On PIVOT1's copy (proto/twohands/tools/pivot1/ -> copy to tools/pivot2/): the window, the shown card, the outcomes above; bots
   (look-ahead) see the window like a player. 0-diff with pivot off (50 bouts).
2. Probe (PIVOT1's modes and 4 seeds x 240): P1 pivot 8-25% of answers; P2 always-pivot-in-the-window 40-55% and styles within +-4;
   P3 hooks rise v a pivoter; P4 the angle's first punch +8 and angle taken 30-70%; P5 THINKING PREMIUM +6: a reader (pivots on a shown
   straight, stays on a shown hook) v a blind pivoter at the same rate, AND v the best no-read habit (always pivot / never pivot);
   stoppages within +-3. One-rep trial first.
3. If the probe passes: two fresh critic briefs (A design + numbers, B checks the copy's code) from docs/pivot1/critic_A_brief.md /
   _B_brief.md, writing docs/pivot2/critic_a_review.md / critic_b_review.md (DEPTH + BALANCE, bar 7, no fun score). Do not run them.
   If it fails after two tuning rounds: say which bar and why, and stop.

## OWNED FILES
proto/twohands/tools/pivot2/ (new), docs/pivot2/, docs/PIVOT2_RESULT.md. Nothing in the live rules, pages or the .exe.
Own worktree E:/FightCamp/wt/pivot2 off main. Commit by pathspec. Node only, jobs 2 (3 on GREEN). Nothing opens on the monitors.

## Test command
node proto/twohands/tools/pivot2/zero_diff.mjs && node proto/twohands/tools/pivot2/pivot_probe.mjs mode=trial

## Prior research
docs/PIVOT1_RESULT.md (its "what would fix the shape"), KICKSPEC1 ("a special move is worth what the answers to it are"), CORNER3
("the size of a bonus is a lever before the choice of it"), feedback_thinking_not_guessing_s585, feedback_reactions_and_odds_s586
("something visible to REACT to"), topics/footwork.md.

## What would a human do?
A boxing coach teaches "pivot off his jab, stay home against the hook" - a read of the punch you see, not a guess at the one you don't.

## Prefab check
PIVOT1's copy, bots and probe; the counter window in fight4_rules.mjs (the shown-card window to reuse).

## Feedback loops
The angle gives the lead, and the leader may pivot again: cap = the angle lasts one exchange and a pivot costs 2 stamina when his last
answer was a pivot too (PIVOT1's pvAgain). One-rep trial before the full probe.

## Acceptance
0-diff, the probe with every bar, the critic briefs if it passes, pushed; print PIVOT2 DONE (or PIVOT2 FAILED: <bar>).
