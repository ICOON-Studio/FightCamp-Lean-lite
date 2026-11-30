"""S585: one table of every core3 candidate - win % by style on each seed, the mean over the seeds, per bot, the pairings
(the first name's share), bouts ending early, knockdowns a bout, punches blocked, beats with nothing happening.
python ops/research/s585_core3/table.py [cand-substring]"""
import glob, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
rows = {}
for f in sorted(glob.glob(os.path.join(here, 'c3_*.txt'))):
    m = re.match(r'c3_(N200|d)_s(\d+)_(.+)\.txt', os.path.basename(f))
    t = open(f, encoding='utf-8', errors='replace').read()
    w = re.search(r'win %: silk (\d+)%, iron (\d+)%, ghost (\d+)%; stoppages (\d+)%, draws (\d+)%', t)
    p = re.search(r'pairs: silk v iron (\d+)% of \d+, silk v ghost (\d+)% of \d+, iron v ghost (\d+)%', t)
    x = re.search(r'knockdowns a bout ([\d.]+).*\nbeats with nothing happening (\d+)%.*exchanges begun with none (\d+)%\nthrown \d+: blocked (\d+)%', t)
    if not m or not w or not p:
        continue
    rows.setdefault((m.group(3), m.group(1)), []).append((int(m.group(2)), [int(v) for v in w.groups()], [int(v) for v in p.groups()], [float(v) for v in x.groups()] if x else [0, 0, 0, 0]))
want = sys.argv[1] if len(sys.argv) > 1 else ''
print('candidate | bot | seeds | S / I / G by seed | MEAN S / I / G | early | draws | pairs S v I, S v G, I v G | kd a bout | dead beats | no momentum | blocked')
for (cand, bot), rs in sorted(rows.items(), key=lambda kv: (kv[0][0] != 'base', kv[0][0], kv[0][1])):
    if want not in cand:
        continue
    rs.sort()
    n = len(rs)
    mean = [sum(r[1][i] for r in rs) / n for i in range(5)]
    pm = [sum(r[2][i] for r in rs) / n for i in range(3)]
    xm = [sum(r[3][i] for r in rs) / n for i in range(4)]
    out = [] if all(42 <= mean[i] <= 58 for i in range(3)) else ['STYLE']
    if not all(40 <= v <= 60 for v in pm): out.append('PAIR')
    if not 25 <= mean[3] <= 40: out.append('EARLY')
    if xm[1] >= 10: out.append('DEAD')
    if xm[3] >= 35: out.append('BLOCK')
    print('%s | %s | %d | %s | %.0f / %.0f / %.0f | %.0f%% | %.0f%% | %.0f / %.0f / %.0f | %.1f | %.0f%% | %.0f%% | %.0f%% | %s' % (cand, bot, n, '  '.join('%d/%d/%d' % tuple(r[1][:3]) for r in rs), mean[0], mean[1], mean[2], mean[3], mean[4], pm[0], pm[1], pm[2], xm[0], xm[1], xm[2], xm[3], 'OUT: ' + ' '.join(out) if out else 'ok'))
