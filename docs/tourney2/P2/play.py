"""TOURNEY2B P2 driver: one headless Edge page kept open; reads commands (one per line) from <dir>/cmd.txt,
writes <dir>/out.txt. Commands: shot <png> | text | hover <css> | click <css> | goto <url> | size <w> <h> | list | quit.
Only what a mouse can do. python docs/tourney2/P2/play.py <dir>"""
import os, sys, time
from playwright.sync_api import sync_playwright

D = sys.argv[1]
os.makedirs(D, exist_ok=True)
CMD, OUT = D + '/cmd.txt', D + '/out.txt'
LIST = """(() => [...document.querySelectorAll('[data-u],button,[data-pick]')].filter(e => e.getClientRects().length).map(e =>
 (e.dataset.u !== undefined ? '[data-u="' + e.dataset.u + '"]' : e.dataset.pick !== undefined ? '[data-pick="' + e.dataset.pick + '"]'
 : e.dataset.o ? 'button[data-o="' + e.dataset.o + '"]' : 'button' + (e.id ? '#' + e.id : '')) + (e.disabled ? ' (disabled)' : '')
 + ' | ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 110)).join('\\n'))()"""

with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    while True:
        if not os.path.exists(CMD):
            time.sleep(0.1)
            continue
        time.sleep(0.05)
        lines = open(CMD, encoding='utf-8').read().splitlines()
        os.remove(CMD)
        out = []
        for line in lines:
            c, _, a = line.partition(' ')
            try:
                if c == 'shot': pg.screenshot(path=a)
                elif c == 'text': out.append(pg.inner_text('body'))
                elif c == 'hover': pg.hover(a, timeout=3000); pg.wait_for_timeout(500)
                elif c == 'click':
                    try: pg.click(a, timeout=1500)
                    except Exception:  # a pulsing button never sits "stable"; a mouse would still click it
                        pg.click(a, timeout=1500, force=True)
                    pg.wait_for_timeout(900)
                elif c == 'goto': pg.goto(a); pg.wait_for_timeout(2000)
                elif c == 'size': pg.set_viewport_size({'width': int(a.split()[0]), 'height': int(a.split()[1])}); pg.wait_for_timeout(700)
                elif c == 'wait': pg.wait_for_timeout(int(a))
                elif c == 'list': out.append(pg.evaluate(LIST))
                elif c == 'quit': break
            except Exception as e:
                out.append('FAILED ' + line + ': ' + str(e).split('\n')[0][:200])
        if errs: out.append('PAGE ERRORS: ' + ' / '.join(errs[:5])); errs.clear()
        open(OUT + '.tmp', 'w', encoding='utf-8').write('\n'.join(out))
        os.replace(OUT + '.tmp', OUT)
        if 'quit' in lines: break
    b.close()
