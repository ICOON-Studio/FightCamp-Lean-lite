// REVIEWFIX2 (S610) checks: the ten defects REVIEW609's judge Fable met in play (docs/review609/fable/REVIEW609_FABLE.md
// section 2), one check a defect, each red on main. node proto/mmaduel/web/check_reviewfix2.mjs -> REVIEWFIX2 CHECK: <pass>/<total>
// RED on main: RF2_WEB=<a copy of origin/main's proto/mmaduel/web/> node proto/mmaduel/web/check_reviewfix2.mjs (the same file,
// main's modules). Bouts: the page's own Duel on the LIVE rules (rules_v19 + rulings), LOOKAHEAD bots in both seats, seeds
// hashSeed('reviewfix2', i), i = 0..31 (the four fighters in all 16 pairings, twice). The clicks (5, 6, 10) and the layout (7, 9) are also played
// in a real browser by docs/reviewfix2/shots_reviewfix2.py (before / after stills + BOUNDS).
import { readFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
const WEB = process.env.RF2_WEB ? pathToFileURL(process.env.RF2_WEB.replace(/[\\/]?$/, '/')) : new URL('./', import.meta.url);
const ENG = new URL('../engine/', import.meta.url);   // the engine is unchanged by this task (the same on main)
const src = (f) => { try { return readFileSync(new URL(f, WEB), 'utf8'); } catch (e) { return ''; } };
const imp = async (f) => { try { return await import(new URL(f, WEB).href); } catch (e) { return {}; } };

const { buildContent, applyRulings } = await imp('loader.mjs');
const { Duel, FIGHTERS } = await imp('duel.mjs');
const { logLines } = await imp('flog.mjs');
const FF = await imp('fivefix.mjs');
const RF2 = await imp('reviewfix2.mjs');   // absent on main: the checks that need it are red there
const { planOptions } = await imp('options.mjs');
const { makeLookahead } = await import(new URL('v12/bots.mjs', ENG).href);
const { defaultDiscard } = await import(new URL('v12/turn.mjs', ENG).href);
const { hashSeed } = await import(new URL('rng.mjs', ENG).href);
const { stretched } = await import(new URL('deadturn2/rc.mjs', ENG).href);

const rj = JSON.parse(readFileSync(new URL('rules_v19.json', ENG), 'utf8'));
const C = applyRulings(buildContent(rj, JSON.parse(readFileSync(new URL(rj.content.file, ENG), 'utf8'))), JSON.parse(readFileSync(new URL('rulings.json', ENG), 'utf8')));
let pass = 0, total = 0;
const fails = [], per = {};
const ok = (d, cond, what) => { total++; per[d] = per[d] || [0, 0]; per[d][1]++; if (cond) { pass++; per[d][0]++; } else if (fails.length < 30) fails.push(d + ' ' + what); };
const txt = (l) => l.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const n = { stretched: 0, recover: 0, recoverWorked: 0, kd: 0, ko: 0, ground: 0, floorOnGround: 0 };

for (let i = 0; i < 32; i++) {
  const seed = hashSeed('reviewfix2', i), human = i % 2;
  const duel = new Duel(C, { fa: FIGHTERS[i % 4], fb: FIGHTERS[(i >> 2) % 4], seed, human }), hb = makeLookahead(hashSeed(seed, 'h'));
  const U = { human, C, duel, R: C.rules };
  let q = duel.run();
  while (q) {
    if (q.t === 'commit') {
      const st = q.st, pi = q.pi, F = FF.rangeFacts(st, pi), price = F.price || [], line = FF.rangeSentence(st, pi);
      const atk = planOptions(st, pi, []).filter((o) => o.card.tell === 'ATTACK' && o.card.kind !== 'FEINT' && o.card.kind !== 'REACTION');
      for (const o of atk) {
        if (!stretched(st, pi, o.card) || atk.some((x) => x.card.name === o.card.name && !stretched(st, pi, x.card))) continue;
        n.stretched++;
        // 1. THE REACH LINE: an OFF RANGE card is never in "work from here" - it is named "at a price (off range)"
        ok('D1', !F.reach.includes(o.card.name) && price.includes(o.card.name), 'seed ' + i + ' ' + o.card.name + ' (OFF RANGE) in: ' + line);
      }
      if (st.ground && RF2.turnHint) {
        n.ground++;
        const tg = planOptions(st, pi, []).map((o) => o.target), h = RF2.turnHint(st, pi, tg);
        if (tg.includes('floor')) n.floorOnGround++;
        // 4. THE GROUND HEADER: no floor step on the ground; the floor is named only when a card there uses it (Stand Away)
        ok('D4', !/floor to step/.test(h) && /floor/.test(h) === tg.includes('floor'), 'seed ' + i + ' on the ground: ' + h);
      }
    }
    const v = q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : q.t === 'commit' ? hb.commit(q.st, q.pi) : defaultDiscard(q.st, q.pi);
    q = duel.answer(v);
  }
  const L = duel.log, S = duel.snaps, lines = logLines(L, L.length, U).map(txt);
  // 2. RECOVER BREATH: "already fresh" only when it could do nothing (breath full, no fatigue), never when it gave breath back
  const recLines = lines.filter((t) => /Recover Breath/.test(t));
  let r = 0;
  for (let j = 0; j < L.length; j++) {
    if (L[j].t === 'SLOT' && C.cards[L[j].card] && C.cards[L[j].card].kind === 'RECOVERY') {
      const b = S[j].f[L[j].p], fresh = b.sta >= C.rules.maxSta && !(b.fat > 0), t = recLines[r++] || '';
      n.recover++; if (!fresh) n.recoverWorked++;
      ok('D2', /already fresh/.test(t) === fresh, 'seed ' + i + ' Recover Breath at ' + b.sta + ' breath, fatigue ' + b.fat + ': "' + t + '"');
    }
  }
  // 3. A KNOCKOUT IS LOGGED KNOCKOUT: the knockdown the bout ends on (OVER KO/TKO next) - the others stay KNOCKDOWN
  const kdl = lines.filter((t) => /^(KNOCKDOWN|KNOCKOUT) ·/.test(t));
  let k = 0;
  for (let j = 0; j < L.length; j++) if (L[j].t === 'KNOCKDOWN') {
    const ko = !!L[j + 1] && L[j + 1].t === 'OVER' && /^(KO|TKO)/.test(L[j + 1].method || ''), t = kdl[k++] || '';
    n.kd++; if (ko) n.ko++;
    ok('D3', ko ? /^KNOCKOUT · (he|you) (is|are) out$/.test(t) : /^KNOCKDOWN · (he|you) (is|are) down$/.test(t), 'seed ' + i + (ko ? ' the knockout' : ' a knockdown') + ' logged "' + t + '"');
  }
}
// the page wires the pure parts (the clicks themselves are played in the browser: shots_reviewfix2.py)
const play = src('play.mjs'), menu = src('menu.mjs'), gj = src('gauntlet.mjs'), gcss = src('gauntlet.css'), tu = src('turnui.mjs');
const fn = (s, name, len = 1400) => { const i = s.indexOf(name); return i < 0 ? '' : s.slice(i, i + len); };
ok('D3', /kdWords\(/.test(fn(play, "case 'KNOCKDOWN'", 400)), 'the ribbon of a knockout still says KNOCKDOWN (play.mjs apply)');
ok('D4', /turnHint\(/.test(fn(play, 'function header', 600)), 'the YOUR TURN header is not built from where you are (play.mjs header)');
// 5. ADD, NOT SWAP: a card put on the strip from his head / body / legs leaves no strip card selected (the next click adds)
ok('D5', /U\.draft\.push\(\{ iid: o\.iid, zone: o\.zone, target: t \}\); U\.focus = -1/.test(play), 'pickadd selects the new strip card (the next hand click swaps it)');
ok('D5', /U\.draft\.push\(\{ iid: opts\[0\]\.iid, zone: opts\[0\]\.zone, target: t \}\); U\.focus = -1/.test(play), 'HINT on: the new strip card is selected (the next click swaps it)');
ok('D5', RF2.SWAP_LINE && /SWAP_LINE/.test(tu) && !/Click another card to swap it/.test(tu), 'the panel under a selected strip card does not say how to add more');
// 6. CHANGING RULES ON THE PICK SCREEN: in place, no reload (location.search is never assigned)
ok('D6', !/location\.search = /.test(fn(play, "if (k === 'rules')", 300)) && /setRules\(/.test(fn(play, "if (k === 'rules')", 300)), 'the pick screen\'s rules click reloads the page');
ok('D6', !/location\.search = /.test(menu), 'SETTINGS\' rules switch reloads the page');
// 7. SETTINGS AT 1080: the Rules row is a short line (each set's own words on its hover), not the essay
ok('D7', RF2.RULES_ROW && RF2.RULES_ROW.length <= 200 && /RULES_ROW/.test(menu) && !/RULESETS\.map\(\(r\) => rulesName\(r\) \+ ': ' \+ r\.line\)/.test(menu), 'the Rules row still names every set in full');
// 8. THE GAUNTLET PLAYS LIVE unless picked for the run, and says which on its pick screen
ok('D8', RF2.runRules && RF2.runRules(null, 'v19') === 'v19' && RF2.runRules('v19kd', 'v19') === 'v19kd', 'runRules');
ok('D8', /runRules\(G\.rules, RULES_DEFAULT\)/.test(fn(gj, 'function startRun', 300)) && /setRules\(/.test(fn(gj, 'function startRun', 300)), 'a run takes the rules last tried');
ok('D8', /rulesRow\(\)/.test(fn(gj, 'function scenePick', 900)), 'the Gauntlet pick screen does not say which rules the run plays');
// 9. CAGE CUT'S REWARD TEXT: the card's words are never cut (no fixed height with overflow hidden)
const gd = (/\.gdoes\s*\{([^}]*)\}/.exec(gcss) || [])[1] || '';
ok('D9', !(/(^|;)\s*height:/.test(gd) && /overflow:\s*hidden/.test(gd)), 'the reward text box clips: ' + gd);
// 10. A NEW BOUT DRAWS A NEW No. unless typed
if (RF2.boutNumber) {
  let x = 0; const draw = () => String(++x + 500000);
  ok('D10', RF2.boutNumber('256496', '256496', '256496', draw) !== '256496', 'the last bout\'s number is played again');
  ok('D10', RF2.boutNumber('256496', '111111', '256496', draw) === '111111', 'a typed number is not played');
  ok('D10', RF2.pickNumber('256496', '256496', draw) !== '256496' && RF2.pickNumber('300000', '256496', draw) === '300000', 'pickNumber');
} else ok('D10', false, 'no new number for a new bout (reviewfix2.mjs boutNumber missing)');
ok('D10', !/seed: U\.seed \}/.test(fn(play, "if (k === 'picker')", 200)), 'PICK FIGHTERS keeps the last bout\'s number');
ok('POP', n.stretched > 10 && n.recoverWorked > 3 && n.ko >= 2 && n.kd > n.ko && n.ground > 10, 'population too thin ' + JSON.stringify(n));
console.log('REVIEWFIX2 population: ' + JSON.stringify(n));
console.log('REVIEWFIX2 per defect: ' + JSON.stringify(per));
for (const f of fails) console.log('FAIL', f);
console.log('REVIEWFIX2 CHECK: ' + pass + '/' + total + (process.env.RF2_WEB ? ' (page: ' + process.env.RF2_WEB + ')' : ''));
process.exitCode = pass === total ? 0 : 1;
