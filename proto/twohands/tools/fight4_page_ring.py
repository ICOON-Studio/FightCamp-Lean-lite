# Is anyone in the ring? (S595, owner on an empty ring at Mid: "where is the fighters")
# Plays fight4.html in Edge with real clicks and the pictures ON (no ?fast), and every time the page waits for the player it
# checks that the ring shows the two men: a visible picture that loaded (the pair picture, or both one-man layers).
#   python proto/twohands/tools/fight4_page_ring.py <out_dir> [clicks=40] [seed=31] [tune=startD:2] [width=1920] [height=945]
# Prints FIGHT4_PAGE_RING ok / EMPTY with what the ring held, every picture the server did not have, and saves a shot of
# the first empty ring.
import sys, os, random
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 40; SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 31
TUNE = sys.argv[4] if len(sys.argv) > 4 else ''; W = int(sys.argv[5]) if len(sys.argv) > 5 else 1920; H = int(sys.argv[6]) if len(sys.argv) > 6 else 945
URL = f'http://127.0.0.1:8797/fight4.html?seed={SEED}' + (f'&tune={TUNE}' if TUNE and TUNE != '-' else '')
os.makedirs(OUT, exist_ok=True); rnd = random.Random(SEED)
RING = """(() => { const v = (id) => { const e = document.getElementById(id); if (!e) return null; const s = getComputedStyle(e);
  return { src: (e.getAttribute('src') || '').split('/').slice(-1)[0], shown: s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0, w: e.naturalWidth || 0 }; };
  const a = v('aimg'), b = v('layb'), r = v('layr'), ok = (x) => !!x && x.shown && x.w > 0;
  return { ok: (ok(a) || (ok(b) && ok(r))) && getComputedStyle(document.getElementById('nopic')).display === 'none', a, b, r, corner: getComputedStyle(document.getElementById('cornerpic')).display !== 'none' && !!document.getElementById('cornerpic').innerHTML }; })()"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': W, 'height': H}); errs, missing = [], []
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.on('response', lambda r: missing.append(r.url.split('/twohands/')[-1]) if r.status >= 400 and 'favicon' not in r.url else None)
    pg.goto(URL); pg.wait_for_timeout(2500)
    empty, checks, kinds, bouts = [], 0, {}, 0
    def ready():
        for _ in range(240):
            if pg.is_visible('#over'): return 'over'
            if pg.locator('#goon').count() and pg.is_visible('#goon'): return 'goon'
            if pg.inner_text('#q') and pg.locator('#throw, #cards [data-ans], #cards [data-re]').count(): return 'turn'
            pg.wait_for_timeout(125)
        return 'stuck'
    for i in range(N):
        st = ready()
        if st == 'stuck': print(f'STUCK at click {i}'); break
        if st == 'over': bouts += 1; pg.click('#again'); pg.wait_for_timeout(600); continue
        pg.wait_for_timeout(250)
        if st == 'goon':
            R = pg.evaluate(RING); checks += 1; kinds['CONTINUE'] = kinds.get('CONTINUE', 0) + 1
            if not R['ok'] and not R['corner']: empty.append((i, 'CONTINUE', R))
            pg.click('#goon'); pg.wait_for_timeout(200); continue
        ttl = pg.inner_text('#coming .ttl').split('\n')[0] if pg.locator('#coming .ttl').count() else ''
        R = pg.evaluate(RING); checks += 1; kinds[ttl] = kinds.get(ttl, 0) + 1
        if not R['ok'] and not R['corner']:
            empty.append((i, ttl, R))
            if len(empty) == 1: pg.screenshot(path=os.path.join(OUT, f'empty_{W}x{H}.png'))
        if 'YOU LEAD' in ttl:
            for _ in range(rnd.randint(1, 3)):
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if pg.is_disabled('#throw'):
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.first.click(); pg.wait_for_timeout(40)
            if pg.is_disabled('#throw'): print(f'click {i}: Throw is off'); break
            pg.click('#throw')
        else:
            c = pg.locator('#cards [data-ans], #cards [data-re]')
            if not c.count(): print(f'click {i}: no option on {ttl!r}'); break
            c.nth(rnd.randrange(c.count())).click()
        pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(OUT, f'last_{W}x{H}.png')); b.close()
print(f"FIGHT4_PAGE_RING {'ok' if not empty and not errs else 'EMPTY' if empty else 'ERRORS'}: checks {checks}, empty rings {len(empty)}, bouts {bouts}, screens {kinds}, missing files {len(set(missing))}, errors {len(errs)}")
for e in empty[:6]: print('  EMPTY at click', e[0], '|', e[1], '|', e[2])
for m in sorted(set(missing))[:12]: print('  MISSING', m)
for e in errs[:3]: print('  ', e)
