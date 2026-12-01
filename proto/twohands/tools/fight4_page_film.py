# fight4.html at its real speed (S587): play a few exchanges with the pictures' own waits and save a shot every 250 ms,
# so the ring pictures (punch, block, slip, step) can be read by eye.   python proto/twohands/tools/fight4_page_film.py <out_dir> [exchanges=4] [seed=5]
# FIGHT4PIC (S588): two more modes, a shot every 80 ms of the ring:
#   ... <out_dir> trade [exchanges] [seed]  - answers "Trade" whenever it is offered (the real rules, the real log)
#   ... <out_dir> pairs                     - plays the named pairs as trade scenes through window.f4.trade (no rule runs)
#   and saves one contact sheet per trade scene (sheet_<n>.png, the ring cropped to the men) plus each scene's edge jumps.
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; MODE = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].isdigit() else 'plain'; A = [x for x in sys.argv[2:] if x.isdigit()]
NEX = int(A[0]) if A else 4; SEED = int(A[1]) if len(A) > 1 else 5
os.makedirs(OUT, exist_ok=True)
RING = {'x': 652, 'y': 28, 'width': 616, 'height': 292}
PAIRS = [  # lead, his punch, the trade punch, results, range (3 Long, 2 Mid, 1 Close)
    dict(name='jab_v_jab_long', lead='red', a='jab', b='jab', ra='hit', rb='hit', d=3),
    dict(name='cross_v_jab_mid', lead='blue', a='cross', b='jab', ra='hit', rb='hit', d=2),
    dict(name='hook_v_cross_close', lead='red', a='hook', b='cross', ra='hit', rb='hit', d=1),
    dict(name='bodyjab_v_cross_mid', lead='blue', a='bjab', b='cross', ra='hit', rb='hit', d=2),
    dict(name='overhand_v_jab_mid', lead='red', a='over', b='jab', ra='hit', rb='hit', d=2),
    dict(name='cross_v_jab_trade_misses', lead='blue', a='cross', b='jab', ra='hit', rb='miss', d=2),
    dict(name='cross_misses_v_hook_close', lead='red', a='cross', b='hook', ra='miss', rb='hit', d=1),
    # FIGHT4PIC2 (S588): the pairs that fell back to two runs (no one-man layers at Close / for blue's landed body hook)
    dict(name='jab_v_jab_close', lead='red', a='jab', b='jab', ra='hit', rb='hit', d=1),
    dict(name='bodyjab_v_jab_close', lead='red', a='bjab', b='jab', ra='hit', rb='hit', d=1),
    dict(name='bodyjab_v_jab_close_blue', lead='blue', a='bjab', b='jab', ra='hit', rb='hit', d=1),
    dict(name='bodyhook_v_cross_close', lead='blue', a='bhook', b='cross', ra='hit', rb='hit', d=1),
    dict(name='bodyhook_v_cross_mid', lead='blue', a='bhook', b='cross', ra='hit', rb='hit', d=2),
    dict(name='bodyhook_v_cross_long', lead='blue', a='bhook', b='cross', ra='hit', rb='hit', d=3),
]

def sheet(paths, out, cols=6):
    from PIL import Image
    ims = [Image.open(p).crop((170, 0, 500, 250)) for p in paths]  # the men only: no plates, no labels
    if not ims: return
    w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (w * cols, h * rows), (15, 18, 24))
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * h))
    S.save(out)

def shoot(pg, tag, n):
    st = pg.evaluate("[getComputedStyle(document.getElementById('layb')).display !== 'none', (window.f4Trades || []).length]")
    p = os.path.join(OUT, f'{tag}_{n:03d}.png'); pg.screenshot(path=p, clip=RING); return p, st[0], st[1]

def scenes(shots):  # [(path, layers_on)] -> one list per scene: the shot before, the scene, the shot after
    out, cur = [], None
    for i, (p, on) in enumerate(shots):
        if on and cur is None: cur = [shots[i - 1][0]] if i else []
        if on: cur.append(p)
        if not on and cur is not None: cur.append(p); out.append(cur); cur = None
    if cur: out.append(cur)
    return out

with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text + str((m.location or {}).get('url', '')) else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(f'http://127.0.0.1:8797/fight4.html?auto=1&seed={SEED}'); pg.wait_for_timeout(1500); n = 0
    if MODE != 'plain':  # the sheets show the men only: the ring's labels are hidden for the film (the page itself keeps them)
        pg.add_style_tag(content='#lead,#acap,#rng,#rnd{visibility:hidden}')
    if MODE == 'pairs':
        pg.wait_for_function("document.getElementById('q').textContent !== ''", timeout=30000)
        recs = []
        for k, s in enumerate(PAIRS):
            pg.evaluate("(s) => { window._tr = null; window.f4.trade(s).then((r) => { window._tr = r; }); }", s)
            shots = []
            for i in range(80):
                pth, on, _ = shoot(pg, s['name'], i); shots.append((pth, on)); pg.wait_for_timeout(80)
                if pg.evaluate('window._tr !== null'): break
            r = pg.evaluate('window._tr'); recs.append({'pair': s['name'], **(r or {})})
            sc = scenes(shots); sheet(sc[0] if sc else [x[0] for x in shots], os.path.join(OUT, f'sheet_{s["name"]}.png'))
            print('PAIR', s['name'], json.dumps(r), 'scene shots', len(sc[0]) if sc else 0)
        json.dump(recs, open(os.path.join(OUT, 'pairs.json'), 'w'), indent=1)
    else:
        shots = []
        for ex in range(NEX * 3):
            try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=30000)
            except Exception: print('STUCK waiting for my turn'); break
            if pg.is_visible('#over'): break
            ttl = pg.inner_text('#coming .ttl')
            if 'YOU LEAD' in ttl:
                for c in pg.locator('#cards .ac.click:not(.pick)').all()[:2]: c.click(); pg.wait_for_timeout(40)
                pg.click('#throw')
            elif MODE == 'trade' and pg.locator('#cards [data-ans*=trade]').count():
                pg.locator('#cards [data-ans*=trade]').first.click()
            else:
                pg.locator('#cards [data-ans], #cards [data-re]').first.click()
            if MODE == 'trade':
                for i in range(200):
                    pth, on, _ = shoot(pg, 'ex', n); shots.append((pth, on)); n += 1; pg.wait_for_timeout(80)
                    if pg.inner_text('#q') or pg.is_visible('#over'): break
            else:
                for i in range(10):
                    pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(OUT, f'f{n:03d}.png'), clip={'x': 640, 'y': 20, 'width': 640, 'height': 310}); n += 1
                    if pg.inner_text('#q'): break
        if MODE == 'trade':
            for k, sc in enumerate(scenes(shots)): sheet(sc, os.path.join(OUT, f'sheet_trade_{k}.png'))
            print('TRADES', pg.evaluate('JSON.stringify(window.f4Trades || [])')[:3000])
    print(f'FILM shots {n}, runs played {pg.evaluate("JSON.stringify(window.f4Played || [])")[:700]}, errors {errs[:3]}')
    pg.screenshot(path=os.path.join(OUT, 'last_full.png')); b.close()
