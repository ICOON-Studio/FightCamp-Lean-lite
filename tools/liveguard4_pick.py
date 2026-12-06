"""liveguard4_pick.py - LIVEGUARD4 (S602): pick the two boxers in a WHOLE fight read by liveguard3_extract.py.

liveguard3_pick.py keeps each man by the candidate nearest his hip in the frame before; over a whole broadcast (camera
cuts, replays, close-ups) a man lost stays lost. This re-acquires: when either man has been lost for REACQ frames, both
are picked again as the two most guard-like tall readable men (liveguard3_pick.feats), labelled by image side. A new
"run" id starts there (seg), so the audit's runs never join across a re-pick. Same output as liveguard3_pick.py
(t, seg, P[frame, man, 17, 2], Q scores, fps).

    python tools/liveguard4_pick.py <in.npz> <out.npz>
"""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from liveguard3_pick import feats  # noqa: E402

REACQ = 2
JUMP = 0.6


def pick(K, S, seg0):
    F = len(K)
    P = np.full((F, 2, 17, 2), np.nan, np.float32); Q = np.zeros((F, 2, 17), np.float32)
    seg = np.zeros(F, int); sid = 0
    prev = None; lost = [0, 0]
    for i in range(F):
        if i > 0 and seg0[i] != seg0[i - 1]:
            prev = None
        f = [feats(K[i, j], S[i, j]) if not np.isnan(K[i, j]).all() else (False, 0, None, 1, 9) for j in range(K.shape[1])]
        hmax = max([x[1] for x in f if x[0]] or [1])
        cand = [j for j, x in enumerate(f) if x[0] and x[1] >= 0.55 * hmax]
        if prev is None or max(lost) >= REACQ:
            g = sorted(cand, key=lambda j: f[j][4])[:2]
            if len(g) < 2:
                prev = None; seg[i] = sid; continue
            g.sort(key=lambda j: f[j][2][0])
            sid += 1; prev = [f[j][2] for j in g]; lost = [0, 0]
            for m, j in enumerate(g):
                P[i, m] = K[i, j]; Q[i, m] = S[i, j]
            seg[i] = sid
            continue
        used = set()
        for m in range(2):
            best, bd = None, 1e9
            for j in cand:
                if j in used:
                    continue
                d = np.linalg.norm(f[j][2] - prev[m]) / f[j][3]
                if d < bd:
                    best, bd = j, d
            if best is not None and bd <= JUMP:
                used.add(best); prev[m] = f[best][2]; lost[m] = 0
                P[i, m] = K[i, best]; Q[i, m] = S[i, best]
            else:
                lost[m] += 1
        seg[i] = sid
    return P, Q, seg


def main():
    d = np.load(sys.argv[1])
    P, Q, seg = pick(d["k"], d["s"], d["seg"])
    np.savez_compressed(sys.argv[2], t=d["t"], seg=seg, P=P, Q=Q, fps=d["fps"])
    both = (~np.isnan(P).any(axis=(2, 3))).all(1).mean()
    print("LG4_PICK", sys.argv[2], "frames", len(P), "re-picks", int(seg.max()), "both men read %.0f%%" % (100 * both))


if __name__ == "__main__":
    main()
