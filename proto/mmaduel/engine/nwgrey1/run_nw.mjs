// NWGREY1 runner (KD20's run_k20.mjs modes and seeds, rows slimmed to the summary the gates read) + the build search modes.
// Run from proto/mmaduel/engine; rows: MMA_ROWS (default E:/FightCamp/wt_tmp/NWGREY1/rows). Idle priority.
//   node nwgrey1/run_nw.mjs pairs|premium|grid|top --arm CTL|BRM+SND+FLS+BRE1 --refit 0|1 [--n N] [--plans a,b] [--label L]
//      the KD20 instrument on today's four ids; --refit 1 = their stats from their builds (build.mjs TODAY), 0 = as written today
//   node nwgrey1/run_nw.mjs field --arm A --builds file.json --field file.json [--n N] [--thr none|all|POW4,...] [--label L]
//      every build v every field build, n bouts each (seats alternate), LOOKAHEAD v LOOKAHEAD; slim rows {b,o,s,w,m,act,nw}
//   node nwgrey1/run_nw.mjs onerep --arm A --builds file.json --field file.json [--n 50] [--thr all]   the one-rep trial (stop rules)
import { appendFileSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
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
import { loadNW } from './load_nw.mjs';
import { ALL_THR, buildId } from './build.mjs';

const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const armName = opt('arm', 'CTL'), refit = opt('refit', '0') === '1';
const thrOpt = opt('thr', 'none'), thr = thrOpt === 'none' ? null : thrOpt === 'all' ? ALL_THR : thrOpt.split(',');
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY1/rows';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1), seedName = 'ALL3_SPEC';
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const J = (f) => JSON.parse(readFileSync(f, 'utf8'));
const withIds = (l) => l.map((b) => ({ ...b, id: b.id || buildId(b) }));
const builds = opt('builds') ? withIds(J(opt('builds'))) : [], field = opt('field') ? withIds(J(opt('field'))) : [];
const C = loadNW(armName, { today: refit, builds: [...builds, ...field], thr });
const label = opt('label', 'nw_' + armName.replace(/\+/g, '-') + (refit ? '_builds' : '_today'));
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'onerep') writeFileSync(outFile, '');
function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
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
function bout(fa, fb, ka, kb, seed, meta) {
  const { st } = runMatch(C, fa, fb, bot(ka, hashSeed(seed, 'a')), bot(kb, hashSeed(seed, 'b')), seed, {});
  const row = summarizeV15(st, { fa, fb, ka, kb, seed, rules: 'v19', arm: label, ...meta });
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const nwCount = (st) => { const o = {}; for (const e of st.log) if (e.t === 'NW') o[e.k] = (o[e.k] || 0) + 1; return o; };
function fieldBout(b, o, i) {
  const seat = i % 2, seed = hashSeed('nwf', seedBase, b.id, o.id, i);
  const [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  const w = st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0;
  return { st, row: { b: b.id, o: o.id, s: seat, w, m: st.over.method, act: st.actNo, nw: nwCount(st) } };
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 1000 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };
if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) { bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, seedName), { set: 'pairs', seedSet: seedBase }); tick(); }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, [...GUARD_PLANS, ...METER_PLANS]);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) { bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, seedBase, plan, fa, i, seedName), { set: mode, plan }); tick(); }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', seedBase, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
} else if (mode === 'field') {
  for (const b of builds) for (const o of field) for (let i = 0; i < n; i++) { appendFileSync(outFile, JSON.stringify(fieldBout(b, o, i).row) + '\n'); tick(); }
} else if (mode === 'onerep') {
  // the one-rep trial (TASK step 4): stop if a bout runs past 24 activations or a build wins more than 80% of its bouts
  let maxAct = 0; const bad = [], fires = {};
  for (const b of builds) {
    let w = 0, k = 0;
    for (let i = 0; i < n; i++) { const o = field[i % field.length], { st, row } = fieldBout(b, o, i); w += row.w; k++; maxAct = Math.max(maxAct, st.actNo); if (st.actNo > 24) bad.push(b.id + ' act ' + st.actNo); for (const [c, x] of Object.entries(row.nw)) fires[c] = (fires[c] || 0) + x; }
    console.log('ONEREP ' + b.id + ' wins ' + (100 * w / k).toFixed(1) + '% of ' + k + (w / k > 0.8 ? ' BAD >80%' : ''));
    if (w / k > 0.8) bad.push(b.id + ' wins ' + (100 * w / k).toFixed(0) + '%');
  }
  console.log('ONEREP fires a bout ' + Object.entries(fires).map(([c, x]) => c + ' ' + (x / (n * builds.length)).toFixed(2)).join(' '));
  console.log('ONEREP ' + label + ' builds ' + builds.length + ' x ' + n + ' most activations ' + maxAct + (bad.length ? ' STOP ' + bad.join(', ') : ' ok'));
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', mode === 'onerep' ? '' : outFile);
