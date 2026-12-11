// RULEIDEAS1 runner = CLINCH1's (clinch1/run_cl.mjs = KD20's: same seed keys, bots, seat swaps, row fields dt + t2 + cg + cb + k2 + kx) on
// TEST 2.1 + one RULEIDEAS1 arm (ruleideas1/load_ri.mjs) + the ri field (stats_ri.mjs) + the corner bots + the seen-blind bot.
// node ruleideas1/run_ri.mjs <onerep|pairs|premium|policies|grid|top|swing|cornerbest> --arm OFF|A0|A|B|B:<f>|C|D|A+B+C+D [--n N] [--keys JSON]
// Bots: LOOKAHEAD (corner by the state evaluator), LOOKAHEAD_CW / _CA / _CG (always WATER / ADVICE / GAME PLAN), LOOKAHEAD_SEENBLIND,
// and KD20's. rows: MMA_ROWS (default E:/FightCamp/wt_tmp/RULEIDEAS1/rows). Idle priority.
import { appendFileSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatch, playActivation, advance } from '../v12/turn.mjs';
import { cloneState } from '../v12/state.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';
import { loadRI, SHORT } from './load_ri.mjs';
import { newCg, wrapCg, finishCg } from '../cage1/cg_c1.mjs';
import { cbFields } from '../comeback1/stats_cb.mjs';
import { k2Fields } from '../comeback2/stats_k2.mjs';
import { kxFields } from '../kd20/stats_k20.mjs';
import { newDt, counted } from '../tourney1/dead_t1.mjs';
import { newT2, counted2 } from '../deadturn2/taxo_d2.mjs';
import { riFields } from './stats_ri.mjs';
import * as RI from './ri.mjs';

const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const arm = opt('arm', 'OFF'), keys = opt('keys') ? JSON.parse(opt('keys')) : null;
const C = loadRI(arm, keys ? { keys } : {});
const label = opt('label', 'ri_' + arm.replace(/[:+]/g, '-'));
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/RULEIDEAS1/rows';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
// --resume: keep the complete rows already in the file and skip that many bouts (the seeds are fixed, so the rest is what a full run gives)
let skip = 0;
if (opt('resume') && existsSync(outFile)) { const t = readFileSync(outFile, 'utf8'), keep = t.slice(0, t.lastIndexOf('\n') + 1); writeFileSync(outFile, keep); skip = keep ? keep.split('\n').length - 1 : 0; console.log('RESUME', outFile, skip, 'rows kept'); }
else if (mode !== 'onerep' && mode !== 'cornerbest') writeFileSync(outFile, '');
const FIXED = { LOOKAHEAD_CW: 'WATER', LOOKAHEAD_CA: 'ADVICE', LOOKAHEAD_CG: 'PLAN' };
const noRead = (k) => /NOREAD|NOREACT|GREEDY|REACTIVE|ATTACK_NODEF|RANDOM|DEFEND/.test(k);
function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': case 'LOOKAHEAD_CW': case 'LOOKAHEAD_CA': case 'LOOKAHEAD_CG': return makeLookahead(seed);
    case 'LOOKAHEAD_SEENBLIND': return makeLookahead(seed, { seenBlind: true });
    case 'LOOKAHEAD_NOREAD': return makeLookahead(seed, { reads: false, readW: 0 });
    case 'LOOKAHEAD_ORACLE': return makeLookahead(seed, { oracle: true });
    case 'LOOKAHEAD_NOREACT': return makeLookahead(seed, { react: false, readW: 0 });
    case 'GREEDY': return makeGreedy();
    case 'REACTIVE': return makeReactive();
    case 'RANDOM': return makeRandom(seed);
    case 'ATTACK_NODEF': return makeAttackNoDef();
    case 'DEFEND': return makeDefend();
  }
  return parsePlanV15(kind);
}
// the corner pick of a bot kind (C): always-X, or the state evaluator (a bot that never Reads values ADVICE at 0)
const cornerOf = (kind) => (FIXED[kind] ? () => FIXED[kind] : (st, p) => RI.statePick(st, p, !noRead(kind)));
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  if (!keep && skip > 0) { skip--; return null; }
  const dt = newDt(), t2 = newT2(), cg = newCg();
  const A = wrapCg(counted2(counted(bot(ka, hashSeed(seed, 'a')), dt), t2, { kind: ka, seat: 0 }), cg), B = wrapCg(counted2(counted(bot(kb, hashSeed(seed, 'b')), dt), t2, { kind: kb, seat: 1 }), cg);
  A.corner = cornerOf(ka); B.corner = cornerOf(kb);
  const { st } = runMatch(C, fa, fb, A, B, seed, {});
  delete t2.last;
  const row = { ...summarizeV15(st, { fa, fb, ka, kb, seed, rules: 'v19', arm: label, ...meta }), dt, t2, cg: finishCg(st, cg), cb: cbFields(st), k2: k2Fields(st), kx: kxFields(st), ri: riFields(st) };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 500 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'onerep') {
  // the brief's one-rep trial: n bouts a pairing (Boxer v Wrestler, Kickboxer v BJJ), seats alternate; the log of bout 0 kept for the eye
  const pairs = opt('pairs', 'boxer:wrestler,kickboxer:bjj').split(',').map((p) => p.split(':').map((s) => SHORT[s]));
  for (const [fa, fb] of pairs) {
    const w = [0, 0], meth = {}, T = {}, rep = [0, 0], seen = 0, pair = [0, 0, 0], corner = {};
    let fin = 0, maxAct = 0, sn = 0;
    for (let i = 0; i < n; i++) {
      const swap = i % 2 === 1, A = swap ? fb : fa, B = swap ? fa : fb;
      const { row, st } = bout(A, B, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('onerepRI', fa, fb, i), {}, true);
      if (i === 0 && opt('dump')) writeFileSync(opt('dump'), st.log.map((e) => JSON.stringify(e)).join('\n'));
      const wa = row.winner < 0 ? -1 : (row.winner === 0) !== swap ? 0 : 1;
      if (wa >= 0) w[wa]++;
      if (row.method !== 'DECISION' && row.method !== 'DRAW') fin++;
      meth[row.method] = (meth[row.method] || 0) + 1; maxAct = Math.max(maxAct, st.actNo);
      for (const [k, v] of Object.entries(row.ri.t)) { const [p, x] = k.split(':'), who = (+p === 0) !== swap ? 'A' : 'B'; T[who + ':' + x] = (T[who + ':' + x] || 0) + v; }
      for (const p of [0, 1]) { rep[0] += row.ri.rep[p][0]; rep[1] += row.ri.rep[p][1]; sn += row.ri.seen[p]; row.ri.pair[p].forEach((v, j) => { pair[j] += v; }); for (const [k, v] of Object.entries(row.ri.corner[p])) corner[k] = (corner[k] || 0) + v; }
    }
    console.log('ONEREP ' + label + ' ' + fa + ' v ' + fb + ': n ' + n + ' wins ' + w.join('-') + ' (' + (100 * w[0] / n).toFixed(0) + '%) finishes ' + fin + ' most acts ' + maxAct + ' methods ' + JSON.stringify(meth));
    console.log('  tallies (A = ' + fa.replace('fighter_', '') + ') ' + JSON.stringify(T) + ' per bout: ' + Object.entries(T).map(([k, v]) => k + ' ' + (v / n).toFixed(2)).join(', '));
    console.log('  repeats of a seen card ' + rep[0] + '/' + rep[1] + ' plays (' + (100 * rep[0] / Math.max(1, rep[1])).toFixed(1) + '%), shown by Seen it ' + sn + ' (' + (sn / n).toFixed(2) + ' a bout); pair returns ' + pair.join('/') + '; corner ' + JSON.stringify(corner));
    if (w[0] / n > 0.7 || w[1] / n > 0.7 || fin / n > 0.7) console.log('  STOP: a fighter or the finish rate above 70%');
  }
} else if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) { bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, 'ALL3_SPEC'), { set: 'pairs', seedSet: seedBase }); tick(); }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, GUARD_PLANS, METER_PLANS);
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
  // the owner (--owner) v the three others, seats alternate, n a pairing; the same seeds for every arm (paired with OFF)
  const own = SHORT[opt('owner')] || opt('owner');
  for (const fb of F) if (fb !== own) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(swap ? fb : own, swap ? own : fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('swingRI', own, fb, i), { set: 'swing', owner: own, ownerSeat: swap ? 1 : 0 }); tick();
  }
} else if (mode === 'cornerbest') {
  // which corner pick is best at a bell: n bouts (16 pairings in turn), at each bell each man's three picks are played out k times to the
  // final bell from a copy of the true state (the other man picks by the evaluator; fresh LOOKAHEAD bots), the pick with the most wins is best
  const k = +opt('k', 6), out = [];
  const rollout = (s0, p, pick, seed) => {
    const s = cloneState(s0); s.log = null; s.rng = hashSeed(seed, 'r') >>> 0;
    const ctl = [0, 1].map((q) => { const b = makeLookahead(hashSeed(seed, 'b', q)); b.corner = cornerOf('LOOKAHEAD'); return b; });
    s.riCtl = ctl;
    RI.applyPick(s, p, pick); RI.applyPick(s, 1 - p, RI.statePick(s0, 1 - p));
    while (!s.over) { playActivation(s, ctl); if (!s.over) advance(s); }
    return s.over.winner === p ? 1 : s.over.winner < 0 ? 0.5 : 0;
  };
  for (let i = 0; i < n; i++) {
    const fa = F[i % 4], fb = F[Math.floor(i / 4) % 4], seed = hashSeed('cornerbest', i);
    const A = makeLookahead(hashSeed(seed, 'a')), B = makeLookahead(hashSeed(seed, 'b'));
    A.corner = B.corner = (st, p) => {
      const v = RI.cornerValues(st, p), took = RI.statePick(st, p), wins = {};
      for (const pick of RI.PICKS) { wins[pick] = 0; for (let j = 0; j < k; j++) wins[pick] += rollout(st, p, pick, hashSeed(seed, st.round, p, j)); }
      out.push({ i, f: st.f[p].id, round: st.round, took, v, wins });
      return took;
    };
    runMatch(C, fa, fb, A, B, seed, { noLog: true }); tick();
    if ((i + 1) % 10 === 0) console.log(i + 1, 'bouts', out.length, 'bells', ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  writeFileSync(outFile, out.map((x) => JSON.stringify(x)).join('\n') + '\n');
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', mode === 'onerep' ? '' : outFile);
