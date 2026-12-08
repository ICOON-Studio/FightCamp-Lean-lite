"""MENUBG2 (S608): a 10 s film of the page's main menu (the living background behind it), headless Edge, 1920x1080 page recorded at
1280x720, plus the background's own frame cost (ms per frame, measured in the page).
python docs/menubg2/film_web.py <out.webm> [base_url] [motion=full|reduced]"""
import sys, os, json, shutil, tempfile
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
MOTION = sys.argv[3] if len(sys.argv) > 3 else 'full'
tmp = tempfile.mkdtemp()
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=tmp, record_video_size={'width': 1280, 'height': 720})
    ctx.add_init_script("localStorage.setItem('pc_intro','off');localStorage.setItem('pc_sound','off');localStorage.setItem('pc_motion','%s');" % ('reduced' if MOTION == 'reduced' else ''))
    pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?you=boxer&him=bjj&seed=608')
    pg.wait_for_timeout(11800)
    cost = pg.evaluate("window.__mbgCost ? window.__mbgCost() : null")
    vid = pg.video.path(); ctx.close(); b.close()
shutil.move(vid, OUT)
print(json.dumps({'out': OUT, 'cost': cost, 'errors': errs[:8]}))
