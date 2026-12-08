"""REVIEWFIX1 (S608) stills: headless Edge at 1920x1080, the states behind D1 (his open card in the log), D4 (a card refused in
his guard + the position box), D5 (a fizzle line in the log) and D6 (YOUR CARDS read after a strip card). Same seeds and states
before / after (run once on main's page, once on the branch's). Each still checked for nothing cut by the frame.
python proto/mmaduel/web/shots_fix1.py <out_dir> <suffix: before|after> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, SUF = sys.argv[1], sys.argv[2]
BASE = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
CUT = """(() => { const f = document.querySelector('#frame').getBoundingClientRect(), bad = [];
  for (const e of document.querySelectorAll('#frame .panel, #frame .orow, #frame #flog, #frame .btn')) { const b = e.getBoundingClientRect();
    if (!b.width || getComputedStyle(e).display === 'none') continue;
    if (b.bottom > f.bottom + 1 || b.right > f.right + 1) bad.push((e.id || e.className) + ' ' + Math.round(b.bottom)); }
  return bad.slice(0, 6); })()"""
LOG = "(() => { const l = document.querySelector('#flog'); return l ? [...l.querySelectorAll('.fl')].slice(-4).map(x => x.innerText.replace(/\\s+/g, ' ')) : []; })()"
res = {}


def shot(pg, name):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(300)
    p = os.path.join(OUT, name + '_' + SUF + '.png'); pg.screenshot(path=p)
    res[name] = {'cut': pg.evaluate(CUT), 'log': pg.evaluate(LOG)}
    print(name, json.dumps(res[name]))


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')


def find(pg, pair, pred, seeds=range(100, 130)):
    """the first seed of this pairing where pred(q, duel) holds; returns the seed (the same on main and the branch: the engine is unchanged)"""
    for sd in seeds:
        bout(pg, pair + '&seed=' + str(sd))
        if pg.evaluate("(() => { const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()"):
            print('  seed', sd); return sd
    print('  NOT FOUND', pair); return None


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    # D1: his turn, an ATTACK card waiting for your answer, not Read - the log's last line
    bout(pg, '?you=wrestler&him=kickboxer&seed=424242')
    pg.evaluate("MMA.stepUntil((q) => (q.t === 'read' || q.t === 'react') && q.k >= 1 && !q.st.plan.cards[q.k].revealed && q.st.plan.cards[q.k].tell === 'ATTACK')")
    shot(pg, 'D1_log_his_card')
    # D4: you on top in his guard, YOUR CARDS open - a card that needs past his guard
    find(pg, '?you=wrestler&him=bjj', "(q) => q.t === 'commit' && q.st.ground && q.st.ground.top === q.pi && /GUARD$/.test(q.st.ground.pos) && q.st.f[q.pi].hand.some((i) => { const c = MMA.U.C.cards[q.st.inst[i]]; return c && c.source_positions.every((x) => /^(SIDE_CONTROL|MOUNT|BACK_CONTROL)_TOP$/.test(x)); })")
    pg.evaluate("(() => { const e = document.createElement('span'); e.dataset.act = 'hand'; document.querySelector('#frame').appendChild(e); e.click(); e.remove(); })()")
    shot(pg, 'D4_guard_top_refusal')
    # D5: the log right after a fizzle (the fizzle is among the last events shown)
    find(pg, '?you=boxer&him=bjj', "(q, d) => { const L = d.log; for (let i = L.length - 1; i >= Math.max(0, L.length - 4); i--) if (L[i].t === 'FIZZLE') return true; return false; }")
    shot(pg, 'D5_fizzle_line')
    # D6: standing at CLOSE, a step back on the strip, then his head / body / legs clicked until the "nothing reaches" panel shows
    PRED6 = "(q) => q.t === 'commit' && !q.st.ground && !q.st.kd && !q.st.clinch && q.st.range === 'CLOSE' && q.st.f[q.pi].hand.concat(q.st.f[q.pi].basics).some((i) => { const c = MMA.U.C.cards[q.st.inst[i]]; return c && c.kind === 'MOVE' && c.dir === 'AWAY'; })"
    TRY6 = """(t) => { const U = MMA.U, q = U.q; if (!q || q.t !== 'commit') return false;
      const st = q.st, f = st.f[q.pi], C = U.C.cards;
      U.draft = []; U.msg = null; U.pickT = null;
      const iid = f.hand.concat(f.basics).find((i) => { const c = C[st.inst[i]]; return c && c.kind === 'MOVE' && c.dir === 'AWAY'; });
      U.draft.push({ iid, zone: null, target: 'floor' });
      const e = document.createElement('span'); e.dataset.act = 'tgt:' + t; document.querySelector('#frame').appendChild(e); e.click(); e.remove();
      return /nothing reaches/i.test(document.querySelector('#frame').innerText); }"""
    got = False
    for sd in range(100, 140):
        bout(pg, '?you=boxer&him=kickboxer&seed=' + str(sd))
        if not pg.evaluate("(() => { const r = MMA.stepUntil(" + PRED6 + "); return r !== 'over' && !!MMA.U.q; })()"):
            continue
        for t in ['head', 'body', 'legs']:
            if pg.evaluate('(' + TRY6 + ')("' + t + '")'):
                got = True; print('  seed', sd, t); break
        if got:
            break
    shot(pg, 'D6_after_strip')
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_' + SUF + '.json'), 'w'), indent=1)
