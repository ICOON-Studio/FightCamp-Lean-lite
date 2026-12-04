"""OVERHAND2: the rear glove's path in a readback (cm, y up, +z forward) beside his head, frame by frame.  python path.py <rb.json>"""
import json, sys
rb = json.load(open(sys.argv[1]))
for f in range(len(rb['Head'])):
    H, S, h, L = rb['Head'][f], rb['R UpperArm'][f], rb['R Hand'][f], rb['L Hand'][f]
    print('%2d head y%4.0f z%4.0f | Rsh y%4.0f z%4.0f | Rhand x%4.0f y%4.0f z%4.0f | Lhand y%4.0f z%4.0f' % (f, H[1], H[2], S[1], S[2], h[0], h[1], h[2], L[1], L[2]))
