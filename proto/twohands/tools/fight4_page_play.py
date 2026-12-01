# Play fight4.html in Edge like a player (S587): real clicks on whatever the page offers, at random, for whole bouts,
# and report the first place it stops answering. Screenshots of each kind of screen (lead, answer, reaction, result).
#   python proto/twohands/tools/fight4_page_play.py <out_dir> [width=1920] [height=945] [clicks=400] [seed=1] [url]
# ?fast=1 skips the pictures' waits (the runs that would have played are listed in window.f4Played).
import sys, os, random
from playwright.sync_api import sync_playwright
TUNE = ('&tune=' + os.environ['F4_TUNE']) if os.environ.get('F4_TUNE') else ''   # F4_TUNE=moves:2 plays the page with a rules switch on
OUT = sys.argv[1]; W = int(sys.argv[2]) if len(sys.argv) > 2 else 1920; H = int(sys.argv[3]) if len(sys.argv) > 3 else 945
N = int(sys.argv[4]) if len(sys.argv) > 4 else 400; SEED = int(sys.argv[5]) if len(sys.argv) > 5 else 1
URL = sys.argv[6] if len(sys.argv) > 6 else f'http://127.0.0.1:8797/fight4.html?fast=1{TUNE}&seed={SEED}'
os.makedirs(OUT, exist_ok=True); rnd = random.Random(SEED)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': W, 'height': H}); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text + str((m.location or {}).get('url', '')) else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.add_init_script("window.addEventListener('unhandledrejection', (e) => console.error('REJECTION ' + (e.reason && e.reason.stack || e.reason)));")
    pg.goto(URL); pg.wait_for_timeout(1500)
    shots, bouts, kinds, stuck = set(), 0, {}, 0
    def shot(name):
        if name not in shots: shots.add(name); pg.screenshot(path=os.path.join(OUT, f'{name}_{W}x{H}.png'))
    for i in range(N):
        if errs: break
        if pg.is_visible('#over'):
            shot('over'); bouts += 1; pg.click('#again'); pg.wait_for_timeout(300); continue
        q = pg.inner_text('#q'); ttl = pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
        kind = 'lead' if 'YOU LEAD' in ttl else 'answer' if 'THROWS' in ttl else 'react_' + ttl.split('\n')[0].replace(' ', '_') if q else 'wait'
        if kind == 'wait':
            stuck += 1; pg.wait_for_timeout(120)
            if stuck > 80: print(f'STUCK at click {i}: nothing to click for 10 s; title {ttl!r}'); break
            continue
        stuck = 0; kinds[kind] = kinds.get(kind, 0) + 1; shot(kind)
        if kind == 'lead':
            # sometimes a step, then 0-3 punches, then Throw
            steps = pg.locator('#cards [data-step], #coming [data-step], #cards [data-mv]');
            if rnd.random() < 0.4 and steps.count() > 0: steps.nth(rnd.randrange(steps.count())).click(); pg.wait_for_timeout(30)
            for _ in range(rnd.randint(0, 3)):
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(30)
            if kinds[kind] == 3: shot('lead_built')
            if pg.is_disabled('#throw'): print(f'click {i}: Throw is off with {pg.locator("#cards .ac.pick").count()} punches picked: {pg.inner_text("#habits")[-80:]!r}'); break
            pg.click('#throw')
        else:
            c = pg.locator('#cards [data-ans], #cards [data-re]')
            if not c.count(): print(f'click {i}: no option on a {kind} screen'); break
            c.nth(rnd.randrange(c.count())).click()
        pg.wait_for_timeout(60)
    # the tooltip, and the page's own size against the window
    pg.hover('#pme .bar >> nth=0'); pg.wait_for_timeout(100); shot('tip')
    box = pg.evaluate("(() => { const r = document.getElementById('stage').getBoundingClientRect(); let low = 0; for (const e of document.querySelectorAll('#stage *')) { const b = e.getBoundingClientRect(); if (b.height && getComputedStyle(e).display !== 'none') low = Math.max(low, b.bottom); } return { w: Math.round(r.width), h: Math.round(r.height), low: Math.round(low), scroll: document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1 }; })()")
    played = pg.evaluate('(window.f4Played || []).length'); uniq = pg.evaluate('[...new Set(window.f4Played || [])].length')
    print(f'FIGHT4_PAGE {W}x{H} seed={SEED}: bouts finished {bouts}, screens {kinds}, picture runs asked {played} ({uniq} different), stage {box}, errors {len(errs)}')
    for e in errs[:6]: print('  ERR', e[:400])
    b.close()
