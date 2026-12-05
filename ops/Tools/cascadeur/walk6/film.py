"""WALK6 (walk5/film.py): before / after - WALK5 as branch walk5 plays it (st_*_e, st_wait_e, walk5's FreeBoxer) beside WALK6
(st_*_f, st_wait_f, FreeBoxer playing the take as authored), both filmed by tools/walk5_film.gd from the same fixed cameras on the same plan (walk_film's six
segments + "stand 2 s, step left, stop, step right"). Each segment is aligned on its start (the shorter holds its last
picture). Writes into <out>: walk6_before_after.mp4 (side above, front below; before left, after right; real speed),
walk6_sheet.jpg, walk6_after_side.mp4 / _front.mp4, walk6_stop_closeup.jpg, and the two DENSE windows as strips (every
picture at 30 a second, front camera, before above / AFTER below): walk6_dense_stop.jpg (WALK4's window: 0.83-3.0 s into
"in 2, stop, out 2") and walk6_dense_lr.jpg (1.47-4.87 s into the 7th segment: the end of the 2 s stand, a step left,
the stop, a step right). Each film's own segment start (the takes' lengths move the later segments).
  python film.py <before dir> <before segs> <after dir> <after segs> <out dir> [<numbers.txt>]"""
import re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = sys.argv[1:]
bd, bl, ad, al, out = Path(A[0]), Path(A[1]), Path(A[2]), Path(A[3]), Path(A[4])
nums = Path(A[5]).read_text(encoding='utf-8').strip().splitlines() if len(A) > 5 else []
out.mkdir(parents=True, exist_ok=True)
def font(px):
    try: return ImageFont.truetype('segoeuib.ttf', px)
    except OSError: return ImageFont.load_default()
def segs(log, d):
    s = [(m.group(1), int(m.group(2))) for m in re.finditer(r'SEGMENT (\w+) (\d+)', Path(log).read_text(encoding='utf-8', errors='replace'))]
    n = len(list((d / 'side').glob('f_*.jpg')))
    return [(name, a, (s[i + 1][1] - 6) if i + 1 < len(s) else n) for i, (name, a) in enumerate(s)]
SB, SA = segs(bl, bd), segs(al, ad)
LAB = {'in': 'in x4 (W)', 'out': 'out x4 (S)', 'left': 'left x4 (A)', 'right': 'right x4 (D)', 'in_stop_out': 'in 2, stop, out 2', 'circle': 'slow circle', 'stand_left_right': 'stand 2 s, left, stop, right'}
fdir = Path('E:/FightCamp/wt_tmp/WALK6/film_frames'); fdir.mkdir(parents=True, exist_ok=True)
for p in fdir.glob('f*.jpg'): p.unlink()
W, H = 960, 540
k = 0
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    L = max(b1 - b0, a1 - a0)
    for i in range(L):
        S = Image.new('RGB', (W * 2, H * 2 + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
        for col, (d, s0, s1, lab) in enumerate(((bd, b0, b1, 'BEFORE - WALK5'), (ad, a0, a1, 'AFTER - WALK6'))):
            f = min(s0 + i, s1 - 1)
            for row, cam in enumerate(('side', 'front')):
                im = Image.open(d / cam / ('f_%04d.jpg' % f)).convert('RGB').resize((W, H), Image.LANCZOS)
                S.paste(im, (col * W, 50 + row * H))
            D.text((col * W + 12, 12), lab, fill=(240, 230, 200) if col else (200, 200, 200), font=font(26))
        D.text((W - 160, 12), '%s  %.1f s' % (LAB.get(name, name), i / 30.0), fill=(255, 255, 255), font=font(22), anchor='la')
        S.save(fdir / ('f%04d.jpg' % k), quality=88); k += 1
    for i in range(10):   # a dark beat between segments
        Image.new('RGB', (W * 2, H * 2 + 50), (0, 0, 0)).save(fdir / ('f%04d.jpg' % k)); k += 1
mp4 = out / 'walk6_before_after.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(fdir / 'f%04d.jpg'), '-vf', 'scale=1920:-2',
                '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '22', str(mp4)], check=True)
# the sheet: side camera, 8 pictures a row, crop to the band he walks in
cols, tw = 8, 300
def crop(im): w, h = im.size; return im.crop((int(w * 0.12), int(h * 0.04), int(w * 0.88), int(h * 0.99)))
th = int(tw * (0.95 * 720) / (0.76 * 1280))
rows = []
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    for d, s0, s1, lab in ((bd, b0, b1, 'before'), (ad, a0, a1, 'AFTER')):
        rows.append((LAB.get(name, name), lab, d, [s0 + round(j * (s1 - 1 - s0) / (cols - 1)) for j in range(cols)], s0))
S = Image.new('RGB', (190 + cols * tw, 60 + len(rows) * (th + 24) + 26 * len(nums) + 20), (250, 248, 244)); D = ImageDraw.Draw(S)
D.text((10, 12), 'WALK6 - walking before (WALK5) and AFTER (the game plays the take; the hips sway foot to foot; 5 cm onto the standing foot): side camera, fixed, 3.6 m', fill=(20, 20, 20), font=font(24))
for r, (seg, lab, d, fs, s0) in enumerate(rows):
    y = 60 + r * (th + 24)
    D.text((10, y + th // 2 - 20), seg, fill=(40, 40, 40), font=font(18))
    D.text((10, y + th // 2 + 4), lab, fill=(150, 30, 30) if lab == 'AFTER' else (110, 110, 110), font=font(18))
    for j, f in enumerate(fs):
        im = crop(Image.open(d / 'side' / ('f_%04d.jpg' % f)).convert('RGB')).resize((tw, th), Image.LANCZOS)
        S.paste(im, (190 + j * tw, y))
        D.text((190 + j * tw + 4, y + th + 2), '%.2f s' % ((f - s0) / 30.0), fill=(60, 60, 60), font=font(15))
for i, l in enumerate(nums):
    D.text((10, 60 + len(rows) * (th + 24) + i * 26), l, fill=(20, 20, 20), font=font(17))
S.save(out / 'walk6_sheet.jpg', quality=85)
print('FILM', mp4, 'SHEET', out / 'walk6_sheet.jpg', S.size, 'frames', k)

# the AFTER set alone (what the critics score), side and front, real speed
for cam in ('side', 'front'):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(ad / cam / 'f_%04d.jpg'), '-pix_fmt', 'yuv420p',
                    '-c:v', 'libx264', '-crf', '22', str(out / ('walk6_after_%s.mp4' % cam))], check=True)
# close-ups of the stop: 'in 2, stop, out 2', the 24 pictures after the second step lands, before (top) and after, side + front
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    if name != 'in_stop_out': continue
    def stop_at(d, s0, s1):   # the stop: the first picture after which the hips hold still for 6 pictures (side camera rows)
        return s0 + 28
    cw, ch = 220, 300
    C = Image.new('RGB', (12 + 8 * cw, 70 + 2 * 2 * (ch + 22)), (250, 248, 244)); D = ImageDraw.Draw(C)
    D.text((10, 10), 'the stop in "in 2, stop, out 2": 16 pictures from the second step landing (every 2nd), whole man, before and AFTER', fill=(20, 20, 20), font=font(20))
    y = 44
    for d, s0, s1, lab in ((bd, b0, b1, 'before'), (ad, a0, a1, 'AFTER')):
        for cam in ('side', 'front'):
            D.text((10, y), '%s, %s' % (lab, cam), fill=(150, 30, 30) if lab == 'AFTER' else (110, 110, 110), font=font(16)); y += 20
            for j in range(8):
                f = min(stop_at(d, s0, s1) + 2 * j, s1 - 1)
                im = Image.open(d / cam / ('f_%04d.jpg' % f)).convert('RGB'); w, h = im.size
                im = im.crop((int(w * 0.32), 0, int(w * 0.68), h)).resize((cw, ch), Image.LANCZOS)
                C.paste(im, (10 + j * cw, y))
            y += ch + 2
    C.save(out / 'walk6_stop_closeup.jpg', quality=88)
    print('STOP CLOSEUP', out / 'walk6_stop_closeup.jpg')


# the DENSE windows: every picture (30 a second) of the front camera, cropped to the man, before above / AFTER below
def dense(name, seg, a, b, title):   # a / b: seconds from the start of segment seg, in each film's own frames
    starts = {'before': dict((n, s) for n, s, _ in SB)[seg], 'after': dict((n, s) for n, s, _ in SA)[seg]}
    cw, ch, per = 150, 210, 17
    rows = (round(b * 30) - round(a * 30) + per - 1) // per
    C = Image.new('RGB', (20 + per * cw, 50 + 2 * rows * (ch + 18) + 40), (250, 248, 244)); D = ImageDraw.Draw(C)
    D.text((10, 10), title, fill=(20, 20, 20), font=font(20))
    y = 44
    for d, lab, key in ((bd, 'before (WALK5)', 'before'), (ad, 'AFTER (WALK6)', 'after')):
        f0, f1 = starts[key] + round(a * 30), starts[key] + round(b * 30)
        D.text((10, y), lab + ' - film time %.2f-%.2f s' % (f0 / 30.0, f1 / 30.0), fill=(150, 30, 30) if 'AFTER' in lab else (110, 110, 110), font=font(16)); y += 20
        for r in range(rows):
            for j in range(per):
                f = f0 + r * per + j
                if f >= f1: break
                im = Image.open(d / 'front' / ('f_%04d.jpg' % f)).convert('RGB'); w, h = im.size
                im = im.crop((int(w * 0.30), int(h * 0.02), int(w * 0.70), h)).resize((cw, ch), Image.LANCZOS)
                C.paste(im, (10 + j * cw, y)); D.text((12 + j * cw, y + 2), '%.2f' % (f / 30.0), fill=(255, 255, 0), font=font(13))
            y += ch + 18
    C.save(out / name, quality=86)
    print('DENSE', out / name, C.size)
dense('walk6_dense_stop.jpg', 'in_stop_out', 0.833, 3.0, 'dense window 1 (front, every picture, 30 a second): 2 steps in, the stop, 2 steps out - his left (lead) foot is on YOUR right')
dense('walk6_dense_lr.jpg', 'stand_left_right', 1.467, 4.867, 'dense window 2 (front, every picture): the end of a 2 s stand, a step to HIS left, the stop, a step to HIS right')


# the same dense windows cropped to the LEGS (TASK_WALK6 VISUAL: a size where a foot can be seen), front camera
def dense_legs(name, seg, a, b, title):
    starts = {'before': dict((n, s) for n, s, _ in SB)[seg], 'after': dict((n, s) for n, s, _ in SA)[seg]}
    cw, ch, per = 200, 150, 13
    rows = (round(b * 30) - round(a * 30) + per - 1) // per
    C = Image.new('RGB', (20 + per * cw, 50 + 2 * rows * (ch + 18) + 40), (250, 248, 244)); D = ImageDraw.Draw(C)
    D.text((10, 10), title, fill=(20, 20, 20), font=font(20))
    y = 44
    for d, lab, key in ((bd, 'before (WALK5)', 'before'), (ad, 'AFTER (WALK6)', 'after')):
        f0, f1 = starts[key] + round(a * 30), starts[key] + round(b * 30)
        D.text((10, y), lab + ' - film time %.2f-%.2f s' % (f0 / 30.0, f1 / 30.0), fill=(150, 30, 30) if 'AFTER' in lab else (110, 110, 110), font=font(16)); y += 20
        for r in range(rows):
            for j in range(per):
                f = f0 + r * per + j
                if f >= f1: break
                im = Image.open(d / 'front' / ('f_%04d.jpg' % f)).convert('RGB'); w, h = im.size
                im = im.crop((int(w * 0.36), int(h * 0.55), int(w * 0.64), int(h * 0.97))).resize((cw, ch), Image.LANCZOS)
                C.paste(im, (10 + j * cw, y)); D.text((12 + j * cw, y + 2), '%.2f' % (f / 30.0), fill=(255, 255, 0), font=font(13))
            y += ch + 18
    C.save(out / name, quality=86)
    print('DENSE LEGS', out / name, C.size)
dense_legs('walk6_dense_stop_legs.jpg', 'in_stop_out', 0.833, 3.0, 'dense window 1, LEGS (front, every picture): 2 steps in, the stop, 2 steps out - his left (lead) foot is on YOUR right')
dense_legs('walk6_dense_lr_legs.jpg', 'stand_left_right', 1.467, 4.867, 'dense window 2, LEGS (front, every picture): stand, step to HIS left, stop, step to HIS right')
