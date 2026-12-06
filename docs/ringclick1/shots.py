# RINGCLICK1 - headless shots of the click-the-men page (Playwright, nothing on screen). Usage: python docs/ringclick1/shots.py [port]
import sys, json
from playwright.sync_api import sync_playwright
port = sys.argv[1] if len(sys.argv) > 1 else '8931'
out = 'docs/ringclick1/'
errs = []
with sync_playwright() as p:
    b = None
    for ch in ('chrome', 'msedge'):
        try: b = p.chromium.launch(headless=True, channel=ch); break
        except Exception: pass
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('response', lambda r: errs.append('404 ' + r.url) if r.status >= 400 else None)
    pg.goto(f'http://127.0.0.1:{port}/ringclick.html?seed=11&foe=outboxer')
    pg.wait_for_function('window.RC && !window.RC.isBusy() && window.RC.M.myLead() || (window.RC && window.RC.M.hisLead() && !window.RC.isBusy())', timeout=20000)
    pg.wait_for_timeout(600)
    def until_mine(kind):
        for _ in range(60):
            st = pg.evaluate("() => ({mine: RC.M.myLead(), his: RC.M.hisLead(), react: RC.M.myReact(), busy: RC.isBusy(), over: RC.S.G.over})")
            if st['over']: return False
            if not st['busy'] and st[kind]: return True
            if not st['busy'] and kind == 'mine' and st['his']: pg.click('#play')
            elif not st['busy'] and st['react']: pg.click('[data-react]')
            pg.wait_for_timeout(400)
        return False
    if until_mine('his'):
        pg.click('#sHead'); pg.wait_for_timeout(300); pg.screenshot(path=out + 'his_lead.png')
        pg.click('#play')
    if until_mine('mine'):
        pg.click('#hHead'); pg.wait_for_timeout(150); pg.click('#hHead'); pg.wait_for_timeout(150); pg.mouse.click(400, 700); pg.wait_for_timeout(400)
        pg.screenshot(path=out + 'my_lead_3slots.png')
        pg.click('[data-slot="1"]'); pg.wait_for_timeout(300); pg.screenshot(path=out + 'picker_open.png')
        pg.click('[data-slot="1"]'); pg.mouse.move(700, 560); pg.wait_for_timeout(300); pg.screenshot(path=out + 'step_preview.png')
        pg.click('#camTop'); pg.wait_for_timeout(300); pg.screenshot(path=out + 'top_down.png'); pg.click('#camSide')
    if until_mine('mine'):
        pg.evaluate('RC.S.strip = []; RC.render()'); pg.click('#hHead'); pg.click('#play'); pg.wait_for_timeout(700); pg.screenshot(path=out + 'punch_run.png')
    pg.evaluate('window.RC_FAST = 1')
    for _ in range(400):
        st = pg.evaluate("() => ({mine: RC.M.myLead(), his: RC.M.hisLead(), react: RC.M.myReact(), busy: RC.isBusy(), over: RC.S.G.over})")
        if st['over']: break
        if st['busy']: pg.wait_for_timeout(50); continue
        if st['react']: pg.click('[data-react]')
        elif st['mine']:
            pg.evaluate('RC.S.pick = null; RC.S.strip = []; RC.render()'); pg.click('#hHead'); pg.click('#hBody'); pg.click('#play')
        elif st['his']: pg.click('#sHead'); pg.click('#play')
        pg.wait_for_timeout(60)
    pg.wait_for_timeout(500); pg.screenshot(path=out + 'result.png')
    print(json.dumps({'errors': errs, 'over': pg.evaluate('RC.S.G.over'), 'how': pg.evaluate('RC.S.G.how')}))
    b.close()
