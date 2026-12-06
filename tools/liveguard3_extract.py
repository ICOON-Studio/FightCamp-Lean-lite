"""liveguard3_extract.py - LIVEGUARD3 (S602): ONE pose reader for both films (ours and the real one).

RTMPose-m (body7, COCO 17 points) behind YOLOX-m, through rtmlib on the CPU (models cached in ~/.cache/rtmlib). Every person
in each sampled frame is kept (points in source pixels + scores); picking the two boxers is liveguard3_pick.py's job.
Reference film only: the video stays in ops/previews/ (git-ignored); nothing of it goes into the game or git.

    python tools/liveguard3_extract.py <video> <out.npz> <t0-t1[,t0-t1...]> [fps=6]
"""
import os
import sys

os.environ.setdefault("OMP_NUM_THREADS", "4")
import cv2
import numpy as np


def main():
    video, out, segs = sys.argv[1], sys.argv[2], sys.argv[3]
    fps = float(sys.argv[4]) if len(sys.argv) > 4 else 6.0
    from rtmlib import Body
    body = Body(mode="balanced", backend="onnxruntime", device="cpu")
    cap = cv2.VideoCapture(video)
    vf = cap.get(cv2.CAP_PROP_FPS)
    ts, kps, scs, segid = [], [], [], []
    for si, s in enumerate(segs.split(",")):
        t0, t1 = (float(x) for x in s.split("-"))
        t = t0
        while t <= t1 + 1e-6:
            cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t * vf)))
            ok, img = cap.read()
            if not ok:
                break
            k, sc = body(img)
            k = np.zeros((0, 17, 2)) if k is None or len(k) == 0 else np.asarray(k)[:, :17]
            sc = np.zeros((0, 17)) if sc is None or len(sc) == 0 else np.asarray(sc)[:, :17]
            ts.append(t); kps.append(k.astype(np.float32)); scs.append(sc.astype(np.float32)); segid.append(si)
            t = round(t + 1.0 / fps, 4)
        print("seg", si, s, "frames", sum(1 for x in segid if x == si), flush=True)
    n = max(len(k) for k in kps) if kps else 0
    K = np.full((len(ts), n, 17, 2), np.nan, np.float32)
    S = np.zeros((len(ts), n, 17), np.float32)
    for i, (k, sc) in enumerate(zip(kps, scs)):
        K[i, :len(k)] = k; S[i, :len(sc)] = sc
    np.savez_compressed(out, t=np.array(ts), seg=np.array(segid), k=K, s=S, w=cap.get(3), h=cap.get(4), fps=fps)
    print("LG3_EXTRACT", out, len(ts), "frames, up to", n, "people")


if __name__ == "__main__":
    main()
