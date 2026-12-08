// TOURNEY1 check (RED_TEST): node check_tourney1.mjs  ->  "TOURNEY1 CHECK: p/t" and exit 1 on any fail.
// (a) the dead-turn count is right: one count per activation, and the attack count equals the page's own offer (web/options.mjs
//     planOptions on an empty strip) at every count; (b) every TOURNEY1 switch off = the v15 bout byte for byte; (c) THE BAR, set from
//     Part A + the instrument (docs/TOURNEY1_RESULT.md): on TEST 1.6 (rules_v16.json + rulings) no fighter has more than BAR_DEAD of his
//     turns dead (0-1 legal attacks) or more than BAR_ZERO with no attack at all - red on main (no rules_v16.json), and the v15 control
//     must fail it (an instrument that can read worse); (d) the one-rep caps: every bout ends within 24 activations; a kit card is
//     held by its own fighter only.
import { readFileSync } from 'node:fs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import { loadV15 } from './v15/content15.mjs';
import { loadT1 } from './tourney1/load_t1.mjs';
import { loadV16, hasV16 } from './tourney1/content16.mjs';
import { newDt, counted, legalNow } from './tourney1/dead_t1.mjs';
import { planOptions } from '../web/options.mjs';

// the bar (TOURNEY1_RESULT): the v15 control has 32-43% of turns with no attack and BJJ 82% dead; TEST 1.6 measured 6-26% and 44-75%.
// The strikers' standing dead turns (a hand with one strike for the range) stay open for the next deck round, so the dead bar is loose.
export const BAR_DEAD = 0.78, BAR_ZERO = 0.3;
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const rulings = JSON.parse(readFileSync(new URL('./rulings.json', import.meta.url), 'utf8')).rules;
let pass = 0, total = 0;
const ok = (c, msg) => { total++; if (c) pass++; else console.log('FAIL ' + msg); };
const bout = (C, fa, fb, s, dt, spy) => runMatch(C, fa, fb, counted(spy ? spy(makeLookahead(hashSeed(s, 'a'))) : makeLookahead(hashSeed(s, 'a')), dt), counted(makeLookahead(hashSeed(s, 'b')), dt), s, {}).st;
const ATK = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT';

// (a)
{
  const C = loadT1('v15', 'NODEAD');
  let bad = 0, n = 0;
  const spy = (b) => ({ ...b, commit: (st, pi) => { n++; const page = new Set(planOptions(st, pi, []).filter((o) => ATK(o.card)).map((o) => o.id)).size; if (page !== legalNow(st, pi).atk) bad++; return b.commit(st, pi); } });
  for (let i = 0; i < 12; i++) {
    const dt = newDt(), st = bout(C, F[i % 4], F[(i + 1) % 4], hashSeed('checkT1a', i), dt, spy);
    ok(dt.turns[0] + dt.turns[1] === st.log.filter((e) => e.t === 'START').length, 'a: one count per activation, bout ' + i);
  }
  ok(n > 50 && bad === 0, 'a: attack count = the page offer (' + bad + ' of ' + n + ' differ)');
}
// (b)
{
  const A = loadT1('v15', 'CTL'), B = loadV15(undefined, { slots: 3 });
  for (let i = 0; i < 6; i++) {
    const s = hashSeed('checkT1b', i), fa = F[i % 4], fb = F[(i + 2) % 4];
    const la = runMatch(A, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log;
    const lb = runMatch(B, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log;
    ok(JSON.stringify(la) === JSON.stringify(lb), 'b: switches off = v15, bout ' + i);
  }
}
// (c)
function bar(C, tag, n = 8) {
  const by = {}, z = {}, T = {};
  let maxAct = 0;
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const dt = newDt(), st = bout(C, fa, fb, hashSeed('checkT1c', fa, fb, i), dt);
    maxAct = Math.max(maxAct, st.actNo);
    for (const [k, [t, d]] of Object.entries(dt.where)) { const f = k.split('|')[0]; by[f] = (by[f] || 0) + d; T[f] = (T[f] || 0) + t; }
    for (const s of [0, 1]) { const f = st.f[s].id.replace('fighter_', ''); z[f] = (z[f] || 0) + dt.zero[s]; }
  }
  const rows = Object.keys(T).map((f) => [f, by[f] / T[f], z[f] / T[f]]);
  console.log(tag + ': ' + rows.map(([f, d, zz]) => f + ' dead ' + (100 * d).toFixed(0) + '% none ' + (100 * zz).toFixed(0) + '%').join(', ') + ' (bar ' + Math.round(100 * BAR_DEAD) + '% / ' + Math.round(100 * BAR_ZERO) + '%)');
  return { pass: rows.every(([, d, zz]) => d <= BAR_DEAD && zz <= BAR_ZERO), maxAct };
}
ok(!bar(loadV15(undefined, rulings), 'v15 control (must fail)').pass, 'c: the v15 control fails the bar (the instrument can read worse)');
ok(hasV16(), 'c: rules_v16.json (TEST 1.6) exists');
if (hasV16()) {
  const C16 = loadV16(undefined, rulings), r = bar(C16, 'TEST 1.6');
  ok(r.pass, 'c: TEST 1.6 keeps every fighter under the dead-turn bar');
  ok(r.maxAct <= 24, 'd: every TEST 1.6 bout ends within 24 activations (' + r.maxAct + ')');
  // (d) a kit card is in its own fighter's basics only
  const kit = C16.rules.kit || {};
  for (const fa of F) {
    const st = runMatch(C16, fa, F[3 - F.indexOf(fa)], makeLookahead(1), makeLookahead(2), hashSeed('checkT1d', fa), {}).st;
    for (const s of [0, 1]) {
      const own = new Set(kit[st.f[s].id] || []), have = st.f[s].basics.map((i) => st.inst[i]);
      ok([...own].every((id) => have.includes(id)) && have.every((id) => C16.basics.includes(id) || own.has(id)), 'd: kit cards with ' + st.f[s].id + ' only');
    }
  }
}
console.log('TOURNEY1 CHECK: ' + pass + '/' + total);
process.exit(pass === total ? 0 : 1);
