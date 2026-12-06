# OVERHAND5 - the overhand LIFTED from real film (Cartwheel), S603, 6 Dec 2026

Method (OVERHAND_SCOPE_S602.md, quoted): "THE OVERHAND IS NOT AUTHORED BY HAND ANY MORE ... lifted from real video by a
video-to-3D motion tool, retargeted to our men, compared side by side to the source film." His Q-414: "Yes, Cartwheel trial".

## What was done
- Three side-view overhands from the coach film OVERHAND4 measured (`oFzdYw3fHbA` at 81.03 / 272.75 / 305.32 s), cut to
  3.2 s / 2.0 s / 2.0 s mp4s (E:/FightCamp/wt_tmp/OVERHAND4/cartwheel/), run through Cartwheel Performance Capture on his trial
  (Comic 4, 2 actors, Detailed, 60 fps, FBX for Blender, no curve simplification; 81 and 272 with strict foot planting, 305 without).
  The trial takes ONE clip per batch. A 2 s clip costs about 3 credits (111.7 left after clip 2).
- Files (outside git): E:/FightCamp/packs/cartwheel/oh81, oh272, oh305 (FBX per actor on Meta's MHR rig, the camera, renders).
- `tools/cartwheel_bake.gd`: the Animo bake (tools/animo_bake.gd, now with an overridable bone table and t0/t1) with the MHR
  name table; `bones` prints the rig, `probe` prints the SOURCE joints. `tools/cartwheel_read.gd` reads a baked take on our body.
- Window baked: contact - 0.6 s to contact + 0.5 s (oh_contact=0.6), rendered with OVERHAND4's settings (ring camera, range 2).

## Numbers (right glove / elbow height over the hips, m)
| | source glove peak | source head | baked on our man: glove peak / head / elbow / shoulder |
|---|---|---|---|
| clip 81 (Actor 2) | 0.80 | 0.63 | 0.65 / 0.52 / 0.56 / 0.46 |
| clip 272 (Actor 2) | 0.77 | 0.57 | - |
| clip 305 (Actor 1) | 0.85 | 0.59 | - |
The retarget keeps the arc (glove 0.13 m over the head, elbow 0.10 m over the shoulder, 0.2 s before contact).

## Reading (Claude)
- RAW lift (the "missed" run, no aim layer): the arm goes up and over, elbow out and high - the shape four keyed rounds missed.
  Clip 305 is the closest to its film.
- LANDED (game aim on): PunchAim pulls the glove up to 0.19 m to the target over the last 0.22 s and flattens the arc
  toward a hook. If he likes the raw shape, the overhand needs a weaker / later finish (its own MAX_M / IN_S), not new keys.
- Missing v the film: the coach lunges (rear leg long, hips forward) and bends his head under the arm; the lifted hips move
  only 4-6 cm, with foot planting on OR off - Cartwheel reads little travel from this film. A lunge would need a clip with a
  clearer step, or a hips offset added to the take.
- Cartwheel's arm peak comes ~0.1-0.2 s later than the film's blur suggests (the film's arm is already high at -0.43 s).

## Sheets
docs/overhand5_sheet.jpg (clips 81, 272), docs/overhand5_sheet_305.jpg (clip 305): film / raw lift / landed, 7 moments.
## His "i think you need to bend the body a bit" (S603)
`cartwheel_bake.gd lean=<deg>`: the trunk bends forward about THIS frame's hips side axis (the lifted man faces his partner, not
his rest direction - the first try used the rest axis and bent him backward), growing from 0 at 0.15 s to the whole angle at the
contact. Head ahead of the hips at the contact 0.25 m -> 0.36 m (12 deg) / 0.44 m (22 deg). docs/overhand5_bend.jpg:
22 deg raw reads closest to the film; 22 deg landed fails the picture gate (heads 0.45 m apart, he leans into the other man:
the run would start a little further out); 12 deg lands clean.

## The HD lift (his "ok, lift the HD clips", S603)
John's six side-view clips (ops/research/OVERHANDSRC1_JOHN_JOHN.md). Lifted: Christoph Delp's slow demo (720p50, the biggest loop),
World Class Boxing (1080p60, full speed, 2 clips; wcb1 lifted, not yet rendered). Cartwheel: 2 actors, Detailed, foot planting OFF.
- Delp (sped up 3x: cartwheel_bake.gd speed=3, animo_bake.gd _tstep): the load matches the film (rear glove low behind the hip),
  the body turns and leans in, the head steps ~40 cm in (the old clip: 4-6 cm); the glove peaks 20 cm over his head.
- WCB2 (real speed): glove 10 cm over the head, the head dips ~10 cm and steps ~30 cm in: a full-speed overhand body.
- Still short of the film at contact: the coach's elbow over his head and the forearm coming DOWN; ours reaches forward at head
  height on the ring camera (a 3/4 raised view; the film is side-on).
Sheet: docs/overhand6_hd_sheet.jpg. Cartwheel credits ~85 left after the three HD clips.

STOP here: nothing installed, no runs rendered for the game, until his eye on the sheets.
