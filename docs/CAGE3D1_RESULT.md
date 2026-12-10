# CAGE3D1 - a real MMA cage in the 3D fight; the ring with 3 lower ropes (S611, 10 Dec): result

Task: ops/research/TASK_CAGE3D1.md. Plan: ops/research/FIGHT3D_SCOPE_S611.md phase 3. Branch cage3d1 (not merged).
Our own art only: code-built meshes and one chain-link texture made in code; no glow, nothing emissive; no 2D art; no pose
correction layer; scripts/rules and the HUD untouched.

## 1. The cage (scripts/fight3d/CageSet.gd, new)
- Eight sides, flats facing the axes. **Size chosen: the flats stand where the ropes stood (2.75 m from the middle = RING_M / 2)**,
  so 5.5 m flat to flat, 5.95 m post to post (about 18-19.5 ft). Why: every edge rule the stage already has (HitStep,
  PushOff, the referee, the knockdown count) puts a man at RING_M / 2, so with the fence there a man driven back meets the wire.
  The men keep the room they had along the four axis sides; the corners lose the square's pockets (a man in a corner
  pocket at (2.5, 2.5) would stand outside the diagonal side, but the MMA duel has no corner card and the stills never saw one).
  - Primary source: ufc.com/octagon - fence 5 ft 9 in (1.75 m) from the canvas to the top; the standard UFC cage is 30 ft across,
    and the smaller one 25 ft (7.6 m) inside. So ours is smaller than either UFC cage; regional shows use smaller cages, but
    I have no primary source for their exact sizes. To use the UFC's 25 ft, change one number (`build(RING_M * 0.5, ...)`
    in RingSet) - but then the edge rules above stop at 2.75 m, a metre short of the fence.
    https://www.ufc.com/octagon ; https://en.wikipedia.org/wiki/Mixed_martial_arts_cage
- Fence 1.75 m over the canvas, its top at the top of the padded rail. Black-coated chain-link in 5.5 cm diamonds (a 32 px
  tile, 18% of it wire, alpha-blended, anisotropic mipmaps), so the crowd shows through. Black padded posts at the 8 corners
  (r 8.5 cm), a padded top rail and a 22 cm padded strip at the foot of each side.
- Canvas: an octagon (grey) with its top at y = 0, the platform under it. The printed centre: a red ring, a light ring and a red
  diamond (plain shapes, no brand).
- The arena's light: as the ring's, with glow switched off for the cage.
- Switch: `FightStage.arena` ("ring" by default; the MMA screen PC3D sets "cage" before setup). RingSet.build(ring_m, apron_m,
  arena) builds CageSet or the ring; `ring_side` is then the cage's sides and posts, `ropes` is null (FightStage already skips
  null ropes).

## 2. Camera B sees through the near fence (scripts/fight3d/RopeFade.gd)
- A cage side (panel, rail and foot strip fade together, one id) fades when the lens stands outside it and a line from the lens
  to the pair crosses it. A cage post fades when it stands within 25 cm of such a line.
- "The pair" = nine points from 0.5 m beyond one man to 0.5 m beyond the other, kept 2.55 m from the middle. First tries were
  worse, and the stills showed why: with only the two men's middles plus or minus 0.2 m (the rope rule), a faded panel's edge
  cut across a man's shoulder, and a padded post stood solid in the gap between the men at CLOSE.
- Faded cage parts go to alpha 0.04. At the ropes' 0.18 the diamonds still showed over the men. The fence stays
  alpha-blended when it comes back to full (its holes).

## 3. The ring for boxing (scripts/fight3d/RingSet.gd)
- 3 ropes at 0.40 / 0.78 / 1.16 m (were 0.45 / 0.85 / 1.25), posts 1.30 m (were 1.45). The top rope sits at the men's chest
  (docs/cage3d1/ring3.png). The middle rope is still red. The old boxing fight (fight4), REPLAY A FIGHT and the ring entry are
  all green (below).
- Not changed (not my files): ReactionBubbles.POST_TOP still says 1.45 m (a bubble over the red post, now 15 cm above it);
  CornerIK's comment names the 1.25 m top rope (a lower rope only gives the duck more room).

## 4. Men on the canvas: feet to floor, measured as drawn
tools/cage3d1_stills.gd reads each foot's lowest point by skinning the meshes on the CPU: every vertex whose heaviest bone is a
foot, toe or ball bone, posed by the skeleton. 40 s of a played bout (seed 611, the real fight screen, 4 reads a second);
frames where a man is down, on the ground or falling are left out. Height of the LOWER foot's lowest point over the canvas:

| man | frames | min | median | max | share within -0.5..3 cm |
|---|---|---|---|---|---|
| you (blue) | 161 | -1.3 cm | +0.2 cm | +6.0 cm | 89% |
| him (red) | 161 | -1.3 cm | -0.2 cm | +2.8 cm | 86% |

Stills: fence.png feet +2.5/+0.2 and +2.2/-0.2 cm; ring3.png -0.9/-1.2 and -0.1/+0.1 cm. Median on the floor. The misses: a
sole up to 1.3 cm into the canvas, and blue up to 6 cm clear for a moment. Both come from the takes and FloorStand, which
this task does not own (no correction layer added). The "flying" look on the S610 still came from the 2D picture; in 3D
the feet stand.

## Visual gate (opened, game camera B on the hidden desktop, docs/cage3d1/)
long.png (a teep at LONG/MID), mid.png (a head kick, the near-left fence solid beside them, the near side faded), close.png
(CLOSE: the post that stood between them is gone), kick_blocked.png, knockdown.png (the KNOCKDOWN banner over the band is the
HUD's, known), fence.png (him backed onto the fence on his side), feet_run_end.png, ring3.png (boxing ring, 3 ropes).
Reports: report.json, report_knockdown.json, cage3d1_report.json. Each windowed run ended with a segfault from the
python / hidden_desktop wrapper on exit, after every file was written (the outputs are complete).

## RESULT lines
RESULT: tests/cage_set_test.gd -> CAGE_SET failures=0 (17 PASS: 8 sides + 8 posts, no rope, flats 2.750 m, top 1.75-1.83 m, chain-link 18% wire alpha-blended, canvas top 0.000, no glow, ring 3 ropes top 1.16 m, near side fades whole and only it, post in front fades / behind stays, lens inside fades none)
RESULT: tests/cage_set_test.gd on main -> not run; it cannot pass there (no CageSet.gd, RingSet.build takes 2 arguments)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures
RESULT: tests/md_clip_test.gd -> PASS CLIP no body inside the other on 63 kicks fired from LONG/MID/CLOSE (0 frames inside); MDCLIP failures=0
RESULT: tests/md_beatlist_test.gd -> MD BEATLIST: 64 bouts, 15414 lines, 3165 beats, 0 failures
RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=0 exchanges=23 rounds=3
RESULT: tests/fight4_replay3d_test.gd -> REPLAY3D ok beats=85 diff=0
RESULT: tests/cam_line_test.gd -> CAM_LINE failures=0
RESULT: tests/ring_ropes_entry_test.gd -> PASS (faded 3 solid 9); tests/ropes_contract_test.gd -> ROPES_CONTRACT PASS fails=0

## Next
- His eye on the stills (cage look, fence size, canvas grey vs the old blue).
- MDBeatList still captions the "cage" beats ("no cage in the ring yet"). Now there is a cage, so a cage beat can walk the pair
  to the fence (fence.png shows the placement works). That belongs to the beat list or the v2 player, not this task.
- Feet: a sole up to 1.3 cm into the canvas, and one man briefly 6 cm up, are FloorStand / take work if he still sees "flying".

CAGE3D1 DONE
