# MATCH31 test page: real clicks in headless Edge (nothing on the monitors) on fight4_match.html?v=0|A|B|C.
# Fails on a page error, on a missing version line, on no red "must match" reason under A / C, on no LOAD n / line under B / C,
# or on a bout that does not end. Saves a lead-hand still per variant.
#   python proto/twohands/tools/match31/page_test.py <out_dir> [port=8831]   (serve proto/twohands on the port first)
import sys, os, random
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; PORT = sys.argv[2] if len(sys.argv) > 2 else '8831'; os.makedirs(OUT, exist_ok=True); rnd = random.Random(31); bad = []
def bout(pg, v, budget=160):
    pg.goto(f'http://127.0.0.1:{PORT}/fight4_match.html?v={v}&fast=1&a=silk&b=iron&seed=31&narr=0'); pg.wait_for_timeout(1500)
    vl = pg.inner_text('#m31v') if pg.locator('#m31v').count() else ''
    if 'MATCH31' not in vl: bad.append(f'{v}: no version line')
    seen = {'red': 0, 'load': 0, 'mark': 0, 'leads': 0}
    for turn in range(budget):
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        except Exception: bad.append(f'{v}: stuck waiting for a turn'); return seen
        if pg.is_visible('#over'): return seen
        ttl = pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
        if 'COMBINATION' in ttl or 'YOU LEAD' in ttl or pg.locator('#cards .ac.lead[data-id]').count():
            seen['leads'] += 1
            for _ in range(3):
                tips = pg.eval_on_selector_all('#cards .ac.lead.off[data-id]', 'els => els.map(e => e.dataset.tip || "")')
                if any('must match' in t for t in tips): seen['red'] += 1
                if any('over the line' in t for t in tips): seen['red'] += 1
                lines = pg.eval_on_selector_all('#cards .ac.lead.click[data-id]', 'els => els.map(e => e.innerText)')
                if any('MATCH' in t or 'FREE' in t or 'CLEAN' in t for t in lines): seen['mark'] += 1
                if 'LOAD' in pg.inner_text('#coming .ttl'): seen['load'] += 1
                if seen['leads'] == 2 and turn < 40: pg.mouse.move(2, 2); pg.screenshot(path=os.path.join(OUT, f'lead_{v}.png'))
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if not c.count() or rnd.random() < 0.25: break
                c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if pg.is_disabled('#throw'):
                while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(30)
            pg.click('#throw')
        elif pg.locator('#cards [data-ans]').count():
            a = pg.locator('#cards [data-ans]'); a.nth(rnd.randrange(a.count())).click()
        elif pg.locator('#cards [data-re]').count(): pg.locator('#cards [data-re]').first.click()
        else: pg.wait_for_timeout(200)
        pg.wait_for_timeout(60)
    bad.append(f'{v}: bout did not end in {budget} turns'); return seen
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for v in ['A', 'B', 'C', '0']:
        s = bout(pg, v); print(f'VARIANT {v}: {s}')
        if v in 'AC' and not s['red']: bad.append(f'{v}: no red must-match reason seen')
        if v in 'AC' and not s['mark']: bad.append(f'{v}: no MATCH mark seen')
        if v in 'BC' and not s['load']: bad.append(f'{v}: no LOAD line seen')
    b.close()
for e in errs[:5]: bad.append('page error: ' + e)
print('MATCH31_PAGE ' + ('PASS' if not bad else 'FAIL ' + ' | '.join(bad)))
