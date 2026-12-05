# KICKUI1 - the kickboxing page: the owner's nine screen bugs (S600)

Kind: fight screen fixes, web first then the .exe. Model: claude-opus-5-5. Discipline: UI programmer for a card fight.
Read first, whole: `ops/research/KICKREVIEW_S600.md` (HIS review - the nine bugs and his fix beside each are the spec), then the
page `proto/twohands/fight4.html?deck=kickboxing` and its modules (f4_hand.js, fight4_hud.js, f4_hudc6.js, f4_strip.js,
f4_resolve*.js), the rules `proto/twohands/core/fight4_rules.mjs` (the legality of a combination lives THERE: find the one
function the page and the bot both call) and the .exe twins `scripts/rules/fight4/*.gd`, `scripts/ui/fight4/*.gd`.

## The owner's words (his review, 5 Dec 2026)
"One combination rule, one message, enforced at the click." His three first fixes start with it. Bugs 1-9 in KICKREVIEW_S600.md.

## The work
1. ONE legality function, asked at the click AND again at THROW (bugs 1, 2): a card that cannot follow is not added; the reason
   shows in the red reason line the page already has (S597), in ONE wording (bug 3) - pick the plainest ("A kick ends the
   combination") and use it in every place, both homes.
2. ONE number for one decision (bug 4): the chance shown on the button is the chance the result line then reports. Find why the
   three differ (different defenders' answers? a stale preview?) and say it in the result.
3. Corner cards that would give +0 are hidden or swapped (bug 5). Card text fits (bug 6): no "..." on a card at 1920x1080 or
   1680x945. The debug line is gone (bug 7). The range strip and the header show the same projected range (bug 8). Cards keep
   their place while a combination is built (bug 9).
4. A test per bug where a test can see it (`tests/fight4_kickui_test.gd` + a node check under proto/twohands/tools/), red on
   main first. Stills of the kickboxing page before / after at 1080 and 945, opened by you.
No rule number changes here (the Teep and the leg bar are KICKBAL1). No new picture. fight4.html stays at 501 lines or fewer.

## OWNED FILES
proto/twohands/f4_hand.js, fight4_hud.js, f4_hudc6.js, f4_strip.js, the legality helper in core/fight4_rules.mjs (text and
gating only, no numbers), their .exe twins under scripts/rules/fight4 and scripts/ui/fight4, tests/fight4_kickui_test.gd,
proto/twohands/version.js (one line), docs/KICKUI1_RESULT.md, docs/kickui1/.

## Test command
`TESTS="fight4_kickui_test fight4_screen_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh` (parse check first; Godot
only through `python ops/Tools/godot_slot.py run --who KICKUI1 -- ...`).

## Contract
- OWNS: the files above
- RED_TEST: tests/fight4_kickui_test.gd (Low Kick -> Jab is refused at the click; one wording; no +0 corner card)
- REGRESSION: fight4_screen_test, fight4_rules_match_test (JS and GDScript rules still agree, 0 diff)
- VISUAL: before / after stills at both sizes, opened; no cut text, no debug line

## Prior research
`python ops/Tools/prior_research.py kick combination legality red reason`: KICKFIGHT1-3 results (the rule "a kick ends it"), S597
hand by area + red reason, HUDC6. Say which you follow.

## What would a human do?
Play the nine cases by hand on the page first, write down what the screen says in each, then fix the rule in one place.

## Prefab check
Nothing to buy or fetch: the red reason line, the hover panel and the card sizing already exist in the page.

## Feedback loops
None in the rules (no number changes). In the screen: a refused click must not also shift the hand (bug 9 would feed bug 2) -
cap: card positions asserted fixed in the test. One-rep trial: bug 1 alone, red then green, before the rest.

## PC rules
Nothing opens on the monitors (stills by the file tool); the watchdog before each heavy job; no .exe export; no site push.

## Acceptance
Nine bugs closed in both homes or named as not reproducible with the steps tried; tests green; stills opened; branch `kickui1`
pushed, NOT merged. End with KICKUI1 DONE or KICKUI1 FAILED: <reason>.
