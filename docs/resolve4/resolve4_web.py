# RESOLVE4 web driver (from RESOLVE3's): the verdict is the card #rsv; plays exchanges of fight4.html (served from this worktree) and, during each beat, records what the duel
# lane shows; saves stills of a landed / blocked / feint beat and the verdict; scans the stage for clipped labels.
#   python docs/resolve4/resolve4_web.py <out_dir> <port> [w=1920] [h=1080] [exchanges=6] [seed=5] [film=0]
import sys, os, json
from playwright.sync_api import sync_playwright
OUT, PORT = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 1920; H = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
NEX = int(sys.argv[5]) if len(sys.argv) > 5 else 6; SEED = int(sys.argv[6]) if len(sys.argv) > 6 else 5; FILM = len(sys.argv) > 7 and sys.argv[7] == '1'
os.makedirs(OUT, exist_ok=True); TAG = f'web{H}'
LANE = """() => { const st = document.getElementById('stage'); const rs = [...document.querySelectorAll('#rs .rc')];
  return { on: st.classList.contains('rs-on') && st.classList.contains('playing'), cards: rs.length, up: rs.filter((c) => c.classList.contains('up')).length,
    stamp: [...document.querySelectorAll('#rs .rst')].map((s) => s.textContent).join('|'), line: (document.querySelector('#rstk .tl') || {}).textContent || '',
    head: (document.querySelector('#narr .npb > b') || {}).textContent || '', why: (document.querySelector('#narr .nay p') || {}).textContent || '' }; }"""
CLIP = """() => { const out = []; const st = document.getElementById('stage');
  for (const el of st.querySelectorAll('#rs *, #rstk *, #narr *, #nhmod *, #beats *, #rsspd, #rsv *')) { if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue; const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!own) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue; const t = el.textContent.trim();
    const hid = /hidden|clip/.test(cs.overflowX + cs.overflow), wide = el.scrollWidth > el.clientWidth + 1, tall = el.scrollHeight > el.clientHeight + 2;
    if ((cs.textOverflow === 'ellipsis' && wide) || (hid && (wide || tall)) || t.endsWith('...') || t.endsWith(String.fromCharCode(8230))) out.push((el.id || el.className || el.tagName) + ': ' + t.slice(0, 60)); }
  return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': W, 'height': H}); errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(f'http://127.0.0.1:{PORT}/fight4.html?auto=1&seed={SEED}'); pg.wait_for_timeout(1500)
    pg.evaluate("localStorage.setItem('f4comm','off')")
    rec, kinds, empty, clips, n, ex = [], {}, 0, set(), 0, 0
    while ex < NEX:
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=40000)
        except Exception: print('STUCK'); break
        if pg.is_visible('#over'): break
        did = pg.evaluate("""() => { const q = (s) => [...document.querySelectorAll(s)].filter((x) => x.offsetParent && !x.disabled);
          if (q('#throw').length) { for (const c of q('#cards [data-id]').slice(0, 2)) c.click(); return 'throw'; }
          for (const s of ['[data-ans]', '[data-re]', '#goon', '#throw']) { const x = q(s)[0]; if (x) { x.click(); return s; } } return ''; }""")
        if not did: pg.wait_for_timeout(500); continue
        if did == 'throw': pg.wait_for_timeout(150); pg.evaluate("() => { const t = document.getElementById('throw'); if (t && t.offsetParent && !t.disabled) t.click(); }")
        print('PICK', ex, did, flush=True)
        ex += 1; seen = False
        for i in range(400):
            pg.wait_for_timeout(100); s = pg.evaluate(LANE)
            if i == 20 and not seen: print('STATE', pg.evaluate("document.getElementById('stage').className"), flush=True)
            if s['on']:
                seen = True
                if s['line'] and s['cards'] == 0 and not s['stamp']: empty += 1
                rec.append({'ex': ex, **s})
                key = s['stamp'].split('|')[-1] if s['stamp'] else ''
                kmap = {'LANDED': 'landed', 'CRIT': 'landed', 'BLOCKED': 'blocked', 'SLIPPED': 'blocked', 'ROLLED': 'blocked', 'FEINT': 'feint', 'FEINT USED': 'feint', 'TRADED': 'trade', 'TRADE': 'trade', 'MISSED': 'blocked', 'DOWN': 'down', 'DOWN!': 'down'}
                k = kmap.get(key)
                if k and k not in kinds and s['cards'] >= 1:
                    pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(OUT, f'{TAG}_{k}.png')); kinds[k] = 1
                    for c in pg.evaluate(CLIP): clips.add(k + ' ' + c)
                if FILM: pg.screenshot(path=os.path.join(OUT, f'film_{n:04d}.jpg'), type='jpeg', quality=70); n += 1
            elif seen:
                pg.wait_for_timeout(700)
                if 'verdict' not in kinds: pg.screenshot(path=os.path.join(OUT, f'{TAG}_verdict.png')); kinds['verdict'] = 1
                for c in pg.evaluate(CLIP): clips.add('verdict ' + c)
                break
    pg.keyboard.press('KeyH'); pg.wait_for_timeout(400); pg.screenshot(path=os.path.join(OUT, f'{TAG}_history.png'))
    for c in pg.evaluate(CLIP): clips.add('history ' + c)
    json.dump(rec, open(os.path.join(OUT, f'{TAG}_lane.json'), 'w'), indent=0)
    print(f'RESOLVE4_WEB {W}x{H} exchanges={ex} samples={len(rec)} empty_lane={empty} stills={sorted(kinds)} clipped={len(clips)} errors={errs[:3]}')
    for c in sorted(clips)[:30]: print('CLIP', c)
    b.close()
