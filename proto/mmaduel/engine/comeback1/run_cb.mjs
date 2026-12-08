// COMEBACK1 runner: node comeback1/run_cb.mjs <mode> --base v14|v15 --arm CTL|CBKA|CBKB|CBKU [--n N] [--label L] [--out f]
// modes: onerep | trial | pairs | top | grid | premium | policies - READCARD1's / V15MIX1's modes with the same seed keys (seed name
// ALL3_SPEC) and bots (ANSWER2's runner, copied), so the control (CTL = the base + slots 3) meets the seeds v14 / v15 were measured on.
// The grid adds two SANDBAG plans (stay passive until the chance is lit, then attack). Rows go to MMA_ROWS (default
// E:/FightCamp/wt_tmp/COMEBACK1). Each row = the base's row (summarize14 / summarizeV15) + the COMEBACK1 fields (stats_cb.mjs).
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadV14 } from '../v14/content14.mjs';
import { loadV15 } from '../v15/content15.mjs';
import { parsePlan14, EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarize14 } from '../v14/stats14.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';
import { armRules } from './arms_cb.mjs';
import { cbFields } from './stats_cb.mjs';
import { makeSandbag, SANDBAG_PLANS } from './sandbag.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const baseSet = opt('base', 'v14'), armName = opt('arm', 'CTL');
const C = baseSet === 'v15' ? loadV15(undefined, armRules(armName)) : loadV14(undefined, armRules(armName));
const label = opt('label', baseSet + '_' + armName);
const seedName = 'ALL3_SPEC';
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/COMEBACK1';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (!['trial', 'onerep'].includes(mode)) writeFileSync(outFile, '');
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
  if (kind.startsWith('SANDBAG/')) return makeSandbag(kind, seed, parse);
  return parse(kind);
}
const summ = baseSet === 'v15' ? summarizeV15 : summarize14;
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const { st } = runMatch(C, fa, fb, bot(ka, hashSeed(seed, 'a')), bot(kb, hashSeed(seed, 'b')), seed, {});
  const row = { ...summ(st, { fa, fb, ka, kb, seed, rules: baseSet, arm: label, ...meta }), cb: cbFields(st) };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 1000 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'onerep') {
  // the brief's one-rep trial: n bouts on one pair (Boxer v Wrestler), LOOKAHEAD v LOOKAHEAD; stop on a chance fired more than
  // comebackUses, armed while not behind, or a bout that does not end within its activations (3 rounds x 4 x 2 = 24)
  const cap = C.rules.comebackUses || 1, T = C.rules.comebackBehind;
  let armed = 0, fired = 0, kds = 0, landed = 0, fin = 0, maxAct = 0, trailerWon = 0, bad = [];
  for (let i = 0; i < n; i++) {
    const { row, st } = bout(F[0], F[2], 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('onerep', label.replace(/^v1[45]_/, ''), i), {}, true);
    maxAct = Math.max(maxAct, st.actNo);
    if (row.method !== 'DECISION' && row.method !== 'DRAW') fin++;
    for (const s of [0, 1]) {
      if (row.cb.arm[s] >= 0) { armed++; if (row.winner === s) trailerWon++; }
      fired += row.cb.fire[s]; kds += row.cb.cbkd[s]; landed += row.cb.land[s];
      if (row.cb.fire[s] > cap) bad.push('fire' + i);
      if (C.rules.comeback === 'kd' && row.cb.arm[s] >= 0 && row.cb.minArmGap[s] < T) bad.push('ahead' + i);
    }
    for (const e of st.log) if (e.t === 'CB_ARM' && C.rules.comeback === 'unlock' && !(e.hp[0] <= 0.5 * C.rules.head || e.hp[1] <= 0.5 * C.rules.body || e.hp[2] <= 0.5 * C.rules.legs)) bad.push('unl' + i);
    if (st.actNo > 24) bad.push('act' + i);
  }
  console.log('ONEREP ' + label + ' bouts ' + n + ' fighters armed ' + armed + ' fired ' + fired + ' landed ' + landed + ' chance knockdowns ' + kds + ' armed fighter won ' + trailerWon + '/' + armed + ' most activations ' + maxAct + ' finishes ' + fin + '/' + n + (bad.length ? ' BAD ' + bad.slice(0, 10).join(',') : ' ok'));
} else if (mode === 'trial') {
  const { row, st } = bout(F[0], F[2], 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('trialCB', label, +opt('i', 0)), {}, true);
  console.log('==== ' + label + ' ' + row.fa + ' v ' + row.fb + ' -> ' + row.method + ' winner ' + row.winner + ' round ' + row.round + ' | cb ' + JSON.stringify({ ...row.cb, v: undefined }));
  for (const e of st.log) console.log(JSON.stringify(e));
} else if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, seedName), { set: 'pairs', seedSet: seedBase }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, baseSet === 'v15' ? [...GUARD_PLANS, ...METER_PLANS] : [], SANDBAG_PLANS);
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
