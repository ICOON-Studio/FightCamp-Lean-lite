# NARRATE7 (copy of NARRATE6's): PORT env (8797 = the NARRATE7 worktree, 8796 = main before); per line kind and per mode (compact = the hand up, enlarged = playing) the computed font-size, the measured cap height (canvas, the element's own font) and the colour; HISTORY opened once (H) and closed (ESC).
# NARRATE6 (copy of NARRATE5's): port 8799 = the NARRATE6 worktree; measures the 22 px floor over the booth, his picks AND the strip, the booth's gap to the tray, the CRIT! slab's edge margin, and the px of each line kind.
# NARRATE3 (copy of NARRATE2's; holds each result 4 s like a player): play fight4.html like a player (random legal clicks) and watch the narrator.
#   python ops/previews/s597_narrate1/narr_play.py <out_dir> <look a|b|c> <fast|real> [seconds=70] [seed=3] [video=0]
# fast: whole bouts with ?fast=1, reports errors, bouts, narrator lines and voice repeats per round.
# real: real speed; a screenshot every 2.5 s (+ the end panel), every voice play logged with its time (voice_log.json);
#       video=1 also records the page (no sound - narr_film.py lays the voice on it).
import sys, os, random, json, time
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
OUT, LOOK, MODE = sys.argv[1], sys.argv[2], sys.argv[3]; SECS = float(sys.argv[4]) if len(sys.argv) > 4 else 70; SEED = int(sys.argv[5]) if len(sys.argv) > 5 else 3; VID = len(sys.argv) > 6 and sys.argv[6] == '1'; HGT = int(sys.argv[7]) if len(sys.argv) > 7 else 1080
os.makedirs(OUT, exist_ok=True); rnd = random.Random(SEED)
PORT = os.environ.get('PORT', '8797'); URL = f'http://127.0.0.1:{PORT}/fight4.html?seed={SEED}&narr={LOOK}' + ('&fast=1' if MODE == 'fast' else '')
INIT = """window.__vlog = []; window.__t0 = performance.now(); const _p = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () { window.__vlog.push({ t: Date.now(), src: this.src, r: (window.f4 && window.f4.G && window.f4.G()) ? window.f4.G().round : 0 }); return _p.call(this).catch(() => {}); };
window.addEventListener('unhandledrejection', (e) => console.error('REJECTION ' + (e.reason && e.reason.stack || e.reason)));"""
# NARRATE5: the booth's smallest text (stage px) and any cut line (an element whose text overflows its box), every sample
MEAS = """(() => { const st = document.getElementById('stage'), S = st.getBoundingClientRect(), sc = S.width / 1920; let minpx = 99, cut = 0, bot = 0, gapBad = 0, edgeBad = 0, minStrip = 99, stripCut = 0; const smalls = [], kinds = {};
  const X = (v) => (v - S.left) / sc, Y = (v) => (v - S.top) / sc, own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const nar = document.getElementById('narr');
  for (const root of [nar, document.getElementById('habits')]) { if (!root) continue; const rr = root.getBoundingClientRect(); if (root.id === 'narr' && rr.height) bot = Math.max(bot, Y(rr.bottom));
    for (const el of root.querySelectorAll('*')) { if (!el.offsetParent || !el.childNodes.length || !own(el)) continue; if (getComputedStyle(el).visibility === 'hidden') continue;
      const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < minpx) minpx = fs; if (fs < 22) smalls.push(root.id + ':' + (el.className || el.tagName) + ':' + fs);
      if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible' && el.clientWidth) { cut++; smalls.push('CUTW ' + (el.className || el.tagName) + ': ' + el.textContent.slice(0, 60)); } }
    if (root.id === 'narr') for (const c of root.children) if (c.scrollHeight > c.clientHeight + 2 && c.clientHeight && !(c.tagName === 'DIV' && c.classList.contains('nay') && nar.classList.contains('hand'))) { cut++; smalls.push('CUTH ' + c.className + ' ' + c.scrollHeight + '>' + c.clientHeight + ' lim ' + (nar.dataset.lim || '') + ' ' + document.getElementById('stage').className + ': ' + c.textContent.slice(0, 40)); } }
  const md = nar && (nar.classList.contains('hand') || nar.className.match(/\bt[1-5]\b/)) ? 'compact' : 'enlarged', cv = (window.__cv = window.__cv || document.createElement('canvas').getContext('2d'));
  const K = (sel, name) => { for (const e of (nar ? nar.querySelectorAll(sel) : [])) { if (!e.offsetParent || getComputedStyle(e).display === 'none') continue; const cs = getComputedStyle(e), f = parseFloat(cs.fontSize); cv.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      const ch = cv.measureText('H').actualBoundingBoxAscent; let op = 1; for (let x = e; x && x !== document.body; x = x.parentElement) op *= parseFloat(getComputedStyle(x).opacity); const a = (cs.color.match(/[\d.]+/g) || [])[3]; (kinds[md + ' ' + name] = kinds[md + ' ' + name] || []).push([f, Math.round(ch * 10) / 10, Math.round(op * (a == null ? 1 : +a) * 100), cs.color]); break; } };
  K('.npb b', 'headline'); K('.hero', 'hero'); K('.chs .cl', 'chain'); K('.nay p', 'why'); K('.nay .pc', 'why line 2'); K('.nx', 'next'); K('.nx .nw', 'next punch'); K('.ls', 'last'); K('.nay li', 'round story'); K('.chs .k0, .chs .k1', 'chip'); K('.kq', 'gloss'); K('.chs .kg', 'never thrown'); K('.chs i', 'total'); K('.st', 'tag'); K('.who span', 'label');
  if (nar) kinds['zstep ' + (['t5', 't4', 't3', 't2', 't1'].find((c) => nar.classList.contains(c)) || 't0')] = [1];
  /* the gap to the tray: 24 px from the booth's bottom to any tray / strip box under it */
  if (nar && nar.getBoundingClientRect().height) { const b = nar.getBoundingClientRect(), x0 = X(b.left), x1 = X(b.right), yb = Y(b.bottom);
    for (const id of ['range', 'coming', 'q', 'cards', 'last', 'gobox']) { const x = document.getElementById(id); if (!x || !x.offsetParent || (!x.textContent.trim() && !x.querySelector('img,button'))) continue; let top = 1e9;
      for (const y of [x, ...x.querySelectorAll('*')]) { const r = y.getBoundingClientRect(); if (!r.height || !r.width || X(r.right) < x0 || X(r.left) > x1) continue; top = Math.min(top, Y(r.top)); }
      if (top - yb < 24) { gapBad++; smalls.push('GAP ' + id + ' ' + Math.round(top - yb) + ' lim ' + (nar.dataset.lim || '') + ' ' + nar.style.maxHeight); } } }
  /* the CRIT! slab and the moment words: 48 px off every edge */
  for (const el of document.querySelectorAll('#slab.go .a, #slab.go .b, #arena .fx-layer *')) { if (!el.offsetParent || !own(el)) continue; const tt = el.closest('.fx-title, #slab'); if (tt && (tt.getAnimations ? tt.getAnimations({ subtree: true }) : []).some((a) => a.playState === 'running' && /fxSlide|fxFrom|slin|fxSlam|fxUp|fxDrop|fxGh/.test(a.animationName || ''))) continue;   /* the slide-in frames enter from off screen: the bar is the resting place */ const r = el.getBoundingClientRect(); if (!r.width) continue;
    if (X(r.left) < 48 || X(r.right) > 1872 || Y(r.top) < 48) { edgeBad++; smalls.push('EDGE ' + (el.className || el.tagName) + ' ' + Math.round(X(r.left)) + '..' + Math.round(X(r.right)) + ': ' + el.textContent.slice(0, 30)); } }
  /* the strip: every line 22 px or more */
  const last = document.getElementById('last'); if (last && last.offsetParent) for (const el of last.querySelectorAll('*')) { if (!el.offsetParent || !own(el)) continue; const f = parseFloat(getComputedStyle(el).fontSize); if (f < minStrip) minStrip = f; if (f < 22) smalls.push('STRIP ' + (el.className || el.tagName) + ':' + f);
    { const bt = el.closest('.bt'); if (bt) { const q = el.getBoundingClientRect(), w = bt.getBoundingClientRect(); if (q.width && (q.right > w.right + 2 || q.bottom > w.bottom + 2)) { stripCut++; smalls.push('STRIPCLIP ' + (el.className || el.tagName) + ': ' + el.textContent.slice(0, 30)); } } }
    if (Y(el.getBoundingClientRect().bottom) > 1078) { stripCut++; smalls.push('STRIPLOW ' + (el.className || el.tagName) + ' ' + Math.round(Y(el.getBoundingClientRect().bottom)) + ': ' + el.textContent.slice(0, 30)); }
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible' && el.clientWidth) { stripCut++; smalls.push('STRIPCUT ' + (el.className || el.tagName) + ': ' + el.textContent.slice(0, 40)); } }
  return { minpx, cut, bot, smalls, gapBad, edgeBad, minStrip, stripCut, kinds }; })()"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    # NARRATE4: video=1 records a real video (Playwright, ~25 fps) - the old screenshot loop reached ~1.4 fps and read as stutter
    ctx = b.new_context(viewport={'width': 1920, 'height': HGT}, **({'record_video_dir': os.path.join(OUT, 'vid'), 'record_video_size': {'width': 1920, 'height': 1080}} if VID and MODE == 'real' else {}))
    wall0 = time.time(); pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and 'ERR_CONNECTION_REFUSED' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    failed = []; pg.on('requestfailed', lambda r: failed.append(r.url))
    pg.add_init_script(INIT); pg.goto(URL); pg.wait_for_timeout(1500)
    MS = {'minpx': 99, 'cut': 0, 'n': 0, 'maxbot': 0, 'smalls': set(), 'gap': 0, 'edge': 0, 'minstrip': 99, 'stripcut': 0, 'kinds': {}}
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
        if False:
            last_frame = time.time(); fp = os.path.join(OUT, 'frames', f'{len(frames):05d}.jpg'); pg.screenshot(path=fp, type='jpeg', quality=72); frames.append([fp, last_frame * 1000])
        if MODE == 'real' and not VID and time.time() - last_shot > 2.5: last_shot = time.time(); shot('play')
        if pg.locator('#narr').count():
            mm = pg.evaluate(MEAS); MS['minpx'] = min(MS['minpx'], mm['minpx']); MS['cut'] += mm['cut']; MS['n'] += 1; MS['maxbot'] = max(MS['maxbot'], mm['bot']); MS['smalls'].update(mm['smalls']); MS['gap'] += mm['gapBad']; MS['edge'] += mm['edgeBad']; MS['minstrip'] = min(MS['minstrip'], mm['minStrip']); MS['stripcut'] += mm['stripCut']
            for kk, vv in mm['kinds'].items(): MS['kinds'].setdefault(kk, []).extend(vv)
            t = pg.inner_text('#narr'); [lines.add(x.strip()) for x in t.split('\n') if x.strip()]
        if pg.is_visible('#over'):
            if MODE == 'real': shot('over'); break
            a, n = narr_rep(); nrep += a; nspoke += n; bouts += 1; pg.click('#again'); pg.wait_for_timeout(300); continue
        go = pg.locator('#goon')
        if not MS.get('hist') and go.count() and go.is_visible() and pg.locator('#nhist').count():
            pg.keyboard.press('h'); pg.wait_for_timeout(250); hv = pg.evaluate("(() => { const m = document.getElementById('nhmod'); return m ? { rows: m.querySelectorAll('.hr').length, txt: m.innerText.slice(0, 300) } : null; })()")
            if MODE == 'real': shot('history')
            pg.keyboard.press('Escape'); pg.wait_for_timeout(150); MS['hist'] = {'open': hv, 'closed': pg.locator('#nhmod').count() == 0}; print('HISTORY', json.dumps(MS['hist'])[:400])
        if go.count() and go.is_visible(): pg.wait_for_timeout(4000 if MODE == 'real' else 0); go.click(); continue   # NARRATE3: a player reads each result >= 4 s (the page adds 4 s before the round story's button)
        q = pg.inner_text('#q') if pg.locator('#q').count() else ''
        thr = pg.locator('#throw'); opts = pg.locator('#cards [data-ans], #cards [data-re], #stage [data-ans], #stage [data-re]')
        if thr.count() and thr.is_visible():
            if MODE == 'real': pg.wait_for_timeout(2500)   # NARRATE3: a player reads before he picks
            for _ in range(rnd.randint(1, 3)):
                c = pg.locator('.ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            if not pg.is_disabled('#throw'): pg.click('#throw')
            pg.wait_for_timeout(80); continue
        if opts.count():
            if MODE == 'real': pg.wait_for_timeout(2500)   # NARRATE3: a player reads before he picks
            opts.nth(rnd.randrange(opts.count())).click(); pg.wait_for_timeout(80); continue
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
    vpath = str(pg.video.path()) if (VID and MODE == 'real' and pg.video) else None
    print(f'NARR {LOOK} {MODE}: bouts {bouts}, narrator lines seen {len(lines)}, voice plays {len(vlog)}, narrator voice lines {nspoke}, repeats inside a round {nrep}, errors {len(errs)}')
    print(f"BOOTH samples {MS['n']}, smallest text {MS['minpx']} px (in 1080 stage px), samples with cut text {MS['cut']}, lowest booth bottom y {MS['maxbot']:.0f}", sorted(MS['smalls'])[:14])
    print(f"NARRATE6 bars: booth under 22 px {sum(1 for x in MS['smalls'] if ':' in x and x.split(':')[0] in ('narr','habits'))} kinds, gap to tray < 24 px {MS['gap']}, words within 48 px of an edge {MS['edge']}, strip smallest {MS['minstrip']} px, strip ellipsis samples {MS['stripcut']}")
    LP = {}
    for k, v in sorted(MS['kinds'].items()):
        if k.startswith('zstep'): LP[k] = len(v); continue
        LP[k] = {'px': [min(x[0] for x in v), max(x[0] for x in v)], 'cap': [min(x[1] for x in v), max(x[1] for x in v)], 'alpha%': min(x[2] for x in v), 'color': v[0][3], 'n': len(v)}
    print('LINE PX', json.dumps(LP))
    json.dump(LP, open(os.path.join(OUT, 'line_px.json'), 'w'), indent=1)
    print('SMALLS', sorted(MS['smalls'])[:30])
    for e in errs[:6]: print('  ERR', e[:400])
    for u in failed[:8]: print('  FAILED', u)
    for l in sorted(lines)[:40]: print('  |', l[:150])
    ctx.close(); b.close()
    json.dump({'wall0': wall0, 'vlog': vlog, 'frames': frames, 'video': vpath, 'vt0': wall0 * 1000}, open(os.path.join(OUT, 'voice_log.json'), 'w'), indent=1)
