# fight4.html at its real speed (S587): play a few exchanges with the pictures' own waits and save a shot every 250 ms,
# so the ring pictures (punch, block, slip, step) can be read by eye.   python proto/twohands/tools/fight4_page_film.py <out_dir> [exchanges=4] [seed=5]
import sys, os
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; NEX = int(sys.argv[2]) if len(sys.argv) > 2 else 4; SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 5
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text + str((m.location or {}).get('url', '')) else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(f'http://127.0.0.1:8797/fight4.html?seed={SEED}'); pg.wait_for_timeout(1500); n = 0
    for ex in range(NEX * 3):
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=30000)
        except Exception: print('STUCK waiting for my turn'); break
        if pg.is_visible('#over'): break
        ttl = pg.inner_text('#coming .ttl')
        if 'YOU LEAD' in ttl:
            for c in pg.locator('#cards .ac.click:not(.pick)').all()[:2]: c.click(); pg.wait_for_timeout(40)
            pg.click('#throw')
        else:
            pg.locator('#cards [data-ans], #cards [data-re]').first.click()
        for i in range(10):
            pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(OUT, f'f{n:03d}.png'), clip={'x': 640, 'y': 20, 'width': 640, 'height': 310}); n += 1
            if pg.inner_text('#q'): break
    print(f'FILM shots {n}, runs played {pg.evaluate("JSON.stringify(window.f4Played || [])")[:700]}, errors {errs[:3]}')
    pg.screenshot(path=os.path.join(OUT, 'last_full.png')); b.close()
