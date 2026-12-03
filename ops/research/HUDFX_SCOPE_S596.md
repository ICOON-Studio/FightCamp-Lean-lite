# HUDFX SCOPE (S596) - the fight screen's HUD and effects: one art direction, not more patches

## METHOD (owner S596, three asks in a row on the .exe fight)
"your visual effects are not so good , what are we missing ?"; then on the after-exchange screen "i dont like this"; then
"the hud needs to be slicker". That is the METHOD being wrong, not one defect: the screen was assembled panel by panel
(GODOTFIGHT1-5, FX1/FX2, and the queued TIPS1 / HOLOHUD1 / CARDFRAME1 / FIGHTLOG1 each restyle a piece). Until the mock-up
below is approved, no session adds another visual layer to scripts/ui/fight4 - functional fixes only (rules, readouts, tests).

## What is wrong (Claude, from his two screenshots and the FX2 sheet, ops/previews/s595_fx2/fx2_sheet.png)
HUD
1. No hierarchy: every element is the same dark rounded box with a thin outline - bars, chips, beat rows, cards, the range
   switch. Nothing is big because it matters; nothing recedes.
2. Flat: no depth, material or light (no bevel, inner glow, gradient, shadow); the bars are plain fills with "58 / 122" on top.
3. Colour without a system: purple feint, green guard, yellow stamina, red hurt, blue/red corners all at full strength at once.
4. Text everywhere, cut off: the beat strip ends lines in "..." ("rolled 30, ne...", "SPEED 3 - H..."); dice text on the
   main screen.
5. The after-exchange screen (his "i dont like this"): the hand disappears and leaves ~40% of the screen empty navy with a giant
   yellow CONTINUE floating in it; the exchange he just watched is a strip of small rows.
6b. (owner, 3 Dec) "the fight should be bigger, the hud uses a lot of unecessary space, those bars can be reformed to a small
   metter with just the numbers": the ring is ~45% of the screen; the bars, chips and panels take the rest.
EFFECTS
6. An ordinary landed punch gets nothing: no impact at the glove, no hit-stop, no head snap, no ring kick. Only 11 "moments"
   (crit, knockdown, guard broken...) get an effect.
7. The moments are big WORDS over the fighters (CRITICAL star covers both men - against his own rule "nothing near the
   fighters"); the shapes are flat vector polygons and lines - no texture, glow, particles or light.
8. Every moment is its own style (comic star, hazard tape, sci-fi sight, heartbeat line): no one art direction.
9. No camera: no punch-in on a big shot, no slow-motion on a knockdown, no crowd camera flashes.

## What a slick fight / card screen has (to study, frames + numbers, our own words - CLAUDE.md REA rule)
Hit layer on EVERY landed punch, scaled by weight: an impact flash + spark flipbook at the contact point, sweat spray,
hit-stop 50-120 ms, a short ring kick; a crit = the same bigger + a punch-in zoom + slow-mo. Textured additive VFX
(flipbooks, GPUParticles2D, 2D HDR glow), one palette and shape language. HUD that REACTS: health bars with a white damage chunk
that drains, a shake and a number roll; the card flies from the hand to its slot; the opponent's cards flip in; idle elements
breathe. Few words, big icons and numbers; detail on hover. References: Street Fighter 6 / Tekken 8 (hit sparks, hit-stop, the
health bar chunk), Punch Club 2 and Undisputed (boxing HUD), Slay the Spire / Monster Train / Marvel Snap / Hearthstone (card
motion, card-to-board, impact on a played card), Hades (one art direction for every effect).

## The plan (phases; each needs the previous approved)
- P1 HUDFX1 (a worker, next free seat): reference study (frames from trailers / gameplay we can watch, measured: hit-stop ms,
  spark size v body, bar chunk timing, card motion ms) -> THREE whole-screen mock-ups at 1920x1080 (lead, after an exchange, a
  crit landing), each a different art direction, rendered with tools/render_mockup.py; two fresh critics score each and draw
  their 10/10. The owner picks on the board.
- P2 HUDFX2: the HUD rebuilt in the picked direction (one theme: Kit tokens, StyleBox, fonts), the after-exchange screen
  redesigned. TIPS1's hover panel, HOLOHUD1's holo, CARDFRAME1's card look and FIGHTLOG1's panel are built IN this direction
  (their functions stay; their looks come from the mock-up).
- P3 HUDFX3: the hit layer + moments remade (textured, particles, glow, hit-stop, punch-in), words off the fighters.
- CLICKS (FUN_REVIEW_S596: the fun in the reference games died from click count and ceremony): P2 counts the clicks of one
  exchange today (lead and answer) and sets a target the mock-up must meet; no full-screen step that only says CONTINUE.
Functional work that goes on meanwhile: FEINTANY1, GUARD2, the rules, TIPS1 items 7-11 (what a card / chip / slot SAYS).

## Video critic (S596): Gemini 4 Neon watched our .exe film (ops/research/VIDEOCRITIC_FIGHT4_S596.md)
Scores: animation 3, hit feedback 1.5, effects 1, HUD 3, overall 2.5. It confirms faults 1, 4, 5, 6, 6b, 7, 9 above and adds:
the ring is ~40% of the frame and the men's boots touch the HUD's top edge; names twice (score bug + plates); the round box
stacks four facts; BODY numbers white on yellow (contrast); the CRITICAL pick drawer drops 7 cards while the ring goes white;
dead air during "IRON IS CHOOSING"; beats of a counter resolve in under 1 s (it asks 0.45-0.65 s a beat, 0.8-1.0 s on a
stop or finisher). P2 / P3 answer each of these. Its "health bar desync" was FALSE (checked on frames) - check every number it
quotes. Each phase's result runs the same critic on its own film (agy, model gemini-4-neon-high) and answers each note.
