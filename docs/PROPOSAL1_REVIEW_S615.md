# PROPOSAL1 - the owner's "Punchers_Chance_Improvement_Proposal.xlsx" (11 Dec 2026, S615): Claude's read

His message: "analyze this and give me your opinion The 25 cards in my proposal are new design concepts, not verified edits to
all existing card records." Three sheets: Audit and Priorities (12 rows), Rulebook Revision (20 sections), Card Design
Proposals (26 cards). Nothing here is measured or built. Checked against docs/allcards/ours.json (LIVE 1.9, 75 cards),
docs/allcards/rulebooks/ours.md, proto/mmaduel/engine/rules.mjs and judges.mjs, docs/RULEIDEAS1_OWNER_LIST.md.

## The audit and the rulebook draft
It audits the rulebook PAGE, not the game: most "unclear" points are settled in the code and only missing from the page.
- Fatigue at 0 breath: once a turn, at the end of the turn (rules.mjs:134) - as the draft recommends.
- Judges: a full formula exists (judges.mjs: damage, knockdowns, takedowns, position advances, submission progress, control
  capped at 2; three judges with their own weights; a 10-8 needs the gap AND a knockdown or 2 submission steps).
- LIVE v TEST: already kept apart (TEST 2.1 is on the rules row, live only on his yes).
Take: the 20 sections as the template of our rulebook tab, each "define X" answered from the code (rulebook_ours.py).
Not taken as written (they change the game, they do not clarify it):
- "An off-range strike only if the card says so": ours is one rule for every strike (+1 breath, -2 to hit) and it eases range lock.
- "No judge preferences in the core mode": three judges with their own weights are in the game, and judges with taste are
  in the approved living-world scope (S425).

## The 26 cards
Three things about the set:
1. ANSWERS COST POINTS AND BREATH in it (1/1, 1/2). Ours are free and played on his turn, one a turn. That is a rule change
   hidden in a card list: defence would be paid from the same 3 points as attack.
2. THE NUMBERS ARE ON ANOTHER SCALE: its strikes do 1-3, ours 2-6 on a head of 12. Double Jab (2 points, 2 breath, 1 + 1)
   loses to two Jabs (same cost, 2 + 2). Overhand (3 for 3 breath, SLOW) is a worse Cross (3 for 2) and cannot knock down (5+).
3. 17 OF THE 26 ARE CARDS WE HAVE, most re-statted weaker.

| Card | Ours already | Verdict |
|---|---|---|
| Slip Counter | Slip | as a rider on Slip: a clean stop gives the next strike +1 (no new card) |
| Check Hook | - | MEASURE: an answer that only works on a man stepping in |
| Sprawl and Spin | Sprawl | as a rider on Sprawl: a clean stop moves you to CLOSE |
| Body Jab | Body Jab (2 body) | ours is stronger; the "next body strike -1 breath" line is a rider to weigh with his idea 10 |
| Double Jab | - | MEASURE at our numbers (2 + 2): two hits against one answer makes "answer or take it" a real choice |
| Low Kick | Low Kick (3 legs) | no: a second chop track beside the Kickboxer's signature and Chop Down |
| Teep | Teep (2 body) | the push is his idea 10, already next in the order |
| Overhand | - | no as written (see 2); a real overhand needs 5+ on a crit and a price on a miss |
| Angle Step | - | MEASURE: his parked Pivot / Angle off card (PIVOT1) in a simpler form |
| Cut the Cage | Cage Cut (1/1) | have it |
| Breathe and Reset | Recover Breath | have it (same numbers) |
| Read the Shoulder | - | no: the ? already shows STRIKE or GRAPPLE for free |
| Second Look | Study Him (free) | no: a worse Study Him |
| Recall | Second Wind | have it |
| Tempo Shift | - | only with his sequencer idea (12): both need the same strip rule (a 4th card on 3 places) |
| Perfect Window | Perfect Window | have it (identical) |
| Pressure Wave | Pressure Wave | have it; its "this turn" condition is what his kept counters (idea 9) fix - RULEIDEAS1 measures it |
| Chain Lock | Chain Lock | have it (identical) |
| Ride Clock | Ride Clock (other effect) | no: the Wrestler's Control signature already pays for staying on top |
| Scramble | Technical Stand-Up | the fallback (a failed stand-up takes 1 submission step off) is a fair rider |
| Guard Pull | Pull Guard | have it |
| Switch Stance | Switch Stance | have it; the +1 line is a small buff to weigh |
| Momentum Surge | Pressure Burst / Chain Drive | have both at 1 Momentum |
| Counter Study | - | his "Seen it" (idea 4) in card form - RULEIDEAS1 measures the rule |
| Last-Ditch Clinch | - | no for now: the clinch is off (cards only, tool first - Q-S294-465) |
| Feint to Level Change | - | MEASURE: we have one feint; a feint that sets up the takedown is the Wrestler's missing mix-up |

Worth a probe, one at a time on the ten gates, at our numbers, after RULEIDEAS1: Check Hook, Double Jab, Angle Step, Feint to
Level Change, the three riders on answers we have (Slip, Sprawl, Technical Stand-Up).

HIS ANSWER (11 Dec, asked "Do I queue those four cards and three answer additions for measuring after RULEIDEAS1 lands?"):
**"yes queue them after ruleideas1"** -> ops/research/TASK_PROPCARDS1.md. The rulebook half: ops/research/TASK_RULEBOOK2.md.
