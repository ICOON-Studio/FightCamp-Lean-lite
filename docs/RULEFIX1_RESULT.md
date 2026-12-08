# RULEFIX1 - what RULECHECK1 found, fixed on the page and in the game (S609)

Task: `ops/research/TASK_RULEFIX1.md`. Findings: `docs/RULECHECK1_RESULT.md` (19/25 on main). No rule, card, cost or odds value changed;
rules_v*.json, content_v*.json and rulings.json are untouched. The engine got one shown-state field (below); every bout plays the same.

**RULECHECK1: 19/25 -> 24/25.** Every A-F property is green. The one red line left is check 2 (producer / consumer): the tidy-up list
and the HIGH_KICK / PUSH design gap (G) - left by the brief; G's design gap goes to the designer.

## What changed (page first, then the same in the game)
| | finding | fix | page | game |
|---|---|---|---|---|
| A | his breath bar showed the hidden card's cost (Body Jab 8 v Hook 7) | the engine notes what a card paid (`s.paid`, shown state only); until his card is shown (Read, answer or resolved) the snapshot shows his breath before that cost. His own seat sees the real number. | `web/rulefix.mjs` shownSta, `duel.mjs` snap(st, viewer), `v12/resolve.mjs` | `PCRuleFix.gd` shown_sta, `PCDecor.snap`, `MDSlot.gd` |
| B | a full Submission threat named the hidden card (offer, odds, "NO BASIC COVER") | the offer is built from public information (`offerOptions` / `offer_options`); "NO BASIC COVER" shows only once his card is shown. Basic Cover picked against his hidden full-threat submission: the engine takes no answer (as before); after the reveal the board stamps NO EFFECT, a ribbon and a log line say "your Basic Cover did nothing: his Submission threat was full: Basic Cover cannot stop a submission". Bots and the engine's offer: unchanged (`answerOptions` is still the engine's own). | `options.mjs`, `turnui.mjs`, `play.mjs`, `flog.mjs` | `PCOptions.gd`, `PCPanels.gd`, `PCActs.gd`, `PunchersChance.gd`, `PCDecor.gd`, `PCLog.gd` |
| C | an answer card in hand vanished with no word (4398 of 29137) | the answer panel ends with a NOT NOW line: every answer card held and not offered, with its reason ("on the feet only", "on the ground only", "Chop: costs 1 more breath than you have", "a second answer needs a Read", "his Submission threat is full", ...). The hand's NOT NOW line now wraps instead of running out of the panel. | `rulefix.mjs` answerWhy / heldOff, `turnui.mjs` | `PCRuleFix.gd`, `PCPanels.gd` |
| D | vague fizzles | a knockdown: "you were knocked down" / "he was knocked down"; short of breath because of a tax: "too tired: Control tax, costs 3, you have 2" (the cost the screen reads from its snapshot = the engine's, a new rulecheck case) | `words.mjs` fizzleWhy(+extra), `rulefix.mjs` fizzleExtra | `PCWords.gd`, `PCRuleFix.gd` |
| E | "not now" after strip cards (50) | the reason is read where the fight goes on (the success projection could end it with a KO): "needs him knocked down after strip", "needs CLOSE after strip" | `options.mjs` whyNot | `PCOptions.gd` why_not |
| F | Study Him at full Reads / Recover Breath when fresh did nothing silently | the log line says "no effect: Reads already full" / "no effect: already fresh", and the board stamp says the same (the hand is not changed: the card stays legal) | `flog.mjs`, `play.mjs` | `PCLog.gd` (own line), `PCDecor.gd` |

Page version **0.609.1** with one changelog line; `PCText.gd` regenerated (`node proto/mmaduel/engine/dump/gen_pc_text.mjs`).

## Checks changed (a case gained, none lost)
- `rulecheck1/hidden.mjs`: the page view reads the page's own offer (`offerOptions`, the page no longer shows the engine's q.opts); the
  scrambled twin also swaps the card's paid cost.
- `rulecheck1/refusals.mjs`: the fizzle reason is read with the page's own extra (taxed cost, whose card); "knocked down" counts as a
  position cause; NEW: the cost the page reads from its snapshot must equal the engine's `staCost` at every fizzle (1027 fizzles, 0 differ).
- `showdata.mjs` NOT_STATUS: the snapshot's `id` / `sw` are not statuses.
- Game: `tests/mmaduel_rulefix_checks.gd` (run by mmaduel_screen_test): A-F on 6 bouts of rules 1.6 through the screen.

## Bot outcomes identical
The engine change is one field (`s.paid`) the rules never read. Proof: check_web logs equal to runMatch 16/16 (LIVE and v16),
mmaduel_rules_match_test and mmaduel_bots_match_test pass on the unchanged fixtures, RULECHECK1 determinism green, the bots'
hidden-information property green (3757 twin questions).

## Visual gate (opened, file tool only; page headless Edge 1920x1080, game windowed on the hidden desktop)
`docs/rulefix1/` - `*_web.png` (`proto/mmaduel/web/shots_rulefix1.py`) and `*_godot.png` (`scripts/ui/mmaduel/PCStillsRF1.gd`):
A_breath_hidden / A_breath_shown (wrestler v boxer seed 100: his hidden Cross: bar 9 at the ?, the engine has 7 + paid 2; after it
shows: 7), C_answers_not_now (NOT NOW STEP-OUT on the feet only, SPRAWL ...), D_knockdown_fizzle ("Step Back fizzled: he was knocked
down"), F_study_no_effect, B_cover_offered / B_cover_did_nothing (Basic Cover offered at his hidden Triangle Choke; after: NO EFFECT,
the ribbon and the log line). Edge checks: nothing cut by the 1080 bottom / 1920 right, nothing over the men, in all 14
(`shots_web.json`, `stills_godot.json`). Fixed from the stills: the NOT NOW line ran out of the panel (no break between reasons); the
refused-answer message was covered by the next ribbon and never reached the log (the engine asks no answer question when it can take
none - the note is now made at the click); the game's 150 px result column cut "no effect: Reads already full" (own line now).

## Seen, not changed
- "ERROR: Lambda capture at index 2 was freed" prints twice in the screen test's engine output (an engine ERROR, not a SCRIPT ERROR;
  the test passes). Not traced in this task.
- The engine still logs "you did not answer" for a refused Basic Cover (its log has no REACT); the page / game add their own line under it.

## RESULT lines
RESULT: node proto/mmaduel/engine/check_rulecheck1.mjs -> RULECHECK1: 24/25 (was 19/25; every A-F property ok; the 1 FAIL left is "flow: everything declared is produced and read - 13 finding(s)" = G, out of this task)
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15175/15175 (logs equal to runMatch 16/16)
RESULT: WEB_RULES=v16 node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 16574/16574 (rules v16) (logs equal to runMatch 16/16)
RESULT: node proto/mmaduel/engine/check_tourney1.mjs -> TOURNEY1 CHECK: 31/31
RESULT: node proto/mmaduel/engine/check_answer3.mjs -> ANSWER3 CHECK: 7/7
RESULT: check_ff1 (run inside check_web) -> FIVEFIX1: {"turns":163,...,"clicksTurn":3.15} (no FAIL)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3830 checks, 0 failures (RULEFIX1 SCREEN { "a": 114, "b": 114, "c": 102, "d": 13, "dk": 2, "e": 1459, "f": 16 })
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 768 bouts, 160628 lines, 0 failures (15137 plan lists checked, 140429 ms)
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61151 lines, 0 failures (195105 ms)
RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 67 files, 0 different
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: run_tests.sh (screen, rules_match, bots_match, data_sync, rules, golden_path) -> PASS x6
RESULT: VISUAL docs/rulefix1/*_web.png (7) + *_godot.png (7) -> opened; edge checks clean (shots_web.json, stills_godot.json)
