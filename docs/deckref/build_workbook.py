"""DECKREF1 (S606): build the owner's Excel breakdown of the reference deckbuilders from the workers' CSVs and reports.

Owner S606: "break down breachway and slay the spaire 2 and kungfu cqard ... and mmc ... make an excel or something listing the
breakdown of their mechanic/synergies for each game". Reads docs/deckref/<slug>/{cards,mechanics,synergies,progression,enemies}.csv
and REPORT.md (the "10 ideas" and "side by side with Puncher's Chance" tables), plus docs/deckref/LESSONS.md (Claude's synthesis), and
writes docs/deckref/DECKREF1_breakdown.xlsx. Run: python docs/deckref/build_workbook.py
"""
import csv
import os
import re

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

HERE = os.path.dirname(os.path.abspath(__file__))
GAMES = [('sts2', 'Slay the Spire 2', 'StS2'), ('breachway', 'Breachway', 'Breachway'),
         ('mmc', 'Mixed Martial Cards', 'MMC'), ('kungfucard', 'Kungfu Card', 'Kungfu'), ('mmaarena', 'MMA Arena', 'Arena'), ('lonestar', 'Lonestar', 'Lonestar')]
PARTS = [('cards', 'Cards'), ('mechanics', 'Mechanics'), ('synergies', 'Synergies'), ('progression', 'Progression'),
         ('enemies', 'Enemies'), ('combos', 'Combos'), ('synergy_graph', 'Synergy graph')]
HEAD = PatternFill('solid', fgColor='1F2A3C')
HFONT = Font(bold=True, color='FFFFFF')
WIDE = re.compile(r'effect|what|why|reason|engine|payoff|glue|counter|example|note|idea|risk|would|intent|numbers|desc|detail|how')


def read_csv(path):
    with open(path, encoding='utf-8-sig', newline='') as f:
        return list(csv.reader(f))


def md_tables(path):
    """Every markdown table in a file: a list of (header, rows)."""
    out, cur = [], None
    for line in open(path, encoding='utf-8'):
        s = line.strip()
        if s.startswith('|') and s.endswith('|'):
            cells = [c.strip().replace('**', '') for c in s.strip('|').split('|')]
            if cur is None:
                cur = [cells, []]
            elif all(re.fullmatch(r':?-{2,}:?', c) for c in cells if c):
                continue
            else:
                cur[1].append(cells)
        elif cur is not None:
            out.append(tuple(cur)); cur = None
    if cur is not None:
        out.append(tuple(cur))
    return out


def sheet(wb, title, rows, widths=None):
    ws = wb.create_sheet(title[:31])
    for r in rows:
        ws.append(r)
    if not rows:
        return ws
    for c in ws[1]:
        c.fill, c.font = HEAD, HFONT
        c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'B2'
    ws.auto_filter.ref = ws.dimensions
    for i, h in enumerate(rows[0], 1):
        w = (widths or {}).get(i) or (60 if WIDE.search(str(h).lower()) else min(28, max(10, len(str(h)) + 4)))
        ws.column_dimensions[get_column_letter(i)].width = w
        if w >= 40:
            for row in ws.iter_rows(min_row=2, min_col=i, max_col=i):
                row[0].alignment = Alignment(wrap_text=True, vertical='top')
    return ws


def main():
    wb = Workbook()
    ov = wb.active
    ov.title = 'Overview'
    have = [(s, n, short) for s, n, short in GAMES if os.path.isdir(os.path.join(HERE, s))]
    ov.append(["DECKREF1 - six card fighting games / deckbuilders broken down for Puncher's Chance (S606). Read-only from the installed files; "
               'card names and numbers are facts, every effect is in our own words.'])
    ov.append([])
    ov.append(['Game'] + [p[1] for p in PARTS] + ['Report'])
    for s, n, short in have:
        cnt = []
        for p, _ in PARTS:
            f = os.path.join(HERE, s, p + '.csv')
            cnt.append(len(read_csv(f)) - 1 if os.path.exists(f) else '-')
        ov.append([n] + cnt + ['docs/deckref/%s/REPORT.md' % s])
    ov.append([])
    ov.append(["Tabs: one per game and part (e.g. 'StS2 Cards'); 'Ideas' = every game's 10 ideas for Puncher's Chance; 'Compare' = each "
               "game side by side with Puncher's Chance; 'Lessons' = how to make a card deckbuilder, from all six."])
    ov.column_dimensions['A'].width = 24
    for c in ov[3]:
        c.fill, c.font = HEAD, HFONT
    ov['A1'].font = Font(bold=True, size=13)

    lessons = os.path.join(HERE, 'LESSONS.md')
    if os.path.exists(lessons):
        for head, rows in md_tables(lessons):
            sheet(wb, 'Lessons', [head] + rows)
            break

    ideas, comp = [], []
    for s, n, short in have:
        rep = os.path.join(HERE, s, 'REPORT.md')
        if not os.path.exists(rep):
            continue
        for head, rows in md_tables(rep):
            h = ' '.join(head).lower()
            if 'idea' in h and ('risk' in h or 'would' in h):
                if not ideas:
                    ideas.append(['Game'] + head)
                ideas += [[n] + r for r in rows]
            elif 'mma duel' in h or 'we lack' in h or 'lack' in h:
                comp.append([n.upper()])
                comp.append(['What'] + head[1:])
                comp += [r for r in rows]
                comp.append([])
    if ideas:
        sheet(wb, 'Ideas', ideas)
    if comp:
        ws = sheet(wb, 'Compare', comp, {1: 26, 2: 55, 3: 55, 4: 55})
        for row in ws.iter_rows():
            for c in row:
                c.alignment = Alignment(wrap_text=True, vertical='top')
            if row[0].value == 'What' or row[0].value in [g[1].upper() for g in GAMES]:
                for c in row:
                    c.font = Font(bold=True)

    for s, n, short in have:
        for p, label in PARTS:
            f = os.path.join(HERE, s, p + '.csv')
            if os.path.exists(f):
                sheet(wb, short + ' ' + label, read_csv(f))

    out = os.path.join(HERE, 'DECKREF1_breakdown.xlsx')
    wb.save(out)
    print('wrote', out, 'sheets:', len(wb.sheetnames), wb.sheetnames)


if __name__ == '__main__':
    main()
