# CARDFACE6 - the holo on the OTHER cards too (S600; his answer to Q-S294-383)

Kind: card look, web first then the .exe (both homes). Model: claude-opus-5-5.
Discipline: card face design for a fight HUD (numbers first, no glow).

Owner on Q-S294-383 "Cards v4: our holo small, no glow, red damage / green stamina - OK?" (sheet
ops/AgentComms/board_attach/Q-S294-383_0_sheet.webp - OPEN IT FIRST, full size): **"fix better holo on othe card too"**.
Read by Claude (say this line on your sheet so he can correct it): the small holo on the full punch cards is right; the OTHER
cards do not have it or have a weak one, and they should get one as good.
His standing rules: our muscle holo is HIS ruling and is never replaced (feedback_holo_is_his_s597: "why did you wrote that brief");
"stop using this annoying glow remove it from everywhere"; damage red, stamina green, crit gold, no word "costs"; nothing on or
near the fighters; little text; he tests the WEB page - a look goes to both homes, web first.

## What is on the sheet today (CARDFACE5, docs/CARDFACE5_RESULT.md)
- Full punch cards (150 x 236): the holo in its dark seat bottom-right, the zone it hits in red. GOOD.
- Compact faces (150 x 106, the two-row columns of the big hands: boxing, kickboxing, MMA): NO holo at all.
- Feint / Guard: a small blue outline figure, nothing lit - it does not say what the card protects or draws.
- Block high / Block low / Slip / Roll / Clinch / Take it / the steps (the answer cards): check each on the page and in the .exe
  and list which have a holo and what it shows.
- The deck screen's cards and the card in the play-by-play strip: check and list.

## Do
1. LIST FIRST (one table in the result): every card kind x every place it is drawn (hand full, hand compact, answer row, strip,
   deck screen; web and .exe) -> holo yes / no / weak, with a crop of each.
2. DESIGN, as ONE mock-up sheet before any code (1920 x 1080 HTML, tools/render_mockup.py, opened by you at full size):
   - compact faces: the holo at a size that still reads (try 20 x 30 in the right edge), zone in red;
   - defence cards: the SAME holo figure, the part the card protects lit in BLUE (Block high: head and gloves; Block low: body;
     Guard: both; Slip / Roll: the head with a short move mark; Clinch: both arms; Step cards: the legs), so attack = red where
     it lands, defence = blue where it covers. No glow, no new figure, no text added.
   - Feint: the figure with the faked zone as a red OUTLINE only (shown, not thrown).
   Two variants where you are unsure, side by side, each at real size and at 2x.
3. Post the sheet: `python ops/Tools/agent_comms.py ask "Holo on every card: red where it lands, blue where it covers - OK?"
   --options "OK|Needs changes" --attach <sheet>` and review_add.py. STOP THERE if the seat has run more than 90 minutes; else:
4. BUILD the web half (proto/twohands/cardface.js, f4_hand.js faces; version.js line + changelog), stills of the hand at 1920 x 1080
   and at his 945-wide window, every card kind. The .exe half (scripts/ui/fight4/Fight4CardFace.gd, Fight4CardSeat.gd) only
   after his OK on the sheet.

## OWNED FILES
proto/twohands/cardface.js, proto/twohands/f4_hand.js, proto/twohands/version.js (one line), docs/cardface6/, docs/CARDFACE6_RESULT.md.
After his OK only: scripts/ui/fight4/Fight4CardFace.gd, Fight4CardSeat.gd. Own worktree E:/FightCamp/wt/cardface6 off main; one
worker edits the fight page at a time (check live_runs.json for another page worker first); commit by pathspec; push the branch; do
not merge. `node --check` every JS file you touch. Nothing opens on the owner's monitors.

## Test command
node --check proto/twohands/cardface.js && node --check proto/twohands/f4_hand.js; after the .exe half:
TESTS="fight4_screen_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: proto/twohands/cardface.js, proto/twohands/f4_hand.js, docs/cardface6/, docs/CARDFACE6_RESULT.md
- RED_TEST: tests/fight4_screen_test.gd
- REGRESSION: tests/fight4_screen_test.gd
- VISUAL: docs/cardface6/sheet.png (every card kind, real size and 2x, web), his OK on the board

## Prior research
`python ops/Tools/prior_research.py holo card face` : docs/CARDFACE2-5_RESULT.md (four rounds; critic 7/6/5 on CARDFACE4),
ops/research/HUDFX_SCOPE_S596.md (METHOD: no new visual layer in scripts/ui/fight4 before the mock-ups are picked - this task
adds no layer: it carries the picked card holo to the cards that lack it), feedback_no_glow_s597, feedback_holo_is_his_s597,
feedback_web_page_lags_exe_s597, feedback_tooltips_designed_s596.

## What would a human do?
A card designer makes one icon language and uses it on every card: the same figure, red for where a punch lands, blue for what a
defence covers, so the hand reads at a glance without words.

## Prefab check
cardface.js figure() / faceRow() and Fight4CardSeat.seat already draw the holo: reuse them, no new art.

## Feedback loops
None: a look change, no game value.

## Acceptance
The table, the sheet posted on the board and the review page, the web half built with stills (if inside the time), the result
page, the branch pushed; CARDFACE6 DONE.
