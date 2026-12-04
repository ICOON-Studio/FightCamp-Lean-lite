"""WALK2B: before / after - today's step set (st_in_s / st_out_s / st_l_s / st_r_s) beside the Cascadeur set (st_*_c), both
filmed by tools/walk_film.gd from the same fixed cameras on the same plan. Each segment is aligned on its start (the
shorter one holds its last picture). Writes <out>/walk2b_before_after.mp4 (side camera above, front below; before left,
after right; real speed) and <out>/walk2b_sheet.jpg (side camera; per segment a BEFORE row and an AFTER row, 8 pictures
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
fdir = Path('E:/FightCamp/wt_tmp/WALK2B/film_frames'); fdir.mkdir(parents=True, exist_ok=True)
for p in fdir.glob('f*.jpg'): p.unlink()
W, H = 960, 540
k = 0
for (name, b0, b1), (_, a0, a1) in zip(SB, SA):
    L = max(b1 - b0, a1 - a0)
    for i in range(L):
        S = Image.new('RGB', (W * 2, H * 2 + 50), (24, 24, 28)); D = ImageDraw.Draw(S)
        for col, (d, s0, s1, lab) in enumerate(((bd, b0, b1, 'BEFORE - today\'s steps (st_*_s)'), (ad, a0, a1, 'AFTER - Cascadeur steps (st_*_c)'))):
            f = min(s0 + i, s1 - 1)
            for row, cam in enumerate(('side', 'front')):
                im = Image.open(d / cam / ('f_%04d.jpg' % f)).convert('RGB').resize((W, H), Image.LANCZOS)
                S.paste(im, (col * W, 50 + row * H))
            D.text((col * W + 12, 12), lab, fill=(240, 230, 200) if col else (200, 200, 200), font=font(26))
        D.text((W - 160, 12), '%s  %.1f s' % (LAB.get(name, name), i / 30.0), fill=(255, 255, 255), font=font(22), anchor='la')
        S.save(fdir / ('f%04d.jpg' % k), quality=88); k += 1
    for i in range(10):   # a dark beat between segments
        Image.new('RGB', (W * 2, H * 2 + 50), (0, 0, 0)).save(fdir / ('f%04d.jpg' % k)); k += 1
mp4 = out / 'walk2b_before_after.mp4'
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
D.text((10, 12), 'WALK2B - the four steps before (today) and AFTER (keyed in Cascadeur): side camera, fixed, 3.6 m, his right', fill=(20, 20, 20), font=font(24))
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
S.save(out / 'walk2b_sheet.jpg', quality=85)
print('FILM', mp4, 'SHEET', out / 'walk2b_sheet.jpg', S.size, 'frames', k)
