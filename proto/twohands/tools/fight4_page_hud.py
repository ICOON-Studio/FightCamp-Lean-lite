# fight4.html: THE FIGHT SCREEN AS MOCK-UP v3 (CARDHUD1, S594, owner Q-S294-365 "Yes, build it"). Real clicks in headless
# Edge at 1920x945: one bout at real speed (?auto=1 goes on after each exchange), then quick bouts until every still is
# taken. Fails unless the HUD (round, exchange pips, cards score, four bars a man), the picture hand (an <img> on every
# hand card that loads; the Feint card is the one plain card), the beat box (two rows, a man each) and the ringside line
# (one short line, no numbers) are on screen, with nothing below 945 and no scroll.
#   python proto/twohands/tools/fight4_page_hud.py <out_dir> [bouts_fast=4]
import sys, os, json, random, re
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; NF = int(sys.argv[2]) if len(sys.argv) > 2 else 4; os.makedirs(OUT, exist_ok=True)
bad, shots, rnd = [], {}, random.Random(7)
HUD = """(() => { const q = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)], r = { };
  r.round = (q('#hudmid') || {}).innerText || ''; r.pips = all('#hudmid .pip').length; r.score = !!q('#hudmid .score');
  r.bars = [all('#pme .bar').length, all('#phim .bar').length]; r.range = all('#range span').length;
  const hand = all('#cards .ac').filter((c) => !c.matches('[data-feint], .feint') && !c.closest('#cdpile'));
  r.hand = hand.length; r.noimg = hand.filter((c) => { const i = c.querySelector('.art img'); return !i || !i.complete || !i.naturalWidth; }).map((c) => (c.querySelector('h3') || c).innerText.split('\\n')[0]);
  r.rows = all('#beats .ll').length; r.cells = all('#beats .lc').length; r.ring = ((q('#ringside .rs') || {}).innerText || '').trim();
  let low = 0; for (const e of all('#stage *')) { if (e.closest('.fx-layer')) continue; const b = e.getBoundingClientRect(); if (b.height && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden') low = Math.max(low, b.bottom); }
  r.low = Math.round(low); r.scroll = document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1; return r; })()"""
seen = {'hud': 0, 'hand_lead': 0, 'hand_answer': 0, 'beats': 0, 'ring': 0}; rings = set()
def shot(pg, name):
    if name in shots: return
    pg.mouse.move(2, 2); pg.wait_for_timeout(80); p = os.path.join(OUT, name + '.png'); pg.screenshot(path=p); shots[name] = p
def check(pg, kind):
    h = pg.evaluate(HUD)
    if 'ROUND' in h['round'].upper() and h['pips'] >= 3 and h['score'] and h['bars'] == [4, 4] and h['range'] == 3: seen['hud'] += 1
    elif not seen['hud']: bad.append(f'HUD missing: {json.dumps({k: h[k] for k in ("round", "pips", "score", "bars", "range")})}')
    if kind in ('lead', 'answer'):
        if h['hand'] >= 3 and not h['noimg']: seen['hand_' + kind] += 1
        elif h['noimg']: bad.append(f'{kind} hand: no picture on {h["noimg"]}')
    if h['rows'] == 2 and h['cells'] >= 1: seen['beats'] += 1
    if h['ring']:
        seen['ring'] += 1; rings.add(h['ring'])
        if len(h['ring'].split()) > 16 or re.search(r'\d', h['ring']): bad.append(f'ringside line too long or with numbers: {h["ring"]!r}')
    if h['low'] > 945 or h['scroll']: bad.append(f'{kind}: lowest pixel {h["low"]}, scroll {h["scroll"]}')
    return h
def bout(pg, url, budget):
    pg.goto(url); pg.wait_for_timeout(1500)
    for turn in range(budget):
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        except Exception: bad.append('stuck waiting for a turn'); return
        if pg.is_visible('#over'): shot(pg, 'over'); return
        ttl = pg.inner_text('#coming .ttl'); beats = pg.inner_text('#beats') if pg.locator('#beats').count() else ''
        for key, name in (('TRADE', 'beats_after_trade'), ('FEINT', 'beats_after_feint')):
            if key in beats and name not in shots: pg.wait_for_timeout(1600); shot(pg, name)   # after the effect flash
        if 'YOU LEAD' in ttl:
            check(pg, 'lead'); shot(pg, 'lead_screen')
            for _ in range(2):
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(40)
            fe = pg.locator('#cards [data-feint]')
            if fe.count() and rnd.random() < 0.6: fe.click(); pg.wait_for_timeout(40)
            shot(pg, 'lead_built')
            if pg.is_disabled('#throw'):
                while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(30)
            pg.click('#throw')
        elif 'THROWS' in ttl:
            check(pg, 'answer'); shot(pg, 'answer_screen')
            tr = pg.locator('#cards .ac[data-ans*="trade"]')
            (tr.first if tr.count() and rnd.random() < 0.45 else pg.locator('#cards [data-ans]').nth(rnd.randrange(pg.locator('#cards [data-ans]').count()))).click()
        else:
            check(pg, 'react')
            if 'PRESS' in pg.inner_text('#q') and 'press_window' not in shots: pg.wait_for_timeout(1800); shot(pg, 'press_window')
            pg.locator('#cards [data-ans], #cards [data-re]').first.click()
        pg.wait_for_timeout(80)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    bout(pg, 'http://127.0.0.1:8797/fight4.html?auto=1&a=silk&b=iron&seed=5', 90)
    for s in range(NF):
        if all(k in shots for k in ('beats_after_trade', 'beats_after_feint', 'press_window')): break
        bout(pg, f'http://127.0.0.1:8797/fight4.html?fast=1&a={("iron", "silk", "ghost")[s % 3]}&b={("silk", "iron", "iron")[s % 3]}&seed={20 + s}', 140)
    for k, v in seen.items():
        if not v: bad.append(f'never saw {k}')
    print('SHOTS:', ', '.join(sorted(shots))); print('RINGSIDE:', ' | '.join(sorted(rings)[:6]))
    print(f'FIGHT4_HUD {"FAIL " + "; ".join(dict.fromkeys(bad)) if bad else "ok"}; seen {seen}; page errors {len(errs)} {errs[:2]}'); b.close()
sys.exit(1 if bad or errs else 0)
