"""HUDTOP2 (S609) page stills: headless Edge at 1920x1080 on the fight page - the fight screen with no attribute meters (both
corners), the profile card open for you and for him, a hover on one attribute in the card, the card in the Gauntlet; and the
input checks: Esc / a click outside close it, the strip you built and the question stay, the pause menu does not open.
python docs/hudtop2/shots_hudtop2.py <out_dir> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
from PIL import Image
OUT = sys.argv[1]
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8806/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
INFO = r"""(() => { const f = document.querySelector('#frame').getBoundingClientRect(), k = f.width / 1920, out = { cut: [], men: false };
  out.panelMeters = document.querySelectorAll('.pan .pkAttr, .pan .at, .pan [data-tip^="stat:"]').length;
  const pr = document.querySelector('#prof');
  out.open = !!pr && !pr.classList.contains('hidden');
  if (out.open) { const b = pr.getBoundingClientRect(), x0 = (b.left - f.left) / k, x1 = (b.right - f.left) / k, y1 = (b.bottom - f.top) / k;
    out.box = [Math.round(x0), Math.round((b.top - f.top) / k), Math.round(x1), Math.round(y1)];
    out.men = x1 > 600 && x0 < 1320;
    for (const e of pr.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (r.width && (r.right > b.right + 1 || r.left < b.left - 1 || r.bottom > b.bottom + 1)) out.cut.push(e.className + ':' + e.textContent.slice(0, 20)); }
    out.attrs = [...pr.querySelectorAll('.pa')].map((e) => e.querySelector('.pal').textContent + ' ' + e.querySelector('b').textContent + e.querySelector('small').textContent);
    out.text = pr.innerText.replace(/\s+/g, ' ').slice(0, 400);
    out.glow = [...pr.querySelectorAll('*')].some((e) => /(^|[),] *)-?\d+px -?\d+px [1-9]\d*px/.test(getComputedStyle(e).boxShadow) || /blur|drop-shadow/.test(getComputedStyle(e).filter)); }
  return out; })()"""
res = {}


def shot(pg, name, hover=None, crops=True):
    if hover: pg.hover(hover)
    else: pg.mouse.move(960, 1076)
    pg.wait_for_timeout(500)
    p = os.path.join(OUT, name + '_web.png'); pg.screenshot(path=p)
    res[name] = pg.evaluate(INFO); print(name, json.dumps(res[name]))
    if crops:
        im = Image.open(p)
        for side, box in (('you', (0, 0, 740, 200)), ('him', (1180, 0, 1920, 200))):
            im.crop(box).resize((1480, 400), Image.LANCZOS).save(os.path.join(OUT, name + '_crop_' + side + '_web.png'))


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    bout(pg, '?you=kickboxer&him=wrestler&seed=101')
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit')")
    shot(pg, 'A_fight')
    shot(pg, 'H_hint_holo', hover='#pYou .phol', crops=False)
    # build one card onto the strip, then open your card: the strip and the question must survive
    pg.evaluate("(() => { const el = document.querySelector('#left [data-act^=\"add\"]'); if (el) el.click(); })()")
    pg.wait_for_timeout(300)
    before = pg.evaluate("JSON.stringify({d: MMA.U.draft.length, q: MMA.U.q && MMA.U.q.t, a: MMA.U.duel.log.length})")
    pg.click('#pYou .phol'); pg.wait_for_timeout(300)
    shot(pg, 'P_you_card', crops=False)
    shot(pg, 'P_you_hover_power', hover='#prof .pa[data-tip^="stat:POWER"]', crops=False)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    after = pg.evaluate("JSON.stringify({d: MMA.U.draft.length, q: MMA.U.q && MMA.U.q.t, a: MMA.U.duel.log.length})")
    paused = pg.evaluate("!!document.querySelector('#pause') && !document.querySelector('#pause').classList.contains('hidden')")
    closed = pg.evaluate("document.querySelector('#prof').classList.contains('hidden')")
    res['esc'] = {'before': before, 'after': after, 'paused': paused, 'closed': closed}; print('ESC', res['esc'])
    pg.click('#pHim .pkName'); pg.wait_for_timeout(300)
    shot(pg, 'P_him_card', crops=False)
    pg.mouse.click(960, 900); pg.wait_for_timeout(300)
    out = pg.evaluate("JSON.stringify({closed: document.querySelector('#prof').classList.contains('hidden'), d: MMA.U.draft.length, q: MMA.U.q && MMA.U.q.t, a: MMA.U.duel.log.length})")
    res['outside'] = out; print('OUTSIDE', out)
    pg.goto(BASE + '?gauntlet=boxer&go=1&seed=7&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000)
    pg.evaluate("MMA.stepUntil((q) => q.t === 'commit')")
    pg.click('#pHim .phol'); pg.wait_for_timeout(300)
    shot(pg, 'G_gauntlet_him_card', crops=False)
    b.close()
print('page errors', errs[:5])
res['errors'] = errs[:5]
json.dump(res, open(os.path.join(OUT, 'shots_web.json'), 'w'), indent=1)
