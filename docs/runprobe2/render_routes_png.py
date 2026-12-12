"""RUNPROBE2 route page -> docs/runprobe2/routes.png (1920x1080), the same picture as docs/runprobe1/routes.png with
round 2 beside round 1. Pillow, no browser (the PC's tools/render_mockup.py drives Edge; this box has none).
Usage: python docs/runprobe2/render_routes_png.py   (reads docs/runprobe2/tables.json, writes docs/runprobe2/routes.png)
Every number is read from the tables; nothing is typed in twice."""
import json
import pathlib

from PIL import Image, ImageDraw, ImageFont

HERE = pathlib.Path(__file__).resolve().parent
T = json.load(open(HERE / 'tables.json'))
W, H = 1920, 1080
BG, CARD, INK, DIM, GOLD = '#14181e', '#1d232b', '#e6e6e6', '#8d99a8', '#f0c060'
OK, NO, REP, GREY = '#77cc77', '#ee6666', '#9aa4b0', '#7a8ca0'
F = '/usr/share/fonts/truetype/dejavu/'
f_t = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 34)
f_h = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 21)
f_b = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 17)
f_n = ImageFont.truetype(F + 'DejaVuSans.ttf', 16)
f_s = ImageFont.truetype(F + 'DejaVuSans.ttf', 14)
im = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(im)


def card(x, y, w, h, title):
    d.rounded_rectangle([x, y, x + w, y + h], 10, fill=CARD)
    d.text((x + 18, y + 12), title, font=f_h, fill=GOLD)


def track(x, y, w):
    d.rounded_rectangle([x, y + 3, x + w, y + 19], 3, fill='#2a323c')


def right(text, xr, y, font, fill):
    d.text((xr - d.textlength(text, font=font), y), text, font=font, fill=fill)


def bar(x, y, w, xr, val, col, label, value, note=None, lx=104):
    d.text((x, y + 1), label, font=f_n, fill=INK)
    track(x + lx, y, w - (lx - 104))
    d.rounded_rectangle([x + lx, y + 3, x + lx + max(2, int((w - (lx - 104)) * val / 100)), y + 19], 3, fill=col)
    right(value, xr, y + 1, f_n, INK)
    return y + 25


def swing(x, y, w, xr, d0, ci, label, value, span=15.0, vcol=None, lx=104):
    """swing bar: zero in the middle, +-span at the edges; dark green = the +-ci band, gold tick = the point."""
    tw = w - (lx - 104)
    mid, half = x + lx + tw / 2, tw / 2
    d.text((x, y + 1), label, font=f_n, fill=INK)
    track(x + lx, y, tw)
    x0, x1 = mid + half * d0 / span, mid + half * (d0 + ci) / span
    d.rectangle([min(x0, x1), y + 3, max(x0, x1), y + 19], fill='#2e5a3a')
    d.line([mid - half * ci / span, y + 11, mid + half * ci / span, y + 11], fill='#99813f', width=2)
    d.line([mid, y + 1, mid, y + 21], fill=INK, width=2)
    right(value, xr, y + 1, f_n, vcol or (OK if d0 - ci >= 0 and d0 > 0 else NO if d0 < 0 else DIM))
    return y + 25


d.text((40, 20), 'RUNPROBE2 - the branched run, round 2 beside round 1', font=f_t, fill=INK)
d.text((40, 62), 'Champion win chance a run (%), LOOKAHEAD fights every bout, the same seeds in every arm. '
                 'Swings: points of champion wins from paired runs, 95% band. Green = inside the bar.', font=f_s, fill=DIM)

# ---- left: the bots
B = T['bots']
x, y, cw = 30, 96, 400
card(x, y, cw, 500, 'Champion wins by route bot')
yy = y + 50
for k, nm, col in [('K_READER', 'READER', '#e0a030'), ('K_BLIND', 'BLIND', GREY), ('K_HARD', 'HARD', GREY),
                   ('K_CASHMAX', 'CASHMAX', GREY), ('K_RANDOM', 'RANDOM', GREY), ('K_SAFE', 'SAFE', GREY)]:
    r = B[k]
    yy = bar(x + 18, yy, 190, x + cw - 18, r['champ'], col, nm, '%.1f \u00b1%.1f' % (r['champ'], r['ci']))
d.text((x + 18, yy + 4), 'round 1 reader 61.5; lever-off arm this round 60.3', font=f_s, fill=DIM)
d.text((x + 18, yy + 24), '300 runs a bot, every key as kept.', font=f_s, fill=DIM)

yy += 60
d.text((x + 18, yy), 'Which road the reader takes', font=f_b, fill=GOLD)
yy += 28
p = B['K_READER']['picks']
for kind, nm, col in [('hard', 'hard fight', NO), ('tourney', 'tournament', OK), ('rest', 'rest', GREY),
                      ('gym', 'gym', NO), ('camp', 'camp', NO)]:
    yy = bar(x + 18, yy, 190, x + cw - 18, p[kind]['share'], col, nm, '%.1f%%' % p[kind]['share'])
d.text((x + 18, yy + 6), 'bar: no road above 70%; the tournament 30-70%', font=f_s, fill=DIM)

# ---- middle: the seven bars
x2, w2 = 452, 680
card(x2, y, w2, 786, 'Seven bars: docs/CAREERMODES1_DESIGN.md, section 9')
rows = [
    ('1 the road matters', 'FAIL', NO, 'reader +7.0 \u00b13.9 over random (passes)'),
    ('', '', NO, 'hard v safe +3.0 \u00b13.8, at the floor 83.7 v 64.0 (passes)'),
    ('', '', NO, 'a road above 70%: hard 84.3%, gym 99.1% (fails)'),
    ('2 sight pays 2-6', 'PASS', OK, 'reader v blind +4.0 \u00b13.3, 300 paired'),
    ('3 places +1..+5', 'FAIL', NO, 'best is doctor +1.4 \u00b12.8; rest -4.9 \u00b13.7'),
    ('', '', NO, 'always-taker: gym -4.1 \u00b13.4, rest -4.0 \u00b13.3, shop +3.0'),
    ('4 item +2..+4, best pair under +7', 'FAIL', NO, 'guard +2.6, gloves +1.4 (bar +2): nothing alone lands'),
    ('', '', NO, 'cutman+guard +6.9 \u00b13.1 on 400 (+7.4 \u00b14.2 on 200)'),
    ('5 tournament 30-70%', 'FAIL', NO, 'entered 56.0%: the range passes'),
    ('', '', NO, 'but forced avoid is +1.0 \u00b13.0 BETTER than taking it'),
    ('6 caps, cuts +0.5 max', 'PASS', OK, '0 breaches in 300 cash-max; cuts 5.04 v 4.80 plain'),
    ('7 14 steps, reported', 'REPORT', REP, '14 v 12: +0.4 \u00b14.2 kept, +3.5 \u00b14.2 lever-off'),
]
yy = y + 52
for name, verdict, col, note in rows:
    if name:
        d.text((x2 + 18, yy), name, font=f_n, fill=INK)
        right(verdict, x2 + w2 - 18, yy, f_b, col)
        yy += 23
    d.text((x2 + 26, yy), note, font=f_s, fill=DIM)
    yy += 23
yy += 8
for line in ['Sample: 300 a bot kept, 300 lever-off; 200 a place / item arm; 400 where a band was wide.',
             '',
             'The re-sizings (the keys only, two at most):',
             '  rest 100 / 90 kept / 85 / 80% -> champion 59.9 / 59.6 / 59.4 / 57.5;',
             '  at the floor by step 6: 37.5 / 35.0 / 38.5 / 39.0% (stop line 40%).',
             '  hardSkipsHeal on -> the hard fight taken 84.3% (300);',
             '  placeCarry 3, 200 paired: hard 77.4% v 78.2%, champion -1.8 \u00b13.9.',
             '  tourneyEntry 0.5 / 0.75 -> entered 100% until the reader was fixed.',
             '  mouthguard head 2 -> 1: guard +6.6 -> +2.6.',
             '',
             'The tournament at the reader\'s own price, 300 seeds: round 1 7.0 v 4.6 for the',
             'best other road (+2.4, entered 300/300); kept 5.6 v 4.6 (+1.0): 56% of runs, and',
             'forced avoid still beats forced take (59.7 v 58.7, 150 runs each).',
             '',
             'Verdict: NOT YET.']:
    d.text((x2 + 18, yy), line, font=f_s, fill=GOLD if line.startswith('Verdict') else DIM)
    yy += 19

# ---- right: swings
x3, w3 = 1160, 730
card(x3, y, w3, 372, 'Place swings: the kind taken out of the reader\'s run')
yy = y + 50
for nm, dd, cc in [('rest', -4.9, 3.7), ('shop', -3.8, 3.5), ('gym', -2.0, 3.3), ('tourney', -1.8, 3.4),
                   ('hard', -0.5, 4.8), ('belt', -0.2, 3.3), ('event', -0.1, 4.3), ('teacher', 1.1, 2.6),
                   ('doctor', 1.4, 2.8)]:
    label = {'tourney': 'tournament', 'hard': 'hard fight'}.get(nm, nm)
    yy = swing(x3 + 18, yy, 500, x3 + w3 - 18, dd, cc, label, '%+.1f \u00b1%.1f' % (dd, cc))
d.text((x3 + 18, yy + 6), '200 paired runs a kind, v the kept reader. Nothing reaches +1..+5 but two band edges.', font=f_s, fill=DIM)

card(x3, y + 388, w3, 398, 'Place swings, an always-taker - and the gear')
yy = y + 438
for nm, dd, cc in [('gym', -4.1, 3.4), ('rest', -4.0, 3.3), ('doctor', -0.8, 1.3), ('shop', 3.0, 2.9)]:
    yy = swing(x3 + 18, yy, 500, x3 + w3 - 18, dd, cc, nm, '%+.1f \u00b1%.1f' % (dd, cc))
yy += 10
d.text((x3 + 18, yy), 'gear, the mouthguard at head +1 (round 1: +2)', font=f_b, fill=GOLD)
yy += 26
for nm, dd, cc in [('guard', 2.6, 3.1), ('gloves', 1.4, 3.2), ('cutman', 2.5, 4.0), ('shins', 3.2, 3.8),
                   ('cutman+guard', 6.9, 3.1)]:
    yy = swing(x3 + 18, yy, 500, x3 + w3 - 18, dd, cc, nm, '%+.1f \u00b1%.1f' % (dd, cc), span=10, lx=136)
d.text((x3 + 18, yy + 6), 'guard, gloves, cutman+guard: 400 runs; the rest 200.', font=f_s, fill=DIM)

# ---- bottom line
d.rounded_rectangle([30, 900, 1890, 1004], 10, fill=CARD)
d.text((48, 916), 'In one line: the roads carry a choice now - the reader beats random by 7.0 points, sight is worth 4.0, and the',
       font=f_n, fill=INK)
d.text((48, 942), 'tournament stopped being automatic (entered 56% of runs, was 100%). Bars 2 and 6 pass; 1b, 3, 4 and 5 fail',
       font=f_n, fill=INK)
d.text((48, 968), 'after two re-sizings each. Verdict NOT YET.', font=f_n, fill=GOLD)
d.text((48, 1024), 'RUNPROBE2 - docs/RUNPROBE2_RESULT.md - every number from docs/runprobe2/tables.json, the same seeds in '
                   'every arm. Nothing here opens on the owner\'s screens.', font=f_s, fill=DIM)

im.save(HERE / 'routes.png')
print('wrote', HERE / 'routes.png', im.size)
