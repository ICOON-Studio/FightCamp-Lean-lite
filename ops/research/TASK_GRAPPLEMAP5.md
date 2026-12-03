# GRAPPLEMAP5 - the map of positions, round 5: the critics' shared core (guard, counters, the guard player's door, dead ways) (S596)

Kind: design + probe (node rules, MMA) + critics. Model: claude-opus-5-5. Discipline: MMA in Puncher's Chance (the owner's
call, 2 Dec: "i want to see it with kicks and wrestle and submisions"). Read first: ops/research/WORKER_S566.md, this brief,
docs/GRAPPLEMAP4_RESULT.md WHOLE (section 4 "Where they agree" is this task), ops/research/MMACRIT5_A.md + _B.md,
ops/research/s596_grapplemap/CUT_GRAPH.md, proto/twohands/core/fight4m_map.mjs + fight4m_rules.mjs + fight4m_bots.mjs.
METHOD (S596, NEXT_SESSION_PROMPT): a ground answer is a way on the map - keep the counter-ways; no lookup answers.

## Why
Round 4 met its bars (wrestler v sub man 70 -> 56, the Back 1 -> 5%) but two fresh critics scored depth 6 / 6.5 (bar 7, owner
S596 "maket it 7 then and we revise"). Both name the same core: the Guard is a place you sit in and race a hold; counters and
holds are one-click reflexes (Crossface 84-87%, Shrimp Out 90-92%, Knee In 82-87%, Post 82-96% picked); the guard player's
Pull Guard gets him to his best place for free; dead ways still sit on the map.

## Do (in this order; one-rep trial before every sweep)
1. THE GUARD IS A FIGHT, NOT A WAIT (A1, B1-B4): a won Pass also gives a free strike; two quiet exchanges in Guard with no way
   tried underneath give the top man a control point; Break Grips for the Guard top man (1 stamina, his next Triangle /
   Kimura -20, Pass +10). Target: Guard + Guard-in-a-hold under 35% of ground time (now 47-49%); runs that win no way on the
   ground under 20% (now a third).
2. COUNTERS COST WHAT THEY STOP (A2, B2): a counter costs 1 + stop chance / 30 stamina; a failed counter gives the way +15 and a
   crit. In a hold the caught man's Defend names arm or neck and the holder may Switch (Kimura / Triangle / Rear Choke -> Arm
   Lock, lock kept). Bar: no counter picked over 75% of the times it is offered; each hold's finish rate 15-45%.
3. THE GUARD PLAYER'S DOOR HAS A PRICE (A3, B3, B5): Pull Guard at Close meets a read (Sprawl or Knee stops it at 50%; a
   stopped pull lands him under Side); Triangle 51 -> 46; a won Stack lands in Side with a free Ground Punch. Style bottoms:
   the kicker's Up Kick and the boxer's Punch from Below as led ways. Bar: Hands v Vine and Blade v Vine 40-60 at both levels.
4. ONE SOURCE (A4): CUT_GRAPH's numbers table generated from `WAYS` by a script (ops/research/s596_grapplemap/gen_table.mjs);
   fix the page-v-code gaps critic A listed.
5. CUT THE DEAD WAYS (A5, B6): Get Up from the Back / Knee on Belly / Half, Take the Back from Side, the Arm Triangle (1 hold
   in 360 bouts); Push the Knee under Knee on Belly (-> Side, ~75) where one way sits at 81%. No way over 70% anywhere.
6. THE CLINCH MAP (A6) only if 1-5 are done and the bars hold: Even / Underhook / Double unders, three named ways and a
   counter each. Otherwise list it as the next step.
7. All bars of GRAPPLEMAP3 section 2 + the bars above at n=30, 4 seeds, both levels, map ON v round 4.
8. TWO FRESH CRITICS (MMACRIT6; CRITIC_PACK first; balance + depth only, no fun score; bar 7): copy MMACRIT5_BRIEF.md to
   MMACRIT6_BRIEF.md with the round-5 map, keep the do-not-open list and add MMACRIT5_A/_B.md and GRAPPLEMAP4/5 results to it;
   run with ops/research/mmacrit4/run_critics.ps1 adapted to MMACRIT6. Their scores and 10/10 lists go in your result.

## Feedback loops
Free strike after a Pass -> damage -> the bottom man's stamina -> fewer escapes -> more passes: cap = one free strike a Pass, the
+1 revisit price. Control point for a quiet guard -> the bottom man must try ways -> counters -> stamina: cap = counters now cost
stamina, so spam drains. Switch in a hold -> lock kept -> finish: cap = one switch a hold. One-rep trial first for each.

## Not allowed
No boxing rule (fight4_rules.mjs / fight4_bots.mjs: other workers). TUNE.map stays OFF by default. No page, no Godot, no
questions. Long runs to files.

## Contract
- OWNS: proto/twohands/core/fight4m_*.mjs, ops/research/s596_grapplemap/, FIGHT4MMA_MAP_S591.md section 14,
  ops/research/MMACRIT6_BRIEF.md, MMACRIT6_A.md / _B.md (the critics write them), ops/research/mmacrit6/,
  docs/GRAPPLEMAP5_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4m_check.mjs` bad=0, `fight4m_mapcheck.mjs` bad=0, `fight4_check.mjs` bad=0

## End
docs/GRAPPLEMAP5_RESULT.md (each change and its effect, the bars table, the critics' scores and 10/10 lists, a plain paragraph
for the owner). Last line `GRAPPLEMAP5 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
