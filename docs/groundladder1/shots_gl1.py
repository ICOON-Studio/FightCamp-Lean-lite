"""GROUNDLADDER1 page stills: headless Edge at 1920x1080 (nothing opens on a screen), TEST 2.1, the ground in open guard, half
guard and mount, one standing (no ladder), and his ? on the ground with tellGround on (the word). Measures the stage cover (HUDCLEAN1's
MEASURE) and the ladder's own share. python docs/groundladder1/shots_gl1.py <out_dir> <page_url>"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, BASE = sys.argv[1], sys.argv[2]
SUF = 'page'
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

LAD = r"""(() => { const top = document.querySelector('#top').getBoundingClientRect(), bd = document.querySelector('#board').getBoundingClientRect(), fr = document.querySelector('#frame').getBoundingClientRect();
  const g = document.querySelector('#gladder'); if (!g || g.classList.contains('hidden')) return { shown: false };
  const area = fr.width * (bd.top - top.bottom), bx = [...g.querySelectorAll('.glb')].map((e) => e.getBoundingClientRect());
  const r = g.getBoundingClientRect();
  return { shown: true, boxesPct: +(100 * bx.reduce((s, b) => s + b.width * b.height, 0) / area).toFixed(2), stripPct: +(100 * r.width * r.height / area).toFixed(2), rect: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], lit: (g.querySelector('.glp.on') || {}).innerText || '', text: g.innerText.replace(/\s+/g, ' ').slice(0, 300) }; })()"""


def shot(pg, name, extra=None):
    pg.mouse.move(960, 1076)
    pg.wait_for_timeout(900)
    pg.screenshot(path=os.path.join(OUT, name + '_' + SUF + '.png'))
    res[name] = dict(extra or {}, measure=pg.evaluate(MEASURE), cut=pg.evaluate(CUT), ladder=pg.evaluate(LAD))
    print(name, json.dumps(res[name])[:900])


def bout(pg, q):
    pg.goto(BASE + q + '&rules=v19t21&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=90000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')
    pg.wait_for_timeout(1200)


def until(pg, pred):
    return pg.evaluate("(() => { const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()")


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080}); ctx.add_init_script(INIT)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for nm, pos in [('open_guard', "(q.st.ground.pos === 'OPEN_GUARD' || q.st.ground.pos === 'CLOSED_GUARD')"), ('half_guard', "q.st.ground.pos === 'HALF_GUARD'"), ('mount', "q.st.ground.pos === 'MOUNT'")]:
        got = None
        for sd in range(400, 480):
            for pair in ['?you=wrestler&him=bjj', '?you=bjj&him=wrestler']:
                bout(pg, pair + '&seed=' + str(sd))
                if until(pg, "(q) => q.t === 'commit' && !!q.st.ground && " + pos):
                    got = sd; break
            if got is not None:
                break
        pg.wait_for_timeout(4000)
        shot(pg, nm, {'seed': got})
    for sd in range(400, 440):
        bout(pg, '?you=boxer&him=wrestler&seed=' + str(sd))
        if until(pg, "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd && !q.st.clinch && q.st.range === 'MID'"):
            break
    shot(pg, 'standing', {'seed': sd})
    # his ? on the ground with the word (rules.tellGround on for this still only)
    for sd in range(400, 480):
        bout(pg, '?you=wrestler&him=bjj&seed=' + str(sd))
        pg.evaluate('MMA.U.C.rules.tellGround = 1')
        if until(pg, "(q) => (q.t === 'react' || q.t === 'read') && !!q.st.ground && q.st.plan && q.st.plan.cards.some((s) => s.tell === 'ATTACK' && !s.revealed && ['SUB', 'GROUND'].includes(q.st.C[q.st.inst[s.iid]].kind))"):
            break
    pg.wait_for_timeout(3000)
    shot(pg, 'word_tg', {'seed': sd, 'tells': pg.evaluate("[...document.querySelectorAll('.tell')].map((e) => e.innerText)")})
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_page.json'), 'w'), indent=1)
