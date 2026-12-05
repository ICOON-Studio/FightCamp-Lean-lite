"""REFHIT1 (S600): drawn chart - peak head travel (head widths) and onset/peak times, ours v the film's range.
python tools/refhit_chart.py <out.jpg>"""
import sys
from PIL import Image, ImageDraw
# family: (film_lo, film_hi, ours_shipped_peak)
ROWS = [('jab', 0.3, 0.8, 1.30), ('cross', 0.5, 1.0, 2.01), ('lead hook', 0.5, 1.0, 0.75), ('rear hook', 0.5, 1.0, 0.69),
        ('lead uppercut', 0.5, 1.0, 0.58), ('rear uppercut', 0.5, 1.0, 1.94), ('body (thin)', 0.0, 0.3, 1.55)]
W, H = 1100, 90 + 60 * len(ROWS); im = Image.new('RGB', (W, H), (24, 26, 30)); d = ImageDraw.Draw(im)
d.text((20, 15), 'Peak head travel of the man hit, in head widths (0-300 ms after contact). Grey band = film range; dot = ours (shipped).', fill=(255, 255, 255))
x0, sc = 200, 380
for v in range(0, 3):
    x = x0 + v * sc; d.line([(x, 50), (x, H - 20)], fill=(70, 70, 80)); d.text((x - 4, H - 18), str(v), fill=(200, 200, 200))
for i, (n, lo, hi, o) in enumerate(ROWS):
    y = 70 + 60 * i; d.text((20, y), n, fill=(220, 220, 220))
    d.rectangle([x0 + lo * sc, y - 8, x0 + hi * sc, y + 18], fill=(110, 110, 120))
    c = (90, 220, 90) if lo <= o <= hi else (240, 80, 70)
    d.ellipse([x0 + o * sc - 8, y - 3, x0 + o * sc + 8, y + 13], fill=c); d.text((x0 + o * sc + 12, y), '%.2f' % o, fill=c)
im.save(sys.argv[1], quality=88)
