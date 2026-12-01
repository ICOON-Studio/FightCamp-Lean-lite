# fight4.html: THE CORNER (S590, switch corner). Real clicks in headless Edge: play a bout to the end of round 1, the
# corner screen must show three cards (LEGS / BODY / HEAD) and the round card (what each man landed); each pick must
# change the bar it names and the bout must go on to the end with no page error. One bout per pick, at two sizes.
#   python proto/twohands/tools/fight4_page_corner.py <out_dir> [tune=corner:1]
import sys, os
from playwright.sync_api import sync_playwright
out = sys.argv[1]; tune = sys.argv[2] if len(sys.argv) > 2 else 'corner:1'; os.makedirs(out, exist_ok=True)
bad = []; seen = {}
STATE = "(() => { const G = window.f4.G(), f = G.f[0]; return { st: f.st, body: f.body, head: f.head, phase: G.phase, round: G.round, over: G.over }; })()"
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    for (w, h) in ((1920, 945), (1360, 633)):
        pg = b.new_page(viewport={'width': w, 'height': h}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for n, want in enumerate(('legs', 'body', 'cut')):
            pg.goto(f'http://127.0.0.1:8797/fight4.html?fast=1&tune={tune}&a=silk&b=iron&seed={11 + n}'); pg.wait_for_timeout(1200); corners = 0
            for turn in range(400):
                try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
                except Exception: bad.append(f'stuck {want} {w}'); break
                if pg.is_visible('#over'): break
                ttl = pg.inner_text('#coming .ttl')
                if 'YOUR CORNER' in ttl:
                    corners += 1; cards = pg.locator("#cards [data-re*='corner']"); before = pg.evaluate(STATE)
                    if cards.count() != 3: bad.append(f'{cards.count()} corner cards')
                    txt = pg.inner_text('#coming')
                    if 'You landed:' not in txt or 'landed:' not in txt.split('You landed:')[1]: bad.append('no round card')
                    if corners == 1:
                        pg.mouse.move(5, 5); pg.screenshot(path=f'{out}/corner_{want}_{w}.png')
                        box = pg.locator('#cards').bounding_box(); vis = pg.evaluate("document.documentElement.scrollHeight <= window.innerHeight + 1")
                        if not vis or box['y'] + box['height'] > h + 1: bad.append(f'corner cards out of the screen at {w}x{h}')
                    pg.locator(f"#cards [data-re*='\"{want}\"']").click(); pg.wait_for_timeout(150); after = pg.evaluate(STATE)
                    key = {'legs': 'st', 'body': 'body', 'cut': 'head'}[want]
                    seen[f'{want}_{w}_{corners}'] = (before[key], after[key])
                    if after[key] < before[key]: bad.append(f'{want} lowered {key}')
                    continue
                if 'YOU LEAD' in ttl:
                    free = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                    if free.count(): free.first.click(); pg.wait_for_timeout(40)
                    if pg.locator('#throw:not([disabled])').count(): pg.locator('#throw').click()
                    else: pg.locator('#cards .ac.click').last.click()
                    pg.wait_for_timeout(40); continue
                pg.locator('#cards [data-ans], #cards [data-re]').last.click(); pg.wait_for_timeout(40)
            if corners < 1 and not pg.is_visible('#over'): bad.append(f'no corner screen for {want} at {w}')
            seen[f'{want}_{w}_corners'] = corners
        if errs: bad.append(f'page errors {errs[:2]}')
        pg.close()
    b.close()
print('FIGHT4_PAGE_CORNER', 'ok' if not bad else 'BAD', seen, bad)
