# RESOLVE4B - the four items the verdict-screen round left unbuilt, in the .exe and on the web page (S601; Ziva, in the editor)

Kind: UI build in both homes (GDScript in the editor + the web page's JavaScript). No rule changes the fight's numbers.
Model: Ziva's own. Discipline: UI developer for card battlers.
Why: RESOLVE4 (docs/RESOLVE4_RESULT.md, merged) built the one verdict card but left four items: its worker did not own the HUD.
Owner's words that bind this screen: "i told you do not put text or anything near the fighters"; no glow anywhere; "you do not
need to spell everything out for the player"; our own hover panel, never a default tooltip.

## Build (read docs/resolve3/critic_review.md sections 4, 5 and 7 and docs/RESOLVE4_RESULT.md first)
1. THE LIVE ROUND COUNT (critic item 2): in the HUD's score boxes beside R1, "ROUND SO FAR" for both men, tweening as punches
   land, becoming the 10-9 at the bell. Read the judges' OWN count from the rules (proto/twohands/core/fight4_rules.mjs
   roundDealt / kdR and its twin in scripts/rules/fight4) - put it on the log line the screen reads; never a second formula.
2. DAMAGE CHIPS IN THE .EXE (item 5): every damage number lands on the hit man's HEAD or BODY ring as a chip, as the web page
   already does (proto/twohands: find the chip in fx.js / f4_resolve.js and match its size, colour and timing).
3. HIS ANSWERS AS COUNTS (item 7): the "his answers" row shows card icons with a count; the % only on hover in our own hover
   panel.
4. HISTORY: remove the line that repeats the verdict.
5. Two defects the owner or Claude saw on RESOLVE4's stills: a "-3" damage number overlapping the card under it (move it, never
   over a fighter); a green LANDED stamp - colour is whose good news: blue yours, red his, no green on the strip or stamps.
Both homes show the same thing: the words come from the one table (f4_verdict.js VW / Fight4Verdict.gd VW); a new word goes in
both and tests/fight4_verdict_card_test.gd must stay green.

## OWNED FILES
scripts/ui/fight4/Fight4Hud.gd (+ a new Fight4HudCount.gd if it would pass 500 lines), Fight4Resolve.gd, Fight4ResolveKit.gd,
Fight4BoothHist.gd, Fight4Tiles.gd; proto/twohands/fight4_hud.js, f4_resolve.js, narrate_hist.js, version.js (one line + a
changelog line); the log line in proto/twohands/core/fight4_rules.mjs and scripts/rules/fight4 (ONE added read-out field, no
number of the fight changes: prove it with the existing twin / zero-diff tests); tests/fight4_roundcount_test.gd (new);
docs/RESOLVE4B_RESULT.md, docs/resolve4b/. Worktree: E:/FightCamp/wt/ZIVA_LEAN, branch `ziva/resolve4b` off origin/main.
You are the ONLY fight-screen worker. No script over 500 lines.

## Test command
TESTS="fight4_roundcount_test fight4_verdict_card_test fight4_resolve_test fight4_resolve_fit_test fight4_screen_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/RESOLVE4B_RESULT.md, tests/fight4_roundcount_test.gd, scripts/ui/fight4/Fight4Hud.gd
- RED_TEST: tests/fight4_roundcount_test.gd (red on main: the HUD shows no round-so-far count and the log line carries none)
- REGRESSION: tests/fight4_verdict_card_test.gd, tests/fight4_screen_test.gd, tests/file_limits_test.gd
- VISUAL: stills at 1920x1080 and 1680x945 of a landed beat, a blocked beat, the verdict and the bell, in the .exe (editor
  screenshots are fine); nothing covers a fighter, nothing is cut by the screen edge, no glow

## Feedback loops
None: a screen. It reads the rules' numbers and changes none.

## Prior research
docs/resolve3/critic_review.md (the list this finishes), docs/RESOLVE4_RESULT.md, research/topics/ui_screens.md.
## What would a human do?
A broadcast keeps the running score of the round in the corner and stamps each hit where it landed.
## Prefab check
The web page's chips (fx.js), the HUD's score boxes, Fight4 hover panel, WhatsNew.card's tween for a number that changes.

## Acceptance
The red test green, the regression tests green, the stills, the page version bumped. `RESULT:` lines. Commit by pathspec on
your branch and push it; do not merge. Print RESOLVE4B DONE or RESOLVE4B FAILED: <reason>.
