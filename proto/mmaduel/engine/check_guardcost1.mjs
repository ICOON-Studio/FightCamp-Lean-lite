// GUARDCOST1 RED_TEST: arms off byte-identical; G1 charges rxBreathGuard when Guard is set; G2 charges only after an actual
// pool soak, including a later hit in the same enemy activation, and never overdraws. The instrument stays on LIVE 1.9 / TEST 2.1.
// RED before guardcost1/: node proto/mmaduel/engine/check_guardcost1.mjs
import { readFileSync } from 'node:fs';
import { makeModel } from './v12/vmodel.mjs';
import { hashSeed } from './rng.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import { applyRulings, applyTestSet, buildContent } from '../web/loader.mjs';
import { loadGuardCost1 } from './guardcost1/load_gc1.mjs';
import { runMatchGc1 } from './guardcost1/sim_gc1.mjs';
import { newSoakFeeState, applySoakFee, G2_FEE_KEY } from './guardcost1/cost_gc1.mjs';

const ENGINE = new URL('.', import.meta.url).pathname;
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const B = 'fighter_pressure_boxer', K = 'fighter_kickboxer';
const TESTS = [];
function test(id, name, fn) {
  try { const r = fn(); const ok = r === true || (r && r.ok); TESTS.push([id, name, !!ok, r && r.msg ? r.msg : '']); }
  catch (e) { TESTS.push([id, name, false, 'threw ' + e.message]); }
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function rulesetContent(set) {
  if (set === 'LIVE19') return loadK20('CTL');
  const C = loadK20('BRM+SND+FLS+BRE');
  return { ...C, rules: { ...C.rules, ...J('test21.json').rules } };
}
function forcedTurn(C, forces, sta = 8) {
  const N = makeModel('v12', {}, C), st = N.newState(B, K);
  st.log = []; st.rng = 7919; st.active = 0; st.actNo = 1; st.f[0].sta = 8; st.f[1].sta = sta;
  st.f[0].usedBasics = []; st.f[1].usedBasics = []; st.f[1].token = 1; st.f[1].reads = 0;
  const ids = [['jab', 'HEAD'], ['body_jab', 'BODY']];
  const plan = ids.map(([id, zone]) => ({ iid: N.hold(st, 0, id), zone }));
  const err = N.T.commitPlan(st, 0, plan);
  if (err) throw new Error('forcedTurn plan: ' + err);
  const ctl = [
    { read: () => null, react: () => null },
    { read: () => null, react: (x, d, k, opts) => {
      // Let the first reaction window open, then force that slot's roll from inside the controller. Later slots are forced before
      // resolveSlot; this preserves the real one-answer token while exercising a soak from a later hit in the same activation.
      x.force = forces[k] || 'success';
      return opts.find((i) => x.inst[i] === 'guard') ?? null;
    } },
  ];
  const pending = newSoakFeeState();
  for (let k = 0; k < plan.length && !st.over; k++) {
    st.force = k === 0 ? null : (forces[k] || 'success');
    const from = st.log.length;
    N.R.resolveSlot(st, ctl, k);
    const events = st.log.slice(from);
    if (C.rules[G2_FEE_KEY]) applySoakFee(st, pending, events, C.rules[G2_FEE_KEY]);
  }
  st.force = null;
  return st;
}

// C1: the controls are exactly the KD20 loader's LIVE 1.9 and TEST 2.1 objects.
test('C1', 'G0 uses the existing LIVE 1.9 control unchanged', () => {
  const a = loadGuardCost1('LIVE19', 'G0'), b = loadK20('CTL');
  return { ok: same(a, b) && a.rules.rxBreathGuard === 0 && !('gc1BreathGuardOnSoak' in a.rules), msg: 'control object exact' };
});
test('C2', 'G0 TEST 2.1 is KD20 BRM + test21.json, page rules and content exact', () => {
  const r19 = J('rules_v19.json'), content = J(r19.content.file), rulings = J('rulings.json');
  const kd = J('kd_test.json'), t21 = J('test21.json');
  const page = applyTestSet(applyTestSet(applyRulings(buildContent(r19, content), rulings), kd), t21);
  const base = loadGuardCost1('TEST21', 'G0');
  const keys = (x) => ({ rules: x.rules, cards: x.cards, basics: x.basics, decks: x.decks, fighters: x.fighters });
  return { ok: same(keys(base), keys(page)), msg: 'rules/cards/basics/decks/fighters exact' };
});
test('C3', 'G1 uses rxBreathGuard; G2 keeps it off and uses only the conditional key', () => {
  const live0 = loadGuardCost1('LIVE19', 'G0'), g1 = loadGuardCost1('LIVE19', 'G1'), g2 = loadGuardCost1('LIVE19', 'G2');
  return { ok: live0.rules.rxBreathGuard === 0 && g1.rules.rxBreathGuard === 1 && !(G2_FEE_KEY in g1.rules)
      && g2.rules.rxBreathGuard === 0 && g2.rules[G2_FEE_KEY] === 1,
    msg: 'G1 rxBreathGuard=1; G2 ' + G2_FEE_KEY + '=1' };
});

test('C4', 'G1 pays 1 breath when Guard is set, even when the first attack misses', () => {
  const C = loadGuardCost1('LIVE19', 'G1'), st = forcedTurn(C, ['fail', 'success']);
  const fee = st.log.filter((e) => e.t === 'RX_BREATH' && e.card === 'guard');
  const sets = st.log.filter((e) => e.t === 'GUARD_SET' && e.by === 'guard');
  const hit = st.log.filter((e) => e.t === 'GUARD_SOAK' && e.pool === 'guard');
  return { ok: fee.length === 1 && fee[0].sta === 1 && sets.length === 1 && hit.length === 1 && st.f[1].sta === 7,
    msg: 'fee ' + fee.length + ', set ' + sets.length + ', later soak ' + hit.length + ', breath ' + st.f[1].sta };
});
test('C5', 'G2 does not charge a Guard that soaks no hit', () => {
  const C = loadGuardCost1('LIVE19', 'G2'), st = forcedTurn(C, ['fail', 'fail']);
  const fee = st.log.filter((e) => e.t === 'GC1_GUARD_BREATH');
  const soak = st.log.filter((e) => e.t === 'GUARD_SOAK' && e.pool === 'guard');
  return { ok: fee.length === 0 && soak.length === 0 && st.f[1].sta === 8,
    msg: 'soaks ' + soak.length + ', conditional fees ' + fee.length + ', breath ' + st.f[1].sta };
});
test('C6', 'G2 charges once when the pool soaks a later hit in the same enemy activation', () => {
  const C = loadGuardCost1('LIVE19', 'G2'), st = forcedTurn(C, ['fail', 'success']);
  const fee = st.log.filter((e) => e.t === 'GC1_GUARD_BREATH');
  const soak = st.log.filter((e) => e.t === 'GUARD_SOAK' && e.pool === 'guard');
  return { ok: fee.length === 1 && fee[0].due === 1 && fee[0].paid === 1 && soak.length === 1 && st.f[1].sta === 7
      && !st.log.some((e) => e.t === 'RX_BREATH' && e.card === 'guard'),
    msg: 'later soak ' + soak.length + ', paid ' + (fee[0] && fee[0].paid) + ', breath ' + st.f[1].sta };
});
test('C7', 'G2 cannot overdraw at 0 breath; the unfunded soak is recorded', () => {
  const C = loadGuardCost1('LIVE19', 'G2'), st = forcedTurn(C, ['success', 'fail'], 0);
  const fee = st.log.filter((e) => e.t === 'GC1_GUARD_BREATH');
  return { ok: fee.length === 1 && fee[0].due === 1 && fee[0].paid === 0 && st.f[1].sta === 0,
    msg: 'due ' + (fee[0] && fee[0].due) + ', paid ' + (fee[0] && fee[0].paid) + ', breath ' + st.f[1].sta };
});
test('C8', 'G2 fee helper charges once per pool, not per soaked hit', () => {
  const st = { f: [{}, { sta: 5 }], log: [], round: 1, actNo: 1 }, pending = newSoakFeeState();
  applySoakFee(st, pending, [
    { t: 'GUARD_SET', p: 1, n: 3, by: 'guard' },
    { t: 'GUARD_SOAK', p: 1, d: 1, pool: 'guard', zone: 'HEAD' },
    { t: 'GUARD_SOAK', p: 1, d: 1, pool: 'guard', zone: 'BODY' },
  ], 1);
  return { ok: st.f[1].sta === 4 && st.log.filter((e) => e.t === 'GC1_GUARD_BREATH').length === 1,
    msg: 'two soaks, one fee, breath ' + st.f[1].sta };
});

test('C9', 'G0 is byte-identical to runMatch on all 16 pairings, LIVE 1.9 and TEST 2.1', () => {
  let sameLogs = 0, n = 0;
  const F = [B, K, 'fighter_chain_wrestler', 'fighter_bjj_technician'];
  for (const set of ['LIVE19', 'TEST21']) {
    const base = rulesetContent(set), arm = loadGuardCost1(set, 'G0');
    for (const fa of F) for (const fb of F) {
      const seed = hashSeed('gc1_off', set, fa, fb), a = hashSeed(seed, 'a'), b = hashSeed(seed, 'b');
      const x = runMatch(base, fa, fb, makeLookahead(a), makeLookahead(b), seed, {}).st.log;
      const y = runMatchGc1(arm, fa, fb, makeLookahead(a), makeLookahead(b), seed, {}).st.log;
      n++; if (same(x, y)) sameLogs++;
    }
  }
  return { ok: sameLogs === n, msg: sameLogs + '/' + n + ' bout logs byte-identical' };
});

let pass = 0;
for (const [id, name, ok, msg] of TESTS) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? ' [' + msg + ']' : '')); }
console.log('GUARDCOST1 CHECK: ' + pass + '/' + TESTS.length + (pass === TESTS.length ? ' passed' : ' FAIL'));
process.exitCode = pass === TESTS.length ? 0 : 1;
