"""HUDTOP1 (S609) stills: headless Edge at 1920x1080 on the fight page - the two fighter panels at the top: standing at long
range, on the ground (top-down mat), a fighter RATTLED + WINDED, low breath, the hover panel on an attribute meter; a 2x crop of
each corner panel. Prints, per still, any panel piece cut by the frame and the panel's own background.
python docs/hudtop1/shots_hudtop1.py <out_dir> <tag: before|after> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
from PIL import Image
OUT, TAG = sys.argv[1], sys.argv[2]
BASE = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
INFO = r"""(() => { const f = document.querySelector('#frame').getBoundingClientRect(), out = { cut: [], bg: [], small: [] };
  for (const pan of document.querySelectorAll('.pan')) { const cs = getComputedStyle(pan); out.bg.push(cs.backgroundColor + ' | ' + cs.backgroundImage.slice(0, 90));
    for (const e of pan.querySelectorAll('*')) { const b = e.getBoundingClientRect(); if (!b.width) continue;
      if (b.right > f.right + 1 || b.left < f.left - 1 || b.top < f.top - 1) out.cut.push(e.className + ' ' + Math.round(b.left) + '-' + Math.round(b.right)); }
    for (const e of pan.querySelectorAll('b')) { const px = parseFloat(getComputedStyle(e).fontSize); if (/\d/.test(e.textContent) && px < 18) out.small.push(e.textContent + '@' + px); } }
  out.statDigits = [...document.querySelectorAll('.psub b')].filter((e) => /\d/.test(e.textContent)).length;
  return out; })()"""
res = {}


def shot(pg, name, hover=None):
    if hover: pg.hover(hover)
    else: pg.mouse.move(960, 1076)
    pg.wait_for_timeout(500)
    p = os.path.join(OUT, name + '_' + TAG + '_web.png'); pg.screenshot(path=p)
    res[name] = pg.evaluate(INFO); print(name, json.dumps(res[name]))
    im = Image.open(p)
    for side, box in (('you', (0, 0, 740, 200)), ('him', (1180, 0, 1920, 200))):
        im.crop(box).resize((1480, 400), Image.LANCZOS).save(os.path.join(OUT, name + '_' + TAG + '_crop_' + side + '_web.png'))


def bout(pg, q):
    pg.goto(BASE + q + '&go=1&freeze=1'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q', timeout=30000)
    pg.evaluate('MMA.U.speed = 8; MMA.U.hints = false')


def find(pg, pair, pred, seeds=range(100, 160)):
    for sd in seeds:
        bout(pg, pair + '&seed=' + str(sd))
        if pg.evaluate("(() => { const r = MMA.stepUntil(" + pred + "); return r !== 'over' && !!MMA.U.q; })()"):
            print('  seed', pair, sd); return sd
    print('  NOT FOUND', pair); return None


with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    bout(pg, '?you=kickboxer&him=wrestler&seed=101')
    shot(pg, 'A_long_range')
    sel = '.pan.you [data-tip="res:POWER"], .pan.you [data-tip^="stat:POWER"]'
    shot(pg, 'E_tip_attr', hover=sel)
    find(pg, '?you=bjj&him=wrestler', "(q) => !!q.st.ground", range(100, 200))
    shot(pg, 'B_ground')
    find(pg, '?you=kickboxer&him=boxer', "(q) => q.st.f[0].head <= 6 && q.st.f[0].body <= 10", range(100, 220))
    shot(pg, 'C_rattled_winded')
    find(pg, '?you=boxer&him=kickboxer', "(q) => q.st.f[0].sta <= q.st.rules.maxSta * 0.25", range(100, 220))
    shot(pg, 'D_low_breath')
    b.close()
print('page errors', errs[:5])
json.dump(res, open(os.path.join(OUT, 'shots_' + TAG + '_web.json'), 'w'), indent=1)
