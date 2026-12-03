# THINKLIFE3 result - our own frame critic, then idle life toward 7/10

Owner bar: idle life (the two boxers while he picks cards) scores **7/10** from a fresh critic. **Not reached.** Best was
5/10 (rounds 2, 5 and 6, both films); feet and ground stays at 3-4/10. What carries the rest is named below.

## 1. The critic tool and its proof
`tools/video_critic_frames.py <film.mp4> --brief <brief.md> [--fps 4] [--crop w:h:x:y] [--dense a,b] [--frames-dir d] [--out f]`
- ffmpeg cuts the film into time-stamped stills (4 a second, `frames/f_NNNN_tSS.SS.jpg`), 3x3 contact sheets, one
  uncropped still a second when cropping, and (new this round, `--dense a,b`) a window at 12 a second (`dense/`) for
  fast moments a 4 fps still misses (a step, the cut).
- A fresh `claude -p` (claude-opus-5-5, high effort, `--safe-mode --no-session-persistence --tools Read,Glob`, run
  in the frames folder, no window) reads the stills against the brief and writes the critique. Prints
  `VIDEO_CRITIC_FRAMES ok frames= sheets= chars= out=`.
- Brief used every round: `ops/previews/s596_thinklife3/critic_brief_idle.md` - neutral, the owner's "look real" bar,
  four scores (idle life, feet and ground, the two together, the cut into the exchange), never our earlier faults.
- **Proof (round 0, THINKLIFE1's men film): 3/2/3/6.** Unprompted it found all four faults Gemini had found: feet nailed
  down, no steps, no answer between the men, no contact shadows.

## 2. Rounds (idle / feet / together / cut)
| Round | Change | Men | Women |
|---|---|---|---|
| 1 | THINKLIFE2's films as delivered | 3/2/4/3 | 4/3/2/4 |
| 2 | bigger hop/stalk/sit loops, stays between steps, circling side steps, settle 0.15 s, style answers | 5/3/3/6 | 5/4/-/- |
| 3 | the press man follows a step back, faster out-fighter | 4/3/3/2 | 4/3/3/3 |
| 4 | circling off, flinch -> level, settle 0.4 s at the takes' own speed | 4/3/3/6 | 4/3/3/3 (dense: 4/3/4/2) |
| 5 | the ring no longer restarts the wait when he picks his lead (the "70 px teleport") | 5/3/5/**7** | 5/4/5/6 |
| 6 | the follower gives the ground back 0.35 s before the other man steps home (feet crossed) | 4/3/4/5 | 5/3/5/6 |

Round notes, each checked on the frames:
- R1: confirmed THINKLIFE2's step back at 14.75 and the snap home at 15.25; a two-glove "paw".
- R3: the 0.15 s settle read as a 75 px snap (seen); the side steps read as rising/floating from the side camera (seen:
  the man moves up the picture, shadows stay) -> circling turned off in R4.
- R4: the women's cut "teleport" at 15.08->15.17 (dense stills) was real. Instrumented: the screen called `ring.idle()`
  again when he picked his lead, which restarted the wait and drew both on their spots mid-step. Fixed in R5: `idle()`
  at the same range keeps the running wait. Cut went 2 -> 6/7.
- R5: confirmed on frames 12.00-12.50 the out-fighter's step home put his lead foot on the pressure man's -> R6 fix.
- R6's men score fell on the critic's "6.75 s loop" and the tether; the 20 s film shows each picked beat once or twice,
  so the repeat is real at this length.

## 3. What changed (files)
- `scripts/ui/fight4/Fight4Life.gd` - stays between steps (0.8-1.8 s), style tempos, answers by style (out: step back,
  counter: hold, press: react), react 0.85 a beat 0.18-0.32 s late, the press man follows an out-step and gives the
  ground back first (FOLLOW_AFTER 0.25, FOLLOW_BACK 0.35), `away()` and `settle_path()` for the cut. Circling side steps
  are BUILT but OFF (`SIDE_P` all 0): from the side camera they read as hopping/floating.
- `scripts/ui/fight4/Fight4Ring.gd` - `_settle()` before every exchange (a man off his spot walks his step home at the
  takes' 0.12 s a picture, at most 0.4 s), `last_pos()` from the spots, `idle()` keeps a running wait at the same range.
  Static run helpers split to the new `Fight4RingRuns.gd` (500-line rule; the ring keeps one-line delegates).
- `scripts/ui/fight4/Fight4Screen.gd` (brief item c, women's pre-bout picture): the pick screen resets `Kit.she` and the
  men's set before drawing, so it no longer shows the last bout's set.
- `tools/pics2d_life.gd` - bigger hop/stalk/sit loops, side-step rows (sidel/sider) from our rig with real root travel.
- `tools/pics2d_life_feet.py` - side runs take the union of first/last boot lines (no floating shadow).
- Re-rendered and re-imported: `assets/fight4/men/life`, `assets/fight4/women/life`; regenerated
  `Fight4LifeData.gd` (52 rows a set) and `Fight4FeetData.gd`.
- `tests/fight4_life_check.gd` - plan stats settles/settle_end/circles/follows; fails on no settle, a settle ending
  > 0.02 m off the spot, any circling, or no follow.
- `tools/video_critic_frames.py` - new (above).

## 4. Pass lines (last run, after round 6)
```
PASS fight4_screen_test
PASS fight4_she_test
PASS fight4_career_test
PASS fight4_rules_match_test
```
(Earlier in the round the screen test's only failure was WOMENART2's missing women `red_clinch` frames; FIGHT4_SCREEN
exchanges=30 rounds=3 - the THINKLIFE2 bot stall did not come back.)

## 5. Films and critiques (git-ignored, on the PC)
`ops/previews/s596_thinklife3/`: r2_*, r3_*, r4_*, r5_*, r6_* `_men.mp4` / `_women.mp4` (20 s, 1280x720) each with its
`.critic.md`; r4d_women.critic.md is the dense re-judge.

## 6. What still stands between this and 7/10 (the critics agree, every round)
1. **Feet planted for seconds with only the hips swaying** (3/10 every round). The fix is foot-locked weight shift and a
   rear-heel lift in the LOOP takes themselves (rig work in pics2d_life.gd: IK-pinned feet with knee bend), plus a
   constant small toe bounce for the out-fighter - not more beats on top.
2. **Boot over its shadow by 30-50 px** in the hop/stalk rows: the shadow is drawn at the run's canvas line, the take
   lifts the foot that high. Cap lift at ~10 px in the takes or draw each shadow from its own boot.
3. **Every beat starts and ends on one exact home pose** - add per-beat jitter (hip/guard/head) or blend beats from the
   live pose.
4. **Paws are two-handed** in the jabfeint/level takes: re-pose with the rear glove pinned at the chin.
5. Not ours (for the main session): a hit burst at ~17.0 s during the wait with nobody punching; gloves through heads in
   the exchange; the exchange's own snap back to the stance; women's `red_clinch` frames missing (WOMENART2).

THINKLIFE3 DONE
