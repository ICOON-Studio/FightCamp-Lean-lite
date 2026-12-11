// GUARDCOST1 runner: KD20's seeds, modes, bots and summary rows on LIVE 1.9 or TEST 2.1, with G0/G1/G2.
// Examples (Node only):
//   node guardcost1/run_gc1.mjs onerep --rules LIVE19 --arm G0 --n 50 --trace 1
//   node guardcost1/run_gc1.mjs pairs --rules TEST21 --arm G1 --n 300
//   node guardcost1/run_gc1.mjs premium|policies|grid|top --rules LIVE19 --arm G2 --n 25
// Rows go to MMA_ROWS (default .cache/guardcost1/rows); no raw row files are kept in docs or Git.
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setPriority } from 'node:os';
try { setPriority(19); } catch { /* best-effort idle priority */ }
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatchGc1 } from './sim_gc1.mjs';
import { instrumentGuardChoices } from './bots_gc1.mjs';
import { guardFields } from './stats_gc1.mjs';
import { loadGuardCost1 } from './load_gc1.mjs';
import { newCg, wrapCg, finishCg } from '../cage1/cg_c1.mjs';
import { cbFields } from '../comeback1/stats_cb.mjs';
import { k2Fields } from '../comeback2/stats_k2.mjs';
import { kxFields } from '../kd20/stats_k20.mjs';
import { newDt, counted } from '../tourney1/dead_t1.mjs';
import { newT2, counted2, BUCKETS } from '../deadturn2/taxo_d2.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ENGINE = dirname(HERE), ROOT = join(ENGINE, '..', '..', '..');
const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const ruleset = opt('rules', 'LIVE19'), arm = opt('arm', 'G0');
const C = loadGuardCost1(ruleset, arm), label = opt('label', 'gc1_' + ruleset + '_' + arm);
const OUT = process.env.MMA_ROWS || join(ROOT, '.cache', 'guardcost1', 'rows');
mkdirSync(OUT, { recursive: true });
const n = +opt('n', mode === 'onerep' ? 50 : 25), seedBase = +opt('seedbase', 1), seedName = 'ALL3_SPEC';
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'onerep') writeFileSync(outFile, '');
function bot(kind, seed, decisions) {
  let b;
  switch (kind) {
    case 'LOOKAHEAD': b = makeLookahead(seed); break;
    case 'LOOKAHEAD_NOREAD': b = makeLookahead(seed, { reads: false, readW: 0 }); break;
    case 'LOOKAHEAD_ORACLE': b = makeLookahead(seed, { oracle: true }); break;
    case 'LOOKAHEAD_NOREACT': b = makeLookahead(seed, { react: false, readW: 0 }); break;
    case 'GREEDY': b = makeGreedy(); break;
    case 'REACTIVE': b = makeReactive(); break;
    case 'RANDOM': b = makeRandom(seed); break;
    case 'ATTACK_NODEF': b = makeAttackNoDef(); break;
    case 'DEFEND': b = makeDefend(); break;
    default: b = parsePlanV15(kind);
  }
  return instrumentGuardChoices(b, arm, decisions);
}
function bout(fa, fb, ka, kb, seed, meta = {}, keep = false) {
  const dt = newDt(), t2 = newT2(), cg = newCg();
  const decisions = { windows: [0, 0], guardOffered: [0, 0], guardBest: [0, 0] };
  const A = wrapCg(counted2(counted(bot(ka, hashSeed(seed, 'a'), decisions), dt), t2, { kind: ka, seat: 0 }), cg);
  const B = wrapCg(counted2(counted(bot(kb, hashSeed(seed, 'b'), decisions), dt), t2, { kind: kb, seat: 1 }), cg);
  const { st } = runMatchGc1(C, fa, fb, A, B, seed, {});
  delete t2.last;
  const row = { ...summarizeV15(st, { fa, fb, ka, kb, seed, rules: ruleset, arm: label, ...meta }), dt, t2, cg: finishCg(st, cg), cb: cbFields(st),
    k2: k2Fields(st), kx: kxFields(st), gc: guardFields(st, decisions, t2) };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now(); let count = 0;
const tick = () => { count++; if (count % 500 === 0) console.log(count + ' bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };
function checkStuckStop(rows, limit = 0.08, minTurns = 250) {
  const m = new Map();
  for (const r of rows) for (const p of [0, 1]) {
    const f = p === 0 ? r.fa : r.fb, x = m.get(f) || { es: 0, zero: 0, n: 0 };
    x.es += r.gc.stuckES[p]; x.zero += r.gc.zeroBreathNoAttack[p]; x.n += r.gc.starts[p]; m.set(f, x);
  }
  return [...m].flatMap(([f, x]) => {
    if (x.n < minTurns) return [];
    const bad = [];
    if (x.es / x.n > limit) bad.push('E+S ' + x.es + '/' + x.n + ' ' + (100 * x.es / x.n).toFixed(2) + '%');
    if (x.zero / x.n > limit) bad.push('zero-breath/no-attack ' + x.zero + '/' + x.n + ' ' + (100 * x.zero / x.n).toFixed(2) + '%');
    return bad.length ? [f + ' ' + bad.join(', ')] : [];
  });
}
function traceFirst(st) {
  const keep = new Set(['START', 'AVAIL', 'COMMIT', 'SLOT', 'REACT', 'RX_BREATH', 'GUARD_SET', 'GUARD_SOAK', 'GC1_GUARD_BREATH', 'CONTEST', 'MISS', 'DMG', 'END', 'OVER']);
  for (const e of st.log) if (keep.has(e.t)) console.log('TRACE ' + JSON.stringify(e));
}

if (mode === 'onerep') {
  let finishes = 0, maxAct = 0, guardSets = 0, damageSoaked = 0, feePaid = 0, unpaid = 0;
  const perFighter = new Map();
  for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1, fa = swap ? F[1] : F[0], fb = swap ? F[0] : F[1];
    const seed = hashSeed('gc1_onerep', ruleset, i), { row, st } = bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', seed, { set: 'onerep', seatSwap: swap ? 1 : 0 }, true);
    count++;
    if (!['DECISION', 'DRAW'].includes(row.method)) finishes++;
    maxAct = Math.max(maxAct, st.actNo); guardSets += row.gc.guardSets[0] + row.gc.guardSets[1];
    damageSoaked += row.gc.damageSoaked[0] + row.gc.damageSoaked[1]; feePaid += row.gc.feePaid[0] + row.gc.feePaid[1];
    unpaid += row.gc.feeDue[0] + row.gc.feeDue[1] - row.gc.feePaid[0] - row.gc.feePaid[1];
    for (const p of [0, 1]) {
      const f = p === 0 ? row.fa : row.fb, x = perFighter.get(f) || { starts: 0, es: 0, zero: 0 };
      x.starts += row.gc.starts[p]; x.es += row.gc.stuckES[p]; x.zero += row.gc.zeroBreathNoAttack[p]; perFighter.set(f, x);
    }
    if (i === 0 && opt('trace', '0') === '1') traceFirst(st);
  }
  const stuckLine = [...perFighter].map(([f, x]) => {
    const es = 100 * x.es / Math.max(1, x.starts), zero = 100 * x.zero / Math.max(1, x.starts);
    return f.replace('fighter_', '') + ' E+S ' + x.es + '/' + x.starts + ' (' + es.toFixed(2) + '%), 0-breath/no-attack ' + x.zero + '/' + x.starts + ' (' + zero.toFixed(2) + '%)';
  }).join('; ');
  const stuckBad = [...perFighter].filter(([, x]) => x.es / Math.max(1, x.starts) > 0.08 || x.zero / Math.max(1, x.starts) > 0.08);
  console.log('ONEREP ' + ruleset + ' ' + arm + ': ' + n + ' Boxer v Kickboxer bouts (seats alternate), finishes ' + finishes + '/' + n
    + ', max activations ' + maxAct + ', Guard sets ' + guardSets + ', damage soaked ' + damageSoaked + ' (' + (damageSoaked / n).toFixed(2) + '/bout), fees paid ' + feePaid
    + ', unfunded fee ' + unpaid + '; stuck turns: ' + stuckLine + (stuckBad.length ? '\nSTOP_STUCK: at least one fighter exceeded 8%' : '\nTRIAL_STUCK_GATE: both fighters at or below 8%'));
  if (stuckBad.length) process.exitCode = 2;
} else if (mode === 'pairs') {
  const rows = [];
  pairsLoop: for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    rows.push(bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, seedName), { set: 'pairs', seedSet: seedBase })); tick();
    if (count % 250 === 0) {
      const bad = checkStuckStop(rows, +opt('stop-stuck', '8') / 100, +opt('stop-min-turns', '250'));
      if (bad.length) { console.log('STOP_STUCK ' + ruleset + ' ' + arm + ': ' + bad.join('; ')); process.exitCode = 2; break pairsLoop; }
    }
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, GUARD_PLANS, METER_PLANS);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, seedBase, plan, fa, i, seedName), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  const pols = opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ').split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', seedBase, pol, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', seedBase, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
} else throw new Error('unknown GUARDCOST1 mode ' + mode);
console.log('DONE ' + mode + ' ' + label + ' ' + count + ' bouts, ' + ((Date.now() - t0) / 1000).toFixed(0) + 's, ' + outFile);
