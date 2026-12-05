"""REFHIT1 (S600): every video frame from t0 to t1 (sequential decode), optional crop (1280x720 coords), grid.
python tools/refhit_frames.py <video> <out.jpg> <t0> <t1> [x,y,w,h|-] [cols=8] [w=240] [every=1]"""
import sys, cv2, numpy as np
a = sys.argv[1:]; cap = cv2.VideoCapture(a[0]); fps = cap.get(cv2.CAP_PROP_FPS)
t0, t1 = float(a[2]), float(a[3]); crop = None if len(a) < 5 or a[4] == '-' else [int(v) for v in a[4].split(',')]
cols = int(a[5]) if len(a) > 5 else 8; w = int(a[6]) if len(a) > 6 else 240; ev = int(a[7]) if len(a) > 7 else 1
i0, i1 = int(round(t0 * fps)), int(round(t1 * fps)); cap.set(cv2.CAP_PROP_POS_FRAMES, i0); cur = int(cap.get(cv2.CAP_PROP_POS_FRAMES))
tiles = []
while cur <= i1:
    ok, f = cap.read()
    if not ok: break
    if cur >= i0 and (cur - i0) % ev == 0:
        if crop:
            s = f.shape[1] / 1280.0; x, y, cw, ch = crop; f = f[int(y*s):int((y+ch)*s), int(x*s):int((x+cw)*s)]
        h = int(f.shape[0] * w / f.shape[1]); f = cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA)
        cv2.rectangle(f, (0, 0), (w, 16), (0, 0, 0), -1)
        cv2.putText(f, '%.3f #%d' % (cur / fps, cur), (3, 12), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 255, 255), 1)
        tiles.append(f)
    cur += 1
while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
cv2.imwrite(a[1], np.vstack([np.hstack(tiles[i:i+cols]) for i in range(0, len(tiles), cols)]), [cv2.IMWRITE_JPEG_QUALITY, 82])
print('fps=%.3f n=%d' % (fps, len(tiles)))
