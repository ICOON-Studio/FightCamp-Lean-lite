# ROLLHALF (S593) - the pack's roll at half size

Bake: `tools/animo_bake.gd -- takes=Bend_At_Waist amount=0.5` -> `E:/FightCamp/wt_tmp/animo_baked/animo_Bend_At_Waist_a50.res` (err=0).
Runs: `tools/pics2d_anim_ans.gd -- E:/FightCamp/wt_tmp/ROLLHALF art=toon set=m south=blue ans=roll:Bend_At_Waist_a50 layers=1 solo=1`
-> `PICS2D_ANIM runs=6 frames=138 refused=0 gate_failed=0` (both colours, Long / Mid / Close, 23 frames each, contact 5 at 0.38 s).

At the contact, from our guard: head 0.34 m toward him and 0.34 m DOWN (full size: 0.49 toward, 0.72 down - "folds to belt
height"). Sheets (opened): `ops/previews/s593_rollhalf/roll_half_mid.png`, `roll_half_close.png`.
- Mid: the dip goes to his shoulder height, under the line of a hook, and back to the guard. Reads as a roll.
- Close: the head still runs into red's chest for 3-4 frames (the bodies overlap) - the same Close fault as full size
  (ANIMOANS1 result "What is still not right" 1 and 3: the Philly forward lean at the Close spot).
Not merged: the runs are in the work folder; they replace `<colour>_ans_roll[_r2|_r1]` in img/anim + img/layers through
`anim_web.py` + `layers_cut.py` once ANSWERPICS1 has handed the page back (it owns the picture files today).
