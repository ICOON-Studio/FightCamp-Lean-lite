# fight4.html: THE LEADER'S GUARD CARD (S589, owner: "why i do not have any defense cards ?"). Real clicks in headless
# Edge at 1920x945: two punches, then Guard -> a Guard slot in the row, the cost goes up by 1, Throw is on, the bout
# log says his guard is up; when the house bot leads with its guard up the answer screen shows "Guard up".
#   python proto/twohands/tools/fight4_page_guard.py [out_dir] [tune]     (tune only while the rule is not a default)
import sys, os
from playwright.sync_api import sync_playwright
out = sys.argv[1]; tune = sys.argv[2] if len(sys.argv) > 2 else ''; os.makedirs(out, exist_ok=True)
got = {'mine': '', 'his': ''}; bad = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for seed in range(1, 16):
        pg.goto(f'http://127.0.0.1:8797/fight4.html?fast=1{("&tune=" + tune) if tune else ""}&a=silk&b=iron&seed={seed}'); pg.wait_for_timeout(1200)
        for turn in range(60):
            try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
            except Exception: bad.append('stuck'); break
            if pg.is_visible('#over'): break
            lead = 'YOU LEAD' in pg.inner_text('#coming .ttl')
            if not lead:
                if not got['his'] and 'Guard up' in pg.inner_text('#coming'): got['his'] = 'yes'; pg.mouse.move(5, 5); pg.screenshot(path=f'{out}/his_guard.png')
                pg.locator('#cards [data-ans], #cards [data-re]').last.click(); pg.wait_for_timeout(60); continue
            free = pg.locator('#cards .ac.click[data-id]:not(.pick)')
            if not got['mine'] and free.count() >= 2:
                if pg.locator('#cards [data-guard]').count(): bad.append('Guard is on with no punch placed')
                free.first.click(); pg.wait_for_timeout(50); pg.locator('#cards .ac.click[data-id]:not(.pick)').first.click(); pg.wait_for_timeout(50)
                gd = pg.locator('#cards [data-guard]')
                if gd.count():
                    cost0 = pg.inner_text('#throw'); gd.click(); pg.wait_for_timeout(60); pg.mouse.move(5, 5); pg.wait_for_timeout(60)
                    names = pg.locator('#coming .pc[data-rm] h3').all_inner_texts(); cost1 = pg.inner_text('#throw'); pg.screenshot(path=f'{out}/my_guard.png')
                    if not any('Guard' in n for n in names): bad.append(f'no Guard slot: {names}')
                    if cost0 == cost1: bad.append(f'the Guard did not change the cost: {cost0}')
                    plan = None
                    if not pg.is_disabled('#throw'):
                        n0 = pg.evaluate('window.f4.G().log.length'); pg.click('#throw'); pg.wait_for_timeout(300)
                        lead_line = pg.evaluate(f"(window.f4.G().log.slice({n0}).find((l) => /leads:/.test(l.t)) || {{}}).t || ''")
                        if 'guard up' not in lead_line: bad.append('the bout log does not say his guard is up: ' + lead_line)
                        got['mine'] = ' | '.join(names) + ' :: ' + cost0 + ' -> ' + cost1 + ' :: ' + lead_line; continue
            if lead:
                if pg.is_disabled('#throw'):
                    while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(30)
                pg.click('#throw'); pg.wait_for_timeout(60)
        if (got['mine'] and got['his']) or bad: break
    low = pg.evaluate("Math.max(...[...document.querySelectorAll('#stage *')].map((e) => e.getBoundingClientRect().bottom))")
    if not got['mine']: bad.append('never placed the Guard card')
    if low > 945: bad.append(f'something reaches {low:.0f} px')
    print('MINE:', got['mine']); print('HIS :', got['his'] or 'the bot never led with its guard up in these bouts')
    print(f'FIGHT4_GUARD {"FAIL " + "; ".join(bad) if bad else "ok"}; lowest pixel {low:.0f}; page errors {errs[:2]}'); b.close()
sys.exit(1 if bad or errs else 0)
