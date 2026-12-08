"""GROUNDART1B (S608): the page's way down and back up, the same states and moments as the game's tools/groundart1b_film.gd, for
the game-beside-page film and stills. Headless Edge (nothing on the owner's screens), 1920x1080 page, video 960x540.
  python tools/groundart1b_page.py <out_dir> [base_url]
Writes <out_dir>/page.webm and <out_dir>/m_<name>_page.png."""
import sys, os, json, shutil
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
PLAN = [   # the same table as tools/groundart1b_film.gd: [seconds held, state, [[moment, seconds after], ...]]
  [1.2, {'range': 'MID'}, []],
  [6.4, {'ground': {'pos': 'OPEN_GUARD', 'top': 0}}, [['1_going_down', 3.8], ['2_hold', 6.0]]],
  [2.4, {'ground': {'pos': 'HALF_GUARD', 'top': 0}}, [['3_position_change', 0.4]]],
  [4.6, {'range': 'CLOSE'}, [['4_standing_up', 0.6]]],
]


def full(s):
    b = {'range': 'MID', 'clinch': False, 'kd': None, 'ground': None}
    b.update(s)
    return b


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=OUT, record_video_size={'width': 960, 'height': 540})
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?you=bjj&him=wrestler&seed=7&go=1')
    pg.wait_for_function('window.MMA && MMA.U.duel && window.mmaStage', timeout=30000)
    pg.wait_for_timeout(9000)
    t0 = pg.evaluate('performance.now()')
    for hold, s, moments in PLAN:
        t = pg.evaluate('(s) => { window.mmaStage.draw(s, 0); return performance.now(); }', full(s))
        for name, at in moments:
            now = pg.evaluate('performance.now()')
            pg.wait_for_timeout(max(0, int(t + at * 1000 - now)))
            pg.screenshot(path=os.path.join(OUT, 'm_%s_page.png' % name))
        now = pg.evaluate('performance.now()')
        pg.wait_for_timeout(max(0, int(t + hold * 1000 - now)))
    vid = pg.video.path(); ctx.close()
    shutil.move(vid, os.path.join(OUT, 'page.webm'))
    b.close()
print('GROUNDART1B_PAGE t0', round(t0), 'errors', len(errs), errs[:5])
