# GRAPPLEMAP4 - the map of positions, round 4: the last bars, then fresh critics (S596)

Kind: design + probe (node rules, MMA) + critics. Model: claude-opus-5-5. Discipline: MMA in Puncher's Chance (the owner's
call, 2 Dec: "i want to see it with kicks and wrestle and submisions"). Read first: ops/research/WORKER_S566.md, this brief,
docs/GRAPPLEMAP3_RESULT.md WHOLE (section 3 is this task), ops/research/MMACRIT4_A.md + _B.md (their 10/10 lists),
ops/research/s596_grapplemap/CUT_GRAPH.md, proto/twohands/core/fight4m_map.mjs + fight4m_rules.mjs + fight4m_bots.mjs.
METHOD (S596, NEXT_SESSION_PROMPT): a ground answer is a way on the map - keep the counter-ways; no lookup answers.

## Decided (main session, from GRAPPLEMAP3 section 3)
1. CUT THE TURTLE (its own recommendation; 1.1% of ground time after every lever): fold it into "Get Up from Side" (a
   two-step stand-up with a Back risk); the Back is reached from Mount and Side only. Re-measure the Back's share (3%+).
2. A THIRD WAY where one climbs: Half top (Pass 77%) and Knee on Belly top (Mount 73%) - e.g. Knee Slice to Side, Arm Lock from
   Half - each one row in WAYS and one in CW (its counter). No way over 70% of tries anywhere.
3. WRESTLER v SUB MAN 68-70% is a CLINCH / STANDING issue (the wrestler scores 8-9 a bout in the clinch, 7-9 standing; the sub
   man 4 and 5-7; level on the ground). Find what gives the submission man nothing in the clinch: a clinch way he owns (a guard
   pull with a real price, an arm drag to the back, a clinch trip into his guard) - one rule the sport has. Bar 40-60.
4. Hands v Vine at level 1 (36.7): the level-1 bot's striker on his back keeps Recover Guard into the Kimura - a bot fix
   (the striker's way out under a sub man is Stand Up / Bridge), not a rule.
5. Boxer v Kicker 60.8 (standing, A7): report only.

## Then
6. All bars of GRAPPLEMAP3 section 2 at n=30, 4 seeds, both levels, map ON v revision 4.
7. TWO FRESH CRITICS (CRITIC_PACK first; balance + depth only, no fun score - no page yet; bar 7): copy
   ops/research/MMACRIT4_BRIEF.md to ops/research/MMACRIT5_BRIEF.md with the round-4 map, keep its do-not-open list and add
   MMACRIT4_A/_B.md and GRAPPLEMAP3/4 results to it; run both with ops/research/mmacrit4/run_critics.ps1 adapted to MMACRIT5
   (two `claude -p` jobs). Their scores and 10/10 lists go in your result.

## Feedback loops
A won way moves and can set up the next - the +1 revisit price and the hand dealt by skill cap it; counters stop and move -
`mapCwTopStay` keeps the top man's counter from walking him forward. One-rep trial before every sweep.

## Not allowed
No boxing rule (fight4_rules.mjs / fight4_bots.mjs: FEINTANY2 / FIGHT4BAL1 now). TUNE.map stays OFF by default. No page, no
Godot, no questions. Long runs to files.

## Contract
- OWNS: proto/twohands/core/fight4m_*.mjs, ops/research/s596_grapplemap/, FIGHT4MMA_MAP_S591.md section 13,
  ops/research/MMACRIT5_BRIEF.md, ops/research/MMACRIT5_A.md / _B.md (the critics write them), ops/research/mmacrit5/,
  docs/GRAPPLEMAP4_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4m_check.mjs` bad=0, `fight4m_mapcheck.mjs` bad=0, `fight4_check.mjs` bad=0

## End
docs/GRAPPLEMAP4_RESULT.md (each change and its effect, the bars table, the critics' scores and 10/10 lists, a plain
paragraph for the owner). Last line `GRAPPLEMAP4 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
