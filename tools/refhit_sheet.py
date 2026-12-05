"""REFHIT1 (S600): one comparison sheet per family - real film rows on top, OUR run rows below, on one time grid
(ms from contact). Real frames are reference only: the sheet is written to ops/previews/s600_refhit1 (never git).
python tools/refhit_sheet.py <spec.json> <out.jpg>
spec: {"title": str, "grid_ms": [..], "real": [{"video","tc","fps","slow","crop":[x,y,w,h]|null,"label","hx":[fx,..]}],
       "ours": [{"run","label"}], "w": 190}
A real tile at grid time g shows the video frame nearest tc + g*slow/1000 (slow = slow-motion factor, 1 = real speed);
its label gives the frame offset from contact in the clip's own frames and the real ms. An OUR tile shows the run frame
nearest g (its own ms is printed). hx = guide lines (fraction of tile width) at the hit man's head at contact."""
import sys, json, os, cv2, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.environ.get('REFHIT_ROOT', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
if not os.path.exists(os.path.join(ROOT, 'proto/twohands/img/anim/frames.json')): ROOT = 'E:/FightCamp/Lean'  # sparse worktree: read main's pictures

def real_row(c, grid, w):
    cap = cv2.VideoCapture(c['video']); fps = cap.get(cv2.CAP_PROP_FPS)
    slow = c.get('slow', 1.0)
    idx = [int(round((c['tc'] + g * slow / 1000.0) * fps)) for g in grid]
    i0 = min(idx); cap.set(cv2.CAP_PROP_POS_FRAMES, max(0, i0 - 1)); cur = int(cap.get(cv2.CAP_PROP_POS_FRAMES))
    frames = {}
    while cur <= max(idx):
        ok, f = cap.read()
        if not ok: break
        if cur in idx: frames[cur] = f
        cur += 1
    ic = int(round(c['tc'] * fps)); tiles = []
    for g, i in zip(grid, idx):
        f = frames.get(i)
        if f is None: f = np.zeros((360, 640, 3), np.uint8)
        if c.get('crop'):
            x, y, cw, ch = c['crop']; sx = f.shape[1] / 1280.0; f = f[int(y * sx):int((y + ch) * sx), int(x * sx):int((x + cw) * sx)]
        im = Image.fromarray(cv2.cvtColor(f, cv2.COLOR_BGR2RGB)); im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        dr = ImageDraw.Draw(im)
        for fx in c.get('hx', []): dr.line([(int(fx * w), 18), (int(fx * w), im.height)], fill=(0, 255, 255), width=1)
        k = i - ic; ms = (i / fps - c['tc']) * 1000.0 / slow
        dr.rectangle([0, 0, w, 16], fill=(0, 0, 0))
        dr.text((3, 2), 'f%+d  %+dms' % (k, round(ms)), fill=(255, 220, 0) if k == 0 else (255, 255, 255))
        tiles.append(im)
    return tiles, fps

def ours_row(run, grid, w, loop=False, root=None):
    root = root or ROOT
    d = json.load(open(os.path.join(root, 'proto/twohands/img/anim/frames.json')))['runs'][run]
    ims = [Image.open(os.path.join(root, 'proto/twohands/img/anim', f)).convert('RGBA') for f in d['files']]
    box = None
    for im in ims:
        b = im.getchannel('A').getbbox()
        if b: box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    pad = 12; box = (max(0, box[0] - pad), max(0, box[1] - pad), box[2] + pad, box[3] + pad)
    tiles = []
    for g in grid:
        gg = g
        if loop and len(d['offs']) > 1: period = (d['offs'][-1] + (d['offs'][1] - d['offs'][0])) * 1000; gg = g % period
        j = min(range(len(d['offs'])), key=lambda k: abs(d['offs'][k] * 1000 - gg))
        im = ims[j].crop(box); bg = Image.new('RGBA', im.size, (58, 64, 72, 255)); bg.alpha_composite(im); im = bg.convert('RGB')
        im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS); dr = ImageDraw.Draw(im)
        dr.rectangle([0, 0, w, 16], fill=(0, 0, 0)); ms = round(d['offs'][j] * 1000)
        dr.text((3, 2), 'ours %+dms%s' % (ms, ' C' if j == d['contact'] else ''), fill=(255, 220, 0) if j == d['contact'] else (170, 255, 170))
        tiles.append(im)
    return tiles, d

def main():
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]; grid = spec['grid_ms']; w = spec.get('w', 190)
    rows = []
    for c in spec['real']:
        t, fps = real_row(c, grid, w); rows.append(('FILM ' + c['label'] + ' (%.0f fps, slow x%.1f)' % (fps, c.get('slow', 1)), t))
    for o in spec['ours']:
        t, d = ours_row(o['run'], grid, w, o.get('loop', False), o.get('root')); rows.append(('OURS ' + o.get('label', o['run']) + ' [' + d['clip'] + ']', t))
    lab = 18; W = w * len(grid); H = sum(max(x.height for x in t) + lab for _, t in rows) + 30
    sheet = Image.new('RGB', (W, H), (20, 20, 24)); dr = ImageDraw.Draw(sheet); dr.text((6, 8), spec['title'], fill=(255, 255, 255)); y = 30
    for name, t in rows:
        dr.text((6, y + 3), name, fill=(140, 200, 255)); y += lab; x = 0
        for im in t: sheet.paste(im, (x, y)); x += w
        y += max(i.height for i in t)
    sheet.save(out, quality=82); print(out, sheet.size)
main()
