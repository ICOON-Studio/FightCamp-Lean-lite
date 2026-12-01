# fight4.html: MOVEMENT CARDS ANYWHERE in the combination (S589, owner: "you have restricted movmeent, i need to be able
# to use a movement as a card"). Real clicks in headless Edge at 1920x945, the page run with ?tune=moves:2:
#   a punch, then Step in, then a second punch -> three numbered slots in that order, Throw is on, and the bout's own
#   log shows the step BETWEEN the two punches; two Step in cards in a row from far away; the defender's screen shows
#   the other man's steps ("his feet"); nothing reaches under the window.
#   python proto/twohands/tools/fight4_page_moves.py [out_dir]
import sys, os
from playwright.sync_api import sync_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else 'E:/FightCamp/tmp/f4moves'; os.makedirs(OUT, exist_ok=True)
bad = []; got = {'mid': '', 'two': '', 'feet': '', 'log': ''}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for me, he in (('iron', 'silk'), ('silk', 'iron'), ('ghost', 'iron')):
        for seed in range(1, 9):
            pg.goto(f'http://127.0.0.1:8797/fight4.html?fast=1&tune=moves:2&a={me}&b={he}&seed={seed}'); pg.wait_for_timeout(1200)
            for turn in range(70):
                try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
                except Exception: bad.append('stuck waiting for a turn'); break
                if pg.is_visible('#over'): break
                ttl = pg.inner_text('#coming .ttl')
                if 'YOU LEAD' not in ttl:
                    if not got['feet'] and 'his feet' in pg.inner_text('#coming'): got['feet'] = 'yes'; pg.mouse.move(5, 5); pg.screenshot(path=os.path.join(OUT, 'his_feet.png'))
                    pg.locator('#cards [data-ans], #cards [data-re]').last.click(); pg.wait_for_timeout(60); continue
                free = pg.locator('#cards .ac.click[data-id]:not(.pick)'); mv_in = pg.locator('#cards [data-mv="in"]')
                if not got['two'] and mv_in.count() and free.count() == 0:   # nothing reaches: two steps, then a punch
                    mv_in.click(); pg.wait_for_timeout(50)
                    if pg.locator('#cards [data-mv="in"]').count(): pg.locator('#cards [data-mv="in"]').click(); pg.wait_for_timeout(50)
                    f2 = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                    if f2.count(): f2.first.click(); pg.wait_for_timeout(50)
                    names = pg.locator('#coming .pc[data-rm] h3').all_inner_texts()
                    if len(names) >= 2 and 'Step in' in names[0] and 'Step in' in names[1]: got['two'] = ' | '.join(names); pg.mouse.move(5, 5); pg.screenshot(path=os.path.join(OUT, 'two_steps.png'))
                elif not got['mid'] and free.count() >= 1 and mv_in.count():   # a punch, a step in, a punch from the new range
                    free.first.click(); pg.wait_for_timeout(50)
                    if pg.locator('#cards [data-mv="in"]').count():
                        pg.locator('#cards [data-mv="in"]').click(); pg.wait_for_timeout(50)
                        f2 = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                        if f2.count(): f2.last.click(); pg.wait_for_timeout(50)
                        names = pg.locator('#coming .pc[data-rm] h3').all_inner_texts()
                        if len(names) == 3 and 'Step in' in names[1] and not pg.is_disabled('#throw'):
                            got['mid'] = ' | '.join(names); pg.mouse.move(5, 5); pg.screenshot(path=os.path.join(OUT, 'punch_step_punch.png')); n0 = pg.evaluate('window.f4.G().log.length')
                            pg.click('#throw'); pg.wait_for_timeout(400)
                            pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=20000)
                            lines = pg.evaluate(f"window.f4.G().log.slice({n0}).filter((l) => l.p || l.step).map((l) => (l.step ? 'STEP ' + l.step + ' by ' + l.k : 'PUNCH by ' + l.k))")
                            got['log'] = ' > '.join(lines); continue
                elif free.count(): free.first.click(); pg.wait_for_timeout(40)
                if pg.is_disabled('#throw'):   # clear the row and take what is legal
                    while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(30)
                pg.click('#throw'); pg.wait_for_timeout(60)
            if got['mid'] and got['two'] and got['feet']: break
        if got['mid'] and got['two'] and got['feet']: break
    low = pg.evaluate("Math.max(...[...document.querySelectorAll('#stage *')].map((e) => e.getBoundingClientRect().bottom))")
    if not got['mid']: bad.append('never built punch, Step in, punch with Throw on')
    if got['mid'] and 'STEP in by 0' not in got['log']: bad.append('the step is not in the bout log between the punches: ' + got['log'])
    if not got['two']: bad.append('never placed two Step in cards in a row')
    if not got['feet']: bad.append("the defender's screen never showed his steps")
    if low > 945: bad.append(f'something reaches {low:.0f} px, under the 945 window')
    for k, v in got.items(): print(f'{k:5}: {v}')
    print(f'FIGHT4_MOVES {"FAIL " + "; ".join(bad) if bad else "ok"}; lowest pixel {low:.0f}; page errors {errs[:2]}'); b.close()
sys.exit(1 if bad or errs else 0)
