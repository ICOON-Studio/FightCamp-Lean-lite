// MMACORE4 runner: node v13/run13.mjs <mode> --arm NAME | --final [--content file --decks key] [--n N] [--seeds S] [--out f]
// modes: trial | pairs | top | grid | premium | policies (the v12 runner's, same seed keys; the seed name is ALL3_SPEC for
// every arm so each lever is measured on MMACORE3's ALL3_SPEC seeds). Rows go to MMA_ROWS (default E:/FightCamp/wt_tmp/MMACORE4).
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent, loadV13 } from './content13.mjs';
import { armRules } from './arms.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName, parsePlan } from '../v12/plans.mjs';
import { summarize13 } from './stats13.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const final = args.includes('--final');
const armName = final ? 'FINAL' : opt('arm', 'ALL3_SPEC');
const C = final ? loadV13() : loadContent(opt('content', 'content_v12.json'), opt('decks', 'v12'), armRules(armName, JSON.parse(opt('extra', '{}'))));
const label = opt('label', armName);
const seedName = opt('seedname', 'ALL3_SPEC');
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE4';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seeds = +opt('seeds', 1), base = +opt('base', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'trial') writeFileSync(outFile, '');

export function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
    case 'LOOKAHEAD_NOREAD': return makeLookahead(seed, { reads: false });
    case 'LOOKAHEAD_ORACLE': return makeLookahead(seed, { oracle: true });
    case 'LOOKAHEAD_NOREACT': return makeLookahead(seed, { react: false });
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
  const row = summarize13(st, { fa, fb, ka, kb, seed, rules: 'v13', arm: label, ...meta });
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 500 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'trial') {
  const pairs = opt('kinds', 'LOOKAHEAD:LOOKAHEAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD').split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) {
    const fa = F[hashSeed(a + b + label) % 4], fb = F[hashSeed(b + a + label, 1) % 4];
    const { row, st } = bout(fa, fb, a, b, hashSeed('trial13', label, a, b), {}, true);
    console.log('==== ' + label + ' ' + a + ' v ' + b + ' : ' + row.fa + ' v ' + row.fb + ' -> ' + row.method + ' winner ' + row.winner + ' round ' + row.round);
    for (const e of st.log) console.log(JSON.stringify(e));
  }
} else if (mode === 'pairs') {
  const kind = opt('bot', 'LOOKAHEAD');
  for (let s = 0; s < seeds; s++) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, kind, kind, hashSeed('pairs', base + s, fa, fb, i, seedName), { set: 'pairs', seedSet: base + s }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, base, plan, fa, i, seedName), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  const pols = (opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD')).split(',');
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
