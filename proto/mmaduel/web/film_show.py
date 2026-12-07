"""MMAART2 films: headless Edge records the show's moments at 1920x1080 from real bouts (seeds found by the engine, the
computer answering for you with the page's own LOOKAHEAD) or by name (window.MMA.show), then ffmpeg cuts a light mp4 and a
contact sheet of each. python proto/mmaduel/web/film_show.py <out_dir> [page_url] [film names...]"""
import sys, os, json, shutil, subprocess
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2].startswith('http') else 'http://127.0.0.1:8797/mmaduel/web/mmaduel.html'
ONLY = [a for a in sys.argv[2:] if not a.startswith('http')]
os.makedirs(OUT, exist_ok=True)
READY = 'window.MMA && MMA.U.q && MMA.art() && MMA.art().on'
STEP = "(n) => { let i = 0; return MMA.stepUntil(() => i++ >= n); }"
# name: (you, him, seed, steps before the answer that shows it or None, seconds, extra js after)
FILMS = {
  'opening': ('boxer', 'kickboxer', 606, 'load', 9, None),
  'round_change': ('bjj', 'boxer', 573, 7, 11, None),
  'knockdown': ('kickboxer', 'bjj', 100, 0, 7, None),
  'hits_jab_power_crit': ('boxer', 'kickboxer', 606, 'q', 5, "(async () => { const w = (t) => new Promise((r) => setTimeout(r, t)); MMA.show.impact(1, 'HEAD', 2, false); await w(1400); MMA.show.impact(1, 'HEAD', 4, false); await w(1400); MMA.show.impact(1, 'BODY', 5, true); })()"),
  'read_flip': ('boxer', 'kickboxer', 606, 'read', 3, "(() => { const e = document.querySelector('.slot[data-act^=\"read:\"]'); if (e) e.click(); return !!e; })()"),
  'status_on_off': ('bjj', 'boxer', 573, 'status', 4, None),
  'finish_ko': ('kickboxer', 'boxer', 455, 2, 12, None),
  'finish_tko_body': ('bjj', 'boxer', 303, 6, 12, None),
  'finish_tko_legs': ('wrestler', 'kickboxer', 320, 54, 16, None),
  'finish_submission': ('bjj', 'boxer', 633, 8, 12, None),
  'finish_decision': ('bjj', 'boxer', 573, 34, 18, None),
}
STATUS_JS = """(() => { const S = MMA.U.duel.snaps, keys = ['exposed', 'focus', 'offBal', 'combo'];
  for (let i = 1; i < S.length; i++) for (const p of [0, 1]) for (const k of keys) if (!S[i - 1].f[p][k] && S[i].f[p][k]) {
    let j = i + 1; while (j < S.length && S[j].f[p][k]) j++; return [i, j < S.length ? j : -1, k]; }
  return null; })()"""
marks = {}
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='msedge', headless=True)
    for name, (you, him, seed, at, secs, js) in FILMS.items():
        if ONLY and name not in ONLY: continue
        ctx = b.new_context(viewport={'width': 1920, 'height': 1080}, record_video_dir=OUT, record_video_size={'width': 1920, 'height': 1080})
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        pg.add_init_script('performance.mark("t0")')
        url = BASE + '?you=%s&him=%s&seed=%d&go=1' % (you, him, seed)
        pg.goto(url)
        if at == 'load':
            t = 0.0
        else:
            pg.wait_for_function(READY, timeout=60000); pg.wait_for_timeout(800)
            if at == 'q': pass
            elif at == 'read': pg.evaluate("MMA.stepUntil((q) => q.t === 'read' && q.st.f[q.pi].reads > 0 && q.k === 0)"); pg.wait_for_timeout(500)
            elif at == 'status':
                pg.evaluate(STEP, 30); found = pg.evaluate(STATUS_JS); print('status', found)
                t = pg.evaluate('performance.now()') / 1000
                if found:
                    i, j, k = found
                    pg.evaluate('MMA.showAt(%d)' % (i - 1)); pg.wait_for_timeout(700); pg.evaluate('MMA.showAt(%d)' % i); pg.wait_for_timeout(1600)
                    if j > 0: pg.evaluate('MMA.showAt(%d)' % (j - 1)); pg.wait_for_timeout(500); pg.evaluate('MMA.showAt(%d)' % j)
            else: pg.evaluate(STEP, at); pg.wait_for_timeout(600)
            if at != 'status':
                t = pg.evaluate('performance.now()') / 1000
                if js: print(name, pg.evaluate(js))
                elif isinstance(at, int): pg.evaluate('MMA.answerGhost()')
        pg.wait_for_timeout(secs * 1000)
        vid = pg.video.path(); ctx.close()
        raw = os.path.join(OUT, name + '_raw.webm'); shutil.move(vid, raw)
        marks[name] = {'start_s': round(t, 2), 'secs': secs, 'errors': errs[:10]}
        print(name, 'start', round(t, 2), 'errors', errs[:3])
    b.close()
json.dump(marks, open(os.path.join(OUT, 'films.json'), 'w'), indent=1)
for name, m in marks.items():
    raw = os.path.join(OUT, name + '_raw.webm'); ss = str(max(0, m['start_s'] - 0.3)); d = str(m['secs'] + 0.3)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', ss, '-i', raw, '-t', d, '-vf', 'scale=960:540', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', os.path.join(OUT, name + '.mp4')])
    n = 12; fps = n / float(d)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', ss, '-i', raw, '-t', d, '-vf', 'fps=%f,scale=640:360,tile=4x3' % fps, '-frames:v', '1', '-q:v', '4', os.path.join(OUT, name + '_sheet.jpg')])
    os.remove(raw)
print('done')
