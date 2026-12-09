"""HUDCLEAN1 (S610) stills: headless Edge at 1920x1080 on the fight page - LONG, MID, CLOSE, the ground (+ after: the LOG modal open
and a card hover). Also measures the share of the stage (between the top bar and the bottom panel) covered by panels and the men's
height. python docs/hudclean1/shots_hudclean1.py <out_dir> <before|after> <page_url>"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, SUF, BASE = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
res = {}
INIT = "try { localStorage.setItem('pc_intro', 'off'); localStorage.setItem('pc_bouts', '5'); localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_coach', 'done'); sessionStorage.setItem('pc_intro_seen', '1'); } catch (e) {}"
# coverage: the stage band = from the bottom of #top to the top of #board; panels = every visible element drawn over it that is not
# the stage itself (the ring, the men, the click zones, the fx). Sampled on a 20 px grid with elementsFromPoint.
MEASURE = r"""(() => { const fr = document.querySelector('#frame').getBoundingClientRect(), top = document.querySelector('#top').getBoundingClientRect(),
  bd = document.querySelector('#board').getBoundingClientRect(), y0 = top.bottom, y1 = bd.top, hits = {}; let n = 0, cov = 0;
  const STAGE = (e) => !!e.closest('#stage, .stage-svg, #ringbg, #arena, #fxlayer, .mat-svg') || e.id === 'stagebox' || e.id === 'frame' || e === document.body || e === document.documentElement;
  for (let y = y0 + 5; y < y1; y += 20) for (let x = 5; x < fr.width; x += 20) { n++;
    const es = document.elementsFromPoint(x, y).filter((e) => { const c = getComputedStyle(e); return c.visibility !== 'hidden' && +c.opacity > 0.05 && c.pointerEvents !== 'none' || (e.closest('#flog, #left, #badge, .panel, .chips, .sigrow, .tip, #tip') && c.visibility !== 'hidden'); });
    const p = es.find((e) => !STAGE(e)); if (p) { cov++; const k = (p.closest('[id]') || p).id || p.className; hits[k] = (hits[k] || 0) + 1; } }
  const men = [...document.querySelectorAll('.zones')].map((g) => { const r = [...g.querySelectorAll('rect.zs')].map((e) => e.getBoundingClientRect()), c = [...g.querySelectorAll('circle.zs')].map((e) => e.getBoundingClientRect()); if (!r.length) return null; const top = c.length ? Math.min(...c.map((b) => b.top + b.height * 0.25)) : Math.min(...r.map((b) => b.top)), bot = Math.max(...r.map((b) => b.bottom)); return [g.getAttribute('class'), Math.round(top), Math.round(bot), Math.round(bot - top)]; }).filter(Boolean);
  return { band: [Math.round(y0), Math.round(y1)], coverPct: +(100 * cov / n).toFixed(1), by: Object.fromEntries(Object.entries(hits).sort((a, b) => b[1] - a[1]).slice(0, 8)), men: men.slice(0, 6) }; })()"""
CUT = r"""(() => { const f = document.querySelector('#frame').getBoundingClientRect(), bad = [];
  for (const e of document.querySelectorAll('#frame .panel, #frame .orow, #frame #flog, #frame .btn, #frame .modal, #tip')) { const b = e.getBoundingClientRect();
    if (!b.width || getComputedStyle(e).display === 'none') continue;
    if (b.bottom > f.bottom + 1 || b.right > f.right + 1) bad.push((e.id || e.className) + ' ' + Math.round(b.bottom)); }
  return bad.slice(0, 6); })()"""


def shot(pg, name, extra=None, move=True):
    if move:
        pg.mouse.move(960, 1076)
    pg.wait_for_timeout(700)
    pg.screenshot(path=os.path.join(OUT, name + '_' + SUF + '.png'))
    res[name] = dict(extra or {}, measure=pg.evaluate(MEASURE), cut=pg.evaluate(CUT))
    print(name, json.dumps(res[name])[:700])


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=90000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')
    pg.wait_for_timeout(1500)


def until(pg, pred):
    return pg.evaluate("(() => { const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()")


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for rg in ['LONG', 'MID', 'CLOSE']:
        for sd in range(300, 340):
            bout(pg, '?you=boxer&him=wrestler&seed=' + str(sd))
            if until(pg, "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd && !q.st.clinch && q.st.range === '" + rg + "'"):
                break
        shot(pg, rg.lower(), {'seed': sd})
    for sd in range(300, 340):
        bout(pg, '?you=wrestler&him=bjj&seed=' + str(sd))
        if until(pg, "(q) => q.t === 'commit' && !!q.st.ground"):
            break
    pg.wait_for_timeout(5000)
    shot(pg, 'ground', {'seed': sd})
    # the click zones drawn (a debug look, not the game's): they must sit on the men
    for sd in range(300, 340):
        bout(pg, '?you=boxer&him=wrestler&seed=' + str(sd))
        if until(pg, "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd && !q.st.clinch && q.st.range === 'MID'"):
            break
    pg.add_style_tag(content='.zone .zs{stroke:#0f0 !important;stroke-width:3 !important;fill:rgba(0,255,0,.12) !important}')
    shot(pg, 'zones_debug', {'seed': sd})
    # a Guard up (his turn after your Guard, or yours after his)
    for sd in range(300, 360):
        bout(pg, '?you=kickboxer&him=boxer&seed=' + str(sd))
        if until(pg, "(q) => (q.st.f[0].gZ || q.st.f[1].gZ) && (q.t === 'read' || q.t === 'react' || q.t === 'commit')"):
            break
    shot(pg, 'guard', {'seed': sd, 'meter': pg.evaluate("(document.querySelector('#gmeter:not(.hidden)') || {}).innerText || ''")})
    if SUF == 'after':
        pg.keyboard.press('l'); shot(pg, 'log_modal', {'open': pg.evaluate("!!document.querySelector('#flog.open')")})
        pg.keyboard.press('Escape')
        for sd in range(300, 340):
            bout(pg, '?you=wrestler&him=bjj&seed=' + str(sd))
            if until(pg, "(q) => q.t === 'commit' && !!q.st.ground && q.st.ground.top === q.pi && q.st.f[q.pi].hand.some((i) => q.st.inst[i] === 'guard_pass')"):
                break
        c = pg.query_selector('#left .orow[data-tip="card:guard_pass"] .on') or pg.query_selector('#left [data-tip^="card:"]')
        if c:
            bb = c.bounding_box(); pg.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
            shot(pg, 'hover', {'tip': pg.evaluate("(document.querySelector('.tip:not(.phint)') || {}).innerText || ''")[:400]}, move=False)
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_' + SUF + '.json'), 'w'), indent=1)
