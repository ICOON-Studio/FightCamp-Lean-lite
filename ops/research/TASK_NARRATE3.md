# NARRATE3 - the narrator, round 3: NARRATE2's open items to the bar 7 (S597)

Kind: build (page). Model: claude-opus-5-5. Discipline: boxing (fight4).
NARRATE2 (9c0bb5a19, docs/NARRATE2_RESULT.md) built his pick A + his three marks + the 8 items; fresh critic 6 then 6.5 (bar 7).
Read first: ops/research/WORKER_S566.md, this brief, docs/NARRATE2_RESULT.md (whole: "Round 2 claims" + "Verdict"),
ops/previews/s597_narrate2/narrate2_film_a2.critic.md, TASK_NARRATE2.md (his rules), the tools in ops/previews/s597_narrate2/.

## Do (decided by the main session)
1. The chain shows the whole exchange: stopped punches (STOPPED), feints, clinches, a punch not thrown - each as a small
   unit in the owner's chip, in order, as the strip shows them.
2. The NEXT line carries its reason in a few words ("Next: Iron attacks - every punch of yours was stopped").
3. Owner tags on the big words: CRIT!, HITS and the moment banners say whose they are ("YOUR CRIT!", "IRON CRIT!") or carry
   the owner's colour chip - they stay on the edge away from the booth (his mark 2).
4. Keep the RPG numbers (owner rule S586: "i want to see critical damage ,crit chance") - not a taste call; each sits beside a
   reason word, never alone.
5. The IRON'S PICKS micro-text: no crowding of the right booth - fold it into the booth or move it clear (fight4_hud.js).
6. The FEINT slide-in smear (proto/twohands/fx.js `ghost` look only - the `chev` lead look belongs to HUDC2, do not touch it).
7. Films hold each result >= 4 s and each round story until 4.5 s, as he would play (fix narr_film.py's auto-Continue).
Version line + changelog. Film + FRESH critic with ops/previews/s597_narrate2/critic_brief_a.md, bar 7, up to 2 rounds;
check each claim on the frames.

## OWNED FILES
proto/twohands/narrate4.js, fight4.html (narration hooks + banner placement), fight4_hud.js (items 1, 5), fx.js (`ghost`
only), version.js, docs/NARRATE3_RESULT.md, ops/previews/s597_narrate3/. Not site/*, core/*.mjs, the .exe.
Commit by pathspec (git commit -- <files>); other workers commit in this checkout.

## Prior research
docs/NARRATE1_RESULT.md, docs/NARRATE2_RESULT.md.

## What would a human do?
A broadcast replay names every action of the exchange, says who owns each big moment, and holds the result long enough to read.

## Prefab check
None new.

## Feedback loops
None: the narrator reads the bout.

## Acceptance
Critic OVERALL 7+ (same brief_a), 0 repeats per round, 0 console errors over 10 page bouts, narrate4_check PASS, version line.
