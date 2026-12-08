"""MMAPORT4 (S607): the Puncher's Chance page's stills at the same moments as the game's (scripts/ui/mmaduel/PCStills4.gd): the same
fighters and bout numbers, the human seat answered by its own LOOKAHEAD (MMA.stepUntil). Headless Edge at 1920x1080, nothing on the
owner's screens.
  python proto/mmaduel/web/serve.py 8806   (the repo root, no cache)
  python docs/mmaport4/shots_web4.py docs/mmaport4 http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html"""
import sys, os
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html'
ONLY = sys.argv[3:]
READY = 'window.MMA && MMA.U.duel && MMA.U.q && !MMA.U.busy'


def want(n):
    return not ONLY or n in ONLY


def shot(pg, name, ms=0):
    if ms:
        pg.wait_for_timeout(ms)
    pg.screenshot(path=os.path.join(OUT, name + '_web.png'))
    print('SHOT', name)


def bout(pg, you, him, seed, pred):
    pg.goto(BASE + '?you=%s&him=%s&seed=%s&go=1' % (you, him, seed))
    pg.wait_for_function(READY, timeout=60000)
    pg.wait_for_timeout(600)
    if pred:
        pg.evaluate('MMA.stepUntil(' + pred + ')')
        pg.wait_for_timeout(400)


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_sound', 'off'); localStorage.removeItem('pc_hud_layout_v1'); sessionStorage.clear(); } catch (e) {}")
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    if want('intro') or want('menu') or want('settings'):
        pg.goto(BASE + '?you=boxer&him=kickboxer')
        pg.wait_for_selector('#menu .intro', timeout=30000)
        shot(pg, '1_intro', 2600)
        for _ in range(6):   # the intro takes a click (or two: the first can only skip its motion)
            pg.mouse.click(960, 540)
            pg.wait_for_timeout(900)
            if pg.query_selector('#menu .mmain'):
                break
        pg.wait_for_selector('#menu .mmain', state='attached', timeout=10000)
        shot(pg, '2_menu', 1400)
        pg.click('[data-go="settings"]')
        pg.wait_for_selector('#menu .mset', state='attached', timeout=10000)
        shot(pg, '3_settings', 1000)
    bout(pg, 'boxer', 'kickboxer', 606, None)
    if want('tape'):
        pg.evaluate('MMA.show.opening()')
        shot(pg, '7_tale_of_the_tape', 2400)
        pg.keyboard.press('Space')
        pg.wait_for_timeout(1500)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit')")
    pg.wait_for_timeout(1500)
    if want('pause'):
        pg.keyboard.press('Escape')
        shot(pg, '4_pause', 600)
        pg.keyboard.press('Escape')
    if want('punch'):
        pg.evaluate("MMA.show.impact(1, 'HEAD', 3, false)")
        shot(pg, '5_punch_landing', 120)
        pg.wait_for_timeout(800)
    if want('crit'):
        pg.evaluate("MMA.show.impact(1, 'HEAD', 5, true)")
        shot(pg, '9_crit', 220)
        pg.wait_for_timeout(1200)
    if want('roundcard'):
        bout(pg, 'bjj', 'boxer', 573, "() => MMA.U.duel.st.round >= 2 || !!MMA.U.duel.st.over")
        i = pg.evaluate("MMA.U.duel.log.findIndex((e) => e.t === 'ROUND_END')")
        if i >= 0:
            pg.evaluate('MMA.show.roundCard(%d)' % i)
            shot(pg, '8_round_card', 2600)
            pg.keyboard.press('Space')
        else:
            print('NO ROUND_END in this bout (it ended in round 1): no round card shot')
    if want('ground'):
        bout(pg, 'bjj', 'boxer', 633, "(q) => !!q.st.ground && q.t === 'commit'")
        shot(pg, '6_ground_from_above', 1500)
    if want('knockdown'):
        bout(pg, 'kickboxer', 'bjj', 100, "(q) => !!q.st.kd")
        shot(pg, '10_knockdown', 1000)
    if want('finish'):
        for m, you, him, seed in [('ko', 'kickboxer', 'boxer', 455), ('tko_body', 'bjj', 'boxer', 303), ('submission', 'bjj', 'boxer', 633), ('decision', 'bjj', 'boxer', 573)]:
            bout(pg, you, him, seed, '() => false')
            real = pg.evaluate('MMA.U.duel.st.over.method').lower()
            pg.evaluate('MMA.show.finish()')
            shot(pg, '11_finish_' + m + ('' if real == m else '_on_' + real), 3200)
    if want('gauntlet'):
        pg.goto(BASE + '?gauntlet=boxer&seed=606&freeze=1')
        pg.wait_for_selector('#gaunt .gfp', timeout=30000)
        shot(pg, '12_gauntlet_pick', 600)
        pg.click('[data-g=start]')
        pg.wait_for_function('MMA.U.q', timeout=60000)
        pg.evaluate('GAUNT.play()')
        pg.wait_for_function("GAUNT.G.scene === 'reward' || GAUNT.G.scene === 'end'", timeout=60000)
        shot(pg, '13_gauntlet_reward', 600)
    print('ERRORS', errs[:5])
    b.close()
