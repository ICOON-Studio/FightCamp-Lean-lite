# S587 fight4: the table of one round against the bars.   python ops/research/s587_fight4/table.py <name>
import glob, os, re, sys
name = sys.argv[1] if len(sys.argv) > 1 else 'base'
here = os.path.dirname(os.path.abspath(__file__))
num = lambda s: float(s)
for level in (1, 2):
    files = sorted(glob.glob(os.path.join(here, f'r_{name}_L{level}_s*.txt')))
    if not files:
        continue
    win, pairs, lines, misc = {}, {}, {}, {}
    for f in files:
        t = open(f, encoding='utf-8', errors='replace').read()
        if 'pairs:' not in t:
            print('NOT FINISHED / ERROR:', os.path.basename(f), t[-300:].replace('\n', ' | '))
            continue
        for m in re.finditer(r'(\w+) (\d+)%', t.split('win %:')[1].split(';')[0]):
            win.setdefault(m.group(1), []).append(num(m.group(2)))
        for m in re.finditer(r'(\w+ v \w+) (\d+)% of', t.split('pairs:')[1]):
            pairs.setdefault(m.group(1), []).append(num(m.group(2)))
        for m in re.finditer(r'LINE (\w+): wins (\d+)%', t):
            lines.setdefault(m.group(1), []).append(num(m.group(2)))
        for key, pat in (('ending early %', r'ending early (\d+)%'), ('draws %', r'draws (\d+)%'), ('knockdowns a bout', r'a bout: knockdowns ([\d.]+)'),
                         ('crits a man', r'crits a man ([\d.]+)'), ('lead changes a bout', r'lead changes ([\d.]+)'),
                         ('two-step beats one-step %', r'two-step bot wins (\d+)%'), ('one roll moves the win chance, points', r'win chance by (\d+)%')):
            m = re.search(pat, t)
            if m:
                misc.setdefault(key, []).append(num(m.group(1)))
        m = re.search(r'answers: (.*)', t)
        if m:
            for a in re.finditer(r'(\w+) (\d+)%', m.group(1)):
                misc.setdefault('answer ' + a.group(1) + ' %', []).append(num(a.group(2)))
    row = lambda d: ', '.join(f"{k} {sum(v) / len(v):.1f} ({' '.join(str(int(x)) if x == int(x) else str(x) for x in v)})" for k, v in d.items())
    print(f'== {name}, level {level} bot, {len(files)} seeds')
    print('styles  :', row(win))
    print('pairings:', row(pairs))
    if lines:
        print('lines   :', row(lines))
    print('other   :', row(misc))
