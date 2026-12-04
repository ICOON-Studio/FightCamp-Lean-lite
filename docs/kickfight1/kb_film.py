# KICKFIGHT1 (S597): a 30 s film of a kickboxing bout on the web page (headless Edge, real clicks that favour kick cards),
# plus stills at the page size given.  python docs/kickfight1/kb_film.py <out_dir> <url> [width] [height] [seconds] [seed]
import sys, os, random, time, glob, shutil
from playwright.sync_api import sync_playwright
OUT, URL = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 1920; H = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
SEC = float(sys.argv[5]) if len(sys.argv) > 5 else 30; rnd = random.Random(int(sys.argv[6]) if len(sys.argv) > 6 else 7)
os.makedirs(OUT, exist_ok=True); vid = os.path.join(OUT, '_vid'); os.makedirs(vid, exist_ok=True)
KICKS = ['lowk', 'bodyk', 'headk', 'teep', 'knee']
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': W, 'height': H}, record_video_dir=vid, record_video_size={'width': W, 'height': H} if W <= 1920 else None)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(1500); t0 = time.time(); shots = 0; kicks = 0
    while time.time() - t0 < SEC and not errs:
        if pg.is_visible('#over'): pg.click('#again'); pg.wait_for_timeout(600); continue
        if pg.locator('#goon').count(): pg.click('#goon'); pg.wait_for_timeout(500); continue
        if pg.locator('#throw').count() and pg.is_visible('#throw'):
            want = [x for x in KICKS if pg.locator(f'#cards .ac.click[data-id="{x}"]:not(.pick)').count()]
            if want: pg.click(f'#cards .ac.click[data-id="{rnd.choice(want)}"]'); kicks += 1; pg.wait_for_timeout(500)
            else:
                c = pg.locator('#cards .ac.click[data-id]:not(.pick)')
                if c.count(): c.nth(rnd.randrange(c.count())).click(); pg.wait_for_timeout(500)
            for _ in range(5):
                if not pg.is_disabled('#throw'): break
                rm = pg.locator('#coming .pc[data-rm]')
                if not rm.count(): break
                rm.nth(rm.count() - 1).click(); pg.wait_for_timeout(100)
            if shots < 3: pg.screenshot(path=os.path.join(OUT, f'kb_web_lead_{shots}_{W}.png')); shots += 1
            if pg.is_disabled('#throw'): break
            pg.click('#throw'); pg.wait_for_timeout(1400); continue
        c = pg.locator('#cards [data-ans]:visible, #cards [data-re]:visible, [data-p]:visible')
        if c.count():
            if 'KICK' in pg.inner_text('#coming'): pg.screenshot(path=os.path.join(OUT, f'kb_web_answer_kick_{W}.png'))
            pg.wait_for_timeout(700)
            try: c.nth(rnd.randrange(c.count())).click(timeout=1500)
            except Exception: pass
            pg.wait_for_timeout(1400); continue
        pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(OUT, f'kb_web_end_{W}.png'))
    kb = pg.evaluate("(() => { const G = window.f4.G(); return { kb: !!G.kb, kicks: G.log.filter((e) => e.p && ['lowk','bodyk','headk','teep','knee'].includes(e.id)).map((e) => e.id + ':' + e.res) }; })()")
    ctx.close(); b.close()
    v = sorted(glob.glob(os.path.join(vid, '*.webm')))[-1]; shutil.move(v, os.path.join(OUT, f'kb_film_{W}.webm')); shutil.rmtree(vid, ignore_errors=True)
    print('KB_FILM', W, H, 'my kick picks', kicks, kb, 'errors', errs[:3])
