"""S626 DECKFIX: puts a style's new cards (tools/fight2/new_<art>.json, one card a line as in docs/fight2/cards.json) into docs/fight2/cards.json.   python tools/fight2/add_cards.py kick"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(H, '..', '..', 'docs', 'fight2', 'cards.json')
art = sys.argv[1]; NEW = json.load(open(os.path.join(H, f'new_{art}.json'), encoding='utf8'))
t = open(P, encoding='utf8').read(); D = json.loads(t); A = next(a for a in D['arts'] if a['id'] == art); have = {c[0] for c in A['cards']}
last = '[' + json.dumps(A['cards'][-1][0], ensure_ascii=False) + ','
lines = t.split('\n'); i = next(k for k, l in enumerate(lines) if l.startswith(last))
rows = [json.dumps(c, ensure_ascii=False, separators=(',', ':')) for c in NEW if c[0] not in have]
if rows:
    tail = lines[i].endswith(','); body = lines[i].rstrip(',')
    if body.endswith(']]}') or not body.endswith(']') : raise SystemExit('the last card does not end its line: ' + body[-40:])
    lines[i] = body + ','; lines[i + 1:i + 1] = [r + ',' for r in rows[:-1]] + [rows[-1] + (',' if tail else '')]
    open(P, 'w', encoding='utf8', newline='\n').write('\n'.join(lines))
print(len(rows), 'added;', [(a['id'], len(a['cards'])) for a in json.load(open(P, encoding='utf8'))['arts']])
