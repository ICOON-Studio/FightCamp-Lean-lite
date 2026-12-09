"""REVIEWFIX2 (S610) stills + clicks: headless Edge at 1920x1080 on the page, the REVIEW609 defects that show on screen
(1 the reach line, 3 the knockout log line, 4 the ground header, 7 SETTINGS at 1080, 9 the Cage Cut reward text) and the
clicks (5 add not swap, 6 rules on the pick screen, 8 the Gauntlet's rules, 10 a new bout No.). Same seeds and steps before
(main's page) and after (the branch). python docs/reviewfix2/shots_reviewfix2.py <out_dir> <before|after> <page_url>"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, SUF, BASE = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
res = {}
INIT = "try { localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_bouts', '5'); localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_coach', 'done'); sessionStorage.setItem('pc_intro_seen', '1'); } catch (e) {}"
CLICK = "(a) => { const e = document.createElement('span'); e.dataset.act = a; document.querySelector('#frame').appendChild(e); e.click(); e.remove(); }"


def shot(pg, name, extra=None):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(400)
    pg.screenshot(path=os.path.join(OUT, name + '_' + SUF + '.png'))
    res[name] = extra or {}
    print(name, json.dumps(res[name])[:600])


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=90000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')


def until(pg, pred):
    return pg.evaluate("(() => { const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()")


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    # 1 THE REACH LINE: standing at MID with a strike in hand that is legal only one range out (OFF RANGE)
    PRED1 = "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd && !q.st.clinch && q.st.range === 'MID' && q.st.f[q.pi].hand.some((i) => { const c = MMA.U.C.cards[q.st.inst[i]]; return c && c.kind === 'STRIKE' && c.ranges.length && !c.ranges.includes('MID'); })"
    for sd in range(200, 240):
        bout(pg, '?you=boxer&him=kickboxer&seed=' + str(sd))
        if until(pg, PRED1) and 'OFF RANGE' in pg.inner_text('#left'):
            break
    shot(pg, 'D1_reach_line', {'seed': sd, 'line': pg.inner_text('#left .rsent') if pg.query_selector('#left .rsent') else '', 'badge': pg.inner_text('#badge')})
    # 4 THE GROUND HEADER: your turn on the ground
    for sd in range(200, 240):
        bout(pg, '?you=wrestler&him=bjj&seed=' + str(sd))
        if until(pg, "(q) => q.t === 'commit' && !!q.st.ground && q.st.ground.top === q.pi"):
            break
    shot(pg, 'D4_ground_header', {'seed': sd, 'header': pg.inner_text('#hdr')})
    # 3 THE KNOCKOUT LINE: a bout that ends on a knockout, the end card hidden to read the log
    for sd in range(200, 260):
        bout(pg, '?you=boxer&him=kickboxer&seed=' + str(sd))
        pg.evaluate("MMA.stepUntil(() => false)")
        if pg.evaluate("/^(KO|TKO)/.test((MMA.U.duel.st.over || {}).method || '') && MMA.U.duel.log.some((e) => e.t === 'KNOCKDOWN')"):
            break
    pg.evaluate("document.querySelector('#end').classList.add('hidden')")
    shot(pg, 'D3_knockout_log', {'seed': sd, 'log': pg.evaluate("[...document.querySelectorAll('#flog .fl')].slice(-4).map((x) => x.innerText.replace(/\\s+/g, ' '))")})
    # 5 ADD, NOT SWAP: his head -> a card from the list, then a click on the first card the left panel offers
    bout(pg, '?you=boxer&him=bjj&seed=478084')
    until(pg, "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd")
    pg.evaluate(CLICK, 'tgt:head'); pg.evaluate(CLICK, 'pickadd:0')
    first = pg.evaluate("(() => { const e = document.querySelector('#left [data-act^=\"add:\"], #left [data-act^=\"alt:\"]'); return e ? e.dataset.act : null; })()")
    if first: pg.evaluate(CLICK, first)
    shot(pg, 'D5_add_not_swap', {'clicked': first, 'strip': pg.evaluate("MMA.U.draft.length"), 'focus': pg.evaluate("MMA.U.focus")})
    # 6 + 10 + 8: the pick screen (from the menu), a fighter, the TEST rules; then the Gauntlet's pick and its first tape
    pg.goto(BASE + '?you=boxer&him=wrestler'); pg.wait_for_selector('#menu [data-go="fight"]', timeout=30000); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('#menu [data-go=\"fight\"]').click()"); pg.wait_for_timeout(1200)
    pg.evaluate(CLICK, 'pick:him:fighter_bjj_technician'); n0 = pg.input_value('#seedIn')
    pg.evaluate(CLICK, 'rules:v19kd'); pg.wait_for_timeout(2500)
    d6 = pg.evaluate("({ pickShown: !document.querySelector('#pick').classList.contains('hidden'), menuOpen: !document.querySelector('#menu').classList.contains('closed'), him: MMA.U.pick && MMA.U.pick.him, rules: MMA.U.C.rulesKey, url: location.search })")
    shot(pg, 'D6_rules_in_place', d6)
    # 10: FIGHT on the shown number, play it out, PICK FIGHTERS -> the number shown now
    if d6['pickShown']:
        n1 = pg.input_value('#seedIn'); pg.evaluate(CLICK, 'fight'); pg.wait_for_function('MMA.U.duel && MMA.U.q', timeout=30000)
        pg.evaluate('MMA.U.speed = 8'); pg.evaluate("MMA.stepUntil(() => false)"); pg.evaluate(CLICK, 'picker'); pg.wait_for_timeout(500)
        res['D10_bout_number'] = {'fought': pg.evaluate('MMA.U.seed'), 'shown_after': pg.input_value('#seedIn'), 'before_rules_click': n0, 'shown_before_fight': n1}
    else:
        pg.goto(BASE + '?you=boxer&him=wrestler&seed=256496'); pg.wait_for_selector('#menu [data-go="fight"]', timeout=30000); pg.wait_for_timeout(600)
        pg.evaluate("document.querySelector('#menu [data-go=\"fight\"]').click()"); pg.wait_for_timeout(1200)
        pg.evaluate(CLICK, 'fight'); pg.wait_for_function('MMA.U.duel && MMA.U.q', timeout=30000)
        pg.evaluate('MMA.U.speed = 8'); pg.evaluate("MMA.stepUntil(() => false)"); pg.evaluate(CLICK, 'picker'); pg.wait_for_timeout(500)
        res['D10_bout_number'] = {'fought': pg.evaluate('MMA.U.seed'), 'shown_after': pg.input_value('#seedIn')}
    print('D10_bout_number', json.dumps(res['D10_bout_number']))
    # 8: the rules last tried are TEST 2.0 (the address); open the Gauntlet, read its pick screen, start: which rules its bout plays
    pg.goto(BASE + '?you=kickboxer&him=boxer&rules=v19kd'); pg.wait_for_selector('#menu [data-go="gauntlet"]', timeout=30000); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('#menu [data-go=\"gauntlet\"]').click()"); pg.wait_for_timeout(1500)
    g = {'pick_says': pg.evaluate("(() => { const e = document.querySelector('#gaunt .grules'); return e ? e.innerText.replace(/\\s+/g, ' ') : null; })()")}
    shot(pg, 'D8_gauntlet_pick', g)
    pg.evaluate("document.querySelector('#gaunt [data-g=\"start\"]').click()"); pg.wait_for_function('MMA.U.duel', timeout=30000); pg.wait_for_timeout(1500)
    g['bout_rules'] = pg.evaluate('MMA.U.C.rulesKey'); res['D8_gauntlet_pick'] = g
    print('D8', json.dumps(g))
    # 9 CAGE CUT'S REWARD TEXT: the bout played out, the reward scene with Cage Cut in the offer
    pg.evaluate('MMA.U.speed = 8'); pg.evaluate('GAUNT.play()'); pg.wait_for_timeout(800)
    pg.evaluate("(() => { const G = GAUNT.G; if (G.scene !== 'reward') return; if (!G.offer.cards.includes('cage_cut')) G.offer.cards[0] = 'cage_cut'; GAUNT.draw(); })()"); pg.wait_for_timeout(400)
    d9 = pg.evaluate("""(() => { const out = []; for (const e of document.querySelectorAll('#gaunt .gpick')) { const d = e.querySelector('.gdoes'), t = e.querySelector('.gtake'), r = t.getBoundingClientRect();
      out.push({ text: d.innerText, cut: d.scrollHeight > d.clientHeight + 1, takeBottom: Math.round(r.bottom) }); } return { scene: GAUNT.G.scene, cards: out }; })()""")
    shot(pg, 'D9_reward_text', d9)
    # 7 SETTINGS AT 1080: every row inside the screen, nothing below 1080
    pg.goto(BASE + '?you=boxer&him=wrestler'); pg.wait_for_selector('#menu [data-go="settings"]', timeout=30000); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('#menu [data-go=\"settings\"]').click()"); pg.wait_for_timeout(1500)
    d7 = pg.evaluate("""(() => { const rows = [...document.querySelectorAll('#menu .srow')].map((r) => { const b = r.getBoundingClientRect(); return [r.querySelector('b').innerText, Math.round(b.top), Math.round(b.bottom)]; });
      return { rows, below1080: rows.filter((r) => r[2] > 1080).map((r) => r[0]) }; })()""")
    shot(pg, 'D7_settings_1080', d7)
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_' + SUF + '.json'), 'w'), indent=1)
