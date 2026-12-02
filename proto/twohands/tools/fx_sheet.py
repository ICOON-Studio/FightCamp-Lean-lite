# The fight's big moments (fx.js) as stills, on the real fight page (S595: "more variety maybe ? all effects look similar").
# Each moment is fired on fight4.html in Edge, shot at two moments of its life, and laid on one sheet.
#   python proto/twohands/tools/fx_sheet.py <out_dir> [early_ms=330] [late_ms=800] [url]
# Writes <out>/<kind>_a.png, <kind>_b.png (the whole page) and <out>/fx2_sheet.png (the ring area, both moments, labelled).
import sys, os
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; T1 = int(sys.argv[2]) if len(sys.argv) > 2 else 330; T2 = int(sys.argv[3]) if len(sys.argv) > 3 else 800
URL = sys.argv[4] if len(sys.argv) > 4 else 'http://127.0.0.1:8797/fight4.html?seed=31'
os.makedirs(OUT, exist_ok=True)
KINDS = [('open', 'He is hurt: press or bank', "{title:'HE IS HURT',sub:'ONE MORE PUNCH'}"), ('broken', 'His guard breaks', "{title:'GUARD BROKEN',sub:'ONE MORE PUNCH'}"),
         ('crit', 'A critical hit', "{title:'CRITICAL',sub:'ONE MORE PUNCH'}"), ('hurt', 'You are hurt', '{}'), ('missed', 'He missed', '{}'),
         ('kd', 'A knockdown', '{}'), ('leadme', 'The lead comes to you', "{title:'YOUR LEAD',sub:'HE MADE HIM MISS',icon:'swap'}"),
         ('leadhe', 'The lead goes to him', "{title:'IRON LEADS',sub:'THE TRADE LANDED',icon:'fist'}"), ('warn', 'The referee warns', "{sub:'IRON - HOLDING'}"),
         ('point', 'The referee takes a point', "{sub:'IRON - HOLDING'}"), ('feint', 'A feint', "{sub:'HE BIT'}")]
BOX = (330, 120, 1590, 480)   # the ring and what the effect covers around it
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(URL); pg.wait_for_timeout(2500)
    for k, _, o in KINDS:
        for tag, ms in (('a', T1), ('b', T2)):
            pg.evaluate(f"document.querySelectorAll('.fx-layer').forEach(x=>x.remove()); FX.moment(document.getElementById('stage'), '{k}', Object.assign({o}, {{keep:true}}))")
            pg.wait_for_timeout(ms); pg.screenshot(path=os.path.join(OUT, f'{k}_{tag}.png'))
    pg.evaluate("document.querySelectorAll('.fx-layer').forEach(x=>x.remove())")
    b.close()
w, h = BOX[2] - BOX[0], BOX[3] - BOX[1]; cw, ch = w // 2, h // 2; pad, lab = 10, 34
cols = 2; rows = (len(KINDS) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (2 * cw + 3 * pad) + pad, rows * (ch + lab + pad) + pad), '#0b0e15'); d = ImageDraw.Draw(sheet)
try: f = ImageFont.truetype('bahnschrift.ttf', 24)
except OSError: f = ImageFont.load_default()
for i, (k, name, _) in enumerate(KINDS):
    x0 = pad + (i % cols) * (2 * cw + 3 * pad); y0 = pad + (i // cols) * (ch + lab + pad)
    d.text((x0 + 4, y0 + 3), f'{name}', fill='#e9edf5', font=f)
    for j, tag in enumerate('ab'):
        im = Image.open(os.path.join(OUT, f'{k}_{tag}.png')).convert('RGB').crop(BOX).resize((cw, ch), Image.LANCZOS)
        sheet.paste(im, (x0 + j * (cw + pad), y0 + lab))
sheet.save(os.path.join(OUT, 'fx2_sheet.png'))
print('errors', len(errs), errs[:3]); print('sheet', os.path.join(OUT, 'fx2_sheet.png'), sheet.size)
