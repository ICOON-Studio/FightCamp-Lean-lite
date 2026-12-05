# Video critic (frames, claude-opus-5-5, 30 fps) - walk7_V_front.mp4

Brief: critic_brief_dense_lr_V.md

# Critique: set V, dense window 2 (00:28.90–00:32.27): stand, step to his left, stop, step to his right

**How I measured:** every time below is the time printed in each still's corner. The file names run one picture early (f_0010 is labelled t29.20 but its corner reads 00:29.23). Distances are in pixels of the 960-px stills. At the feet, one 0.5 m grid cell is about 95 px, so 10 px ≈ 5 cm. I can't see motion between two consecutive stills, 1/30 s apart.

**Timeline as seen:**
- **Stand:** until 00:29.57.
- **Step to his left:** the lead foot (your right) lifts at 00:29.60 and lands at 00:29.77. The rear foot lifts at 00:29.80 and lands at 00:29.97.
- **Stop:** from 00:29.97 to 00:31.00. That is about **1.0 s, not the 0.6 s the brief describes**.
- **Step to his right:** the rear foot (your left) lifts at 00:31.00 and lands at 00:31.10. The lead foot lifts at 00:31.20 and lands at 00:31.37.
- **Stand:** to the end.

## Scores

### 1. The stop: alive or frozen? **8/10** (passes)
He is alive.
- **Head bounce:** the top of the head moves up and down by 6–8 px, about 3–4 cm. Readings: 110 px (00:30.03), 107 (00:30.13), 103 (00:30.23–00:30.30, a smooth peak with no hitch), 107 (00:30.40), 110 (00:30.53), 106 (00:30.67), 104 (00:30.80), 110 (00:30.93), 112 (00:31.00).
- **Gloves and belt:** the gloves follow the bounce (glove top 125 → 120 → 125). The waistband rises and falls by about 5 px, and the knees visibly straighten at 00:30.27 and re-bend by 00:30.53. One bounce takes about 0.5 s.

What keeps it from 10:
- **Up and down only.** Head x stays within 508–515 px for the whole stop. There's no side-to-side weight shift between the feet.
- **The feet are dead.** The heels and toes don't change from 00:30.03 to 00:30.93.
- **Same pattern as the other stands.** The bounce has the same size and speed as in the stand before (head 108–110, gloves 120–129, 00:28.90–00:29.53) and the stand after (106–110, 00:31.60–00:32.27). It reads as one looped idle, not a fighter settling after a step.

### 2. The joins: **7/10** (passes, just)
- **Stand into step left (00:29.47–00:29.77): weakest join.** The head leans about 5 px toward the rear foot (465 → 460) from 00:29.47 to 00:29.57. Then:
  - **Body lags:** the lead foot travels about 25 px per picture (480 → 507 → 532 between 00:29.60 and 00:29.70). Meanwhile the head barely moves (460, 460, 465), so the foot slides out from under a still body.
  - **Lurch:** the body catches up in one jump. The head moves +7 px (00:29.70→29.73), then **+13 px (00:29.73→29.77)**, then +7. In that same picture the head also **rises 4 px** (112 → 108), just as the lead foot lands.
  - **Result:** a one-picture pop at the lead-foot landing, at 00:29.77. The head also rises on landing when it should sink.
- **Step left into stop (00:29.83–00:30.03): clean.** The head slows down: +8, +4, +2, 0 px per picture (500 → 508 → 510 → 510). It then sinks 3 px (107 → 110) by 00:30.03 to absorb the landing. No stall, no pop.
- **Stop into step right (00:30.80–00:31.10): clean.** The head drifts toward the lead foot (508 → 515) and dips (104 → 112) before the rear foot lifts at 00:31.00. The rear foot then moves about 11 px per picture (466 → 455 → 443 → 435).
- **Step right and the following stand (00:31.10–00:31.47): mostly clean.** Head speed rises and falls evenly: −7, −15, −13, −10, −3, −2 px per picture (510 → 460, 00:31.10–00:31.30). The peak of −15 px per picture (00:31.13→31.17) is fast but sits between neighbours of −7 and −13, so it reads as a hard push rather than a pop. There's a small overshoot and return, 460 → 465, from 00:31.30 to 00:31.37.

### 3. The weight before the step: **6/10** (fails)
- **Step to his left (lead foot first): fails.** Before the lead foot lifts, the weight should go over the rear foot.
  - **Before the lift:** at 00:29.57 the head is at 460 px, the rear foot at about 432 and the lead foot at about 493. The pre-shift is about 5 px, roughly 2–3 cm. He is still standing in the middle, not loaded on the rear foot.
  - **During the reach:** the lead foot then reaches while the body stays behind (00:29.60–00:29.70). The body moves only after the foot has landed (00:29.73–00:29.77). There's no visible push off the rear foot carrying the hips with the lead foot.
  - **Rear foot is fine:** before the rear foot lifts at 00:29.80, the head is at 492. The foot midpoint is about 483, so the weight is already over the lead side.
- **Step to his right (rear foot first): mostly correct.**
  - **Before the lift:** the head drifts toward the lead foot by about 7 px (508 → 515, 00:30.80–00:30.97) and sinks. The pre-shift is in the right direction but small: the head at 515 is still about 20 px inside the lead foot at about 535.
  - **During the step:** after the rear foot lands at 00:31.10, the body goes over it (510 → 475, 00:31.10–00:31.20) *before* the lead foot lifts at 00:31.20. That order is right.

## Defects, most important first
1. **Pop at 00:29.73→00:29.77.** The head jumps 13 px sideways and rises 4 px in one picture as the lead foot lands. The body first hung behind while the lead foot slid out (00:29.60–00:29.70).
2. **No real load onto the rear foot before the lead foot lifts** (00:29.47–00:29.57). The shift is only about 5 px, so the step starts from the middle of the stance.
3. **Small pre-shift onto the lead foot before the rear-first step** (00:30.80–00:30.97). It's about 7 px and the head never gets over the lead foot.
4. **The stop is up-and-down only** (00:30.03–00:30.93). No side-to-side sway, no heel or foot activity, and the same bob as the idle before and after.
5. **Head rises at a landing** (00:29.77) instead of sinking. The second step lands without rising, so only the first step has this.
6. **Stop length is about 1.0 s** (00:29.97–00:31.00) against the 0.6 s the brief describes. This is a timing note, not scored.

## Changes to reach 10/10

**Item 3, weight before the step (most important):**
1. **Load the rear foot before a lead-first step.** Add 3–4 frames (0.10–0.13 s) before the lead foot lifts in which the pelvis and head move 8–12 cm toward the rear foot. That's about 15–25 px in this view, which puts the head roughly over the rear knee. Bend the rear knee slightly at the same time.
2. **Then push.** As the lead foot lifts, drive the pelvis toward the lead side from the first frame of the reach. The pelvis should cover about 40% of its travel while the lead foot is in the air, instead of 0%.
3. **Load the lead foot more before a rear-first step.** Increase the pre-shift from about 7 px to 15–20 px (8–10 cm), so the head is over the inside of the lead foot at the moment the rear foot lifts. Keep the dip that's already there.

**Item 2, the joins:**
1. **Rebuild the speed of the step to his left on a smooth curve.** Ramp the pelvis's sideways speed from the push and peak it while the lead foot is mid-air, around 00:29.67. Taper it through the landing so no single frame moves more than about 1.5× its neighbours. Today the spike is 13 px between two 7s.
2. **Sink on the lead-foot landing at 00:29.77.** Lower the pelvis 1–2 cm over 2–3 frames to absorb the weight instead of rising.
3. **Keep the step to his right as it is**; it's the reference. Optionally ease its −15 px peak to about −12 px, spread over one more frame.

**Item 1, the stop:**
1. **Add side-to-side sway.** Layer a 1–2 cm hip and head shift between the feet on top of the bounce, at a different period (about 0.8–1.0 s against the 0.5 s bounce), so the motion doesn't read as a loop.
2. **Make the feet work.** Let the rear heel rise and fall a few millimetres with each bounce. Let the lead foot's weight visibly change, with small ankle flex.
3. **Make the stop different from the idle.** Settle out of the step with a slightly bigger first bounce that dies down over 2–3 cycles before the idle rhythm takes over. Vary the bounce height from cycle to cycle by about ±20%.
4. **If the stop should be 0.6 s,** trim it from about 1.03 s, and start the pre-step weight shift inside that 0.6 s.
