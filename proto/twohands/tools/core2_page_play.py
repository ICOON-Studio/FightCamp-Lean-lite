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
        # STEP 1: shapes - one by a shape tile, one by a hand card, a third removed again with its X
        pg.click('.shp[data-sh="A"]'); pg.click('#hands .card >> nth=0'); pg.click('.shp[data-sh="D"]')
        pg.hover('.shp[data-sh="AG"]'); pg.wait_for_timeout(150)
        if ex == 0: shot('step1_three_shapes_tip')
        pg.click('#myLane .slot >> nth=2 >> [data-rm]')
        c = shot('step1_two_shapes', ex == 0)
        if len(c['st']['myShapes']) != 2: bad.append(('step1', 'shapes not 2', c['st']['myShapes']))
        pg.click('#go'); pg.wait_for_timeout(300)
        c = shot('wait_shapes', ex == 0)
        if 'vs=claude' in URL and len(pg.query_selector_all('#myLane .bigshape')) != 2: bad.append(('wait', 'my shapes not shown while waiting'))
        pg.wait_for_function("window.core2State().phase === 'plan'", timeout=120000)
        c = shot('step2_open', ex == 0)
        # STEP 2: fill each beat with a card that fits: beat 1 by CLICK card then beat, beat 2 by DRAG
        shapes = c['st']['myShapes']
        for bi, sh in enumerate(shapes):
            cards = pg.eval_on_selector_all('#hands .card', "els => els.map((e, i) => ({ i, id: e.dataset.id, no: e.classList.contains('no'), ty: e.querySelector('.ty').textContent }))")
            want = ['PUNCH', 'FEINT'] if sh in ('A', 'AS', 'AG') else ['GUARD', 'READ'] if sh == 'D' else ['MOVE']
            pick = next((x for x in cards if x['ty'] in want and not x['no']), None)
            if not pick: bad.append(('step2', f'no card for {sh}', [x['id'] for x in cards])); continue
            card = pg.locator('#hands .card').nth(pick['i']); slot = pg.locator('#myLane .slot').nth(bi)
            if bi == 0:
                card.click(); pg.wait_for_timeout(120)
                if ex == 0: shot('step2_card_held')
                slot.click()
            else:
                card.drag_to(slot)
            pg.wait_for_timeout(150)
            if sh == 'AS':   # the second card of the pair: a step
                mv = pg.locator('#hands .card[data-id="stepin"]'); mv.click(); pg.wait_for_timeout(100); pg.locator('#myLane .slot').nth(bi).click(); pg.wait_for_timeout(100)
            if sh == 'AG':
                mv = pg.locator('#hands .card[data-id="high"]'); mv.click(); pg.wait_for_timeout(100); pg.locator('#myLane .slot').nth(bi).click(); pg.wait_for_timeout(100)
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
