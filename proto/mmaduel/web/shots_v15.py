"""V15MIX1 stills: headless Edge at 1920x1080 on the page playing rules v15 - the Guard offered as an answer, the Guard draining on
his turn, each style's meter mid-fight (4), a meter payoff in the fight log; each checked for nothing cut by the edges and no panel
over the men (shots.py's CHECK). python proto/mmaduel/web/shots_v15.py <out_dir> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8798/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shots.py'), encoding='utf8').read()
CHECK = src[src.index('CHECK = """') + 11: src.index('"""', src.index('CHECK = """') + 11)]
res = {}
def shot(pg, name, note=''):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(250)
    p = os.path.join(OUT, name + '.png'); pg.screenshot(path=p); res[name] = {**pg.evaluate(CHECK), 'note': note}; print(name, json.dumps(res[name]))
def bout(pg, you, him, seed):
    pg.goto(BASE + '?rules=v15&you=%s&him=%s&seed=%s&go=1&freeze=1' % (you, him, seed)); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
    pg.evaluate("MMA.U.speed = 40")
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    # 1 his turn: you answer, the Guard offered beside Basic Cover and the specialist cards (his attacks still hidden)
    bout(pg, 'kickboxer', 'boxer', 606)
    r = pg.evaluate("""MMA.stepUntil((q) => (q.t === 'read' || q.t === 'react') && q.st.plan.cards[q.k].tell === 'ATTACK' && q.st.f[q.pi].token > 0
        && q.st.plan.cards.filter((c) => c.tell === 'ATTACK').length >= 2 && q.st.f[q.pi].hand.some((i) => q.st.C[q.st.inst[i]].kind === 'REACTION'))""")
    shot(pg, '1_answer_guard_offered', r)
    g = pg.query_selector('#left .orow[data-tip="card:guard"]')
    if g: g.hover(); pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(OUT, '1b_guard_hover.png'))
    # 2 the Guard draining on his turn: the moment his second hit lands into your Guard (pool 3 -> 2 -> 1)
    done = False
    for s in [606, 607, 608, 609, 610, 611, 612, 613]:
        bout(pg, 'kickboxer', 'boxer', s)
        pg.evaluate("MMA.stepUntil((q, d) => d.log.filter((e) => e.t === 'GUARD_SOAK' && e.p === 0 && e.left === 1 && e.zone !== 'CONTROL').length > 0, 3000)")
        i = pg.evaluate("MMA.U.duel.log.findIndex((e) => e.t === 'GUARD_SOAK' && e.p === 0 && e.left === 1 && e.zone !== 'CONTROL')")
        if i >= 0:
            j = pg.evaluate("(() => { const L = MMA.U.duel.log; for (let k = %d; k < L.length; k++) if (L[k].t === 'DMG') return k; return %d; })()" % (i, i))
            pg.evaluate("MMA.showAt(%d)" % j); shot(pg, '2_guard_draining', 'seed %d event %d' % (s, j)); done = True; break
    if not done: print('no guard drain found')
    # 3-6 each style's meter mid-fight (you play the style; your meter at 1+ at your turn)
    for k, (you, him, seed) in enumerate([('boxer', 'kickboxer', 31), ('kickboxer', 'wrestler', 32), ('wrestler', 'bjj', 33), ('bjj', 'boxer', 34)]):
        found = False
        for s in range(seed, seed + 12):
            bout(pg, you, him, s)
            r = pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === 0 && (q.st.f[0].sigV || 0) >= 2 && q.st.round >= 2, 3000)")
            if r == 'commit':
                shot(pg, '%d_meter_%s' % (k + 3, you), 'seed %d' % s); found = True; break
        if not found:
            bout(pg, you, him, seed); pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.pi === 0 && (q.st.f[0].sigV || 0) >= 1, 3000)"); shot(pg, '%d_meter_%s' % (k + 3, you), 'fallback meter >= 1')
    # 7 a meter payoff in the fight log (your Combo chain adding damage)
    for s in range(40, 60):
        bout(pg, 'boxer', 'bjj', s)
        pg.evaluate("MMA.stepUntil((q, d) => d.log.filter((e) => e.t === 'METER_PAY' && e.p === 0 && e.kind === 'COMBO').length >= 2, 3000)")
        i = pg.evaluate("(() => { const L = MMA.U.duel.log; let n = 0; for (let k = 0; k < L.length; k++) if (L[k].t === 'METER_PAY' && L[k].p === 0 && L[k].kind === 'COMBO' && ++n === 2) { for (let j = k; j < L.length; j++) if (L[j].t === 'DMG') return j; return k; } return -1; })()")
        if i >= 0: pg.evaluate("MMA.showAt(%d)" % i); shot(pg, '7_meter_payoff_in_log', 'seed %d event %d' % (s, i)); break
    print('ERRORS', json.dumps(errs[:10]))
    b.close()
json.dump(res, open(os.path.join(OUT, 'checks.json'), 'w'), indent=1)
