# HUDC3 - the .exe fight screen, look C round 3 (S597)

Brief: ops/research/TASK_HUDC3.md. Spec: critic 2's list to 10/10 (docs/hudc2/exe_critic2_review.md) and, first, the owner's
note on THE EXCHANGE tiles (3 Dec evening): "this is not clean at all need to show action reaction from both fighters".
Stills from the game's own window: ops/previews/s597_hudc3/exe/ (local). Sheets with the C mock on the left, in git at half size:
docs/hudc3/exe_compare_a, a945, b, c, lead, walk, crit_tiles, corner (.webp).

## FIRST - his note on the exchange tiles
| His point | Now |
|---|---|
| a. one tile = one beat with BOTH men | The tile picture is the pair at the moment, cut from the same pair frame the ring plays for that beat (Fight4Beats pic_punch / pic_move / pic_guard -> Fight4RingRuns.run_for / step_run, the contact frame of a punch, the last frame of a step; a feint or a punch not thrown shows the two men in guard at that range). Flipped like the ring (you on the left), the kit swap in career. Never a one-man card painting. |
| b. two short lines, one a man, in his colour | "IRON  OVERHAND  BLOCKED" / "YOU  BLOCK  STOPS IT"; "IRON  UPPERCUT  CRIT -26" / "YOU  SLIP  NO COVER". The name in his corner colour, the result in its tone (green good for you, red bad, gold crit). A long line steps down to 20 px, then drops the zone word (hover keeps all of it). "the same Block high" reads "Block". |
| c. a move and its answer share a tile | "YOU  STEP BACK  MID" / "IRON  STEPS IN  CLOSE" in ONE tile, the pair after the last step (still fight4_t_walk). |
| d. the "I," glyph | It was the "> " in front of the other man's line, drawn in the slanted type. Gone: the man's own name starts his line. The test fails a tile that still draws it (glyph_bad=0). |
| e. every tile has a picture; no tooltip stays open | Every tile has its pair picture (test: pics = tiles, 207 of 207). The hover panel now also closes when its control is hidden or freed by a redraw, or when the mouse has moved off it (Fight4Tip._process) - a redraw sends no mouse_exited, which is how his "Iron walks through it - Close" panel stayed open. |

## The critic's list, all ten
1. **Lead effect = a thrown glove above both heads.** A painted glove (mitt, thumb, white cuff, shine, dark rim) in the leader's colour, ~90 px on the stage, flies from the leader's side toward the other along the top-rope line, 3 speed lines behind it, 0.4 s ease-out, then a 0.35 s fade. Behind the men. Nothing lands on anyone: the starburst and shock ring on the head are gone. Numbers for NARRATE4 (web): y = HEAD_TOP - 72 ring px (the glove's lower edge ~40 ring px above the heads), x from C -/+ 300 to C +/- 260 ring px, glove 66 ring px, lines 70 / 110 / 70 px, 0.4 s, fade 0.35 s. Stills f_leadme, f_leadhe, a945.
2. **Crit moment.** In a real exchange (still fight4_q_crit_exchange, shot when the CRIT! slab came up mid-bout) the bottom is only THE EXCHANGE tiles, the crit tile gold-framed. The narrator says it as it lands: "Iron lands a CRIT: Uppercut -26 head" (never "waiting for the first exchange" after one). The burst lost its rays and the ring that framed the struck head: a small soft glow behind the head only (owner S562).
3. **His picks off the red pad**: one line on a dark plate (black 72 %) that hugs the words, right-aligned under his bar: "IRON'S PICKS 1 seen SLIP 100% - more on hover"; the read line moved into the hover.
4. **Grey captions readable**: Kit.CAP #c8cdd8, 16 px, on a dark plate: the LAST EXCHANGE / THE EXCHANGE header, the narrator's old / waiting line, the line under IRON THROWS, the corner words, the gauge words and "/ max", COMBINATION and PUNCHES n of 3 (16 px).
5. **Gauges**: pips 14 px (from 12).
6. **Holo rings**: 60 px (from 54) - "124" has room inside the rim.
7. **Hand caption**: "HAND - UP TO 4 - CLICK ORDER", 16 px on a dark plate (the rest on its hover); the combination slots end 12 px before card 1.
8. **Boots off the HUD**: the ring picture 10 px higher (Kit.RING_Y 155 -> 145).
9. **Corner screen**: no range tabs between rounds; a "+0" card is greyed with "you are full - nothing to gain" (its hover says the same); titles that fit ("Catch a breath", "Ice and towel").
10. **Result block 40 px after the last tile** (Fight4Tiles.row_end; at 5 tiles it stays at C's x 1270).

## Tests (all through godot_slot, headless)
- tests/fight4_screen_test.gd: FIGHT4_SCREEN failures=0 exchanges=16 rounds=2, with the new check tests/fight4_hudc3_check.gd:
  `HUDC3 tiles=207 pics=207 two_lines=123 glyph_bad=0 big_bad=0` (it went red while its own tile count was wrong, so it can read worse);
  TIPS builtin=0 overlap=0 outside=0 ring=0; HUDC2 replays=60 replay_bad=0 next_ok=81.
- fight4_ringside_test failures=0 cases=9; fight4_she_test failures=0; fight4_career_test failures=0; fight4_cardface_test failures=0.
- fight4_watch_test FAILS, not from this work: "tests/data was made with other rules (genTie, genClose, ... differ)" - its saved
  bout needs re-dumping with the current rules (node proto/twohands/tools/f4_two_bots.mjs ... save=tests/data). Main session.
- Parse (--check-only) clean on every file touched. Stills: tools/fight4_still.gd on the hidden desktop, 30 shots, 1920x1080 + his 945.

## Critic round 3 - NOT RUN from this console (main session)
Brief: docs/hudc3/critic3_brief.md (MATCH, READ, his marks incl. the tiles note, the list to 10). Review to
docs/hudc3/exe_critic3_review.md. Command for the main session (a fresh Opus critic, read-only):
`claude -p --model claude-opus-5-5 "Read docs/hudc3/critic3_brief.md and do exactly what it says."`
Bar: MATCH 8, READ 8, mark 06 ANSWERED. If under 8, its list is the next round.

## For the main session
- **Export the .exe** (`sh tools/export.sh`) so he can play round 3.
- NARRATE4 (web) gets the same glove numbers (item 1 above) and the same tile shape (both men, two lines).
- Untouched: Fight4CardFace.gd / Fight4CardArt.gd (CARDFACE), scripts/rules, the web page.

## Files
scripts/ui/fight4: Fight4Tiles (pair pictures, two lines, row_end, readable header), Fight4Beats (pic per beat, move + answer
share a beat), Fight4Tip (stale panels close), Fight4FxLooks (the thrown glove, the crit glow), Fight4Panels (picks plate,
narrator crit line + plate), Fight4Gauge, Fight4Holo, Fight4Hand, Fight4Answer (corner), Fight4Bottom (result block, range tabs),
Fight4Kit (CAP, RING_Y). tests/fight4_screen_test.gd + tests/fight4_hudc3_check.gd, tools/fight4_still.gd (q_crit_exchange,
t_block / t_crit / t_walk, step-back answers), docs/HUDC3_RESULT.md, docs/hudc3/.

HUDC3 DONE
