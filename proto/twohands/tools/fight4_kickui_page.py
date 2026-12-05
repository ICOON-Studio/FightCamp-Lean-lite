# KICKUI1 (S600): the owner's kickboxing screen bugs on the real page, in headless Edge (nothing opens on a monitor).
#   python proto/twohands/tools/fight4_kickui_page.py <base_url> <out_dir> [WxH ...]   (server: python proto/cardgame/serve.py 8811 twohands)
# Plays to your lead on ?deck=kickboxing and checks: Low Kick -> Jab is refused at the click with the rules' one wording (bug 1),
# fast clicks never build two kicks (bug 2), no second wording on screen (bug 3), no "..." in the hand / strip (bug 6), no debug
# line (bug 7), the range tabs show the header's range after a queued step (bug 8), the cards keep their places while built (bug 9).
# Prints KICKUI_PAGE ok | FAIL <reasons> per size and one JSON line of what it read; stills <out>/<size>_<name>.png.
import sys, os, json
from playwright.sync_api import sync_playwright
BASE, OUT = sys.argv[1], sys.argv[2]; SIZES = [tuple(map(int, s.split('x'))) for s in (sys.argv[3:] or ['1920x1080', '1680x945'])]
os.makedirs(OUT, exist_ok=True)
CUT = """(() => { const out = []; for (const el of document.querySelectorAll('#cards *, #coming *, #ans *')) { const cs = getComputedStyle(el); if (!el.offsetParent || cs.visibility === 'hidden') continue;
  const t = (el.innerText || '').trim(); if (!t || el.children.length > 3) continue;
  const w = el.scrollWidth > el.clientWidth + 1 && cs.textOverflow === 'ellipsis', h = el.scrollHeight > el.clientHeight + 3 && (cs.overflow === 'hidden' || cs.overflowY === 'hidden') && el.clientHeight > 0;
  if (w || h) out.push(t.slice(0, 40)); } return [...new Set(out)]; })()"""
RECTS = "Object.fromEntries([...document.querySelectorAll('#cards .ac[data-id]')].filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.id, [Math.round(r.left), Math.round(r.top)]]; }))"
def ttl(pg): return pg.inner_text('#coming .ttl') if pg.locator('#coming .ttl').count() else ''
def to_lead(pg, budget=60):
    for _ in range(budget):
        pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        if pg.is_visible('#over'): return False
        t = ttl(pg)
        if 'COMBINATION' in t or 'YOU LEAD' in t: return True
        if 'THROWS' in t: pg.locator('#cards [data-ans]').last.click()
        else: pg.locator('#cards [data-re], #cards [data-ans]').first.click()
        pg.wait_for_timeout(120)
    return False
def slots(pg): return pg.locator('#coming .pc[data-p]').count()
def clear(pg):
    while pg.locator('#coming .pc[data-rm]').count(): pg.locator('#coming .pc[data-rm]').first.click(); pg.wait_for_timeout(60)
def click_id(pg, i): pg.evaluate("(i) => { const e = document.querySelector('#cards .ac[data-id=' + i + ']'); if (e) e.click(); }", i); pg.wait_for_timeout(120)
def run(b, W, H):
    pg = b.new_page(viewport={'width': W, 'height': H}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); bad = []; R = {'size': f'{W}x{H}'}
    tag = f'{W}x{H}'
    for seed in (5, 6, 7, 8):
        pg.goto(f'{BASE}/fight4.html?deck=kickboxing&fast=1&a=silk&b=iron&seed={seed}'); pg.wait_for_timeout(1500)
        if to_lead(pg): break
    else: return ['never reached your lead'], R, errs
    pg.mouse.move(2, 2); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, tag + '_lead.png'))
    R['habits'] = pg.inner_text('#habits')
    if 'kicks from' in R['habits'].lower(): bad.append('bug 7: the debug line is on screen')
    R['cut_lead'] = pg.evaluate(CUT)
    if not pg.evaluate("!!document.querySelector('#cards .ac.click[data-id=lowk]')") and pg.locator('[data-mv=in]').count(): pg.click('[data-mv=in]'); pg.wait_for_timeout(150)
    r0 = pg.evaluate(RECTS)
    click_id(pg, 'lowk'); R['after_lowk'] = slots(pg)
    jab = pg.evaluate("(() => { const e = document.querySelector('#cards .ac[data-id=jab]'); return e ? { off: e.classList.contains('off'), text: e.innerText.replace(/\\s+/g, ' ').trim() } : null; })()")
    R['jab_card'] = jab; click_id(pg, 'jab'); R['after_jab'] = slots(pg)
    if R['after_lowk'] != 1: bad.append(f'bug 1: Low Kick did not go in ({R["after_lowk"]})')
    if R['after_jab'] != 1: bad.append('bug 1: Jab was accepted after the Low Kick')
    if not jab or not jab['off'] or 'A kick ends the combination' not in jab['text']: bad.append(f'bug 1/3: the jab card does not say the one reason: {jab}')
    R['throw'] = pg.inner_text('#throw'); R['cut_built'] = pg.evaluate(CUT); R['header_built'] = ttl(pg)
    if 'A kick ends the combination' not in R['header_built']: bad.append(f'bug 1: the header does not name the reason: {R["header_built"]!r}')
    r1 = pg.evaluate(RECTS); moved = [k for k in r0 if k in r1 and r0[k] != r1[k] and k not in ('lowk',)]
    pg.mouse.move(2, 2); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, tag + '_built.png'))
    R['moved_on_click'] = moved
    if moved: bad.append(f'bug 9: cards moved on a click: {moved}')
    clear(pg)
    pg.evaluate("(() => { for (const i of ['lowk', 'bodyk', 'headk']) { const e = document.querySelector('#cards .ac[data-id=' + i + ']'); if (e) e.click(); } })()"); pg.wait_for_timeout(60)
    for i in ('lowk', 'bodyk', 'headk'): click_id(pg, i)
    R['kicks_after_fast'] = pg.evaluate("[...document.querySelectorAll('#coming .pc[data-p] h3')].map((e) => e.innerText)")
    if sum(1 for n in R['kicks_after_fast'] if 'Kick' in n or 'Teep' in n) > 1: bad.append(f'bug 2: two kicks built: {R["kicks_after_fast"]}')
    clear(pg)
    body = pg.inner_text('body').lower()
    for w in ('kick ends it', 'one kick only', 'one kick a combination'):
        if w in body: bad.append(f'bug 3: second wording on screen: {w!r}')
    if pg.locator('[data-mv=back]').count():
        r2 = pg.evaluate(RECTS); pg.click('[data-mv=back]'); pg.wait_for_timeout(200); r3 = pg.evaluate(RECTS)
        R['header'] = ttl(pg).split('\n')[0]; R['range_on'] = pg.inner_text('#range .on') if pg.locator('#range .on').count() else ''
        if R['range_on'].strip().lower() not in R['header'].lower(): bad.append(f'bug 8: header {R["header"]!r} v range tab {R["range_on"]!r}')
        R['moved_on_step'] = [k for k in r2 if k in r3 and r2[k] != r3[k]]
        if R['moved_on_step']: bad.append(f'bug 9: cards moved on a step: {R["moved_on_step"]}')
        pg.mouse.move(2, 2); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, tag + '_step.png')); clear(pg)
    R['cut_lead2'] = pg.evaluate(CUT)
    for _ in range(40):
        t = ttl(pg)
        if 'THROWS' in t: break
        if 'COMBINATION' in t or 'YOU LEAD' in t:
            c = pg.locator('#cards .ac.click[data-id]')
            if c.count(): c.first.click(); pg.wait_for_timeout(100)
            if pg.is_disabled('#throw'): clear(pg)
            pg.click('#throw')
        else: pg.locator('#cards [data-re], #cards [data-ans]').first.click()
        pg.wait_for_timeout(200)
        try: pg.wait_for_function("document.getElementById('q').textContent !== '' || document.getElementById('over').style.display === 'flex'", timeout=60000)
        except Exception: break
    if 'THROWS' in ttl(pg):
        pg.mouse.move(2, 2); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, tag + '_answer.png')); R['cut_answer'] = pg.evaluate(CUT)
        R['coming_answer'] = pg.inner_text('#coming'); R['habits_answer'] = pg.inner_text('#habits')
        if 'kicks from' in R['habits_answer'].lower(): bad.append('bug 7: the debug line is on the answer screen')
    for k in ('cut_lead', 'cut_built', 'cut_lead2', 'cut_answer'):
        if R.get(k): bad.append(f'bug 6: text cut ({k}): {R[k][:6]}')
    pg.close(); return bad, R, errs
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); fails = 0
    for W, H in SIZES:
        bad, R, errs = run(b, W, H); fails += bool(bad or errs)
        print(json.dumps(R)); print(f'KICKUI_PAGE {W}x{H} ' + ('FAIL ' + '; '.join(bad + errs[:2]) if bad or errs else 'ok'))
    b.close()
sys.exit(1 if fails else 0)
