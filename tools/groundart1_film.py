"""GROUNDART1 (S608) films of the ground transition on the fight page: headless Edge, one fixed size (1280x720 video of the
1920x1080 page). A bout is played by the page's own bots (MMA.stepUntil) up to the moment it goes to the ground, held, then
on to the stand-up, so the same film tool and size give the BEFORE (main) and the AFTER (this branch).
  python tools/groundart1_film.py <out_dir> <name> [base_url] [you:him:seed ...]
Mode 'demo' (after only): the stage is driven by named ground states in a row (window.mmaStage, stage.mjs) - a takedown into
closed guard and back up; a guard pull; a pass to side control and to mount; back control:
  python tools/groundart1_film.py <out_dir> <name> <base_url> demo
Writes <out_dir>/<name>.webm (+ .png stills at the marks) and prints GROUNDART1_FILM <name> <marks>."""
import sys, os, json, shutil
from playwright.sync_api import sync_playwright

OUT, NAME = sys.argv[1], sys.argv[2]
BASE = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html'
ARGS = sys.argv[4:] or ['bjj:wrestler:7']
os.makedirs(OUT, exist_ok=True)

DEMO = [   # [seconds to hold, state] - seat 0 is the player (blue)
  [1.2, {'range': 'MID'}],
  [2.6, {'ground': {'pos': 'OPEN_GUARD', 'top': 0}}],          # his shot: blue takes red down
  [2.2, {'ground': {'pos': 'CLOSED_GUARD', 'top': 0}}],        # red closes the guard
  [2.6, {'range': 'CLOSE'}],                                   # the stand-up
  [2.6, {'clinch': True, 'range': 'CLOSE'}],
  [2.6, {'ground': {'pos': 'CLOSED_GUARD', 'top': 1}}],        # blue pulls guard
  [2.2, {'ground': {'pos': 'HALF_GUARD', 'top': 1}}],          # red passes to half
  [2.2, {'ground': {'pos': 'SIDE_CONTROL', 'top': 1}}],        # to side control
  [2.2, {'ground': {'pos': 'MOUNT', 'top': 1}}],               # to mount
  [2.4, {'ground': {'pos': 'BACK_CONTROL', 'top': 1}}],        # takes the back
  [2.6, {'range': 'CLOSE'}],                                   # the referee stands them up
]


def full(s):
    b = {'range': 'MID', 'clinch': False, 'kd': None, 'ground': None}
    b.update(s)
    return b


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=OUT, record_video_size={'width': 1280, 'height': 720})
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type in ('error', 'warning') and errs.append(m.text))
    marks = []
    if ARGS == ['demo']:
        pg.goto(BASE + '?you=bjj&him=wrestler&seed=7&go=1')
        pg.wait_for_function('window.MMA && MMA.U.duel && window.mmaStage', timeout=30000)
        pg.wait_for_timeout(9000)
        for i, (hold, s) in enumerate(DEMO):
            pg.evaluate('(s) => window.mmaStage.draw(s, 0)', full(s))
            marks.append([round(pg.evaluate('performance.now()')), json.dumps(s)])
            pg.wait_for_timeout(int(hold * 1000))
            pg.screenshot(path=os.path.join(OUT, '%s_%02d.png' % (NAME, i)))
    else:
        you, him, seed = ARGS[0].split(':')
        pg.goto(BASE + '?you=%s&him=%s&seed=%s&go=1' % (you, him, seed))
        pg.wait_for_function('window.MMA && MMA.U.duel', timeout=30000)
        pg.wait_for_timeout(9000)
        pg.screenshot(path=os.path.join(OUT, NAME + '_0_stand.png'))
        t = pg.evaluate('MMA.stepUntil((q, d) => !!d.st.ground)'); marks.append(['down', t])
        pg.wait_for_timeout(400); pg.screenshot(path=os.path.join(OUT, NAME + '_1_mid.png'))
        pg.wait_for_timeout(2600); pg.screenshot(path=os.path.join(OUT, NAME + '_2_ground.png'))
        t = pg.evaluate('MMA.stepUntil((q, d) => !d.st.ground)'); marks.append(['up', t])
        pg.wait_for_timeout(400); pg.screenshot(path=os.path.join(OUT, NAME + '_3_mid.png'))
        pg.wait_for_timeout(2600); pg.screenshot(path=os.path.join(OUT, NAME + '_4_up.png'))
    vid = pg.video.path(); ctx.close()
    shutil.move(vid, os.path.join(OUT, NAME + '.webm'))
    b.close()
print('GROUNDART1_FILM', NAME, json.dumps(marks), 'errors', len(errs), errs[:5])
