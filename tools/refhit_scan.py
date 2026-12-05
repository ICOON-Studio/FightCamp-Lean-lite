"""REFHIT1 (S600): overview contact sheets of a reference video, every STEP seconds, time stamped.
python tools/refhit_scan.py <video> <out.jpg> [step_s=1.0] [t0=0] [t1=end] [cols=8] [w=240]
Frames stay in ops/previews/s600_refhit1 (reference only, never in git)."""
import sys, cv2, numpy as np
def main():
    a = sys.argv[1:]; vid, out = a[0], a[1]
    step = float(a[2]) if len(a) > 2 else 1.0
    cap = cv2.VideoCapture(vid); fps = cap.get(cv2.CAP_PROP_FPS); n = cap.get(cv2.CAP_PROP_FRAME_COUNT)
    dur = n / fps
    t0 = float(a[3]) if len(a) > 3 else 0.0
    t1 = float(a[4]) if len(a) > 4 and a[4] != 'end' else dur
    cols = int(a[5]) if len(a) > 5 else 8; w = int(a[6]) if len(a) > 6 else 240
    tiles = []; t = t0
    while t < t1:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = cap.read()
        if not ok: break
        h = int(f.shape[0] * w / f.shape[1]); f = cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA)
        cv2.rectangle(f, (0, 0), (w, 18), (0, 0, 0), -1)
        cv2.putText(f, '%.2f' % t, (3, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255), 1)
        tiles.append(f); t += step
    h = tiles[0].shape[0]
    while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
    rows = [np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]
    cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 80])
    print('fps=%.3f dur=%.1f tiles=%d' % (fps, dur, len(tiles)))
main()
