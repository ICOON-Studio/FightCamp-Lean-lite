# Play core2.html in Edge with RANDOM beats (steps, reads, pairs, feints, either order), many exchanges, and report the
# first place the page stops answering (S584, owner: "i click fight and it stuck").
#   python proto/twohands/tools/core2_page_random.py [url] [exchanges=30] [seed=1]
# The flow since v0.584.2: step 1 build the beats with cards, Lock in, step 2 (maybe swap a card), Fight!, Next.
import sys, json, random
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8797/core2.html'
NEX = int(sys.argv[2]) if len(sys.argv) > 2 else 30
rnd = random.Random(int(sys.argv[3]) if len(sys.argv) > 3 else 1)
KINDS = [[['PUNCH', 'FEINT']], [['PUNCH'], ['GUARD', 'READ']], [['GUARD', 'READ'], ['PUNCH']], [['MOVE'], ['PUNCH', 'FEINT']], [['PUNCH', 'FEINT'], ['MOVE']], [['GUARD', 'READ']], [['MOVE']], [['MOVE'], ['GUARD']]]
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True)
    pg = b.new_page(viewport={'width': 1920, 'height': 945}); errs = []
    pg.on('console', lambda m: errs.append(m.text + ' @ ' + str((m.location or {}).get('url', ''))) if m.type == 'error' and 'favicon' not in m.text + str((m.location or {}).get('url', '')) else None)   # the favicon 404 carries its address only in location; pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e))); pg.on('response', lambda r: errs.append('HTTP %d %s' % (r.status, r.url)) if r.status >= 400 else None)
    pg.add_init_script("localStorage.pcRulesSeen = 1; localStorage.pc3RulesSeen = 1; window.addEventListener('unhandledrejection', (e) => console.error('REJECTION ' + (e.reason && e.reason.stack || e.reason)));")
    pg.goto(URL); pg.wait_for_timeout(1200)
    state = lambda: pg.evaluate('window.core2State()')
    cards = lambda: pg.eval_on_selector_all('#hands .card', "els => els.map((e, i) => ({ i, id: e.dataset.id, no: e.classList.contains('no'), ty: e.querySelector('.ty').textContent }))")
    def put(types, slot):
        opts = [x for x in cards() if x['ty'] in types and not x['no']]
        if not opts: return False
        pg.locator('#hands .card').nth(rnd.choice(opts)['i']).click(); pg.wait_for_timeout(50); pg.locator('#myLane .slot').nth(slot).click(); pg.wait_for_timeout(50); return True
    done = swaps = bouts = 0
    for ex in range(NEX):
        if state()['over']:
            bouts += 1; pg.click('#again'); pg.wait_for_timeout(500)
        for bi in range(rnd.randint(1, pg.locator('#myLane .slot').count())):   # core3 may have 1, 2 or 4 beats
            n0 = len(state()['line'])
            for types in rnd.choice(KINDS): put(types, n0)
        if not state()['line'] or pg.is_disabled('#go'): print(f'EX {ex}: nothing could be placed (stamina {state()["st"]}) - placing a guard'); put(['GUARD'], 0)
        if pg.is_disabled('#go'): print(f'EX {ex}: Lock in is off, line {state()["line"]}: STUCK'); break
        two = state()['phase'] == 'shape'   # core3 since v0.585.6 has ONE step (no Lock in): build, Fight!
        if two: pg.click('#go')
        try: pg.wait_for_function("window.core2State().phase === 'plan'", timeout=30000)
        except Exception: print(f'EX {ex}: STUCK after Lock in', state()); break
        st = state(); line0 = st['line']
        if pg.is_disabled('#go'): print(f'EX {ex}: Fight! off right after Lock in - shapes {st["myShapes"]} line {line0} hint {pg.inner_text("#hint")!r}'); break
        if two and rnd.random() < 0.5:   # step 2: take one card back, see the reason, put a fitting card there
            n = rnd.randrange(len(line0)); pg.click(f'#myLane .slot >> nth={n} >> [data-take="0"]'); pg.wait_for_timeout(80); swaps += 1
            hint = pg.inner_text('#hint')
            if not pg.is_disabled('#go') and len(line0[n]) == 1: print(f'EX {ex}: Fight! still on with beat {n + 1} emptied')
            if pg.is_disabled('#go') and 'Fight! is off' not in hint: print(f'EX {ex}: Fight! off with no reason shown: {hint!r}')
            FILL = {'A': [['PUNCH', 'FEINT']], 'AG': [['PUNCH'], ['GUARD', 'READ']], 'AS': [['MOVE'], ['PUNCH', 'FEINT']], 'D': [['GUARD', 'READ']], 'S': [['MOVE'], ['GUARD']]}
            for _ in range(6):   # put what the beat's kind asks for (Escape drops a card that did not fit)
                for types in FILL[st['myShapes'][n]]:
                    if pg.is_disabled('#go'): put(types, n); pg.keyboard.press('Escape'); pg.wait_for_timeout(40)
            if pg.is_disabled('#go'): print(f'EX {ex}: could not refill beat {n + 1} ({st["myShapes"][n]}) hint {pg.inner_text("#hint")!r} - Clear and stop'); break
        line = state()['line']; pg.click('#go')
        try: pg.wait_for_function("window.core2State().phase === 'result'", timeout=60000)
        except Exception: print(f'EX {ex}: STUCK after Fight! phase={state()["phase"]} shapes={st["myShapes"]} line={line}'); break
        done += 1
        if not state()['over']: pg.click('#go'); pg.wait_for_timeout(150)
    played = pg.evaluate('window.core2Played || []'); import collections, re as _re
    c = collections.Counter(_re.sub(r'^(red|blue)_', '', x) for x in played); print('clips played', len(played), '| kinds', len(c), '|', ', '.join(f'{k} {v}' for k, v in sorted(c.items()) if _re.search('roll|slip|circle|step|back|feint', k)))
    for i, x in enumerate(played):   # S586: a knockdown is the landed run to its contact, the fall, then the get-up made for it
        if _re.search(r'_ko(_r\d)?$', x): print('knockdown:', ' -> '.join(played[max(0, i - 1):i + 2]))
    print('exchanges played', done, 'of', NEX, '| swaps in step 2:', swaps, '| bouts finished:', bouts); print('ERRORS', json.dumps(errs[:6], indent=1))
    b.close()
