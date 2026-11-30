# S585: python ops/research/s585_core3/skill_table.py [tag=base] - A's share of the bouts, an arm a row, summed over the seeds.
import glob, re, sys, os, collections
tag = sys.argv[1] if len(sys.argv) > 1 else 'base'; d = os.path.join(os.path.dirname(__file__), 'skill'); T = collections.OrderedDict()
for f in sorted(glob.glob(os.path.join(d, tag + '_*_s*.txt'))):
    arm = re.match(tag + r'_(.+)_s\d+\.txt', os.path.basename(f)).group(1); t = open(f).read(); m = re.search(r'A wins (\d+)% of (\d+); as silk (\d+)%, iron (\d+)%, ghost (\d+)%; early (\d+)%, draws (\d+)%', t)
    if not m: print('NOT READ', f); continue
    v = list(map(int, m.groups())); r = T.setdefault(arm, [0, 0, 0, 0, 0, 0, 0, []]); r[0] += v[0] * v[1]; r[1] += v[1]
    for i in (2, 3, 4, 5, 6): r[i] += v[i] * v[1]
    r[7].append(v[0])
print(f'{"arm":14} {"A wins":>7} {"bouts":>6}  +-   silk iron ghost  early draws  seeds')
for arm, r in T.items():
    n = r[1]; p = r[0] / n; se = (p * (100 - p) / n) ** 0.5
    print(f'{arm:14} {p:6.1f}% {n:6d} {2 * se:4.1f}  {r[2] / n:4.0f} {r[3] / n:4.0f} {r[4] / n:5.0f}  {r[5] / n:4.0f}% {r[6] / n:4.0f}%  {r[7]}')
