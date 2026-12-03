"""video_pose_source.py - FILMANIM1 (S596): a one-performer video -> the motion JSON tools/owned_mocap_bake.gd retargets.

The suit route's last link, proven on one take: MediaPipe Pose (heavy) reads every frame of a Higgsfield motion-reference
clip (one suited boxer, side camera), its WORLD landmarks (metres, hip-centred) become our bones' world turns from a
rest pose built here, in the format tools/cmu_amc_source.py writes:
  {"fps": 30, "source": "...", "rest": {joint: [x,y,z]}, "frames": [{"D": {bone: [x,y,z,w]}, "P": {joint: [x,y,z]}}]}
Then:  <godot> --headless --path . --script res://tools/owned_mocap_bake.gd -- json in=<out.json> out=<stem> dir=<abs dir>
Axes: MediaPipe world (x right, y down, z away from the camera) -> Godot (x, -y, -z); the clip is turned about Y so the
first frame's hips face +Z (our rest). Each bone's turn = (bone axis, bend axis) now x the same pair at rest, so elbows and
knees keep their hinge. Landmarks are smoothed over 5 frames (the tracker jitters) and resampled to 30 fps.
The pose model is downloaded, never committed:  model=<path to pose_landmarker_heavy.task>
    python -I tools/video_pose_source.py <clip.mp4> <out.json> model=<task> [t0=<s>] [t1=<s>] [smooth=5]
Side-view depth (z) from one camera is the weak part: arms crossing the body read flatter than they are.
"""
import json
import sys

import cv2
import numpy as np
import mediapipe as mp
from mediapipe.tasks.python import BaseOptions, vision

NOSE, LEAR, REAR, LSH, RSH, LEL, REL, LWR, RWR = 0, 7, 8, 11, 12, 13, 14, 15, 16
LPI, RPI, LIN, RIN, LHIP, RHIP, LKN, RKN, LAN, RAN, LHE, RHE, LFI, RFI = 17, 18, 19, 20, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32


def track(video, model, t0, t1):
    opts = vision.PoseLandmarkerOptions(base_options=BaseOptions(model_asset_path=model),
                                        running_mode=vision.RunningMode.VIDEO, num_poses=1)
    det = vision.PoseLandmarker.create_from_options(opts)
    cap = cv2.VideoCapture(video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    ts, W, I = [], [], []
    i = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        t = i / fps
        i += 1
        if t < t0 or t > t1:
            continue
        res = det.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)),
                                   int(t * 1000))
        if not res.pose_world_landmarks:
            continue
        w = np.array([[p.x, -p.y, -p.z] for p in res.pose_world_landmarks[0]])
        im = np.array([[p.x, p.y, p.visibility] for p in res.pose_landmarks[0]])
        ts.append(t)
        W.append(w)
        I.append(im)
    return np.array(ts), np.array(W), np.array(I), fps


def smooth(W, n):
    if n <= 1 or len(W) < n:
        return W
    k = np.ones(n) / n
    out = W.copy()
    pad = n // 2
    Wp = np.concatenate([W[:1].repeat(pad, 0), W, W[-1:].repeat(pad, 0)])
    for j in range(W.shape[1]):
        for c in range(3):
            out[:, j, c] = np.convolve(Wp[:, j, c], k, mode="valid")
    return out


def norm(v):
    n = np.linalg.norm(v)
    return v / n if n > 1e-9 else v


def frame_basis(a, b):
    """Columns: a, the part of b perpendicular to a, a x that."""
    a = norm(a)
    b = norm(b - a * np.dot(a, b))
    return np.stack([a, b, np.cross(a, b)], axis=1)


def quat(m):
    t = m[0, 0] + m[1, 1] + m[2, 2]
    if t > 0:
        s = np.sqrt(t + 1.0) * 2
        w, x, y, z = 0.25 * s, (m[2, 1] - m[1, 2]) / s, (m[0, 2] - m[2, 0]) / s, (m[1, 0] - m[0, 1]) / s
    elif m[0, 0] > m[1, 1] and m[0, 0] > m[2, 2]:
        s = np.sqrt(1.0 + m[0, 0] - m[1, 1] - m[2, 2]) * 2
        w, x, y, z = (m[2, 1] - m[1, 2]) / s, 0.25 * s, (m[0, 1] + m[1, 0]) / s, (m[0, 2] + m[2, 0]) / s
    elif m[1, 1] > m[2, 2]:
        s = np.sqrt(1.0 + m[1, 1] - m[0, 0] - m[2, 2]) * 2
        w, x, y, z = (m[0, 2] - m[2, 0]) / s, (m[0, 1] + m[1, 0]) / s, 0.25 * s, (m[1, 2] + m[2, 1]) / s
    else:
        s = np.sqrt(1.0 + m[2, 2] - m[0, 0] - m[1, 1]) * 2
        w, x, y, z = (m[1, 0] - m[0, 1]) / s, (m[0, 2] + m[2, 0]) / s, (m[1, 2] + m[2, 1]) / s, 0.25 * s
    return [round(float(c), 6) for c in (x, y, z, w)]


def joints(w):
    """Our joint positions from one frame of world landmarks (left = the performer's left)."""
    hip = (w[LHIP] + w[RHIP]) / 2
    sh = (w[LSH] + w[RSH]) / 2
    head = (w[LEAR] + w[REAR]) / 2
    up = norm(sh - hip)
    J = {"Hips": hip, "Spine": hip + (sh - hip) * 0.25, "Chest": hip + (sh - hip) * 0.5,
         "UpperChest": hip + (sh - hip) * 0.75, "Neck": sh + up * 0.04, "Head": head,
         "HeadTop": head + up * 0.12}
    for s, SH, EL, WR, PI, IN, HIP, KN, AN, HE, FI in (("Left", LSH, LEL, LWR, LPI, LIN, LHIP, LKN, LAN, LHE, LFI),
                                                      ("Right", RSH, REL, RWR, RPI, RIN, RHIP, RKN, RAN, RHE, RFI)):
        J[s + "Shoulder"] = sh + (w[SH] - sh) * 0.15
        J[s + "UpperArm"] = w[SH]
        J[s + "LowerArm"] = w[EL]
        J[s + "Hand"] = w[WR]
        J[s + "HandEnd"] = (w[PI] + w[IN]) / 2
        J[s + "UpperLeg"] = w[HIP]
        J[s + "LowerLeg"] = w[KN]
        J[s + "Foot"] = w[AN]
        J[s + "Toes"] = w[AN] + (w[FI] - w[AN]) * 0.6
        J[s + "ToesEnd"] = w[FI]
    return J


# (bone, aim joint, second axis): the second axis gives the bone its roll.
def bases(J):
    lat_hip = J["LeftUpperLeg"] - J["RightUpperLeg"]
    lat_sh = J["LeftUpperArm"] - J["RightUpperArm"]
    up = J["Neck"] - J["Hips"]
    fwd = norm(np.cross(lat_hip, up))
    B = {"Hips": frame_basis(up, lat_hip)}
    for b, a in (("Spine", "Chest"), ("Chest", "UpperChest"), ("UpperChest", "Neck"), ("Neck", "Head")):
        B[b] = frame_basis(J[a] - J[b], lat_sh)
    B["Head"] = frame_basis(J["HeadTop"] - J["Head"], lat_sh)
    for s in ("Left", "Right"):
        sh, el, wr, he = J[s + "UpperArm"], J[s + "LowerArm"], J[s + "Hand"], J[s + "HandEnd"]
        bend_arm = np.cross(el - sh, wr - el)
        if np.linalg.norm(bend_arm) < 1e-4:
            bend_arm = up
        B[s + "Shoulder"] = frame_basis(sh - J[s + "Shoulder"], up)
        B[s + "UpperArm"] = frame_basis(el - sh, bend_arm)
        B[s + "LowerArm"] = frame_basis(wr - el, bend_arm)
        B[s + "Hand"] = frame_basis(he - wr, bend_arm)
        hip, kn, an, toe = J[s + "UpperLeg"], J[s + "LowerLeg"], J[s + "Foot"], J[s + "Toes"]
        foot_fwd = toe - an
        B[s + "UpperLeg"] = frame_basis(kn - hip, foot_fwd)
        B[s + "LowerLeg"] = frame_basis(an - kn, foot_fwd)
        B[s + "Foot"] = frame_basis(toe - an, lat_hip)
        B[s + "Toes"] = frame_basis(J[s + "ToesEnd"] - toe, lat_hip)
    return B


def rest_pose(L):
    """A rest skeleton facing +Z with the clip's own segment lengths: legs straight down, arms out to the sides
    (left = +X), hinge axes chosen so the rest bases match bases() on this pose."""
    X, Y, Z = np.eye(3)
    R = {"Hips": np.array([0.0, L["leg"] + L["shin"] + 0.08, 0.0])}
    R["Spine"] = R["Hips"] + Y * L["torso"] * 0.25
    R["Chest"] = R["Hips"] + Y * L["torso"] * 0.5
    R["UpperChest"] = R["Hips"] + Y * L["torso"] * 0.75
    sh = R["Hips"] + Y * L["torso"]
    R["Neck"] = sh + Y * 0.04
    R["Head"] = sh + Y * L["neck"]
    R["HeadTop"] = R["Head"] + Y * 0.12
    for s, sx in (("Left", 1.0), ("Right", -1.0)):
        R[s + "Shoulder"] = sh + X * sx * L["shw"] * 0.15
        R[s + "UpperArm"] = sh + X * sx * L["shw"]
        R[s + "LowerArm"] = R[s + "UpperArm"] + X * sx * L["uarm"]
        R[s + "Hand"] = R[s + "LowerArm"] + X * sx * L["farm"]
        R[s + "HandEnd"] = R[s + "Hand"] + X * sx * 0.08
        R[s + "UpperLeg"] = R["Hips"] + X * sx * L["hipw"]
        R[s + "LowerLeg"] = R[s + "UpperLeg"] - Y * L["leg"]
        R[s + "Foot"] = R[s + "LowerLeg"] - Y * L["shin"]
        R[s + "Toes"] = R[s + "Foot"] + Z * 0.12 - Y * 0.06
        R[s + "ToesEnd"] = R[s + "Foot"] + Z * 0.2 - Y * 0.07
    return R


def rest_bases(R):
    X, Y, Z = np.eye(3)
    B = bases(R)
    # straight limbs have no bend plane: give the rest its hinge (elbow bends forward, +Z, for an arm along +-X)
    for s, sx in (("Left", 1.0), ("Right", -1.0)):
        hinge = np.cross(X * sx, Z)
        for b in ("UpperArm", "LowerArm", "Hand"):
            B[s + b] = frame_basis(X * sx, hinge)
        B[s + "Shoulder"] = frame_basis(X * sx, Y)
    return B


def main():
    a = sys.argv[1:]
    video, out = a[0], a[1]
    opt = dict(x.split("=", 1) for x in a[2:])
    ts, W, I, fps = track(video, opt["model"], float(opt.get("t0", 0)), float(opt.get("t1", 1e9)))
    if len(ts) < 5:
        raise SystemExit("VIDEO_POSE FAIL only %d frames tracked" % len(ts))
    W = smooth(W, int(opt.get("smooth", 5)))
    # turn about Y so the first frame's hips face +Z (left hip toward +X)
    lat = W[0, LHIP] - W[0, RHIP]
    ang = np.arctan2(lat[2], lat[0])
    c, s = np.cos(ang), np.sin(ang)
    Ry = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    W = W @ Ry.T
    # resample to 30 fps
    tt = np.arange(ts[0], ts[-1] + 1e-6, 1.0 / 30.0)
    Wr = np.stack([np.stack([np.interp(tt, ts, W[:, j, k]) for k in range(3)], axis=1) for j in range(33)], axis=1)
    Js = [joints(w) for w in Wr]
    # floor: the lowest foot point of the clip at y=0; hips height from the landmarks
    floor = min(min(J["LeftToesEnd"][1], J["RightToesEnd"][1], J["LeftFoot"][1], J["RightFoot"][1]) for J in Js)
    for J in Js:
        for k in J:
            J[k] = J[k] - np.array([0.0, floor - 0.07, 0.0])
    med = lambda f: float(np.median([f(J) for J in Js]))
    L = {"leg": med(lambda J: np.linalg.norm(J["LeftLowerLeg"] - J["LeftUpperLeg"])),
         "shin": med(lambda J: np.linalg.norm(J["LeftFoot"] - J["LeftLowerLeg"])),
         "torso": med(lambda J: np.linalg.norm(J["Neck"] - J["Hips"])) - 0.04,
         "neck": med(lambda J: np.linalg.norm(J["Head"] - J["Neck"])) + 0.04,
         "shw": med(lambda J: np.linalg.norm(J["LeftUpperArm"] - J["RightUpperArm"])) / 2,
         "hipw": med(lambda J: np.linalg.norm(J["LeftUpperLeg"] - J["RightUpperLeg"])) / 2,
         "uarm": med(lambda J: np.linalg.norm(J["LeftLowerArm"] - J["LeftUpperArm"])),
         "farm": med(lambda J: np.linalg.norm(J["LeftHand"] - J["LeftLowerArm"]))}
    R = rest_pose(L)
    RB = rest_bases(R)
    frames = []
    tracked = ["Hips", "LeftFoot", "RightFoot", "LeftToes", "RightToes", "LeftToesEnd", "RightToesEnd", "Head",
               "LeftHand", "RightHand", "LeftUpperLeg", "RightUpperLeg"]
    for J in Js:
        B = bases(J)
        D = {b: quat(B[b] @ RB[b].T) for b in RB}
        P = {j: [round(float(v), 5) for v in J[j]] for j in tracked}
        frames.append({"D": D, "P": P})
    data = {"fps": 30, "source": "video " + video.replace("\\", "/").split("/")[-1],
            "rest": {k: [round(float(v), 5) for v in R[k]] for k in R}, "frames": frames}
    with open(out, "w") as f:
        json.dump(data, f)
    vis = float(np.mean(I[:, :, 2]))
    print("VIDEO_POSE %s: %d frames tracked of %.1f s at %.0f fps -> %d frames at 30, visibility %.2f, lengths %s"
          % (data["source"], len(ts), ts[-1] - ts[0], fps, len(frames), vis,
             {k: round(v, 3) for k, v in L.items()}))


if __name__ == "__main__":
    main()
