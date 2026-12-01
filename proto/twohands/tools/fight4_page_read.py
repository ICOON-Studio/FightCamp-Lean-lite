# fight4.html: a habit that shows is SAID on the page (S589). The player blocks where the first punch goes every time;
# after a few answers the answer screen must say "He has seen it: you block where his first punch goes" (when the house
# bot's pattern memory is on) and, when the house bot blocks the shown place himself, the lead screen says so too.
#   python proto/twohands/tools/fight4_page_read.py [out_dir] [gen=8]      real clicks in headless Edge, 1920x945
import sys, os, json
from playwright.sync_api import sync_playwright
TUNE = ('&tune=' + os.environ['F4_TUNE']) if os.environ.get('F4_TUNE') else ''   # F4_TUNE=moves:2 plays the page with a rules switch on
OUT = sys.argv[1] if len(sys.argv) > 1 else 'E:/FightCamp/tmp/f4read'; GEN = int(sys.argv[2]) if len(sys.argv) > 2 else 8; os.makedirs(OUT, exist_ok=True)
BODY = {'bjab', 'bhook', 'bcross'}; bad = []; seen = {'mine': '', 'his': ''}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for seed in range(1, 7):
        pg.goto(f'http://127.0.0.1:8797/fight4.html?fast=1{TUNE}&a=silk&b=iron&seed={seed}'); pg.wait_for_timeout(1200)
        pg.evaluate(f'window.f4.BOT.gen = {GEN}')
        for turn in range(90):
            try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
            except Exception: bad.append('stuck waiting for a turn'); break
            if pg.is_visible('#over'): break
            ttl = pg.inner_text('#coming .ttl'); hab = pg.inner_text('#habits') if pg.locator('#habits').count() else ''
            if 'He has seen it' in hab and not seen['mine']: seen['mine'] = hab; pg.screenshot(path=os.path.join(OUT, 'he_has_seen_it.png'))
            if 'where your first punch goes' in hab and not seen['his']: seen['his'] = hab; pg.screenshot(path=os.path.join(OUT, 'he_blocks_what_you_show.png'))
            if 'YOU LEAD' in ttl: pg.click('#throw') if not pg.is_disabled('#throw') else pg.locator('#cards .ac.click').first.click(); pg.wait_for_timeout(60); continue
            if pg.locator('#cards [data-ans]').count():
                first = pg.evaluate('window.f4.G().cur.combo[0]'); zone = 'body' if first in BODY else 'head'
                want = pg.locator(f"#cards [data-ans='{json.dumps({'t': 'block', 'zone': zone}, separators=(',', ':'))}']")
                (want.first if want.count() else pg.locator('#cards [data-ans]').last).click()
            else: pg.locator('#cards [data-re]').last.click()
            pg.wait_for_timeout(60)
        if seen['mine'] or bad: break
    low = pg.evaluate("Math.max(...[...document.querySelectorAll('#stage *')].map((e) => e.getBoundingClientRect().bottom))")
    if not seen['mine'] and GEN: bad.append('blocked the shown place every time and the page never said he has seen it')
    if seen['mine'] and not GEN: bad.append('the line shows although the bot does not keep the pattern')
    if low > 945: bad.append(f'something reaches {low:.0f} px, under the 945 window')
    print('MINE:', seen['mine'].replace('\n', ' | ')[-170:]); print('HIS :', seen['his'].replace('\n', ' | ')[:230])
    print(f'FIGHT4_READ {"FAIL " + "; ".join(bad) if bad else "ok"}; lowest pixel {low:.0f}; page errors {errs[:2]}'); b.close()
sys.exit(1 if bad or errs else 0)
