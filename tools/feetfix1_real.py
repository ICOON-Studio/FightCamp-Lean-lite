"""feetfix1_real.py - FEETFIX1 (S610): a REAL boxer's feet between punches, read off film - the bar for our waiting men.

Reference (measuring only, nothing of it is copied into the game): Calzaghe v Lacy broadcast, 2006 (the 90 s copy on disk at
E:/FightCamp/fight_video_data/broadcast/calzaghe_lacy_300_390.mp4, 1280x720, 50 fps, side-on ring camera; both men bounce on
their feet between exchanges). Reader: rtmlib BodyWithFeet (YOLOX-m + RTMPose-m Halpe26: heels and big toes) on the CPU.

    python tools/feetfix1_real.py read <video> <out.npz> [step=2]     every step-th frame: the two tallest people's 26 points
    python tools/feetfix1_real.py table <out.npz>                      the sole pitch (heel -> big toe off level, heel up = +)

Per foot and frame, kept only when heel, toe, ankle and knee are all read (score >= 0.6), the shin is bare skin (a fighter in
shorts, never the referee's trousers), and the foot is side-on (its heel-toe length 0.35-0.9 of the shin's on the picture: a
foot toward the camera reads steep for nothing; a longer one is a misread).
PLANTED: the toe within 2 % of the man's height of his lower toe in the same frame; else AIRBORNE.
Prints FEETFIX1_REAL planted n p50 p95 max | airborne n p50 p95 max (deg), and the share of planted feet with the heel down
(sole <= 8 deg).
"""
from __future__ import annotations

import sys

import numpy as np

KN = {"L": (13, 15, 20, 24), "R": (14, 16, 21, 25)}   # knee, ankle, big toe, heel (Halpe26)


def read(video: str, out: str, step: int) -> None:
    import cv2
    import onnxruntime as ort
    _IS = ort.InferenceSession

    def _two(*a, **kw):   # 2 threads: the PC rule (the watchdog read RED at 97 % CPU with every core on it)
        so = kw.pop("sess_options", None) or ort.SessionOptions()
        so.intra_op_num_threads = 2
        so.inter_op_num_threads = 1
        path = kw.pop("path_or_bytes", None) or a[0]
        return _IS(path, so, **kw)
    ort.InferenceSession = _two
    from rtmlib import BodyWithFeet
    pose = BodyWithFeet(mode="balanced", backend="onnxruntime", device="cpu")
    cap = cv2.VideoCapture(video)
    fps = cap.get(cv2.CAP_PROP_FPS)
    K, S, T = [], [], []
    i = 0
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        if i % step == 0:
            kp, sc = pose(fr)
            kp = np.asarray(kp).reshape(-1, 26, 2)
            sc = np.asarray(sc).reshape(-1, 26)
            h = np.array([np.ptp(k[s > 0.3, 1]) if (s > 0.3).sum() > 4 else 0 for k, s in zip(kp, sc)]) if len(kp) else np.zeros(0)
            pick = np.argsort(-h)[:2]
            k2 = np.full((2, 26, 2), np.nan)
            s2 = np.zeros((2, 26))
            for j, p in enumerate(pick):
                k2[j], s2[j] = kp[p], sc[p]
            K.append(k2); S.append(s2); T.append(i / fps)
            if len(T) % 100 == 0:
                print("read", len(T), "frames", flush=True)
        i += 1
    np.savez_compressed(out, k=np.array(K), s=np.array(S), t=np.array(T), fps=fps, video=video)
    print("FEETFIX1_REAL read %d frames of %d (every %d) -> %s" % (len(T), i, step, out))


def bare_shins(npz: str, video: str) -> np.ndarray:
    """[frame, man, foot] True when the shin's middle is skin, not cloth: the referee (long black trousers) is read as one of
    the two tallest people about half the time (seen on docs/feetfix1/real_feet_read.jpg's first try)"""
    import cv2
    d = np.load(npz)
    K, T = d["k"], d["t"]
    cap = cv2.VideoCapture(video)
    fps = cap.get(cv2.CAP_PROP_FPS)
    want = {int(round(t * fps)): i for i, t in enumerate(T)}
    out = np.zeros((len(T), 2, 2), bool)
    j = 0
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        if j in want:
            i = want[j]
            hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
            for m in range(2):
                for f, (kn, an, _to, _he) in enumerate(KN.values()):
                    p = (K[i, m, kn] + K[i, m, an]) / 2
                    if not np.all(np.isfinite(p)):
                        continue
                    x, y = int(p[0]), int(p[1])
                    patch = hsv[max(0, y - 3):y + 4, max(0, x - 3):x + 4].reshape(-1, 3)
                    if len(patch):
                        h, s, v = np.median(patch, axis=0)
                        out[i, m, f] = v > 90 and 20 < s < 200 and (h < 25 or h > 165)   # skin: warm hue, some colour, not dark
        j += 1
    return out


def table(npz: str, video: str = "") -> dict:
    d = np.load(npz)
    K, S, T = d["k"], d["s"], d["t"]
    bare = bare_shins(npz, video or str(d["video"]))
    dt = float(np.median(np.diff(T)))
    win = max(1, int(round(0.5 / dt)))
    res = {"planted": [], "airborne": []}
    for m in range(2):
        ys = K[:, m, :, 1]
        tall = np.nanmax(ys, axis=1) - np.nanmin(ys, axis=1)
        toes = np.nanmax(np.stack([K[:, m, 20, 1], K[:, m, 21, 1]], 1), axis=1)   # the lower toe (y down)
        for fi, (f, (kn, an, to, he)) in enumerate(KN.items()):
            for i in range(len(T)):
                s = S[i, m]
                if min(s[kn], s[an], s[to], s[he]) < 0.6 or not np.isfinite(tall[i]) or tall[i] < 50 or not bare[i, m, fi]:
                    continue
                k, a, t, h = K[i, m, kn], K[i, m, an], K[i, m, to], K[i, m, he]
                shin = np.linalg.norm(a - k)
                foot = t - h
                if shin < 1 or abs(foot[0]) < 0.35 * shin or np.linalg.norm(foot) > 0.9 * shin:
                    continue
                sole = np.degrees(np.arctan2(t[1] - h[1], abs(foot[0])))
                # PLANTED: this toe as low as the man's lower toe in the same frame (within 2 % of his height: one foot is on
                # the canvas but in a hop; the window floor of the first try read 38 feet - the broadcast camera pans and
                # zooms, so a floor over 1 s is not one height)
                planted = (toes[i] - t[1]) <= 0.02 * tall[i]
                res["planted" if planted else "airborne"].append(sole)
    out = {}
    for k, v in res.items():
        v = np.array(v)
        out[k] = (len(v), float(np.percentile(v, 50)) if len(v) else 0, float(np.percentile(v, 95)) if len(v) else 0, float(v.max()) if len(v) else 0)
    p = np.array(res["planted"])
    print("FEETFIX1_REAL %s planted n=%d p50=%.1f p95=%.1f max=%.1f | airborne n=%d p50=%.1f p95=%.1f max=%.1f | planted heel down (sole<=8) %.0f %%" % (
        npz, *out["planted"], *out["airborne"], 100.0 * float((p <= 8).mean()) if len(p) else 0))
    return out


if __name__ == "__main__":
    if sys.argv[1] == "read":
        st = int(next((a[5:] for a in sys.argv if a.startswith("step=")), "2"))
        read(sys.argv[2], sys.argv[3], st)
    else:
        table(sys.argv[2])
