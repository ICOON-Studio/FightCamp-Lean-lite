
# sweep: every pair picture of img/anim/frames.json drawn as fight4.html's show() draws it (slideTo(slideM)), the shadows read
import sys, json
from playwright.sync_api import sync_playwright
JS = r"""async () => { const j = await (await fetch('img/anim/frames.json')).json(), RUNS = j.runs, CAM = j.camera, RANGE_M = { 3: 0, 2: 0.355, 1: 0.55 };
  function slideM(r, t) { if (/^red_/.test(r) === /_getup/.test(r)) return 0; const m = /_r(\d)$/.exec(r), rg = m ? +m[1] : 3, st = /^red_(step_in|back_off)/.exec(r); if (!st) return -RANGE_M[rg];
    const to = m ? rg : st[1] === 'step_in' ? 2 : 3, from = st[1] === 'step_in' ? Math.min(3, to + 1) : Math.max(1, to - 1); return -(RANGE_M[from] + (RANGE_M[to] - RANGE_M[from]) * t); }
  const kindOf = (f) => (/_ko(_r\d)?_|_getup|_knockdown_/.test(f) ? 'knockdown' : /_bob/.test(f) ? 'think loop' : /step_in|back_off|slip_in|_side/.test(f) ? 'step' : /guard|_(lead|rear|both)_(high|low)/.test(f) ? 'guard' : /_landed|_ko/.test(f) ? 'hit run' : 'pair run');
  const a = document.getElementById('aimg'), k = 410 / (CAM.render_px || 768), B = {}, W = {};
  for (const id of ['layb', 'layr']) document.getElementById(id).style.display = 'none';
  window.__freeze = 1;
  const hudOf = () => [...document.querySelectorAll('#stage *')].filter((e) => !e.closest('#arena') && e.offsetParent && getComputedStyle(e).visibility !== 'hidden' && (([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) || getComputedStyle(e).backgroundImage !== 'none' || !/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(e).backgroundColor) || e.tagName === 'IMG')).map((e) => [e.id || e.className || e.tagName, e.getBoundingClientRect()]).filter(([, q]) => q.width > 0 && q.height > 0), OV = {}, st = document.getElementById('stage');
  const PICK = hudOf(); st.classList.add('playing'); const PLAY = hudOf(); st.classList.remove('playing');   /* the pick screen's HUD over the idle pictures; the playing HUD over the scenes */
  for (const [r, run] of Object.entries(RUNS)) { if (run.same_as || /_knockdown$/.test(r)) continue;   /* the old *_knockdown runs: fight4.html never plays them (its knockdowns are the _ko runs) */ const wide = /_ko(_r\d)?$|_getup|_knockdown$/.test(r), n = run.files.length;
    for (let i = 0; i < n; i++) { const m = slideM(r, (run.offs[i] - run.offs[0]) / (run.offs[n - 1] - run.offs[0] || 1));
      a.className = wide ? 'wide' : ''; a.style.visibility = ''; a.src = 'img/anim/' + run.files[i]; a.style.translate = m ? (m * CAM.axis_px[0] * k).toFixed(1) + 'px ' + (m * CAM.axis_px[1] * k).toFixed(1) + 'px' : '';
      if (wide) await a.decode().catch(() => {}); await Promise.resolve(); const S = window.f4Shadows(), kd = kindOf(run.files[i]), u = B[kd] || (B[kd] = [1e9, 1e9, -1e9, -1e9, 0]);
      for (const s of S) { const [l, t, rr, b] = s.shadow, [bx, sole, bw] = s.core ? [(l + rr) / 2, b, 0] : s.boot; u[0] = Math.min(u[0], l, bx - bw / 2); u[1] = Math.min(u[1], sole - 40); u[2] = Math.max(u[2], rr, bx + bw / 2); u[3] = Math.max(u[3], b, sole); u[4]++;
        for (const [n, q] of (/think loop|guard/.test(kd) && /_bob|guard/.test(run.files[i]) ? PICK : PLAY)) if (q.left < Math.max(rr, bx + bw / 2) - 1 && q.right > Math.min(l, bx - bw / 2) + 1 && q.top < Math.max(b, sole) - 1 && q.bottom > sole - 39) OV[n] = OV[n] || run.files[i];
        if (b > (W[kd] || [0])[0]) W[kd] = [Math.round(b), run.files[i]]; if (Math.min(l, bx - bw / 2) < (W[kd + ' left'] || [1e9])[0]) W[kd + ' left'] = [Math.round(Math.min(l, bx - bw / 2)), run.files[i]]; if (Math.max(rr, bx + bw / 2) > (W[kd + ' right'] || [-1e9])[0]) W[kd + ' right'] = [Math.round(Math.max(rr, bx + bw / 2)), run.files[i]]; } } }
  return { B, W, OV }; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.goto(sys.argv[1] + '/fight4.html?a=silk&b=iron&seed=7'); pg.wait_for_function("document.getElementById('q').textContent !== ''", timeout=60000); pg.wait_for_timeout(2500)
    pg.evaluate("() => { const id = setInterval(() => {}, 1e6); for (let i = 0; i <= id; i++) clearInterval(i); }")   # the guard bob stops
    R = pg.evaluate(JS)
    for kd, v in sorted(R['B'].items()): print('GROUND_SWEEP %-11s boots=%5d x %4d..%4d  y %4d..%4d  lowest %s  left %s  right %s' % (kd, v[4], v[0], v[2], v[1], v[3], R['W'].get(kd), R['W'].get(kd + ' left'), R['W'].get(kd + ' right')))
    print('GROUND_SWEEP_HUD over the boots (pick HUD on the idle pictures, playing HUD on the scenes): %s' % (json.dumps(R['OV']) if R['OV'] else 'none'))
    b.close()
