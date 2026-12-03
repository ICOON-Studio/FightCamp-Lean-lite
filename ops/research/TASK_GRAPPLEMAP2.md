# GRAPPLEMAP2 - the ground and clinch game as a map of positions: each card is a way OUT of where you are (owner S596)

Kind: design + probe (the MMA rules module, bots, numbers; no page). Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance (the owner's own call, 2 Dec). START AFTER FIGHT4MMA4 IS COLLECTED (same files).
Read first: ops/research/WORKER_S566.md, this brief, docs/FIGHT4MMA4_RESULT.md, the map ops/research/FIGHT4MMA_MAP_S591.md,
the critic pages MMACRIT3_A.md / MMACRIT3_B.md (and MMACRIT4_* if landed), proto/twohands/core/fight4m_*.mjs.

## Why (the owner, 3 Dec)
Told the ground game scored 5.5-6.5, the clinch 4 and the whole MMA fight 6 (bar now 7): "maybe this can help for structuring
card moves https://eel.is/GrappleMap/index.html" and "maybe if they are interact". GrappleMap (github.com/Eelis/GrappleMap) is a
database of grappling POSITIONS (two bodies' poses) and TRANSITIONS between them, a directed graph, with joint coordinates per
frame. Its README: "None; the GrappleMap code and data is released into the public domain." (check the licence again at clone).

## Do
0. ALREADY DONE (S541, GRAPPLEMAP1 by Arena - reuse, do not redo): proto/grapplemap/ holds parse.mjs (the reader),
   bjj_slice.json (the 8 BJJ-deck cards mapped to positions / transitions), render2d.mjs (a 2D picture per card), README.md
   (licence verbatim, source commit). The owner sent the link then too (S540: "could be used for the 2d display maybe").
1. With proto/grapplemap/parse.mjs (fetch GrappleMap.txt again into E:\FightCamp\tmp\grapplemap if it is not on disk; licence
   and commit as in its README), parse the WHOLE database: count positions and transitions, list tags, the graph's
   degrees (how many ways out of each position), the largest connected part.
2. CUT IT TO OUR FIGHT: the sub-graph MMA needs (standing clinch ties, takedowns, guard / half / side / mount / back, the
   submissions and escapes) - at most ~25 positions and ~80 transitions, merged where two differ only in detail. Map every
   one of today's fight4m cards and states onto it; name what we have that it lacks (strikes on the ground) and what it has
   that we lack.
3. THE RULE (the owner's "if they interact"): the card in your hand on the ground and in the clinch is a TRANSITION out of the
   position you are in - your hand is the edges of the node you stand on (dealt by your skill: a jiu-jitsu 6+ man sees more
   ways out). A transition ends in a new position, which opens the next cards, so moves CHAIN by the map, not by a combo
   table. The man underneath holds the edges that answer (escape, sweep, guard recovery); a transition and its answer meet as
   today (shown, answered, odds on the card). Strikes on the ground stay as cards usable in the positions that allow them.
   Keep the critics' fixes from revision 4 (control scores only with work; a hold is a race; the clinch lasts).
4. Probe on BOTH bots against revision 4 (4+ seeds): styles / pairings / fixed lines / ending early as FIGHT4MMA4's bars; plus
   the map's own: no position where one transition wins over 60% of the time (a dead node), every position has 2+ live ways
   out for each man, the average chain on the ground 2-5 transitions (not a stall, not a slide to the finish).
5. Two FRESH critics (CRITIC_PACK first; balance + DEPTH only, no fun score - unbuilt; bar 7, lowered S596): the ground and
   clinch as a map v revision 4.
6. A note for later (no build): render2d.mjs already draws stick figures; can GrappleMap's per-frame joints drive our ground pictures? Retarget ONE transition onto our
   rig on the hidden desktop if it takes under an hour, else say what it would take. Our rig only (MetaHuman, never MPFB).

## Feedback loops
Position -> transitions -> next position. Caps: stamina on every transition, the referee's stand-up at no work for N
exchanges, the round bell; a chain cannot loop (a transition back to a position visited this exchange costs +1). One-rep trial.

## Not allowed
No boxing (fight4) rules touched. No page, no export. No questions. Nothing on his monitors. Their data stays out of the repo
except our cut graph written in our own words and numbers (positions named in plain fight words).

## Contract
- OWNS: proto/twohands/core/fight4m_*.mjs, proto/grapplemap/ (additions only), ops/research/FIGHT4MMA_MAP_S591.md (a "Map of positions" section),
  ops/research/s596_grapplemap/ (our cut graph + run outputs), docs/GRAPPLEMAP2_RESULT.md
- RED_TEST: - (node rules)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> bad=0; the fight4m checks bad=0

## Prior research
FIGHT4MMA1-4 results, MMACRIT3_A/B, KICKSPEC1_S595.md, research/topics/hit_reactions.md.

## What would a human do?
A BJJ coach teaches from a position: "from here you have these three ways out, and he has these answers".

## Prefab check
GrappleMap (public domain): graph + joint data.

## End
docs/GRAPPLEMAP2_RESULT.md (counts, the cut graph, the probe table, critic scores, the animation note). Last line
`GRAPPLEMAP2 DONE`. Commit by pathspec, push, stop.

## S596 03:10 - start now (FIGHT4MMA4 landed: docs/FIGHT4MMA4_RESULT.md)
Revision 4 has every critic rule in but misses bars revision 3 passed: Wrestler 57-59 (plan off 58.9), W v S 61.7, own place
under 40 in 6-7 cells (the clinch rose 14% -> 23-27% and only the Wrestler owns it), taps 27% of stoppages, teep habit
63.8-71.7. Your map is the fix route for the clinch and the ground: the probe's bars in Do 4 now include revision 4's misses
(styles 42-58, pairings 40-60, own place 40+, taps 15-25%, no habit over 60). MMACRIT4 (two fresh critics) judges YOUR version,
not revision 4 - write ops/research/MMACRIT4_BRIEF.md (CRITIC_PACK first; balance + depth only; bar 7) at the end so the main
session can launch them.

## S596 03:30 - from SETUP1 (docs/SETUP1_RESULT.md, "Fit with GRAPPLEMAP2")
Tag each answering edge with the side it commits (high / low / inside / posture) and each attacking edge with the side it
attacks; count, for each man, the nodes with attacking edges on two sides (a node with one side only has no attack pair).
