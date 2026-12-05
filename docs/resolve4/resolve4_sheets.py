# RESOLVE4: stills to docs/resolve4 (jpg), each verdict beside the critic's drawing docs/resolve3/critic_10.png, and the web film as a sheet
import sys, os, glob
from PIL import Image, ImageDraw
T = 'E:/FightCamp/tmp/resolve4'; OUT = 'docs/resolve4'; os.makedirs(OUT, exist_ok=True)
crit = Image.open('docs/resolve3/critic_10.png').convert('RGB')
def j(src, name):
    im = Image.open(src).convert('RGB'); im.save(os.path.join(OUT, name + '.jpg'), quality=82); return im
for h in ('1080', '945'):
    for f in sorted(glob.glob(f'{T}/s{h}/exe_*.png')): j(f, f'exe{h}_' + os.path.basename(f)[4:-4].lower())
    for f in sorted(glob.glob(f'{T}/w{h}/web{h}_*.png')): j(f, os.path.basename(f)[:-4])
for tag, f in [('exe1080', f'{T}/s1080/exe_verdict.png'), ('web1080', f'{T}/w1080/web1080_verdict.png'), ('exe945', f'{T}/s945/exe_verdict.png'), ('web945', f'{T}/w945/web945_verdict.png')]:
    a = Image.open(f).convert('RGB'); c = crit.resize((a.width, int(crit.height * a.width / crit.width)))
    s = Image.new('RGB', (a.width * 2 + 16, max(a.height, c.height) + 30), (20, 20, 24)); d = ImageDraw.Draw(s)
    d.text((8, 6), tag + ' verdict (RESOLVE4)', fill=(255, 255, 255)); d.text((a.width + 24, 6), "critic's 10/10 (docs/resolve3/critic_10.png)", fill=(255, 255, 255))
    s.paste(a, (0, 28)); s.paste(c, (a.width + 16, 28)); s.resize((s.width // 2, s.height // 2), Image.LANCZOS).save(os.path.join(OUT, f'beside_critic_{tag}.jpg'), quality=82)
fr = sorted(glob.glob(f'{T}/w1080/film_*.jpg'))[:160:4][:40]
if fr:
    tw, th = 384, 216; cols = 5; rows = (len(fr) + cols - 1) // cols; s = Image.new('RGB', (cols * tw, rows * th), (0, 0, 0))
    for i, f in enumerate(fr): s.paste(Image.open(f).convert('RGB').resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
    s.save(os.path.join(OUT, 'web1080_film_sheet.jpg'), quality=80)
print('SHEETS', len(os.listdir(OUT)), 'film frames', len(fr))
