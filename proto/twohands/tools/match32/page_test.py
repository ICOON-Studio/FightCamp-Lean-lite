# MATCH32 test page: real clicks in headless Edge (nothing on the monitors) on fight4_match.html?v=B2 (and ?v=B once, the old rule).
# Fails on a page error, a missing version line, no GO ON / STAND window, a GO ON card without its load line, a risky card without its
# bust % ("Blocked: 27 = BUST · 42%"), no STAND card, a card past the 1920 x 1080 frame, or a bout that does not end.
# Saves docs-ready stills: lead_B2.png (the lead hand) and goon_B2.png (a GO ON / STAND window).
#   python proto/twohands/tools/match32/page_test.py <out_dir> [port=8832]   (serve proto/twohands on the port first)
import sys, os, random, re
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; PORT = sys.argv[2] if len(sys.argv) > 2 else '8832'; os.makedirs(OUT, exist_ok=True); rnd = random.Random(32); bad = []
def bounds(pg, tag):
    r = pg.eval_on_selector_all('#cards .ac, #coming .ttl', 'els => els.map(e => { const b = e.getBoundingClientRect(); return [b.right, b.bottom]; })')
    if any(x > 1921 or y > 1081 for x, y in r): bad.append(f'{tag}: a card past the 1920 x 1080 frame')
def bout(pg, v, seed, budget=200):
    pg.goto(f'http://127.0.0.1:{PORT}/fight4_match.html?v={v}&fast=1&a=silk&b=iron&seed={seed}&narr=0'); pg.wait_for_timeout(1500)
    vl = pg.inner_text('#m31v') if pg.locator('#m31v').count() else ''
    if 'MATCH31/32' not in vl: bad.append(f'{v}: no version line')
    seen = {'leads': 0, 'goon': 0, 'pct': 0, 'stand': 0, 'risky': 0}
    for turn in range(budget):
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        except Exception: bad.append(f'{v}: stuck waiting for a turn'); return seen
        if pg.is_visible('#over'): return seen
        ttl = pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
        if 'GO ON OR STAND' in ttl:
            seen['goon'] += 1; bounds(pg, v)
            lines = pg.eval_on_selector_all('#cards [data-re]', 'els => els.map(e => [e.dataset.re, e.innerText])')
            gos = [t for r, t in lines if '"go"' in r]; st = [t for r, t in lines if '"stand"' in r]
            if not st: bad.append(f'{v}: a GO ON window without STAND')
            else: seen['stand'] += 1
            for t in gos:
                if 'LOAD' not in t: bad.append(f'{v}: a GO ON card without its load')
                if 'BUST' in t and 'BUST 100%' not in t:
                    seen['risky'] += 1
                    if re.search(r'BUST \d+%', t): seen['pct'] += 1
                    else: bad.append(f'{v}: a risky card without its bust %: {t[-60:]!r}')
            if seen['goon'] in (2, 6) or (seen['risky'] and not os.path.exists(os.path.join(OUT, f'goon_{v}.png'))): pg.mouse.move(2, 2); pg.screenshot(path=os.path.join(OUT, f'goon_{v}.png'))
            c = pg.locator('#cards [data-re]'); c.nth(rnd.randrange(c.count())).click()
        elif 'COMBINATION' in ttl or pg.locator('#cards .ac.lead[data-id]').count():
            seen['leads'] += 1
            for _ in range(4):
                if seen['leads'] == 3: pg.mouse.move(2, 2); pg.screenshot(path=os.path.join(OUT, f'lead_{v}.png')); bounds(pg, v)
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if not c.count() or rnd.random() < 0.2: break
                c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if pg.is_disabled('#throw'):
                while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(30)
            pg.click('#throw')
        elif pg.locator('#cards [data-ans]').count():
            a = pg.locator('#cards [data-ans]'); a.nth(rnd.randrange(a.count())).click()
        elif pg.locator('#cards [data-re]').count(): pg.locator('#cards [data-re]').first.click()
        elif pg.locator('#cards [data-corner], #cards .click').count(): pg.locator('#cards .click').first.click()
        else: pg.wait_for_timeout(200)
        pg.wait_for_timeout(60)
    bad.append(f'{v}: bout did not end in {budget} turns'); return seen
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    tot = {'goon': 0, 'pct': 0, 'stand': 0}
    for v, seed in [('B2', 32), ('B2', 33), ('B', 32)]:
        s = bout(pg, v, seed); print(f'VARIANT {v} seed {seed}: {s}')
        if v == 'B2':
            for k in tot: tot[k] += s[k]
    if not tot['goon']: bad.append('B2: no GO ON / STAND window in two bouts')
    if not tot['pct']: bad.append('B2: no bust % seen on a risky card')
    b.close()
for e in errs[:5]: bad.append('page error: ' + e)
print('MATCH32_PAGE ' + ('PASS' if not bad else 'FAIL ' + ' | '.join(bad[:8])))
