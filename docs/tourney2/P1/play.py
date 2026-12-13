"""TOURNEY2B P1: a mouse and eyes on the fight2 page, nothing cleverer. One headless Edge page kept open.
python docs/tourney2/P1/play.py <mailbox dir>   reads <dir>/cmd.txt (one command a line), writes <dir>/out.txt, then waits again.
  goto <url> | size <w> <h> | shot <png> | text | hover <css> | click <css> | wait <ms> | quit"""
import sys, os, time
from playwright.sync_api import sync_playwright
BOX = sys.argv[1]; CMD = os.path.join(BOX, 'cmd.txt'); OUT = os.path.join(BOX, 'out.txt')
errs = []
def run(pg, line):
    op, _, arg = line.strip().partition(' ')
    if op == 'goto': pg.goto(arg); pg.wait_for_timeout(1500)
    elif op == 'size': w, h = arg.split(); pg.set_viewport_size({'width': int(w), 'height': int(h)}); pg.wait_for_timeout(500)
    elif op == 'shot': pg.screenshot(path=arg)
    elif op == 'text': return pg.inner_text('body')
    elif op == 'hover': pg.hover(arg, timeout=4000); pg.wait_for_timeout(400)
    elif op == 'click':
        el = pg.locator(arg).first; el.wait_for(state='visible', timeout=4000); pg.wait_for_timeout(350)
        r = el.bounding_box(); pg.mouse.click(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2)  # a pulsing button never holds still for pg.click
        pg.mouse.move(960, 5) if pg.viewport_size['width'] > 1000 else None; pg.wait_for_timeout(300)
    elif op == 'wait': pg.wait_for_timeout(int(arg))
    return 'ok ' + line.strip()
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append('PAGE ERROR ' + str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' and 'favicon' not in m.text else None)
    last = time.time()
    while time.time() - last < 5400:
        if not os.path.exists(CMD): time.sleep(0.05); continue
        last = time.time()
        try:
            with open(CMD, encoding='utf-8') as f: lines = [l for l in f.read().splitlines() if l.strip()]
            os.remove(CMD)
        except OSError: time.sleep(0.1); continue  # Windows still holds the file
        res = []; stop = False
        for l in lines:
            if l.strip() == 'quit': stop = True; break
            try: res.append(run(pg, l))
            except Exception as e: res.append('FAILED ' + l + ' :: ' + str(e).split('Call log')[0][:300]); break
        res += errs; errs.clear()
        with open(OUT + '.tmp', 'w', encoding='utf-8') as f: f.write('\n'.join(res))
        for _ in range(50):
            try: os.replace(OUT + '.tmp', OUT); break
            except OSError: time.sleep(0.1)
        if stop: break
    b.close()
