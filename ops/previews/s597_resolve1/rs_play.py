# RESOLVE1 (S597): play fight4.html like a player (random legal clicks) in headless Edge and watch each beat resolve.
#   PORT=<port> python ops/previews/s597_resolve1/rs_play.py <out_dir> [seconds=90] [seed=3] [height=1080] [video=0] [speed=1]
# Saves stills of a beat mid-resolve (two cards met, the stamp, a number in flight), the ticker and the chip row, and HISTORY
# opened once (H) with its beat lines. Prints RS_PLAY with the counts; any page error fails it.
import sys, os, random, json, time
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; SECS = float(sys.argv[2]) if len(sys.argv) > 2 else 90; SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 3
HGT = int(sys.argv[4]) if len(sys.argv) > 4 else 1080; VID = len(sys.argv) > 5 and sys.argv[5] == '1'; SPD = sys.argv[6] if len(sys.argv) > 6 else '1'
os.makedirs(OUT, exist_ok=True); rnd = random.Random(SEED); PORT = os.environ.get('PORT', '8793')
URL = f'http://127.0.0.1:{PORT}/fight4.html?seed={SEED}'
PROBE = r"""(() => { const q = (s) => document.querySelectorAll(s), st = document.getElementById('stage'), S = st.getBoundingClientRect(), sc = S.width / 1920;
  const cards = [...q('#rs .rc.up')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round((r.left - S.left) / sc), Math.round((r.top - S.top) / sc), Math.round(r.width / sc)]; });
  const tk = [...q('#rstk .tl')].map((x) => x.innerText.replace(/\s+/g, ' ').trim()); let low = 0; for (const e of q('#rs *, #rstk *, #rsch *')) { const r = e.getBoundingClientRect(); if (r.height) low = Math.max(low, (r.bottom - S.top) / sc); }
  return { on: st.classList.contains('rs-on') && st.classList.contains('playing'), cards, stamp: q('#rs .rst').length, num: q('#rs .rnum').length, tk, chips: q('#rsch .chp').length, low: Math.round(low), narrOp: getComputedStyle(document.getElementById('narr') || st).opacity }; })()"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 1920, 'height': HGT}, **({'record_video_dir': os.path.join(OUT, 'vid'), 'record_video_size': {'width': 1920, 'height': 1080}} if VID else {}))
    pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and 'snd/voice' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.add_init_script(f"localStorage.setItem('f4rspd', '{SPD}'); localStorage.setItem('f4comm', 'off');")
    pg.goto(URL); pg.wait_for_timeout(1800)
    t0 = time.time(); shots = {}; mx = {'beats': 0, 'tk': 0, 'stills': 0, 'lines': set(), 'low': 0, 'meet': 0, 'cardTop': 9999}; hist = None
    def shot(name):
        if name in shots: return
        pth = os.path.join(OUT, name + '.png'); pg.screenshot(path=pth); shots[name] = pth
    while time.time() - t0 < SECS and not errs:
        r = pg.evaluate(PROBE)
        if r['on']:
            mx['tk'] = max(mx['tk'], len(r['tk'])); mx['chips'] = max(mx.get('chips', 0), r['chips']); mx['low'] = max(mx['low'], r['low']); mx['lines'].update(r['tk'])
            if len(r['cards']) == 2: mx['meet'] += 1; mx['cardTop'] = min(mx['cardTop'], min(c[1] for c in r['cards']))
            if len(r['cards']) == 2 and r['stamp'] and r['num'] and mx['stills'] < 4: mx['stills'] += 1; shot(f"mid_{mx['stills']}")
            elif len(r['cards']) == 2 and r['stamp'] and 'mid_stamp' not in shots: shot('mid_stamp')
            elif len(r['cards']) == 1 and 'lift' not in shots: shot('lift')
            if len(r['tk']) >= 3 and 'ticker3' not in shots: shot('ticker3')
            pg.wait_for_timeout(40); continue
        if pg.is_visible('#over'): shot('over'); break
        go = pg.locator('#goon')
        if go.count() and go.is_visible():
            if hist is None and pg.locator('#nhist').count():
                shot('verdict'); pg.keyboard.press('h'); pg.wait_for_timeout(300)
                hist = pg.evaluate("(() => { const m = document.getElementById('nhmod'); return m ? { rows: m.querySelectorAll('.hr').length, beats: m.querySelectorAll('.bt li').length, txt: m.innerText.slice(0, 400) } : null; })()")
                shot('history'); pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
            pg.wait_for_timeout(1500); go.click(); continue
        thr = pg.locator('#throw'); opts = pg.locator('#cards [data-ans], #cards [data-re], #stage [data-re]')
        if thr.count() and thr.is_visible():
            pg.wait_for_timeout(600)
            for _ in range(rnd.randint(1, 3)):
                c = pg.locator('.ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if not pg.is_disabled('#throw'): pg.click('#throw')
            pg.wait_for_timeout(80); continue
        if opts.count(): pg.wait_for_timeout(500); opts.nth(rnd.randrange(opts.count())).click(); pg.wait_for_timeout(80); continue
        pg.wait_for_timeout(80)
    vpath = str(pg.video.path()) if VID and pg.video else None
    ctx.close(); b.close()
    lines = sorted(mx['lines'])
    print('RS_PLAY', json.dumps({'errors': errs[:5], 'ticker_max': mx['tk'], 'chips_max': mx.get('chips', 0), 'meet_samples': mx['meet'], 'card_top_min': mx['cardTop'], 'lowest_px': mx['low'], 'stills': list(shots), 'history': hist, 'video': vpath}))
    for l in lines[:25]: print('  |', l)
    json.dump({'lines': lines, 'video': vpath, 'shots': shots}, open(os.path.join(OUT, 'rs_play.json'), 'w'), indent=1)
