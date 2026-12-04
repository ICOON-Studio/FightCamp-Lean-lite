# CARDFACE5 - cards v4 (S597), result

His marks (4 Dec): "why you dont make our holo smaller ?"; "stop using this annoying glow remove it from everywhere and use better
effect"; "use different colours for damage and stamina"; "remove the word costs ?". Then the CARDFACE4C critic's list, and item 0:
the hand for big decks in the .exe, the same as the web (f4_hand.js).

## Built - both homes
| Item | Web (proto/twohands) | .exe (scripts/ui/fight4) |
|---|---|---|
| Our holo, small, bottom-right (32 x 46 in a 34 x 50 dark seat, SEAT.seat 110,168,34,50 at 150 x 236) | cardface.js figure() / faceRow() | Fight4CardFace.make, Fight4CardSeat.seat |
| Speed = 3 notches on the seat's rim | cardface.js notches() | Fight4CardSeat.notches |
| No glow: hit = 4 white strike lines (dark edge under), on play a 2-frame flash + 4 px shake | cardface.js STRIKE / strikeSvg / jolt, CF_CSS cfjolt / cfflash | Fight4CardSeat.strike, Fight4CardArt.jolt |
| Stamina coin GREEN, damage RED, crit GOLD, labelled DMG 7  x 12 / CRIT 27% | CF_CSS, fight4_hud.js boxes() | Fight4CardArt.card, Fight4CardSeat.stat |
| "costs" gone | fight4.html slots ("1 stamina"), Take it "free" | Fight4Hand (slots, THROW "N stamina", reasons "needs N stamina"), Fight4Answer "free" |
| One line, 18 characters at most (the hover keeps the sentence) | cardface.js shortLine (SHORT table) | Fight4CardSeat.short_line (same table) |
| IN SLOT = a blue coin beside the cost coin, card dimmed 30% (no band across the art) | CF_CSS .num | Fight4CardArt.card (slot_coin) |
| HIT on a dark shadow, no glow | CF_CSS hard text-shadow | Fight4CardSeat.corner_fade (shadow) + outline |
| Defence choices = two full-width halves on their own row | CF_CSS .haspk .pk grid | Fight4CardArt.card (wrapping label in each half) |
| Name whole on 1-2 lines (never "...") | CF_CSS h3 wraps | Fight4CardArt.card Name autowrap |
| Item 0: hand in HEAD / BODY / LEGS (+ CLINCH / GROUND) columns, full 150 x 226 when they fit, else compact 150 x 106 two rows a column (name, HIT, DMG, CRIT), one "N OUT OF RANGE" chip, a fan beyond that, Feint / Guard at the right; header click (or his head / body on his holo) shows one column | f4_hand.js (on main) + zoneKey for MMA grapples, fan row-2 fix | NEW Fight4HandLay.gd; Fight4Bottom.lay_cards routes a hand with zones to it |
| A card you cannot use: a red "CANNOT USE IT: ..." line first in its hover | f4_hand.js (on main) | Fight4Hand._cannot ("does not reach from Mid - it needs Close", "needs 2 stamina, you have 1") |

MMA placement rule (decided): a strike goes to its target column; a grappling card with no target goes to CLINCH when it can start
standing or in the tie-up, otherwise GROUND (HandLay.zone_key = cardface.js / f4_hand.js zoneKey).

## Every glow removed
- scripts/ui/fight4/Fight4CardSeat.gd: flare() (additive radial texture on the hit) deleted -> strike(); medallion() (gold ring) -> seat().
- scripts/ui/fight4/Fight4CardArt.gd: card() Seat.flare call -> Seat.strike; slot() Seat.flare call -> Seat.strike.
- scripts/ui/fight4/Fight4CardFace.gd: the soft wide under-strokes of the figure gone (one crisp stroke each).
- proto/twohands/cardface.js: the SVG glow filter, the .cfflare radial, the picked card's box-shadow glow, the HIT text glow.
- The paintings carry no painted glow (CARDFACE4 changed no art file): nothing to repaint.
- Left for HUDC5 (screen, not cards): the THROW button's box-shadow, the screen holo's own filter.

## Checks
- tests/fight4_cardface_test.gd: CARDFACE figures=23 failures=0; CARDFACE4_SEAT cards=440 failures=0 (seat never on the painted men,
  strike on the painting's hit spot, no additive node, slot coin, line <= 18, choice halves never overlap); CARDFACE5_HAND hands=6
  failures=0 (boxing mini: HEAD 5 BODY 2 + 4 out of range; kickboxing mini: HEAD 6 BODY 3 LEGS 1 + 4; MMA dummy fan: HEAD / BODY /
  LEGS / CLINCH / GROUND + 5; one column lit: full size). Both homes' MARKS and SEAT rect compared.
- tests/fight4_screen_test.gd: FIGHT4_SCREEN failures=0 (the card line first poked 1 px past 1080: fixed).
- Web hand (ops/previews/s597_cardface5/hand_check.py, 1920 and 1366): CARDFACE5_HAND ok - boxing 9 (head 5, body 2, 4 out),
  kickboxing 10 (head 4, body 3, legs 1, 4 out), MMA 29 fanned (head 8, body 4, legs 1, clinch 6, ground 8, 7 out); cut 0, glow 0.
- Web fight page (play_shot.py, 1920 x 1080 and 1920 x 945): cut 0, errors 0; the one shadow flagged is the slot coin's dark
  drop shadow (black, 3 px) - a shadow, not a glow.

## Pictures
docs/cardface5/sheet.webp (before / after: every card, 2x, the fight at 1920 and in his 945 window, web and .exe, the big hands),
docs/cardface5/exe/*.webp, docs/cardface5/web_fight_*.webp. Still tool: tools/cardface5_still.gd (hidden desktop).

## For the main session
- Export the .exe (sh tools/export.sh) - the cards and the hand changed.
- Fresh critic (docs/cardface5/critic_brief.md, bar 7, no fun score): one console worker, e.g.
  "Read docs/cardface5/critic_brief.md and do it; write docs/cardface5/critic_review.md; print CARDFACE5C DONE".
- Board question posted: "Cards v4: our holo small, no glow, red damage / green stamina - OK?" (OK | Needs changes), sheet attached.

CARDFACE5 DONE
