"""MOVEPUNCH1 (S600): one family's sheet in REFHIT1's layout - the FILM rows on top (cut from REFHIT1's own family sheet in
ops/previews/s600_refhit1/scan: the clips were deleted after REFHIT1, its sheet keeps their frames on the same ms grid),
then TODAY's run, then the NEW run(s), same ms columns. Real frames stay in ops/previews (never git).
python tools/movepunch_sheet.py <spec.json> <out.jpg>
spec: {"title", "fam": "<REFHIT1 fam sheet name, e.g. fam_cross>", "film": [row indexes, default all film rows],
       "ours": [{"dir": <render dir> | null (installed pictures), "run", "label"}], "w": tile width (default: the fam sheet's)}
A render dir row crops each full frame to the box both men's solo pictures cover over the run; an installed row as REFHIT1."""
import sys, json, os
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
SCAN = 'E:/FightCamp/Lean/ops/previews/s600_refhit1/scan'
INST = 'E:/FightCamp/Lean'
BG = (20, 20, 24)


def film_rows(fam):
    spec = json.load(open(os.path.join(SCAN, fam + '.json')))
    im = np.asarray(Image.open(os.path.join(SCAN, fam + '.jpg')).convert('RGB')).astype(int)
    W = im.shape[1]
    band = np.all(np.abs(im[:, int(W * 0.55):] - np.array(BG)).max(axis=2) < 14, axis=1)   # label bands: empty to the right
    rows, y = [], 30
    while y < im.shape[0]:
        while y < im.shape[0] and band[y]: y += 1
        y0 = y
        while y < im.shape[0] and not band[y]: y += 1
        if y - y0 > 20: rows.append((y0, y))
    n = len(spec['real'])
    out = []
    for i, (a, b) in enumerate(rows[:n]):
        out.append(('FILM ' + spec['real'][i]['label'], Image.fromarray(im[a:b].astype(np.uint8))))
    return spec, out


def ours_tiles(o, grid, w):
    inst = o.get('dir') is None   # installed: the page's cut pictures (one per frame, transparent), as refhit_sheet.ours_row
    dd = os.path.join(INST, 'proto/twohands/img/anim') if inst else o['dir']
    d = json.load(open(os.path.join(dd, 'frames.json')))['runs'][o['run']]
    pics = (lambda f: [f]) if inst else (lambda f: [f.replace('.png', '_solo_%s.png' % s) for s in ('red', 'blue')])
    box = None
    for f in d['files']:
        for p in pics(f):
            b = Image.open(os.path.join(dd, p)).getchannel('A').getbbox()
            if b: box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    pad = 16; box = (max(0, box[0] - pad), max(0, box[1] - pad), box[2] + pad, box[3] + pad)
    tiles = []
    for g in grid:
        j = min(range(len(d['offs'])), key=lambda k: abs(d['offs'][k] * 1000 - g))
        f = d['files'][j]
        bg = Image.new('RGBA', (box[2] - box[0], box[3] - box[1]), (58, 64, 72, 255))
        for p in pics(f):
            bg.alpha_composite(Image.open(os.path.join(dd, p)).convert('RGBA').crop(box))
        im = bg.convert('RGB').resize((w, int(bg.height * w / bg.width)), Image.LANCZOS); dr = ImageDraw.Draw(im)
        dr.rectangle([0, 0, w, 16], fill=(0, 0, 0)); ms = round(d['offs'][j] * 1000)
        dr.text((3, 2), 'ours %+dms%s' % (ms, ' C' if j == d['contact'] else ''), fill=(255, 220, 0) if j == d['contact'] else (170, 255, 170))
        tiles.append(im)
    return tiles, d


def main():
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]
    rows = []
    grid = spec.get('grid_ms'); w = spec.get('w')
    if spec.get('fam'):
        fs, film = film_rows(spec['fam'])
        grid = grid or fs['grid_ms']; w = w or fs.get('w', 190)
        keep = spec.get('film', list(range(len(film))))
        for i in keep:
            name, im = film[i]
            if im.width != w * len(grid): im = im.resize((w * len(grid), int(im.height * w * len(grid) / im.width)))
            rows.append((name, im))
    for o in spec['ours']:
        t, d = ours_tiles(o, grid, w)
        H = max(x.height for x in t); strip = Image.new('RGB', (w * len(grid), H), BG)
        for k, x in enumerate(t): strip.paste(x, (k * w, 0))
        rows.append((('OURS ' if o.get('dir') is None else 'NEW ') + o.get('label', o['run']) + ' [' + str(d.get('answer') or d.get('clip')) + ']', strip))
    lab = 18; W = w * len(grid); H = sum(r.height + lab for _, r in rows) + 30
    sheet = Image.new('RGB', (W, H), BG); dr = ImageDraw.Draw(sheet); dr.text((6, 8), spec['title'], fill=(255, 255, 255)); y = 30
    for name, r in rows:
        dr.text((6, y + 3), name, fill=(140, 200, 255)); y += lab; sheet.paste(r, (0, y)); y += r.height
    sheet.save(out, quality=82); print(out, sheet.size)


main()
