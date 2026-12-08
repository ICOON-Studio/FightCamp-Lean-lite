"""ANSWER3 (S608): the page's stills of his turn with the second answer, at the same moments as the Godot screen's
(scripts/ui/mmaduel/PCStillsA3.gd): TEST 1.5, you the Kickboxer v the Boxer, the human seat answered by its own LOOKAHEAD
(MMA.stepUntil) up to (a) your answer used, a Read still in hand, none spent yet - the counter at 1; (b) a Read spent after the
first answer - ANSWERS 2, the READ: +1 ANSWER tag, the answer row open. (c) = (b) with the ANSWER tooltip.
Headless Edge at 1920x1080, nothing on the owner's screens.
  python proto/mmaduel/web/serve.py 8811
  python docs/answer3/shots_a3.py docs/answer3 http://127.0.0.1:8811/proto/mmaduel/web/mmaduel.html"""
import sys, os, json
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8811/proto/mmaduel/web/mmaduel.html'
SEEDS = ['608', '609', '610', '611', '612', '613', '614', '615', '616', '617']
ATK = "q && (q.t === 'read' || q.t === 'react') && q.st.plan.cards[q.k].tell === 'ATTACK' && (q.st.f[q.pi].a2n || 0) >= 1 && q.st.f[q.pi].token > 0"
BEFORE = "(q) => " + ATK + " && !q.st.f[q.pi].a2read && q.st.f[q.pi].reads > 0 && q.t === 'read'"
AFTER = "(q) => " + ATK + " && q.st.f[q.pi].a2read"
CHECK = """(() => { const bad = []; for (const el of document.querySelectorAll('#left, #right, .orow, .hisbox')) { const r = el.getBoundingClientRect();
  if (r.width && (r.bottom > 1081 || r.right > 1921)) bad.push(el.id || el.className); } return bad; })()"""


def ready(pg):
    pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q !== undefined && !MMA.U.busy', timeout=30000)


def shot(pg, name, res):
    pg.mouse.move(960, 1076)
    pg.wait_for_timeout(350)
    pg.screenshot(path=os.path.join(OUT, name + '_web.png'))
    res[name] = pg.evaluate(CHECK)
    print('SHOT', name, res[name])


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_hints', '0'); localStorage.removeItem('pc_hud_layout_v1'); } catch (e) {}")
    pg = ctx.new_page()
    errs, res = [], {}
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for name, pred in [('his_turn_before_read', BEFORE), ('his_turn_second_answer', AFTER)]:
        for seed in SEEDS:
            pg.goto(BASE + '?rules=v15&you=kickboxer&him=boxer&seed=' + seed + '&go=1&freeze=1')
            ready(pg)
            pg.evaluate('MMA.stepUntil(' + pred + ')')
            if pg.evaluate('((q) => !!(' + ATK + ') && (' + pred + ')(q))(MMA.U.q)'):
                print('FOUND', name, 'seed', seed)
                shot(pg, name, res)
                if name == 'his_turn_second_answer':
                    pg.hover('#right [data-tip="res:ANSWER"]')
                    pg.wait_for_timeout(400)
                    pg.screenshot(path=os.path.join(OUT, 'his_turn_answer_tooltip_web.png'))
                    print('SHOT his_turn_answer_tooltip')
                res[name + '_seed'] = seed
                break
    json.dump({'shots': res, 'errors': errs}, open(os.path.join(OUT, 'stills_web.json'), 'w'), indent=1)
    print('ERRORS', errs)
    b.close()
