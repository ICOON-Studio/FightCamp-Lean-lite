# KICKFILTER1 - toggle filters over the fight hand (All / Head / Body / Kicks / Knees / Moves)

S602, 2026-12-06. Owner on the kickboxing fight page of 5 Dec: "way to many cards need to use toggle-button-like filters for the
cards like head,body,kick or something like that". Page feature, no rule file changed. Web page (HTML / CSS / ES modules) - no
Godot, no .gd file. Branch arena/7f2c46fb-fightcamp-lean-lite, pull request opened, never merged.

## What was built

**The row** (`proto/twohands/f4_hand.js`, above the hand inside `#ans`, between `#q` and `#cards`): six small toggle buttons -
ALL, HEAD, BODY, KICKS, KNEES, MOVES - each with an icon, its count of playable cards first, and a tooltip in the page's own hover
panel (`data-tip`, never the browser's). Flat, no glow. The row is built once and re-applied after every draw of the hand through a
`MutationObserver` on `#cards`, so it follows the hand through the lead, the answers and the corner without touching the rest of the
page code (fight4.html needed no change).

- **Kicks** = the legs zone plus every kick card (`line === 'kick'`); **Knees** = the knee and elbow cards plus the clinch and ground
  cards (the MMA grappling zones, through the hand's own `zoneKey`); **Moves** = the steps, the Guard and the Feint (the page's `.mv`
  cards and the step row). A card can belong to several buttons (a Head Kick is HEAD and KICKS, a Knee is BODY and KNEES) and shows
  when any on-button covers it.
- **Several may be on at once; ALL clears them.** Nothing toggled shows every card.
- **A filtered-out card is hidden, not greyed** (`display: none`). The choice is kept for the rest of the bout in
  `localStorage['f4hand.filter']` and is restored on load.
- **A card already put into the strip stays visible in the strip** whatever the filter (the strip lives in `#coming`, outside the
  hand; its copy in the hand stays visible too, through `filterHandShown`).
- **The row shows only when the hand holds more than 8 playable cards** - a boxing hand (7) stays exactly as it is. The hand gives
  the row its ~36 px back (`#cards.f4fbig`) so nothing runs past the bottom of the fixed bottom panel.
- **Keyboard: 1-6 toggle the buttons** (1 = ALL = clear), with no toggle while a text box has the focus.

**The pure part** (also `f4_hand.js`, no DOM): `filterHand(cardIds, CARDS, on)` returns the ids shown, plus `filterCats`,
`filterCounts` and `filterHandShown` (the page's strip rule). The top-level `document` listeners of the module are guarded so the
file imports in Node - that is what lets the node test run the pure part (jsdom is not available).

**version.js**: new entry `0.602.1`, one changelog line in plain words.

## Tests

`proto/twohands/tools/kickfilter1_test.mjs` (node, pure part) - RED on main (`filterHand` does not exist there; the import itself
throws), green here. It runs every button on a boxing (7 cards), a kickboxing (12) and an MMA hand (the 40 basics + the kicker's
style, 46): the counts per button, ALL, two buttons on at once, and the strip-cards-kept rule.

The page's existing node checks pass unchanged: `fight4_check.mjs` and `fight4_kick_check.mjs` (and `fight4_kickui_check.mjs`,
which reads the page sources).

## VISUAL

No headless Chrome (or Chromium / Edge) is available in this sandbox and the browser binaries cannot be fetched from it, so the
1920x1080 screenshot of the kickboxing page with the row and two buttons on could not be taken here. The row, its toggle state, the
counts and the hand shrink are all in the code above and are what the screenshot would show.

## RESULT lines

```
RESULT: node proto/twohands/tools/kickfilter1_test.mjs -> KICKFILTER1_TEST 14 passed
RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=157 bad=0
RESULT: node proto/twohands/core/fight4_kick_check.mjs -> KICK_CHECK ok=55 bad=0
RESULT: node proto/twohands/tools/fight4_kickui_check.mjs -> KICKUI_CHECK ok=12 bad=0
```

KICKFILTER1 DONE
