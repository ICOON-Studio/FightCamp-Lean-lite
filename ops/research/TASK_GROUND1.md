# GROUND1 - the fighters stand ON the canvas: a contact shadow under every boot in BOTH homes, nothing drawn over the boots (S601)

Kind: UI / picture-layer build (the web page and the .exe). No rule changes, no re-render of fight pictures.
Model: claude-opus-5-5.
Discipline: 2D fight-scene compositor (grounding, contact shadows) for a card fight drawn from rendered frames.
Why - the owner, 5 Dec 2026, written under the beat-screen drawing (Q-S294-402): "i see fighters shadow form their feet they are
still look like they float". Seen by Claude on the stills: the WEB page (the home he tests) draws NO shadow under the boots at
all (docs/kickui1/after/1920x1080_built.jpg: bare boots on the light canvas, and the hand's header text and legend lie across
the red man's lead boot); the .exe has boot shadows since THINKLIFE2 (scripts/ui/fight4/Fight4Shadows.gd, table
Fight4FeetData.gd from tools/pics2d_life_feet.py); the critic's drawing put two blobs BELOW the boots, not under them.
Earlier words of his: "why the fight looks so bad, there is so much sliding"; "i told you do not put text or anything near the fighters".

## Decided by Claude (say so in the result)
1. MEASURE FIRST, both homes: for every picture set the ring draws (guard, the think loops, pair runs, hit runs, steps, knockdown),
   the gap in px between each boot's sole (from the feet table) and the top edge of its shadow, and the sideways offset of the
   shadow's centre from the boot's centre. Print a table; today's web rows read "no shadow".
2. WEB: port Fight4Shadows to the page from the SAME table (generate a JS twin of Fight4FeetData with the existing tool; a test
   fails when the twin drifts): a soft dark ellipse under each boot, under the men and above the ring, a lifted boot's shadow
   stays where the boot stood and shrinks; no glow, no blur wider than the boot.
3. BOTH HOMES - the shadow TOUCHES the sole: gap 0-2 px, centre offset <= 4 px at 1920x1080 and 1680x945, in every set of item 1.
   Where the .exe misses that today, fix the .exe too. Add the man's own soft core shadow between the boots only if the stills
   still read as floating after the boot shadows (try it on two stills, keep the better, show both in the result).
4. NOTHING OVER THE BOOTS: no HUD text, legend, panel edge or gradient covers any part of a boot or its shadow at either size, in
   any state (building a combination, answering, the verdict). Move the HUD, never the fighters. Bounds printed by the test.
5. NOT THIS TASK: the men's pictures themselves (RERENDER1), the beat screen's layout (RESOLVE4), the walk takes.

## OWNED FILES
proto/twohands/f4_shadows.js (new), proto/twohands/f4_feet_data.js (new, generated), proto/twohands/ring_ui.js + fight4_layers.js +
layers_ui.js (the hook that draws the layer, and the header / legend position only), proto/twohands/tools/ground1_check.mjs (new),
proto/twohands/version.js (one line); scripts/ui/fight4/Fight4Shadows.gd, scripts/ui/fight4/Fight4Ring.gd (layer order only),
scripts/ui/fight4/Fight4HandLay.gd (the header / legend position only), tools/pics2d_life_feet.py (the JS twin output),
tests/fight4_ground_test.gd (new), docs/GROUND1_RESULT.md, docs/ground1/. Worktree: the seeded E:/FightCamp/wt/kickfight3, branch
`ground1` off origin/main. You are the ONLY fight-screen worker while you run. NOT yours: the rules, the cards, proto/twohands/img,
assets/, the beat screen files.

## Test command
node proto/twohands/tools/ground1_check.mjs; then
TESTS="fight4_ground_test fight4_screen_test fight4_resolve_fit_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/GROUND1_RESULT.md, tests/fight4_ground_test.gd, scripts/ui/fight4/Fight4Shadows.gd
- RED_TEST: tests/fight4_ground_test.gd (red on main: HUD text over a boot; where the .exe's shadow gap is over 2 px)
- REGRESSION: tests/fight4_screen_test.gd, tests/fight4_resolve_fit_test.gd, tests/file_limits_test.gd
- VISUAL: before / after stills of the feet at full size (a 2x crop of both men's boots) in BOTH homes at 1920x1080 and 1680x945,
  in guard, mid-punch, a step and a knockdown, opened by you; a 6 s film of the web page (off-screen) gone through as frames:
  no shadow may slide away from its boot.
(The other owned files are listed under OWNED FILES.)

## Feedback loops
None: a picture layer. It reads positions and changes no rule or number.

## Prior research
python ops/Tools/prior_research.py shadow float feet contact ground (run it): THINKLIFE2 (the .exe's boot shadows, "feet bolted ...
no contact shadows"), GROUNDLOCK1 + LIVEGUARD1 (boots held, PlantBoth), LUDO_ROUND16 (contact shadows as a named flaw), memory:
nothing near the fighters (S562), no glow (S597), the web page lags the .exe - web first, both homes (S597), motion not from stills.
## What would a human do?
A compositor grounds a cut-out figure with a tight dark contact shadow exactly where the sole meets the floor, then a softer wider
one - and checks it by covering the figure: the shadow alone should show where the feet are.
## Prefab check
Fight4Shadows.gd (95 lines) and Fight4FeetData.gd are the model and the data; tools/pics2d_life_feet.py makes the table.

## Acceptance
The measured table before / after (both homes); the red test green; the crops opened; nothing over a boot at both sizes; the page
version bumped with a changelog line. Not merged by you. Print GROUND1 DONE or GROUND1 FAILED: <reason>.

## His marks after the launch (5 Dec, Q-S294-394 markups 2026-12-05-02 and -04, ops/Feedback/)
"their feet still not on the ground i see shadow under the foot that is supposed to be on the ground" - boxed on the .exe's
exchange frame (both men's boots, the shadow drawn BELOW the planted boot). So the .exe is wrong too, not only the web page:
the shadow must START at the sole of the planted boot (gap 0 px), in both homes. Checked at collection on the same frame.
