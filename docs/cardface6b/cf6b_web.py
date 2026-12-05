# CARDFACE6B (S600): web stills of the REAL fight page (fight4.html) in headless Edge - the lead hand (punch cards, red where it
# lands), the answer hand (defence cards, blue where it covers), and the small two-row faces (the hand's #cards.mini layout, the
# real lead cards regrouped into it) - for the boxing and the kickboxing deck at one size. Also a 2x close-up of each hand.
# Checks on every card it sees: a defence seat is in the cover look (.h4cov), a punch seat is not, a small face shows its seat.
#   python docs/cardface6b/cf6b_web.py <out_dir> <port> <width> <height>
import sys, os, time
from playwright.sync_api import sync_playwright
OUT, PORT, W, H = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(OUT, exist_ok=True)
STATE = """(() => { const q = (s) => document.querySelector(s); const v = (e) => e && getComputedStyle(e).display !== 'none';
  return { q: (q('#q') || {}).textContent || '', over: v(q('#over')), go: !!q('#goon'), ttl: (q('#coming .ttl') || {}).innerText || '' }; })()"""
CHECK = """(() => { const out = { def: 0, defBad: [], punch: 0, punchBad: [] }; const D = ['blockhigh','blocklow','guard','slip','roll','clinch'];
  for (const s of document.querySelectorAll('#cards .cfseat')) { const id = s.dataset.cf, cov = !!s.querySelector('.h4cov');
    if (D.includes(id)) { out.def++; if (!cov || !s.querySelector('.h4l')) out.defBad.push(id); } else { out.punch++; if (cov) out.punchBad.push(id); } }
  return out; })()"""
MINI = """(() => { const row = document.getElementById('cards'); const zg = document.createElement('div'); zg.className = 'zg';
  for (const c of [...row.querySelectorAll(':scope > .ac.lead[data-id]')]) { c.style.display = ''; zg.appendChild(c); }
  row.innerHTML = ''; row.appendChild(zg); row.classList.remove('fan'); row.classList.add('mini');
  const seats = [...zg.querySelectorAll('.cfseat')].filter((s) => getComputedStyle(s).display !== 'none' && s.getBoundingClientRect().width > 10);
  return { cards: zg.querySelectorAll('.ac').length, seats: seats.length, w: seats.length ? Math.round(seats[0].getBoundingClientRect().width) : 0, h: seats.length ? Math.round(seats[0].getBoundingClientRect().height) : 0 }; })()"""
res = {}; errs = []; shots = []
def shot(pg, name, el=None):
    pg.mouse.move(2, 2); pg.wait_for_timeout(250); p = os.path.join(OUT, name + '.png')
    (pg.locator(el).screenshot(path=p) if el else pg.screenshot(path=p)); shots.append(p)
def run(deck):
    tag = f'{deck}_{H}'
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge', headless=True)
        for scale in [1, 2]:
            pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=scale)
            pg.on('pageerror', lambda e: errs.append('pageerror ' + str(e)))
            url = f'http://127.0.0.1:{PORT}/fight4.html?a=silk&b=iron&seed=7' + ('&deck=kickboxing' if deck == 'kickboxing' else '')
            pg.goto(url); pg.wait_for_timeout(2000); t0 = time.time(); got = set()
            while time.time() - t0 < 240 and len(got) < 2:
                s = pg.evaluate(STATE)
                if s['over']: break
                if s['go']: pg.click('#goon'); pg.wait_for_timeout(200); continue
                if not s['q']: pg.wait_for_timeout(80); continue
                if 'COMBINATION' in s['ttl']:
                    if 'lead' not in got:
                        pg.wait_for_timeout(500); res[tag + '_lead_x' + str(scale)] = pg.evaluate(CHECK)
                        shot(pg, f'web_{tag}_lead' + ('' if scale == 1 else '_hand2x'), None if scale == 1 else '#cards'); got.add('lead')
                    c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                    if c.count(): c.first.click(); pg.wait_for_timeout(150)
                    pg.click('#throw')
                elif 'THROWS' in s['ttl']:
                    if 'ans' not in got:
                        pg.wait_for_timeout(500); res[tag + '_answer_x' + str(scale)] = pg.evaluate(CHECK)
                        shot(pg, f'web_{tag}_answer' + ('' if scale == 1 else '_hand2x'), None if scale == 1 else '#cards'); got.add('ans')
                    pg.locator('#cards [data-ans]').first.click()
                else:
                    pg.locator('#cards [data-ans], #cards [data-re]').first.click()
                pg.wait_for_timeout(150)
            if scale == 1:   # the small faces: the next lead's real cards in the #cards.mini layout
                t0 = time.time()
                while time.time() - t0 < 120:
                    s = pg.evaluate(STATE)
                    if s['go']: pg.click('#goon'); pg.wait_for_timeout(200); continue
                    if s['q'] and 'COMBINATION' in s['ttl']: break
                    if s['q'] and 'THROWS' in s['ttl']: pg.locator('#cards [data-ans]').first.click()
                    elif s['q']: pg.locator('#cards [data-ans], #cards [data-re]').first.click()
                    pg.wait_for_timeout(150)
                pg.wait_for_timeout(400); res[tag + '_mini'] = pg.evaluate(MINI); pg.wait_for_timeout(300)
                shot(pg, f'web_{tag}_small_faces')
            pg.close()
        b.close()
for deck in ['boxing', 'kickboxing']:
    for k in range(3):
        try: run(deck); break
        except Exception as e: print('retry', deck, e)
for k, v in res.items(): print('CF6B_WEB', k, v)
bad = [k for k, v in res.items() if v.get('defBad') or v.get('punchBad') or ('seats' in v and (v['seats'] != v['cards'] or not v['cards']))]
print('SHOTS', len(shots)); print('ERRORS', errs[:4])
print(f'CF6B_WEB {W}x{H} ' + ('FAIL ' + ', '.join(bad) if bad or errs else 'ok'))
