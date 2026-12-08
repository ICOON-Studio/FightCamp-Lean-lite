"""RULEFIX1 (S609) stills: headless Edge at 1920x1080 on the page, the states behind A (his breath at a hidden ?, then after it
shows), C (answer cards you hold greyed under NOT NOW with the reason), D (a card lost to a knockdown in the log), F (Study Him with
Reads full: "no effect") and B (Basic Cover picked against a hidden full-threat submission: it does nothing and says why).
python proto/mmaduel/web/shots_rulefix1.py <out_dir> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
CUT = """(() => { const f = document.querySelector('#frame').getBoundingClientRect(), bad = [];
  for (const e of document.querySelectorAll('#frame .panel, #frame .orow, #frame #flog, #frame .btn, #frame .hoff')) { const b = e.getBoundingClientRect();
    if (!b.width || getComputedStyle(e).display === 'none') continue;
    if (b.bottom > f.bottom + 1 || b.right > f.right + 1) bad.push((e.id || e.className) + ' ' + Math.round(b.bottom)); }
  return bad.slice(0, 6); })()"""
LOG = "(() => { const l = document.querySelector('#flog'); return l ? [...l.querySelectorAll('.fl')].slice(-4).map(x => x.innerText.replace(/\\s+/g, ' ')) : []; })()"
STA = "(() => [...document.querySelectorAll('[data-sta]')].map(e => e.dataset.sta + ':' + e.textContent))()"
POS = "const pos = (st, p) => st.kd ? (st.kd.down === p ? 'KNOCKED_DOWN' : 'OVER_DOWNED') : st.ground ? st.ground.pos + (st.ground.top === p ? '_TOP' : '_BOTTOM') : st.clinch ? 'CLINCH' : 'STANDING';"
res = {}


def shot(pg, name, extra=None):
    pg.mouse.move(960, 1076); pg.wait_for_timeout(400)
    p = os.path.join(OUT, name + '_web.png'); pg.screenshot(path=p)
    res[name] = {'cut': pg.evaluate(CUT), 'log': pg.evaluate(LOG), 'breath': pg.evaluate(STA)}
    if extra: res[name].update(extra)
    print(name, json.dumps(res[name]))


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')


def find(pg, pair, pred, seeds=range(100, 160)):
    for sd in seeds:
        bout(pg, pair + '&seed=' + str(sd))
        if pg.evaluate("(() => { " + POS + " const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()"):
            print('  seed', pair, sd); return sd
    print('  NOT FOUND', pair); return None


def act(pg, a):
    pg.evaluate("(a) => { const e = document.createElement('span'); e.dataset.act = a; document.querySelector('#frame').appendChild(e); e.click(); e.remove(); }", a)


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    # A: his turn, an ATTACK ? not Read: his breath bar shows the breath before that card
    sd = find(pg, '?you=wrestler&him=boxer', "(q) => (q.t === 'read' || q.t === 'react') && !q.st.plan.cards[q.k].revealed && q.st.plan.cards[q.k].tell === 'ATTACK' && q.st.plan.cards[q.k].resolved && MMA.U.C.cards[q.st.inst[q.st.plan.cards[q.k].iid]].sta > 0")
    eng = pg.evaluate("(() => { const q = MMA.U.q, s = q.st.plan.cards[q.k]; return { engine_sta_after_cost: q.st.f[1].sta, paid: s.paid, card: q.st.inst[s.iid] }; })()")
    shot(pg, 'A_breath_hidden', eng)
    act(pg, 'take'); pg.wait_for_timeout(4000)
    shot(pg, 'A_breath_shown')
    # C: an answer card in your hand that cannot answer here (wrong place) - greyed under NOT NOW with the reason
    find(pg, '?you=kickboxer&him=wrestler', "(q) => (q.t === 'read' || q.t === 'react') && q.st.plan.cards[q.k].tell === 'ATTACK' && q.st.f[q.pi].token > 0 && q.st.f[q.pi].hand.some((i) => { const c = MMA.U.C.cards[q.st.inst[i]]; return c.kind === 'REACTION' && !c.source_positions.includes(pos(q.st, q.pi)); })")
    shot(pg, 'C_answers_not_now', {'not_now': pg.evaluate("(() => { const e = document.querySelector('.ansoff'); return e ? e.innerText : null; })()")})
    # D: a card lost to a knockdown - the log line says who was knocked down
    find(pg, '?you=boxer&him=kickboxer', "(q, d) => { const L = d.log; for (let i = L.length - 1; i >= Math.max(0, L.length - 6); i--) if (L[i].t === 'FIZZLE' && /DOWN/.test(L[i].at)) return true; return false; }", range(100, 220))
    shot(pg, 'D_knockdown_fizzle')
    # F: Study Him with Reads already full - the log line says "no effect"
    find(pg, '?you=wrestler&him=kickboxer', "(q, d) => { const L = d.log, S = d.snaps; for (let i = L.length - 1; i >= Math.max(1, L.length - 8); i--) if (L[i].t === 'SLOT' && L[i].card === 'study_him') { const j = L.findIndex((e, n) => n > i && (e.t === 'SLOT' || e.t === 'END' || e.t === 'FIZZLE')); return j > 0 && j < L.length && S[j - 1].f[L[i].p].reads === S[i].f[L[i].p].reads; } return false; }", range(100, 220))
    shot(pg, 'F_study_no_effect')
    # B: Basic Cover picked against his hidden submission with his threat full: it does nothing, the screen says why after the reveal
    sb = find(pg, '?you=wrestler&him=bjj', "(q) => { const s = q.st.plan && q.st.plan.cards[q.k], R = q.st.rules; return (q.t === 'read' || q.t === 'react') && s && !s.revealed && s.resolved && MMA.U.C.cards[q.st.inst[s.iid]].kind === 'SUB' && q.st.f[q.pi].token > 0 && (q.st.f[1 - q.pi].sigV || 0) >= R.thrMax && R.thrNoCover && q.st.f[q.pi].basics.some((i) => q.st.inst[i] === 'basic_cover'); }", range(100, 400))
    if sb is not None:
        shot(pg, 'B_cover_offered', {'offered': pg.evaluate("(() => [...document.querySelectorAll('[data-act^=ans]')].map(e => e.innerText.split('\\n')[0]))()")})
        iid = pg.evaluate("(() => { const q = MMA.U.q; return q.st.f[q.pi].basics.find((i) => q.st.inst[i] === 'basic_cover'); })()")
        act(pg, 'ans:' + str(iid)); pg.wait_for_timeout(5000)
        shot(pg, 'B_cover_did_nothing', {'ribbon': pg.evaluate("(() => [...document.querySelectorAll('.ribbon, .rib')].map(e => e.innerText))()")})
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_web.json'), 'w'), indent=1)
