# HITFX2 (S623, 13 Dec 2026) - nothing in the fight changes without being seen
Seat: Claude. Model: the strongest free (vision needed). Page first (worktree test38, never the folder he plays), then the game.
Discipline: every effect is watched in a film at normal speed before it is called good; one filmer at a time.

## The ask (owner, after losing to a Lock he never saw)
"everything that changes need some visual special effect to make the player aware i didnt eveen notice the lock on me use motion effects to link
events in the fight"

## The rule
1. EVERY CHANGE HAS AN EFFECT: each event of the fight's log that changes a number, a status, a place or whose turn it is moves something the eye
   catches. A check lists the engine's event kinds and fails when one has no effect and no reason (the way check_status.mjs does for statuses).
2. THE EFFECT LINKS CAUSE AND RESULT: it starts where it happened (the glove, the choke, the card) and travels to what it changed (the health bar,
   the breath, the Lock, the status). The eye is led from one to the other; nothing just appears.
3. DANGER GROWS: the same event is louder the closer it is to ending the fight. A Lock at 1 of 6 is small; at 5 of 6 nobody can miss it.

## His rulings that bind it
No glow (S597). Effects and icons, never sentences (S593). No AI art, drawn by us in code (S607, S623). The men stay clear: nothing covers them for longer
than a beat. The camera does NOT shake on ordinary hits (his verdict on the .exe, TASK_EXEMOTION1). Damage red, breath green.

## First table (complete it from the engine's events before building)
| Event | Starts at | Travels to | What is seen |
|---|---|---|---|
| a hold tightens the Lock | his arms on you | the Lock, shown large on the men at that moment | a chain link closes per step, the count lands with a thud; from 4 the bar stays large and pulses; at 5 the screen's edges close in |
| pulling free, the Lock slipping | the Lock | the man who got free | the link breaks and falls away |
| a hit | the glove or foot | the health bar | impact mark, the number flies to the bar, a white piece of the bar drops off |
| a crit, a knockdown | the same | the same, then the head meter | bigger mark, a moment of slow motion |
| breath spent or gained | the card or the man | the breath blocks | blocks fly out of or into the bar, one by one |
| breath at 0 | the breath bar | the choices | the bar empties and cracks, his turn's frame turns red |
| a status starts or ends | the body part | its icon on the plate | the icon flies from the part to the plate, the holo's part flashes |
| a card played, answered, stopped | the hand | the target | the card flies; a stopped one breaks on the answer card |
| takedown, pass, stand up | the men | the place row | the place marker slides to the new place |
| walk through it, fired up | the hit | the hand | the next attack's card catches the charge |
| the turn passes, the bell | the centre | the side whose turn it is | one sweep across, not a word |

## Prior research
proto/mmaduel/web/hitfx.mjs, fx.mjs, cardfx.mjs, show.mjs and img/fx (ours, S607): the old page had impact sprites, sweat, the white frame, cards that fly and
lunge, the finishes. docs/deckref/ (how the studied games show a change). Memory: feedback_effects_not_text_s593, feedback_animated_meters.

## What would a human do?
Play one bout with the sound off and the words covered: can you say what just happened and what is about to kill you? If not, that event is not done.

## Prefab check
Our own fx modules above first; nothing bought, nothing generated.

## Feedback loops
None in the rules. In time: effects play beside the action, not after it, or every turn gets longer: tools/fight2/pace.mjs before and after, the mean
wait may not rise by more than 0.2 s (2.1 s today).

## Contract
OWNS: proto/mmaduel/fight2/web/fx2.mjs, proto/mmaduel/fight2/web/fx2.css, proto/mmaduel/fight2/engine/check_events.mjs
RED_TEST: node proto/mmaduel/fight2/engine/check_events.mjs (red first: most events have no effect today)
REGRESSION: node tools/fight2/layout_check.mjs
VISUAL: a film of one bout v BJJ with the Lock going 0 to 6, words covered; he closes it by playing

## VISUAL GATE
Red on today's page first: film his lost bout's moment, the Lock going from 4 to 6, and show that nothing draws the eye to it.
