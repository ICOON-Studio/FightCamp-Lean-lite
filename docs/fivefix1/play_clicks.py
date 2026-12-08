"""FIVEFIX1 item 1: clicks a turn on the page itself (headless Edge, 1920x1080, HINT off), the same head as TOURNEY1 (docs/tourney1/tb.js:
the page's own numbers decide), every action a real page click. Before = docs/tourney1/play_tourney.py on main (click him -> pick the card
-> GO, the drop stop); after = this file on the hand panel (one click a card, a target chip when the card has more than one, GO).
python docs/fivefix1/play_clicks.py <out_dir> <base_url> [--bouts 1,2,3,4] [--rules v16]"""
import sys, json, os
from playwright.sync_api import sync_playwright
args = sys.argv[1:]; OUT = args[0]; BASE = args[1]
opt = lambda k, d=None: args[args.index('--' + k) + 1] if '--' + k in args else d
DIR = BASE.rsplit('/', 1)[0] + '/'
TB = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tourney1', 'tb.js'), encoding='utf8').read()
os.makedirs(OUT, exist_ok=True)
BRACKET = [('boxer', 'wrestler'), ('kickboxer', 'bjj'), ('wrestler', 'kickboxer'), ('bjj', 'boxer')]
# the card TB picks, as its index in the page's own planOptions after the strip so far (the hand panel's data-act="add:<i>")
PICK = """(async () => { const O = await import(%r + 'options.mjs'); const nx = TB.next(); if (!nx) return null; const U = MMA.U, q = U.q;
  const opts = O.planOptions(q.st, q.pi, U.draft), list = O.targetOpts(opts, nx.t, false), o = list[nx.i]; return { i: opts.indexOf(o), name: nx.name }; })()""" % DIR
errs, rows = [], []
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_bouts', '5'); localStorage.setItem('pc_diff', 'fighter'); } catch (e) {}")
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    which = [int(x) for x in opt('bouts', '1,2,3,4').split(',')]
    for n, (you, him) in enumerate(BRACKET, 1):
        if n not in which: continue
        seed = 'TOURNEY1_FIVEFIX1_%d' % n
        pg.goto(BASE + '?you=%s&him=%s&seed=%s&go=1&fast=1&rules=%s' % (you, him, seed, opt('rules', 'v16')))
        pg.wait_for_function('window.MMA && MMA.U', timeout=60000); pg.evaluate(TB, DIR)
        mine, his, his_acts, drops, steps = [], [], set(), 0, 0
        while steps < 800:
            steps += 1
            pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
            if pg.evaluate('!!MMA.U.duel.over && !MMA.U.q'): break
            t = pg.evaluate('MMA.U.q.t')
            if t == 'commit':
                c = 0
                for _ in range(4):
                    nx = pg.evaluate(PICK)
                    if not nx or nx['i'] < 0: break
                    pg.click('#left [data-act="add:%d"]' % nx['i']); c += 1
                pg.click('[data-act=go]'); c += 1; mine.append(c)
            elif t in ('read', 'react'):
                his_acts.add(pg.evaluate('MMA.U.duel.st.actNo')); a = pg.evaluate('TB.his()')
                if a.startswith('read:'): pg.click('.slot.q.click[data-act="%s"], [data-act="%s"]' % (a, a))
                elif a == 'goon': pg.click('[data-act=goon]' if pg.query_selector('[data-act=goon]') else '[data-act=take]')
                elif a == 'take': pg.click('[data-act=take]')
                else: pg.click('#left .orow[data-act="%s"]' % a)
                his.append(1)
            else: drops += 1; break
        over = pg.evaluate('MMA.U.duel.st.over || null')
        r = {'n': n, 'you': you, 'him': him, 'result': 'WON' if over and over.get('winner') == 0 else 'LOST', 'method': over and over.get('method'),
             'my_turns': len(mine), 'clicks_turn': round(sum(mine) / max(1, len(mine)), 2), 'his_turn_clicks': round(sum(his) / max(1, len(his_acts)), 2), 'drop_stops': drops,
             'why': pg.inner_text('#end .ewhy') if pg.query_selector('#end .ewhy') else ''}
        rows.append(r); print(json.dumps(r), flush=True)
        pg.screenshot(path=os.path.join(OUT, 'clicks_end_%d.png' % n))
    b.close()
tot = sum(r['clicks_turn'] * r['my_turns'] for r in rows) / max(1, sum(r['my_turns'] for r in rows))
print('CLICKS A TURN (page, after): %.2f over %d turns; his turn %.2f; drop stops %d; page errors %d' % (tot, sum(r['my_turns'] for r in rows), sum(r['his_turn_clicks'] for r in rows) / max(1, len(rows)), sum(r['drop_stops'] for r in rows), len(errs)))
for e in errs[:5]: print('ERR', e)
