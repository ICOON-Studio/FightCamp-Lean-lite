# SETUP1 - the mark on paper for MMA (kicks, clinch, ground) and how it fits GRAPPLEMAP2's position map (S596)

No code: fight4m_rules.mjs / fight4m_data.mjs belong to FIGHT4MMA4 now. The same rule as boxing: a LIGHT attack that the
defender answers with his defence marks WHERE HIS DEFENCE WENT; for markN (2) exchanges the setter's medium / heavy attack
into the other side gets +15 (crit for strikes, success for grapples) and the answer that covers that side is 15 worse;
throwing into the hole cashes it; one mark a man; a reset clears it.

| Phase | Setup move (light) | The defender's answer that marks him | Mark (icon) | Payoff (medium / heavy, cashes it) | Payoff bonus | The answer at -15 | The defender's clear (costs) |
|---|---|---|---|---|---|---|---|
| Standing, kicks | Low Kick | Block low / Check (mergeCheck) | LOW (leg up, hands drop) | Head Kick, Overhand, Cross | +15 crit | Block high | Step back (1), Clinch (2) |
| Standing, kicks | Teep | Block low / catch | LOW (weight back) | Low Kick (his weight sits on the leg) | +15 crit | Block low | Step back |
| Standing, punches | Jab | Block high | HIGH | Takedown (shot), Body Kick, Left Body Hook | shot +15 success; strikes +15 crit | Sprawl / Block low | Step back, Clinch |
| Standing, takedown threat | Takedown feint / a light level change (a feint-weight shot card, or the Shot that was Sprawled) | Sprawl | LOW (hips down, hands low) | Head Kick, Overhand, Knee to the head | +15 crit | Block high | Step back |
| Clinch | Pummel | Pummel back / Frame Off | FRAMED (arms busy inside) | Knee (body), Trip | knee +15 crit, trip +15 success | Frame Off / Pummel | Break (Frame Off held) |
| Clinch | Tie Up (head) | Posture / Frame | POSTURE (weight back) | Trip, Body Lock | +15 success | Frame Off | Break |
| Ground, top | Ground Punch (light) | Block high (from guard) | HIGH | Pass, Arm Lock | +15 success | Frame | Get Up / Reverse (stamina) |
| Ground, top | Pass attempt (stuffed) | Frame | FRAMED | Ground Punch, Arm Lock (arm extended to frame) | +15 crit / success | Block high | Get Up |
| Ground, bottom | Triangle attempt | Posture up | POSTURE | Reverse (sweep), Arm Lock from guard | +15 success | Posture (the same defence fails twice) | Pass out of guard |
| Ground, bottom | Punch from Below | Block high | HIGH | Get Up / Reverse | +15 success | Frame | Pass |

Rules that carry over unchanged: a payoff never sets a mark (light sets, medium/heavy cashes); one mark on a man; it is
gone after 2 exchanges, on cashing, on a reset, at the bell and on a POSITION CHANGE (a takedown, a sweep, a pass, a stand-up:
his body is somewhere new).

## How it fits GRAPPLEMAP2's map of positions
GRAPPLEMAP2 makes the hand on the ground and in the clinch the set of EDGES out of the position you stand on; the man
underneath holds the answering edges. The mark is the glue between two edges OF THE SAME NODE: each answering edge
(escape, frame, posture, sprawl) is tagged with the side it commits to (arms, hips, posture, legs), and each attacking
edge with the side it attacks. A light edge answered marks the side the answer committed; for 2 exchanges the edges out of
that node attacking the OTHER side get +15. That is exactly a BJJ attack pair (arm then neck): the map gives the pairs for
free - in every node, group the attacking edges by the answer they beat; a node whose edges all beat the same answer has
no pair and is the dead node GRAPPLEMAP2's bar already forbids. When a transition moves them to a new node, the mark goes
(position change), so a chain is: light edge -> answered -> mark -> heavy edge into the hole -> new node -> new light edge.
Ask of GRAPPLEMAP2: tag each cut-graph edge with "commits" (for answers) and "attacks" (for attacks), one of four sides
(high / low / inside / posture), and report how many nodes have edges on two sides for each man.
