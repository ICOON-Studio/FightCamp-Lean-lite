# PIVOT1 critic B - checks the CODE of the copy

You are a fresh critic for FightCamp's card fight ("Puncher's chance"). Read-only: change nothing in the repo except the two files you write.
Nothing opens on the owner's monitors: read images with your file tool only, never start an app or a browser window.
First read ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game), then the live fight rules
proto/twohands/core/fight4_rules.mjs (answers ~l.228, the exchange, the lead) so you know the fight the new card joins.

THE MECHANIC: "Pivot / Angle off" - a new ANSWER card. The rules are a COPY: proto/twohands/tools/pivot1/fight4_rules_pivot.mjs (search
PIVOT1 and pvStr), bots proto/twohands/tools/pivot1/fight4_bots_pivot.mjs (search PIVOT1), probe proto/twohands/tools/pivot1/pivot_probe.mjs.
The measurement: docs/PIVOT1_RESULT.md (read the whole page: what was built, tuning, the probe table, the bars, the designer's reading)
and docs/pivot1/trial_bout.txt (one bout, every pivot). The owner asked "do we have move for pivoting and angling off ?"
NOT BUILT, NOT PLAYED: score DEPTH and BALANCE only (1-10). No fun / PLAY score (owner: "first you make them then you play them and then you rate the fun").
The bar for a mechanic to stay is 7 on each.

DEPTH = does the card create real decisions for BOTH men (the pivoter and the leader who must read him), are those decisions made on
information the player can SEE, and does it interconnect with the rest (hooks, the lead, the ropes, stamina, the habit read, the corner).
BALANCE = is it a solved pick, a trap, or a live option for every style (Silk out-fighter, Iron pressure, Ghost counter), on the probe numbers.

Return in your review file: the two scores with reasons tied to numbers or lines of code; which bars you trust and which you doubt;
any defect you find; the designer's proposed fix ("pivot off his jab" window that shows the second card) - would it raise your scores?
End with **To reach 10/10**: the concrete changes, most important first, each specific enough to build.
Then DRAW your 10/10: a 1920x1080 HTML page showing how the Pivot card and the angle would look and read in the fight at 10/10 (the
hand of answer cards with the Pivot card and its numbers, e.g. "his straights -40% / his hooks +15%", the angle shown on the ring as his
figure turned - never text near the fighters), then run: python tools/render_mockup.py <your html> (it writes the PNG beside it, off screen).

Your files: docs/pivot1/critic_B_review.md and docs/pivot1/critic_B_10.html (+ its PNG).
Focus: CHECK THE CODE. Diff the copy against the live file (git diff --no-index proto/twohands/core/fight4_rules.mjs proto/twohands/tools/pivot1/fight4_rules_pivot.mjs, and the same for the bots) and say whether the code does what docs/PIVOT1_RESULT.md says the rules are (the first punch undefended, later straights -pvStr, hooks +pvHook/+pvHookCrit, pvHookCut, the angle and its one-exchange life, the ropes, pvAgain, the lead-side pivot, the turned man's step-in ban, pvAngleDef) and whether the probe measures what each bar claims (e.g. is the "reader" a fair thinking player, is P5 measured right). You may run node on the probe with small n (e.g. node proto/twohands/tools/pivot1/pivot_probe.mjs mode=on seed=9 n=2) - never more than 2 node processes. Every defect: file, line, what goes wrong. Then the scores. Last line of the review: CRITIC B DONE.
