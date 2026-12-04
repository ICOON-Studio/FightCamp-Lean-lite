"""WALK4: add the re-keyed takes to assets/data/foot_db.json "steps" (as walk2b/foot_db_add.py: every other entry byte for byte,
refuses to write if the file's own format is not reproduced).
  python foot_db_add.py <repo> <rb dir>
The steps (_d): F1 = 3..9, F2 = 9..15 (author.py F1 / F2), the weight shift from frame 0 (HOLD 0). move_s[0] = 0.05 s: FREE PLAY
starts a step at move_s[0] - 0.05 (FreeBoxer.STEP_LEAD_S), so the take plays from its frame 0, the whole weight shift before the
first foot leaves (TASK_WALK4 item 2: data, not FreeBoxer code). move_s[1] = (F2[1] + 1) / 30 - 0.001: the next step starts on the first frame after the second foot is down
(FreeBoxer starts it on the first frame at or past move_s[1]). Cut ON the landing frame, the joins skate (ruler joins p95
0.31-0.32, gate 0.287); one frame later 0.11-0.13. F2 starts on F1's last frame (the rear foot leaves as the lead lands,
WALK4 numbers): step time 0.567 s.
The bounce st_wait_d: a loop on the spot. The pivots (st_pivot_l_d / st_pivot_r_d) when their readbacks exist: turn_deg from
the hips' own turn, move_s = the rear foot's sweep (PIVOT_F)."""
import json, math, os, sys
repo, rbd = sys.argv[1], sys.argv[2]
P = repo + '/assets/data/foot_db.json'
txt = open(P, encoding='utf-8').read()
db = json.loads(txt)
F1, F2 = (3,9), (9,15)
PIVOT_F = (5, 17)   # author_pivot.py R0 / R1: the turn and the rear foot's sweep
def hips(rb): return [p[1] / 100.0 for p in rb['bones']['Hips']['p']]
T = {'st_in_d': ('in', [0.2, 0.0]), 'st_out_d': ('out', [-0.2, 0.0]), 'st_l_d': ('left', [0.0, 0.2]), 'st_r_d': ('right', [0.0, -0.2])}
for k, (d, trav) in T.items():
    rb = json.load(open('%s/rb_%s_d.json' % (rbd, d))); N = int(rb['n']); hy = hips(rb)
    db['steps'][k] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': round((N - 1) / 30.0, 3),
                      'move_s': [0.05, round((F2[1] + 1) / 30.0 - 0.001, 3)], 'slip_m': 0.0, 'travel': trav, 'turn_deg': 0.0}
rb = json.load(open(rbd + '/rb_wait_d.json')); N = int(rb['n']); hy = hips(rb); L = round((N - 1) / 30.0, 3)
db['steps']['st_wait_d'] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': L, 'move_s': [0.0, L], 'slip_m': 0.0,
                            'travel': [0.0, 0.0], 'turn_deg': 0.0}
for k, d in (('st_pivot_l_d', 'pivot_l'), ('st_pivot_r_d', 'pivot_r')):
    p = '%s/rb_%s.json' % (rbd, d)
    if not os.path.exists(p): continue
    rb = json.load(open(p)); N = int(rb['n']); hy = hips(rb); hp = rb['bones']['Hips']['p']
    r0, r1 = rb['bones']['Hips']['r'][0], rb['bones']['Hips']['r'][-1]
    yaw = lambda r: math.degrees(math.atan2(r[0][2], r[2][2]))   # the hips' +z column, turned about y
    db['steps'][k] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': round((N - 1) / 30.0, 3),
                      'move_s': [round(PIVOT_F[0] / 30.0, 3), round(PIVOT_F[1] / 30.0, 3)], 'slip_m': 0.0,
                      'travel': [round((hp[-1][2] - hp[0][2]) / 100.0, 3), round((hp[-1][0] - hp[0][0]) / 100.0, 3)],
                      'turn_deg': round(yaw(r1) - yaw(r0), 1)}
ind = '\t' if '\n\t' in txt else 2
for sk in (True, False):
    new = json.dumps(db, indent=ind, sort_keys=sk, ensure_ascii=False)
    old = json.dumps(json.loads(txt), indent=ind, sort_keys=sk, ensure_ascii=False)
    if old.strip() == txt.strip(): break
else:
    sys.exit('FOOT_DB format not reproduced: not written')
open(P, 'w', encoding='utf-8', newline='\n').write(new + ('\n' if txt.endswith('\n') else ''))
print('FOOT_DB added', [k for k in db['steps'] if k.endswith('_d')])
