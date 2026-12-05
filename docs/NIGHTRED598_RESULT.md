# NIGHTRED598 - the nightly reds from the card fight (S600, 5 Dec)

Branch `nightred598` (origin/main merged in first, KICKFIGHT2 and RESOLVE1 included). Not merged to main.
Reproduced on the merged tree first (one headless run of the ten, through `ops/Tools/godot_slot.py`): 9 of 10 red; grey_reason
passed that run but failed on the 5 Dec nightly and on a later run of mine (it was flaky, cause below).

## RESULT lines (each test run alone, headless, godot_slot, after the last edit)

RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=437 exempt=35 raw=29 over=0 new=0 shrunk=0
RESULT: tests/grey_reason_test.gd -> PASS grey_reason_test
RESULT: tests/no_pronoun_test.gd -> NO_PRONOUN failures=0
RESULT: tests/sound_bank_test.gd -> SOUND_BANK checks=512 failures=0
RESULT: tests/side_panel_test.gd -> SIDE_PANEL failures=0
RESULT: tests/corner_bar_test.gd -> CORNER_BAR failures=0
RESULT: tests/one_look_test.gd -> ONE_LOOK pages=55 failures=0 waiting_for_training_k=15
RESULT: tests/ko_continues_test.gd -> KO_CONTINUES failures=0
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0
RESULT: tests/first_hour_walk_test.gd -> FIRST_HOUR_WALK failures=0 minutes=30.5

Also green after the change (they load the files that moved): fight4_screen_test, fight4_career_test, fight4_rules_match_test
(FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15467 - the same log as the JS), fight4_she_test, fight4_overhand_runs_test,
golden_path_test (one run_tests.sh call, JOBS=2, all PASS).

## Per test: the cause, and which side was fixed

| Test | Cause | Fixed in | Why that side |
|---|---|---|---|
| palette_guard | 28 new card-fight / decks files wrote 283 raw colours | the game | House rule: colours live in Palette.gd. 149 named constants (one per value; F4_<FILE>_<NAME> where the file named it, DECK_<deck> for the deck colours, the rest by value) in a new Palette.gd section; each file preloads Palette. Palette.gd 160 -> 314 lines. |
| grey_reason | The card fight's buttons carry their help in Fight4Tip (meta, `tooltip_text` kept empty by his S596 rule: no engine tooltips); the test only read `tooltip_text`, so whenever the Guard card was grey at the check (you lead first, nothing in the slots: "needs a punch") it failed. Who leads first is the dice: flaky | the test | The game is right: the Guard says "NOT NOW - needs a punch" on its card and in its panel. The test now reads Fight4Tip's NOT NOW row - only that row, so a grey card-fight button with no reason still fails. 3 runs: the Guard case appeared twice and passed ("Card_guard \| needs a punch"). |
| no_pronoun | Fight4Kit.SHE, the S596 word map that makes a women's bout say she / her (tests/fight4_she_test.gd wants it) | the test | Two rules disagree: S354 "use names or do not use it" and S596's map (main session, after "makes him pay" in Lucy v Maria). The game ships the later call; the test names the map's 8 words as kept in Fight4Kit.gd ONLY. A she / her anywhere else still fails. **For the main session:** if he prefers names in a women's bout, Kit.say could map him -> the opponent's name instead. |
| sound_bank | Fight4Sound passes ids through its own wrapper (`Sfx.play(id)`, `Sfx.loop(BED)`); the scan allows a computed id only in FightSfx | the test | The wrapper is the card fight's lookup (it counts an id with no kept file in `missing`). The test now reads every id Fight4Sound can hand over (each play("..."), each punch_id return, the crowd bed) and checks each is a known event - 15 more checks (497 -> 512). |
| side_panel, corner_bar, ko_continues | "no fight view": since GODOTFIGHT4 fight night's Begin opens the card fight; these three measure the 3D fight view's HUD | the test | The view and its HUD are still in the code (the later 3D fight). Each test now opens it the way Begin did before (`BoutNight.fight_step "start"`), so its checks still run. **For the main session:** the player never reaches this view now; if it is retired, these three go with it (his call, not mine). |
| one_look | same "no fight view" in its fight-HUD page | the test | Same fix. 55 pages one look. |
| file_limits | 9 scripts over the limit | the game (splits, no limit raised) | F4Core 509 -> 495 (pure card / answer helpers -> new F4Pure.gd, F4Core keeps its names); F4Rules 510 -> 463 (the clinch roll -> new F4Clinch.gd); Fight4LayerData 933 -> 477 + Fight4LayerDataPos 463 and Fight4LayerDataW 540 -> 281 + Fight4LayerDataWPos 266 (POS and FRONT re-exported, LD.POS / LD.FRONT unchanged); Fight4FeetData 984 -> 12 + FeetDataM 497 + FeetDataW 487; Fight4Booth (its bb / esc wrappers gone, BK.bb direct); Fight4Hand 501 -> 471 (step_button -> Fight4HandLay); Fight4Screen 500 -> 498 (_clear = the HUD's); Main.gd 470 -> 469 (one comment onto its line). |
| first_hour_walk | Walked the old fight (Begin, three rounds of shouts, two corner calls) and checked the old Why ("Your plan") | the test | Now as he plays it: Begin opens the card fight, the house bot plays her corner at pace 0 (as golden_path does - the walk cannot pick cards), CONTINUE books it, the headline card, the result page. The Why it checks is the one the result page shows (F4Read.why: "The opponent's Left Hook did the work: 4 landed, 43 damage." ...): the card fight has no plan lines to credit (GODOTFIGHT5 hides them). Fight by minute 22.9, Why by 28.5, the second walk-in signed. **Note:** FIGHT_S (the clock's 210 s for fight night) is still the old fight's estimate - a card fight played by hand takes longer; I did not invent a number. |

## The generated tables: tools still write them

Fight4LayerData*.gd and Fight4FeetData.gd are GENERATED. `tools/layerdata_io.py` reads the pair (<name>.gd + <name>Pos.gd) as the one
text the single file held and writes it back split; exchflow_close.py, exchflow_fix.py, layerdata_roots.py, pics2d_women_set.py
and ops/Tools/cascadeur/overhand1|2/install.py now go through it (their regexes over RUNS / POS / FRONT are unchanged).
pics2d_life_feet.py writes FeetDataM / FeetDataW / FeetData. Checked: read() of the split pair == the old single file, byte for byte,
for both tables; `python tools/layerdata_roots.py` (dry run) reads it: changed=0.

## 5. Why the 4 Dec suite took 137 min

No test grew. Every test was slower by the same kind of factor (move_mastery 1 -> 575 s, knee_calm 17 -> 789 s, exchanges
507 -> 2502 s; total test time 10,869 s on 2 Dec, 32,382 s on 4 Dec, 6,851 s on 5 Dec). pc_health_history.log at 05:00 on 4 Dec:
RED, E: 6.8 GB free, writes 918 ms; RED / AMBER at CPU 80-96% until 07:17; heat_governor.log suspended test Godots (05:13 pid 57372).
The 5 Dec nightly ran in 30 min. Not a hang, not a defect in a test.

## No look change: the proof

The launch rules for this run were Godot headless only, so no windowed before / after still was taken (the main session can take
the pair with `tools/cardface5_still.gd` on the hidden desktop). Instead, mechanically: in every file the colour move touched,
each `Palette.<name>` was replaced by its definition text and the file compared with origin/main:

```
DeckCards.gd: IDENTICAL
DeckPanel.gd: IDENTICAL
DecksData.gd: IDENTICAL
DecksScreen.gd: IDENTICAL
Fight4Answer.gd: IDENTICAL
Fight4Booth.gd: 19 lines differ (first 268: c_head.text = BK.bb(str(d.get("text", "")), "card"))
Fight4BoothHist.gd: IDENTICAL
Fight4BoothKit.gd: IDENTICAL
Fight4Bottom.gd: IDENTICAL
Fight4CardSeat.gd: IDENTICAL
Fight4Fx.gd: IDENTICAL
Fight4FxLooks.gd: IDENTICAL
Fight4Gauge.gd: IDENTICAL
Fight4Hand.gd: 31 lines differ (first 281: var b := Lay.step_button(str(MV_N[x]).to_upper(), why if why != "" els)
Fight4HandLay.gd: 30 lines differ (first 163: )
Fight4Holo.gd: IDENTICAL
Fight4Hud.gd: IDENTICAL
Fight4HudCall.gd: IDENTICAL
Fight4Kit.gd: IDENTICAL
Fight4LookC.gd: IDENTICAL
Fight4Over.gd: IDENTICAL
Fight4Panels.gd: IDENTICAL
Fight4Resolve.gd: IDENTICAL
Fight4ResolveKit.gd: IDENTICAL
Fight4Shadows.gd: IDENTICAL
Fight4Watch.gd: IDENTICAL
Fight4WatchBar.gd: IDENTICAL
Fight4WatchPick.gd: IDENTICAL
```

The three that differ, differ only by the splits (Booth calls BK.bb / BK.esc directly; Hand's step_button moved to HandLay - its
body is identical to the old one, checked). Two value-equal rewrites: `Color(r, g, b, <expr>)` -> `Color(Palette.X, <expr>)`
(Godot's Color(color, alpha)), and Fx's `Color(1, a, a)` -> `Color(Palette.F4_FULL, a, a)` (F4_FULL := 1.0).

## Worktree note

The seeded worktree had no import of the frames merged from main (assets/fight4/*/..._crit_*.webp have no .import in git), so
fight4_screen_test failed on "runs with frames not found" until a headless `--import` (through godot_slot). Not committed:
the .import files it made. If the .exe export or a fresh checkout misses those frames, that is the cause.

NIGHTRED598 DONE
