# HUDFX1 - study + three whole-screen mock-ups for a slick fight HUD and real hit effects (S596, HUDFX_SCOPE P1)

Kind: design (study + mock-ups + critics; no game code). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe).
Read first: ops/research/WORKER_S566.md, ops/research/HUDFX_SCOPE_S596.md WHOLE (the METHOD and the 9 faults), the owner's
screenshots ops/research/hudfx1/ (copied there by the main session), ops/previews/s595_fx2/fx2_sheet.png (today's moments),
ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md (critics know the whole game), ops/research/CARDART3_RESULT.md (look B, his card
pick, must fit), memory: no text near the fighters, every value a word and a number, details in the hover, effects not text.

## Why
Owner S596: "your visual effects are not so good , what are we missing ?"; "i dont like this" (the after-exchange screen);
"the hud needs to be slicker".

## Hard requirements for ALL three directions (the owner, 3 Dec)
- "the fight should be bigger, the hud uses a lot of unecessary space, those bars can be reformed to a small metter with just the
  numbers": the ring takes most of the screen (say its share of 1920x1080; today ~45%); the HEAD / BODY / STAMINA / GUARD bars
  become small meters with the numbers (and Q-S294-367: "remove the bars and put the holo fighter and link the numbers to head
  and body" - the holo body with HEAD / BODY numbers on it is the meter). Chips only when they matter now; panels slim.
- Nothing on or near the fighters; hand cards readable at hand size; nothing cut at 1080 or his 1920x945 window.

## Do
1. STUDY (ops/research/HUDFX_STUDY_S596.md): watch gameplay of Street Fighter 6, Tekken 8, Undisputed, Punch Club 2, Slay the
   Spire, Monster Train, Marvel Snap, Hearthstone, Hades (the eyes / watch-video skills; public videos; frames to
   ops/previews/s596_hudfx/ref/, never into the game). Measure in our words: hit-stop ms by hit weight, spark size against the
   head, the health bar's damage chunk (colour, how long before it drains), card hand-to-slot ms, how a crit differs from a
   hit, how many words are on screen in a fight, how each keeps text off the fighters. A table per game + what we take.
2. THREE MOCK-UPS, each a different art direction (e.g. broadcast boxing TV, premium card game, bold arcade), each three
   frames at 1920x1080: (a) his lead with the hand, (b) right after an exchange (replaces the empty CONTINUE screen: the
   exchange he just watched shown big and readable, the next action obvious, no void), (c) a crit landing (hit layer at the
   contact point, bars reacting, NO word over the fighters). Our real stills from ops/previews/s596_fight4* as the ring and
   look-B card art; HTML + render with tools/render_mockup.py. Keep every function of today's screen (list them; nothing lost).
   Also a one-page motion note per direction (what moves, how long, in ms).
3. Two FRESH critics (console workers or seats; CRITIC_PACK first): score each direction on readability, hierarchy, polish
   (no fun score: unbuilt), list what takes it to 10/10, and draw their 10/10 (1920x1080, rendered).
4. A side-by-side sheet of the three directions (a) (b) (c) for the board.

## Feedback loops
None (design only).

## Not allowed
No game code. No asset copied from a reference game (frames stay in ops/previews as notes). No purchase. No questions (the
main session asks the owner to pick).

## Contract
- OWNS: ops/research/HUDFX_STUDY_S596.md, ops/research/hudfx1/, ops/previews/s596_hudfx/, docs/HUDFX1_RESULT.md
- RED_TEST: - (design)

## Prior research
M28_VFX_AND_PRESENTATION.md ("most effects should be nothing - jabs get air"), S139 impact VFX, research/topics/hit_reactions.md,
FX1/FX2 (S593/S595), CARDART_STUDY_S596.md.

## What would a human do?
An art director pulls reference, pins frames on a wall, paints three directions of the key screens, and the lead picks one.

## Prefab check
Godot GPUParticles2D, 2D HDR glow, CanvasItemMaterial add blend; free VFX flipbook packs (name the licence) for P3.

## End
docs/HUDFX1_RESULT.md (study summary, the three directions, critic scores + 10/10 lists, sheet path). Last line `HUDFX1 DONE`.
Commit by pathspec (not ops/previews), push, stop.
