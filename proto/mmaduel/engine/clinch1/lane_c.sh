#!/bin/sh
# CLINCH1 swings on the locked design (n=80 an opponent, the owner v the three others, seats alternate, the same seeds for every arm):
# solo (ONLY:<f>:<card> v NONE) and leave-one-out (MINUS:<f>:<card> v ON)
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine
W; node clinch1/run_cl.mjs swing --arm NONE --owner boxer --n 80 --out swing_cl_NONE_boxer
W; node clinch1/run_cl.mjs swing --arm ON --owner boxer --n 80 --out swing_cl_ON_boxer
W; node clinch1/run_cl.mjs swing --arm NONE --owner kickboxer --n 80 --out swing_cl_NONE_kickboxer
W; node clinch1/run_cl.mjs swing --arm ON --owner kickboxer --n 80 --out swing_cl_ON_kickboxer
W; node clinch1/run_cl.mjs swing --arm NONE --owner wrestler --n 80 --out swing_cl_NONE_wrestler
W; node clinch1/run_cl.mjs swing --arm ON --owner wrestler --n 80 --out swing_cl_ON_wrestler
W; node clinch1/run_cl.mjs swing --arm NONE --owner bjj --n 80 --out swing_cl_NONE_bjj
W; node clinch1/run_cl.mjs swing --arm ON --owner bjj --n 80 --out swing_cl_ON_bjj
W; node clinch1/run_cl.mjs swing --arm ONLY:boxer:collar_tie --owner boxer --n 80 --out swing_cl_ONLY-boxer-collar_tie
W; node clinch1/run_cl.mjs swing --arm ONLY:boxer:short_elbow --owner boxer --n 80 --out swing_cl_ONLY-boxer-short_elbow
W; node clinch1/run_cl.mjs swing --arm ONLY:boxer:tight_guard --owner boxer --n 80 --out swing_cl_ONLY-boxer-tight_guard
W; node clinch1/run_cl.mjs swing --arm ONLY:boxer:cross_face_frame --owner boxer --n 80 --out swing_cl_ONLY-boxer-cross_face_frame
W; node clinch1/run_cl.mjs swing --arm ONLY:kickboxer:plum_grip --owner kickboxer --n 80 --out swing_cl_ONLY-kickboxer-plum_grip
W; node clinch1/run_cl.mjs swing --arm ONLY:kickboxer:knee_head --owner kickboxer --n 80 --out swing_cl_ONLY-kickboxer-knee_head
W; node clinch1/run_cl.mjs swing --arm ONLY:kickboxer:body_knee --owner kickboxer --n 80 --out swing_cl_ONLY-kickboxer-body_knee
W; node clinch1/run_cl.mjs swing --arm ONLY:kickboxer:frame_and_circle --owner kickboxer --n 80 --out swing_cl_ONLY-kickboxer-frame_and_circle
W; node clinch1/run_cl.mjs swing --arm ONLY:kickboxer:spinning_elbow --owner kickboxer --n 80 --out swing_cl_ONLY-kickboxer-spinning_elbow
W; node clinch1/run_cl.mjs swing --arm ONLY:wrestler:underhook --owner wrestler --n 80 --out swing_cl_ONLY-wrestler-underhook
W; node clinch1/run_cl.mjs swing --arm ONLY:wrestler:trip --owner wrestler --n 80 --out swing_cl_ONLY-wrestler-trip
W; node clinch1/run_cl.mjs swing --arm ONLY:wrestler:ground_elbow --owner wrestler --n 80 --out swing_cl_ONLY-wrestler-ground_elbow
W; node clinch1/run_cl.mjs swing --arm ONLY:wrestler:pummel --owner wrestler --n 80 --out swing_cl_ONLY-wrestler-pummel
W; node clinch1/run_cl.mjs swing --arm ONLY:bjj:collar_tie --owner bjj --n 80 --out swing_cl_ONLY-bjj-collar_tie
W; node clinch1/run_cl.mjs swing --arm ONLY:bjj:snap_down --owner bjj --n 80 --out swing_cl_ONLY-bjj-snap_down
W; node clinch1/run_cl.mjs swing --arm ONLY:bjj:go_behind --owner bjj --n 80 --out swing_cl_ONLY-bjj-go_behind
W; node clinch1/run_cl.mjs swing --arm ONLY:bjj:guard_elbow --owner bjj --n 80 --out swing_cl_ONLY-bjj-guard_elbow
W; node clinch1/run_cl.mjs swing --arm MINUS:boxer:collar_tie --owner boxer --n 80 --out swing_cl_MINUS-boxer-collar_tie
W; node clinch1/run_cl.mjs swing --arm MINUS:boxer:short_elbow --owner boxer --n 80 --out swing_cl_MINUS-boxer-short_elbow
W; node clinch1/run_cl.mjs swing --arm MINUS:boxer:tight_guard --owner boxer --n 80 --out swing_cl_MINUS-boxer-tight_guard
W; node clinch1/run_cl.mjs swing --arm MINUS:boxer:cross_face_frame --owner boxer --n 80 --out swing_cl_MINUS-boxer-cross_face_frame
W; node clinch1/run_cl.mjs swing --arm MINUS:kickboxer:plum_grip --owner kickboxer --n 80 --out swing_cl_MINUS-kickboxer-plum_grip
W; node clinch1/run_cl.mjs swing --arm MINUS:kickboxer:knee_head --owner kickboxer --n 80 --out swing_cl_MINUS-kickboxer-knee_head
W; node clinch1/run_cl.mjs swing --arm MINUS:kickboxer:body_knee --owner kickboxer --n 80 --out swing_cl_MINUS-kickboxer-body_knee
W; node clinch1/run_cl.mjs swing --arm MINUS:kickboxer:frame_and_circle --owner kickboxer --n 80 --out swing_cl_MINUS-kickboxer-frame_and_circle
W; node clinch1/run_cl.mjs swing --arm MINUS:kickboxer:spinning_elbow --owner kickboxer --n 80 --out swing_cl_MINUS-kickboxer-spinning_elbow
W; node clinch1/run_cl.mjs swing --arm MINUS:wrestler:underhook --owner wrestler --n 80 --out swing_cl_MINUS-wrestler-underhook
W; node clinch1/run_cl.mjs swing --arm MINUS:wrestler:trip --owner wrestler --n 80 --out swing_cl_MINUS-wrestler-trip
W; node clinch1/run_cl.mjs swing --arm MINUS:wrestler:ground_elbow --owner wrestler --n 80 --out swing_cl_MINUS-wrestler-ground_elbow
W; node clinch1/run_cl.mjs swing --arm MINUS:wrestler:pummel --owner wrestler --n 80 --out swing_cl_MINUS-wrestler-pummel
W; node clinch1/run_cl.mjs swing --arm MINUS:bjj:collar_tie --owner bjj --n 80 --out swing_cl_MINUS-bjj-collar_tie
W; node clinch1/run_cl.mjs swing --arm MINUS:bjj:snap_down --owner bjj --n 80 --out swing_cl_MINUS-bjj-snap_down
W; node clinch1/run_cl.mjs swing --arm MINUS:bjj:go_behind --owner bjj --n 80 --out swing_cl_MINUS-bjj-go_behind
W; node clinch1/run_cl.mjs swing --arm MINUS:bjj:guard_elbow --owner bjj --n 80 --out swing_cl_MINUS-bjj-guard_elbow
echo LANE_C_DONE
