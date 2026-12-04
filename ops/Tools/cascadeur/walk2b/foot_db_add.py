"""WALK2B: add the four Cascadeur step takes to assets/data/foot_db.json "steps" (FreeBoxer chains a step from move_s[0] - 0.05
and starts the next at move_s[1]); every other entry stays byte for byte (text insert, the file's own format).
  python foot_db_add.py <repo> <rb dir>   (move_s = first foot leaves .. second foot down, from author.py's F1 / F2)"""
import json, re, sys
repo, rbd = sys.argv[1], sys.argv[2]
P = repo + '/assets/data/foot_db.json'
txt = open(P, encoding='utf-8').read()
db = json.loads(txt)
T = {'st_in_c': ('in', [0.2, 0.0]), 'st_out_c': ('out', [-0.2, 0.0]), 'st_l_c': ('left', [0.0, 0.2]), 'st_r_c': ('right', [0.0, -0.2])}
F1, F2 = (4, 11), (12, 19)   # author.py's defaults (the take's length is read from the readback)
for k, (d, trav) in T.items():
    rb = json.load(open('%s/rb_%s.json' % (rbd, d))); N = int(rb['n'])
    hy = [p[1] / 100.0 for p in rb['bones']['Hips']['p']]
    db['steps'][k] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': round((N - 1) / 30.0, 3),
                      'move_s': [round(F1[0] / 30.0, 3), round(F2[1] / 30.0, 3)], 'slip_m': 0.0, 'travel': trav, 'turn_deg': 0.0}
# detect the file's own format and re-dump; refuse if anything but our four keys would change
ind = '\t' if '\n\t' in txt else 2
for sk in (True, False):
    new = json.dumps(db, indent=ind, sort_keys=sk, ensure_ascii=False)
    old = json.dumps(json.loads(txt), indent=ind, sort_keys=sk, ensure_ascii=False)
    if old.strip() == txt.strip(): break
else:
    sys.exit('FOOT_DB format not reproduced: not written')
open(P, 'w', encoding='utf-8', newline='\n').write(new + ('\n' if txt.endswith('\n') else ''))
print('FOOT_DB added', list(T))
