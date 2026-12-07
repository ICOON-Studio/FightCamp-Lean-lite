"""MMAWEB1 click-through playtest: N whole bouts in headless Edge through the page's own buttons (no hooks): click his
head / body / legs or a row of the hint list, swap a card now and then, GO; on his turn sometimes Read a ?, answer or take
it; drop a card when asked; at the end pick new fighters. Fails on any page error or a bout that does not finish.
python proto/mmaduel/web/playtest.py [bouts=20] [base_url]"""
import sys, json, random, time, os
from playwright.sync_api import sync_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 20
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
rnd = random.Random(606)
SHORT = ['boxer', 'kickboxer', 'wrestler', 'bjj']
res, errs = [], []
CUT = """(() => { let n = 0; for (const r of document.querySelectorAll('.panel .orow, .panel .hrow')) { const p = r.closest('.panel').getBoundingClientRect(), b = r.getBoundingClientRect();
  if (b.bottom > p.bottom - 2) n++; for (const btn of r.closest('.panel').querySelectorAll('.pbtns .btn')) { const c = btn.getBoundingClientRect(); if (c.top < b.bottom && c.bottom > b.top && c.left < b.right && c.right > b.left) n++; } } return n; })()"""
def idle(pg):
    pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=60000)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'favicon' not in m.text and errs.append(m.text))
    for i in range(N):
        you, him = SHORT[i % 4], SHORT[(i + 1 + i // 4 % 3) % 4]
        t0 = time.time()
        pg.goto(BASE + '?you=%s&him=%s&seed=%d&go=1&fast=1' % (you, him, 5000 + i))
        clicks = {'tgt': 0, 'alt': 0, 'go': 0, 'read': 0, 'ans': 0, 'take': 0, 'goon': 0, 'drop': 0}
        steps = 0
        while steps < 400:
            steps += 1
            idle(pg)
            if pg.evaluate('!!MMA.U.duel.over && !MMA.U.q'): break
            t = pg.evaluate('MMA.U.q.t')
            cut = pg.evaluate(CUT)
            if cut:
                errs.append('cut/covered rows %d at bout %d %s' % (cut, i, t))
                if not os.path.exists('playtest_cut.png'): pg.screenshot(path='playtest_cut.png')
            if t == 'commit':
                for _ in range(rnd.randint(0, 3)):
                    rows = pg.query_selector_all('#left .hrow:not(.off)')
                    zones = ['head', 'body', 'legs']
                    if rows and rnd.random() < 0.5:
                        rnd.choice(rows).click(); clicks['tgt'] += 1
                    else:
                        z = rnd.choice(zones); el = pg.query_selector('.zones.him .zone[data-target=%s] .zs' % z)
                        if el: el.click(force=True); clicks['tgt'] += 1
                    alts = pg.query_selector_all('#left .orow[data-act^="alt:"]')
                    if len(alts) > 1 and rnd.random() < 0.3: rnd.choice(alts).click(); clicks['alt'] += 1
                pg.click('[data-act=go]'); clicks['go'] += 1
            elif t in ('read', 'react'):
                q = pg.query_selector_all('.slot.q.click')
                if q and rnd.random() < 0.35: rnd.choice(q).click(); clicks['read'] += 1; continue
                ans = pg.query_selector_all('#left .orow[data-act^="ans:"]')
                if ans and rnd.random() < 0.6: rnd.choice(ans).click(); clicks['ans'] += 1
                elif pg.query_selector('[data-act=take]'): pg.click('[data-act=take]'); clicks['take'] += 1
                elif pg.query_selector('[data-act=goon]'): pg.click('[data-act=goon]'); clicks['goon'] += 1
                else:
                    pg.screenshot(path='playtest_stuck.png'); print('STUCK', json.dumps(pg.evaluate("({t: MMA.U.q.t, k: MMA.U.q.k, busy: MMA.U.busy, shown: MMA.U.shown, len: MMA.U.duel.log.length, right: document.querySelector('#right').innerText, left: document.querySelector('#left').innerText.slice(0, 200)})")), json.dumps(errs[:5])); break
            elif t == 'discard':
                rnd.choice(pg.query_selector_all('#left .orow[data-act^="drop:"]')).click(); clicks['drop'] += 1
        ok = pg.evaluate('!!MMA.U.duel.over') and pg.is_visible('#end .ewin')
        o = pg.evaluate('MMA.U.duel.over || {}')
        res.append({'bout': i, 'you': you, 'him': him, 'over': ok, 'winner': o.get('winner'), 'method': o.get('method'), 'round': o.get('round'), 'secs': round(time.time() - t0, 1), **clicks})
        print(json.dumps(res[-1]), flush=True)
    b.close()
done = sum(1 for r in res if r['over'])
print('PLAYTEST: %d/%d bouts finished, %d page errors, you won %d' % (done, len(res), len(errs), sum(1 for r in res if r['winner'] == 0)))
for e in errs[:10]: print('ERR', e)
