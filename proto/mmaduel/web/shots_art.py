"""MMAART1 stills, the same bout moments on any copy of the page (before / after side by side): the pick screen, your turn,
his turn with the ? strip, a card painting in your strip, a knockdown, the end screen. python shots_art.py <out_dir> <page_url> <tag>"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, BASE, TAG = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
errs = []
def go(pg, q):
    pg.goto(BASE + q); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000); pg.wait_for_timeout(600)
def shot(pg, name):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(900); pg.screenshot(path=os.path.join(OUT, '%s_%s.png' % (name, TAG))); print(name)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.goto(BASE + '?you=boxer&him=kickboxer&seed=606'); pg.wait_for_selector('.fpick'); pg.wait_for_timeout(4500); pg.mouse.click(5, 5); pg.wait_for_timeout(800); shot(pg, '1_pick')
    go(pg, '?you=boxer&him=kickboxer&seed=606&go=1&freeze=1')
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === MMA.U.human && !q.st.ground)"); shot(pg, '2_your_turn')
    pg.click('.zones.him .zone[data-target=head] .zs', force=True); pg.wait_for_timeout(300)
    rows = pg.query_selector_all('#left .orow:not(.off)')
    if rows: rows[0].click(); pg.wait_for_timeout(300)
    shot(pg, '4_card_in_strip')
    go(pg, '?you=boxer&him=kickboxer&seed=606&go=1&freeze=1')
    pg.evaluate("MMA.stepUntil((q) => q.t === 'read' && q.k === 0 && q.st.plan.cards.length >= 2 && q.st.plan.cards.every(c => !c.revealed) && !q.st.ground)"); shot(pg, '3_his_turn_q')
    for s in range(11, 40):
        go(pg, '?you=boxer&him=kickboxer&seed=%d&go=1&freeze=1' % s)
        pg.evaluate("MMA.stepUntil((q, d) => d.log.some(e => e.t === 'KNOCKDOWN'))")
        i = pg.evaluate("MMA.find('KNOCKDOWN')")
        if i >= 0: pg.evaluate("MMA.showAt(%d); document.querySelector('#end').classList.add('hidden')" % i); shot(pg, '5_knockdown'); break
    go(pg, '?you=kickboxer&him=boxer&seed=2024&go=1&freeze=1')
    pg.evaluate("MMA.stepUntil(() => false)"); pg.wait_for_selector('#end:not(.hidden)'); shot(pg, '6_end')
    b.close()
print('ERRORS', json.dumps(errs[:10]))
