"""MMAGEAR1D: docs/idlefix1/web_probe.py with the range switch fixed (it asked MMA.U.art, which the page does not have - the
films stayed on the range the bout opened at; the page gives the stage as MMA.art()). Otherwise the same:
IDLEFIX1 page probe: the fight page in headless Edge (1920x1080, nothing on screen), a bout started and left waiting on
the player's turn; every 1/30 s for SECONDS s the standing picture's file is logged: "PAGE t file". Also saves a film's
frames (one png a 1/10 s) of the ring for the before / after film when --film <dir> is given.
    python docs/mmagear1d/web_wait.py <out.txt> [seconds=10] [base_url] [--film dir] [--range long|mid|close]
"""
import sys, os, time
from playwright.sync_api import sync_playwright

a = sys.argv[1:]
film = a[a.index('--film') + 1] if '--film' in a else None
rng = a[a.index('--range') + 1] if '--range' in a else None
pos = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or not a[i - 1].startswith('--'))]
OUT = pos[0]
SECS = float(pos[1]) if len(pos) > 1 else 10.0
BASE = pos[2] if len(pos) > 2 else 'http://127.0.0.1:8846/proto/mmaduel/web/mmaduel.html'
D = {'long': 3, 'mid': 2, 'close': 1}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?you=boxer&him=bjj&seed=606&go=1')
    pg.wait_for_function('window.MMA && MMA.U && MMA.U.duel && MMA.U.q && !MMA.U.busy', timeout=60000)
    pg.wait_for_timeout(2500)   # the pictures warm, the wait loop starts
    if rng:   # the waiting picture at a given range, as the stage is told after an exchange
        pg.evaluate("(d) => { const A = window.MMA && MMA.art && MMA.art(); if (A && A.idle) A.idle({ d }); }", D[rng])
        pg.wait_for_timeout(1500)
    lines = []
    t0 = time.time(); k = 0; shots = 0
    if film:
        os.makedirs(film, exist_ok=True)
    while True:
        t = time.time() - t0
        if t >= SECS:
            break
        src, tx = pg.evaluate("(() => { const i = document.querySelector('#aimg'); return [i && i.getAttribute('src') || '', i && parseFloat(i.style.translate || '0') || 0]; })()")
        lines.append('PAGE %.4f %s %.2f' % (t, src.split('/')[-1], tx))
        if film and t >= shots * 0.1:
            pg.screenshot(path=os.path.join(film, 'f%04d.png' % shots), clip={'x': 620, 'y': 30, 'width': 760, 'height': 620}); shots += 1
        k += 1
        pg.wait_for_timeout(max(1, int(((k / 30.0) - (time.time() - t0)) * 1000)))
    open(OUT, 'w').write('\n'.join(lines) + '\n')
    print('WEB_PROBE samples=%d film_frames=%d errors=%d %s' % (len(lines), shots, len(errs), errs[:3]))
    b.close()
