"""docs/fight2/index.html from cards.json (S617: the redesigned fight's full card list, for the owner to correct)."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
data = json.dumps(json.load(open(os.path.join(H, 'cards.json'), encoding='utf8')), ensure_ascii=False).replace('</', '<\\/')
page = open(os.path.join(H, 'page.tpl.html'), encoding='utf8').read().replace('/*DATA*/', data)
open(os.path.join(H, 'index.html'), 'w', encoding='utf8', newline='\n').write(page)
print(len(page))
# the engine and the test page read the same list: proto/mmaduel/fight2/engine/cards_text.mjs (S618)
D = json.load(open(os.path.join(H, 'cards.json'), encoding='utf8'))
T = {re.sub('[^a-z]+', '-', c[0].lower()).strip('-'): dict(name=c[0], art=a['id'], start=c[1], cost=c[2], type=c[3], where=c[4], feet=c[5], ground=c[6], goes=c[7], up=c[8], **(c[9] if len(c) > 9 else {})) for a in D['arts'] for c in a['cards']}
open(os.path.join(H, '..', '..', 'proto', 'mmaduel', 'fight2', 'engine', 'cards_text.mjs'), 'w', encoding='utf8', newline='\n').write(
    '// Generated from docs/fight2/cards.json by docs/fight2/make.py. Do not edit here.\nexport const TEXT = ' + json.dumps(T, ensure_ascii=False, indent=0)
    + ';\nexport const PERKS = ' + json.dumps(D['perks'], ensure_ascii=False) + ';\nexport const ATTRS = ' + json.dumps(D['attributes'], ensure_ascii=False) + ';\n')
