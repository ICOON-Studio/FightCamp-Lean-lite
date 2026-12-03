# HUDC2 - the .exe fight screen, look C round 2: the gaps HUDC1 left + the fresh critic's list (S597)

Kind: build (screen). Model: claude-opus-5-5. Discipline: boxing (fight4).
FIGHTNET2 committed 57f04d629 - start now. CARDFACE2 runs beside you on the CARDS only (Fight4CardArt.gd, its new
Fight4CardFace.gd, the font tokens in Fight4Kit.gd): do not edit those; take its font from Kit when it lands; re-take stills
after pulling its commits so the sheets show the current cards.
His pick: board Q-S294-373 "C bold arcade"; S597 "i wan tthe best hud version we have". HUDC1 phase 2 (b72d8e6ed) built
look C in the .exe; docs/HUDC1_RESULT.md "Still differs" lists what it did not reach, and a fresh critic scored it
(docs/hudc1/exe_critic1_review.md - its "list to 10/10" is your list, in its order, AFTER the items below).
Read first: ops/research/WORKER_S566.md, this brief, docs/HUDC1_RESULT.md, docs/hudc1/exe_critic1_review.md,
the C mocks ops/previews/s596_hudfx/mock/C_arcade_*.png, docs/hudc1/exe_compare_*.webp, docs/NARRATE2_RESULT.md (the web
narrator's wording rules, so the .exe says the same words).

## Do (most important first)
0. HIS MARKS FIRST - critic 1 (match 7, readability 7) found mark 02 NOT answered and 01 / 06 only partly:
   - 01 / 02: the HEAD / BODY numbers now sit ON the holo figure (the number covers the face). Move both badges BESIDE the
     figure on the plate side, level with head / chest; nothing over the figure but the hurt part's glow (critic item 1).
   - 06: the lead punch-thrust lands in empty air behind the other man and its rays reach the crowd. Land the shock ring AT
     the other man's head edge, a fist glow ~90 px with a trail <= 300 px that travels in the gap above / between the men
     so it is seen, 6-8 short speed lines, no long rays (critic item 2). The S596 owner rule wins over the critic's "draw it
     in front": effects stay BEHIND the men - choose the path so the fist is visible without crossing a man.
0a. HIS TWO NOTES OF 3 Dec ~18:00 (the web page is fixed in 2f7dd56a6 - match it in the .exe):
   - "they are not alligned properly with the ring they seem to step outside": the men x1.51 with the ring picture unscaled
     put their feet on the canvas' back edge, giants beside the ropes. Web now: men x2.3 of the 410 box (was 2.576, -11%),
     feet at stage y 785, the canvas floor visible behind them. In the .exe set Kit.RING_SCALE / RING_Y the same way (feet
     on the canvas well in front of its back edge, ~y 785), check every still (lead, exchange, knockdown, corner, 945).
   - Step in / Step back "not displayed well for the player to notice it": web now has two real green slanted buttons
     (arrow icon, "STEP IN" 20 px bold italic, "to Close · 1 stamina" small, a grey off state). Same in the .exe.
1. After an exchange: the BIG slanted replay words on the ring as in mock b ("2 HITS -19 HEAD", "HE MISSED A HEAVY PUNCH"),
   on the side of the man who threw (his S597 mark on the web narrator: "appear on either side depending on the action"),
   never over a fighter's head or body (S562), effects behind the men (S596).
2. The lead ribbon says what comes next in plain words: "NEXT: YOU ATTACK" / "NEXT: IRON ATTACKS" (NARRATE2 item 3).
3. The critic's list to 10/10, item by item, until MATCH 8+ on a fresh critic with the same brief
   (ops/previews/s597_hudc1/exe/critic1_brief.md, a NEW review file critic2); up to 2 rounds.
4. Stills on the hidden desktop via tools/fight4_still.gd (1920x1080 and his 945 window), the parse gate,
   tests/fight4_screen_test.gd green (BOUNDS: nothing cut by the screen edge), then tell the main session to export.

FONTS: CARDFACE2 picks the one game display family (his -08 mark 4 "better fonts please and headers", -10 marks 3-4);
use that family for the italic arcade type (critic item 3) - check docs/CARDFACE2_RESULT.md first.

## OWNED FILES
scripts/ui/fight4/* layout and Kit tokens (Fight4LookC, Fight4Hud, Fight4Fx/FxLooks, Fight4Tiles, Fight4Panels as needed),
tests/fight4_screen_test.gd, tools/fight4_still.gd (shots only), docs/HUDC2_RESULT.md, ops/previews/s597_hudc2/.
Also proto/twohands/fx.js (the web's `chev` look = the same punch-thrust since bc1e4126a, same flaw): port your final
lead effect there too so web and .exe match (a stills check in fx_demo.html and fight4.html).
Not yours: scripts/rules/fight4 (no rules change), Fight4Watch.gd (FIGHTNET2), the web page (proto/).
Godot only through `python ops/Tools/godot_slot.py run --who hudc2 -- <cmd>` (never with `timeout`). Commit by pathspec.

## Prior research
docs/HUDC1_RESULT.md, docs/HUDFX1_RESULT.md, ops/research/hudfx1/MOTION_C_arcade.md, docs/NARRATE2_RESULT.md.

## What would a human do?
Lay the build's still over the approved mock frame by frame and close each difference, biggest first.

## Prefab check
Our own art and mocks only.

## Feedback loops
None: layout only.

## Acceptance
Stills beside mocks a/b/c, fresh critic MATCH 8+, fight4_screen_test green, every one of his four holo/lead marks still
answered (01, 02, 03, 06).
