# WALK2B - the four boxing steps keyed in Cascadeur on OUR body (S599)

The route (each step's output feeds the next; work files stay in E:/FightCamp/wt_tmp/WALK2B, never git):
1. `<godot> --headless --audio-driver Dummy --path . --script res://tools/walk2b_pose.gd -- <wt_tmp>/pose_wait0.json`
   (through `python ops/Tools/godot_slot.py run --who <you> -- ...`): the guard = st_wait frame 0 on FREE PLAY's body
   (mh_boxer_11), every bone's rest and pose.
2. `blender -b --factory-startup -P pose_fbx.py -- assets/models/metahuman/mh_boxer_11.glb <wt_tmp>/pose_wait0.json <wt_tmp>/guard.fbx`:
   the same body posed in that guard (all 341 bones matched by rest head, head miss 0.000 cm).
3. `python ops/Tools/cascadeur/ensure_server.py --hidden`, then
   `python ../cascrefine1/send.py import_rig.py FBX=<wt_tmp>/guard.fbx SAVE=<wt_tmp>/guard_rigged.casc`: Biped quick rig
   (MetaHuman names). Cascadeur space = Godot's x 100, same axes (checked: pelvis 0.4 / 90.4 / 2.0 both).
4. Per take, a FRESH hidden instance (reloading a scene over a populated one deadlocked Cascadeur here):
   `send.py load.py CASC=<wt_tmp>/guard_rigged.casc`, `send.py author.py DIR=in|out|left|right OUT_RB=<wt_tmp>/rb_<dir>.json
   SAVE=<wt_tmp>/step_<dir>.casc` (author.py runs readback.py), then stop that instance by its PID.
5. `python foot_db_add.py <repo> <wt_tmp>`: the four takes' rows in assets/data/foot_db.json (move_s = first foot leaves ..
   second foot down; every other row byte for byte).
6. `<godot> ... --script res://tools/walk2b_bake.gd -- <wt_tmp>/rb_<dir>.json st_<in|out|l|r>_c`: the take the game plays
   (assets/anim/baked/steps/st_*_c.res): each bone's world turn since frame 0 laid on the guard's own world pose.
7. Ruler: `tests/walk_ruler_test.gd -- table notakes set=st_in_c,st_out_c,st_l_c,st_r_c [inorder]`; films: tools/walk_film.gd
   on the hidden desktop; `python film.py <before dir> <before log> <after dir> <after log> docs/walk2b <numbers.txt>`.
AutoPhysics was not run on these takes: the keys are balanced by construction (pinned feet, the hips between them) and
OVERHAND2 measured it moving a balanced take 0.0 cm; CASCREFINE1 found its dialog blocks the hidden server.
