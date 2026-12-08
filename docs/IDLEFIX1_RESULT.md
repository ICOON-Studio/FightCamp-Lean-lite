# IDLEFIX1 - the waiting fighters' shaky legs and erratic jumps (S608)

Brief: ops/research/TASK_IDLEFIX1.md. Branch `idlefix1` (worktree E:/FightCamp/wt/idlefix1, from origin/main 4100e9407). Not merged.
His words: "bothe fighters start to have shaky legs and their movement becomes erratic"; "watch the exe to see how fighters move so
bad on my other monitor". Prior research read: LIVEGUARD6_RESULT (the take, its cut into pieces), THINKLIFE1-5 (Fight4Life,
the marks, the click's walk home), REFHIT1 (a guard is never still, but the feet do not teleport), memory "motion not from stills".

## For the owner, in plain words
- **Why the legs shook (the .exe).** The waiting motion is one 20-second take of each man (hops, half steps in and out, a side
  step, breathing), cut into six pieces. The game picked a RANDOM piece every second or so, put each piece back on the man's
  mark, and started every paw, feint, step and pause from the take's very first picture wherever the man was. So 3 to 5 times
  every 10 seconds a man jumped from one stance to another in a single frame (legs up to 74 px, head up to 54 px): wide to
  narrow, tall to crouched, feet sliding.
- **Now.** Each man plays his take in one piece, in order, start to end and round again; a paw, feint, step or pause cuts in
  only at a moment where his stance matches the plain guard those moves start from, and is drawn where he stands. Measured: 0
  jumps in 4.3 minutes of waiting (it was 3-5 every 10 s). When the exchange starts he takes a quick 0.4 s walk back to his
  mark with the take's own pictures instead of popping there.
- **The page** never had the jumps (its waiting picture was a tiny 1-second bounce, both men in step, forever). It now plays
  the same take as the .exe (long and middle range; close range keeps the bounce), with the same walk home before an exchange.
- One thing to know: the take moves the men more than the old bounce did - each steps back and in again by up to a third of a
  metre over a few seconds. That is the round-4 take you approved, now played as rendered instead of chopped up.

## 1. Measure first (main, before any change)
Instrument (reads the pictures, not the loop's code): `docs/idlefix1/jump_measure.py`. For every change of picture of a man it
places both pictures as the ring does (Fight4Ring._life_draw: anchored at the row's first root, slid by dx, flipped, 700 px) and
reads from the alpha the legs (earth mover's distance of the lower 35 % of the body, column mass) and the head (top of the
silhouette), in screen px. A change is a SEAM when the two pictures are not consecutive in the source (same row k -> k+1/k+2,
or a piece's last picture -> the next piece's first). A seam is a JUMP when legs > 19.2 px or head > 19.7 px: the source take's
own frame-to-frame 95th percentile (legs 8.8 / head 9 picture px) x 1.5, in screen px.
Timeline: `docs/idlefix1/life_probe.gd` runs the game's own Fight4Life (men's set, the duel's styles out / press) at the ring's
30 a second. Page: `docs/idlefix1/web_probe.py` (headless Edge, the page waiting on the player's turn, the shown file and slide
every 1/30 s).

What it found (main):
- Game: `IDLEFIX1_JUMPS probe_main_10.txt changes=222 seams=26 jumps=5 per_10s=5.00 seam_max_legs=74.0 seam_max_head=37.9`
  worst: `life_lg5_red_24 -> life_lg_red_0 legs 74.0`, `life_in2_red_7 -> life_lg3_red_0 head 37.9`,
  `life_lg_red_0 -> life_lg5_red_0 head 23.3`, `life_lg_red_8 -> life_crossfeint_red_0 head 21.9`.
- The cause, from the data: life_lg .. life_lg6 are six consecutive pieces of ONE take (each piece's last picture IS the next
  one's first: legs 0 / head 0 apart), but
  1. `Fight4Life._rhythm_row` picked the base piece or a random one of lg2..lg9 every cycle (a mix of ranges of one take);
  2. every piece was drawn on its own first root (a 2-2.6 cm re-anchoring slide at each piece seam);
  3. `_hold` showed the take's FIRST picture (life_lg_<side>_0) whatever picture he was on;
  4. `Fight4LifeMarks.cut` (an answer, a follow, a mark answer) cut a piece mid-way (where the take had walked him up to 0.4 m off
     his spot) straight into a move / piece drawn on his spot;
  5. the wait moves (paw, feints, level, fidgets, marks, steps) are from the OLD guard take: their first picture matches only some
     pictures of the round-4 take (blue 55 of 242, red 33).
  Not the cause: the red man's mirroring, two loops fighting (life_stop / idle restart are guarded since THINKLIFE3), frames from
  different takes inside one row (consecutive frames of every row are within the source's own motion).
- Page (main): `IDLEFIX1_JUMPS web_main.txt (page) changes=152 seams=0 jumps=0 | source frame-to-frame max legs 1.0 head 4.4` -
  the 0-4-0 ping-pong of blue_guard_bob_r2 (5 two-man pictures, 130 ms), smooth, both men in lock-step, 1 s repeat. Not shaky.

## 2. The fix
Game (`scripts/ui/fight4/`):
- `Fight4LifeTake.gd` (new, pure): a take man's rhythm is the six pieces as ONE run (g = 0..241, looped), each piece drawn on the
  take's first root (v = piece root0 - take root0: no seam slide); a rhythm cycle plays from the picture after the one shown to
  the next DOCK; a hold holds the picture shown; a move / step / mark is drawn where he stands (v = the take's root there); an
  answer / follow / mark answer waits for the next dock (or is not played if that is more than 0.6 s away); a row that does not
  end standing as it starts is skipped by a take man (life_bodyfeint_blue: legs 21 picture px between its first and last
  picture). The click's walk home: from where the take walked him, the take's own pictures to its nearest home picture (on or
  back, at most 12 pictures in Fight4Ring's 0.4 s SETTLE_S), ending on his spot (or his mark, then the old drift walk).
- `Fight4LifeDocks.gd` (new, GENERATED by `docs/idlefix1/make_docks.py`): the take order, the docks (a take picture within 6 px
  legs / 5 px head of the plain guard, aligned on where he stands: blue 55, red 33; longest gap 9.0 / 13.2 s - the middle of the
  take is its own steps and hops), each picture's root from the take's first, the skip list. setup() refuses a stale table.
- `Fight4Life.gd` (hooks only, 498 lines): setup / _rhythm_row / _push / _hold / _react / _follow / fill / _free / frame_at / _dx.
  `Fight4LifeMarks.gd`: answer_mark snaps to a dock and restores the take picture when it gives up; cut() puts the take picture
  back; away() and _path() know the take's wander; settle_path() ends the walk on the spot.
- The women's set and the counter-puncher (no round-4 take) and a tired / hurt man keep their rows exactly as before.

Page (`proto/mmaduel/web/`):
- `clips.mjs`: waitPlan / waitFrame - at Long and Mid the same take (wait_lg / wait_lg_r2, both men, each on his own chain) by
  its own picture times, looped; the Mid take is slid -0.308 m onto the guard pictures the clips start from (it was rendered 47 px
  to the right of them); Close keeps the 0-4-0 bob. waitHomePath: before a clip, the take's own pictures walk both men home
  (12 at most, 33 ms each). WAIT_HOME = the take pictures where both men are within 5 px of the take's start.
- `stage_art.mjs`: idle() uses them; asked again for the same take while it plays, it carries on (no restart); playJob() walks home
  first. The page has two-man pictures only, so it has no per-man wait moves (the .exe has them).
- `version.mjs` 0.608.7 + changelog line; `scripts/ui/mmaduel/PCText.gd` regenerated (gen_pc_text.mjs). If main has moved past
  0.608.7 by the merge, renumber the line.

## 3. Numbers before / after (same instrument, same seeds)
Game, the waiting picture (jumps = seams over the bar):
| run (seed, range, length) | main: jumps / per 10 s / worst legs / worst head | idlefix1 |
|---|---|---|
| 7, Mid, 10 s | 5 / 5.00 / 74.0 / 37.9 | 0 / 0.00 / 13.3 / 5.8 |
| 7, Mid, 60 s | 19 / 3.17 / 74.0 / 39.4 | 0 / 0.00 / 13.3 / 13.1 |
| 11, Long, 60 s | 25 / 4.17 / 19.6 / 54.0 | 0 / 0.00 / 18.2 / 13.1 |
| 5, Long, 60 s | 24 / 4.00 / 19.6 / 54.0 | 0 / 0.00 / 17.8 / 14.6 |
| 23, Close, 60 s | 26 / 4.33 / 69.4 / 54.0 | 0 / 0.00 / 13.4 / 14.6 |

Wait moves kept (60 s, both men): hand moves (paw / feints) main 13 / 11 / 14 -> fix 13 / 14 / 12 (seeds 7 / 11 / 5); level
changes 11 / 8 / 9 -> 9 / 11 / 11; marks 4 / 8 / 9 -> 8 / 8 / 10; steps 5 / 14 / 8 -> 10 / 12 / 10.

The click (`life_probe.gd ... clicks`: every 0.5 s, the picture shown -> the walk home -> the guard on his spot; the biggest single
change in each click, screen px):
| | median | p90 | max | over the bar |
|---|---|---|---|---|
| main seed 7 | 19.3 | 77.0 | 91.9 | 50 % (59 hard cuts straight to the spot) |
| fix seed 7 | 27.8 | 47.6 | 80.5 | 75 % (151 inside the 0.4 s walk) |
| main seed 11 | 11.2 | 66.0 | 90.6 | 35 % (31 hard cuts) |
| fix seed 11 | 28.6 | 49.6 | 83.2 | 72 % (126 inside the walk) |
Honest reading: the worst clicks are smaller (p90 47-50 v 66-77: no more 0.4 m pops), but a typical click now shows a quick
shuffle home (12 pictures in 0.4 s) where main often cut with a small jump. This is the moment the beat cuts in, not the waiting
picture; if he finds the shuffle busy, WALK_N / SETTLE_S are the knobs (or a single cut, as main).

Page: `web_fix_mid` 25 s and `web_fix_long` 25 s: seams 2 (the take's loop back to its start, 8.3 px legs), jumps 0; the films'
runs: before 0 / after 0 seams.

## 4. Checks
- RED on main, green here: `tests/mmaduel_idle_checks.gd` (called from tests/mmaduel_screen_test.gd; the plan, 3 ranges x 2 seeds x
  30 s): main `IDLEFIX1 WAIT pictures=3786 take_skips=95 reanchors=7 cut_jumps=0` (2 FAIL); idlefix1 `IDLEFIX1 WAIT pictures=3762
  take_skips=0 reanchors=0 cut_jumps=0` (only the take's own loop closure, blue 1.3 cm, is allowed 1.5 cm).
- The click: `docs/idlefix1/settle_probe.gd` (fight4_life_check's settle_end case by case): `SETTLE_PROBE bad=0`.
- RESULT: tests/fight4_screen_test.gd -> PASS (LIFE ... clean=1, settle_end <= 0.02; on main's nightly this test fails for another
  reason - "the bout did not reach the end screen" - not seen here)
- RESULT: tests/mmaduel_screen_test.gd -> PASS (MMADUEL SCREEN: 1390 checks, 0 failures incl. the 4 IDLEFIX1 checks)
- RESULT: tests/mmaduel_data_sync_test.gd -> PASS (63 files, 0 different)
- RESULT: tests/golden_path_test.gd -> PASS
- RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 14023/14023; WEB_RULES=v15 13554/13554; WEB_RULES=v16 15462/15462

## 5. Films (VISUAL gate - closed by his eye)
- `docs/idlefix1/before_after_game.mp4` (before on top): 10 s, seed 7, Mid, 30 fps, the same tool and crop both:
  `docs/idlefix1/film_game.py` draws the game's layer pictures from the probe timeline exactly as Fight4Ring._life_draw places them
  (no boot shadows, both). Made offline because the hidden desktop was busy with MMAGEAR1's windowed renders (two never at once);
  a real .exe film can follow with tools/pics2d_life_film.gd when the desktop is free. Strips: `strip_game_before.jpg`,
  `strip_game_after.jpg` (12 frames each, opened: both men head to feet). Opened frames around main's worst moment (t 3.1-3.3 s):
  red jumps ~0.4 m toward blue between two frames on main; the same seconds on idlefix1 run on without a jump.
- `docs/idlefix1/before_after_web.mp4`: the real page (headless Edge, main served read-only v this branch), 10 s, same crop; strips
  `strip_web_before.jpg` (the bounce) / `strip_web_after.jpg` (the take: hops, half steps). Opened.

## 6. For MMAGEAR1 (re-rendering the men in the MMA kit)
No frame files were changed. What the playback now relies on, and what to keep or fix in the re-render:
- Keep the take's six pieces with the same boundaries (each piece's last picture = the next piece's first) and the same picture
  count per man (242), or re-run `python docs/idlefix1/make_docks.py` after the re-render (it rewrites Fight4LifeDocks.gd; setup()
  refuses a table whose length differs from the pieces).
- `life_bodyfeint_blue` does not end standing as it starts (last v first picture: legs 21 picture px) - render it to end on its
  first picture; until then a take man skips it.
- The wait moves are from the old guard take and match only 55 (blue) / 33 (red) of the 242 take pictures; rendering them from
  the take's own guard (or a few take pictures as their start) would let them cut in anywhere and shorten the 9-13 s gaps.
- The take walks each man up to 0.43 m (blue) / 0.55 m (red) off his mark and back; that is why the click needs a walk home.

## 7. Files (OWNS and beyond)
OWNS: proto/mmaduel/web/stage_art.mjs, clips.mjs (playback only), version.mjs, scripts/ui/mmaduel/PCText.gd (regenerated),
tests/mmaduel_screen_test.gd (two lines), docs/IDLEFIX1_RESULT.md, docs/idlefix1/. Not changed: PCArt.gd, Fight4Ring.gd - the
game's waiting loop logic is in Fight4Life.gd, so the fix lives there and beside it (outside the OWNS list, said here):
scripts/ui/fight4/Fight4Life.gd (hooks), Fight4LifeMarks.gd (hooks), Fight4LifeTake.gd (new), Fight4LifeDocks.gd (new,
generated), tests/mmaduel_idle_checks.gd (new, the 500-line rule kept mmaduel_screen_test.gd at 480 lines).

## 8. Incident
The first `godot --import` of this worktree rewrote 1.8 GB of the seeded cache (21,638 files) and E: fell to 9.9 GB (watchdog RED).
Stopped it (by PID) and re-linked 21,587 byte-identical files to the main checkout's cache: E: back to 11.6 GB (AMBER, where it
was before). No Godot job was started while RED.

IDLEFIX1 DONE
