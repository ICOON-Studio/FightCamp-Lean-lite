"""TOURNEY1 Part A, seat CLAUDE: the bracket on the page (headless Edge, 1920x1080, HINT off), every action a page click.
The head that decides is tb.js (the page's own numbers); this file clicks, counts and logs.
python docs/tourney1/play_tourney.py <out_dir> [base_url] [--bouts 1,2] [--gauntlet] [--seat CLAUDE] [--rules v14,v15] [--slow N]
Rows -> <out_dir>/bouts.jsonl, stills -> <out_dir>/*.png, bugs -> <out_dir>/bugs.jsonl"""
import sys, json, os, time
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
OUT = args[0]
BASE = args[1] if len(args) > 1 and args[1].startswith('http') else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
opt = lambda k, d=None: args[args.index('--' + k) + 1] if '--' + k in args else d
SEAT = opt('seat', 'CLAUDE')
DIR = BASE.rsplit('/', 1)[0] + '/'
TB = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tb.js'), encoding='utf8').read()
os.makedirs(OUT, exist_ok=True)
BRACKET = [('boxer', 'wrestler'), ('kickboxer', 'bjj'), ('wrestler', 'kickboxer'), ('bjj', 'boxer')]
rows_f = open(os.path.join(OUT, 'bouts.jsonl'), 'a', encoding='utf8')
bugs_f = open(os.path.join(OUT, 'bugs.jsonl'), 'a', encoding='utf8')
errs = []
SCAN = """(() => { const t = ['#left', '#right', '#flog', '.flog', '#end', '#gaunt', '#pos', '.posbox'].map((s) => { const e = document.querySelector(s); return e ? e.innerText : ''; }).join('\\n');
  const bad = []; for (const w of ['undefined', 'NaN', '[object', 'null%']) if (t.includes(w)) bad.push(w + ': ' + t.slice(Math.max(0, t.indexOf(w) - 80), t.indexOf(w) + 40).replace(/\\n/g, ' | ')); return bad; })()"""
CUT = """(() => { let n = 0; for (const r of document.querySelectorAll('.panel .orow, .panel .hrow')) { const p = r.closest('.panel').getBoundingClientRect(), b = r.getBoundingClientRect();
  if (b.bottom > p.bottom - 2) n++; } return n; })()"""
STATE = """(() => { const U = MMA.U, st = U.duel.st, q = U.q; return { t: q ? q.t : null, round: st.round, act: st.actNo, pos: (document.querySelector('.posbox, #pos') || {}).innerText || '',
  sta: [st.f[0].sta, st.f[1].sta], hp: st.f.map((f) => [f.head, f.body, f.legs]), reads: st.f[0].reads }; })()"""

STAGE_CLICK = """(t) => { const sel = t === 'floor' ? '.floorzone' : t === 'self' ? '.zone[data-target=self]' : '.zones.him .zone[data-target=' + t + ']';
  const el = [...document.querySelectorAll(sel)].find((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e.ownerSVGElement || e).display !== 'none' && getComputedStyle(e.ownerSVGElement || e).visibility !== 'hidden'; });
  if (!el) return false; el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }"""

def bug(sev, what, seed, turn, pg, expected, seen):
    shot = os.path.join(OUT, 'bug_%d.png' % (sum(1 for _ in open(os.path.join(OUT, 'bugs.jsonl'), encoding='utf8')) + 1))
    try: pg.screenshot(path=shot)
    except Exception: shot = ''
    r = {'seat': SEAT, 'sev': sev, 'what': what, 'seed': seed, 'turn': turn, 'still': os.path.basename(shot), 'expected': expected, 'seen': seen}
    bugs_f.write(json.dumps(r) + '\n'); bugs_f.flush(); print('BUG', json.dumps(r), flush=True)

def idle(pg):
    pg.wait_for_function('window.MMA && MMA.U.duel && !MMA.U.busy && (MMA.U.q || MMA.U.duel.over)', timeout=90000)

def inject(pg):
    pg.wait_for_function('window.MMA && MMA.U', timeout=60000)
    pg.evaluate(TB, DIR)

def play_bout(pg, meta, still_name):
    """the duel is running on the page: play it out with clicks; returns the row"""
    inject(pg)
    my_turns, his_turns, dead, dead0, his_dead, clicks_my, clicks_his, kinds = 0, 0, 0, 0, 0, [], [], {}
    seen_bad, cut_seen, shot_done, steps, notes, his_acts = set(), False, False, 0, [], set()
    while steps < 600:
        steps += 1
        idle(pg)
        if pg.evaluate('!!MMA.U.duel.over && !MMA.U.q'): break
        t = pg.evaluate('MMA.U.q.t')
        for b in pg.evaluate(SCAN):
            k = b.split(':')[0]
            if k not in seen_bad: seen_bad.add(k); bug('wrong on screen', 'a word that should never show: ' + k, meta['seed'], pg.evaluate('MMA.U.duel.st.actNo'), pg, 'plain words', b)
        if not cut_seen and pg.evaluate(CUT): cut_seen = True; bug('cosmetic', 'a row cut by the panel bottom', meta['seed'], pg.evaluate('MMA.U.duel.st.actNo'), pg, 'every row inside its panel', '%d rows' % pg.evaluate(CUT))
        if t == 'commit':
            my_turns += 1
            L = pg.evaluate('TB.legal(MMA.U.q.st, MMA.U.q.pi)')
            if len(L['atk']) <= 1:
                dead += 1; where = pg.evaluate("(() => { const st = MMA.U.q.st; return st.ground ? 'ground:' + (st.ground.top === 0 ? 'top' : 'bottom') + ':' + (st.ground.pos || '') : st.clinch ? 'clinch' : 'feet:' + (st.range || ''); })()")
                notes.append(where + ':' + ','.join(L['atk']))
            if len(L['atk']) == 0: dead0 += 1
            if not shot_done and pg.evaluate('MMA.U.duel.st.round') >= 2:
                pg.screenshot(path=os.path.join(OUT, still_name)); shot_done = True
            n = 0
            for _ in range(4):
                nx = pg.evaluate('TB.next()')
                if not nx: break
                if pg.query_selector('.hrow[data-act="tgt:%s"]' % nx['t']): pg.click('.hrow[data-act="tgt:%s"]' % nx['t'])
                elif not pg.evaluate(STAGE_CLICK, nx['t']):
                    bug('blocks', 'no place on the stage to click for ' + nx['t'], meta['seed'], pg.evaluate('MMA.U.duel.st.actNo'), pg, 'his head/body/legs, the floor or yourself clickable', 'none'); break
                n += 1
                sel = '[data-act="pickadd:%d"]' % nx['i']
                if not pg.query_selector(sel):
                    bug('wrong on screen', 'the card the numbers offer is not in the pick list', meta['seed'], pg.evaluate('MMA.U.duel.st.actNo'), pg, nx['name'] + ' listed under ' + nx['t'], pg.inner_text('#left')[:200]); pg.click('[data-act=cancelpick]'); n += 1; break
                pg.click(sel); n += 1
                kinds[nx['kind']] = kinds.get(nx['kind'], 0) + 1
            pg.click('[data-act=go]'); n += 1
            clicks_my.append(n)
        elif t in ('read', 'react'):
            his_acts.add(pg.evaluate('MMA.U.duel.st.actNo'))
            a = pg.evaluate('TB.his()')
            if a.startswith('read:'): pg.click('.slot.q.click[data-act="%s"], [data-act="%s"]' % (a, a)); clicks_his.append(1); continue
            if a == 'goon':
                if pg.query_selector('[data-act=goon]'): pg.click('[data-act=goon]')
                else: pg.click('[data-act=take]')
            elif a == 'take': pg.click('[data-act=take]')
            else: pg.click('#left .orow[data-act="%s"]' % a)
            clicks_his.append(1)
        elif t == 'discard':
            iid = pg.evaluate('TB.drop()'); pg.click('#left .orow[data-act="drop:%d"]' % iid); clicks_my[-1:] = [clicks_my[-1] + 1] if clicks_my else [1]
        else:
            bug('blocks', 'unknown question ' + str(t), meta['seed'], -1, pg, 'commit/read/react/discard', str(t)); break
    over = pg.evaluate('MMA.U.duel.st.over || null')
    if not over: bug('blocks', 'the bout did not end', meta['seed'], -1, pg, 'a result', 'none after %d steps' % steps)
    ex = pg.evaluate("""(() => { const st = MMA.U.duel.st, L = MMA.U.duel.log, d = [0, 0], rd = [0, 0], an = [0, 0], kd = [0, 0], tk = [0, 0];
      for (const e of L) { if (e.t === 'DMG') d[e.p] += e.d; if (e.t === 'READ') rd[e.p]++; if (e.t === 'REACT') an[e.p]++; if (e.t === 'KNOCKDOWN') kd[e.p]++; }
      let hisDead = 0, hisTurns = 0; return { dmg: d, reads: rd, answers: an, kd, round: st.round, cards: (st.score || []).length }; })()""")
    row = dict(meta, seat=SEAT, result=('WON' if over and over.get('winner') == 0 else 'LOST' if over and over.get('winner') == 1 else 'DRAW'),
               method=over and over.get('method'), rounds=ex['round'], dmg_you=ex['dmg'][0], dmg_him=ex['dmg'][1], reads_you=ex['reads'][0], reads_him=ex['reads'][1],
               answers_you=ex['answers'][0], answers_him=ex['answers'][1], kd=ex['kd'], my_turns=my_turns, dead_turns=dead, zero_turns=dead0,
               clicks_turn=round(sum(clicks_my) / max(1, len(clicks_my)), 1), his_turn_clicks=round(sum(clicks_his) / max(1, len(his_acts)), 1), played=kinds, dead_where=notes, end=pg.inner_text('#end')[:400] if pg.is_visible('#end') else '')
    rows_f.write(json.dumps(row) + '\n'); rows_f.flush(); print(json.dumps(row), flush=True)
    return row

with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); } catch (e) {}")
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'favicon' not in m.text and errs.append(m.text))
    n = 0
    which = [int(x) for x in opt('bouts', '1,2,3,4,5,6,7,8').split(',') if x]
    for rules in opt('rules', 'v14,v15').split(','):
        for you, him in BRACKET:
            n += 1
            if n not in which: continue
            seed = 'TOURNEY1_%s_%d' % (SEAT, n)
            pg.goto(BASE + '?you=%s&him=%s&seed=%s&go=1&fast=1&rules=%s' % (you, him, seed, rules))
            e0 = len(errs)
            play_bout(pg, {'n': n, 'you': you, 'him': him, 'rules': rules, 'seed': seed}, 'bout%d_%s_v_%s_%s.png' % (n, you, him, rules))
            pg.screenshot(path=os.path.join(OUT, 'bout%d_end.png' % n))
            for e in errs[e0:]: bug('blocks', 'page error', seed, -1, pg, 'no error', e[:300])
    if '--gauntlet' in args:
        fighter = opt('gfighter', 'boxer'); seed = 'TOURNEY1_%s_G' % SEAT
        pg.goto(BASE + '?gauntlet=%s&seed=%s&fast=1' % (fighter, seed)); pg.wait_for_selector('#gaunt .gfp'); pg.click('[data-g=start]')
        for g in range(1, 9):
            pg.wait_for_function('window.MMA && MMA.U.duel && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
            e0 = len(errs)
            row = play_bout(pg, {'n': 'G%d' % g, 'you': fighter, 'him': pg.evaluate('MMA.U.names[1]'), 'rules': 'gauntlet', 'seed': seed}, 'gauntlet%d.png' % g)
            for e in errs[e0:]: bug('blocks', 'page error', seed, -1, pg, 'no error', e[:300])
            pg.wait_for_function("window.GAUNT && (GAUNT.G.scene === 'reward' || GAUNT.G.scene === 'end')", timeout=60000)
            pg.screenshot(path=os.path.join(OUT, 'gauntlet%d_after.png' % g))
            if pg.evaluate("GAUNT.G.scene === 'end'"): break
            # the pick: the card that answers what beat him if offered, else the first
            ans = pg.query_selector('#gaunt .gpick .gans, #gaunt .gpick.answer .gtake')
            (pg.query_selector('#gaunt .gpick.answer .gtake') or pg.query_selector('#gaunt .gpick .gtake')).click()
            pg.wait_for_selector('[data-g=fight]'); pg.click('[data-g=fight]')
    b.close()
print('TOURNEY1 seat %s: page errors %d' % (SEAT, len(errs)))
for e in errs[:10]: print('ERR', e)
