"""DEADTURN2 still, the page (headless Edge 1920x1080): python docs/deadturn2/shots_web.py <base_url> <out_dir>
turn_v18_web.png: a standing turn on TEST 1.8 (?rules=v18) where a card in your hand is one range out of its reach - it shows
OFF RANGE +1 BREATH and its lower hit %; tip_v18_web.png: the card's hover panel with the off-range row. Prints BOUNDS (any element
of the panels below 1080) and the tagged rows."""
import sys, os
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
INIT = "try { localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_howto_seen', '1'); localStorage.setItem('pc_bouts', '3'); } catch (e) {}"
BOUNDS = """(() => { let n = 0, w = []; for (const e of document.querySelectorAll('#left *, #right *')) { const r = e.getBoundingClientRect();
  if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && (r.bottom > 1081 || r.right > 1921)) { n++; if (w.length < 3) w.push(e.className + ' ' + Math.round(r.bottom)); } } return n + ' ' + w.join(' | '); })()"""
# a turn of yours, standing, with a hand strike that reaches one range out (deadturn2/rc.mjs stretch, written inline)
PRED = """(q) => { if (q.t !== 'commit' || q.pi !== 0 || q.st.ground || q.st.actNo < 2) return false;
  const O = ['LONG', 'MID', 'CLOSE'], r = q.st.clinch ? 'CLOSE' : q.st.range, i = O.indexOf(r);
  return q.st.f[0].hand.some((iid) => { const c = q.st.C[q.st.inst[iid]]; return c.kind === 'STRIKE' && c.ranges.length && !c.ranges.includes(r) && c.ranges.some((x) => Math.abs(O.indexOf(x) - i) === 1) && q.st.f[0].sta >= c.sta + 1; }); }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    for you, him in [('boxer', 'kickboxer'), ('kickboxer', 'boxer'), ('boxer', 'wrestler')]:
        found = False
        for s in range(1, 12):
            ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT); pg = ctx.new_page()
            pg.goto(BASE + '?you=%s&him=%s&seed=DEADTURN2_%d&go=1&fast=1&rules=v18' % (you, him, s))
            pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
            pg.evaluate('MMA.stepUntil(%s)' % PRED); pg.wait_for_timeout(600)
            if pg.query_selector('#left .oif') and 'OFF RANGE' in pg.inner_text('#left'): found = True; break
            ctx.close()
        if found: break
    pg.mouse.move(5, 5); pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(OUT, 'turn_v18_web.png'))
    print('RULES', pg.evaluate('MMA.U.C.rules.rangeCost && JSON.stringify(MMA.U.C.rules.rangeCost)'), 'version', pg.evaluate('MMA.U.duel.st.range'))
    print('turn BOUNDS', pg.evaluate(BOUNDS))
    rows = [e.inner_text().replace(chr(10), ' / ') for e in pg.query_selector_all('#left .orow') if 'OFF RANGE' in e.inner_text()]
    print('TAGGED', rows)
    el = [e for e in pg.query_selector_all('#left .orow') if 'OFF RANGE' in e.inner_text()]
    if el:
        el[0].hover(); pg.wait_for_timeout(700); pg.screenshot(path=os.path.join(OUT, 'tip_v18_web.png')); print('tip BOUNDS', pg.evaluate(BOUNDS))
    b.close()
