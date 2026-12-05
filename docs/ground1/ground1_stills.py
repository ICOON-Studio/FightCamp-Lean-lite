# GROUND1 (S601): before / after stills of the web ring at 1920x1080 and 1680x945 - one picture of each kind (guard at Long and Mid,
# a landed cross, a step in, a back off, a knockout) drawn as the page draws it, the page's clock stopped.
#   python docs/ground1/ground1_stills.py <base_url> <out_dir>   then   python docs/ground1/ground1_sheets.py <out_dir> docs/ground1/feet
# before = ?shadows=0 (the page as on main), boots = ?core=0 (the boot shadows alone: item 3's trial), after = the page now.

import sys, os, json
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
PICS = ['blue_guard_bob_r2_0.webp', 'blue_cross_landed_r2_5.webp', 'blue_step_in_3.webp', 'blue_cross_ko_6.webp', 'blue_guard_bob_0.webp', 'blue_back_off_r2_3.webp']
SET = r"""async (f) => { const j = await (await fetch('img/anim/frames.json')).json(), CAM = j.camera, RANGE_M = { 3: 0, 2: 0.355, 1: 0.55 }, run = f.replace(/_\d+\.webp$/, ''), wide = /_ko(_r\d)?$|_getup|_knockdown$/.test(run);
  const m0 = /_r(\d)$/.exec(run), m = /^red_/.test(run) || /step_in|back_off/.test(run) ? 0 : -RANGE_M[m0 ? +m0[1] : 3], k = 410 / (CAM.render_px || 768), a = document.getElementById('aimg');
  for (const id of ['layb', 'layr']) document.getElementById(id).style.display = 'none'; a.style.visibility = ''; a.className = wide ? 'wide' : ''; a.src = 'img/anim/' + f;
  a.style.translate = m ? (m * CAM.axis_px[0] * k).toFixed(1) + 'px ' + (m * CAM.axis_px[1] * k).toFixed(1) + 'px' : ''; await a.decode().catch(() => {}); await new Promise((r) => setTimeout(r, 50)); return window.f4Shadows().length; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    for W, H in [(1920, 1080), (1680, 945)]:
        for tag, q in [('before', '&shadows=0'), ('boots', '&core=0'), ('after', '')]:
            ctx = b.new_context(viewport={'width': W, 'height': H}); pg = ctx.new_page()
            pg.goto(BASE + '/fight4.html?a=silk&b=iron&seed=7' + q); pg.wait_for_function("document.getElementById('q').textContent !== ''", timeout=60000); pg.wait_for_timeout(2500)
            pg.evaluate("() => { const id = setInterval(() => {}, 1e6); for (let i = 0; i <= id; i++) clearInterval(i); }")
            for f in PICS:
                n = pg.evaluate(SET, f); k = W / 1920
                name = '%dx%d_%s_%s' % (W, H, f[:-5], tag)
                pg.screenshot(path=os.path.join(OUT, name + '.png'))
                print('STILL', name, 'boots', n)
            ctx.close()
    b.close()
