# Play core2.html like a player in Edge: both steps, clicks AND a drag, several exchanges, at one window size.
#   python vs_play.py <out_dir> <w> <h> [url] [exchanges] [claude]
# "claude" as the last arg: Claude's side is played by this script through the CLI (so the corner reads CLAUDE);
# without it nobody is on side 1 and the house bot must take the corner by itself.
import sys, json, subprocess, os, threading, time
from playwright.sync_api import sync_playwright
out = sys.argv[1]; W = int(sys.argv[2]); H = int(sys.argv[3])
URL = sys.argv[4] if len(sys.argv) > 4 else 'http://127.0.0.1:8797/core2.html?vs=claude&srv=8800'
NEX = int(sys.argv[5]) if len(sys.argv) > 5 else 3
CLAUDE = len(sys.argv) > 6 and sys.argv[6] == 'claude'
os.makedirs(out, exist_ok=True)
CHECK = """() => { const r = (e) => e.getBoundingClientRect(), o = [], sc = [], vis = (e) => { const b = r(e); return b.width > 0 && b.height > 0; };
  for (const e of document.querySelectorAll('#stage *')) { if (!vis(e) || e.closest('#arena') || e.id === 'tip' || e.closest('#tip')) continue; const b = r(e);
    if (b.right > innerWidth + 1 || b.bottom > innerHeight + 1 || b.left < -1 || b.top < -1) o.push((e.id || e.className || e.tagName) + ' ' + [b.left, b.top, b.right, b.bottom].map(Math.round).join(','));
    const cs = getComputedStyle(e); if ((e.scrollWidth > e.clientWidth + 2 && cs.overflowX !== 'visible') || (e.scrollHeight > e.clientHeight + 2 && cs.overflowY !== 'visible')) sc.push((e.id || e.className || e.tagName) + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight); }
  // boxes that overlap: the lanes, the bar, the hand / results, the top
  const ov = [], ids = ['top', 'stepban', 'hisLane', 'myLane', 'bar2', 'hands', 'res']; const bx = ids.map((i) => document.getElementById(i)).filter(vis).map((e) => [e.id, r(e)]);
  for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) { const a = bx[i][1], b = bx[j][1]; if (a.bottom > b.top + 1 && b.bottom > a.top + 1 && a.right > b.left + 1 && b.right > a.left + 1) ov.push(bx[i][0] + ' over ' + bx[j][0] + ' by ' + Math.round(Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))); }
  const doc = document.scrollingElement; return { win: [innerWidth, innerHeight], pageScroll: [doc.scrollWidth > innerWidth, doc.scrollHeight > innerHeight], out: [...new Set(o)].slice(0, 8), clipped: [...new Set(sc)].slice(0, 8), overlap: ov, slack: Math.round((r(document.getElementById('board')).height - ['stepban', 'hisLane', 'myLane'].reduce((t, i) => t + r(document.getElementById(i)).height, 0)) / (innerHeight / parseFloat(document.getElementById('stage').style.height)) - 16), ban: document.getElementById('stepban').textContent, who: document.querySelector('#hisLane .who').textContent, st: window.core2State() }; }"""
bad = []
def cli(*a):
    return subprocess.run(['node', 'proto/twohands/tools/core2_cli.mjs', *a], capture_output=True, text=True, env=dict(os.environ, C2PORT='8800'), cwd='E:/FightCamp/Lean').stdout
stop = [False]
def claude_seat():   # a stand-in for Claude at the CLI: shapes, then a plan that fits them (via the same helper the bot uses)
    code = "import { planForShapes } from './proto/twohands/core/core2_bots.mjs'; import { shapeLine } from './proto/twohands/core/core2_rules.mjs'; const s = await (await fetch('http://127.0.0.1:8800/state?side=1')).json(); if (s.none || s.over) process.exit(0); const me = s.f[1]; const post = (p, b) => fetch('http://127.0.0.1:8800' + p, { method: 'POST', body: JSON.stringify(b) }).then((r) => r.json()); if (!s.shaped[1]) { let p = null; for (let t = 0; t < 50 && !p; t++) p = planForShapes(me.hand, me.st, [null, null], Math.random); console.log('shapes', JSON.stringify(await post('/shapes', { side: 1, shapes: shapeLine(p) })).slice(0, 60)); } else if (s.hisShapes && !s.planned[1]) { let p = null; for (let t = 0; t < 80 && !p; t++) p = planForShapes(me.hand, me.st, s.myShapes, Math.random); console.log('plan', JSON.stringify(await post('/plan', { side: 1, plan: p })).slice(0, 60)); }"
    while not stop[0]:
        subprocess.run(['node', '--input-type=module', '-e', code], capture_output=True, text=True, cwd='E:/FightCamp/Lean'); time.sleep(0.8)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': W, 'height': H}); errs = []
    pg.on('console', lambda m: errs.append(m.text + ' @ ' + str(m.location.get('url', ''))) if m.type == 'error' else None); pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.on('requestfailed', lambda r: errs.append('FAILED ' + r.url))
    pg.add_init_script("localStorage.pcRulesSeen = 1")
    pg.goto(URL); pg.wait_for_timeout(1200)
    if CLAUDE: threading.Thread(target=claude_seat, daemon=True).start(); pg.wait_for_timeout(1500)
    n = [0]
    def shot(name, save=True):
        n[0] += 1; c = pg.evaluate(CHECK)
        if save: pg.screenshot(path=f'{out}/{n[0]:02d}_{name}.png')
        flag = c['pageScroll'][0] or c['pageScroll'][1] or c['out'] or c['clipped'] or c['overlap']
        if flag: bad.append((name, c['out'], c['clipped'], c['overlap'], c['pageScroll']))
        print(f"{n[0]:02d} {name}: slack {c['slack']} {'BAD ' + json.dumps([c['out'], c['clipped'], c['overlap'], c['pageScroll']]) if flag else 'fits'} | who={c['who']!r} | {c['ban'][:70]} | phase={c['st']['phase']} shapes={c['st']['myShapes']} line={c['st']['line']}")
        return c
    shot('open')
    for ex in range(NEX):
        st = pg.evaluate('window.core2State()')
        if st['over']: break
        # STEP 1 (S584: no shape tiles - the beats are built with real cards): beat 1 by CLICK (a punch, then a guard
        # combined on it), beat 2 by DRAG, a third beat put in and removed again with its X
        def cards(): return pg.eval_on_selector_all('#hands .card', "els => els.map((e, i) => ({ i, id: e.dataset.id, no: e.classList.contains('no'), ty: e.querySelector('.ty').textContent }))")
        def pick(types): return next((x for x in cards() if x['ty'] in types and not x['no']), None)
        a1 = pick(['PUNCH'])
        if not a1: bad.append(('step1', 'no punch to play', [x['id'] for x in cards()])); break
        pg.locator('#hands .card').nth(a1['i']).click(); pg.wait_for_timeout(120)
        if ex == 0: shot('step1_card_held')
        pg.locator('#myLane .slot').nth(0).click(); pg.wait_for_timeout(120)
        pg.locator('#hands .card[data-id="high"]').first.click(); pg.wait_for_timeout(100); pg.locator('#myLane .slot').nth(0).click(); pg.wait_for_timeout(120)   # COMBINE: punch + guard
        b2 = pick(['PUNCH', 'GUARD', 'READ'])
        if b2: pg.locator('#hands .card').nth(b2['i']).drag_to(pg.locator('#myLane .slot').nth(1)); pg.wait_for_timeout(150)
        st3 = pick(['MOVE'])
        if st3 and b2:
            pg.locator('#hands .card').nth(st3['i']).click(); pg.wait_for_timeout(80); pg.locator('#myLane .slot').nth(2).click(); pg.wait_for_timeout(120)
            pg.hover('#myLane .slot >> nth=0 >> .beatcard'); pg.wait_for_timeout(150)
            if ex == 0: shot('step1_three_beats_tip')
            pg.click('#myLane .slot >> nth=2 >> [data-rm]'); pg.wait_for_timeout(120)
        c = shot('step1_built', ex == 0); want_n = 2 if b2 else 1
        if len(c['st']['line']) != want_n: bad.append(('step1', 'beats built', c['st']['line']))
        if pg.is_disabled('#go'): bad.append(('step1', 'Lock in is disabled', c['st']['line'])); break
        pg.click('#go'); pg.wait_for_timeout(300)
        c = shot('wait_lock', ex == 0)
        if 'vs=claude' in URL and len(pg.query_selector_all('#myLane .beatcard')) != want_n: bad.append(('wait', 'my beats not shown while waiting'))
        pg.wait_for_function("window.core2State().phase === 'plan'", timeout=120000)
        c = shot('step2_open', ex == 0)
        if pg.is_disabled('#go'): bad.append(('step2', 'Fight! is off right after Lock in', c['st']['line'], c['st']['myShapes']))
        # STEP 2: take a card back - the page must SAY why Fight! is off - then put it back
        if b2:
            pg.click('#myLane .slot >> nth=1 >> [data-take="0"]'); pg.wait_for_timeout(150)
            hint = pg.inner_text('#hint')
            if not pg.is_disabled('#go') or 'Fight! is off' not in hint: bad.append(('step2', 'no reason shown for a Fight! that is off', hint))
            c = shot('step2_fight_off', ex == 0)
            back = next((x for x in cards() if x['id'] == b2['id'] and not x['no']), None)
            if back: pg.locator('#hands .card').nth(back['i']).click(); pg.wait_for_timeout(80); pg.locator('#myLane .slot').nth(1).click(); pg.wait_for_timeout(150)
        shapes = c['st']['myShapes']
        c = shot('step2_filled', ex == 0)
        if pg.is_disabled('#go'): bad.append(('step2', 'Fight! still disabled', c['st']['line'], shapes)); break
        pg.click('#go'); pg.wait_for_timeout(300)
        shot('wait_plan', ex == 0)
        pg.wait_for_function("window.core2State().phase === 'reveal'", timeout=120000); pg.wait_for_timeout(900)
        shot('reveal', ex == 0)
        pg.wait_for_function("window.core2State().phase === 'result'", timeout=120000)
        shot('result', ex < 2)
        if pg.evaluate('window.core2State().over'): shot('over'); break
        pg.click('#go'); pg.wait_for_timeout(250)
    stop[0] = True
    print('ERRORS', errs); print('BAD', json.dumps(bad) if bad else 'none')
    b.close()
