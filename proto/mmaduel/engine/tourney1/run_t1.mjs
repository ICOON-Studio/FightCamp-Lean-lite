// TOURNEY1 runner: node tourney1/run_t1.mjs <mode> --base v14|v15 --arm CTL|JAB|...|A+B [--n N] [--label L] [--out f]
// modes: onerep | pairs | premium | policies | grid | top - READCARD1's / V15MIX1's modes with the same seed keys (ALL3_SPEC) and
// bots as COMEBACK1 (its runner, copied), so CTL (the base + slots 3) meets the seeds v14 / v15 were measured on. Every bout's
// row = the base's row (summarize14 / summarizeV15) + dt (dead_t1.mjs: dead turns per fighter and per place). Rows to MMA_ROWS.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parsePlan14, EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarize14 } from '../v14/stats14.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';
import { loadT1 } from './load_t1.mjs';
import { newDt, counted } from './dead_t1.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const baseSet = opt('base', 'v15'), armName = opt('arm', 'CTL');
const C = loadT1(baseSet, armName);
const label = opt('label', baseSet + '_' + armName.replace(/\+/g, '-'));
const seedName = 'ALL3_SPEC';
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/TOURNEY1/rows';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'onerep') writeFileSync(outFile, '');
const parse = baseSet === 'v15' ? parsePlanV15 : parsePlan14;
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
  return parse(kind);
}
const summ = baseSet === 'v15' ? summarizeV15 : summarize14;
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const dt = newDt();
  const { st } = runMatch(C, fa, fb, counted(bot(ka, hashSeed(seed, 'a')), dt), counted(bot(kb, hashSeed(seed, 'b')), dt), seed, {});
  const row = { ...summ(st, { fa, fb, ka, kb, seed, rules: baseSet, arm: label, ...meta }), dt };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 1000 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'onerep') {
  // the brief's one-rep trial: n bouts on one pair (Boxer v Wrestler), LOOKAHEAD v LOOKAHEAD; stop on a bout that does not end within
  // its activations (3 x 4 x 2 = 24) or a fighter with 0 legal cards (dt.nochoice counts <= 1; a turn with 0 is checked here)
  let maxAct = 0, fin = 0, turns = 0, dead = 0, zero = 0, bad = [];
  const pair = (opt('pair', 'boxer,wrestler')).split(',').map((s) => F.find((f) => f.includes(s)));
  for (let i = 0; i < n; i++) {
    const { row, st } = bout(pair[0], pair[1], 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('onerepT1', label.replace(/^v1[45]_/, ''), i), {}, true);
    maxAct = Math.max(maxAct, st.actNo);
    if (row.method !== 'DECISION' && row.method !== 'DRAW') fin++;
    turns += row.dt.turns[0] + row.dt.turns[1]; dead += row.dt.dead[0] + row.dt.dead[1]; zero += row.dt.zero[0] + row.dt.zero[1];
    if (st.actNo > 24) bad.push('act' + i);
  }
  console.log('ONEREP ' + label + ' ' + pair.join(' v ') + ' bouts ' + n + ' finishes ' + fin + '/' + n + ' dead turns ' + (100 * dead / turns).toFixed(1) + '% (no attack ' + (100 * zero / turns).toFixed(1) + '%) most activations ' + maxAct + (bad.length ? ' BAD ' + bad.slice(0, 10).join(',') : ' ok'));
} else if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, seedName), { set: 'pairs', seedSet: seedBase }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, baseSet === 'v15' ? [...GUARD_PLANS, ...METER_PLANS] : []);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, seedBase, plan, fa, i, seedName), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  const pols = (opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ')).split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', seedBase, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', seedBase, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', outFile);
