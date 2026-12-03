# NATURAL - the fight pictures move like boxers: scope (S596)

Owner S596, 3 Dec evening: "make the animations more natural" (after "are the animations i recently purchased blendered and refined in
cascadeur ?" - they are not).

## Finding that sets the METHOD (CLAUDE.md rule 8)
EXCHFLOW1 + EXCHFLOW2 (5 critic rounds, the same fresh-critic brief): the film stays at 3/10 overall. Reordering, cutting and chaining
the pictures moved flow 2 -> 3 and stopped there. What the critics see is IN THE PICTURES:
- gloves stop on the guard or short of the face, body jabs travel at head height (contact);
- a -17 crit hook gets the same small lean as a jab (one reaction take per punch family);
- the uppercut reaction snaps ~99 px in one frame; answer takes end with the rear foot ~8 cm out of the guard; at Close the pack's
  defences lean into the punch (ANIMOANS1 / ANIMOCLOSE1);
- block low barely lowers the elbows (Rear_Elbow_Block is baked at amount 0.5, because the full take drops the head);
- at Close the waiting men barely move between exchanges (THINKLIFE: idle 5, feet 3-5).
THINKLIFE3's METHOD line already says the waiting is fixed in the takes, not the schedule. Same here:
**METHOD: no new ordering / cut / timer layer in Fight4Ring / Fight4Show / Fight4Life for naturalness. The fixes go into the takes and
the renders.** The bought Animo takes go through Cascadeur Indie (paid: FBX export works) before they are baked.

## Order (one worker renders the fight pictures at a time)
0. S597 SHARPMEN1 ships the 1024 px men first: every render below is done at that size, never twice.
1. CASCREFINE1 (ops/research/TASK_CASCREFINE1.md): the bought takes cleaned in Cascadeur - the uppercut snap in-betweened, the feet
   planted back into the guard, a Close version of the defences that does not lean in, a full-strength block low that keeps the head
   up. Bar: no jump over 50 px inside a run; the last frame within 3 px of the guard.
2. NATURAL1 - CONTACT RENDERS: each landed run re-rendered with the glove solved to the target (head or body point of the other man at
   the contact frame, IK on the punching arm in the render tool, not in the game); body punches at body height. Bar: a contact check
   (glove to target under N px on every landed run, the heads check's tool extended) + a frame critic "contact" 6+.
3. NATURAL2 - REACTIONS BY DAMAGE: three reaction strengths per family (light / heavy / crit), from the pack's hit takes at 1x / 1.6x /
   2.2x (FILMANIM1 already rendered 2x) or a stronger take; the screen picks by damage (one lookup, not a new layer). Bar: critic
   "reactions" 6+; a crit visibly bigger than a jab on the side film.
4. THINKLIFE6 - the Close idle: re-authored loop takes at Close (weight shift, rhythm the camera sees at 4 fps), per THINKLIFE3's
   METHOD. Bar: idle 6+, feet 5+.
5. One film after all four, the same critic brief: flow 5+, overall 5+ (from 3). Then the owner's eye.

The men's size on screen (Q-S294-373 / SHARPMEN1) is S597's lane and comes first (0).

## Feedback loops
Bigger reactions -> longer runs -> bigger cut jumps: cap = the 50 px bar on every cut. Contact solved in the render -> the arm reaches
further -> heads overlap: cap = the heads check offenders=0. Each step one trial take first.
