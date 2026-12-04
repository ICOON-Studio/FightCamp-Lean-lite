"""WALK2B: the solved joints of the 22 game bones, every frame: global rotation (3x3, row-major) + position (cm) -> OUT_RB."""
import json
import numpy as np
ds = app.current_scene().domain_scene(); mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer()
NF = int(globals().get('N', ds.layers_viewer().frames_count()))
OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
GAME = {'Hips': 'pelvis', 'Spine': 'spine_01', 'Chest': 'spine_03', 'UpperChest': 'spine_05', 'Neck': 'neck_01', 'Head': 'head'}
for s, S in (('l', 'Left'), ('r', 'Right')):
    GAME.update({S + 'Shoulder': 'clavicle_' + s, S + 'UpperArm': 'upperarm_' + s, S + 'LowerArm': 'lowerarm_' + s,
                 S + 'Hand': 'hand_' + s, S + 'UpperLeg': 'thigh_' + s, S + 'LowerLeg': 'calf_' + s, S + 'Foot': 'foot_' + s,
                 S + 'Toes': 'ball_' + s})
rb = {'n': NF, 'bones': {}}
for g, c in GAME.items():
    t = bv.get_behaviour_by_name(OBJ[c], 'Transform')
    dr = bv.get_behaviour_data(t, 'global_rotation'); dp = bv.get_behaviour_data(t, 'global_position')
    rb['bones'][g] = {'r': [np.array(dv.get_data_value(dr, f).to_rotation_matrix(), float).round(6).tolist() for f in range(NF)],
                      'p': [[round(float(x), 3) for x in dv.get_data_value(dp, f)] for f in range(NF)]}
json.dump(rb, open(OUT_RB, 'w'))
print('readback', OUT_RB, NF, 'frames', len(rb['bones']), 'bones')
