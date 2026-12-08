# TASK IDLEFIX1 - the fighters' waiting motion: shaky legs and erratic jumps (page + .exe) (S608)

Kind: bug diagnosis + fix (2D stage animation). Model: Opus 5.5, high. Discipline: 2D frame animation, Godot 2D, web canvas.
Seat: console worker (PC). Use superpowers:systematic-debugging - measure before changing anything.

## Why (the owner, S608, word for word)
"bothe fighters start to have shaky legs and their movement becomes erratic" and "watch the exe to see how fighters move so bad on my
other monitor". Claude watched the .exe (build of 8 Dec 10:20, page v0.608.3) on his monitor while it waited for his answer on his
turn: six zooms 0.15 s apart, `docs/idlefix1/exe_waiting_1..6.jpg` + `exe_waiting_big.jpg`. In about one second, with nothing
happening in the fight, the blue man jumps between a wide and a narrow stance, the red man's legs flip between bent and crossed and his
feet slide; three shots 0.4 s apart showed the blue man jump from standing tall to a lunge and back. It reads as shaky, erratic legs.

## Read first
proto/mmaduel/web/stage_art.mjs (`idle(w)`: "the guard bob at the range (0-4-0)", `ANIM['blue_guard_bob_r' + d]`, setInterval frame
stepping, `warm`, `show`), clips.mjs, scripts/ui/mmaduel/PCArt.gd (`idle()` -> `ring.idle(d)`) and scripts/ui/fight4/Fight4Ring.gd (the
game's waiting loop), the frame sets in proto/mmaduel/web/img (anim / layers) and assets/ui/fight4 / the game's copies, `docs/MMAART1_
RESULT.md` (how the rendered men and their clips were made), the waiting-men history: LIVEGUARD4 / LIVEGUARD5 results and his comment
C586 "more hopping and a bit more lateral movement with hoping and feint ins and feint outs" (then "Looks fine" on round 3), REFHIT1
(real film: a guard is never held still, but the feet do not teleport), memory: "the mix page slid: card-fight pictures reused as motion".

## Do
1. MEASURE first, page and game, on the same seed and moment (his turn, waiting): record 10 s of the waiting picture (the page in a
   headless browser, the game on the hidden desktop), and per frame the feet positions, hip height, stance width and which source frame
   / clip is shown, for both men. Say which frames are consecutive in the source and which are jumps (a stance width or foot position
   change > a threshold you set from the source clip's own frame-to-frame steps). Find WHY: a frame list that mixes clips or ranges
   (r0-r4 sets switching), a ping-pong over non-adjacent frames, two loops fighting (the idle and the think loop / walk home), a
   re-anchoring of the man's position each frame, a range change re-picking the set, the red man's mirroring, or frames whose feet
   differ (rendered from different takes).
2. FIX the cause (not by blurring): the waiting loop plays ONE continuous source run per man (a breathing guard bob with small weight
   shifts and his asked-for light hops / feint in-outs only as whole short clips that start and end in the same stance), feet planted
   between hops, the two men not in lock-step, no jump between stances unless a step actually happens. Same behaviour in the page and the
   game (port the logic line for line).
3. CHECK: a measure that is RED on main (max frame-to-frame stance or foot jump in the waiting picture over the bar) and green after,
   on the page (check_web or a probe in docs/idlefix1/) and the game (tests/mmaduel_screen_test.gd or a probe); films before / after of
   the waiting picture, 10 s, same tool and size, opened; page version + changelog line, PCText regenerated.

## Feedback loops
None: a view of fixed frames.

## VISUAL GATE
Before / after films of the waiting men (page and game), same tool, fixed camera, 10 s, both men head to feet; a strip of 12 frames
each; opened (file tool only, nothing on his monitors); closed by his eye.

## Not allowed
No new generated or downloaded frames; use the frames we have (or re-render from our own rig with the existing pics2d tools if the cause
is frames rendered from different takes - say so first). No glow. Never `git add -A`. MMAGEAR1 is re-rendering the men's frames in the
MMA kit at the same time: do NOT re-render or replace frame files; fix the PLAYBACK; if the frame set itself is the cause, write which
frames must change into the result for MMAGEAR1's re-render to use.

## Work
A NEW worktree `E:/FightCamp/wt/idlefix1`, branch `idlefix1`, from origin/main, seeded first (`ops\Tools\seed_godot_cache.ps1 -Worktree
E:\FightCamp\wt\idlefix1`). Godot jobs through `ops/Tools/godot_slot.py`. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/web/stage_art.mjs, proto/mmaduel/web/clips.mjs (playback only), proto/mmaduel/web/version.mjs,
  scripts/ui/mmaduel/PCArt.gd, scripts/ui/fight4/Fight4Ring.gd (the waiting loop only), scripts/ui/mmaduel/PCText.gd (regenerated),
  tests/mmaduel_screen_test.gd, docs/IDLEFIX1_RESULT.md, docs/idlefix1/
- RED_TEST: the waiting-jump measure (page probe + game check) red on main
- REGRESSION: check_web v14 / v15, mmaduel_screen_test, mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/idlefix1/before_after_web.mp4, before_after_game.mp4, strips (opened)

## Result
`docs/IDLEFIX1_RESULT.md`: the measured cause, the fix, the numbers before / after, the films. Last line `IDLEFIX1 DONE`.

## Prior research
MMAART1, LIVEGUARD4-5 (the waiting men, his hop ask), REFHIT1, PICS2D tools, memory: motion not from stills; open the films before
claiming.

## What would a human do?
An animator scrubs the idle frame by frame, finds where the loop jumps, and makes the waiting fighters breathe and shift weight in one
continuous motion with their feet planted.

## Prefab check
None: our own frames and code.
