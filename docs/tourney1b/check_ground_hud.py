"""TOURNEY1B bug 1 check (headless Edge, 1920x1080, nothing on screen): on the ground the top HUD stays above the stage at every moment
of the camera move. Plays the page to its first ground moment, then steps the way-down run frame by frame (GroundArt.frame, the
page's own camera move), the hold, and the way-up run; at each moment every HUD piece (both names, health, breath, the round box)
must be the top element at its own centre (document.elementFromPoint inside #top).
python docs/tourney1b/check_ground_hud.py [base_url] [--rules v15] [--still out.png]
Prints GROUND HUD CHECK: PASS|FAIL <moments> ..."""
import sys, os
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
BASE = args[0] if args and args[0].startswith('http') else 'http://127.0.0.1:8841/proto/mmaduel/web/mmaduel.html'
opt = lambda k, d=None: args[args.index('--' + k) + 1] if '--' + k in args else d
RULES, STILL = opt('rules', 'v15'), opt('still')
PROBE = """async () => {
  const A = MMA.art(), G = A.G; await A.ready; await G.ready;
  if (!G.ok) return { err: 'no rendered ground' };
  const sels = ['.pan.you .pname', '.pan.him .pname', '.pan.you .res', '.pan.him .res', '#mid'];
  const top = document.querySelector('#top'), bad = []; let n = 0;
  // the ground layers take no clicks (pointer-events: none), so elementFromPoint would look through them: let the probe see them
  const ps = document.createElement('style'); ps.textContent = '#ring, #ring * , #ringcam, #stage svg { pointer-events: auto !important; }'; document.head.appendChild(ps);
  const look = (tag) => { n++; for (const s of sels) { const e = document.querySelector(s); if (!e) { bad.push(tag + ' ' + s + ' missing'); continue; }
    const r = e.getBoundingClientRect(); if (!r.width) continue; const x = r.left + Math.min(r.width / 2, 60), y = r.top + r.height / 2;
    const h = document.elementFromPoint(x, y); if (!h || !top.contains(h)) bad.push(tag + ' ' + s + ' under ' + (h ? (h.id || h.tagName) : 'nothing')); } };
  G.stopLoop(); const down = G.variant('td_open', 'blue'), up = G.variant('up_open', 'blue');
  G.on(); A.hideStand();
  down.fr.forEach((f, i) => { G.frame(f); look('down' + i); });
  const hold = G.variant(Object.keys(G.M.runs).find((k) => G.M.runs[k].kind === 'hold' && G.M.runs[k].from === 'OPEN_GUARD') || 'hold_open', 'blue');
  if (hold) { G.frame(hold.fr[0]); look('hold'); }
  const mid = up.fr[Math.floor(up.fr.length / 2)];
  up.fr.forEach((f, i) => { G.frame(f); look('up' + i); });
  G.hold('OPEN_GUARD', 'blue');   // the still: the page's own hold loop, the camera straight above
  ps.remove();
  return { n, bad };
}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    ctx = b.new_context(viewport={'width': 1920, 'height': 1080})
    ctx.add_init_script("try { localStorage.setItem('pc_hints', '0'); localStorage.setItem('pc_sound', 'off'); localStorage.setItem('pc_intro', 'off'); } catch (e) {}")
    pg = ctx.new_page()
    pg.goto(BASE + '?you=boxer&him=wrestler&seed=TOURNEY1_CLAUDE_3&go=1&fast=1&rules=' + RULES)
    pg.wait_for_function('window.MMA && MMA.U.duel && (MMA.U.q || MMA.U.duel.over)', timeout=90000)
    pg.evaluate("MMA.stepUntil((q) => !!q.st.ground)")
    pg.wait_for_function('MMA.art().G.cur', timeout=30000)   # the page's own way-down run has landed in its hold
    r = pg.evaluate(PROBE)
    pg.wait_for_timeout(400)
    if STILL: pg.screenshot(path=STILL)
    b.close()
if r.get('err'): print('GROUND HUD CHECK: FAIL', r['err']); sys.exit(1)
print('GROUND HUD CHECK: ' + ('PASS' if not r['bad'] else 'FAIL') + ' %d moments, %d HUD pieces hidden' % (r['n'], len(r['bad'])))
for x in r['bad'][:12]: print('  ' + x)
sys.exit(1 if r['bad'] else 0)
