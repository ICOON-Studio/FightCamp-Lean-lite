// CAGE1 check (the RED_TEST): node check_cage1.mjs   (run from proto/mmaduel/engine)
// TEST 1.9 = TEST 1.8 + the measured cage arm (rules_v19.json c1_changes; cage1/arms_c1.mjs). Red on main: no rules_v19.json.
// K1 v19 = v18 + the named cage keys only; content_v19 = content_v18 (cards, fighters, decks); LIVE 1.6 / v14..v18 files untouched by the key
// K2 the arm's keys: the counter and the pin stay (rules.cage on), every cageBite key known and in range
// K3 the bite does what the words say, on a built state: a point is cramp x 7% off HIS hit chance, hit x 7% on him; a clean CLOSE strike
//    walks him onto the cage (+land); Pivot Out still clears it; the pin at 3 still stops a step back
// K4 off by default: the same seeded bout on TEST 1.8 is the same log with the hooks loaded (no cageBite = no change)
// K5 in range on 16 pairings x NB bouts LOOKAHEAD v LOOKAHEAD: cage events a bout >= 1.2 (TEST 1.8: 0.66), turns under pressure 6-20%,
//    Pivot Out played, no pin loop (one man's own turns in a row under pressure <= 8), every bout ends within its activations
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const V19 = join(HERE, 'rules_v19.json');
ok(existsSync(V19), 'rules_v19.json exists'); ok(existsSync(join(HERE, 'content_v19.json')), 'content_v19.json exists');
if (fail) { console.log('RESULT: check_cage1 -> ' + pass + '/' + (pass + fail) + ' (red: no TEST 1.9)'); process.exit(1); }
const J = (f) => JSON.parse(readFileSync(join(HERE, f), 'utf8'));
const r19 = J('rules_v19.json'), r18 = J('rules_v18.json'), c19 = J('content_v19.json'), c18 = J('content_v18.json');
// K1
const named = new Set(Object.keys((r19.c1_changes && r19.c1_changes.rules) || {}));
ok(named.size > 0, 'K1 c1_changes names the cage keys');
const rk = new Set([...Object.keys(r18.rules), ...Object.keys(r19.rules)]);
ok([...rk].every((k) => named.has(k) || JSON.stringify(r18.rules[k]) === JSON.stringify(r19.rules[k])), 'K1 rules = v18 + the named keys');
ok(JSON.stringify(c18.cards) === JSON.stringify(c19.cards) && JSON.stringify(c18.fighters) === JSON.stringify(c19.fighters) && JSON.stringify(c18.decks) === JSON.stringify(c19.decks), 'K1 cards, fighters (stats) and decks = v18');
ok(r19.content.file === 'content_v19.json' && r19.rules_version === '1.9', 'K1 v19 names its own content and version');
ok(['rules_v16.json', 'rules_v17.json', 'rules_v18.json'].every((f) => !J(f).rules.cageBite), 'K1 LIVE 1.6, TEST 1.7, TEST 1.8 carry no cageBite');
// K2
const B = r19.rules.cageBite || {}, KNOWN = ['hit', 'rec', 'esc', 'ans', 'ansAt', 'cut', 'land', 'cramp', 'w'];
ok(r19.rules.cage === true, 'K2 the counter and the pin stay on');
ok(Object.keys(B).length > 0 && Object.keys(B).every((k) => KNOWN.includes(k)), 'K2 cageBite keys known: ' + JSON.stringify(B));
ok(Object.entries(B).every(([k, v]) => (k === 'w' ? v > 0 && v <= 2 : Number.isInteger(v) && v >= 0 && v <= 3)), 'K2 every key in range');
const { loadC1 } = await import('./cage1/load_c1.mjs');
const { runMatch } = await import('./v12/turn.mjs');
const { createMatch, addCage, cloneState } = await import('./v12/state.mjs');
const { attackScore, legalNow, cardOf } = await import('./v12/odds.mjs');
const { resolveSlot } = await import('./v12/resolve.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');
const C19 = loadC1('CTL', V19), C18 = loadC1('CTL', join(HERE, 'rules_v18.json'));
// K3 on a built state
const st = createMatch(C19, 'fighter_pressure_boxer', 'fighter_kickboxer', 7, {});
const iidOf = (s, p, id) => s.f[p].hand.concat(s.f[p].draw, s.f[p].basics).find((i) => s.inst[i] === id);
const jab0 = iidOf(st, 0, 'jab'), jab1 = iidOf(st, 1, 'jab');
const a0 = attackScore(st, 0, cardOf(st, jab0), false), a1 = attackScore(st, 1, cardOf(st, jab1), false);
const s2 = cloneState(st); addCage(s2, 1, 2);
ok(attackScore(s2, 1, cardOf(s2, jab1), false) === a1 - 2 * (B.cramp || 0), 'K3 two points: his jab ' + 2 * (B.cramp || 0) + ' worse');
ok(attackScore(s2, 0, cardOf(s2, jab0), false) === a0 + 2 * (B.hit || 0), 'K3 two points: a jab on him ' + 2 * (B.hit || 0) + ' better');
if (B.land) {
  const s3 = cloneState(st); s3.range = 'CLOSE'; s3.force = 'success'; s3.active = 0;
  const f = s3.f[0]; if (!f.hand.includes(jab0)) { f.draw.splice(f.draw.indexOf(jab0), 1); f.hand.push(jab0); }
  f.hand.splice(f.hand.indexOf(jab0), 1); f.sta = 9;
  s3.plan = { pi: 0, cards: [{ iid: jab0, zone: 'HEAD', tell: 'ATTACK', timing: 'FAST', start: 0, width: 1 }] };
  let landed = false;
  for (let t = 0; t < 40 && !landed; t++) { const s = cloneState(s3); s.log = []; s.rng = 1000 + t; resolveSlot(s, null, 0); if (s.log.some((e) => e.t === 'DMG' && e.d > 0 && e.p === 0)) { landed = true; ok(s.cage.on === 1 && s.cage.n === B.land, 'K3 a clean jab at CLOSE: cage pressure ' + B.land + ' on him (' + JSON.stringify(s.cage) + ')'); } }
  ok(landed, 'K3 a jab landed in 40 tries');
}
const s4 = cloneState(st); addCage(s4, 1, 3);
const sb = iidOf(s4, 1, 'step_back'), po = iidOf(s4, 1, 'pivot_out');
s4.range = 'CLOSE';
ok(!legalNow(s4, 1, cardOf(s4, sb)) && legalNow(s4, 1, cardOf(s4, po)), 'K3 at 3: no step back, Pivot Out legal');
// K4: off by default (TEST 1.8 with the hooks loaded = the same bout as the hooks without a key; compare against a bout with cageBite {} explicitly absent)
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const play = (C, fa, fb, s) => runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
const C18b = { ...C18, rules: { ...C18.rules, cageBite: { hit: 0 } } };   // a key with every bite 0 = no bite
let same = 0;
for (let i = 0; i < 4; i++) { const s = hashSeed('checkC1off', i); const x = play(C18, F[i], F[3 - i], s), y = play(C18b, F[i], F[3 - i], s); if (JSON.stringify(x.log) === JSON.stringify(y.log)) same++; }
ok(same === 4, 'K4 TEST 1.8 bouts unchanged by a zero bite (' + same + '/4)');
// K5
const NB = +(process.argv[2] || 10);
let n = 0, ev = 0, acts = 0, pres = 0, piv = 0, runMax = 0, bad = 0;
for (const fa of F) for (const fb of F) for (let i = 0; i < NB; i++) {
  const s = hashSeed('checkC1', fa, fb, i), x = play(C19, fa, fb, s);
  n++; if (x.actNo > 24) bad++;
  const run = [0, 0];
  for (const e of x.log) {
    if (e.t === 'CAGE') ev++;
    if (e.t === 'PIVOT_OUT') piv++;
    if (e.t === 'START') { acts++; if (e.cage >= 1) { pres++; run[e.p]++; runMax = Math.max(runMax, run[e.p]); } else run[e.p] = 0; }
  }
}
console.log('K5 TEST 1.9: ' + n + ' bouts, cage events ' + (ev / n).toFixed(2) + ' a bout, turns under pressure ' + (100 * pres / acts).toFixed(1) + '%, Pivot Outs ' + (piv / n).toFixed(2) + ' a bout, longest run ' + runMax);
ok(ev / n >= 1.2, 'K5 cage events a bout >= 1.2 (' + (ev / n).toFixed(2) + ')');
ok(pres / acts >= 0.06 && pres / acts <= 0.2, 'K5 turns under pressure 6-20% (' + (100 * pres / acts).toFixed(1) + ')');
ok(piv > 0, 'K5 Pivot Out played');
ok(runMax <= 8, 'K5 no pin loop: longest run ' + runMax + ' <= 8');
ok(bad === 0, 'K5 every bout ends within its activations');
console.log('RESULT: check_cage1 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
