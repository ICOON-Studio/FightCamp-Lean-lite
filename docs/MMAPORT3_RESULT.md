# MMAPORT3 result - Puncher's Chance in the game: the web fight page ported into our Godot HUD, its layout editable (S607)

Branch `mmaport3` (worktree E:/FightCamp/wt/mmaport3, cut from origin/main e57bbf3a0: page v0.607.1, rules v14 + v15 merged).
The owner's asks (S607): "Can you port the html to our existing hud ?" and "make our hud editable so i can drag,move,rezise things".
Both are in the game now: title screen -> **PUNCHER'S CHANCE** ("the card fight, as on the web page").

RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 640 bouts, 133738 lines, 0 failures (12920 plan lists checked, 92720 ms)
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61742 lines, 0 failures (175274 ms)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 41 checks, 0 failures
RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 6 files, 0 different
RESULT: tests/mmaduel_rules_test.gd -> MMADUEL RULES: 29 passed, 0 failed
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15135 (1632 ms)
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0 (largest new file: PunchersChance.gd 482 lines)
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 4418/4418 (page untouched)
RESULT: LOOKAHEAD commit (bots match, all five sets) -> median 32.6 ms, max 282.9 ms

## Phase A - the rules caught up (scripts/rules/mmaduel)

Ported line for line from the flag-gated JS, each hook switched by the same key as in v12/*.mjs (every key off in v12 / v13, so their
fixtures did not move by one byte):

| source | GDScript | what |
|---|---|---|
| v12/resolve.mjs earnRead + the four READCARD1 sources | MDResolve.earn_read, contest_rx (readEarnStop), strike (readEarnLand), MDSlot (readEarnFeint, the STUDY effect), MDTurn.advance (readEarnRound via MDJudges.round_edge) | v14: Study Him (+1 Read), Reads earned by play |
| v15g/guard.mjs | NEW MDGuard.gd (125 lines): on, guard_of, breath_of, filter_opts, after_react, soak, ctrl_soak, turn_start, bot_cost | the Guard pool (guardPool / guardPerHit / guardCtrl ...) |
| v15g/guard.mjs bots half | MDBotDef: guard_value, pick_guard, blind_guard; cost + bot_cost; prevented returns 0 for a Guard | LOOKAHEAD / the tell defender pick the Guard as the JS does |
| v15s/sig.mjs | NEW MDSig.gd (272 lines): kind_of, sig_dmg, sig_strike, sig_cost, sig_opts, sig_reacted, sig_paid, sig_control, sig_sub_gain, sig_sub_spent, sig_start, sig_stall, sig_ap, sig_end, sig_break, sig_value | the four style meters (Combo chain, Chop, Control, Submission threat) |
| v12/sim.mjs readW, sigValue, sigAp; quickEV STUDY = 0 | MDSim.simulate(read_w), side, MDTurn.enumerate_plans / check_plan; MDBot opts.readW | the bots value Reads and meters as the JS |
| web/loader.mjs applyRulings, v15 contentV15From | MDContent.load_ruleset / apply_rulings (a rulings key must be a rules key), sigStyle from the content's signatures, the Guard card after Basic Cover, STUDY a known effect, a GUARD card skips the patch-2 check (check15) | the game loads LIVE 1.4 / TEST 1.5 + the owner's rulings (slots 3) |

Game data (byte copies, held by tests/mmaduel_data_sync_test.gd, CRLF read as LF): assets/data/mmaduel_rules_v14.json, mmaduel_content_v14.json,
mmaduel_rules_v15.json, mmaduel_content_v15.json, mmaduel_rulings.json, fight_hud_layout.json (= proto/mmaduel/web/hud_layout.json).

Fixtures: proto/mmaduel/engine/dump/dump_fixtures.mjs and dump_bots.mjs gained the sets `v14` and `v15` (rules file + rulings.json applied with
the page's own applyRulings). The v12 / all3_spec / v13 / v13_levers sets re-dumped blob-identical (git sees no change).

| set | bouts | log lines | decisions | endings | failures |
|---|---:|---:|---:|---|---:|
| rules v14 | 128 | 27,365 | 10,665 | 56 KO, 60 decision, 7 TKO body, 4 sub, 1 draw | 0 |
| rules v15 | 128 | 28,225 | 10,318 | 42 KO, 70 decision, 6 TKO body, 10 sub | 0 |
| bots v14 | 64 | 12,852 | 4,722 | 23 KO, 35 decision, 5 TKO body, 1 draw | 0 |
| bots v15 | 64 | 13,543 | 4,758 | 14 KO, 42 decision, 6 TKO body, 1 sub, 1 draw | 0 |

The new branches are exercised: rules v14 has 637 READ_EARN lines; rules v15 448 GUARD_SET, 559 GUARD_SOAK, 1,072 METER, 633 METER_PAY
(bots v15: 191 / 218 / 486 / 307). Not exercised: RX_BREATH (every rxBreath key is 0 in v15) - ported anyway, line for line.
Everything passed on the first run of the match tests; the only fix was a name clash (a static `_set` shadows Object._set).

## Phase B - the screen (scenes/mmaduel/PunchersChance.tscn + scripts/ui/mmaduel)

One controller asks MDRules the engine's questions in the engine's order (commit -> read -> react -> discard), the LOOKAHEAD bot answers his seat
(MDBot seeded hashSeed(seed, 'b'), as the page's Duel), and every event is played out with its effect and the page's delays (DELAY table,
SPEED 1x / 2x / 4x, Space skips). MDState.log_ev calls the screen's hook after each event (MDRules.new_bout's new on_log argument), so each log
line has its own snapshot - the page's Duel pairs them the same way.

| web module | Godot file (lines) | notes |
|---|---|---|
| play.mjs (controller, onQuestion, apply, render, badge, header) | PunchersChance.gd (482), PCActs.gd (240: onTarget / onClick / onKey), PCDecor.gd (213: snap, fresh, apply, finishSlot), PCCorner.gd (112: the position box, the turn line) | MMA.stepUntil = step_until (stills, tests) |
| duel.mjs | not needed | MDRules stops at each question; no replay |
| options.mjs | PCOptions.gd (343) | the same lists and numbers: check_plan, odds_for, contest odds, belief |
| hud.mjs | PCHud.gd (337) | panels, round box, the v15 meter / traits / Guard row |
| board.mjs + turnui.mjs cells | PCBoard.gd (325) | two rows of 3 places, ?, CLICK: READ, stamps, odds lines, READ eye, cost gems, icon faces |
| turnui.mjs left / right panels | PCPanels.gd (385) | target list, PICK A CARD, alternatives, YOUR HAND, answer panel (fits / stops / sure stop / Guard), GO / PASS, TAKE IT / GO ON, HINT, SPEED |
| turnui.mjs tipFor + play.mjs keys | PCTips.gd (114) | every hover word for word, through Fight4Tip.attach |
| flog.mjs | PCLog.gd (189) | the log that stays, results right-aligned |
| stage.mjs | PCStage.gd (307) | see "the stage" below |
| screens.mjs + help.mjs | PCScreens.gd (185) | pick (RULES LIVE 1.4 / TEST 1.5), end, HOW TO PLAY (opens itself the first time) |
| fx.mjs | PCFx.gd (88) | ribbons (drop / slam / lock / bell / flat), floating damage numbers; no glow |
| hudedit.mjs | PCHudEdit.gd (295) + PCLayout.gd (91) | EDIT HUD |
| words.mjs, version.mjs, loader RULESETS, hudedit PIECES, stage poses | PCText.gd (46, GENERATED by proto/mmaduel/engine/dump/gen_pc_text.mjs) + PCWords.gd (103) | the page's words are generated, never retyped |
| mmaduel.css | PCKit.gd (227) + PCDraw.gd (9) | colours, Bebas / Barlow, flat boxes, buttons, rich lines |
| shots.py | PCStills.gd (159) + docs/mmaport3/shots_web.py | the side-by-side stills |

Reused from our HUD: Fight4Tip (the hover panel - every hover, no Godot tooltip: the screen test counts 0 tooltip_text), Fight4Sound (punches,
blocks, misses, the knockdown fall, the bell; silent in tests), the fonts (BebasNeue, Barlow), DeckPics.tex for the card and fighter paintings
(assets/decks, the page's own art source), the ui_click sound. Fight4CardFace / Fight4CardArt were not used: their faces are the boxing
cards' layout (weights, beat pictures); the page's MMA faces are a different card (art + cost gems + numbers line), so PCBoard draws those.

**The stage:** the page's own drawing is ported (PCStage: the cage mesh, posts, the mat, the two silhouettes in every position the engine can
be in - standing at LONG / MID / CLOSE, clinch, knockdown, the six ground positions with who is on top; click his head / body / legs, the floor,
yourself). None of the Fight4 ring views shows the clinch, the ground positions or the MMA knockdown, so none could replace it.

## The editable HUD

EDIT HUD (bottom right) or E puts a box on the nine pieces of the page's editor (your panel, round box, his panel, position, fight log, turn
line, choices panel, the strip, go panel). Drag to move, the 8 handles resize, the wheel or + / - scales, H hides / shows, arrows nudge (Shift 10),
snap to 4 px (Alt = free), Delete or RESET THIS, RESET ALL (asks once: "SURE? RESET ALL"), COPY (the JSON on the clipboard), DONE / Esc.
Every change is saved at once to user://hud_layout.json (read first next time); the shipped default is assets/data/fight_hud_layout.json, in
the page's format (1920x1080 frame coordinates, x y w h, s, hidden). The screen test moves, scales and hides pieces from a test file, drags
one (snapped -36 / +20), resizes one with a corner, scales one, and RESET THIS / RESET ALL put them back.

## Stills (docs/mmaport3, each opened; the Godot ones are the same moment of the same bout as the page's)

| # | state | game | page | edge check (game) |
|---|---|---|---|---|
| 1 | pick screen | 1_pick_godot.png | 1_pick_web.png | clean |
| 2 | your turn, the target list (HINT off) | 2_your_turn_godot.png | 2_your_turn_web.png | clean |
| 3 | PICK A CARD (his head) | 3_pick_a_card_godot.png | 3_pick_a_card_web.png | clean |
| 4 | a card placed, HINT on (the HINT tag) | 4_card_placed_hint_on_godot.png | 4_card_placed_hint_on_web.png | clean |
| 5 | his turn, the ? strip (knockdown) | 5_his_turn_q_strip_godot.png | 5_his_turn_q_strip_web.png | clean |
| 6 | after a Read: Single Leg uncovered, the answers | 6_after_read_answers_godot.png | 6_after_read_answers_web.png | clean |
| 7 | TEST 1.5: the Guard beside Basic Cover, the meters row | 7_guard_test15_godot.png | 7_guard_test15_web.png | clean |
| 8 | EDIT HUD: the fight log moved, your panel scaled 116% | 8_edit_hud_godot.png | 8_edit_hud_web.png | clean |
| 9 | HOW TO PLAY | 9_how_to_play_godot.png | 9_how_to_play_web.png | clean |
| 10 | the end screen (YOU WIN, KO round 1) | 10_end_godot.png | 10_end_web.png | clean |

The edge check (stills_godot.json): no piece past 1920 x 1080, no panel over the men. The game's bout states match the page's exactly (the same
log lines in both fight logs, the same odds, the same answers). Nothing sits on or near the men (the position box and the log are in the stage
corners, as on the page).

## Where the game differs from the page, and why

- **THE GAUNTLET is not ported.** It needs engine/run/run.mjs + run_rules.json (the run's deck, offers, purses, boosters) as a new GDScript rules
  module with its own fixture test - a rules port outside this brief's phase A list. The pick screen shows no GAUNTLET button (no dead button).
  Proposed as its own task (MMAPORT4: run.mjs + the gauntlet screens).
- **BACK** on the pick screen (and Esc there) closes the screen: the page is a browser tab, the game needs a way back to the title.
- The RESET ALL confirm is a second click on the same button (the page uses the browser's confirm box).
- Settings live in user://pc_settings.json (HINT on / off, the chosen rules, HOW TO PLAY seen), as the page's localStorage.
- The men are drawn at full opacity at once (the page fades them in over 0.28 s; a translucent body showed its joints).
- The stills are taken after the play-out (instant), so the page's ribbons that stay up with ?freeze=1 (e.g. BACK UP in still 6) are not in the
  game's still; in play the game shows the same ribbons.
- Text widths: Godot's Bebas / Barlow render a little narrower than the browser's; long lines in two-column answer rows are clipped where the page
  puts an ellipsis.
- The page's version tag (v0.607.1) and its changelog hover are shown as they are: the screen is that page.

## LOOKAHEAD time per decision (this PC, headless)

MMADUEL LOOKAHEAD COMMIT: 2,375 decisions over the five bot sets (v12, v13, v13_levers, v14, v15), median 32.6 ms, max 282.9 ms (another run
28.9 / 278.2). The screen runs the bot between its own play-out steps; a 0.3 s worst case is under one event's delay.

## Notes from the run (decided without asking)

- Worked in the worktree and branch the launch line named. The watchdog read AMBER every time (E: 19.4 GB free, under the 20 GB line; CPU 45-47 C);
  AMBER allows Godot jobs. Every Godot run went through godot_slot; one at a time; no node process beside them except the short dumps and check_web.
- My first screen-test run hung after a parse error (a SceneTree test that never reaches quit()). I stopped that Godot by PID (50624) after 15
  minutes; every later run carries --quit-after 3000, and the screen test now awaits one frame before its checks (the scene's _ready).
- MDState / MDRules (owned) got one optional hook each (on_log); the match tests prove nothing changed.
- No .gd.uid files for the new scripts: headless --script runs do not write them; Godot writes them on the next editor import.
- The page server for the web stills ran on port 8806 (not 8796, which other workers use) and was stopped by PID after the stills.
- tools/run_tests.sh: only the TESTS line changed (+ mmaduel_screen_test mmaduel_data_sync_test). scripts/ui/TitleScreen.gd: one item line.

MMAPORT3 DONE
