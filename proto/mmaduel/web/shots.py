"""MMAWEB1 stills: headless Edge at 1920x1080 on the page, the seven states the brief asks for, each checked for
nothing cut by the edges and no panel over the men. python proto/mmaduel/web/shots.py <out_dir> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
CHECK = """(() => { const f = document.querySelector('#frame').getBoundingClientRect(), bad = [];
  for (const e of document.querySelectorAll('#frame *')) { const b = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (!b.width || !b.height || cs.display === 'none' || cs.visibility === 'hidden' || e.closest('.hidden') || e.closest('svg') || e.closest('#fxlayer')) continue;
    if (e.closest('.olist') || e.closest('.slot') || e.closest('.orow')) continue;
    if (b.right > f.right + 1 || b.bottom > f.bottom + 1 || b.left < f.left - 1 || b.top < f.top - 1) bad.push((e.id || e.className || e.tagName) + ' ' + Math.round(b.right) + 'x' + Math.round(b.bottom)); }
  const men = { x0: 640, x1: 1280, y0: 236, y1: 600 }, over = [];
  for (const sel of ['#badge', '#range', '.tip', '#left', '#right', '.pan', '#mid']) for (const e of document.querySelectorAll(sel)) { const b = e.getBoundingClientRect();
    if (!b.width || getComputedStyle(e).display === 'none') continue;
    if (b.left < men.x1 && b.right > men.x0 && b.top < men.y1 && b.bottom > men.y0 && sel !== '#range') over.push(sel); }
  let clipped = 0; for (const r of document.querySelectorAll('.panel .orow, .panel .hrow')) { const p = r.closest('.panel').getBoundingClientRect(), b = r.getBoundingClientRect();
    if (b.bottom > p.bottom - 2 || b.right > p.right - 2) clipped++;
    for (const btn of r.closest('.panel').querySelectorAll('.pbtns .btn')) { const c = btn.getBoundingClientRect(); if (c.top < b.bottom && c.bottom > b.top && c.left < b.right && c.right > b.left) clipped++; } }
  return { bad: bad.slice(0, 8), over, clipped }; })()"""
res = {}
def shot(pg, name):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(250)
    p = os.path.join(OUT, name + '.png'); pg.screenshot(path=p); res[name] = pg.evaluate(CHECK); print(name, json.dumps(res[name]))
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    # 1 the pick screen
    pg.goto(BASE + '?you=wrestler&him=kickboxer&seed=424242'); pg.wait_for_selector('.fpick'); shot(pg, '1_pick')
    # 2 a fresh round, his strip all ? (the first card of his turn, nothing read yet)
    pg.goto(BASE + '?you=boxer&him=bjj&seed=606&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
    pg.evaluate("MMA.U.speed = 4")
    pg.evaluate("MMA.stepUntil((q) => q.t === 'read' && q.k === 0 && q.st.plan.cards.length >= 2 && q.st.plan.cards.every(c => !c.revealed) && q.st.plan.cards.some(c => c.tell === 'ATTACK') && q.st.f[q.pi].reads > 0)")
    shot(pg, '2_his_turn_all_q')
    # 3 a Read uncovering a slot: click the first ? of an attack
    print('state2', pg.evaluate('MMA.U.q && MMA.U.q.t'))
    pg.click('.slot.q.click.atk' if pg.query_selector('.slot.q.click.atk') else '.slot.q.click'); pg.wait_for_function('!MMA.U.busy && MMA.U.q && MMA.U.q.st.plan && MMA.U.q.st.plan.cards.some(c => c.readBy)', timeout=20000)
    shot(pg, '3_read_uncovers')
    # 4 a reaction choice with odds: his attack uncovered, your answers with FULL / PARTIAL
    pg.evaluate("MMA.stepUntil((q) => (q.t === 'read' || q.t === 'react') && q.st.plan.cards[q.k].revealed && q.st.plan.cards[q.k].tell === 'ATTACK' && q.st.f[q.pi].token > 0 && q.st.plan.cards[q.k].readBy)")
    shot(pg, '4_answer_with_odds')
    # 5 a ground position (your turn on the mat)
    pg.goto(BASE + '?you=bjj&him=wrestler&seed=77&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
    r = pg.evaluate("MMA.stepUntil((q) => q.t === 'commit' && q.st.ground && q.st.ground.pos !== 'OPEN_GUARD')")
    if r == 'commit':
        rows = pg.query_selector_all('#left .hrow:not(.off)')
        if rows: rows[0].click(); pg.wait_for_timeout(150)
    shot(pg, '5_ground')
    h = pg.query_selector('#left .orow'); 
    if h: h.hover(); pg.wait_for_timeout(200); pg.screenshot(path=os.path.join(OUT, 'x_hover_tip.png'))
    # 6 a knockdown
    seeds = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]
    for s in seeds:
        pg.goto(BASE + '?you=boxer&him=kickboxer&seed=%d&go=1&freeze=1' % s); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
        pg.evaluate("MMA.stepUntil((q, d) => d.log.some(e => e.t === 'KNOCKDOWN'))")
        i = pg.evaluate("MMA.find('KNOCKDOWN')")
        if i >= 0:
            pg.evaluate("MMA.showAt(%d)" % i); shot(pg, '6_knockdown'); break
    # 7 the end screen
    pg.goto(BASE + '?you=kickboxer&him=boxer&seed=2024&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
    pg.evaluate("MMA.stepUntil(() => false)"); pg.wait_for_selector('#end:not(.hidden)'); shot(pg, '7_end')
    print('ERRORS', json.dumps(errs[:10]))
    b.close()
json.dump(res, open(os.path.join(OUT, 'checks.json'), 'w'), indent=1)
