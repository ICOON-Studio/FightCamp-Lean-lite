"""OVERHAND1: joint readback (cm) of the current scene, every frame -> WORKDIR/RB."""
import json, os, traceback
try:
    ds = app.current_scene().domain_scene(); mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer()
    N = ds.layers_viewer().frames_count(); P = 'Robot:Bip01 '
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    J = ['Pelvis', 'Spine3', 'Neck', 'Head', 'R UpperArm', 'R Forearm', 'R Hand', 'L UpperArm', 'L Forearm', 'L Hand',
         'L Foot', 'R Foot', 'L Toe0', 'R Toe0', 'L Calf', 'R Calf', 'R Thigh', 'L Thigh', 'R Clavicle', 'R Finger2']
    rb = {}
    for j in J:
        d = bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[P + j], 'Transform'), 'global_position')
        rb[j] = [[round(float(x), 2) for x in dv.get_data_value(d, f)] for f in range(N)]
    json.dump(rb, open(os.path.join(globals().get('DATA', r'E:/FightCamp/wt_tmp/OVERHAND1'), RB), 'w')); print('rb', RB, N)
except Exception:
    print('TRACEBACK', traceback.format_exc())
