# Video critic (frames, claude-opus-5-5, 30 fps) - walk6_after_front.mp4

Brief: critic_brief_dense_lr.md

# WALK6 dense window 2: front view, 00:28.90 to 00:32.27, judged at 30 stills a second

Times are the ones printed in each still's corner. They run one picture (0.03 s) later than the file names: `f_0000_t28.87` shows 00:28.90. The boxer stands about 350 px tall in the 960 px stills, so 1 px is about 5 mm, and a floor tile near the feet is about 100 px (0.5 m). I measured motion by comparing the same body point (head top, the white waistband, the boot soles) between consecutive stills. I can't see what happens between stills.

What happens, measured:
- **Stand:** 00:28.90 to 00:29.57.
- **Step left (his left, your right):** lead foot leaves at 00:29.60 and lands at about 00:29.73. Rear foot leaves at 00:29.83 and lands at 00:29.93.
- **Stop:** 00:29.93 to 00:31.00. **This is about 1.07 s, not the briefed 0.6 s.**
- **Step right:** rear foot leaves at 00:31.00 and lands at about 00:31.10. Lead foot leaves at 00:31.20 and lands at 00:31.30.
- **Stand:** 00:31.30 to 00:32.27.

Each foot leaves in the right order for its step. Stance width after each step is the same as before it (about 63 to 67 px between the boots).

---

## Scores

### 1. The stop: **7/10**
He is not a statue. Over 00:29.93 to 00:31.00 there is a slow, steady bounce that you can follow from still to still. The waistband (hips) and head top move like this:

| Time | Waistband (y) | Head top (y) | Position |
|---|---|---|---|
| 00:30.03 | 250 | 111 | low |
| 00:30.20 | 246 | 106 | high |
| 00:30.47 | 250 | 110 | low |
| 00:30.70 to 00:30.80 | 244 to 245 | 105 | high |
| 00:30.97 | 252 | 110 | low |

- That is a bounce of about 0.45 to 0.5 s with a 5 to 6 px rise and fall.
- The head also sways sideways 505 to 515 px, the gloves drift about 8 px (glove tops at 120 to 130), and the head tilt changes.
- Each change between consecutive stills is 1 to 2 px. It never freezes for more than a picture or two, and it never jumps.

Why not higher: the bounce is only about 2.5 to 3 cm, and the knees barely change angle across the stop. You only see it by flipping between stills; at game distance it will read as nearly still. A boxer in his stance has knees you can see working, not only a drifting head. The two stands (00:28.90 to 00:29.57 and 00:31.30 to 00:32.27) look the same: alive but small, with head tilt and glove drift doing most of the work.

### 2. The joins: **6/10**
- **Stand into step left (00:29.57 to 00:29.70): clean.** Waistband sideways speed per picture is -2, +2, +5, +5, then +9. It builds smoothly with no pop.
- **Step left into the stop (00:29.83 to 00:29.93): the body brakes too hard.** Waistband sideways speed falls from 8 px per picture (00:29.80 to 00:29.83) to 1 (00:29.83 to 00:29.87) and then 1 again. The head does the same: 500, 510, 512, 512. The trunk stops dead in one picture while the rear foot is still travelling (445, 458, 467, then lands at 470 at 00:29.93). The foot then slides in under a body that is already parked. The settle downward (waistband 246 to 250) comes only at about 00:30.03, a little late after the landing.
- **Stop into step right (00:31.00 to 00:31.13): one jump.** Waistband speed is 1, 5, 4, then **13** px per picture between 00:31.10 and 00:31.13. That is the biggest single-picture change in the window: the hips go from drifting to full speed in one step, roughly 7 cm in 33 ms.
- **Step right into the stand (00:31.20 to 00:31.30): the same hard brake as step left.** Speed goes 13, 7, then 1, 1. The hips are parked by 00:31.23 to 00:31.27 while the lead foot is still sliding in (518, 505, then lands at 493 at 00:31.30). After landing, the head drifts back 458 to 465 (00:31.30 to 00:31.37), which is a nice small settle.
- No frames are repeated, frozen or teleported anywhere.

### 3. The weight before the step: **6/10**
- **Step right: good (about 8 on its own).** From 00:30.80 to 00:30.97 the hips move about 7 px towards the lead foot (waistband 520 to 527) and sit down 7 px (245 to 252). Only then does the rear foot leave, at 00:31.00. Before the lead foot leaves at 00:31.20, the trunk has crossed fully over the rear foot (waistband 517 to 479, from 00:31.10 to 00:31.20, with both feet down). That is the right order.
- **Step left: weak (about 5 on its own).** The lead foot leaves at 00:29.60 with the hips where they always sit when standing (waistband 473 to 475, the same as at 00:31.30). There is no loading of the rear foot first: the head drifts only 465 to 460 over 00:28.90 to 00:29.53, which is within the normal standing sway, and there is no sit-down. The second half is fine: the trunk rides over the lead foot (waistband 475 to 521, 00:29.63 to 00:29.83) before the rear foot leaves at 00:29.83.

---

## Defects, most important first
1. **The body stops dead at the end of both steps** (00:29.83 to 00:29.87 and 00:31.23 to 00:31.27). Sideways speed drops from 7 or 8 px per picture to 1 in one picture, while the trailing foot is still in the air for 2 to 3 more pictures. It reads as hitting a wall, then the foot catching up.
2. **The step right starts with a lurch** (00:31.10 to 00:31.13): hip speed jumps from 4 to 13 px per picture.
3. **No load onto the rear foot before the step left** (00:29.40 to 00:29.60): the lead foot lifts from a neutral standing position.
4. **The stand and the stop are too small to read**: about 5 px of bounce with almost no knee bend (00:30.03 to 00:30.97, also 00:28.90 to 00:29.57 and 00:31.30 to 00:32.27).
5. **The stop lasts about 1.07 s instead of about 0.6 s** (00:29.93 to 00:31.00).
6. **The landing settle comes late** after the step left: the hips only drop about 0.1 s after the rear foot lands (00:29.93 to 00:30.03).

## Changes that would take each item to 10/10

**The joins (6 to 10)**
1. **Ease the sideways travel of the hips (pelvis) out over the trailing foot's landing, not before it.** The last 20% of hip travel should finish on the picture the trailing foot plants (00:29.93 and 00:31.30), with speed falling over 3 to 4 pictures (about 8, 5, 3, 1 px per picture) instead of 8, then 1. A simple fix is to end the hip curve with an ease-out timed to the trailing foot's plant, or to drive the trailing foot from the hips so they arrive together.
2. **Ramp up the start of the step right.** Hip speed should climb over 3 pictures (about 4, 7, 10, 13 px per picture) from 00:31.03, not jump from 4 to 13 between 00:31.10 and 00:31.13. Start the hip shift one picture earlier, while the rear foot is still settling, so the speeds overlap.
3. **Put the landing absorb on the plant picture.** The hips should drop 4 to 6 px over 2 to 3 pictures starting the picture the trailing foot lands (00:29.93 and 00:31.30), then rise back into the stance bounce. Today it starts about 3 pictures late after the step left.

**The weight before the step (6 to 10)**
1. **Before the lead foot lifts for the step left, load the rear foot.** Over the last 0.12 to 0.15 s of the stand (about 00:29.43 to 00:29.57), move the hips about 8 to 10 px (4 to 5 cm) towards the rear foot and sit them about 5 px lower. Let the lead foot lift only once that is done. Mirror what the step right already does (00:30.80 to 00:30.97).
2. Keep the second half of both steps as it is (trunk fully over the new foot with both feet down, before the other foot lifts). It is correct; don't break it while fixing the joins.

**The stop (7 to 10)**
1. **Double the bounce and drive it from the knees.** Hips should rise and fall about 10 to 12 px (5 to 6 cm) with a knee bend you can see, keeping the 0.4 to 0.5 s period. Head and gloves should follow the hips one or two pictures late, so they don't move as one rigid block.
2. **Add a slow weight rock between the feet** (hips about 6 to 8 px side to side over about 1 s), on top of the bounce, so the stance shows weight moving and not only height.
3. **Bring the stop down to about 0.6 s** (trailing-foot plant to the next lift-off) to match the brief. The bounce must not restart from its rest pose at the start of the stop: it should pick up from the landing absorb (change 3 under the joins).
