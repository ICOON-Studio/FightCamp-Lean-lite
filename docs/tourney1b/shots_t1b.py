"""TOURNEY1B (S608): the page still of his turn on TEST 1.6 (v16) with the rulings on - his ? strip with its STRIKE / GRAPPLE band,
a Read spent after the first answer, the second answer open (ANSWER3's moment, docs/answer3/shots_a3.py, on the v16 rules). The same
pairs and seeds as the game's still (scripts/ui/mmaduel/PCStillsT1B.gd). Headless Edge at 1920x1080, nothing on the owner's screens.
  python proto/mmaduel/web/serve.py 8841
  python docs/tourney1b/shots_t1b.py docs/tourney1b http://127.0.0.1:8841/proto/mmaduel/web/mmaduel.html"""
import sys, os, json
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8841/proto/mmaduel/web/mmaduel.html'
SEEDS = [str(s) for s in range(608, 660)]
ATK = "q && (q.t === 'read' || q.t === 'react') && q.st.plan.cards[q.k].tell === 'ATTACK' && (q.st.f[q.pi].a2n || 0) >= 1 && q.st.f[q.pi].token > 0"
# standing (the freeze=1 still skips the ground pictures), and a later ? of his still hidden, so its STRIKE / GRAPPLE band shows
AFTER = "(q) => " + ATK + " && q.st.f[q.pi].a2read && !q.st.ground && q.st.plan.cards.some((x, i) => i > q.k && x.tell === 'ATTACK' && !x.revealed)"
BAND = "document.querySelector('#rows') ? document.querySelector('#rows').innerText.split(String.fromCharCode(10)).join(' ') : ''"
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_sound', 'off'); localStorage.removeItem('pc_hud_layout_v1'); } catch (e) {}")
    pg = ctx.new_page()
    errs, res = [], {}
    pg.on('pageerror', lambda e: errs.append(str(e)))
    done = False
    for you, him in [('kickboxer', 'wrestler'), ('boxer', 'bjj'), ('kickboxer', 'boxer')]:
        for seed in SEEDS:
            pg.goto(BASE + '?rules=v16&you=%s&him=%s&seed=%s&go=1&freeze=1' % (you, him, seed))
            pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q !== undefined && !MMA.U.busy', timeout=30000)
            pg.evaluate('MMA.stepUntil(' + AFTER + ')')
            if pg.evaluate('((q) => !!(' + ATK + ') && (' + AFTER + ')(q))(MMA.U.q)'):
                pg.mouse.move(960, 1076); pg.wait_for_timeout(400)
                pg.screenshot(path=os.path.join(OUT, 'his_turn_v16.png'))
                res = {'pair': [you, him], 'seed': seed, 'band': pg.evaluate(BAND), 'version': pg.inner_text('#ver') if pg.query_selector('#ver') else ''}
                print('FOUND his_turn_v16', json.dumps(res)); done = True; break
        if done: break
    json.dump({'shot': res, 'errors': errs}, open(os.path.join(OUT, 'stills_t1b_web.json'), 'w'), indent=1)
    print('ERRORS', errs)
    b.close()
