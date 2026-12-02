"""START1 (S596): the 4-seed table, Long start (base) v Mid start (startD:2), both bots. python sum.py"""
import glob, os, re
H = os.path.dirname(os.path.abspath(__file__))
for lv in (1, 2):
    for arm in ('base', 'mid'):
        st, early, pairs, ko = {}, [], {}, []
        for f in sorted(glob.glob(os.path.join(H, f'{arm}_s*_l{lv}.txt'))):
            t = open(f, encoding='utf-8').read()
            m = re.search(r'win %: (.*?); ending early (\d+)%', t)
            if not m: continue
            for nm, v in re.findall(r'(\w+) (\d+)%', m.group(1)): st.setdefault(nm, []).append(int(v))
            early.append(int(m.group(2)))
            for a, b, v in re.findall(r'(\w+) v (\w+) (\d+)% of', t): pairs.setdefault(f'{a} v {b}', []).append(int(v))
        avg = lambda x: sum(x) / len(x) if x else float('nan')
        print(f"L{lv} {arm:4} seeds={len(early)} | " + " / ".join(f"{k} {avg(v):.1f}" for k, v in st.items())
              + f" | early {avg(early):.1f}% | " + ", ".join(f"{k} {avg(v):.1f}" for k, v in pairs.items()))
