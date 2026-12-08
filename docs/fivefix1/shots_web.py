"""FIVEFIX1 stills, the page (headless Edge 1920x1080): python docs/fivefix1/shots_web.py <base_url> <out_dir>
turn_web.png (your hand on screen + the range sentence), coach_web.png (the first bout's 3-step coach), end_web.png (the why line,
the judges' rounds), gauntlet_loss_web.png (the loss card's why line, the pick leaning to its answer). Prints BOUNDS: any element
of the panels / end card / gauntlet below 1080."""
import sys, os
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
INIT = "try { localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_howto_seen', '1'); %s } catch (e) {}"
BOUNDS = """(() => { let n = 0, w = []; for (const e of document.querySelectorAll('#left *, #right *, #end *, #gaunt *, #coach *')) { const r = e.getBoundingClientRect();
  if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && (r.bottom > 1081 || r.right > 1921)) { n++; if (w.length < 3) w.push(e.className + ' ' + Math.round(r.bottom)); } } return n + ' ' + w.join(' | '); })()"""
def page(b, extra):
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT % extra); return ctx.new_page()
def idle(pg): pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    # 1. a standing turn, one card on the strip
    pg = page(b, "localStorage.setItem('pc_bouts', '3');")
    pg.goto(BASE + '?you=boxer&him=kickboxer&seed=FIVEFIX1_T&go=1&fast=1&rules=v16'); idle(pg)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === 0 && q.st.actNo >= 3 && !q.st.ground)"); pg.wait_for_timeout(500)
    pg.click('#left [data-act^="add:"]'); pg.wait_for_timeout(400); pg.mouse.move(5, 5)
    pg.screenshot(path=os.path.join(OUT, 'turn_web.png')); print('turn BOUNDS', pg.evaluate(BOUNDS)); print('SENTENCE', pg.inner_text('#left .rsent'))
    # 2. the very first bout (fresh save): the coach on turn 1, the Learner
    pg = page(b, '')
    pg.goto(BASE + '?you=wrestler&him=boxer&seed=FIVEFIX1_C&go=1&fast=1&coach=1&rules=v16'); idle(pg)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === 0)"); pg.wait_for_timeout(500); pg.mouse.move(5, 5)
    pg.screenshot(path=os.path.join(OUT, 'coach_web.png')); print('coach BOUNDS', pg.evaluate(BOUNDS), 'bot', pg.evaluate('MMA.U.duel.bots[1].name'), 'diff', pg.evaluate('MMA.U.diff'))
    # 3. the end card of a loss
    for s in range(1, 30):
        pg = page(b, "localStorage.setItem('pc_bouts', '3');")
        pg.goto(BASE + '?you=bjj&him=boxer&seed=FIVEFIX1_E%d&go=1&fast=1&rules=v16' % s); idle(pg)
        pg.evaluate('MMA.stepUntil(() => false)'); pg.wait_for_timeout(600)
        if pg.evaluate('MMA.U.duel.st.over.winner') == 1: break
        pg.context.close()
    pg.mouse.move(5, 5); pg.screenshot(path=os.path.join(OUT, 'end_web.png')); print('end BOUNDS', pg.evaluate(BOUNDS), 'WHY', pg.inner_text('#end .ewhy'))
    pg.click('[data-act=endlog]'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, 'end_log_web.png')); print('end+log BOUNDS', pg.evaluate(BOUNDS))
    # 4. the Gauntlet's loss card
    for s in range(1, 30):
        pg = page(b, "localStorage.setItem('pc_bouts', '3');")
        pg.goto(BASE + '?gauntlet=kickboxer&seed=%d&go=1&fast=1' % (700 + s)); idle(pg)
        pg.evaluate('MMA.stepUntil(() => false)'); pg.wait_for_timeout(800)
        if pg.evaluate("window.GAUNT ? GAUNT.G.last && !GAUNT.G.last.won : !!document.querySelector('#gaunt .gwhy')"): break
        pg.context.close()
    pg.mouse.move(5, 5); pg.screenshot(path=os.path.join(OUT, 'gauntlet_loss_web.png')); print('gauntlet BOUNDS', pg.evaluate(BOUNDS), 'WHY', pg.inner_text('#gaunt .gwhy') if pg.query_selector('#gaunt .gwhy') else 'NONE')
    b.close()
