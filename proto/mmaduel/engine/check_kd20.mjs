// KD20 check (the RED_TEST): node check_kd20.mjs [NB]   (run from proto/mmaduel/engine)
// TEST 2.0 = LIVE 1.9 + the knockdown keys (engine/kd_test.json, COMEBACK2's B+R+M), measured on 1.9 (docs/KD20_RESULT.md).
// Red on main: no v19kd row.
// K1 the page offers it: RULESETS row v19kd, name TEST, label '2.0', the first TEST row (the board's TRY button follows it); TEST 1.6kd gone;
//    isKdSet / rulesFile cover it; LIVE stays v19
// K2 v19kd = v19 + the rulings + the kd keys only, the page's way (buildContent + applyRulings + applyTestSet) = the instrument's (kd20/load_k20)
// K3 LIVE carries none of it: no rules file and not rulings.json has a knockdown key; kd_test.json = B+R+M key for key
// K4 the game: MDContent RULESETS v19kd -> rules_v19; PCText carries the label; the board names it TEST 2.0 (server.py web_versions)
// K5 in range on 16 pairings x NB bouts LOOKAHEAD v LOOKAHEAD on TEST 2.0: every knockdown pays its cost (a KD_COST line), KD a bout 0.15-0.8,
//    nobody down more than 6 times, every bout ends within its activations, finishes 45-60%, the first knockdown's scorer wins 75%+
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..', '..', '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const J = (f) => JSON.parse(readFileSync(join(HERE, f), 'utf8'));
const L = await import('../web/loader.mjs');
// K1
const row = L.RULESETS.find((r) => r.v === 'v19kd'), tests = L.RULESETS.filter((r) => r.name === 'TEST');
ok(!!row, 'K1 RULESETS has v19kd');
if (!row) { console.log('RESULT: check_kd20 -> ' + pass + '/' + (pass + fail) + ' (red: no TEST 2.0)'); process.exit(1); }
ok(row.name === 'TEST' && row.label === '2.0' && tests.includes(row) && tests[0].v === 'v19t21', 'K1 v19kd is a TEST row, label 2.0 (S611: TEST 2.1 leads the TEST rows, the board TRY button follows it)');
ok(L.rulesName(row) === 'TEST 2.0' && L.rulesName(L.RULESETS[0]) === 'LIVE 1.9', 'K1 on screen: TEST 2.0 / LIVE 1.9 (' + L.rulesName(row) + ')');
ok(!L.RULESETS.some((r) => r.v === 'v16kd'), 'K1 TEST 1.6kd left the list');
ok(L.isKdSet('v19kd') && L.rulesFile('v19kd') === 'rules_v19.json' && L.RULES_DEFAULT === 'v19', 'K1 isKdSet / rulesFile / LIVE v19');
// K2
const { loadK20 } = await import('./kd20/load_k20.mjs');
const KDT = J('kd_test.json'), r19 = J('rules_v19.json');
const web = L.applyTestSet(L.applyRulings(L.buildContent(r19, J(r19.content.file)), J('rulings.json')), KDT);
const live = L.applyRulings(L.buildContent(r19, J(r19.content.file)), J('rulings.json'));
const ins = loadK20('BRM'), ctl = loadK20('CTL');
const diff = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])).sort();
ok(JSON.stringify(diff(web.rules, live.rules)) === JSON.stringify(Object.keys(KDT.rules).sort()), 'K2 page: v19kd - v19 = the kd keys only (' + diff(web.rules, live.rules) + ')');
ok(diff(web.rules, ins.rules).length === 0, 'K2 page rules = the instrument arm BRM (' + diff(web.rules, ins.rules) + ')');
ok(diff(live.rules, ctl.rules).length === 0 && JSON.stringify(web.decks) === JSON.stringify(ins.decks) && JSON.stringify(web.fighters) === JSON.stringify(ins.fighters), 'K2 the control = LIVE 1.9 as the page plays it; decks and fighters the same');
// K3
const KEYS = L.KD_KEYS;
const files = readdirSync(HERE).filter((f) => /^rules_v1\d.*\.json$/.test(f));
ok(files.every((f) => !KEYS.some((k) => k in J(f).rules)) && !KEYS.some((k) => k in J('rulings.json').rules), 'K3 no rules file (' + files.length + ') and not the rulings carry a knockdown key');
const { armKeys } = await import('./kd20/arms_k20.mjs');
ok(JSON.stringify(Object.entries(armKeys('BRM')).sort()) === JSON.stringify(Object.entries(KDT.rules).sort()), 'K3 kd_test.json = B+R+M key for key');
// K4
const md = readFileSync(join(ROOT, 'scripts/rules/mmaduel/MDContent.gd'), 'utf8'), tx = readFileSync(join(ROOT, 'scripts/ui/mmaduel/PCText.gd'), 'utf8');
ok(/"v19kd": "res:\/\/assets\/data\/mmaduel_rules_v19\.json"/.test(md), 'K4 MDContent RULESETS v19kd -> rules_v19');
ok(tx.includes('"v":"v19kd","name":"TEST","label":"2.0"') && !tx.includes('"v":"v16kd"'), 'K4 PCText RULESETS = the page (regenerated)');
let board = '';
try { board = execFileSync('python', ['-c', "import sys; sys.path.insert(0, sys.argv[1]); import server; print(server.web_versions()['test'].get('label'))", join(ROOT, 'ops/Tools/opsboard')], { encoding: 'utf8' }).trim(); } catch (e) { board = 'error ' + e.message.slice(0, 80); }
ok(board === 'TEST 2.0', 'K4 the board TRY button: ' + board);
// K5
const { runMatch } = await import('./v12/turn.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const NB = +(process.argv[2] || 8);
let n = 0, kd = 0, cost = 0, maxDown = 0, bad = 0, fin = 0, fN = 0, fW = 0;
for (const fa of F) for (const fb of F) for (let i = 0; i < NB; i++) {
  const s = hashSeed('checkKD20', fa, fb, i), st = runMatch(ins, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
  n++; if (st.actNo > 24) bad++;
  const down = [0, 0]; let first = -1;
  st.log.forEach((e, j) => { if (e.t === 'KNOCKDOWN') { kd++; down[1 - e.p]++; if (first < 0) first = e.p; if (st.log.slice(j + 1, j + 3).some((x) => x.t === 'KD_COST' && x.p === 1 - e.p)) cost++; } });
  maxDown = Math.max(maxDown, ...down);
  if (!['DECISION', 'DRAW'].includes(st.over.method)) fin++;
  if (first >= 0) { fN++; if (st.over.winner === first) fW++; }
}
console.log('K5 TEST 2.0: ' + n + ' bouts, ' + kd + ' knockdowns (' + (kd / n).toFixed(2) + ' a bout), with their cost ' + cost + ', most down ' + maxDown + ', finishes ' + (100 * fin / n).toFixed(1) + '%, first-KD scorer won ' + fW + '/' + fN);
ok(kd > 0 && cost === kd, 'K5 every knockdown pays its cost (' + cost + '/' + kd + ')');
ok(kd / n >= 0.15 && kd / n <= 0.8, 'K5 KD a bout 0.15-0.8 (' + (kd / n).toFixed(2) + ')');
ok(maxDown <= 6, 'K5 nobody down more than 6 times (' + maxDown + ')');
ok(bad === 0, 'K5 every bout ends within its activations');
ok(fin / n >= 0.45 && fin / n <= 0.6, 'K5 finishes 45-60% (' + (100 * fin / n).toFixed(1) + ')');
ok(fW / Math.max(1, fN) >= 0.75, 'K5 the first knockdown wins 75%+ (' + fW + '/' + fN + ')');
console.log('RESULT: check_kd20 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
