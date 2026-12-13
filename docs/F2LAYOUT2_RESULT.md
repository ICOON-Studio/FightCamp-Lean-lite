# F2LAYOUT2: the new fight's screen in the .exe, in the new layout (S622, 13 Dec 2026)

The game's fight now looks and says what the page of TEST 3.6 does. The 3D cage fills the window, every panel stands on an edge, our
holo is beside each man's bar, nothing lies over anything else and nothing lies over the two men in any place. No rule, card or number
changed; scripts/rules, scripts/fight3d, proto/ and assets/data are untouched. **The owner closes it in the .exe.**

RESULT: tools/fight2_stills.gd on main's screen -> FIGHT2 STILLS bounds=1 overlaps=43 (32 moments)
RESULT: tools/fight2_stills.gd (32 moments: the page's 20, and 12 more) -> FIGHT2 STILLS bounds=0 overlaps=0
RESULT: tools/fight2_stills.gd bout=kick,box,25 bout=wres,box,28 -> 3283 pictures of two whole bouts read, 2 with a hand or a head over the round's lines
RESULT: tests/fight2_screen_test.gd on main's screen -> FIGHT2 SCREEN: 3577 checks, 969 failures
RESULT: tests/fight2_screen_test.gd -> FIGHT2 SCREEN: 5481 checks, 0 failures
RESULT: tests/fight2_beats_test.gd -> FIGHT2 BEATS: 13201 checks, 0 failures
RESULT: tests/fight2_view_match_test.gd -> FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures
RESULT: tests/fight2_rules_test.gd -> FIGHT2 RULES: 31 checks, 0 wrong
RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=526 exempt=43 raw=347 over=0 new=0 shrunk=2
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=1 (RED, the known line: scripts/freeplay/FreeBoxer.gd)

## What moved where
| What | Was | Is |
|---|---|---|
| The cage | a band 640 high | the whole 1920 x 1080 window, the edges darkened so the words read |
| The two men | 476 and 400 px tall, boxes measured | 680 and 575 px standing (the blue man is the taller and stands nearer); about 1.7 times as wide on the ground |
| The camera | his two picks, widened when a head met the panel | the same two places, now turned and zoomed so both men fill the clear part, all the way down and up again |
| Each man's plate | a box 560 wide | slim, in his corner: name, style, health, breath, three lines, marks |
| Our holo | not on this screen | at the edge of each corner: head amber, red at 7; body when Winded; legs with a Dead Leg |
| The round | a box of four lines | three lines top centre: round and place; six turn marks and what the bell does; damage, time on top, who leads |
| The Lock | two blocks, always on the ground | one row, only when it can matter; the men move down for it |
| The log | a panel, always open | the last three lines; WHOLE LOG opens it |
| This turn's cards, the buttons | a bar over the hand | small tiles and buttons, low right |
| The hand | 296 px | a 158 px row; on your turn the card pointed at stands up with its whole text |
| His attack | a box on the right | the question low over the hand, two or three large choices: price, chance, what it leaves you |
| Patience, Switch the Attack | a window over both men | the cards lie where the hand lies |
| STOPPED, KNOCKDOWN, THE BELL | at the men's feet | in the gap over the hand |
| The end of the bout | a window over both men | a strip along the bottom |
| A tooltip | over the card, often over a man | on the left or right edge |

The stripes are the page's: what the card or button pointed at takes from his health, your breath, the Lock and the knockdown count.

## How it was checked
- The 20 moments are the page's own bouts: docs/f2layout2/moments.json holds the fighters, seed and picks from
  `layout_check.mjs --list`, and the game plays them. The numbers, cards and words match still for still. I opened all 20.
- The men's boxes are read from every bone as drawn, with the flesh round it, for two seconds at each moment.
- Waiting men hide faults, so the tool also plays whole bouts and reads every third picture. First run: 24 bad pictures of 3266. That
  found a raised arm outrunning the lens and the near fence's pad across the face of a man knocked down by the wire. Both fixed.
- The screen test reads the new layout at every decision: what the holo lights, the nine blocks, the turn marks, what each answer
  leaves you, no cut words, nothing over anything, nothing in the men's part of the screen.

## Where the game still differs from the page
1. The men: the blue man is drawn taller than the red one (two different bodies); on the page they are the same height.
2. The camera keeps his low side-on ground view. The page looks down from above.
3. After a knockout the standing man is about 580 px tall: the lens draws back to keep the man on the canvas whole.
4. A card that would be unlocked by the one pointed at says CAN BE PLAYED over its reason. On the page the reason covers it.
5. An answer card with a two-line note leaves its own words out (the page shows half a line). They open on the left edge.
6. No phone layout: this is the PC game.
7. In a window wider than 16:9 the frame stands in the middle with dark sides, as before.

## Seen, not fixed (not this task)
- The clinch still shows two men at close range, not holding each other, and nobody swings on the ground (FIGHT2PORT3C's list).
- A man knocked down by the fence can lie with a hand through its pad.
- While his turn plays out, your hand and the grey buttons already show the state after it (the page does the same).

## Not checked
A real mouse (the tools send the pointer's signals to the cards), the sound, the frame rate, and the exported .exe itself.

## Files
- New: F2Lens.gd (the camera, taken out of F2Play.gd), F2HudMid.gd (the round, the Lock), F2HudSays.gd (the words that are worked out).
  Rewritten: F2Hud, F2HudMen, F2HudHand, F2HudAsk, F2Bar. No script over 499 lines. They have no .uid file yet, like F2Play.gd.
- Not in the brief's OWNS: tests/fight2_screen_checks.gd, the second half of the screen test (its 500-line rule).
- docs/f2layout2/: game_<name>.png (the 20), film_kick_box.mp4 (standing, 108 s), film_wres_box.mp4 (goes to the ground, 133 s), a
  contact sheet of each, moments.json. The folder has a .gdignore so Godot does not import it.

F2LAYOUT2 DONE
