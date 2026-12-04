# KICKFIGHT2 (S597, copied from docs/kickfight1/kb_page_play.py): play fight4.html?deck=kickboxing in headless Edge like a player - random real clicks, whole bouts - and report
# the kicks the page dealt and played, errors, and where it stops answering. (fight4_page_play.py's screen names are from before HUDC.)
#   python proto/twohands/tools/kickfight2/kb_page_play.py <out_dir> <url> [width] [height] [clicks] [seed]
import sys, os, random
from playwright.sync_api import sync_playwright
OUT, URL = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 1920; H = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
N = int(sys.argv[5]) if len(sys.argv) > 5 else 600; rnd = random.Random(int(sys.argv[6]) if len(sys.argv) > 6 else 1)
os.makedirs(OUT, exist_ok=True)
KICKS = ['lowk', 'bodyk', 'headk', 'teep', 'knee']
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': W, 'height': H}); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and 'ERR_CONNECTION_REFUSED' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(URL); pg.wait_for_selector("#throw, #cards [data-ans]", timeout=60000); pg.wait_for_timeout(500)
    shots, kinds, stuck, bouts, myk = set(), {}, 0, [], 0
    def shot(n):
        if n not in shots: shots.add(n); pg.screenshot(path=os.path.join(OUT, f'{n}_{W}x{H}.png'))
    for i in range(N):
        if errs: print('ERRS', errs[:3]); break
        if pg.is_visible('#over'):
            shot('over'); bouts.append(pg.evaluate('(() => { const G = window.f4.G(); return G.how + " " + G.score.join("-"); })()'))
            if len(bouts) >= 2: break
            pg.click('#again'); pg.wait_for_timeout(400); continue
        if pg.locator('#goon').count(): pg.click('#goon'); pg.wait_for_timeout(40); continue
        if pg.locator('#throw').count() and pg.is_visible('#throw'):
            kind = 'lead'; kinds[kind] = kinds.get(kind, 0) + 1; shot('lead')
            ks = pg.locator('#cards .ac.click[data-id]:not(.pick)')
            want = [x for x in KICKS if pg.locator(f'#cards .ac.click[data-id="{x}"]:not(.pick)').count()]
            if want and rnd.random() < 0.5: pg.click(f'#cards .ac.click[data-id="{rnd.choice(want)}"]'); myk += 1; pg.wait_for_timeout(30)
            for _ in range(rnd.randint(0, 2)):
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(30)
            if kinds[kind] == 3: shot('lead_built')
            for _ in range(5):
                if not pg.is_disabled('#throw'): break
                rm = pg.locator('#coming .pc[data-rm]')
                if not rm.count(): break
                rm.nth(rm.count() - 1).click(); pg.wait_for_timeout(30)
            if pg.is_disabled('#throw'): print(f'click {i}: Throw stays off'); break
            pg.click('#throw'); pg.wait_for_timeout(60); stuck = 0; continue
        c = pg.locator('#cards [data-ans]:visible, #cards [data-re]:visible, [data-p]:not([data-rm]):visible')
        if c.count():
            ttl = pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
            kind = 'answer' if pg.locator('#cards [data-ans]').count() else 'react'
            if 'KICK - ' in pg.inner_text('#coming'):
                shot('answer_kick_' + ('high' if 'KICK - HIGH' in pg.inner_text('#coming') else 'low'))
                real = pg.evaluate('window.f4.G().cur.combo[0]'); names = {'lowk': 'Low Kick', 'bodyk': 'Body Kick', 'headk': 'Head Kick', 'teep': 'Teep'}
                fd = pg.evaluate("(() => { const e = [...document.querySelectorAll('#coming *')].find((x) => /^KICK - /.test(x.innerText || '')); return e ? e.innerText : ''; })()")
                if names.get(real) and names[real] in fd.split('\n')[0]: print('LEAK the hidden kick is named on the answer panel:', real)
            kinds[kind] = kinds.get(kind, 0) + 1; shot(kind); c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(60); stuck = 0; continue
        stuck += 1; pg.wait_for_timeout(150)
        if stuck > 120: print(f'STUCK at click {i}'); shot('stuck'); break
    kb = pg.evaluate("(() => { if (!window.f4) return 'no bout'; const G = window.f4.G(), L = G.log, k = L.filter((e) => e.p && ['lowk','bodyk','headk','teep','knee'].includes(e.id)); return { kb: !!G.kb, kicks: k.length, res: [...new Set(k.map((e) => e.id + ':' + e.res))].sort().join(' '), legs: G.f.map((f) => f.legs + '/' + f.legsMax).join(' '), played: [...new Set(window.f4Played || [])].filter((x) => /kick|teep|knee|standin/.test(x)).join(' ') }; })()")
    print('KB', kb, 'my kick picks', myk)
    print(f'KICKFIGHT2_PAGE {W}x{H}: bouts {bouts}, screens {kinds}, errors {len(errs)}')
    for e in errs[:6]: print('  ERR', e[:400])
    b.close()
