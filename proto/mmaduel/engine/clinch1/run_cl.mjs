// CLINCH1 runner = KD20's (kd20/run_k20.mjs: same seed keys, bots, seat swaps, row fields dt + t2 + cg + cb + k2 + kx) on TEST 2.1
// + the clinch arm (clinch1/load_cl.mjs) + the cl field (stats_cl.mjs) + the clinch-blind bot + the CL_ fixed plans + the solo swing.
// node clinch1/run_cl.mjs <onerep|pairs|premium|policies|grid|top|swing> --arm OFF|ON|NONE|ONLY:<f>:<card> [--n N] [--keys JSON]
// rows: MMA_ROWS (default E:/FightCamp/wt_tmp/CLINCH1/rows). Idle priority.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';
import { loadCL, SHORT } from './load_cl.mjs';
import { newCg, wrapCg, finishCg } from '../cage1/cg_c1.mjs';
import { cbFields } from '../comeback1/stats_cb.mjs';
import { k2Fields } from '../comeback2/stats_k2.mjs';
import { kxFields } from '../kd20/stats_k20.mjs';
import { newDt, counted } from '../tourney1/dead_t1.mjs';
import { newT2, counted2 } from '../deadturn2/taxo_d2.mjs';
import { clFields } from './stats_cl.mjs';
import { parseCL, clPlans } from './plans_cl.mjs';

const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const arm = opt('arm', 'ON'), keys = opt('keys') ? JSON.parse(opt('keys')) : null;
const C = loadCL(arm, keys ? { keys } : {});
if (opt('rules')) C.rules = { ...C.rules, ...JSON.parse(opt('rules')) }; // CLINCH1B: e.g. --rules '{"clinchBand":1}'
const label = opt('label', 'cl_' + arm.replace(/[:+]/g, '-'));
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CLINCH1/rows';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'onerep') writeFileSync(outFile, '');
function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
    case 'LOOKAHEAD_CLBLIND': return makeLookahead(seed, { clBlind: true });
    case 'LOOKAHEAD_BANDSEE': { // CLINCH1B control arm (critic B): the same bot that still sees STRIKE / GRAPPLE in the clinch (clinchBand off for it alone)
      const b = makeLookahead(seed), see = (fn) => (st, ...x) => { const o = st.rules; st.rules = { ...o, clinchBand: 0 }; try { return fn(st, ...x); } finally { st.rules = o; } };
      return { ...b, name: 'LOOKAHEAD_BANDSEE', commit: see(b.commit), read: see(b.read), react: see(b.react) };
    }
    case 'LOOKAHEAD_NOREAD': return makeLookahead(seed, { reads: false, readW: 0 });
    case 'LOOKAHEAD_ORACLE': return makeLookahead(seed, { oracle: true });
    case 'LOOKAHEAD_NOREACT': return makeLookahead(seed, { react: false, readW: 0 });
    case 'GREEDY': return makeGreedy();
    case 'REACTIVE': return makeReactive();
    case 'RANDOM': return makeRandom(seed);
    case 'ATTACK_NODEF': return makeAttackNoDef();
    case 'DEFEND': return makeDefend();
  }
  return kind.startsWith('CL_') ? parseCL(kind) : parsePlanV15(kind);
}
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const dt = newDt(), t2 = newT2(), cg = newCg();
  const A = wrapCg(counted2(counted(bot(ka, hashSeed(seed, 'a')), dt), t2, { kind: ka, seat: 0 }), cg), B = wrapCg(counted2(counted(bot(kb, hashSeed(seed, 'b')), dt), t2, { kind: kb, seat: 1 }), cg);
  const { st } = runMatch(C, fa, fb, A, B, seed, {});
  delete t2.last;
  const row = { ...summarizeV15(st, { fa, fb, ka, kb, seed, rules: 'v19', arm: label, ...meta }), dt, t2, cg: finishCg(st, cg), cb: cbFields(st), k2: k2Fields(st), kx: kxFields(st), cl: clFields(st) };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 500 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'onerep') {
  // the brief's one-rep trial: n bouts a pairing (default Kickboxer v Wrestler, Boxer v BJJ), seats alternate; stop lines printed
  const pairs = opt('pairs', 'kickboxer:wrestler,boxer:bjj').split(',').map((p) => p.split(':').map((s) => SHORT[s]));
  for (const [fa, fb] of pairs) {
    let w = [0, 0], fin = 0, acts = 0, cl = 0, cut = 0, kneeKd = 0, maxAct = 0;
    const meth = {}, ev = {}, cards = {};
    for (let i = 0; i < n; i++) {
      const swap = i % 2 === 1, A = swap ? fb : fa, B = swap ? fa : fb;
      const { row, st } = bout(A, B, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('onerepCL', fa, fb, i), {}, true);
      const wa = row.winner < 0 ? -1 : (row.winner === 0) !== swap ? 0 : 1;
      if (wa >= 0) w[wa]++;
      if (row.method !== 'DECISION' && row.method !== 'DRAW') fin++;
      meth[row.method] = (meth[row.method] || 0) + 1;
      acts += row.cl.acts[0] + row.cl.acts[1]; cl += row.cl.cl[0] + row.cl.cl[1]; kneeKd += row.cl.kdKnee; maxAct = Math.max(maxAct, st.actNo);
      for (const [k, v] of Object.entries(row.cl.ev)) ev[k] = (ev[k] || 0) + v;
      for (const [k, v] of Object.entries(row.cl.cards)) { const [p, id] = k.split(':'), who = (+p === 0) !== swap ? 'A' : 'B'; cards[who + ':' + id] = (cards[who + ':' + id] || 0) + v; }
      if (row.cl.cutMax[0] || row.cl.cutMax[1]) cut++;
    }
    const share = cl / acts;
    console.log('ONEREP ' + label + ' ' + fa + ' v ' + fb + ': n ' + n + ' wins ' + w.join('-') + ' (' + (100 * w[0] / n).toFixed(0) + '%) finishes ' + fin + ' clinch share ' + (100 * share).toFixed(1) + '% bouts with a cut ' + cut + ' knee KDs ' + kneeKd + ' most acts ' + maxAct);
    console.log('  methods ' + JSON.stringify(meth));
    console.log('  events ' + JSON.stringify(ev));
    console.log('  cards ' + JSON.stringify(cards));
    if (w[0] / n > 0.7 || w[1] / n > 0.7 || share > 0.4) console.log('  STOP: ' + (share > 0.4 ? 'clinch share above 40%' : 'a fighter above 70%'));
  }
} else if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) { bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, 'ALL3_SPEC'), { set: 'pairs', seedSet: seedBase }); tick(); }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, GUARD_PLANS, METER_PLANS, arm === 'OFF' ? [] : clPlans());
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) { bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, seedBase, plan, fa, i, 'ALL3_SPEC'), { set: mode, plan }); tick(); }
} else if (mode === 'policies') {
  const pols = opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ').split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', seedBase, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY').split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', seedBase, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
} else if (mode === 'swing') {
  // the owner (--owner) v the three others, seats alternate, n a pairing; the same seeds for every arm (paired with NONE)
  const own = SHORT[opt('owner')] || opt('owner');
  for (const fb of F) if (fb !== own) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(swap ? fb : own, swap ? own : fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('swingCL', own, fb, i), { set: 'swing', owner: own, ownerSeat: swap ? 1 : 0 }); tick();
  }
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', mode === 'onerep' ? '' : outFile);
