"""WALK3 (copied from walk2b/film.py): before / after - main today (st_in_s / st_out_s / st_l_s / st_r_s, st_wait, the body placed a
frame late) beside WALK3 (st_*_c, st_wait_c, the body placed on the drawn frame), both
filmed by tools/walk_film.gd from the same fixed cameras on the same plan. Each segment is aligned on its start (the
shorter one holds its last picture). Writes <out>/walk3_before_after.mp4 (side camera above, front below; before left,
after right; real speed) and <out>/walk3_sheet.jpg (side camera; per segment a BEFORE row and an AFTER row, 8 pictures
over the segment, the time under each).
  python film.py <before dir> <before log> <after dir> <after log> <out dir> [<numbers.txt>]"""
import re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
bd, bl, ad, al, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4]), Path(sys.argv[5])
nums = Path(sys.argv[6]).read_text(encoding='utf-8').strip().splitlines() if len(sys.argv) > 6 else []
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
fdir = Path('E:/FightCamp/wt_tmp/WALK3/film_frames'); fdir.mkdir(parents=True, exist_ok=True)
for p in fdir.glob('f*.jpg'): p.unlink()
W, H = 960, 540
k = 0
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    L = max(b1 - b0, a1 - a0)
    for i in range(L):
        S = Image.new('RGB', (W * 2, H * 2 + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
        for col, (d, s0, s1, lab) in enumerate(((bd, b0, b1, 'BEFORE - main today'), (ad, a0, a1, 'AFTER - WALK3'))):
            f = min(s0 + i, s1 - 1)
            for row, cam in enumerate(('side', 'front')):
                im = Image.open(d / cam / ('f_%04d.jpg' % f)).convert('RGB').resize((W, H), Image.LANCZOS)
                S.paste(im, (col * W, 50 + row * H))
            D.text((col * W + 12, 12), lab, fill=(240, 230, 200) if col else (200, 200, 200), font=font(26))
        D.text((W - 160, 12), '%s  %.1f s' % (LAB.get(name, name), i / 30.0), fill=(255, 255, 255), font=font(22), anchor='la')
        S.save(fdir / ('f%04d.jpg' % k), quality=88); k += 1
    for i in range(10):   # a dark beat between segments
        Image.new('RGB', (W * 2, H * 2 + 50), (0, 0, 0)).save(fdir / ('f%04d.jpg' % k)); k += 1
mp4 = out / 'walk3_before_after.mp4'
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
D.text((10, 12), 'WALK3 - walking before (main today) and AFTER (Cascadeur steps + bounce, body on the drawn frame): side camera, fixed, 3.6 m', fill=(20, 20, 20), font=font(24))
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
S.save(out / 'walk3_sheet.jpg', quality=85)
print('FILM', mp4, 'SHEET', out / 'walk3_sheet.jpg', S.size, 'frames', k)

# the AFTER set alone (what the critics score), side and front, real speed
for cam in ('side', 'front'):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(ad / cam / 'f_%04d.jpg'), '-pix_fmt', 'yuv420p',
                    '-c:v', 'libx264', '-crf', '22', str(out / ('walk3_after_%s.mp4' % cam))], check=True)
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
    C.save(out / 'walk3_stop_closeup.jpg', quality=88)
    print('STOP CLOSEUP', out / 'walk3_stop_closeup.jpg')
