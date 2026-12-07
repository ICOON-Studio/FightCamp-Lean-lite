// GUARDPOOL1 runner: node v15g/run15.mjs <mode> --arm NAME | --final [--extra '{"guardPool":4}'] [--n N] [--label L] [--out f]
// modes: trial | pairs | top | grid | premium | policies - READCARD1's runner (v14/run14.mjs) with the same seed keys and bots, so the
// V14 arm reproduces READCARD1's FINAL14 rows bout for bout. Content: v14 + the arm's v15g keys (v15g/arms15.mjs); --final = rules_v15g.json.
// Plans add GUARD / COVER reaction rules (v15g/plans15.mjs). Rows go to MMA_ROWS (default E:/FightCamp/wt_tmp/GUARDPOOL1).
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadV15g } from './content15.mjs';
import { armContent } from './arms15.mjs';
import { parsePlan15, GUARD_PLANS } from './plans15.mjs';
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { summarize15 } from './stats15.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const final = args.includes('--final');
const extra = JSON.parse(opt('extra', '{}'));
const armName = final ? 'FINAL15' : opt('arm', 'V14');
export function contentOf(name, ex = {}) {
  if (name === 'FINAL15') return loadV15g(undefined, ex);
  return armContent(name, ex);
}
const C = contentOf(armName, extra);
const label = opt('label', armName);
const seedName = opt('seedname', 'ALL3_SPEC');
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/GUARDPOOL1';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), base = +opt('base', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'trial') writeFileSync(outFile, '');

export function bot(kind, seed) {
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
  return parsePlan15(kind);
}
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const { st } = runMatch(C, fa, fb, bot(ka, hashSeed(seed, 'a')), bot(kb, hashSeed(seed, 'b')), seed, {});
  const row = summarize15(st, { fa, fb, ka, kb, seed, rules: 'v15g', arm: label, ...meta });
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 1000 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'trial') {
  const pairs = opt('kinds', 'LOOKAHEAD:LOOKAHEAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD').split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) {
    const fa = F[hashSeed(a + b + label) % 4], fb = F[hashSeed(b + a + label, 1) % 4];
    const { row, st } = bout(fa, fb, a, b, hashSeed('trial14', opt('trialkey', label), a, b), {}, true);
    console.log('==== ' + label + ' ' + a + ' v ' + b + ' : ' + row.fa + ' v ' + row.fb + ' -> ' + row.method + ' winner ' + row.winner + ' round ' + row.round + ' | Reads earned ' + JSON.stringify(row.earn) + ' lost at the cap ' + row.earnLost + ' spent ' + row.reads + ' | answers ' + JSON.stringify(row.ansCards) + ' soaked ' + JSON.stringify(row.soak));
    for (const e of st.log) console.log(JSON.stringify(e));
  }
} else if (mode === 'pairs') {
  const kind = opt('bot', 'LOOKAHEAD');
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, kind, kind, hashSeed('pairs', base, fa, fb, i, seedName), { set: 'pairs', seedSet: base }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, GUARD_PLANS);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, base, plan, fa, i, seedName), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  const pols = (opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ')).split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', base, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', base, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', outFile);
