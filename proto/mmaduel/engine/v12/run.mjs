// v1.2 runner (MMACORE3): node v12/run.mjs <mode> --rules v12 [--n 200] [--seeds 2] [--out name] [--plans a,b] [--arm json]
// modes: trial | pairs | grid | top | premium | policies. Same seeds as MMACORE2 (hashSeed keys unchanged). Rows go to
// MMA_ROWS (default E:/FightCamp/wt_tmp/MMACORE3).
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadV12 } from './content.mjs';
import { runMatch } from './turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from './bots.mjs';
import { allPlans, planName, parsePlan } from './plans.mjs';
import { summarize } from './stats.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const rulesName = opt('rules', 'v12');
const arm = JSON.parse(opt('arm', '{}'));
const armName = opt('armname', Object.keys(arm).length ? Object.entries(arm).map(([k, v]) => k + '=' + v).join(',') : 'BASE');
const C = loadV12(rulesName, arm);
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE3';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seeds = +opt('seeds', 1), base = +opt('base', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + rulesName) + '.jsonl');
if (mode !== 'trial') writeFileSync(outFile, '');

export function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
    case 'LOOKAHEAD_NOREAD': return makeLookahead(seed, { reads: false });
    case 'LOOKAHEAD_ORACLE': return makeLookahead(seed, { oracle: true }); // control arm: sees hidden slots
    case 'LOOKAHEAD_NOREACT': return makeLookahead(seed, { react: false }); // control arm: never reacts, never Reads
    case 'GREEDY': return makeGreedy();
    case 'REACTIVE': return makeReactive();
    case 'RANDOM': return makeRandom(seed);
    case 'ATTACK_NODEF': return makeAttackNoDef();
    case 'DEFEND': return makeDefend();
  }
  return parsePlan(kind);
}
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const { st } = runMatch(C, fa, fb, bot(ka, hashSeed(seed, 'a')), bot(kb, hashSeed(seed, 'b')), seed, {});
  const row = summarize(st, { fa, fb, ka, kb, seed, rules: rulesName, arm: armName, ...meta });
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 200 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'trial') {
  const kinds = (opt('kinds', 'LOOKAHEAD,GREEDY,RANDOM')).split(',');
  for (const a of kinds) for (const b of kinds) {
    const { row, st } = bout(F[hashSeed(a + b) % 4], F[hashSeed(b + a, 1) % 4], a, b, hashSeed('trial', rulesName, a, b), {}, true);
    console.log('==== ' + a + ' v ' + b + ' : ' + row.fa + ' v ' + row.fb + ' -> ' + row.method + ' winner ' + row.winner + ' round ' + row.round);
    for (const e of st.log) console.log(JSON.stringify(e));
  }
} else if (mode === 'pairs') {
  const kind = opt('bot', 'LOOKAHEAD');
  for (let s = 0; s < seeds; s++) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, kind, kind, hashSeed('pairs', base + s, fa, fb, i, armName), { set: 'pairs', seedSet: base + s }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(...[mode, base, plan, fa, i].concat(armName === 'BASE' ? [] : [armName])), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  // Patch 9: the four policies on matched seeds - each one v LOOKAHEAD in both seats, every pairing.
  const pols = (opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD')).split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', base, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:GREEDY,LOOKAHEAD:LOOKAHEAD_NOREAD,GREEDY:RANDOM,LOOKAHEAD:RANDOM,LOOKAHEAD:ATTACK_NODEF,LOOKAHEAD:DEFEND')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', base, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
}
console.log('DONE', mode, rulesName, armName, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', outFile);
