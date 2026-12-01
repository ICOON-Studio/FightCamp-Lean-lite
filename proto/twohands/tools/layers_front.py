# WHO WAS IN FRONT IN THE TAKE (S591, the trade's draw order). A trade is drawn from two one-man layers; the page put the
# man whose punch landed on top, so a whole glove could sit over the other man's face where the take had it behind his
# head (docs/FIGHT4PIC4_RESULT.md, "What is still not right"). The take itself knows: where the two layers of one frame
# overlap, the two-man picture shows one of them. This reads that, frame by frame, and writes img/layers/front.json:
#   { "<run>": "b.r..bbb" }   one letter a layer frame: b / r = that man was in front where they overlap, . = no overlap
#   to speak of (under MIN px) or no clear answer (under 60% one way).
# Only layers filled from a solo render (layers_cut.py solo=) overlap at all: the others are cut along the mask.
#   python proto/twohands/tools/layers_front.py            (reads and writes under proto/twohands/img)
import json, os, sys
import numpy as np
from PIL import Image
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')
MIN, CLEAR = 60, 0.6
L = json.load(open(os.path.join(HERE, 'layers', 'frames.json'), encoding='utf-8'))
rgba = lambda p: np.array(Image.open(p).convert('RGBA')).astype(np.int16)
out, n_known = {}, 0
for key, rb in sorted(L['runs'].items()):
    if not key.endswith('_blue'): continue
    run = key[:-5]; rr = L['runs'].get(run + '_red')
    if not rr or len(rr['files']) != len(rb['files']): continue
    s = ''
    for fb, fr in zip(rb['files'], rr['files']):
        two = os.path.join(HERE, 'anim', fb.replace('_blue_', '_'))
        if not os.path.exists(two): s += '.'; continue
        b, r = rgba(os.path.join(HERE, 'layers', fb)), rgba(os.path.join(HERE, 'layers', fr))
        ov = (b[:, :, 3] > 200) & (r[:, :, 3] > 200); n = int(ov.sum())
        if n < MIN: s += '.'; continue
        t = np.array(Image.open(two).convert('RGB').resize((b.shape[1], b.shape[0]), Image.LANCZOS)).astype(np.int16)
        db, dr = np.abs(t - b[:, :, :3]).sum(2)[ov], np.abs(t - r[:, :, :3]).sum(2)[ov]
        nb, nr = int((db < dr).sum()), int((dr < db).sum())
        s += 'b' if nb >= CLEAR * n else 'r' if nr >= CLEAR * n else '.'
    if s.strip('.'): out[run] = s; n_known += 1
json.dump(out, open(os.path.join(HERE, 'layers', 'front.json'), 'w', encoding='utf-8'), indent=0, sort_keys=True)
print(f'LAYERS_FRONT runs with an answer {n_known} of {sum(1 for k in L["runs"] if k.endswith("_blue"))}')
if '-v' in sys.argv:
    for k, v in out.items(): print(f'  {k:34s} {v}  contact {L["runs"][k + "_blue"].get("contact")}')
