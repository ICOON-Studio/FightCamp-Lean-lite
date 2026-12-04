"""WALK3: add the Cascadeur bounce st_wait_c to assets/data/foot_db.json "steps" (as walk2b/foot_db_add.py: every other entry
stays byte for byte; refuses to write if the file's own format is not reproduced).
  python foot_db_add.py <repo> <rb_wait.json>   (a loop on the spot: move_s = the whole take, no travel)"""
import json, sys
repo, rbp = sys.argv[1], sys.argv[2]
P = repo + '/assets/data/foot_db.json'
txt = open(P, encoding='utf-8').read()
db = json.loads(txt)
rb = json.load(open(rbp)); N = int(rb['n'])
hy = [p[1] / 100.0 for p in rb['bones']['Hips']['p']]
L = round((N - 1) / 30.0, 3)
db['steps']['st_wait_c'] = {'hips_y': [round(min(hy), 3), round(max(hy), 3)], 'length_s': L, 'move_s': [0.0, L], 'slip_m': 0.0,
                            'travel': [0.0, 0.0], 'turn_deg': 0.0}
ind = '\t' if '\n\t' in txt else 2
for sk in (True, False):
    new = json.dumps(db, indent=ind, sort_keys=sk, ensure_ascii=False)
    old = json.dumps(json.loads(txt), indent=ind, sort_keys=sk, ensure_ascii=False)
    if old.strip() == txt.strip(): break
else:
    sys.exit('FOOT_DB format not reproduced: not written')
open(P, 'w', encoding='utf-8', newline='\n').write(new + ('\n' if txt.endswith('\n') else ''))
print('FOOT_DB added st_wait_c', db['steps']['st_wait_c'])
