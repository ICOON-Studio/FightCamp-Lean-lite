"""DECKREF1 (S606): the breakdown as ONE self-contained web page, for the owner to read in his browser (owner, after his office
app failed to open the workbook: "remove this shit program trio offic and use the normal office apps or replace them with your
own"). Same data as the workbook (build_workbook.py): Overview, Lessons, Ideas, Compare, then every game's tables.
Tabs, a search box, click a column head to sort. Writes docs/deckref/DECKREF1_breakdown.html. Run: python docs/deckref/build_viewer.py
"""
import html
import json
import os

from build_workbook import GAMES, HERE, PARTS, md_tables, read_csv


def tables():
    out = []
    have = [(s, n, short) for s, n, short in GAMES if os.path.isdir(os.path.join(HERE, s))]
    ov = [['Game'] + [p[1] for p in PARTS]]
    for s, n, short in have:
        ov.append([n] + [str(len(read_csv(os.path.join(HERE, s, p + '.csv'))) - 1) if os.path.exists(os.path.join(HERE, s, p + '.csv')) else '-'
                         for p, _ in PARTS])
    out.append(('Overview', None, ov))
    les = os.path.join(HERE, 'LESSONS.md')
    if os.path.exists(les):
        h, rows = md_tables(les)[0]
        out.append(('Lessons', None, [h] + rows))
    ideas, comp = [], []
    for s, n, short in have:
        rep = os.path.join(HERE, s, 'REPORT.md')
        if not os.path.exists(rep):
            continue
        for head, rows in md_tables(rep):
            hl = ' '.join(head).lower()
            if 'idea' in hl and ('risk' in hl or 'would' in hl):
                if not ideas:
                    ideas.append(['Game'] + head)
                ideas += [[n] + r for r in rows]
            elif 'mma duel' in hl or 'lack' in hl:
                if not comp:
                    comp.append(['Game', 'What', 'Their game', "Puncher's Chance", 'What we lack'])
                comp += [[n] + (r + [''] * 4)[:4] for r in rows]
    if ideas:
        out.append(('Ideas', None, ideas))
    if comp:
        out.append(('Compare', None, comp))
    for s, n, short in have:
        for p, label in PARTS:
            f = os.path.join(HERE, s, p + '.csv')
            if os.path.exists(f):
                out.append((label, n, read_csv(f)))
    # S606 DESIGNREV1: the designers' own Puncher's Chance, side by side (ops/research/DESIGNREV1_COMPARE.md)
    cmp_md = os.path.join(HERE, '..', '..', 'ops', 'research', 'DESIGNREV1_COMPARE.md')
    if os.path.exists(cmp_md):
        h, rows = md_tables(cmp_md)[0]
        out.append(('Designs compared', 'Designers (their own game)', [h] + rows))
        notes, sec = [['Section', 'Point']], ''
        for line in open(cmp_md, encoding='utf-8'):
            if line.startswith('## '):
                sec = line[3:].strip()
            elif sec and (line[:2].strip('0123456789.') == '' or line.startswith('- ')) and line.strip():
                notes.append([sec, line.strip().lstrip('-').lstrip('0123456789.').strip()])
        out.append(('Agree / split', 'Designers (their own game)', notes))
    return out


PAGE = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>DECKREF1 - five card fighting games broken down</title>
<style>
body{margin:0;font:14px/1.4 Segoe UI,Arial,sans-serif;background:#111722;color:#e6e9ee}
header{position:sticky;top:0;background:#1a2336;padding:10px 16px;z-index:2;border-bottom:1px solid #2c3b57}
h1{font-size:18px;margin:0 0 8px}
.games,.tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
button{background:#22304a;color:#c9d4e6;border:1px solid #2c3b57;padding:5px 10px;cursor:pointer;font:inherit}
button.on{background:#f2c230;color:#111;border-color:#f2c230;font-weight:600}
input{background:#0d1422;color:#e6e9ee;border:1px solid #2c3b57;padding:6px 10px;width:340px;font:inherit}
#count{color:#8b96a8;margin-left:10px}
main{padding:12px 16px}
table{border-collapse:collapse;width:100%}
th{position:sticky;top:118px;background:#22304a;text-align:left;padding:6px;cursor:pointer;white-space:nowrap;border:1px solid #2c3b57}
td{padding:5px 6px;border:1px solid #232f45;vertical-align:top;max-width:520px}
tr:nth-child(even) td{background:#151d2c}
td.n{text-align:right;white-space:nowrap}
mark{background:#f2c230;color:#111}
</style></head><body>
<header><h1>DECKREF1 - five card fighting games broken down for Puncher's Chance (read from the installed files; effects in our own words)</h1>
<div class="games" id="games"></div><div class="tabs" id="tabs"></div>
<input id="q" placeholder="search this tab..."><span id="count"></span></header>
<main><table id="t"></table></main>
<script>
const D = __DATA__;
const groups = [...new Set(D.map(t => t[1] || 'Summary'))];
let G = 'Summary', T = 0, sortCol = -1, asc = true;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function tabsOf(g) { return D.map((t, i) => [t, i]).filter(([t]) => (t[1] || 'Summary') === g); }
function drawNav() {
  $('games').innerHTML = groups.map(g => '<button class="' + (g === G ? 'on' : '') + '" data-g="' + esc(g) + '">' + esc(g) + '</button>').join('');
  $('tabs').innerHTML = tabsOf(G).map(([t, i]) => '<button class="' + (i === T ? 'on' : '') + '" data-t="' + i + '">' + esc(t[0]) + ' (' + (t[2].length - 1) + ')</button>').join('');
}
function drawTable() {
  const rows = D[T][2], head = rows[0], q = $('q').value.trim().toLowerCase();
  let body = rows.slice(1).filter(r => !q || r.join(' ').toLowerCase().includes(q));
  if (sortCol >= 0) body.sort((a, b) => { const x = a[sortCol] || '', y = b[sortCol] || '', nx = parseFloat(x), ny = parseFloat(y);
    const c = (!isNaN(nx) && !isNaN(ny)) ? nx - ny : x.localeCompare(y); return asc ? c : -c; });
  const hl = (s) => { s = esc(s || ''); if (!q) return s; const i = s.toLowerCase().indexOf(q); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + q.length) + '</mark>' + s.slice(i + q.length); };
  $('t').innerHTML = '<tr>' + head.map((h, i) => '<th data-c="' + i + '">' + esc(h) + (i === sortCol ? (asc ? ' &#9650;' : ' &#9660;') : '') + '</th>').join('') + '</tr>'
    + body.map(r => '<tr>' + head.map((_, i) => '<td' + (/^-?[\\d.]+$/.test(r[i] || '') ? ' class="n"' : '') + '>' + hl(r[i]) + '</td>').join('') + '</tr>').join('');
  $('count').textContent = body.length + ' of ' + (rows.length - 1) + ' rows';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button, th');
  if (!b) return;
  if (b.dataset.g) { G = b.dataset.g; T = tabsOf(G)[0][1]; sortCol = -1; }
  else if (b.dataset.t) { T = +b.dataset.t; sortCol = -1; }
  else if (b.dataset.c) { const c = +b.dataset.c; asc = sortCol === c ? !asc : true; sortCol = c; }
  drawNav(); drawTable();
});
$('q').addEventListener('input', drawTable);
drawNav(); drawTable();
</script></body></html>"""


def main():
    data = json.dumps(tables(), ensure_ascii=False).replace('</', '<\\/')
    out = os.path.join(HERE, 'DECKREF1_breakdown.html')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(PAGE.replace('__DATA__', data))
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
