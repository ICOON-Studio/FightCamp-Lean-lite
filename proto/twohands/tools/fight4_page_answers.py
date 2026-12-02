# fight4.html: THE BOUGHT PACK'S ANSWERS (ANSWERPICS1, S592). Real clicks in headless Edge at 1920x945: bouts answering with
# Block / Slip and leading with two punches, until a slip, a high block and a low block have each been SHOWN as an answer
# scene (fight4_layers.js answerPlan) at Long and at Mid - six scenes. Each bout of the list is first played with ?fast=1
# (the same rules, seed and clicks, no pictures: window.f4Answers says which scenes it brings); only a bout that brings a
# scene not yet shot is played again at the page's real speed, with ?anshold=900 holding each scene's contact step for one
# shot of the ring (ans_<kind>_<long|mid>.png). Prints each shown scene's jump in px at both edges (bar 8) and any
# fallback; ends ANSWERS shown=<n>/6 errors=<n>.
#   python proto/twohands/tools/fight4_page_answers.py <out_dir> [max_bouts=24]
import sys, os, json, random, time
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; MAXB = int(sys.argv[2]) if len(sys.argv) > 2 else 24; os.makedirs(OUT, exist_ok=True)
BOUTS = [(s, a, b) for s in (5, 7, 11, 13, 17, 19, 23, 29) for (a, b) in (('silk', 'ghost'), ('silk', 'iron'), ('ghost', 'silk'))][:MAXB]
WANT = [f'{a}_{d}' for a in ('slip', 'blockhigh', 'blocklow') for d in (3, 2, 1)] + ['roll_1']   # S594: Close wired (ANIMOCLOSE1); the roll mostly at Close (44 of 46), rare at Mid
RN = {3: 'long', 2: 'mid', 1: 'close'}
RING = {'x': 732, 'y': 168, 'width': 456, 'height': 216}   # CARDHUD1: the ring is drawn at 0.74 under the HUD
got, shown, errs = {}, [], []
AT = "(() => { const a = window.f4Contact; return a ? { key: a.ans + '_' + a.d, pair: a.pair, stamp: a.stamp } : null; })()"
RECS = "JSON.stringify(window.f4Answers || [])"

def bout(pg, seed, a, b, fast):
    rnd = random.Random(seed); last_stamp = None; recs = []
    pg.goto(f'http://127.0.0.1:8797/fight4.html?a={a}&b={b}&seed={seed}' + ('&fast=1' if fast else '&anshold=900')); pg.wait_for_timeout(1200)
    for step in range(20000):
        if errs: break
        if not fast:
            c = pg.evaluate(AT)
            if c and c['stamp'] != last_stamp:
                last_stamp = c['stamp']
                if c['key'] in WANT and c['key'] not in got:
                    kind, d = c['key'].split('_'); name = f'ans_{kind}_{RN[int(d)]}.png'
                    pg.screenshot(path=os.path.join(OUT, name), clip=RING); got[c['key']] = name; print('SHOT', name, c['pair'], f'{a} v {b} seed {seed}', flush=True)
        if pg.is_visible('#over'): break
        if pg.locator('#goon').count() and pg.is_visible('#goon'):
            try: pg.click('#goon', timeout=2000)
            except Exception: pass   # the button went as it was clicked
            pg.wait_for_timeout(40); continue   # real speed: the exchange waits on Continue
        if not pg.inner_text('#q'): pg.wait_for_timeout(5 if fast else 40); continue
        ttl = pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
        if 'YOU LEAD' in ttl:
            for _ in range(min(2, pg.locator('#cards .ac.click[data-id]:not(.pick)').count())): pg.locator('#cards .ac.click[data-id]:not(.pick)').first.click(); pg.wait_for_timeout(20)
            if pg.is_disabled('#throw'):
                while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(20)
            pg.click('#throw'); pg.wait_for_timeout(60); continue
        ans = pg.locator('#cards .ac.click[data-ans]')
        pick = [ans.nth(i) for i in range(ans.count()) if any(k in (ans.nth(i).get_attribute('data-ans') or '') for k in ('"block"', '"slip"'))]
        if pick: rnd.choice(pick).click()
        elif pg.locator('#cards [data-re]').count(): pg.locator('#cards [data-re]').first.click()
        elif ans.count(): ans.last.click()
        else: pg.wait_for_timeout(30); continue
        pg.wait_for_timeout(60)
    pg.wait_for_timeout(300); return json.loads(pg.evaluate(RECS) or '[]')

with sync_playwright() as p:
    br = p.chromium.launch(channel='msedge', headless=True); pg = br.new_page(viewport={'width': 1920, 'height': 945}, device_scale_factor=2)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text + str((m.location or {}).get('url', '')) else None)
    t0 = time.time(); scouted = slow = 0
    for (seed, a, b) in BOUTS:
        if errs or len(got) == 6: break
        recs = bout(pg, seed, a, b, True); scouted += 1
        keys = {f"{r['ans']}_{r['d']}" for r in recs if not r.get('fallback')}
        for r in recs:
            if r.get('fallback'): print('FALLBACK', r['pair'], f"d={r['d']}", '; '.join(r['fallback']), f'({a} v {b} seed {seed})')
        new = [k for k in keys if k in WANT and k not in got]
        print('SCOUT', f'{a} v {b} seed {seed}:', ', '.join(sorted(keys)) or 'no answer scene', '-> replay' if new else '', flush=True)
        if not new: continue
        slow += 1; recs = bout(pg, seed, a, b, False); shown += [dict(r, bout=f'{a} v {b} seed {seed}') for r in recs]
        print('REPLAY', f'{a} v {b} seed {seed}:', ', '.join(sorted({f"{r['ans']}_{r['d']}" for r in recs if not r.get('fallback')})) or 'no answer scene', flush=True)
    br.close()
for r in shown:
    j = [abs(v) for e in ('startPx', 'endPx') for k, v in (r.get(e) or {}).items() if k in ('blue', 'red') and v is not None]
    over = [x for x in j if x > 8]
    print('SCENE', r.get('pair'), f"d={r.get('d')}", 'start', json.dumps(r.get('startPx')), 'end', json.dumps(r.get('endPx')), ('FALLBACK ' + '; '.join(r['fallback'])) if r.get('fallback') else '', f'OVER 8 px: {over}' if over else '')
never = [k for k in WANT if k not in got]
print('NEVER CAME UP:', ', '.join(never) if never else 'none', f'(scouted {scouted} bouts, replayed {slow}, {time.time() - t0:.0f} s)')
json.dump({'shots': got, 'scenes': shown}, open(os.path.join(OUT, 'answers.json'), 'w'), indent=1)
print(f'ANSWERS shown={len(got)}/6 errors={len(errs)}' + (f' {errs[:2]}' if errs else ''))
sys.exit(0 if len(got) == 6 and not errs else 1)
