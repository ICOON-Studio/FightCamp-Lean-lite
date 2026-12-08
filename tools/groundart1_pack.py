"""GROUNDART1 (S608): the rendered ground frames (tools/groundart1_render.gd -> <raw>/ground_raw.json + PNGs) -> the page's
pictures: each frame cropped to the men (alpha box + PAD), webp with alpha; the canvas from above (mat.webp); the manifest
proto/mmaduel/web/img/ground/frames.json (read by stage_mat.mjs GroundArt and tools/groundart1_check.gd); contact sheets of
every hold and every run (docs/groundart1/sheet_holds.jpg, sheet_moves.jpg). Prints GROUNDART1_PACK <n> files <MB> MB.
  python tools/groundart1_pack.py <raw_dir> [out_dir=proto/mmaduel/web/img/ground] [sheets_dir=docs/groundart1]"""
import sys, os, json
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw

RAW = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else 'proto/mmaduel/web/img/ground'
SHEETS = sys.argv[3] if len(sys.argv) > 3 else 'docs/groundart1'
PAD, Q, QMAT = 4, 80, 78
INNER_M = 4.6                  # the canvas inside the ropes (the ring is 5.5 m)
FLOOR = (196, 194, 196)        # the arena picture's floor (ring_bg_c.webp under the page's shade)
os.makedirs(OUT, exist_ok=True); os.makedirs(SHEETS, exist_ok=True)
raw = json.load(open(os.path.join(RAW, 'ground_raw.json')))
total, files = 0, 0


def save(im, name, q, alpha=True):
    global total, files
    p = os.path.join(OUT, name)
    im.save(p, 'WEBP', quality=q, method=6, exact=False) if alpha else im.convert('RGB').save(p, 'WEBP', quality=q, method=6)
    total += os.path.getsize(p); files += 1


def crop1(args):
    """one frame: cropped to the men (alpha box + PAD), webp with alpha -> (x, y, w, h, bytes)"""
    src, dst = args
    im = Image.open(src).convert('RGBA')
    bb = im.getchannel('A').point(lambda a: 255 if a > 6 else 0).getbbox() or (0, 0, 2, 2)
    x0, y0 = max(0, bb[0] - PAD), max(0, bb[1] - PAD)
    x1, y1 = min(im.width, bb[2] + PAD), min(im.height, bb[3] + PAD)
    im.crop((x0, y0, x1, y1)).save(dst, 'WEBP', quality=Q, method=4)
    return x0, y0, x1 - x0, y1 - y0, os.path.getsize(dst)


if __name__ == '__main__':
    for f in os.listdir(OUT):   # the worker processes import this file again: only the main one clears the folder
        if f.endswith('.webp'):
            os.remove(os.path.join(OUT, f))
    jobs = []
    for name, e in raw['runs'].items():
        for col in ('blue', 'red'):
            for row in (e.get(col) or {'fr': []})['fr']:
                jobs.append((os.path.join(RAW, row[0]), os.path.join(OUT, row[0].replace('.png', '.webp'))))
    with ProcessPoolExecutor(max_workers=4) as ex:
        done = dict(zip([j[1] for j in jobs], ex.map(crop1, jobs, chunksize=16)))
    runs = {}
    for name, e in raw['runs'].items():
        out = {k: e[k] for k in ('kind', 'from', 'to', 'flip', 'what')}
        for col in ('blue', 'red'):
            v = e.get(col)
            if not v:
                continue
            fr = []
            for row in v['fr']:
                name_w = row[0].replace('.png', '.webp')
                x, y, w, h, n = done[os.path.join(OUT, name_w)]
                total += n; files += 1
                fr.append([name_w, row[1], x, y, w, h] + row[2:])
            out[col] = {'fr': fr}
            if 'zones' in v:
                out[col]['zones'] = v['zones']
        runs[name] = out
    # the canvas from above: the middle INNER_M inside the ropes, its light kept and its colour the arena picture's floor
    # (the men stood on that floor a moment before), and the same colour all round it on the page (#gwrap)
    m = raw['mat']
    ppm = m['px'] / m['metres']
    cut = int(round(INNER_M * ppm)); o = (m['px'] - cut) // 2
    lum = Image.open(os.path.join(RAW, m['file'])).convert('L').crop((o, o, o + cut, o + cut))
    mean = sum(i * n for i, n in enumerate(lum.histogram())) / (cut * cut)
    mat = Image.merge('RGB', [lum.point(lambda v, c=c: max(0, min(255, round(c * v / mean)))) for c in FLOOR])
    save(mat, 'mat.webp', QMAT, alpha=False)
    edge = [mat.crop(b).resize((1, 1), Image.BOX).getpixel((0, 0)) for b in ((0, 0, cut, 8), (0, cut - 8, cut, cut), (0, 0, 8, cut), (cut - 8, 0, cut, cut))]
    bg = tuple(round(sum(e[i] for e in edge) / 4) for i in range(3))   # the floor round the picture: its own edge's colour (no seam)
    man = {'version': 1, 'render_px': raw['render_px'], 'fps': raw['fps'],
           'mat': {'file': 'mat.webp', 'ppm': ppm, 'cx': cut / 2, 'cy': cut / 2, 'bg': '#%02x%02x%02x' % bg}, 'runs': runs}
    json.dump(man, open(os.path.join(OUT, 'frames.json'), 'w'), separators=(',', ':'))
    total += os.path.getsize(os.path.join(OUT, 'frames.json')); files += 1


    # contact sheets: each tile = the frame over the mat as the page lays it (the mat by the frame's floor), on a grey ground
    def tile(row, size=256):
        rp = raw['render_px']
        im = Image.open(os.path.join(RAW, row[0])).convert('RGBA')
        bg = Image.new('RGBA', (rp, rp), (40, 44, 52, 255))
        if row[-1] > 0.5:   # on the ground: the canvas under them, laid by the frame's floor (an affine fit, as the page does)
            a0, a1, a2, a3, a4, a5 = row[2:8]
            s = 1 / man['mat']['ppm']; cx = man['mat']['cx']
            # page: u = a0 x + a1 z + a2 with x = (i - cx) s -> PIL wants the inverse map (u, v) -> (i, j)
            det = a0 * a4 - a1 * a3
            ia, ib, ic, id_ = a4 / det, -a1 / det, -a3 / det, a0 / det
            coef = (ia / s, ib / s, (-ia * a2 - ib * a5) / s + cx, ic / s, id_ / s, (-ic * a2 - id_ * a5) / s + cx)
            bg = Image.alpha_composite(bg, mat.convert('RGBA').transform((rp, rp), Image.AFFINE, coef, Image.BILINEAR))
        bg = Image.alpha_composite(bg, im)
        return bg.convert('RGB').resize((size, size), Image.LANCZOS)


    def sheet(rows, path, cols):
        W = 256; h = (len(rows) + cols - 1) // cols
        sh = Image.new('RGB', (cols * W, h * (W + 18)), (16, 18, 24)); d = ImageDraw.Draw(sh)
        for i, (label, row) in enumerate(rows):
            x, y = (i % cols) * W, (i // cols) * (W + 18)
            sh.paste(tile(row, W), (x, y + 18)); d.text((x + 4, y + 3), label, fill=(230, 230, 230))
        sh.save(path, quality=88)


    holds = [(n[5:] + ' ' + c, raw['runs'][n][c]['fr'][0]) for n in raw['runs'] if n.startswith('hold_') for c in ('blue', 'red') if c in raw['runs'][n]]
    if holds:
        sheet(holds, os.path.join(SHEETS, 'sheet_holds.jpg'), 4)
    moves = []
    for n, e in raw['runs'].items():
        if n.startswith('hold_') or 'blue' not in e:
            continue
        fr = e['blue']['fr']
        for q in (0, len(fr) // 3, 2 * len(fr) // 3, len(fr) - 1):
            moves.append(('%s %d/%d' % (n, q, len(fr) - 1), fr[q]))
    if moves:
        sheet(moves, os.path.join(SHEETS, 'sheet_moves.jpg'), 8)
    print('GROUNDART1_PACK %d files %.2f MB -> %s' % (files, total / 1e6, OUT))
