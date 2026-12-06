# RINGCLICK1 - the click-the-men fight page, playable, on the ring rules that passed (S603)

Kind: build (a web TEST page; the live fight4 page and its rules untouched). Model: claude-opus-5-5.
Discipline: boxing (card fight on the ring engine). Branch `ringclick1` off main.

## His idea and picks (read ops/research/RINGCLICK_SCOPE_S601.md whole - his interview answers are the spec)
"click on opponents head and add a punch to the strip (select a recommended one automatically with the player being able to
change it with other available) and another click add automatically another punch that wires better with the first one ...
then he clicks guard high and move back and plays the turn." His picks: the suggested punch = most likely to land; change it by
clicking the strip slot (a row of the other punches with their numbers); the hand HIDDEN behind a small icon that opens it
(Q-409 "Hidden, icon opens"); targets head and body; defence = click your own man (head = high guard, body = low guard, the
floor behind = step back; slip, roll, clinch as buttons); numbers update live as you plan a step; web page first.
The drawn screen he picked: docs/mockups/s602_clickflow/clickflow_A_hand_hidden.png (+ .html): the strip with live odds, the
punch picker panel, the TIME bar, the ring map with distance, three camera buttons, PLAY TURN.

## The rules it plays on (merged 6 Dec: docs/RING2D2_RESULT.md - read it)
proto/twohands/core/ring2d_rules.mjs + ring2d_geom.mjs + ring2d_bots.mjs in the SLOTS+ANGLE mode with John's numbers and both
fixes (the slotsAfj arm: nums 'john', the spot tax 0, the back price 0.4) - the only arm where all three styles pass pooled,
no fixed plan wins, the thinking premium holds. Its open fault (early endings 25-37% v fight4's 52%) is NOT this task: say on
the page's help line that the ring fights go the distance more often.

## The task
1. proto/twohands/ringclick.html (+ ringclick_ui.js, under 500 lines each): the 2D ring picture (reuse the fight4 picture art
   and fight4_hud.js helpers where they fit; the men placed by the engine's positions), the ring map, the strip of up to the
   mode's slots, the TIME bar, PLAY TURN.
2. Clicks: his head / body = add the punch most likely to land from here to the next slot (a second click adds the punch that
   follows best - the engine's own odds); a slot click opens the picker (the other punches that reach, % and damage, why);
   the floor = a step (side steps too) with every slot's numbers updating live; your own man = guard high / low / step back;
   buttons Slip, Roll, Clinch. The hand behind an icon (opens the full hand).
3. His turn: what he shows, the same way fight4 shows it today (the ? strip is a separate test page - do not mix them).
4. A full bout against the house bot plays to its end; the result screen; the version tag (version.js) and a changelog line.
5. A headless check (tools/ringclick_check.mjs): a scripted bout through the page's own functions reaches the end with no
   error, every click path used once; the page loads with no console error (open it in the built-in browser pane or Playwright).

## OWNED FILES
proto/twohands/ringclick.html, proto/twohands/ringclick_ui.js, proto/twohands/tools/ringclick_check.mjs, proto/twohands/version.js
(one line), docs/RINGCLICK1_RESULT.md, docs/ringclick1/**. NOT: core/fight4_*, fight4.html, ring2d rules (read only).

## Test command
`node proto/twohands/tools/ringclick_check.mjs` and `node proto/twohands/tools/ring2d_test.mjs` (unchanged, still PASS).

## Contract
- OWNS: proto/twohands/ringclick.html, proto/twohands/ringclick_ui.js, proto/twohands/tools/ringclick_check.mjs, docs/RINGCLICK1_RESULT.md, docs/ringclick1/**
- RED_TEST: tools/ringclick_check.mjs fails on main (no page)
- REGRESSION: `node proto/twohands/tools/ring2d_test.mjs` stays RING2D1_TEST PASS
- VISUAL: screenshots of the page at 1920x1080 (your lead with 3 slots planned, the picker open, his lead, the result), opened by you

## Prior research
RINGCLICK_SCOPE_S601.md, RING2D1 / RING2D2 results, the CLICKMOCK1 mock-ups, memory feedback_reactions_and_odds_s586 (RPG numbers
on every option), feedback_nothing_near_fighters_s562 (no text on or near the men: the picker sits in a panel, the click marks
are small and leave), feedback_tooltips_designed_s596 (our own hover panel), feedback_say_what_a_resource_does_s585.
## What would a human do?
Lay the mock-up beside the page and wire one click at a time, playing a round after each.
## Prefab check
The engine, the bots, the fight4 picture art and HUD helpers exist; no prefab for the click flow.

## Feedback loops
None in the rules (they are the merged ring engine, read only). The page's suggestion (most likely to land) feeds the player's
choice: say on the slot that it is a suggestion and show the alternatives' numbers so it never decides for him.

## Acceptance
The page plays a full bout, every click path works, the screenshots match the mock-up's layout with no text near the men, the
checks pass; committed by pathspec and pushed on branch ringclick1, NOT merged. End with RINGCLICK1 DONE or RINGCLICK1 FAILED: <reason>.
