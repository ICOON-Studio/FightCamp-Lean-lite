# GRAPPLEMAP3 - the map of positions, round 3: pass the balance bars it still misses (S596)

Kind: probe + tune (node rules, MMA). Model: claude-opus-5-5. Discipline: MMA in Puncher's Chance (the owner's call, 2 Dec:
"i want to see it with kicks and wrestle and submisions"). Read first: ops/research/WORKER_S566.md, this brief,
docs/GRAPPLEMAP2_RESULT.md WHOLE (section 5 is this task), ops/research/s596_grapplemap/CUT_GRAPH.md,
ops/research/FIGHT4MMA_MAP_S591.md section 13, proto/twohands/core/fight4m_map.mjs + fight4m_rules.mjs + fight4m_bots.mjs.
Critics MMACRIT4 A / B run beside you (ops/research/MMACRIT4_A.md / _B.md land when done): read them if they exist when you start
the final round; take their 10/10 lists into it. Do not wait for them.

## Why
The map works as a structure (holds 1.3-1.4 a bout, a chain of 2.3 steps, 2+ live ways everywhere) but misses: early endings
22% (bar 25-40), wrestler v submission man 63% and the wrestler at level 2 61% (bar 45-55 each pairing within 40-60), four
places with one way taking most tries (Mount from Side 90%), Turtle / Back barely reached (0.2% / 1.3%), own-place cells.

## Do
1. One-rep trial, then the section 5 list in its order, ONE change at a time, re-measured (4 seeds, both bot levels,
   n=15+ per pairing): ground strikes from Side / bottom places, Side's way spread (Arm Lock vs Mount cost), Recover Guard
   from Side for jiu-jitsu 7+, Take the Back from Half for jiu-jitsu 7+, Turtle Up's reason. Say each change's effect.
2. Bars, all at once at the end: early endings 25-40%; every pairing 40-60 and every style 45-55 on both levels; no way over
   70% of tries in its place; Turtle and Back each reached 3%+ of ground time; holds 1.0+; chain 2-5; own-place cells under
   4 below 35%; standing habits (teep, grind) under 60 - if one is a standing issue, say so and leave it.
3. If a bar cannot pass without breaking another, stop and say which with numbers (no forced tune).
4. Write the measured map into section 13 (one table: place, ways, pick share, works %) and what the screen must show on
   the ground (one paragraph, for the later page).

## Feedback loops
A won way moves and can set up the next - the +1 revisit cost and the hand dealt by skill cap it; a strike after a won way
can end the bout - capped by the early-ending bar. One-rep trial before the sweep.

## Not allowed
No boxing rule (fight4_rules.mjs / fight4_bots.mjs: GUARD2's), no page, no Godot, no questions. TUNE.map stays OFF by
default (revision 4 the control arm). Long runs to files.

## Contract
- OWNS: proto/twohands/core/fight4m_map.mjs, fight4m_data.mjs, fight4m_rules.mjs, fight4m_bots.mjs, fight4m_sim.mjs,
  fight4m_mapcheck.mjs, fight4m_check.mjs, ops/research/s596_grapplemap/, FIGHT4MMA_MAP_S591.md section 13,
  docs/GRAPPLEMAP3_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4m_check.mjs` bad=0, `fight4m_mapcheck.mjs` bad=0, `fight4_check.mjs` bad=0

## End
docs/GRAPPLEMAP3_RESULT.md (per change: what and its effect; the bars table map ON v revision 4; critics' points taken).
Last line `GRAPPLEMAP3 DONE`. `git pull --rebase`, commit your paths by pathspec, push, stop.

## REDIRECT (main session, S596 05:50) - SUPERSEDES "Do" above: the critics say the METHOD, not the numbers
MMACRIT4 landed: critic A (code-checked) balance risk 7, ground depth 6, submissions 4; critic B balance risk 5, depth 5. Both
put the SAME change first: the defender's ground answers are a LOOKUP (Defend / Block), not ways on the map. Number tuning
cannot lift depth to 7. Decided (Claude, free hand S534): build the structure first, then tune.
1. COUNTER-WAYS: every way gets one named counter-way for the man underneath / on top, which is itself a way on the map and
   moves him (A: Mount <- Knee In -> Half; Recover Guard <- Crossface, stays Side; Triangle <- Stack -> Side. B: Pass - Knee
   shield; Mount - Bridge; Arm Lock - Hide the arm; Rear Choke - Hand fight). Ground answers become: Block high / Block low /
   its counter-way / Trade / none. Every hold escape, failed hold and Frame crit lands on a place through `enter()`.
2. SIDE PUSHES YOU ON (B2): a repeated strike in one place -10 to hit; Mount / Knee on Belly carry the bonus.
3. A SECOND SUBMISSION per bottom place (B3: Kimura 34-40%); hold race Escape base 76 -> 64 on the map (A3).
4. TURTLE REACHABLE (A4 / B5): the stuffed / sprawled shot -> Turtle; Take the Back re-numbered - or cut Turtle, with numbers.
5. Stand Up costs 2 (A6). Bot: a wrestler never pulls guard on a striker; Squeeze at lock 3 (B7).
6. THEN the balance bars of "Do" step 2, measured at n >= 30 a pairing (A8: 15-bout seeds swing 10 points). Boxer v Kicker 65%
   (your baseline) is a STANDING issue (A7): report it, fix it only if one change does it.
7. Write section 13's map table and the ground screen paragraph (both critics drew it: ops/research/mmacrit4/A_10.png,
   B_10.png - the map as the range strip, my ways blue with odds, his red dashed, where each leads).
Your baseline run is in ops/research/s596_grapplemap/r3/ (keep it, do not rerun it).
