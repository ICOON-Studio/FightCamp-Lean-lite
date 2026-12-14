"""S626 DECKFIX: puts the Boxer's 18 new cards (docs/fight2/CARDS_DECKFIX_BOXER.md) into docs/fight2/cards.json, one card a line."""
import json, os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'fight2', 'cards.json')
A, B, D, W = 'Attack', 'Boost', 'Answer', 'Power'
NEW = [
 ["Double Jab", 0, 2, A, "mid, close", "1 to the head, twice. Each one counts for Rhythm.", "-", "Lead Hook, Finishing Hook", "The second does 2.", "COMBO"],
 ["Body Jab", 0, 1, A, "mid", "1 to the body. Your next punch to the head this turn does 2 more.", "-", "Cross, Overhand", "Your next punch to the head does 3 more.", "BODY"],
 ["Check Hook", 0, 2, A, "mid, close", "2 to the head, and you slide one step out.", "-", "Overhand, Counter Right", "Does 3.", "COUNTER"],
 ["Shovel Hook", 0, 2, A, "close", "2 to the body. Free on a Winded man.", "-", "Body Hook, Roll and Hook", "Does 3.", "BODY"],
 ["Cross to the Body", 0, 2, A, "mid", "2 to the body. His next attack costs 1 more.", "-", "Feint High", "Does 3.", "BODY"],
 ["Corkscrew Uppercut", 0, 2, A, "mid, close", "2 to the head, up the middle. Cover up and High Guard do not stop any of it.", "-", "The answer to a man who covers up", "Does 3.", "COMBO"],
 ["Finishing Hook", 0, 4, A, "close", "3 to the head, +1 for every hit that landed this turn. Once a round.", "-", "Double Jab, Jab, One-Two", "Starts at 4.", "COMBO"],
 ["Find the Rhythm", 0, 1, B, "-", "Rhythm +2, draw a card.", "-", "Lead Hook", "Rhythm +3.", "COMBO"],
 ["Feint High", 0, 0, B, "-", "Your next punch to the body this turn cannot be answered.", "-", "Liver Shot, Cross to the Body", "Your next two.", "BODY"],
 ["Cut the Ring", 0, 1, B, "-", "Go to close range. He cannot step out on his next turn. Draw a card.", "-", "Liver Shot, Uppercut", "Draw 2.", "BODY"],
 ["Draw Him In", 0, 0, B, "-", "Your next answer this round is free, and if it is a counter it does 1 more.", "-", "Counter Right, Pull Counter", "It does 2 more.", "COUNTER"],
 ["Catch and Jab", 0, 1, D, "-", "Stops a straight punch to the head. He takes 1, and your next turn starts with Rhythm 2.", "-", "Lead Hook", "Rhythm 3.", "COMBO"],
 ["Pull Counter", 0, 2, D, "-", "Stops a punch or a kick to the head, every time. He takes 3, and you are at mid range.", "-", "Overhand, Cross", "He takes 4.", "COUNTER"],
 ["Roll and Hook", 0, 1, D, "-", "Stops a hook, an uppercut, an overhand or an elbow to the head. He takes 2 to the body and is Winded (1).", "-", "Shovel Hook, Liver Shot", "He takes 3.", "BODY"],
 ["Elbows In", 0, 1, D, "-", "Takes 3 off a hit to the body, and he loses 1 breath.", "Takes 3 off a hit to the body, and he loses 1 breath.", "The answer to body shots", "Takes 4 off.", "BODY"],
 ["Pivot Out", 0, 1, D, "-", "Stops a takedown or a tie-up. You end at mid range, and your next punch does 1 more.", "-", "The answer to a wrestler", "It does 2 more.", "COUNTER"],
 ["Body Investment", 0, 2, W, "-", "For the whole bout: your punches to the body do 1 more, and the bell does not clear Winded on him.", "The same.", "Body Hook, Liver Shot, Shovel Hook", "Costs 1.", "BODY"],
 ["Philly Shell", 0, 1, W, "-", "For the whole bout: your first answer in each of his turns is free.", "The same.", "Every answer you hold", "Costs 0.", "COUNTER"],
]
t = open(P, encoding='utf8').read()
have = {c[0] for a in json.loads(t)['arts'] for c in a['cards']}
lines = t.split('\n'); i = next(k for k, l in enumerate(lines) if l.startswith('["Counter Right"'))
rows = [json.dumps(c[:9] + [{"new": 1, "build": c[9]}], ensure_ascii=False, separators=(',', ':')) for c in NEW if c[0] not in have]
if rows:
    if not lines[i].endswith(','): lines[i] += ','; rows[-1] += ''
    tail = lines[i + 1].startswith('[')
    lines[i + 1:i + 1] = [r + ',' for r in rows[:-1]] + [rows[-1] + (',' if tail else '')]
    open(P, 'w', encoding='utf8', newline='\n').write('\n'.join(lines))
print(len(rows), 'added;', [(a['id'], len(a['cards'])) for a in json.load(open(P, encoding='utf8'))['arts']])
