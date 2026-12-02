# GODOTFIGHT2 - the fight screen in the .exe, second pass: the men MOVE, the moments have effects (S596)

The game screen (TITLE > NEW FIGHT) now plays the fight the way fight4.html does: every beat is a flipbook of its run's
frames at the page's pace, slips / blocks / rolls and trades are one scene drawn from the two one-man layers, a knockdown is
the fall + a big count + the get-up (or the count to 10), the corner picture covers the ring between rounds, and every fight
moment has its own effect. Rules, bot, HUD and the flow did not change (scripts/rules/fight4 not touched).

## Files (lines; none over 500)
- scripts/ui/fight4/Fight4Ring.gd (309) - rewritten: the flipbook (play_scene = the page's playScene, 75 ms a frame, a
  knockout at its own clock, a get-up at 0.4x), the layer scenes (play_plan / draw_step = drawPlan, draw order from the take's
  front letters), slideM ported, idle, the count, the corner picture, the frame check for the tests.
- scripts/ui/fight4/Fight4Show.gd (177) - new: what the ring plays for each line (playNew's punch branch, playTrade,
  playAnswer, koRuns, the steps and clinch) + which moment fires; isTrade / outOf moved here from the screen.
- scripts/ui/fight4/Fight4Layers.gd (261) - new: port of fight4_layers.js (tradePlan, answerPlan, the carry-in, the way back
  to the guard, the STOP table for blocks, posIn, frontOf).
- scripts/ui/fight4/Fight4Fx.gd (137) + Fight4FxLooks.gd (384) - new: port of fx.js, one look per moment.
- scripts/ui/fight4/Fight4Pics.gd (285, generated) - every run the screen can play: source run, contact, frame times.
- scripts/ui/fight4/Fight4LayerData.gd (430, generated) - the 222 layer rows, the men's spots per pair run, the front letters.
- scripts/ui/fight4/Fight4Screen.gd (467, was 497) - calls Fight4Show instead of one picture a beat; the corner picture on the
  corner; the react window's moment. Space / Enter still CONTINUE; the bot still thinks on its Thread.
- tests/fight4_screen_test.gd (160) - the RUNS line; every third answer a Trade (so the trade scene plays); fails on a missing
  frame, on fewer runs than punches, or on no trade / answer scene.
- tools/fight4_still.gd (241) - stills (e) - (j) and the film mode.

## Pass lines
- `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3` (bot decisions=33, worst 255 ms on the thread)
- `RUNS missing=0 played=61 punches=62 trades=6 answers=15 fallbacks=5 knockdowns=0` (seed 4242, scripted player; the first
  run of the same seed before the Trade rotation played a knockdown: `knockdowns=1`, missing=0)
- `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`
- The 5 fallbacks are the page's own: a blocked overhand / uppercut has no measured stop (fight4_layers.js STOP), so it plays
  the punch's run alone, as on the page.

## Art and pack size
- assets/fight4/men/: 2,526 pair frames (the 266 runs the fight4 rules can reach through runFor / koRuns / steps / clinch /
  guard - listed from frames.json with the page's own rules; the overhand plays the rear hook's frames as on the page).
- assets/fight4/men/layers/: 2,546 one-man frames (222 rows: each attack run for its own man and the other man's reaction to
  every landed run, the four answer takes at each range, the guard).
- assets/fight4/corner_scene.webp (the page's img/corner picture).
- Source 85 MB on disk. Imported LOSSY (quality 0.85; the lossless import was ~4x the source): the pack holds 74.0 MB for
  assets/fight4/men + the corner picture, of which ~61 MB is new (the 216 frames GODOTFIGHT1B shipped stay as they were).
  Under the 160 MB cap. Every picture is load("res://...").

## Stills (hidden desktop, 1920x1080) - ops/previews/s596_fight4b/
fight4_a_lead, b_answer, c_react, d_end, e_knockdown_count, f_crit, f_kd, f_missed, f_broken, f_hurt, f_open, f_leadme,
f_leadhe, f_warn, f_point, f_feint, g_corner, h_slip_contact, i_trade_contact, j_cross_landing (.jpg), and exchange.mp4
(18 s of a bout at the game's pace, Godot's movie writer at 24 fps, 1280 wide).

## Fixed after looking
- CRITICAL: the comic star sat on both faces and hid the punch landing - now smaller, see-through, above the contact and gone
  after 0.7 s; its white flash and rays toned down.
- DOWN!: the red flash washed the whole ring at its peak - flash halved.
- The referee's lower tape ran over the top of the plates - moved up into the ring.
- A moment's lead-tab motion could be overridden by the one before it (the tab stayed half see-through) - the last tab tween
  is killed first.
- The heartbeat line was thin - thicker.
- The trade scene fell back for every trade: only the attacker's layer of each landed run had been copied - the other man's
  reaction rows added (46 rows, 488 frames).
- The film first came out at ~4 pictures a second (PNG saves) - remade with Godot's movie writer at a fixed 24 fps.

## Decisions
- The moment's WORD goes on the lead tab (which moves its own way per moment); the ring gets only shapes - no text on or near
  the men. fx.js put the big title over the ring centre; on this screen that is on the men.
- The count is a number at the left of the ring (beside the men, never on them): 1..8 then the get-up, or 1..10 when the
  bout ends there.
- The kd effect fires at the fall (between the punch's contact and the fall), not at the KNOCKDOWN line after it.
- CRITICAL fires when the punch lands; the reaction window that follows does not play it twice.
- Idle (between exchanges) is the guard picture with no slide, as the page's idle().
- Tests run at pace 0: nothing waits and no picture loads; each frame of each run asked for is checked on disk instead.

## What the page still has that the screen does not
- The ringside line panel, his-picks / habits panel and the guide.
- Sounds.
- Versus a second human, other seat bots, the version / changelog line.
- The fx.js big titles over the ring (moved to the lead tab on purpose, see Decisions) and the card badges (FX.badges).
- The trade / answer scenes' film-tool hooks (window.f4Trades etc.).

GODOTFIGHT2 DONE
