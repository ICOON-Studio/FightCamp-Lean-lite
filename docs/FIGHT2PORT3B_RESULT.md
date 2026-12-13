# FIGHT2PORT3B - the new fight's screen in the game (S621)

The .exe can play the new fight: title > PUNCHER'S CHANCE - THE NEW FIGHT. Same rules, same words, same order as the page; the two
men stand and lie in our 3D cage where the rules put them. A bout on a seed is the page's bout on that seed: Wrestler v BJJ, amateur,
seed 21 is 36 decisions on both, and the stills below are the same decision of the same bout on the page and in the game.
The web page is a test bench; this is the first build of it in the product. The men do not play the exchanges yet (FIGHT2PORT3C).

## For whoever merges
1. **The .exe still opens on the OLD fight.** TitleScreen.opens_on_fight starts scenes/mmaduel/PunchersChance.tscn over the title on
   every launch, so the new item is seen only after leaving that (its GYM CAREER line or Esc). The brief did not ask to change it.
   Deciding line: scripts/ui/TitleScreen.gd, _open_pc.
2. tests/fight2_screen_test.gd is NOT in tools/run_tests.sh (not an owned file): add `fight2_screen_test` to its TESTS so 05:00 runs it.
3. Files beyond the OWNS list, all new: the helpers the brief allows (F2HudMen, F2HudHand, F2HudAsk, F2Deck) plus F2Kit, F2Bar, F2Show,
   F2Fx, and tests/fight2_screen_checks.gd (the 500-line rule); assets/fight2/cards/ (66 paintings + their .import files).
   Palette.gd and PC3D*.gd are untouched.

## Files (lines)
| File | Lines | What it is |
|---|---|---|
| scenes/fight2/Fight2.tscn | 13 | the scene |
| scripts/ui/fight2/F2Screen.gd | 371 | the flow |
| scripts/ui/fight2/F2Show.gd | 249 | one thing that happened, on the screen |
| scripts/ui/fight2/F2Ring.gd | 210 | the picture: six calls on the 3D cage, the sounds |
| scripts/ui/fight2/F2Hud.gd | 273 | log, his hand, tiles, buttons, the dead-turn line, piles |
| scripts/ui/fight2/F2HudMen.gd | 246 | both men, the middle, the Lock rows |
| scripts/ui/fight2/F2HudHand.gd | 211 | the hand, one card, the lit cards |
| scripts/ui/fight2/F2HudAsk.gd | 153 | the ask box, the pick box |
| scripts/ui/fight2/F2Tip.gd | 184 | the hover panel |
| scripts/ui/fight2/F2Fx.gd | 80 | numbers and stamps |
| scripts/ui/fight2/F2Bar.gd | 58 | a bar / pips that move to their value |
| scripts/ui/fight2/F2Menus.gd | 277 | fighter screen, How it plays, the end |
| scripts/ui/fight2/F2Deck.gd | 140 | cards, numbers, perks in the menus |
| scripts/ui/fight2/F2RunScreens.gd | 243 | the road, the reward |
| scripts/ui/fight2/F2Kit.gd | 346 | colours, type, boxes, paintings |
| scripts/ui/TitleScreen.gd | +6 | the first item; the present one unchanged under it |
| tests/fight2_screen_test.gd, fight2_screen_checks.gd | 473, 76 | the test |
| tools/fight2_stills.gd | 190 | the stills |
| tools/fight2/dump_art.mjs | 30 | reads the art tables, the four fighters' lines, the powers and the six rule boxes out of the page (`--check` = still the page's) |

## What each page function became
| Page | Game |
|---|---|
| app.mjs start, pump, choose, finish, runOn, menu | F2Screen start, pump, choose, finish, run_on, menu |
| app.mjs show | F2Show.event (+ _hit, _place_event) |
| app.mjs pop, stamp, spot | F2Fx.pop, stamp, spot; F2Ring.spot (the 3D man's own head / ribs / thigh) |
| app.mjs tip, labels, hisTip, the hover | F2Tip.show_for, labels, his_rows, card_rows; F2HudHand.light |
| app.mjs keys | F2Screen._unhandled_key_input (1-9, Space, Esc asks "Leave the fight?") |
| hud.mjs hud | F2Hud.render |
| hud.mjs man, where, lockRow | F2HudMen._man, _middle, _lock |
| hud.mjs face, askBox, the pick box | F2HudHand.face; F2HudAsk._ask, _pick |
| screens.mjs buildScreen, rulesPanel, endScreen | F2Menus.paint, open_rules, open_end |
| run.mjs roadScreen, rewardScreen | F2RunScreens.road, reward |
| scene.mjs sync, place, strike, move, finished, wait, sound | F2Ring, the same names |
| scene.mjs artOf | F2Kit.art_of on assets/data/fight2_art.json |
| localStorage f2_build (+ f2_speed), f2_run | <save_dir>fight2_build.json, fight2_run.json |

## Where the game differs from the page, and why
- **8 or more cards:** the cards get narrower; on the page they overlap and the next card hides the damage number.
- **Long card words** shrink (17 to 13 px) so the last line is not cut; on the page Heavy Hips loses its last line.
- **Lock rows** are 60 px high, not 86 ("he taps at 6" stands beside the title): with two rows the middle panel hid the head of the man on top.
- **Ground camera:** his "B low side-on", 10% wider and looking a little higher, so both heads are under that panel. Done in F2Ring, on PC3D's lens.
- **Stamps** (STOPPED, KNOCKDOWN ...) sit at the men's feet: at the page's height they covered both heads.
- **Numbers** pop on the 3D man where the hit lands, not at a fixed spot.
- **Dead-turn line** starts right of the pile count, not centred on the screen, so a long one does not run over it.
- **A perk's hover** says what the perk does; the page says only "Perk".
- **A man's mark on the road** adds the word NEW beside "4 -> 5"; the arrow is "->" (our typefaces have no arrow sign).
- **Colours** are the nearest names in Palette.gd (the palette guard allows no loose colour): blue, purple and the panel tones are a shade off.
- **Back** on the fighter screen goes to the title. The title line reads "the new fight", without the page's TEST number.
- **He thinks beside the picture** (a worker thread, same generator, same choice): a Champion's move costs 50-130 ms, too long for a frame.
- **A window wider than 16:9** (a maximised window with the taskbar is one) shows the frame in its middle, dark on both sides.
- **The clinch** shows as the close range: two men holding each other is FIGHT2PORT3C's.
- No difference in the RULES was found.

## Not built: FIGHT2PORT3C, the men play each exchange
`F2Ring.strike`, `move` and `finished` wait 260 ms and return. What each event needs (card by card: the map in TASK_FIGHT2PORT3C.md):
| Event | Now | Needs |
|---|---|---|
| hit (standing) | number, bar, sound | the card's punch / kick / knee / elbow take, landed; on the guard when `less` > 0 |
| hit (on the ground) | number on the man | a ground strike from the place held |
| stop (a strike) | stamp | the same take missing + his slip / roll / block (hooks and the overhand: roll) |
| stop (shot, clinch, hold, pass, sweep, escape) | stamp | a stuffed attempt; none owned standing |
| ground: shot, trip, slam, matreturn | the men are laid in the position | double leg / body-lock throw from the feet, at real speed |
| ground: sprawl, pull, catch | same | sprawl to top; pull guard; caught kick to top |
| ground: up, back, pass, hips, shrimp, sweep | a blend from place to place | the pass, the back take, the hip escape, the sweep |
| ground: knockdown + down | stamp, then the position | the fall on the shot's own contact, then guard |
| stumble | log line | a stagger |
| lock | the Lock row jumps | armbar / triangle / choke / squeeze, held |
| stand: getup, letup, tear | the pair stands at once, walks to the middle | technical stand-up; stand away |
| step in / out / lean / knocked, push | the pair walks to the range (2.00 / 1.75 / 1.40 m) | fine as it is; a shove for push |
| clinch, free | close range | the tie-up and the break |
| fence | the pair walks to the fence | fine as it is |
| play: shoulder-feint, buck | tile | the feint; the buck |
| over | the result | the winner's take; the tap; the man who stays down |

Seen while filming, not fixed (PC3D / RopeFade, outside this task): a faded cage post can stand dark beside the men when the pair ends near a corner of the cage (game_ask.png, left).

## The stills (docs/fight2port3, page_* = before, game_* = after; every one opened)
Same fighters, seed and picks for each pair, 1920 x 1080, BOUNDS 0 on all twelve.
| Still | Checked |
|---|---|
| fighter | four fighters, deck with the gold ones, every card, numbers, perks, levels, opponents: the page's words |
| turn | a full hand standing; both men head to feet, nothing over their heads |
| tip | the hover panel above the card it is about; the two cards it helps lit, "NO ANSWER" and "+2 DAMAGE" on them |
| ask | the hint headline, what he paid, 75%, three answers with prices; his card a "?" tile; the log reads the hint |
| ground | both Lock rows, "Side control" red, the Deep Breath warning on the card; both bodies clear of the panel (your head is behind him) |
| nomove | the line names both cards and the two answers; End turn framed |
| his | HIS HAND with the prices; Lock 2 of 6 |
| pick | Throw away what you do not need (extra) |
| end | 29 to 28, the round table, tightest Lock, best turn |
| road | bout 1 won, bout 2 now, 4 -> 5 twice, NEW on the card |
| reward | one card picked, 2 points spent, On to bout 2 open |
| title | the new item first, the present one under it (extra) |

Also played live on the hidden desktop: 53 picks with real mouse clicks at 2x speed against a Champion, into round 3, then Leave and Back;
every click did what it said. 2,561 frames in 75 s at ~38 fps with the film tool saving pictures; the cage takes about 4 s to load at the first bout.
Not checked: how it sounds (the tools run without audio), and the feel. He closes it by playing the .exe.

## Tests
- Red first: "FAIL the scene exists: res://scenes/fight2/Fight2.tscn", 1 check, 1 failure (commit fbff0cfdf).
- Five mutants, each caught: a wrong price on a card (279 failures), his card named in the log (16), no dead-turn line (9), another bot
  generator (2), a third copy allowed (2).

RESULT: tests/fight2_screen_test.gd -> FIGHT2 SCREEN: 2516 checks, 0 failures
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3898 checks, 0 failures
RESULT: tests/fight2_rules_test.gd -> FIGHT2 RULES: 31 checks, 0 wrong
RESULT: tests/fight2_view_match_test.gd -> FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures
RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=521 exempt=43 raw=347 over=0 new=0 shrunk=2
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=1 (RED, not from this task: scripts/freeplay/FreeBoxer.gd at 610 lines, as on the base commit; every fight2 file passes)

Also run because the title was touched: tests/credits_test.gd -> CREDITS checks=14 failures=0; tests/freeplay_test.gd is RED with the base title too
(one or two of its walk checks fail, run to run: "W did not walk him in", "A did not circle"); its title check passes (961 px of 1080).

FIGHT2PORT3B DONE
