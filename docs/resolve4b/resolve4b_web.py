# RESOLVE4B web driver (from docs/resolve4/resolve4_web.py): plays exchanges of fight4.html (served from this worktree) and reads the
# two NEW read-outs on the page - the boxes beside R1 (the judge's round count as the punches land, the judges' card at the bell, and
# the caption that says which one it is) and HIS ANSWERS as counts with the card paintings - then saves stills of a beat and the bell.
#   python docs/resolve4b/resolve4b_web.py <out_dir> <port> [w=1920] [h=1080] [exchanges=5] [seed=7]
import sys, os
from playwright.sync_api import sync_playwright

OUT, PORT = sys.argv[1], sys.argv[2]
W = int(sys.argv[3]) if len(sys.argv) > 3 else 1920
H = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
NEX = int(sys.argv[5]) if len(sys.argv) > 5 else 5
SEED = int(sys.argv[6]) if len(sys.argv) > 6 else 7
os.makedirs(OUT, exist_ok=True)
TAG = f'web{H}'
READ = """() => { const mid = document.getElementById('hudmid'), jd = [...mid.querySelectorAll('.jd')], cap = mid.querySelector('.hex .jc');
  const hbi = [...document.querySelectorAll('#habits .hbi')].map((e) => (e.querySelector('img') ? 'art' : 'word') + ':' + e.textContent.trim() + (e.classList.contains('most') ? '^' : ''));
  return { boxes: jd.map((e) => e.textContent.trim()), cap: cap ? cap.textContent.trim() : '', most: (document.querySelector('#habits .hbi.most') || {}).outerHTML ? 1 : 0,
    icons: hbi, picks: (document.querySelector('#habits .ph') || {}).textContent || '', rd: window.f4 ? window.f4.G().roundDealt : null }; }"""
CLIP = """() => { const out = [], st = document.getElementById('stage');
  for (const el of st.querySelectorAll('#hudmid *, #habits *')) { if (!el.offsetParent) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!own) continue; const t = el.textContent.trim();
    const hid = /hidden|clip/.test(cs.overflowX + cs.overflow), wide = el.scrollWidth > el.clientWidth + 1, tall = el.scrollHeight > el.clientHeight + 2;
    if ((cs.textOverflow === 'ellipsis' && wide) || (hid && (wide || tall)) || t.endsWith('...')) out.push((el.className || el.tagName) + ': ' + t.slice(0, 50)); }
  return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': W, 'height': H})
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(f'http://127.0.0.1:{PORT}/fight4.html?auto=1&seed={SEED}')
    pg.wait_for_timeout(1500)
    pg.evaluate("localStorage.setItem('f4comm','off')")
    beats, caps, bells, icons = [], set(), [], set()
    bee = None
    ex = 0
    while ex < NEX:
        try:
            pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=40000)
        except Exception:
            print('STUCK')
            break
        if pg.is_visible('#over'):
            break
        did = pg.evaluate("""() => { const q = (s) => [...document.querySelectorAll(s)].filter((x) => x.offsetParent && !x.disabled);
          if (q('#throw').length) { for (const c of q('#cards [data-id]').slice(0, 2)) c.click(); return 'throw'; }
          for (const s of ['[data-ans]', '[data-re]', '#goon', '#throw']) { const x = q(s)[0]; if (x) { x.click(); return s; } } return ''; }""")
        if not did:
            pg.wait_for_timeout(400)
            continue
        if did == 'throw':
            pg.wait_for_timeout(150)
            pg.evaluate("() => { const t = document.getElementById('throw'); if (t && t.offsetParent && !t.disabled) t.click(); }")
        ex += 1
        for i in range(160):
            pg.wait_for_timeout(100)
            s = pg.evaluate(READ)
            if s['cap']:
                caps.add(s['cap'])
            if s['boxes'] and s['boxes'] != ['0', '0'] and sum(int(x) for x in s['boxes']) > 0:
                beats.append(tuple(s['boxes']))
                if bee is None:
                    bee = s
                    pg.screenshot(path=os.path.join(OUT, f'{TAG}_count.png'))
            for x in pg.evaluate(CLIP):
                errs.append('CLIP ' + x)
            if s['cap'] == 'THE CARD' and not bells:   # the bell: the boxes hold the judges' card
                bells.append(s)
                pg.screenshot(path=os.path.join(OUT, f'{TAG}_bell.png'))
                break
            if pg.evaluate("document.getElementById('q').textContent !== ''") or pg.is_visible('#over'):
                break   # the next pick is ready: the exchange has played out
        pg.evaluate("() => { const g = document.getElementById('goon'); if (g && g.offsetParent) g.click(); }")
        pg.wait_for_timeout(200)
        if bells:
            break
    b.close()
    seen_icon = sorted({x for s in bells + ([bee] if bee else []) for x in (s and s['icons'] or [])})
    print(f'RESOLVE4B_WEB exchange_states={len(beats)} first={beats[0] if beats else None} caps={sorted(caps)}')
    print(f'RESOLVE4B_WEB answers_row={seen_icon} most_ringed={sum(1 for x in seen_icon if x.endswith("^"))} picks="{bells[0]["picks"].strip() if bells else ""}"')
    print(f'RESOLVE4B_WEB bells={len(bells)} card={bells[0]["boxes"] if bells else None} errors={errs[:6]}')
    sys.exit(1 if (errs or not bells or len(beats) < 3) else 0)
