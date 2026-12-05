
# GROUND1: the .exe before / after - tools/fight4_still.gd shots (before = main's Fight4Shadows + tables), full frame halved and a 2x crop of the boots
import sys, os
from PIL import Image, ImageDraw
B, A, OUT = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(OUT, exist_ok=True)
for n in ['fight4_a_lead', 'fight4_b_answer', 'fight4_j_cross_landing', 'fight4_e_knockdown_count', 'fight4_t_walk', 'fight4_m_window945']:
    ims = [Image.open(os.path.join(d, n + '.png')).convert('RGB') for d in (B, A)]
    k = ims[0].width / 1920
    crops = []
    for im in ims:
        c = im.crop(tuple(int(v * k) for v in (560, 640, 1360, 900))); c = c.resize((c.width * 2, c.height * 2), Image.LANCZOS)   # the boots, 2x
        crops.append(c)
    halves = [im.resize((960, int(960 * im.height / im.width)), Image.LANCZOS) for im in ims]
    w = 960 * 2 + 10; h = halves[0].height + crops[0].height + 40
    s = Image.new('RGB', (w, h), (20, 20, 24)); d = ImageDraw.Draw(s)
    for i, (hf, c, t) in enumerate(zip(halves, crops, ['before (main)', 'after (GROUND1)'])):
        x = i * 970; d.text((x + 8, 6), '%s  %s' % (n, t), fill=(255, 255, 255)); s.paste(hf, (x, 24)); s.paste(c.resize((960, int(960 * c.height / c.width)), Image.LANCZOS), (x, 30 + hf.height))
    s.save(os.path.join(OUT, 'exe_%s.jpg' % n), quality=84)
print('ok')
