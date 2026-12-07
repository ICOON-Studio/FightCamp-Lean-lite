"""MMAART1 demo film: the clips the bouts did not happen to show, played by name on the page (no rule runs): a jab slipped,
a cross blocked high, a body jab blocked low (the bought answers, one man a picture), a hook blocked, a jab landed, a feint.
python proto/mmaduel/web/film_demo.py <out_dir> [page_url]"""
import sys, os, json, shutil
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8797/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
JOBS = [
  ('jab_slipped', "{answer:{att:{side:'red',run:'red_jab_landed_r2'},def:{side:'blue',ans:'slip'},d:2},list:[{r:'red_jab_slipped_r2'}]}"),
  ('cross_blocked_high', "{answer:{att:{side:'red',run:'red_cross_landed_r2'},def:{side:'blue',ans:'blockhigh'},d:2},list:[{r:'red_cross_blocked_r2'}]}"),
  ('body_jab_blocked_low', "{answer:{att:{side:'blue',run:'blue_body_jab_landed_r2'},def:{side:'red',ans:'blocklow'},d:2},list:[{r:'blue_body_jab_blocked_r2'}]}"),
  ('hook_blocked', "{list:[{r:'blue_lead_hook_blocked_r2'}]}"),
  ('jab_landed', "{list:[{r:'blue_jab_landed_r2'}]}"),
  ('hook_rolled', "{answer:{att:{side:'red',run:'red_lead_hook_landed_r2'},def:{side:'blue',ans:'roll'},d:2},list:[{r:'red_lead_hook_rolled_r2'}]}"),
]
marks = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=OUT, record_video_size={'width': 1280, 'height': 720})
    pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: m.type in ('error', 'warning') and errs.append(m.text))
    pg.goto(BASE + '?you=boxer&him=kickboxer&seed=606&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.q && MMA.art() && MMA.art().on', timeout=30000)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === MMA.U.human && !q.st.ground && q.st.range === 'MID')")
    pg.wait_for_timeout(1500)
    for name, job in JOBS:
        t = pg.evaluate('performance.now()')
        pg.evaluate('(async () => { const a = MMA.art(); await a.run(%s).done; })()' % job)
        marks.append({'name': name, 't': t, 'end': pg.evaluate('performance.now()')})
        pg.wait_for_timeout(700)
    vid = pg.video.path(); ctx.close(); shutil.move(vid, os.path.join(OUT, 'demo.webm')); b.close()
json.dump({'marks': marks, 'errors': errs[:10]}, open(os.path.join(OUT, 'demo.json'), 'w'), indent=1)
print(json.dumps(marks), errs[:5])
