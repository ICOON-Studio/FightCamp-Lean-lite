"""WALK4 (copied from walk3/film.py): before / after - main today (WALK3: st_in_c / st_out_c / st_l_c / st_r_c, st_wait_c) beside
WALK4 (st_*_d, st_wait_d: the guard re-keyed with the rear knee over its toes, the weight shift played before the first foot
leaves), both filmed by tools/walk_film.gd from the same fixed cameras on the same plan. Each segment is aligned on its start
(the shorter one holds its last picture). Writes into <out>: walk4_before_after.mp4 (side above, front below; before left,
after right; real speed), walk4_sheet.jpg, walk4_after_side.mp4 / _front.mp4, walk4_stop_closeup.jpg (as WALK3's), and with
--pivots <dir> <log>: walk4_pivots.mp4 + walk4_pivots_sheet.jpg (tools/walk4_film.gd mode=pivots), with --knees <dir>:
walk4_knees_closeup.jpg (tools/walk4_film.gd mode=knees: the guard, before / after, front and along the rear foot).
  python film.py <before dir> <before log> <after dir> <after log> <out dir> [<numbers.txt>] [--pivots <dir> <log>] [--knees <dir>]"""
import re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = sys.argv[1:]
def opt(k, n):
    if k not in A: return None
    i = A.index(k); v = A[i + 1:i + 1 + n]; del A[i:i + 1 + n]; return v
PIV = opt('--pivots', 2); KNEES = opt('--knees', 1)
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
LAB = {'in': 'in x4 (W)', 'out': 'out x4 (S)', 'left': 'left x4 (A)', 'right': 'right x4 (D)', 'in_stop_out': 'in 2, stop, out 2', 'circle': 'slow circle'}
fdir = Path('E:/FightCamp/wt_tmp/WALK4/film_frames'); fdir.mkdir(parents=True, exist_ok=True)
for p in fdir.glob('f*.jpg'): p.unlink()
W, H = 960, 540
k = 0
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    L = max(b1 - b0, a1 - a0)
    for i in range(L):
        S = Image.new('RGB', (W * 2, H * 2 + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
        for col, (d, s0, s1, lab) in enumerate(((bd, b0, b1, 'BEFORE - main today'), (ad, a0, a1, 'AFTER - WALK4'))):
            f = min(s0 + i, s1 - 1)
            for row, cam in enumerate(('side', 'front')):
                im = Image.open(d / cam / ('f_%04d.jpg' % f)).convert('RGB').resize((W, H), Image.LANCZOS)
                S.paste(im, (col * W, 50 + row * H))
            D.text((col * W + 12, 12), lab, fill=(240, 230, 200) if col else (200, 200, 200), font=font(26))
        D.text((W - 160, 12), '%s  %.1f s' % (LAB.get(name, name), i / 30.0), fill=(255, 255, 255), font=font(22), anchor='la')
        S.save(fdir / ('f%04d.jpg' % k), quality=88); k += 1
    for i in range(10):   # a dark beat between segments
        Image.new('RGB', (W * 2, H * 2 + 50), (0, 0, 0)).save(fdir / ('f%04d.jpg' % k)); k += 1
mp4 = out / 'walk4_before_after.mp4'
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
D.text((10, 12), 'WALK4 - walking before (main today, WALK3) and AFTER (guard re-keyed: rear knee over the toes; weight before the step): side camera, fixed, 3.6 m', fill=(20, 20, 20), font=font(24))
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
S.save(out / 'walk4_sheet.jpg', quality=85)
print('FILM', mp4, 'SHEET', out / 'walk4_sheet.jpg', S.size, 'frames', k)

# the AFTER set alone (what the critics score), side and front, real speed
for cam in ('side', 'front'):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(ad / cam / 'f_%04d.jpg'), '-pix_fmt', 'yuv420p',
                    '-c:v', 'libx264', '-crf', '22', str(out / ('walk4_after_%s.mp4' % cam))], check=True)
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
    C.save(out / 'walk4_stop_closeup.jpg', quality=88)
    print('STOP CLOSEUP', out / 'walk4_stop_closeup.jpg')

# the pivots: side above, front below, real speed; and a sheet (side + front rows, 8 pictures over each pivot)
if PIV:
    pd, pl = Path(PIV[0]), Path(PIV[1])
    SP = segs(pl, pd)
    pf = Path('E:/FightCamp/wt_tmp/WALK4/pivot_frames'); pf.mkdir(parents=True, exist_ok=True)
    for p in pf.glob('f*.jpg'): p.unlink()
    k = 0
    for name, s0, s1 in SP:
        for f in range(s0, s1):
            S = Image.new('RGB', (W, H * 2 + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
            for row, cam in enumerate(('side', 'front')):
                S.paste(Image.open(pd / cam / ('f_%04d.jpg' % f)).convert('RGB').resize((W, H), Image.LANCZOS), (0, 50 + row * H))
            D.text((12, 12), '%s  (%s, on the lead ball)  %.1f s' % (name, 'turn to his left 30 deg' if '_l_' in name else 'turn to his right 30 deg', (f - s0) / 30.0), fill=(240, 230, 200), font=font(24))
            S.save(pf / ('f%04d.jpg' % k), quality=88); k += 1
        for i in range(10):
            Image.new('RGB', (W, H * 2 + 50), (0, 0, 0)).save(pf / ('f%04d.jpg' % k)); k += 1
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(pf / 'f%04d.jpg'), '-pix_fmt', 'yuv420p',
                    '-c:v', 'libx264', '-crf', '22', str(out / 'walk4_pivots.mp4')], check=True)
    rows = [(name, cam, s0, s1) for name, s0, s1 in SP for cam in ('side', 'front')]
    S = Image.new('RGB', (190 + cols * tw, 60 + len(rows) * (th + 24)), (250, 248, 244)); D = ImageDraw.Draw(S)
    D.text((10, 12), 'WALK4 - the pivots (not wired in FREE PLAY: it has no turn slot): 30 deg on the lead ball, the rear foot sweeping in the air', fill=(20, 20, 20), font=font(24))
    for r, (name, cam, s0, s1) in enumerate(rows):
        y = 60 + r * (th + 24)
        D.text((10, y + th // 2 - 20), name.replace('st_', '').replace('_d', ''), fill=(40, 40, 40), font=font(18))
        D.text((10, y + th // 2 + 4), cam, fill=(150, 30, 30), font=font(18))
        for j in range(cols):
            f = s0 + round(j * (s1 - 1 - s0) / (cols - 1))
            im = crop(Image.open(pd / cam / ('f_%04d.jpg' % f)).convert('RGB')).resize((tw, th), Image.LANCZOS)
            S.paste(im, (190 + j * tw, y))
            D.text((190 + j * tw + 4, y + th + 2), '%.2f s' % ((f - s0) / 30.0), fill=(60, 60, 60), font=font(15))
    S.save(out / 'walk4_pivots_sheet.jpg', quality=85)
    print('PIVOTS', out / 'walk4_pivots.mp4', out / 'walk4_pivots_sheet.jpg')
# the guard's knees, before / after: front (2.8 m) and along the rear foot's toes (where a knee caving inside them shows)
if KNEES:
    kd = Path(KNEES[0]); cw, ch = 760, 428
    C = Image.new('RGB', (20 + 2 * cw, 70 + 2 * (ch + 30)), (250, 248, 244)); D = ImageDraw.Draw(C)
    D.text((10, 10), "the guard (frame 0 of the bounce, every step starts and ends in it): BEFORE (main) left, AFTER (WALK4) right", fill=(20, 20, 20), font=font(22))
    for r, (v, lab) in enumerate((('front', 'from the front, 2.8 m'), ('foot', "along the REAR foot's toes, 2.8 m: the rear knee should sit over the boot"))):
        y = 44 + r * (ch + 30)
        D.text((10, y), lab, fill=(110, 110, 110), font=font(17))
        for c, (clip, tag) in enumerate((('st_wait_c', 'BEFORE'), ('st_wait_d', 'AFTER'))):
            im = Image.open(kd / ('%s_%s.png' % (clip, v))).convert('RGB').resize((cw, ch), Image.LANCZOS)
            C.paste(im, (10 + c * cw, y + 22))
            ImageDraw.Draw(C).text((20 + c * cw, y + 28), tag, fill=(240, 230, 200) if c else (200, 200, 200), font=font(22))
    C.save(out / 'walk4_knees_closeup.jpg', quality=88)
    print('KNEES', out / 'walk4_knees_closeup.jpg')
