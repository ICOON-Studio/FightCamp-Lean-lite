"""ARTDECKS1 screen table: python artdecks1/screen_table.py <rows.jsonl>  - each fighter's win share over the field and the
pairing grid (row beats column, both seats). winner 0 = fa, 1 = fb, -1 = draw (counted as no win)."""
import json, sys, collections
rows = [json.loads(l) for l in open(sys.argv[1], encoding='utf-8')]
short = lambda f: f.replace('fighter_', '')[:10]
W, N, P = collections.Counter(), collections.Counter(), collections.defaultdict(lambda: [0, 0])
for r in rows:
    a, b, w = r['fa'], r['fb'], r['winner']
    wid = a if w == 0 else b if w == 1 else None
    N[a] += 1; N[b] += 1
    if wid: W[wid] += 1
    if a != b: P[(a, b)][1] += 1; P[(a, b)][0] += (wid == a)
F = sorted(N, key=lambda f: -W[f] / N[f])
print(f"{len(rows)} bouts")
for f in F: print(f"{short(f):12s} {100 * W[f] / N[f]:5.1f}%  n={N[f]}")
print(' ' * 12 + ' '.join(f"{short(f)[:6]:>6s}" for f in F))
for a in F:
    cells = []
    for b in F:
        if a == b: cells.append('     -'); continue
        n = P[(a, b)][1] + P[(b, a)][1]; w = P[(a, b)][0] + (P[(b, a)][1] - P[(b, a)][0])
        cells.append(f"{100 * w / n:6.0f}" if n else '     ?')
    print(f"{short(a):12s}" + ' '.join(cells))
