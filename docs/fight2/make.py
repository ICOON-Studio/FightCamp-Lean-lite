"""docs/fight2/index.html from cards.json (S617: the redesigned fight's full card list, for the owner to correct)."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
data = json.dumps(json.load(open(os.path.join(H, 'cards.json'), encoding='utf8')), ensure_ascii=False).replace('</', '<\\/')
page = open(os.path.join(H, 'page.tpl.html'), encoding='utf8').read().replace('/*DATA*/', data)
open(os.path.join(H, 'index.html'), 'w', encoding='utf8', newline='\n').write(page)
print(len(page))
