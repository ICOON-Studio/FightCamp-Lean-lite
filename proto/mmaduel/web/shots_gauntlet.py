"""DECKPICK1 stills: headless Edge at 1920x1080 on the gauntlet - the run pick, a reward scene, the deck view after a pick
(NEW tag), the cut, a loss offer with its answer card, the run's end, a hover panel. Each still is checked for nothing cut by
the frame's edges. python proto/mmaduel/web/shots_gauntlet.py <out_dir> [base_url]"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html'
os.makedirs(OUT, exist_ok=True)
CHECK = """(() => { const f = document.querySelector('#frame').getBoundingClientRect(), bad = [];
  for (const e of document.querySelectorAll('#gaunt *')) { const b = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (!b.width || !b.height || cs.display === 'none' || e.closest('.hidden')) continue;
    if (b.right > f.right + 1 || b.bottom > f.bottom + 1 || b.left < f.left - 1 || b.top < f.top - 1) bad.push((e.id || e.className || e.tagName) + ' ' + Math.round(b.right) + 'x' + Math.round(b.bottom)); }
  let over = 0; const bot = document.querySelector('#gaunt .gbot');
  if (bot) { const y = bot.getBoundingClientRect().top; for (const e of document.querySelectorAll('#gaunt .gpick, #gaunt .ggrid .slot, #gaunt .gskip')) if (e.getBoundingClientRect().bottom > y + 1) over++; }
  return { bad: bad.slice(0, 8), overBottomBar: over }; })()"""
res = {}
def shot(pg, name, hover=None):
    if hover: pg.hover(hover); pg.wait_for_timeout(250)
    else: pg.mouse.move(960, 1076); pg.wait_for_timeout(200)
    p = os.path.join(OUT, name + '.png'); pg.screenshot(path=p); res[name] = pg.evaluate(CHECK); print(name, json.dumps(res[name]))
def after_bout(pg):
    pg.evaluate("GAUNT.play()"); pg.wait_for_function("GAUNT.G.scene === 'reward' || GAUNT.G.scene === 'end'")
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    # 1 the run pick: fighter, the ladder with his extras as chips
    pg.goto(BASE + '?gauntlet=boxer&seed=606&freeze=1'); pg.wait_for_selector('#gaunt .gfp'); shot(pg, '1_gauntlet_pick')
    # 2 a reward scene after bout 1 (+ the hover panel on a card)
    pg.click('[data-g=start]'); pg.wait_for_function('window.MMA && MMA.U.duel && MMA.U.q')
    after_bout(pg); shot(pg, '2_reward')
    shot(pg, '2b_reward_hover', '#gaunt .gpick:nth-child(2) .slot')
    # 3 the deck after a pick: the new card tagged NEW, was -> now
    pg.click('#gaunt .gpick:nth-child(1) .gtake'); pg.wait_for_selector('#gaunt .newtag'); shot(pg, '3_deck_new')
    # 4 the cut: play on until the money pays for one, open the cut, cut the first card
    for i in range(6):
        if pg.evaluate("GAUNT.G.run.cash >= 75 && GAUNT.G.run.deck.length > 15"): break
        pg.click('[data-g=fight]'); pg.wait_for_function('MMA.U.q'); after_bout(pg); pg.click('[data-g=skip]'); pg.wait_for_selector('#gaunt .ggrid')
    pg.click('[data-g=cutmode]'); pg.wait_for_selector('#gaunt .ggrid .slot.click'); shot(pg, '4a_cut_choose')
    pg.click('#gaunt .ggrid .slot.click >> nth=5'); pg.wait_for_selector('#gaunt .gch.cut'); shot(pg, '4b_cut_done')
    # 5 a loss offer with its answer card (find one along a run of the wrestler)
    pg.goto(BASE + '?gauntlet=wrestler&seed=11&freeze=1'); pg.wait_for_selector('#gaunt .gfp'); pg.click('[data-g=start]'); pg.wait_for_function('MMA.U.q')
    for i in range(7):
        after_bout(pg)
        if pg.evaluate("GAUNT.G.scene === 'reward' && GAUNT.G.offer.lost && !!GAUNT.G.offer.answer"): shot(pg, '5_loss_answer'); break
        if pg.evaluate("GAUNT.G.scene === 'end'"): break
        pg.click('[data-g=skip]'); pg.wait_for_selector('#gaunt .ggrid'); pg.click('[data-g=fight]'); pg.wait_for_function('MMA.U.q')
    # 6 the run's end: play every bout, take the first card each time
    pg.goto(BASE + '?gauntlet=kickboxer&seed=21&freeze=1'); pg.wait_for_selector('#gaunt .gfp'); pg.click('[data-g=start]'); pg.wait_for_function('MMA.U.q')
    for i in range(8):
        after_bout(pg)
        if pg.evaluate("GAUNT.G.scene === 'end'"): break
        pg.click('#gaunt .gpick:nth-child(1) .gtake'); pg.wait_for_selector('#gaunt .ggrid'); pg.click('[data-g=fight]'); pg.wait_for_function('MMA.U.q')
    shot(pg, '6_run_end')
    # 7 a bout of the gauntlet (his name from the ladder on the board)
    pg.click('[data-g=again]'); pg.click('[data-g=start]'); pg.wait_for_function('MMA.U.q && MMA.U.q.t === "commit"', timeout=60000); pg.mouse.move(960, 1076); pg.wait_for_timeout(300)
    pg.screenshot(path=os.path.join(OUT, '7_gauntlet_bout.png'))
    print('ERRORS', json.dumps(errs[:10]))
    b.close()
json.dump(res, open(os.path.join(OUT, 'checks.json'), 'w'), indent=1)
