"""liveguard4_extract.py - LIVEGUARD4 (S602): LIVEGUARD3's reader (RTMPose-m behind YOLOX-m, rtmlib, CPU, the same
models and the same calls) over a WHOLE broadcast fight. The only change from liveguard3_extract.py: the pose model reads the
TOP_N tallest person boxes of each frame, not every one (a crowd shot holds 20+ people and the boxers are always among the
tallest; liveguard3_pick keeps only men >= 0.55 x the tallest anyway). Same output format.

    python tools/liveguard4_extract.py <video> <out.npz> <t0-t1[,t0-t1...]> [fps=10] [top=4]
"""
import os
import sys

os.environ.setdefault("OMP_NUM_THREADS", "4")
import cv2
import numpy as np


def main():
    video, out, segs = sys.argv[1], sys.argv[2], sys.argv[3]
    fps = float(sys.argv[4]) if len(sys.argv) > 4 else 10.0
    top = int(sys.argv[5]) if len(sys.argv) > 5 else 4
    from rtmlib import Body
    body = Body(mode="balanced", backend="onnxruntime", device="cpu")
    cap = cv2.VideoCapture(video)
    vf = cap.get(cv2.CAP_PROP_FPS)
    ts, kps, scs, segid = [], [], [], []
    for si, s in enumerate(segs.split(",")):
        t0, t1 = (float(x) for x in s.split("-"))
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t0 * vf)))
        fi = int(round(t0 * vf)); t = t0
        while t <= t1 + 1e-6:
            want = int(round(t * vf))
            while fi < want:
                cap.grab(); fi += 1
            ok, img = cap.read(); fi += 1
            if not ok:
                break
            b = body.det_model(img)
            if b is not None and len(b):
                b = np.asarray(b)
                b = b[np.argsort(-(b[:, 3] - b[:, 1]))[:top]]
                k, sc = body.pose_model(img, bboxes=b)
            else:
                k, sc = None, None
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
    print("LG4_EXTRACT", out, len(ts), "frames, up to", n, "people")


if __name__ == "__main__":
    main()
