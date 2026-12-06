"""liveguard3_gloves.py - LIVEGUARD3 (S602): the glove-off share read by the SAME pose reader as the audit (so a film made
without LIVEGUARD2's Reader bones can be held to LIVEGUARD2's 23 %). A glove is OFF the guard when its wrist is more than
DROP torso lengths under the nose or more than REACH torso lengths from it (torso = shoulder middle to hip middle); the two
numbers are set so the reader gives LIVEGUARD2's film what LIVEGUARD2's bone reader gave it (loops 0 %, mix 23-24 %).

    python tools/liveguard3_gloves.py <picked.npz> <t0-t1> [...]   -> LG3_GLOVES <window> man 0 x% man 1 y%
"""
import sys

import numpy as np

DROP, REACH = 0.40, 0.40   # the grid's best on LIVEGUARD2's film: its loops 0 % / 0 %, its mix 13 % / 22 % (bones: 23 / 24 %)


def off(k):
    sh = k[:, [5, 6]].mean(1); hip = k[:, [11, 12]].mean(1); torso = np.linalg.norm(sh - hip, axis=1)
    nose = k[:, 0]
    o = np.zeros(len(k), bool)
    for w in (9, 10):
        d = k[:, w] - nose
        o |= (d[:, 1] > DROP * torso) | (np.linalg.norm(d, axis=1) > REACH * torso)
    return o


def main():
    d = np.load(sys.argv[1]); t, P = d["t"], d["P"]
    for s in sys.argv[2:]:
        a, b = (float(x) for x in s.split("-")); m = (t >= a) & (t <= b) & ~np.isnan(P).any(axis=(1, 2, 3))
        print("LG3_GLOVES %s %s" % (s, " ".join("man %d %.0f%%" % (j, 100 * off(P[m, j]).mean()) for j in range(2))))


if __name__ == "__main__":
    main()
