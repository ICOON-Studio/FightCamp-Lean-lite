"""MMAPORT3 (S607): the Puncher's Chance page's stills at the same moments as the Godot screen's (scripts/ui/mmaduel/PCStills.gd):
the same fighters, bout numbers and rule sets, the human seat answered by its own LOOKAHEAD (MMA.stepUntil) up to the moment.
Headless Edge at 1920x1080, nothing on the owner's screens.
  python proto/mmaduel/web/serve.py 8806   (the repo root, no cache)
  python docs/mmaport3/shots_web.py docs/mmaport3 http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html"""
import sys, os
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html'
FIRST_TGT = "(() => { const r = document.querySelector('.hrow:not(.off)'); return r ? r.dataset.act : null; })()"


def shot(pg, name):
    pg.mouse.move(960, 1076)
    pg.wait_for_timeout(350)
    pg.screenshot(path=os.path.join(OUT, name + '_web.png'))
    print('SHOT', name)


def ready(pg):
    pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q !== undefined && !MMA.U.busy', timeout=30000)


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_hints', '0'); localStorage.removeItem('pc_hud_layout_v1'); } catch (e) {}")
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    # 1 the pick screen
    pg.goto(BASE + '?you=boxer&him=bjj&seed=606')
    pg.wait_for_selector('.fpick')
    shot(pg, '1_pick')
    # 2 your turn (HINT off): the target list
    pg.goto(BASE + '?you=boxer&him=bjj&seed=606&go=1&freeze=1')
    ready(pg)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit')")
    shot(pg, '2_your_turn')
    # 3 PICK A CARD (the first target that reaches)
    act = pg.evaluate(FIRST_TGT)
    pg.click('[data-act="' + act + '"]')
    shot(pg, '3_pick_a_card')
    # 4 a card placed with HINT on
    pg.click('[data-act="cancelpick"]')
    pg.click('[data-act="hint"]')
    pg.click('[data-act="' + act + '"]')
    shot(pg, '4_card_placed_hint_on')
    pg.click('[data-act="hint"]')
    # 5 his turn, the ? strip
    pg.goto(BASE + '?you=boxer&him=bjj&seed=606&go=1&freeze=1')
    ready(pg)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'read' && q.k === 0 && q.st.plan.cards.length >= 2 && q.st.plan.cards.every(c => !c.revealed) && q.st.plan.cards.some(c => c.tell === 'ATTACK') && q.st.f[q.pi].reads > 0)")
    shot(pg, '5_his_turn_q_strip')
    # 6 after a Read: the first attack ? uncovered, the answers
    slot = pg.evaluate("(() => { const q = MMA.U.q; const s = q.st.plan.cards.find(c => c.tell === 'ATTACK' && !c.revealed); return s.start; })()")
    pg.click('[data-act="read:' + str(slot) + '"]')
    pg.wait_for_function('!MMA.U.busy && MMA.U.q && MMA.U.q.st.plan && MMA.U.q.st.plan.cards.some(c => c.readBy)', timeout=30000)
    shot(pg, '6_after_read_answers')
    # 9 HOW TO PLAY
    pg.click('#helpBtn')
    shot(pg, '9_how_to_play')
    pg.click('[data-help="close"]')
    # 8 EDIT HUD: the fight log moved -200 / +40, your panel scaled x3 (wheel)
    pg.keyboard.press('KeyE')
    pg.wait_for_selector('#hudLayer .hbox')
    bx = pg.query_selector('#hudLayer .hbox[data-id="flog"]').bounding_box()
    cx, cy = bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2
    pg.mouse.move(cx, cy)
    pg.mouse.down()
    pg.mouse.move(cx - 100, cy + 20, steps=4)
    pg.mouse.move(cx - 200, cy + 40, steps=4)
    pg.mouse.up()
    by = pg.query_selector('#hudLayer .hbox[data-id="pYou"]').bounding_box()
    pg.mouse.move(by['x'] + by['width'] / 2, by['y'] + by['height'] / 2)
    for _ in range(3):
        pg.mouse.wheel(0, -100)
        pg.wait_for_timeout(120)
    pg.wait_for_timeout(300)
    pg.screenshot(path=os.path.join(OUT, '8_edit_hud_web.png'))
    print('SHOT 8_edit_hud')
    pg.evaluate('HUD.reset()')
    pg.keyboard.press('KeyE')
    # 10 the end screen
    pg.evaluate('MMA.stepUntil(() => false)')
    pg.wait_for_selector('#end:not(.hidden) .ebox')
    shot(pg, '10_end')
    # 7 TEST 1.5: his attack, the Guard offered
    pg.goto(BASE + '?rules=v15&you=kickboxer&him=boxer&seed=77&go=1&freeze=1')
    ready(pg)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'read' && q.st.plan.cards[q.k].tell === 'ATTACK' && q.st.f[q.pi].token > 0)")
    shot(pg, '7_guard_test15')
    print('ERRORS', errs)
    b.close()
