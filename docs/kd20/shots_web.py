"""KD20 (S609): the page's stills of TEST 2.0 (v19kd = LIVE 1.9 + knockdowns worth more), the same moment as the Godot screen's
(docs/kd20/stills_k20.gd): (0) pick_v19kd_web: the pick screen with TEST 2.0 on the RULES row; then you the BJJ man v the Boxer, the human
seat answered by its own LOOKAHEAD (MMA.stepUntil) up to your first turn after you were knocked down: (a) knockdown_banner_v19kd_web, the
banner at the KD_COST line (MMA.showAt); (b) knockdown_places_v19kd_web, that turn with the third place shut. Headless Edge 1920x1080.
  python proto/mmaduel/web/serve.py 8811
  python docs/kd20/shots_web.py docs/kd20 http://127.0.0.1:8811/proto/mmaduel/web/mmaduel.html"""
import sys, os, json
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8811/proto/mmaduel/web/mmaduel.html'
PRED = "(q) => q.t === 'commit' && q.st.f[q.pi].kd2 && q.st.f[q.pi].kd2.cap > 0"
CHECK = """(() => { const bad = []; for (const el of document.querySelectorAll('#left, #right, .orow, .ribbon, #fxlayer *')) { const r = el.getBoundingClientRect();
  if (r.width && (r.bottom > 1081 || r.right > 1921 || r.left < -1)) bad.push(el.id || el.className); } return bad; })()"""

with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_intro', 'off'); sessionStorage.setItem('pc_intro_seen', '1'); localStorage.setItem('pc_hints', '0'); localStorage.removeItem('pc_hud_layout_v1'); } catch (e) {}")
    pg = ctx.new_page()
    errs, res = [], {}
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?rules=v19kd&you=bjj&him=boxer'); pg.wait_for_timeout(3000)
    pg.screenshot(path=os.path.join(OUT, 'menu_v19kd_web.png'))
    pg.get_by_text('CHANGE FIGHTERS').first.click(); pg.wait_for_timeout(1500)
    pg.screenshot(path=os.path.join(OUT, 'pick_v19kd_web.png'))
    res['pick_rules'] = pg.evaluate("Array.from(document.querySelectorAll('.rv, .prules span')).map(e => e.innerText + (e.classList.contains('on') ? '*' : ''))")
    res['pick'] = pg.evaluate(CHECK)
    for seed in range(800, 860):
        pg.goto(BASE + '?rules=v19kd&you=bjj&him=boxer&seed=' + str(seed) + '&go=1&freeze=1')
        pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q !== undefined && !MMA.U.busy', timeout=30000)
        pg.evaluate('MMA.stepUntil(' + PRED + ')')
        if not pg.evaluate('MMA.U.q && (' + PRED + ')(MMA.U.q)'):
            continue
        print('FOUND seed', seed)
        res['seed'] = seed
        pg.mouse.move(960, 1076); pg.wait_for_timeout(400)
        pg.screenshot(path=os.path.join(OUT, 'knockdown_places_v19kd_web.png')); res['places'] = pg.evaluate(CHECK)
        res['places_text'] = pg.evaluate("document.querySelector('#right') ? document.querySelector('#right').innerText : ''")
        i = pg.evaluate("(() => { const L = MMA.U.duel.log; for (let j = L.length - 1; j >= 0; j--) if (L[j].t === 'KD_COST') return j; return -1; })()")
        res['kd_cost'] = pg.evaluate('MMA.U.duel.log[' + str(i) + ']')
        pg.evaluate('MMA.showAt(' + str(i) + ')'); pg.wait_for_timeout(700)
        pg.screenshot(path=os.path.join(OUT, 'knockdown_banner_v19kd_web.png')); res['banner'] = pg.evaluate(CHECK)
        res['rules'] = pg.evaluate('MMA.U.C.rulesKey'); res['banner_text'] = pg.evaluate("Array.from(document.querySelectorAll('#fxlayer *')).map(e => e.innerText).filter(Boolean).slice(0, 4)")
        break
    json.dump({'shots': res, 'errors': errs}, open(os.path.join(OUT, 'stills_web.json'), 'w'), indent=1)
    print(json.dumps(res), 'ERRORS', errs)
    b.close()
