# GODOTFIGHT1B - the fight4 screen in Godot (S596)

The open-exchange fight (fight4.html, rules in scripts/rules/fight4 from GODOTFIGHT1A) is now a Godot screen: TitleScreen
> NEW FIGHT ("against the house bot", after QUICK START) adds scenes/fight4/Fight4.tscn as a child of main; BACK frees it.
Main.gd not edited.

## Files (lines)
- scenes/fight4/Fight4.tscn (12) - a full-rect Control, script Fight4Screen.gd
- scripts/ui/fight4/Fight4Screen.gd (497) - state, flow coroutine, bot on a Thread, beat playback 0.4 s a beat, redraw
- scripts/ui/fight4/Fight4Hud.gd (340) - score bug + lead tab, two plates (head/body bars, stamina, guard, chips), range pills, beat row
- scripts/ui/fight4/Fight4Hand.gd (353) - your lead: combination slots, move tiles, THROW, the hand of cards with odds
- scripts/ui/fight4/Fight4Answer.gd (240) - his coming punches, the answer cards, react (counter / hurt / bank) and corner cards
- scripts/ui/fight4/Fight4Beats.gd (327) - port of exTiles / lanesHTML: the beat cells and the AFTER column
- scripts/ui/fight4/Fight4Kit.gd (268) - colours, labels (14 px floor), boxes, buttons, the card and slot widgets
- scripts/ui/fight4/Fight4Over.gd (105) - the pick panel (Silk / Iron / Ghost each side, bot level 1 / 2) and the end panel
- scripts/ui/fight4/Fight4Ring.gd (89) - ring picture + the men (one frame per run, slid to the range as slideM)
- scripts/ui/fight4/Fight4Pics.gd (250) - generated: run name -> frame file
- assets/fight4/ (5.7 MB): 20 card pictures, ring_bg.webp, men/ (one frame per run; knockout runs their last frame)
- tests/fight4_screen_test.gd (141), tools/fight4_still.gd (100)
- scripts/ui/TitleScreen.gd: one menu line. tools/run_tests.sh: the two test names added at the end of TESTS.
- export_presets.cfg: not changed - no raw .json is read; every picture is load("res://...").

## Pass lines
- `FIGHT4_SCREEN failures=0 exchanges=23 rounds=3` (bot decisions=25, worst 241 ms on the thread, screen never blocked; BOUNDS
  checked at the pick, the first lead / answer / react / corner / continue, and the end - every control inside 1920x1080)
- `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`
- `FIGHT4_RULES_EDGE failures=0 bouts=54 hands=2 lines=5683`
- `FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2475` (level 1 66.5 ms a decision, level 2 237 ms)
- scripts/rules/fight4 not touched.

## Stills (true 1920x1080, hidden desktop, borderless window)
ops/previews/s596_fight4/fight4_a_lead.png, fight4_b_answer.png, fight4_c_react.png, fight4_d_end.png

## Fixed after looking at the stills
- The capture was 1920x1009 (title bar): the still tool makes the window borderless 1920x1080, so the bottom row is seen whole.
- Beat row: "AFTER" ran into the right-aligned "round 1 - exchange 2 of 10" - column headers left-aligned.
- Move tiles: unavailable moves were shown grey with cut text ("Circle out - only off the ropes, ...") - now only moves you can
  take are shown, as on the page; a grey one only for full / stamina.
- Card bottom lines were cut ("COMBO: after the Bod...", "does not reach from ...") - now "COMBO: crit +10", "too far from Mid";
  the four stat rows were tightened so the line sits inside the card.
- Trade answer: three punch buttons truncated ("Check Hc") - now two, with short names (Hook, Check).
- Feint card: its "?" glyph sat on the STAMINA pill - now "?!" at the left of the picture.
- End: the panel hid the ring and the men snapped back to the guard - the knockout's last frame (the man down) stays, drawn
  twice as wide as the frame is, and the panel sits under the ring with a lighter dim. "knockout" capitalised; the line names
  both styles.
- Round change: the first exchange of a new round was labelled with the old round ("round 1 - exchange 10") - the rules flag
  END OF ROUND as a start; the row now starts after it ("round 2 - exchange 1").
- The lead tab word has a dark outline so it reads over the bar.

## Decisions
- Moves (step in / back / circle) are tiles under the combination slots, clicked into the combination like a card.
- A trade plays as separate beats, one picture each, not one double picture.
- The bot runs on a Thread; the screen awaits frames, so nothing freezes (level 2 takes up to ~1 s).
- Fight moments (CRIT, KNOCKDOWN, HE MISSED...) show as one word on the lead tab, pulsed - no FX icons yet.
- Space / Enter press CONTINUE.

## What the page has that the screen does not yet
- Answer-pack pictures (the *_ans_* runs) and the trade double picture; the fighters are one still frame a beat, no playback.
- The ringside panel, his-picks / habits panel and the guide.
- The knockdown and get-up sequence as several frames, the count; the corner picture between rounds.
- fx.js effects and icons; sounds.
- Versus a second human, seat bots other than the house bot, the version / changelog line.

GODOTFIGHT1B DONE
