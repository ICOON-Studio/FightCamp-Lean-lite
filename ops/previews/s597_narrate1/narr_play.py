# NARRATE1: play fight4.html like a player (random legal clicks) and watch the narrator.
#   python ops/previews/s597_narrate1/narr_play.py <out_dir> <look a|b|c> <fast|real> [seconds=70] [seed=3] [video=0]
# fast: whole bouts with ?fast=1, reports errors, bouts, narrator lines and voice repeats per round.
# real: real speed; a screenshot every 2.5 s (+ the end panel), every voice play logged with its time (voice_log.json);
#       video=1 also records the page (no sound - narr_film.py lays the voice on it).
import sys, os, random, json, time
from playwright.sync_api import sync_playwright
OUT, LOOK, MODE = sys.argv[1], sys.argv[2], sys.argv[3]; SECS = float(sys.argv[4]) if len(sys.argv) > 4 else 70; SEED = int(sys.argv[5]) if len(sys.argv) > 5 else 3; VID = len(sys.argv) > 6 and sys.argv[6] == '1'
os.makedirs(OUT, exist_ok=True); rnd = random.Random(SEED)
URL = f'http://127.0.0.1:8797/fight4.html?seed={SEED}&narr={LOOK}' + ('&fast=1' if MODE == 'fast' else '')
INIT = """window.__vlog = []; window.__t0 = performance.now(); const _p = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () { window.__vlog.push({ t: Date.now(), src: this.src, r: (window.f4 && window.f4.G && window.f4.G()) ? window.f4.G().round : 0 }); return _p.call(this).catch(() => {}); };
window.addEventListener('unhandledrejection', (e) => console.error('REJECTION ' + (e.reason && e.reason.stack || e.reason)));"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    pg = ctx.new_page(); errs = []; wall0 = time.time()
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and 'ERR_CONNECTION_REFUSED' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    failed = []; pg.on('requestfailed', lambda r: failed.append(r.url))
    pg.add_init_script(INIT); pg.goto(URL); pg.wait_for_timeout(1500)
    bouts, lines, last_shot, shot_n, t0, nrep, nspoke = 0, set(), 0, 0, time.time(), 0, 0
    frames, last_frame = [], 0
    if VID: os.makedirs(os.path.join(OUT, 'frames'), exist_ok=True)
    def narr_rep():
        sp = pg.evaluate('window.f4Narr ? window.f4Narr.spoke : []'); seen = set(); r = 0
        for v in sp:
            k = (v['r'], v['f'])
            if k in seen: r += 1
            seen.add(k)
        return r, len(sp)
    def shot(tag):
        global shot_n; shot_n += 1; pg.screenshot(path=os.path.join(OUT, f'{shot_n:03d}_{tag}.png'))
    while time.time() - t0 < SECS:
        if errs: break
        if MODE == 'real' and VID and time.time() - last_frame > 0.2:
            last_frame = time.time(); fp = os.path.join(OUT, 'frames', f'{len(frames):05d}.jpg'); pg.screenshot(path=fp, type='jpeg', quality=72); frames.append([fp, last_frame * 1000])
        if MODE == 'real' and time.time() - last_shot > 2.5: last_shot = time.time(); shot('play')
        if pg.locator('#narr').count():
            t = pg.inner_text('#narr'); [lines.add(x.strip()) for x in t.split('\n') if x.strip()]
        if pg.is_visible('#over'):
            if MODE == 'real': shot('over'); break
            a, n = narr_rep(); nrep += a; nspoke += n; bouts += 1; pg.click('#again'); pg.wait_for_timeout(300); continue
        go = pg.locator('#goon')
        if go.count() and go.is_visible(): pg.wait_for_timeout(1400 if MODE == 'real' else 0); go.click(); continue
        q = pg.inner_text('#q') if pg.locator('#q').count() else ''
        thr = pg.locator('#throw'); opts = pg.locator('#cards [data-ans], #cards [data-re], #stage [data-ans], #stage [data-re]')
        if thr.count() and thr.is_visible():
            for _ in range(rnd.randint(1, 3)):
                c = pg.locator('.ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if not pg.is_disabled('#throw'): pg.click('#throw')
            pg.wait_for_timeout(80); continue
        if opts.count(): opts.nth(rnd.randrange(opts.count())).click(); pg.wait_for_timeout(80); continue
        cor = pg.locator('[data-corner], #stage .corner button, #corner [data-pick]')
        if cor.count() and cor.first.is_visible(): cor.first.click(); pg.wait_for_timeout(80); continue
        pg.wait_for_timeout(100)
    a, n = narr_rep(); nrep += a; nspoke += n
    vlog = pg.evaluate('window.__vlog'); rnds = {}
    rep = 0
    for v in vlog:
        k = (v['r'], v['src'])
        if k in rnds: rep += 1
        rnds[k] = 1
    json.dump({'wall0': wall0, 'vlog': vlog, 'frames': frames}, open(os.path.join(OUT, 'voice_log.json'), 'w'), indent=1)
    print(f'NARR {LOOK} {MODE}: bouts {bouts}, narrator lines seen {len(lines)}, voice plays {len(vlog)}, narrator voice lines {nspoke}, repeats inside a round {nrep}, errors {len(errs)}')
    for e in errs[:6]: print('  ERR', e[:400])
    for u in failed[:8]: print('  FAILED', u)
    for l in sorted(lines)[:40]: print('  |', l[:150])
    ctx.close(); b.close()
