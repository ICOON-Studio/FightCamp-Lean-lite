"""WALK6: add the _f takes (walk5/foot_db_add.py, the _e rows' rules) to assets/data/foot_db.json "steps" (walk4/foot_db_add.py's rules: every other entry byte for byte,
refuses to write if the file's own format is not reproduced). The steps keep WALK4's windows (F1 = 3..9, F2 = 9..15):
move_s[0] = 0.05 (FREE PLAY starts a step at move_s[0] - 0.05 = the take's frame 0, so the whole shift plays before the
first ball leaves on frame 4), move_s[1] = (F2[1] + 1) / 30 - 0.001 (a chained step starts on the frame after the second
foot lands: step time 0.567 s). The bounce st_wait_e: a loop on the spot.
  python foot_db_add.py <repo> <rb dir>"""
import json, sys
repo, rbd = sys.argv[1], sys.argv[2]
P = repo + '/assets/data/foot_db.json'
txt = open(P, encoding='utf-8').read()
db = json.loads(txt)
F2 = (12, 17)   # WALK6 round 2: curves.P['F2'] (the first ball leaves on frame 6)
def hips(rb): return [p[1] / 100.0 for p in rb['bones']['Hips']['p']]
T = {'st_in_f': ('in', [0.2, 0.0]), 'st_out_f': ('out', [-0.2, 0.0]), 'st_l_f': ('left', [0.0, 0.2]), 'st_r_f': ('right', [0.0, -0.2])}
for k, (d, trav) in T.items():
    rb = json.load(open('%s/rb_%s_f.json' % (rbd, d))); N = int(rb['n']); hy = hips(rb)
    db['steps'][k] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': round((N - 1) / 30.0, 3),
                      'move_s': [0.05, round((F2[1] + 1) / 30.0 - 0.001, 3)], 'slip_m': 0.0, 'travel': trav, 'turn_deg': 0.0}
rb = json.load(open(rbd + '/rb_wait_f.json')); N = int(rb['n']); hy = hips(rb); L = round((N - 1) / 30.0, 3)
db['steps']['st_wait_f'] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': L, 'move_s': [0.0, L], 'slip_m': 0.0,
                            'travel': [0.0, 0.0], 'turn_deg': 0.0}
ind = '\t' if '\n\t' in txt else 2
for sk in (True, False):
    new = json.dumps(db, indent=ind, sort_keys=sk, ensure_ascii=False)
    old = json.dumps(json.loads(txt), indent=ind, sort_keys=sk, ensure_ascii=False)
    if old.strip() == txt.strip(): break
else:
    sys.exit('FOOT_DB format not reproduced: not written')
open(P, 'w', encoding='utf-8', newline='\n').write(new + ('\n' if txt.endswith('\n') else ''))
print('FOOT_DB added', [k for k in db['steps'] if k.endswith('_f')])
