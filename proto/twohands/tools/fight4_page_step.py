# fight4.html: a step never takes the player's punches out (S587, owner: "i slected 2 punches then step back and it
# removed allmy entries i had so far").   python proto/twohands/tools/fight4_page_step.py [out_dir]
# Real clicks in Edge: pick two punches, click a step that puts them out of reach, read what the page shows.
import sys, os
from playwright.sync_api import sync_playwright
TUNE = ('&tune=' + os.environ['F4_TUNE']) if os.environ.get('F4_TUNE') else ''   # F4_TUNE=moves:2 plays the page with a rules switch on
OUT = sys.argv[1] if len(sys.argv) > 1 else 'E:/FightCamp/tmp/f4step'; os.makedirs(OUT, exist_ok=True); bad = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    done = False
    for seed in range(1, 9):
        pg.goto(f'http://127.0.0.1:8797/fight4.html?fast=1{TUNE}&a=silk&b=iron&seed={seed}'); pg.wait_for_timeout(1200)
        for turn in range(60):
            try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
            except Exception: bad.append('stuck waiting for a turn'); break
            if pg.is_visible('#over'): break
            if 'YOU LEAD' not in pg.inner_text('#coming .ttl'):
                pg.locator('#cards [data-ans], #cards [data-re]').last.click(); pg.wait_for_timeout(60); continue
            free = pg.locator('#cards .ac.click[data-id]:not(.pick)'); back = pg.locator('#cards [data-step="back"], #cards [data-mv="back"]')
            if free.count() < 2 or not back.count():
                pg.click('#throw'); pg.wait_for_timeout(60); continue   # a breath or whatever is there: wait for a lead with two punches and room behind
            free.nth(0).click(); pg.wait_for_timeout(40); pg.locator('#cards .ac.click[data-id]:not(.pick)').nth(0).click(); pg.wait_for_timeout(40)
            n0 = pg.locator('#cards .ac.pick[data-id]').count(); names = pg.locator('#coming .pc[data-rm][data-p] h3').all_inner_texts()
            pg.locator('#cards [data-step="back"], #cards [data-mv="back"]').first.click(); pg.wait_for_timeout(80)
            n1 = pg.locator('#cards .ac.pick[data-id]').count(); slots = pg.locator('#coming .pc[data-rm][data-p]').count(); btn = pg.inner_text('#throw'); off = pg.is_disabled('#throw')
            pg.screenshot(path=os.path.join(OUT, 'after_step_back.png'))
            if n0 != 2: bad.append(f'picked {n0}, wanted 2')
            if n1 != 2 or slots != 2: bad.append(f'after Step back: {n1} punches picked, {slots} in the slots (were {names})')
            if off and 'does not reach' not in btn: bad.append(f'Throw is off without its reason: {btn!r}')
            if off:   # take the marked punch out by clicking it: the rest must stay
                pg.locator('#coming .pc[data-rm][data-p]').first.click(); pg.wait_for_timeout(60)
                if pg.locator('#cards .ac.pick[data-id]').count() != 1: bad.append('taking one punch out did not leave the other')
            pg.locator('#coming [data-step="none"], #coming .pc[data-rm]:not([data-p])').first.click(); pg.wait_for_timeout(60)   # the step out again (its slot, in both builders)
            if pg.is_disabled('#throw'): bad.append(f'back on Stay, Throw is still off: {pg.inner_text("#throw")!r}')
            print(f'seed {seed} turn {turn}: picked {names}, after Step back picked {n1}, Throw {"off" if off else "on"}: {btn!r}'); done = True; break
        if done or bad: break
    if not done and not bad: bad.append('never reached a lead with two punches and room to step back')
    print(f'FIGHT4_STEP {"FAIL " + "; ".join(bad) if bad else "ok"}; page errors {errs[:2]}'); b.close()
sys.exit(1 if bad or errs else 0)
