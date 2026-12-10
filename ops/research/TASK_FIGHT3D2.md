# TASK FIGHT3D2 - the 3D fight, round 2: the rules' range on screen, the rulers green at the new spacing, three camera mock-ups (S611)

Kind: build. Model: Opus 5.5, high. Discipline: the v2 3D player (scripts/fight3d/v2), Godot 3D cameras.

## Why (the owner, word for word, on the .exe v0.609.18)
On the knockdown replay inside the fight: "WTF IS THIS ?" Then: "you stand the fighters way too close , i do not carte what your
research says, fi x the fcking distance for a game , and fix the fckin clipping". Claude's fix (b28463c88): rest 1.75 m, step-in
1.35 m, step-in speed 2.4 m/s, kicks held at their own range (PC3D KICK_GAP_M), no 2D zoom / no slow replay in the fight screen.
Plan: ops/research/FIGHT3D_SCOPE_S611.md (phases 2 and 5). The METHOD lines bind: no new 2D fight art.

## Do
1. THE RANGE ON SCREEN: the rules' LONG / MID / CLOSE (the MD state's range) becomes the 3D rest distance (e.g. LONG 2.1, MID 1.75,
   CLOSE 1.35 m - his ruling: a GAME distance, not a research number; nobody inside the other man's body at any range).
2. THE RULERS GREEN AT THE NEW SPACING (each a real fault or a bar written for 1.45 m - say which, change only the second kind):
   choreographer_test sweep (1 seed of 40: a 3.4 m/s distance step at seed 16 t 11.34), player2_test REST band (1.31-1.71 v
   1.40-2.05), ARMSTRAIGHT (88% v 90%), FLOOR (failing before S611 too), ring_steps_test (28 ring steps v 36 in 12 half-minutes).
3. NO CLIPPING: a ruler for "no body inside the other body" on kicks too (PC3D's kicks bypass the v2 plan), 0 frames over 64 bouts.
4. THREE CAMERA MOCK-UPS for HIS pick (scope phase 5, the S600 quality bar): low, close 3/4 views with the men at 55-80% of the
   band's height, stills of the same moments; put them on the board with `--attach` (he picks; nothing ships before his pick).

## Feedback loops
None in the rules (3D only shows settled turns).

## VISUAL GATE
Stills on the hidden desktop (tools/fight3d1_stills.gd; one windowed Godot at a time, through godot_slot): LONG / MID / CLOSE
showing three different distances, a landed kick, a knockdown live (no replay), nobody inside the other; opened by you.

## Not allowed
No new 2D art. No new correction layer re-bending poses - placement and plan only. Never `git add -A`, `reset --hard`, `checkout .`,
`clean` or a bare stash. Do not touch scripts/rules.

## Contract
- OWNS: scripts/fight3d/v2/ChoreoRules.gd, ChoreoGap.gd, PairPlace.gd, scripts/ui/mmaduel/PC3D.gd, tests/choreographer_test.gd,
  tests/player2_test.gd, tests/ring_steps_test.gd, tests/md_clip_test.gd (new), tools/fight3d2_cams.gd, docs/FIGHT3D2_RESULT.md, docs/fight3d2/
- RED_TEST: tests/md_clip_test.gd (a kick body inside the other body > 0 frames on main before b28463c88 - red there)
- REGRESSION: tests/choreographer_test.gd, tests/player2_test.gd, tests/ring_steps_test.gd, tests/md_beatlist_test.gd, tests/mmaduel_screen_test.gd
- VISUAL: docs/fight3d2/*.png (opened)

## Result
docs/FIGHT3D2_RESULT.md with `RESULT:` lines. Last line `FIGHT3D2 DONE`.

## Prior research
FIGHT3D1_RESULT.md, FIGHT3D_SCOPE_S611.md, FIGHTPLAYER2_SCOPE_S510.md, memory feedback_fix_the_source_no_copy_view_s611.

## What would a human do?
A gameplay animator sets the spacing by how it reads on screen, then makes the motion system honour it, checking contact and
interpenetration on every kick and punch.
