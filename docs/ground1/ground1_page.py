# GROUND1 (S601): the web fight page's boots on the real page, in headless Edge (nothing opens on a monitor).
#   python docs/ground1/ground1_page.py <base_url> <out_dir> [WxH ...] [--before]      (server: python proto/cardgame/serve.py <port> twohands)
# Plays a bout (your leads built and thrown, his leads answered) and on EVERY ring picture drawn reads window.f4Shadows(): the gap
# between each planted boot's sole and its shadow and the shadow centre's offset (px), and every HUD element that paints over a
# boot or its shadow (bounds printed). Stills: <size>_<state>.png (guard, built, answer, punch, step, knockdown) and a 2x crop of
# the boots; film: 6 s of the ring at 25 fps on the page's own clock paused between frames (CDP virtual time), <size>_film/.
# --before: the page with ?shadows=0 (no shadows, the HUD where it was) for the before stills.
import sys, os, json, re
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]
BEFORE = '--before' in sys.argv
MAXN = 40
SIZES = [tuple(map(int, s.split('x'))) for s in sys.argv[3:] if re.match(r'^\d+x\d+$', s)] or [(1920, 1080), (1680, 945)]
os.makedirs(OUT, exist_ok=True)
REC = r"""(() => { if (window.__g1) return; const R = window.__g1 = { box: {}, frames: 0, boots: 0, planted: 0, gapMax: 0, offMax: 0, over: {}, kinds: {}, worst: null, hudN: 0 };
  const ring = document.getElementById('ring'), stage = document.getElementById('stage'); let hud = [], hudT = 0;
  const paints = (e, cs) => { if (cs.visibility === 'hidden' || +cs.opacity === 0 || cs.display === 'none') return false; if (/^(IMG|CANVAS|SVG|svg)$/.test(e.tagName)) return true;
    if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return true; if (cs.backgroundImage !== 'none') return true;
    const bg = cs.backgroundColor.match(/[\d.]+/g); if (bg && (bg.length < 4 || +bg[3] > 0.05)) return true;
    return ['Top', 'Bottom', 'Left', 'Right'].some((s) => parseFloat(cs['border' + s + 'Width']) > 0 && !/rgba\(.*, 0\)/.test(cs['border' + s + 'Color'])); };
  const visibleUp = (e) => { for (let x = e; x && x !== stage; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; } return true; };
  const hudNow = () => { const t = performance.now(); if (t - hudT < 250) return hud; hudT = t; hud = [];
    for (const e of stage.querySelectorAll('*')) { if (e.closest('#arena') || e.closest('#tip')) continue;   /* #tip: the hover panel follows the mouse - it shows only where he points */ const cs = getComputedStyle(e); if (!paints(e, cs) || !visibleUp(e)) continue;
      const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; hud.push([e, r]); } R.hudN = hud.length; return hud; };
  const name = (e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')) + (e.closest('[id]') && !e.id ? ' in #' + e.closest('[id]').id : '');
  const kindOf = (f) => (/_ko(_r\d)?_|_getup|_knockdown_/.test(f) ? 'knockdown' : /_bob|^life/.test(f) ? 'think loop' : /step_in|back_off|slip_in|_side/.test(f) ? 'step' : /guard|_(lead|rear|both)_(high|low)/.test(f) ? 'guard' : /_landed|_ko/.test(f) ? 'hit run' : 'pair run');
  const rec = () => { const S = window.f4Shadows ? window.f4Shadows() : []; if (!S.length) return; R.frames++; const H = hudNow(), k = stage.getBoundingClientRect().width / 1920;
    for (const s of S) { if (s.core) { const [l, t, r, b] = s.shadow; for (const [e, q] of H) if (e.isConnected && q.left < r - 1 && q.right > l + 1 && q.top < b - 1 && q.bottom > t + 1) { const n = name(e); R.over[n] = R.over[n] || { n: 0, rect: [q.left, q.top, q.right, q.bottom].map(Math.round), core: [l, t, r, b].map(Math.round), src: s.src }; R.over[n].n++; } continue; }
      R.boots++; const kd = kindOf(s.src); R.kinds[kd] = (R.kinds[kd] || 0) + 1; const [bx, sole, bw] = s.boot, [l, t, r, b] = s.shadow;
      if (!s.lift) { R.planted++; const gap = t > sole ? t - sole : b < sole ? sole - b : 0, off = Math.abs((l + r) / 2 - bx); if (gap > R.gapMax) { R.gapMax = gap; R.worst = { src: s.src, gap, off }; } R.offMax = Math.max(R.offMax, off); }
      const box = [Math.min(l, bx - bw / 2), sole - 40 * k, Math.max(r, bx + bw / 2), Math.max(b, sole)];   /* the boot (40 px high at 1920) and its shadow */
      { const u = R.box[kd] || (R.box[kd] = [1e9, 1e9, -1e9, -1e9]); u[0] = Math.min(u[0], box[0] / k); u[1] = Math.min(u[1], box[1] / k); u[2] = Math.max(u[2], box[2] / k); u[3] = Math.max(u[3], box[3] / k); }
      for (const [e, q] of H) if (e.isConnected && q.left < box[2] - 1 && q.right > box[0] + 1 && q.top < box[3] - 1 && q.bottom > box[1] + 1) { const n = name(e); R.over[n] = R.over[n] || { n: 0, rect: [q.left, q.top, q.right, q.bottom].map(Math.round), boot: box.map(Math.round), src: s.src }; R.over[n].n++; } } };
  new MutationObserver(() => rec()).observe(ring, { subtree: true, attributes: true, childList: true, attributeFilter: ['src', 'style'] }); setInterval(rec, 200); })()"""
def ttl(pg): return pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
def state(pg):
    t = ttl(pg)
    return 'lead' if ('COMBINATION' in t or 'YOU LEAD' in t) else 'answer' if 'THROWS' in t else 'other'
def ring_src(pg): return pg.evaluate("(() => { const a = [...document.querySelectorAll('#ring img')].filter((e) => e.style.display !== 'none' && e.style.visibility !== 'hidden' && e.getAttribute('src')).map((e) => e.getAttribute('src').split('/').pop()); return a.join(' '); })()")
def crop(pg, path, W):
    k = W / 1920; pg.screenshot(path=path, clip={'x': 560 * k, 'y': 640 * k, 'width': 800 * k, 'height': 260 * k}, scale='device')
def shot(pg, tag, name, W, cdp):
    if cdp: cdp.send('Emulation.setVirtualTimePolicy', {'policy': 'pause'})
    src = ring_src(pg); pg.screenshot(path=os.path.join(OUT, f'{tag}_{name}.png')); crop(pg, os.path.join(OUT, f'{tag}_{name}_feet.png'), W)
    if cdp: cdp.send('Emulation.setVirtualTimePolicy', {'policy': 'advance'})
    return src
WANT = {'punch': r'_(landed|blocked|missed)(_r\d)?_[2-4]\.webp|_(blue|red)_[3-5]\.webp', 'step': r'(step_in|back_off|slip_in)(_r\d)?_[1-3]\.webp', 'knockdown': r'(_ko(_r\d)?|_knockdown)_[3-9]\.webp'}
def run(b, W, H):
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2 if False else 1); pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    tag = f'{W}x{H}' + ('_before' if BEFORE else ''); got = {}
    pg.goto(f'{BASE}/fight4.html?a=silk&b=iron&seed=7' + ('&shadows=0' if BEFORE else '')); pg.wait_for_function("document.getElementById('q').textContent !== ''", timeout=60000); pg.wait_for_timeout(1500)
    pg.evaluate(REC); cdp = ctx.new_cdp_session(pg)
    pg.mouse.move(2, 2); got['guard'] = shot(pg, tag, 'guard', W, None)
    n = 0
    while n < MAXN and len(got) < 6:
        n += 1
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        except Exception: break
        if pg.is_visible('#over'): break
        s = state(pg)
        if s == 'lead':
            cards = pg.locator('#cards .ac.click[data-id]')
            for i in range(min(2, cards.count())): cards.nth(0 if i == 0 else min(1, cards.count() - 1)).click(); pg.wait_for_timeout(120)
            pg.mouse.move(2, 2); pg.wait_for_timeout(250)
            if 'built' not in got: got['built'] = shot(pg, tag, 'built', W, None)
            if n % 3 == 0 and pg.locator('[data-mv=in]').count():
                try: pg.click('[data-mv=in]', timeout=1000)
                except Exception: pass
            if pg.is_disabled('#throw'):
                while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(60)
                c = pg.locator('#cards .ac.click[data-id]')
                if c.count(): c.first.click()
            pg.click('#throw')
        elif s == 'answer':
            pg.mouse.move(2, 2); pg.wait_for_timeout(200)
            if 'answer' not in got: got['answer'] = shot(pg, tag, 'answer', W, None)
            pg.locator('#cards [data-ans]').last.click()
        else:
            pg.locator('#cards [data-re], #cards [data-ans]').first.click()
        # the scene plays: catch a punch, a step, a knockdown on the page's own clock
        for _ in range(160):
            src = ring_src(pg)
            for k, rx in WANT.items():
                if k not in got and re.search(rx, src): got[k] = shot(pg, tag, k, W, cdp)
            if pg.evaluate("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'") and not re.search(r'_(landed|blocked|missed|ko|step_in|back_off)', src): break
            pg.wait_for_timeout(25)
    R = pg.evaluate('window.__g1'); R['got'] = got; R['size'] = tag; R['exchanges'] = n
    # the film: 6 s of the ring, 25 fps on the page's paused clock
    fd = os.path.join(OUT, tag + '_film'); os.makedirs(fd, exist_ok=True)
    if not pg.is_visible('#over'):
        s = state(pg)
        if s == 'lead':
            c = pg.locator('#cards .ac.click[data-id]')
            if c.count(): c.first.click(); pg.wait_for_timeout(100)
            pg.click('#throw')
        elif s == 'answer': pg.locator('#cards [data-ans]').last.click()
    cdp.send('Emulation.setVirtualTimePolicy', {'policy': 'pause'}); fr = []
    for i in range(150):
        done = []
        cdp.on('Emulation.virtualTimeBudgetExpired', lambda e: done.append(1))
        cdp.send('Emulation.setVirtualTimePolicy', {'policy': 'pauseIfNetworkFetchesPending', 'budget': 40})
        for _ in range(100):
            if done: break
            pg.wait_for_timeout(5)
        crop(pg, os.path.join(fd, '%03d.png' % i), W); fr.append({'i': i, 'src': ring_src(pg), 'sh': pg.evaluate('window.f4Shadows ? window.f4Shadows() : []')})
    cdp.send('Emulation.setVirtualTimePolicy', {'policy': 'advance'})
    slide = 0.0
    for f in fr:
        for s in f['sh']:
            if not s.get('core') and not s['lift']: slide = max(slide, abs((s['shadow'][0] + s['shadow'][2]) / 2 - s['boot'][0]))
    R['film_frames'] = len(fr); R['film_off_max'] = round(slide, 2); R['film_srcs'] = len(set(f['src'] for f in fr))
    json.dump(fr, open(os.path.join(fd, 'frames.json'), 'w'))
    ctx.close(); return R, errs
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); bad = 0
    for W, H in SIZES:
        R, errs = run(b, W, H)
        r4 = {k: v for k, v in R['over'].items() if re.search(r'#rs\b|#rslane|in #rs$', k)}   # the beat screen's duel lane: RESOLVE4 rebuilds it
        over = {k: v for k, v in R['over'].items() if k not in r4}
        if r4: print('GROUND_PAGE_RESOLVE4 %s the duel lane over the boots (RESOLVE4 moves it below the floor): %s' % (R['size'], json.dumps({k: [v['n'], v['rect'], v['src']] for k, v in list(r4.items())[:6]})))
        print(json.dumps(R)); print('GROUND_BOUNDS %s boots+shadows (stage px) %s' % (R['size'], json.dumps({k: [round(x) for x in v] for k, v in R['box'].items()})))
        ok = BEFORE or (not over and R['gapMax'] <= 2 and R['offMax'] <= 4 and R['film_off_max'] <= 4)
        bad += not ok
        print('GROUND_PAGE %s frames=%d boots=%d planted=%d gap_max=%.1f off_max=%.1f film_off_max=%.1f over=%s errs=%d %s' % (R['size'], R['frames'], R['boots'], R['planted'], R['gapMax'], R['offMax'], R['film_off_max'], list(over)[:8], len(errs), 'ok' if ok else 'FAIL'))
        for e in errs[:3]: print('PAGEERROR', e[:200])
    b.close()
sys.exit(1 if bad else 0)
