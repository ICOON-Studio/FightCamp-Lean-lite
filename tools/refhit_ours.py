"""REFHIT1 (S600): one row of OUR installed run frames (proto/twohands/img/anim), labelled with ms from contact.
python tools/refhit_ours.py <run> <out.jpg> [w=200] [flip=0]"""
import sys, json, os
from PIL import Image, ImageDraw
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def row(run, w=200, flip=False, root=None, label=True):
    root = root or os.environ.get('REFHIT_ROOT', ROOT)
    d = json.load(open(os.path.join(root, 'proto/twohands/img/anim/frames.json')))['runs'][run]
    tiles = []
    for i, f in enumerate(d['files']):
        im = Image.open(os.path.join(root, 'proto/twohands/img/anim', f)).convert('RGBA')
        bg = Image.new('RGBA', im.size, (60, 66, 74, 255)); bg.alpha_composite(im); im = bg.convert('RGB')
        if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
        im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        if label:
            dr = ImageDraw.Draw(im); ms = int(round(d['offs'][i] * 1000))
            dr.rectangle([0, 0, w, 16], fill=(0, 0, 0)); dr.text((3, 2), '%+d ms%s' % (ms, ' C' if i == d['contact'] else ''), fill=(255, 220, 0) if i == d['contact'] else (200, 255, 200))
        tiles.append(im)
    return tiles, d
if __name__ == '__main__':
    a = sys.argv[1:]; tiles, d = row(a[0], int(a[2]) if len(a) > 2 else 200, len(a) > 3 and a[3] == '1')
    W = sum(t.width for t in tiles); H = tiles[0].height; out = Image.new('RGB', (W, H)); x = 0
    for t in tiles: out.paste(t, (x, 0)); x += t.width
    out.save(a[1], quality=85); print(d['clip'], d.get('range'), d['offs'])
