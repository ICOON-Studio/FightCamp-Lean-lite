# KICKFILTER1 - filter buttons on the fight hand: Head / Body / Kicks / Moves (S602; web page, JavaScript)

Kind: page feature (proto/twohands, the Fight4 web page). No rule file changed.
Model: any strong coding agent (Arena). Discipline: game UI (HTML / CSS / JS, ES modules).

## Why (his words, verbatim)
On the kickboxing fight page (5 Dec): "way to many cards need to use toggle-button-like filters for the cards like head,body,kick or
something like that". His standing look rules: small toggle buttons with icons and tooltips ("make the cells smaller like toggle
buttons"), no glow anywhere, damage red / stamina green, numbers first, little text, our own styled hover panel (never the browser's
default tooltip).

## Read first
proto/twohands/fight4.html (the page), proto/twohands/f4_hand.js (the hand: `zoneKey`, `groupHand` already groups the cards by zone -
head / body / legs / clinch / ground - build on it, do not fork it), proto/twohands/version.js (every page change gets a version line).

## Build
1. A row of TOGGLE buttons above the hand: All, Head, Body, Kicks (legs + every kick card), Knees/Elbows/Clinch (kickboxing / MMA
   decks only), Moves (steps, guard, feint). Each shows its count of playable cards. Several may be on at once; All clears them.
   Shown only when the hand holds more than 8 cards (boxing hands stay as they are).
2. A filtered-out card is hidden, not greyed. The choice is kept for the rest of the bout (localStorage key `f4hand.filter`).
3. A card already put into the strip stays visible in the strip whatever the filter.
4. Keyboard: 1-6 toggle the buttons (only when no text box has focus).
5. version.js: a new entry 0.602.<n> with one changelog line in plain words.

## Tests
A node test (proto/twohands/tools/kickfilter1_test.mjs, jsdom is NOT available - test the pure part): export a pure function
`filterHand(cardIds, CARDS, on)` from f4_hand.js that returns the ids shown; test every button on a boxing, a kickboxing and an MMA
hand (counts per button, All, two buttons on, strip cards kept). The page's existing node checks must still pass:
`node proto/twohands/core/fight4_check.mjs` and `node proto/twohands/core/fight4_kick_check.mjs`.

## Contract
OWNS: proto/twohands/f4_hand.js, proto/twohands/fight4.html (the button row only), proto/twohands/version.js,
proto/twohands/tools/kickfilter1_test.mjs, docs/KICKFILTER1_RESULT.md.
RED_TEST: kickfilter1_test.mjs (filterHand does not exist on main).
REGRESSION: fight4_check.mjs and fight4_kick_check.mjs pass unchanged.
VISUAL: a screenshot of the kickboxing page at 1920x1080 with the row and two buttons on (headless Chrome if you have it; say if not).

## Rules
Never delete, skip or loosen a test. Your own arena/ branch, a pull request, never merge. Everything on the mirror is public.

## End
docs/KICKFILTER1_RESULT.md, RESULT lines (`RESULT: <command> -> <exact line>`), last line `KICKFILTER1 DONE` or `KICKFILTER1 FAILED: <reason>`.
