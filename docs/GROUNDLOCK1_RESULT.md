# GROUNDLOCK1 result (S596, collected by S599)

Branch `groundlock1` (not merged). Brief: ops/research/TASK_GROUNDLOCK1.md. Prior research followed:
ops/research/topics/retarget_rig.md (Q49_FOOT_PLANTING.md: plant the feet where they are drawn) and footwork.md.

## What the float was
The boots never leave the floor in 3D: the planted toe stays 0.5-1.9 cm up. On a hit the boot turns and slides in depth,
and the ring camera looks down, so on the flat picture a slide in depth reads as a lift above the shadow.
Four locks inside tools/pics2d_anim.gd were measured and failed (joint height made it worse, 9.8 -> 12.2 px; a measuring draw
per pose disturbed PunchAim and the join smoother; a paused tree left the skin stale; sole points on the foot bones broke the
contact gate). The renderer is unchanged.

The lock that works is on the rendered pictures, tools/ground_lock.py: each man is shifted so his lowest drawn row matches his
guard frame. With this camera that is exactly what moving him down would draw. The puncher's shift eases to nothing on the
contact frame, so the punch still lands where the picture gate passed it. tools/ground_lock_shipped.py does the same on runs
already shipped (landed on main as ef66b15bf).

## Drift before / after (lowest-foot row vs the guard frame, 480 px units)
| run family | before | after |
|---|---|---|
| hit man, CASCREFINE1 light / heavy / crit takes (144 runs) | up to 23.9 px | 0.0 px on every run |
| puncher, same runs | up to 27 px | <= 12.7 px, only on the frames around contact (kept on purpose: moving him there took the glove 5.2 cm off target, over the 4 cm gate) |
| shipped blocked / missed / slipped / rolled / overhand / Animo answers (140 runs, ef66b15bf) | 3-14 px (190 of 196 runs over 3 px) | hit men 0; red_body_jab_missed_r1 left as drawn (the lock put a glove over a head) |

The brief's 3 px bar holds for every man hit. It does not hold for the puncher on his contact frames (see above).

## Jumps (in-run, screen px; bar 50)
The lock never adds a jump: the shipped lock moved the worst from 163 to 162. The new runs jump up to 129 px, the same as
main's same takes (blue_body_jab_landed 129 v 130). Those jumps come from the punch takes themselves, not from the lock.
In the trial cross (red_cross_landed_r2) the worst jump was 48.

## What was installed
- 144 men's landed runs at 1024 px: light (speed 2.0), heavy (1.8) and crit (1.4) x Long / Mid / Close x 7 families + the
  body hook. Picture gate 0 fails in all 18 batches. Installed with anim_web, layers_cut, exchflow_close --write and SHARPMEN1's
  ship.py (144 ok / 0 bad). 15,156 pictures changed: 0 got smaller, 0 new under 1024, women untouched.
- The screen lookup: Fight4Show.tier in its own block (crit -> landed_crit, dmg >= BIG -> landed_heavy, else landed) and
  Fight4RingRuns.ALT (crit -> heavy -> landed).
- No overhand heavy / crit aliases: OVERHAND2 re-renders the overhand. Those blows fall back to the overhand landed run.
- Heads (a glove through the other man's head after contact): 42 offenders (body-shot folds, rear-hook follow-through).
  exchflow_fix heads, run through a 480-unit wrapper: the man hit gives ground (at most 48 px a pass, 480 units) and the
  root tables move with him. A second pass of 8-14 px on 9 body-jab runs. Result: HEADS runs=167 offenders=0.
- The fix was stopped twice by Claude Code's low-memory reaper. It was finished with wt_tmp/groundlock1/fix_resume.py from the
  saved plan, one run per call. Two pictures cut off mid-write were rebuilt from their web copies; a scan finds 0 unreadable.
- Merged origin/main into the branch. Conflicts: proto/twohands/img/layers/front.json and Fight4LayerData.gd FRONT, where
  OVERHAND2's overhand rows sat next to mine. Resolved row by row: overhand rows from main (identical to main), the rest
  from this branch.

## Regression (worktree, godot_slot, one at a time)
- fight4_screen_test PASS (the brief expected a fail on main, "4 controls outside"; it passes before and after).
- fight4_she_test PASS.
- fight4_watch_test FAIL, and not from this branch: "tests/data was made with other rules (bodyKickHigh, kickHeight,
  kneeKick, ... differ)". The test data are older than KICKFIGHT2's kick rules on main; this branch changes no rules, tests or
  data.
- heads offenders 0 (exchflow_frames heads on the 1024 pictures in 480 units).

## The film and the critic
ops/previews/s596_groundlock1/{before,after}/film.mp4: 18.2 s, seed 77, the fixed side camera, hidden desktop.
- before = origin/main 7ac52ef (main as merged here), not main at the start, so the only difference is this branch.
- after = this branch.
A fresh critic per film (video_critic_frames.py, claude-opus-5-5, frames only, CASCREFINE1's critic_brief.md):

| film | FLOW | CONTACT | REACTIONS | RETURN | OVERALL | people or puppets? |
|---|---|---|---|---|---|---|
| before | 3 | 4 | 4 | 4 | 3 | puppets ("hold, swap, hold, swap") |
| after | 3 | 4 | 4 | 4 | 3 | puppets |

The "before" critic's list of fixes includes "feet never jump". The "after" critic doesn't raise the feet as a problem; it
credits that "the feet keep stepping". The scores did not move.

## What is still robotic (the critic's words, after)
- The most robotic thing: "the shared, static guard pose for the upper body". Every beat snaps back into the same torso and arm
  drawing and holds it for 0.25-1.0 s while only the legs move. That causes the gaps between punches and the frozen impacts.
- Contact on the guard glove (the hook, the "open" cross) and the overhand resting on the skull: the punch takes' aim.
- Reaction size doesn't follow damage everywhere: a -12 overhand moves him less than a -7 cross (the overhand has no
  heavy / crit run yet, see above).
None of these is the feet. They belong to the next animation item: chained punches, a live upper body between beats.

## For the owner
The fighters' boots now stay on the canvas when they get hit. Before, they seemed to float above their shadows when a punch
landed. The hits also come in three strengths now: a light shot, a heavy shot and a crit each have their own reaction.
The critic still sees puppets. Its reason is now the upper body: after every punch both men snap back into the same guard
drawing and freeze for a moment. That is the next thing to fix, and it is not about the feet.

GROUNDLOCK1 DONE
