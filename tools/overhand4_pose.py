"""OVERHAND4 (S602, ops/research/TASK_OVERHAND4.md): the 2D pose reader shared by the real film and our renders.

ONE reader for both sides of the comparison (the METHOD: every pose matched to a real film frame on the same camera angle):
rtmlib's RTMPose body model (COCO-17 joints) on a picture; the puncher is the LEFT man (the film's demonstrator faces right,
like our red man on the ring camera). Our renders are RGBA: composited on mid grey first so the detector sees a person.

  python tools/overhand4_pose.py scan <video> <t0> <t1> <out.json>        every frame of a window -> joints per frame
  (imported by overhand4_measure.py for single pictures: read_image(path) -> joints dict or None)
"""
import json
import sys

import cv2
import numpy as np

K = ['nose', 'l_eye', 'r_eye', 'l_ear', 'r_ear', 'l_sh', 'r_sh', 'l_el', 'r_el', 'l_wr', 'r_wr', 'l_hip', 'r_hip',
     'l_knee', 'r_knee', 'l_ank', 'r_ank']
_model = None


def model():
    global _model
    if _model is None:
        from rtmlib import Body
        _model = Body(mode='balanced', backend='onnxruntime', device='cpu')
    return _model


def to_bgr(img):
    """img: BGR or BGRA numpy array -> BGR on mid grey."""
    if img.ndim == 3 and img.shape[2] == 4:
        a = img[:, :, 3:4].astype(np.float32) / 255.0
        bg = np.full_like(img[:, :, :3], 128)
        return (img[:, :, :3].astype(np.float32) * a + bg.astype(np.float32) * (1 - a)).astype(np.uint8)
    return img


def people(bgr):
    kp, sc = model()(bgr)
    out = []
    for k, s in zip(kp, sc):
        if np.mean(s) < 0.3:
            continue
        out.append({n: [float(k[i][0]), float(k[i][1]), float(s[i])] for i, n in enumerate(K)})
    return out


def puncher(ps, pad_x=None):
    """The left man of the two biggest (by hip-to-shoulder height)."""
    if not ps:
        return None
    def size(p):
        sh = (np.array(p['l_sh'][:2]) + np.array(p['r_sh'][:2])) / 2
        hp = (np.array(p['l_hip'][:2]) + np.array(p['r_hip'][:2])) / 2
        return np.linalg.norm(sh - hp)
    big = sorted(ps, key=size, reverse=True)[:2]
    return min(big, key=lambda p: (p['l_hip'][0] + p['r_hip'][0]) / 2)


def read_image(path):
    img = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    return puncher(people(to_bgr(img)))


def scan(video, t0, t1, out):
    cap = cv2.VideoCapture(video); fps = cap.get(cv2.CAP_PROP_FPS)
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t0 * fps)))
    rows = []
    f = int(round(t0 * fps))
    while f / fps <= t1:
        ok, img = cap.read()
        if not ok:
            break
        rows.append({'t': round(f / fps, 4), 'f': f, 'p': puncher(people(img))})
        f += 1
    json.dump({'video': video, 'fps': fps, 'rows': rows}, open(out, 'w'))
    print('OH4_SCAN', video, t0, t1, len(rows), 'frames ->', out)


if __name__ == '__main__':
    if sys.argv[1] == 'scan':
        scan(sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5])
