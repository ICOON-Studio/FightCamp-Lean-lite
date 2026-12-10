"""ALLCARDS1 (S612, owner: "can you make an excel with all our cards with their description and same for the other games we
have researched"). One workbook and the same data as one web page (no Excel / LibreOffice on his PC, memory S606):

  docs/allcards/ALL_CARDS.xlsx   README, All cards (every game, one filterable list), Our cards, then one tab per game
  docs/allcards/ALL_CARDS.html   the same tabs in the browser: search box, click a column head to sort

OUR cards: proto/mmaduel/engine/content_v19.json (LIVE 1.9), worded by the fight page's own words (web/words.mjs `does`),
dumped by `node docs/allcards/dump_ours.mjs > docs/allcards/ours.json`. THEIR cards: docs/deckref/<game>/cards.csv (DECKREF1,
S606-S609: read-only from his installed games, every effect re-told in our own words - nothing of theirs copied).
Run: node docs/allcards/dump_ours.mjs > docs/allcards/ours.json && python docs/allcards/build_all_cards.py
"""
import csv
import html
import json
import os

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(HERE, '..', 'deckref')
GAMES = [('sts2', 'Slay the Spire 2'), ('breachway', 'Breachway'), ('mmc', 'Mixed Martial Cards'), ('kungfucard', 'Kungfu Card'),
         ('mmaarena', 'MMA Arena'), ('lonestar', 'Lonestar')]
OURS = "Puncher's Chance"
FONT = 'Arial'
HEAD = PatternFill('solid', fgColor='1F2A3C')
WIDE = {'What it does': 70, 'Description': 70, 'Answers (what it stops)': 34, 'Numbers': 30, 'Upgraded': 34, 'Keywords': 24,
        'Archetypes': 26, 'How you get it': 30, 'Used from': 30, 'In whose deck': 34, 'Name': 26, 'Class / owner': 22, 'Type': 20,
        'Cost': 18, 'Game': 20, 'Notes': 90, 'What': 46}
POS = {'STANDING': 'standing', 'CLINCH': 'clinch', 'OPEN_GUARD': 'open guard', 'CLOSED_GUARD': 'closed guard', 'HALF_GUARD': 'half guard',
       'SIDE_CONTROL': 'side control', 'MOUNT': 'mount', 'BACK_CONTROL': 'back control', 'KNOCKDOWN': 'knockdown'}
FAM = {'HIGH_PUNCH': 'head punch', 'BODY_PUNCH': 'body punch', 'HIGH_KICK': 'head kick', 'BODY_KICK': 'body kick', 'LOW_KICK': 'leg kick',
       'TAKEDOWN': 'takedown', 'CLINCH_ENTRY': 'clinch', 'PUSH': 'push', 'GROUND_STRIKE': 'ground punch', 'POSITION_ADVANCE': 'pass',
       'ARM_SUB': 'arm lock', 'NECK_SUB': 'choke', 'LEG_SUB': 'leg lock', 'FEINT': 'feint'}
REACT = {'BLOCK': 'blocks', 'DODGE': 'slips', 'EVADE': 'slips', 'CHECK': 'checks', 'COUNTER': 'counters', 'DEFEND': 'defends', 'ESCAPE': 'escapes'}


def used_from(c):
    """where a card can be played, in plain words (top / bottom kept only when it matters)"""
    src = c.get('source_positions', [])
    if len(src) >= 14:
        return 'anywhere'
    out = []
    for p in src:
        base = p.replace('_TOP', '').replace('_BOTTOM', '')
        side = ' (on top)' if p.endswith('_TOP') else ' (on the bottom)' if p.endswith('_BOTTOM') else ''
        both = (base + '_TOP') in src and (base + '_BOTTOM') in src
        word = POS.get(base, base.lower()) + ('' if both else side)
        if word not in out:
            out.append(word)
    return ', '.join(out)


def our_text(c):
    if c.get('does'):
        return c['does']
    r = c.get('reaction')
    if r:   # an answer card: what it stops at full strength, and what only weakly
        full = [FAM.get(f, f.lower()) for f, m in r.get('answers', {}).items() if m == 0]
        weak = ['%s (%d)' % (FAM.get(f, f.lower()), m) for f, m in r.get('answers', {}).items() if m != 0]
        s = 'answer: %s a %s' % (REACT.get(r.get('kind', ''), 'stops'), ', '.join(full) if full else 'strike')
        if weak:
            s += '; weaker against ' + ', '.join(weak)
        return s
    return ''


def ours():
    d = json.load(open(os.path.join(HERE, 'ours.json'), encoding='utf-8'))
    head = ['Name', 'Type', 'Family', 'Rarity', 'Action points', 'Breath', 'Momentum', 'Cooldown (turns)', 'Damage', 'To hit', 'Hits',
            'Range', 'Used from', 'What it does', 'Answers (what it stops)', 'Limit', 'In whose deck', 'Card id']
    rows = []
    for c in d['cards']:
        limit = 'once a fight' if c.get('once_fight') else 'once a round' if c.get('once_round') else 'once a turn' if c.get('once_act') else ''
        rows.append([c['name'], c['kind'].replace('_', ' ').title(), c['family'].replace('_', ' ').title(), c['rarity'].title(),
                     c['cost_ap'], c['cost_stamina'], c['cost_momentum'], c['cd'], c['dmg'], c['hit_bonus'],
                     ', '.join(z.lower() for z in c.get('zones', [])), ', '.join(x.lower() for x in c.get('legal_ranges', [])) or 'any',
                     used_from(c), our_text(c), c.get('stops', ''), limit, ', '.join(c.get('in_decks', [])) or 'not in a starting deck', c['id']])
    return d, head, rows


def theirs(slug):
    """one game's cards on the common columns"""
    rows = []
    with open(os.path.join(REF, slug, 'cards.csv'), encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            g = lambda *ks: next((r[k].strip() for k in ks if r.get(k, '').strip()), '')
            owner = g('owner')
            for extra in (g('discipline'), g('family')):
                if extra and extra.lower() not in owner.lower():
                    owner = (owner + ' / ' + extra) if owner else extra
            if r.get('side', '').strip() and r['side'].strip() != 'player':
                owner = (owner + ' (%s card)' % r['side'].strip()).strip()
            cost = g('cost')
            if g('cost_type') and cost not in ('', 'none'):
                cost += ' ' + g('cost_type')
            elif g('cost_type'):
                cost = g('cost_type')
            if g('cooldown_turns'):
                cost += '; cooldown %s' % g('cooldown_turns')
            up = g('upgraded_effect', 'upgraded_numbers')
            if g('upgraded_cost') and g('upgraded_cost') != g('cost'):
                up = ('cost %s; ' % g('upgraded_cost')) + up
            where = '; '.join(x for x in (g('position'), g('target')) if x)
            rows.append([g('name') or g('id'), owner, g('type'), g('rarity'), cost, g('effect'), g('numbers'), up, g('keywords'),
                         g('archetypes', 'archetype_tags'), g('how_obtained', 'how_you_get'), where, g('id')])
    head = ['Name', 'Class / owner', 'Type', 'Rarity', 'Cost', 'Description', 'Numbers', 'Upgraded', 'Keywords', 'Archetypes',
            'How you get it', 'Position / target', 'Card id']
    return head, rows


def sheet(wb, title, head, rows):
    ws = wb.create_sheet(title)
    ws.append(head)
    for r in rows:
        ws.append(r)
    for i, h in enumerate(head, 1):
        c = ws.cell(row=1, column=i)
        c.font = Font(name=FONT, bold=True, color='FFFFFF')
        c.fill = HEAD
        c.alignment = Alignment(vertical='center', wrap_text=True)
        ws.column_dimensions[get_column_letter(i)].width = WIDE.get(h, 14)
    wrap = [i for i, h in enumerate(head, 1) if WIDE.get(h, 0) >= 30]
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.font = Font(name=FONT, size=10)
            c.alignment = Alignment(vertical='top', wrap_text=c.column in wrap)
    ws.freeze_panes = 'B2'
    ws.auto_filter.ref = 'A1:%s%d' % (get_column_letter(len(head)), len(rows) + 1)
    ws.row_dimensions[1].height = 30
    return ws


def main():
    d, ohead, orows = ours()
    tabs = [('Our cards', ohead, orows)]
    all_rows = [[OURS, r[0], r[16], r[1], r[3], '%s AP, %s breath%s' % (r[4], r[5], (', %s momentum' % r[6]) if r[6] else ''), r[13]] for r in orows]
    for slug, name in GAMES:
        if not os.path.exists(os.path.join(REF, slug, 'cards.csv')):
            continue
        head, rows = theirs(slug)
        tabs.append((name, head, rows))
        all_rows += [[name, r[0], r[1], r[2], r[3], r[4], r[5]] for r in rows]
    all_head = ['Game', 'Name', 'Class / owner', 'Type', 'Rarity', 'Cost', 'Description']

    wb = Workbook()
    ws = wb.active
    ws.title = 'README'
    ws['A1'] = "All cards: Puncher's Chance and the six deckbuilders we studied"
    ws['A1'].font = Font(name=FONT, bold=True, size=14)
    ws.append([])
    ws.append(['Tab', 'Cards', 'What'])
    what = {'Our cards': "Puncher's Chance, LIVE rules %s: every card with its costs and the words the fight page shows for it" % d['rules_version']}
    for name, _, _ in tabs:
        q = "'%s'" % name.replace("'", "''")
        ws.append([name, '=COUNTA(%s!A:A)-1' % q, what.get(name, 'Every card read from the installed game, re-told in our own words (DECKREF1)')])
    last = ws.max_row
    ws.append(['All cards', '=SUM(B4:B%d)' % last, 'Every card of every tab in ONE list: filter the Game column, or search a word in Description'])
    notes = ['',
             'How to read it',
             'Filter arrows sit on every header row. In the web page version (ALL_CARDS.html) type in the search box and click a column head to sort.',
             "Our cards: Action points / Breath / Momentum are what a card costs; To hit and Damage are its own bonuses; Used from = where you must be to play it.",
             "Other games: Description is the card's effect in our own words; Numbers and Upgraded give the values behind it where the game's files had them.",
             'Breachway lists enemy cards too (marked in Class / owner). Kungfu Card and Breachway counts include variants of the same card.',
             'Sources: our cards from proto/mmaduel/engine/content_v19.json; the others from docs/deckref/<game>/cards.csv (read-only study of the installed games, 7-9 Dec 2026).',
             'Rebuilt by docs/allcards/build_all_cards.py (10 Dec 2026). The card counts above are formulas: they follow the tabs.']
    for n in notes:
        ws.append([n])
    for row in ws.iter_rows(min_row=3):
        for c in row:
            c.font = Font(name=FONT, size=10, bold=(c.row == 3 or c.value == 'How to read it'))
    for i in range(1, 4):
        ws.cell(row=3, column=i).fill = HEAD
        ws.cell(row=3, column=i).font = Font(name=FONT, bold=True, color='FFFFFF')
    ws.column_dimensions['A'].width = 24
    ws.column_dimensions['B'].width = 10
    ws.column_dimensions['C'].width = 110
    sheet(wb, 'All cards', all_head, all_rows)
    for name, head, rows in tabs:
        sheet(wb, name, head, rows)
    out = os.path.join(HERE, 'ALL_CARDS.xlsx')
    wb.save(out)

    # the same tabs as one web page
    data = [{'name': 'All cards', 'head': all_head, 'rows': all_rows}] + [{'name': n, 'head': h, 'rows': r} for n, h, r in tabs]
    counts = ''.join('<tr><td>%s</td><td>%d</td></tr>' % (html.escape(t['name']), len(t['rows'])) for t in data[1:])
    page = PAGE.replace('__COUNTS__', counts).replace('__TOTAL__', str(len(all_rows))).replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('</', '<\\/'))
    with open(os.path.join(HERE, 'ALL_CARDS.html'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('ALLCARDS %s: %d cards (%s)' % (out, len(all_rows), ', '.join('%s %d' % (n, len(r)) for n, _, r in tabs)))


PAGE = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>All cards</title>
<style>
body{margin:0;font:14px Arial,Helvetica,sans-serif;background:#12151c;color:#e6e9ef}
header{position:sticky;top:0;background:#1a1f2b;padding:10px 16px;border-bottom:1px solid #2c3445;z-index:2}
h1{font-size:18px;margin:0 0 8px}
#tabs button{font:13px Arial;margin:0 6px 6px 0;padding:6px 10px;border:1px solid #39435a;background:#222a3a;color:#e6e9ef;cursor:pointer}
#tabs button.on{background:#f0b23c;color:#12151c;border-color:#f0b23c;font-weight:bold}
#q{font:14px Arial;padding:6px 8px;width:340px;background:#0f1218;color:#e6e9ef;border:1px solid #39435a}
#n{margin-left:12px;color:#9aa5bb}
table{border-collapse:collapse;width:100%}
th{position:sticky;top:0;background:#1f2a3c;text-align:left;padding:6px 8px;cursor:pointer;white-space:nowrap;border-bottom:2px solid #39435a}
td{padding:5px 8px;border-bottom:1px solid #232a38;vertical-align:top}
tr:hover td{background:#1a2030}
#wrap{padding:0 16px 40px}
#sum{margin:12px 16px;color:#9aa5bb}#sum table{width:auto}#sum td{padding:2px 14px 2px 0;border:0}
</style></head><body>
<header><h1>All cards: Puncher's Chance and the six deckbuilders we studied (__TOTAL__ cards)</h1>
<div id="tabs"></div><input id="q" placeholder="search any word (name, effect, keyword)"><span id="n"></span></header>
<div id="sum"><table>__COUNTS__</table></div>
<div id="wrap"><table id="t"></table></div>
<script>
const DATA = __DATA__;
let cur = 0, sortCol = -1, sortDir = 1, MAX = 600;
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
function draw() {
  const T = DATA[cur], q = document.getElementById('q').value.toLowerCase().trim();
  let rows = T.rows;
  if (q) rows = rows.filter((r) => r.some((v) => String(v).toLowerCase().includes(q)));
  if (sortCol >= 0) rows = rows.slice().sort((a, b) => {
    const x = a[sortCol], y = b[sortCol], nx = parseFloat(x), ny = parseFloat(y);
    return (isNaN(nx) || isNaN(ny) ? String(x).localeCompare(String(y)) : nx - ny) * sortDir; });
  document.getElementById('n').textContent = rows.length + ' cards' + (rows.length > MAX ? ' (first ' + MAX + ' shown: search to narrow)' : '');
  document.getElementById('t').innerHTML = '<tr>' + T.head.map((h, i) => '<th data-i="' + i + '">' + esc(h) + (i === sortCol ? (sortDir > 0 ? ' \\u25B2' : ' \\u25BC') : '') + '</th>').join('') + '</tr>' +
    rows.slice(0, MAX).map((r) => '<tr>' + r.map((v) => '<td>' + esc(v) + '</td>').join('') + '</tr>').join('');
  document.querySelectorAll('#tabs button').forEach((b, i) => b.classList.toggle('on', i === cur));
}
document.getElementById('tabs').innerHTML = DATA.map((t, i) => '<button data-i="' + i + '">' + esc(t.name) + ' (' + t.rows.length + ')</button>').join('');
document.getElementById('tabs').onclick = (e) => { if (e.target.dataset.i) { cur = +e.target.dataset.i; sortCol = -1; draw(); } };
document.getElementById('t').onclick = (e) => { const i = e.target.dataset.i; if (i !== undefined) { sortDir = (sortCol === +i) ? -sortDir : 1; sortCol = +i; draw(); } };
document.getElementById('q').oninput = draw;
draw();
</script></body></html>
"""

if __name__ == '__main__':
    main()
