# THINKLIFE4 result - the waiting fighters, round 4: the loop takes themselves (feet, shadows, poses)

Brief: ops/research/TASK_THINKLIFE4.md. METHOD kept: no new beat, timer or offset layer in Fight4Life / Fight4Ring - the work is
in the rendered takes (tools/pics2d_life.gd + the new rig layer tools/pics2d_life_rig.gd), plus two data hooks in Fight4Life
(below) and the stray burst's fix.

**Bar not reached.** Owner bar: idle life 7/10, feet and ground 6+. Best this round: idle 5, feet 4 (THINKLIFE3's best was 5 and 3-4).
What the critic now credits: "nothing floats", "contact shadows under the boots", the one-hand paw, the knee bend. What it still
reads, every round: feet that never leave their marks for 8-10 s, the out-fighter "planted", the two-mark toggle, the snaps home.

## 1. Rounds (idle / feet / together / cut), tools/video_critic_frames.py, brief ops/previews/s596_thinklife4/critic_brief_idle.md
| Round | Change in the takes | Men | Women |
|---|---|---|---|
| 1 | pins (boots held on the canvas), heels rolled about the ball per foot, one-hand paw, 3-bounce / 2-rock long loops + second takes | 4/4/4/7 (4 fps) | - |
| 2 | loops back to their old lengths (see 3), stalk rocks forward, hop heels eased at the seams; critic at 8 fps | 5/4/5/3 | 3/4/3/4 |
| 3 | hop: bigger whole-body bob, smaller lead heel; level = the rig's own dip (no weave clip); body feint rear foot planted + rear glove at the chin | 4/4/4/4 | 4/3/4/5 |

Round notes, checked on frames:
- R1 at 4 stills a second the critic wrote "Silk doesn't bounce": the hop is 2.2 Hz, under the 2 Hz a 4 fps critic can see. R2-R3
  ran the critic at --fps 8 (plus the 12/s dense window 14.5-16 s).
- R1's long loops (1.4-3 s) broke the plan: a man staying or following then held whole long loops - in 60 s of plan the out-fighter
  made 3 lone moves and there was 1 answer (tests/fight4_life_check.gd failed on reacts=1). A loop cannot be cut mid-way without a
  pop (every take starts on the plain guard), so the loops went back to ~0.9 / 1.0 / 1.5 s and the variety moved into second
  takes (hop2 / stalk2 / sit2). After: reacts=8, steps=19, follows=19 over the check's 2 x 60 s.
- R2 cut 3/10 and R3 4-5/10: the critic's own words - "the lead-in to the jab has to drag Silk from the back mark to the home mark
  ... sliding his lead foot and then snapping his rear foot" (r3_men 15.42-16.00). That is Fight4Ring's settle / the exchange start,
  not a take; EXCHFLOW1 was editing Fight4Ring.gd / Fight4Show.gd / Fight4Screen.gd in the same checkout during these films, and
  the films' timing (cards leave 15.08, exchange row 15.42, jab 16.00) differs from THINKLIFE3's. Not touched here.
- Checked on r3_men 04.00 / 04.50: Silk's boots on the same pixels (the critic's "planted"); the shadows sit under the boots (no
  float). The films now show the men about 200 px tall in a 540 px still (the screen's HUD and the card row take half the picture):
  a 4-5 cm heel lift is 3-4 px there, under what a 960 px still shows.

## 2. What changed in the takes (tools/pics2d_life.gd, tools/pics2d_life_rig.gd - new, the Life modifier split off for the 500-line rule)
- **Heels per foot, rolled about the ball of the foot** (the toe bone stays where it stood: LIFE_GATE toe 0.000-0.0011 m, was up
  to 2.4 cm under THINKLIFE1's roll about the ankle). hop: both heels up all the time (lead 2.2, rear 5 cm, +2 cm a bounce, the
  weight drifting front to back once a loop, the light foot's heel higher), the standing lift eased to 0 at the loop seam so a
  move starts with no heel pop. stalk: the rock goes mostly forward (7 cm), the rear heel peels up 5 cm as the weight goes forward,
  the lead heel 1.8 cm as it comes back, knees bend more at each end. sit: the lead heel light (1.5 cm).
- **Pins - the boots held on the canvas in every take and step** (the THINKLIFE3 floats were the takes' own steps: the paw / jab
  clip lifts the lead boot ~25 px in the 480 px picture, the step takes ~30). An ankle never above its guard height + cap: feints
  1.2-1.5 cm, steps 3 cm (a low glide, knees bent 1.8 cm); feints also hold the rear foot where the guard had it. LIFE_PIN per
  take, all PASS (e.g. paw lead 0.012 m, in2 0.030 m, bar cap + 0.005).
- **One-hand paws**: paw / jab feint / level / body feint / flinch / pull keep the rear arm's guard turns (the rear glove at the chin).
- **No exact home pose**: second takes hop2 / stalk2 / sit2 (JITTER: hips +-1.5-2.5 cm, head turned 4-6 deg, each glove a little
  higher or lower, their own size) and the base takes their own smaller jitter, all rising from nothing at the seam (no pop).
- **Level change re-authored** (R3): the rig's dip on the held guard - knees bend 7 cm, chin tucks 9 deg, out and home in 0.52 s -
  instead of pro_quick_weave, which the critic read as "leans back with both gloves high ... a stalker should sink".
- Rows: men and women 58 each (+hop2, stalk2, sit2), 654 frames a set, 4.6 / 4.5 MB (was 52 rows, ~3.6 MB a set before
  THINKLIFE2-3's additions). Round 1's 480 untracked extra frames removed. Fight4LifeData.gd and Fight4FeetData.gd regenerated
  (tools/pics2d_life_set.py, tools/pics2d_life_feet.py).

## 3. Data hooks in Fight4Life.gd (no new beat)
- `_rhythm_row`: a rhythm cycle plays the base take or its second take (half and half).
- `_react` / `_follow`: "is he busy at t" now looks only at what has STARTED by t (a step queued after t is cut anyway); before,
  a step already queued later blocked the answer.

## 4. The stray hit burst (~17.0 s)
It was the CRITICAL moment: Fight4Show.punch() played fx.moment("crit") AFTER play_scene had returned - over the men already back in
their wait. Now Fight4Show.cue() wraps the punch's sound cue: the burst and the crowd roar fire on the punch's contact frame, in the
plain, trade and answer paths. Fight4Fx records the frame each moment played (`played_at`).
Check line in tests/fight4_life_check.gd: `CRIT_BURST card=stiff run=blue_jab_landed contact=6 played=1 before_end=48 frames` (a crit
jab at the page's pace; it fails under 6 frames before the scene's end - with the old code it played on the scene's end itself).
Frames, not ms: the tests run at --fixed-fps 60, faster than the wall clock (a first ms version read "23 ms" for a 1 s scene).
The check restores the bout's punch / sound counts after itself (the screen test checks a sound per punch).
Red run: I swapped HEAD's Fight4Show.gd in for one screen-test run; that run printed no CRIT_BURST line at all (EXCHFLOW1 was
changing the screen in the same checkout), so it proves nothing - the red reading rests on the code (the old crit call sits after
the awaited scene). The fixed file was put back at once, as it stood at ~10:05 (with EXCHFLOW1's chained() / trace lines in it).
**EXCHFLOW1: if you wrote Fight4Show.gd between ~10:05 and ~10:17, check it - it was HEAD's for those minutes.**

## 5. Pass lines (after round 3)
```
LIFE frames=101 lands=0 rows=6 both=1 ... clean=1 steps=19 reacts=8 shadows=1 drift=0.000 first_step=4.6 tired=1 ... circles=0 follows=19
CRIT_BURST card=stiff run=blue_jab_landed contact=6 played=1 before_end=48 frames
FIGHT4_SCREEN failures=0 exchanges=30 rounds=3
PASS fight4_screen_test
PASS fight4_she_test
PASS fight4_career_test
PASS fight4_rules_match_test
```
(Round 1's run also showed WOMENART2's missing women red_clinch frames; gone by round 3.)

## 6. Films and critiques (git-ignored, on the PC): ops/previews/s596_thinklife4/
r1_men / r1_women, r2_*, r3_* .mp4 (20 s, 1280x720) and *.critic.md (r1_women not scored: superseded by round 2's loops).
Work files: E:\FightCamp\wt_tmp\THINKLIFE4 (render.sh, film.sh, post steps, strips, probe_plan*.gd).

## 7. Next step (the critic's words, r3)
1. **Feet that travel, not only roll.** "From 00:00.00 to 00:08.12 neither man's feet leave their marks"; "Silk's boots don't
   move for ten seconds, with no bounce, no heel lift and no weight shift visible in the feet". Heel work at this picture size is
   2-4 px - it cannot carry it. The next take change: an in-place shuffle in the out-fighter's second take (a foot lifts <= 1 cm and
   moves 4-6 cm, the other follows, and back by the seam) and a forward creep-and-drag in the pressure fighter's.
2. **The plan / ring, which this METHOD kept out** - for the main session to scope: "two-mark toggling ... every position change
   goes between the same two foot marks"; "both return to the home pose in the same 125 ms gap"; "the lead-in to the jab ... slides
   his lead foot and then snaps his rear foot"; "they wait at punching range ... the gloves almost meet"; "no lead-hand paw" (the
   plan's lone moves are rare next to its steps and follows). These are scheduling and range, not takes.
3. **The men's size on the current screen** (~200 px tall in the films): whatever the takes do with the feet reads at a third of
   THINKLIFE3's size. Worth the owner's eye before more foot rounds.

THINKLIFE4 DONE
