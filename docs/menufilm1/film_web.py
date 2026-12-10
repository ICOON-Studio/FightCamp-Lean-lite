"""MENUFILM1 (S614): 10 s of the page's main menu with the FILM background (headless Edge, the 1920x1080 page recorded at 1280x720),
served by its own little server on a free port (stopped when it ends), plus what the <video> did (playing, its clock, the mode).
Headless Edge does not play the <video> (its play() never settles), so the browser runs WINDOWED on the never-shown desktop:
  python tools/hidden_desktop.py run --timeout=200 python docs/menufilm1/film_web.py <out.webm> [menubg=film|painted|still]"""
import sys, os, json, shutil, tempfile, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]
MODE = sys.argv[2] if len(sys.argv) > 2 else 'film'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:%d/proto/mmaduel/web/mmaduel.html' % srv.server_address[1]
tmp = tempfile.mkdtemp()
init = "localStorage.setItem('pc_intro','off');localStorage.setItem('pc_sound','off');"
init += "localStorage.setItem('pc_motion','reduced');" if MODE == 'still' else "localStorage.setItem('pc_motion','full');localStorage.setItem('pc_menubg','%s');" % MODE
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=False, args=['--window-position=0,0'] + ['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=tmp, record_video_size={'width': 1280, 'height': 720})
    ctx.add_init_script(init)
    pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?you=boxer&him=bjj&seed=614')
    pg.wait_for_timeout(1500)
    v0 = pg.evaluate("(() => { const v = document.querySelector('#mfilm'); return v ? {t: v.currentTime, paused: v.paused, shown: getComputedStyle(v).display, ready: v.readyState, src: v.currentSrc.split('/').pop()} : null; })()")
    pg.wait_for_timeout(10300)
    v1 = pg.evaluate("(() => { const v = document.querySelector('#mfilm'); return v ? {t: v.currentTime, paused: v.paused, shown: getComputedStyle(v).display, w: v.videoWidth, h: v.videoHeight} : null; })()")
    pg.screenshot(path=OUT.rsplit('.', 1)[0] + '_last.png')
    vid = pg.video.path(); ctx.close(); b.close()
srv.shutdown()
shutil.move(vid, OUT)
print(json.dumps({'out': OUT, 'mode': MODE, 'video_at_1_5s': v0, 'video_at_11_8s': v1, 'errors': errs[:8]}))
