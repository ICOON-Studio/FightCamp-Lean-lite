"""S584: one table of every candidate - win % by style on each seed, the mean over the seeds, per bot; pairings where the
run printed them (the first name's share). python ops/research/s584_core2/table.py [cand-substring]"""
import glob, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
rows = {}
for f in sorted(glob.glob(os.path.join(here, 'silk_*.txt'))):
    m = re.match(r'silk_(N200|d)_s(\d+)_(.+)\.txt', os.path.basename(f))
    t = open(f, encoding='utf-8', errors='replace').read()
    w = re.search(r'win %: silk (\d+)%, iron (\d+)%, ghost (\d+)%; stoppages (\d+)%', t)
    if not m or not w:
        continue
    p = re.search(r'pairs: silk v iron (\d+)% of \d+, silk v ghost (\d+)% of \d+, iron v ghost (\d+)%', t)
    rows.setdefault((m.group(3), m.group(1)), []).append((int(m.group(2)), [int(x) for x in w.groups()], [int(x) for x in p.groups()] if p else None))
want = sys.argv[1] if len(sys.argv) > 1 else ''
print('candidate | bot | seeds | Silk / Iron / Ghost by seed | MEAN S / I / G | stoppages | pairs mean: S v I, S v G, I v G')
for (cand, bot), rs in sorted(rows.items(), key=lambda kv: (kv[0][0] != 'base', kv[0][0], kv[0][1])):
    if want not in cand:
        continue
    rs.sort()
    mean = [sum(r[1][i] for r in rs) / len(rs) for i in range(4)]
    ps = [r[2] for r in rs if r[2]]
    pm = ' / '.join('%.0f' % (sum(p[i] for p in ps) / len(ps)) for i in range(3)) + ' (%d seeds)' % len(ps) if ps else '-'
    flag = '' if all(42 <= mean[i] <= 58 for i in range(3)) else '  OUT'
    print('%s | %s | %d | %s | %.0f / %.0f / %.0f%s | %.0f%% | %s' % (cand, bot, len(rs), '  '.join('%d/%d/%d' % tuple(r[1][:3]) for r in rs), mean[0], mean[1], mean[2], flag, mean[3], pm))
