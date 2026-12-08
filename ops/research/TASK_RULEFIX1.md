# TASK RULEFIX1 - fix what RULECHECK1 found: two hidden-card leaks, answers that vanish, vague or missing reasons (S609)

Kind: defect fix, page + game (.exe port). Model: Opus 5.5, high. Discipline: card-game UI, rules engine, GDScript port.
Seat: console worker on the PC, in the MAIN checkout E:/FightCamp/Lean (commit by pathspec; others work in the same checkout).

## Why
RULECHECK1 (docs/RULECHECK1_RESULT.md, `node proto/mmaduel/engine/check_rulecheck1.mjs` -> 19/25) found real defects on Rules 1.6
LIVE. His rules: "every no-effect says why" (owner S604) and the hidden card stays hidden until a Read (his designer's reconciliation,
docs/S608_RECONCILIATION_AND_NEXT_WORK.md section 6: "Read reveals only the selected hidden card; no opponent hand / draw-order
leakage"; section 8: "Keep hidden card identity out of combat log / debug UI shown to player").

## Do (page first, then the same in the game: scripts/rules/mmaduel + scripts/ui/mmaduel; each fix red first in check_rulecheck1)
A. HIS BREATH BAR LEAKS THE HIDDEN CARD (1135 views): `v12/resolve.mjs` resolveSlot takes the card's breath (`f.sta -= cost`) before
   the Read / answer question and the HUD draws it. Fix the SHOWN state, not the rule order: until his card is revealed (Read,
   answer, or resolved), the HUD / panels / odds show his breath as it was before that card's cost. The engine's order and every
   bout's outcome stay the same (the 256 recorded fights, check_web, the mmaduel match tests unchanged).
B. A FULL SUBMISSION THREAT NAMES THE HIDDEN CARD (7 views): the offered answers, blind odds and the "NO BASIC COVER" line differ only
   when the unread ? is a submission. Fix: the offer is built from PUBLIC information only (STRIKE / GRAPPLE, the threat meter);
   an answer the hidden card forbids is still offered and, when picked, fizzles with its reason shown after the reveal ("his
   Submission threat was full: Basic Cover cannot stop a submission"). Bots: unchanged (RULECHECK1 found them clean) - if a bot path
   shares the offer code, keep its choices identical (prove with the bots match test).
C. AN ANSWER CARD IN HAND DISAPPEARS WITH NO WORD (4398 of 29137 held): the answer panel shows every answer card in hand; the ones
   that cannot answer now are greyed with the reason (wrong position: "on the ground", "standing only"; unpayable: "Chop: costs 1
   more breath than you have"; Basic Cover on a second answer ...). Same NOT NOW look as the hand.
D. VAGUE FIZZLES: a knockdown -> "you were knocked down" / "he was knocked down" (not "the fight moved"); Technical Stand-Up short
   of breath because of the Control tax -> name the tax ("Control tax: costs 3, you have 2"): fizzleWhy compares the TAXED cost.
E. "NOT NOW" WITH NO REASON (50 cases, cards already on the strip): name the reason (e.g. "follow_down needs him down first",
   "the strip already ends at CLOSE").
F. NO-EFFECT WITH NO WORD: Study Him with Reads at the most, Recover Breath with breath and fatigue full: the log and the board stamp
   say "no effect: Reads already full" / "no effect: already fresh" (and the hand marks such a card NOT NOW with that reason, if the
   page's legality allows it without a rule change; otherwise only the message).
G. Not in this task: the tidy-up list (unused fields) and the design gap (HIGH_KICK / PUSH have no specialist answer) - leave them;
   G's design gap goes to the designer.
LIVE rules unchanged: no card, cost, odds or rule value changes. A TEST set is not needed.

## Feedback loops
None: shown state, offered answers and messages only; no rule value changes. Proof: bot-v-bot outcomes identical before / after
(check_web logs equal to runMatch, mmaduel_rules_match_test, mmaduel_bots_match_test).

## VISUAL GATE
Page and game at 1920x1080, opened with the file tool (nothing on his monitors): his breath bar before / after a hidden card (the
same number for a Body Jab and a Hook), the answer panel with greyed answers and their reasons, a knockdown fizzle line, a
Study Him "no effect" line. Nothing cut by the screen bottom, no glow, nothing near the fighters, little text + tooltip.

## Not allowed
No rule / content value change; rules_v*.json, content_v*.json, rulings.json unchanged. Do not touch the fighters' frames
(MMAGEAR1C), Fight4Life* (IDLEFIX1), the dead-turn work (DEADTURN2 is in wt/deadturn2; expect merge clashes in version.mjs /
PCText.gd - keep both, bump the version on top, regenerate PCText with node proto/mmaduel/engine/dump/gen_pc_text.mjs).
Never git add -A, never a bare stash / reset --hard / checkout . / clean. Godot headless only, --audio-driver Dummy, the plain win64
exe, the watchdog before each Godot job; windowed stills only on the hidden desktop (python tools/hidden_desktop.py run ...).

## Contract
- OWNS: proto/mmaduel/web/ (hud, panels, turn UI, words, version), proto/mmaduel/engine/v12/resolve.mjs (fizzleWhy and the shown
  state only), proto/mmaduel/engine/rulecheck1/ (the check may gain a case, never lose one), scripts/ui/mmaduel/,
  scripts/rules/mmaduel/ (the matching port), tests/mmaduel_screen_test.gd (+ a helper file if the 500-line rule needs it),
  docs/RULEFIX1_RESULT.md, docs/rulefix1/
- RED_TEST: node proto/mmaduel/engine/check_rulecheck1.mjs (19/25 on main; A-F's checks green after)
- REGRESSION: node proto/mmaduel/web/check_web.mjs (+ WEB_RULES=v16), check_tourney1.mjs, check_ff1.mjs, tests mmaduel_rules_match_test,
  mmaduel_bots_match_test, mmaduel_screen_test, mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/rulefix1/*_web.png, docs/rulefix1/*_godot.png (opened)

Every result line `RESULT: <check> -> <exact pass line>`. Bump the page version + one changelog line (plain words, what he sees).
Last line `RULEFIX1 DONE`.

## Prior research
docs/RULECHECK1_RESULT.md (the findings with seeds), REVIEWFIX1 (the log leak and fizzle fixes of S608), FIVEFIX1 (NOT NOW reasons).

## What would a human do?
A UI programmer makes the screen show only what the player may know, and puts a short reason on every grey card and every miss.

## Prefab check
None: our own page and port.
