"""WALK7 (S600, TASK_WALK7 step 3): the BLIND films of one set, all from tools/walk7_film.gd's frames (one tool for every set).
Nothing in the outputs names the set, the branch, before or after - only the letter the coin gave it (docs/walk7/key.txt).
Writes into <out>: walk7_<L>_side.mp4, walk7_<L>_front.mp4 (real speed, 30 a second), walk7_<L>_dense_stop_legs.jpg and
walk7_<L>_dense_lr_legs.jpg (the two dense windows, every picture, front camera, cropped to the legs), and
walk7_<L>_times.json (each segment's film seconds and the two dense windows' film seconds, for the briefs).
  python film.py <frames dir> <film log> <letter> <out dir>
  python film.py pair <dir A> <log A> <label A> <dir B> <log B> <label B> <out.mp4> [segments]   (side by side, side camera)"""
import json, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def font(px):
    try: return ImageFont.truetype('segoeuib.ttf', px)
    except OSError: return ImageFont.load_default()

def segs(log, d):
    s = [(m.group(1), int(m.group(2))) for m in re.finditer(r'SEGMENT (\w+) (\d+)', Path(log).read_text(encoding='utf-8', errors='replace'))]
    n = len(list((Path(d) / 'side').glob('f_*.jpg')))
    return [(name, a, (s[i + 1][1] - 6) if i + 1 < len(s) else n) for i, (name, a) in enumerate(s)]

DENSE = {'stop': ('in_stop_out', 0.833, 3.0), 'lr': ('stand_left_right', 1.467, 4.867)}   # WALK6's two windows

def one(d, log, L, out):
    d, out = Path(d), Path(out)
    out.mkdir(parents=True, exist_ok=True)
    S = segs(log, d)
    for cam in ('side', 'front'):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(d / cam / 'f_%04d.jpg'), '-pix_fmt', 'yuv420p',
                        '-c:v', 'libx264', '-crf', '20', str(out / ('walk7_%s_%s.mp4' % (L, cam)))], check=True)
    times = {'segments': [[n, round(a / 30.0, 2), round(b / 30.0, 2)] for n, a, b in S]}
    start = dict((n, a) for n, a, _ in S)
    for key, (seg, a, b) in DENSE.items():
        f0, f1 = start[seg] + round(a * 30), start[seg] + round(b * 30)
        times['dense_' + key] = [round(f0 / 30.0, 3), round(f1 / 30.0, 3)]
        cw, ch, per = 200, 150, 13
        rows = (f1 - f0 + per - 1) // per
        C = Image.new('RGB', (20 + per * cw, 50 + rows * (ch + 18) + 20), (250, 248, 244)); D = ImageDraw.Draw(C)
        D.text((10, 10), 'set %s - %s, LEGS (front camera, every picture, 30 a second; his left/lead foot is on YOUR right) - film %.2f-%.2f s' % (
            L, 'two steps in, the stop, two steps out' if key == 'stop' else 'stand, a step to HIS left, the stop, a step to HIS right', f0 / 30.0, f1 / 30.0), fill=(20, 20, 20), font=font(20))
        y = 44
        for r in range(rows):
            for j in range(per):
                f = f0 + r * per + j
                if f >= f1: break
                im = Image.open(d / 'front' / ('f_%04d.jpg' % f)).convert('RGB'); w, h = im.size
                im = im.crop((int(w * 0.36), int(h * 0.55), int(w * 0.64), int(h * 0.97))).resize((cw, ch), Image.LANCZOS)
                C.paste(im, (10 + j * cw, y)); D.text((12 + j * cw, y + 2), '%.2f' % (f / 30.0), fill=(255, 255, 0), font=font(13))
            y += ch + 18
        C.save(out / ('walk7_%s_dense_%s_legs.jpg' % (L, key)), quality=86)
    (out / ('walk7_%s_times.json' % L)).write_text(json.dumps(times, indent=1), encoding='utf-8')
    print('FILM7', L, json.dumps(times))

def pair(da, la, na, db, lb, nb, mp4, only):
    SA, SB = segs(la, da), segs(lb, db)
    fdir = Path(mp4).with_suffix('') ; fdir.mkdir(parents=True, exist_ok=True)
    for p in fdir.glob('f*.jpg'): p.unlink()
    W, H, k = 960, 540, 0
    for (name, a0, a1), (_, b0, b1) in zip(SA, SB):
        if only and name not in only: continue
        for i in range(max(a1 - a0, b1 - b0)):
            S = Image.new('RGB', (W * 2, H + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
            for col, (d, s0, s1, lab) in enumerate(((da, a0, a1, na), (db, b0, b1, nb))):
                im = Image.open(Path(d) / 'side' / ('f_%04d.jpg' % min(s0 + i, s1 - 1))).convert('RGB').resize((W, H), Image.LANCZOS)
                S.paste(im, (col * W, 50)); D.text((col * W + 12, 12), lab, fill=(240, 230, 200), font=font(26))
            D.text((W - 120, 14), '%s  %.1f s' % (name, i / 30.0), fill=(255, 255, 255), font=font(22))
            S.save(fdir / ('f%04d.jpg' % k), quality=88); k += 1
        for i in range(10):
            Image.new('RGB', (W * 2, H + 50), (0, 0, 0)).save(fdir / ('f%04d.jpg' % k)); k += 1
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(fdir / 'f%04d.jpg'), '-pix_fmt', 'yuv420p',
                    '-c:v', 'libx264', '-crf', '21', str(mp4)], check=True)
    print('PAIR', mp4, 'frames', k, '%.1f s' % (k / 30.0))

if __name__ == '__main__':
    A = sys.argv[1:]
    if A[0] == 'pair':
        pair(A[1], A[2], A[3], A[4], A[5], A[6], A[7], A[8].split(',') if len(A) > 8 else [])
    else:
        one(A[0], A[1], A[2], A[3])
