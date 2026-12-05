"""MOVEPUNCH1 (S600): pixels that differ between two renders of the same run (each picture and solo picture).
python tools/movepunch_diff.py <dir_a> <dir_b> <run> [thr=30]"""
import sys, json, os
import numpy as np
from PIL import Image
a, b, run = sys.argv[1:4]; thr = int(sys.argv[4]) if len(sys.argv) > 4 else 30
fa = json.load(open(os.path.join(a, 'frames.json')))['runs'][run]['files']
tot = 0
for f in fa:
    for suf in ('', '_solo_red', '_solo_blue'):
        p = f.replace('.png', suf + '.png')
        x = np.asarray(Image.open(os.path.join(a, p)).convert('RGBA')).astype(int); y = np.asarray(Image.open(os.path.join(b, p)).convert('RGBA')).astype(int)
        n = int((np.abs(x - y).max(axis=2) > thr).sum()); tot += n
        print('DIFF %-40s %7d px' % (p, n))
print('DIFF_TOTAL %s %d px over %d' % (run, tot, thr))
