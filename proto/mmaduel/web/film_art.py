"""MMAART1 films: headless Edge plays whole bouts on the page (the computer plays both seats, ?auto=1) and records them, with
the clip each card played and its time (window.mmaClips). python proto/mmaduel/web/film_art.py <out_dir> [base_url]"""
import sys, os, json, time, shutil
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8797/mmaduel/web/mmaduel.html'   # then bouts as you:him:seed:seconds
os.makedirs(OUT, exist_ok=True)
BOUTS = [tuple(x if i in (0, 1) else int(x) for i, x in enumerate(a.split(':'))) for a in sys.argv[3:]] or [('boxer', 'kickboxer', 606, 70), ('kickboxer', 'boxer', 2024, 70), ('boxer', 'bjj', 478084, 60)]
log = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    for you, him, seed, secs in BOUTS:
        ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=OUT, record_video_size={'width': 1280, 'height': 720})
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type in ('error', 'warning') and errs.append(m.text))
        t0 = time.time()
        pg.goto(BASE + '?you=%s&him=%s&seed=%d&go=1&auto=1' % (you, him, seed))
        pg.wait_for_function('window.MMA && MMA.U.duel', timeout=30000)
        start = pg.evaluate('performance.now()')
        pg.wait_for_timeout(secs * 1000)
        clips = pg.evaluate('window.mmaClips || []')
        name = '%s_v_%s_%d' % (you, him, seed)
        vid = pg.video.path(); ctx.close()
        shutil.move(vid, os.path.join(OUT, name + '.webm'))
        log[name] = {'page_start_ms': start, 'load_s': None, 'clips': clips, 'errors': errs[:20]}
        print(name, len(clips), 'clips', len(errs), 'errors')
    b.close()
json.dump(log, open(os.path.join(OUT, 'films.json'), 'w'), indent=1)
