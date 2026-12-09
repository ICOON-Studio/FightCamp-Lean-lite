# TASK FEETFIX1 - the waiting fighters' bare feet point down like a dancer's (S610)

Kind: animation (take fix + re-render). Model: Opus 5.5, high. Discipline: the waiting take (LIVEGUARD6, Cascadeur takes in
ops/Tools/cascadeur/liveguard5/), the render tools (tools/pics2d_life*.gd, tools/mmagear1_life.py), the MMA kit.

## Why (the owner, S610, word for word)
"the fighters still do not look normal look at their feet the are walking wierd" - on the MMAGEAR1D before / after still
(docs/mmagear1d/before_after_page.jpg). Barefoot, both men hop with the feet pointed straight down (ankle far past the real range;
the red man's rear foot hangs vertical). The boxing boots hid it. Real film (ops/research/K46_BOXER_FEET_DURING_PUNCHES.md): the
rear ankle extends ~12 deg on a cross; between punches the boxer bounces on the BALLS of the feet, toes forward, the heel just off.

## Do
1. MEASURE first (red on main): the ankle angle (foot vs shin) and toe height of both men in every picture of the waiting set
   (page wait_lg / wait_lg_r2, the game's life_* rows) from the render's own skeleton (a probe on the rig, not the pixels):
   planted frames and airborne frames separately; the worst 20 frames named. Bar from K46 + one real reference film the worker
   finds and names (a boxer bouncing, side view, 60 fps): planted <= 15 deg, airborne <= 30 deg, toes never below the ball.
2. FIX AT THE SOURCE - the take: re-key the ankles / toes in the take (Cascadeur) or, if the take is a lifted capture, its
   foot channels, so the feet roll on the ball - never a new correction layer in the game (FIGHTPLAYER2 METHOD; S598 "the take is
   the fix"). Say which you did and why.
3. RE-RENDER the waiting set in the MMA kit with MMAGEAR1D's tools (tools/mmagear1_life.py: same names, same six pieces, 242
   pictures a man, make_docks.py --mma), the frame scan (boxing 0, gloves on), IDLEFIX1's jump measure (no jump at Long / Mid).
4. FILMS: the page and the .exe waiting 10 s at Long and Mid, side by side with the reference film, opened.

## Feedback loops
None: one take re-keyed and re-rendered; no rule or number changes.

## VISUAL GATE
- Red first: the feet close-up from today's MMA waiting pictures (the crop of docs/mmagear1d/before_after_page.jpg), the same tool
  and size as the after still, and the measure table red.
- After: the same close-up + a contact sheet of the worst 20 frames, fixed; both men head to feet in the films; opened by you with
  the file tool only (nothing on his monitors).
- Closed only by his eye (his review board).

## Not allowed
No new correction layer in scripts/fight3d or the game's playback. No generated or downloaded motion (his rule: our own art);
a real reference film is for MEASURING only. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Godot through
ops/Tools/godot_slot.py, windowed only on the hidden desktop, one windowed render at a time; import first in a fresh worktree
(the bare-fists trap).

## Work
The worktree Claude names in the launch prompt (E:/FightCamp/wt/kd20 is free and imported). Branch feetfix1 from origin/main.

## Contract
- OWNS: ops/Tools/cascadeur/liveguard5/ (the take), proto/mmaduel/web/img/men_mma/ (wait_lg*), assets/fight4/men_mma/life/,
  scripts/ui/fight4/Fight4LifeDocksMma.gd (generated), tools/feetfix1_*.gd/.py, docs/FEETFIX1_RESULT.md, docs/feetfix1/
- RED_TEST: tools/feetfix1_probe.gd (ankle angles of the waiting set over the bar - red on main)
- REGRESSION: tests/mmaduel_screen_test.gd (IDLEFIX1 checks), tests/fight4_screen_test.gd, proto/mmaduel/web/check_web.mjs,
  tools/mmagear1_scan.py over the waiting set
- VISUAL: docs/feetfix1/feet_before_after.png, docs/feetfix1/worst20.jpg, docs/feetfix1/wait_page.mp4, wait_exe.mp4 (opened)

## Result
docs/FEETFIX1_RESULT.md: the angle table before / after (planted, airborne, worst frames), the reference film named, the fix made.
Last line `FEETFIX1 DONE`.

## Prior research
K46 (a boxer's feet), HUMANFIGHT1 (ball / ankle heights, tools/rest_feet_probe.gd), LIVEGUARD5/6, IDLEFIX1, MMAGEAR1D, WALK3/4.

## What would a human do?
An animator scrubs the idle, sees the pointed feet the boots used to hide, fixes the ankle keys on the take so the weight sits on
the balls of the feet, and re-exports - checking it against a real fighter bouncing.

## Prefab check
None: our own take and men.
