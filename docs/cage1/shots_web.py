"""CAGE1 stills, the page (headless Edge 1920x1080): python docs/cage1/shots_web.py <base_url> <out_dir>
cage1_v19_web.png / cage1tip_v19_web.png: TEST 1.9 (?rules=v19), a turn with a man on the cage at 1 point, and the CAGE status hover;
cage3_v19_web.png / cage3tip_v19_web.png: the same at 3 (the pin); cut_v19_web.png: the Cage Cut card's hover in your hand.
Prints BOUNDS (any element of the panels past 1920x1080), the chip text and the hover text."""
import sys, os
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
INIT = "try { localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_bouts', '3'); } catch (e) {}"
BOUNDS = """(() => { let n = 0, w = []; for (const e of document.querySelectorAll('#left *, #right *, .tip, #tip')) { const r = e.getBoundingClientRect();
  if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && (r.bottom > 1081 || r.right > 1921)) { n++; if (w.length < 3) w.push(e.className + ' ' + Math.round(r.bottom)); } } return n + ' ' + w.join(' | '); })()"""
def at(n): return "(q) => q.t === 'commit' && q.pi === 0 && !q.st.ground && q.st.cage.on >= 0 && q.st.cage.n >= %d" % n
CUT = "(q) => q.t === 'commit' && q.pi === 0 && !q.st.ground && q.st.f[0].hand.some((i) => q.st.inst[i] === 'cage_cut')"
def find(b, pred, you, him, tries, tag):
    for s in range(1, tries):
        ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT); pg = ctx.new_page()
        pg.goto(BASE + '?you=%s&him=%s&seed=CAGE1_%s_%d&go=1&fast=1&rules=v19' % (you, him, tag, s))
        pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
        if pg.evaluate('MMA.stepUntil(%s)' % pred) == 'commit': pg.wait_for_timeout(700); return ctx, pg, s
        ctx.close()
    return None, None, None
def chip(pg, name, tipname):
    pg.mouse.move(5, 5); pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(OUT, name + '.png'))
    print(name, 'cage', pg.evaluate('JSON.stringify(MMA.U.duel.st.cage)'), 'rules', pg.evaluate('JSON.stringify(MMA.U.C.rules.cageBite)'), 'BOUNDS', pg.evaluate(BOUNDS))
    el = [e for e in pg.query_selector_all('[data-tip="res:CAGE"]') if 'ON THE CAGE' in e.inner_text()]
    print('  chip', [e.inner_text() for e in el])
    if el:
        el[0].hover(); pg.wait_for_timeout(800); pg.screenshot(path=os.path.join(OUT, tipname + '.png'))
        print('  tip', pg.evaluate("(() => { const t = document.querySelector('#tip, .tip'); return t ? t.innerText.replace(/\\n/g, ' / ') : '-'; })()"), 'BOUNDS', pg.evaluate(BOUNDS))
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx, pg, s = find(b, at(1), 'boxer', 'kickboxer', 20, 'a')
    if pg: print('seed', s); chip(pg, 'cage1_v19_web', 'cage1tip_v19_web'); ctx.close()
    for you, him in [('boxer', 'kickboxer'), ('wrestler', 'kickboxer'), ('boxer', 'bjj'), ('kickboxer', 'boxer')]:
        ctx, pg, s = find(b, at(3), you, him, 25, 'p' + you)
        if pg: print('pin seed', you, him, s); chip(pg, 'cage3_v19_web', 'cage3tip_v19_web'); ctx.close(); break
    else: print('NO PIN FOUND')
    ctx, pg, s = find(b, CUT, 'boxer', 'kickboxer', 20, 'c')
    if pg:
        rows = [e for e in pg.query_selector_all('#left .orow, #left [data-tip]') if 'Cage Cut' in e.inner_text() or 'CAGE CUT' in e.inner_text()]
        print('cut rows', [r.inner_text().replace(chr(10), ' / ') for r in rows[:2]])
        if rows: rows[0].hover(); pg.wait_for_timeout(800)
        pg.screenshot(path=os.path.join(OUT, 'cut_v19_web.png')); print('cut BOUNDS', pg.evaluate(BOUNDS))
        print('  tip', pg.evaluate("(() => { const t = document.querySelector('#tip, .tip'); return t ? t.innerText.replace(/\\n/g, ' / ') : '-'; })()"))
    b.close()
